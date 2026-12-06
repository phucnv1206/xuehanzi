import { CheckCircle2, Cpu, Download, Loader2, Sparkles, Zap } from 'lucide-react';
import {
  isDspFilterEnabled,
  saveSpeechModelId,
  setDspFilterEnabled,
} from '../../utils/micDevice';
import { useState } from 'react';

interface SpeechModelQuickPickerProps {
  status: SpeechStatusResult | null;
  activeModel: SpeechModelId;
  isSettingUp: boolean;
  setupProgress?: { percent: number; message: string } | null;
  onSelectModel: (modelId: SpeechModelId) => void;
  onInstallModel: (modelId: SpeechModelId) => void;
  onUpgradeEngine?: () => void;
  compact?: boolean;
}

/**
 * Unified 2-model Chinese-native selector (SenseVoice vs Paraformer-zh via Sherpa-ONNX)
 * + DSP audio filter toggle shared across Vocab, Lessons, Quiz, and Assessment speaking views.
 */
export default function SpeechModelQuickPicker({
  status,
  activeModel,
  isSettingUp,
  setupProgress,
  onSelectModel,
  onInstallModel,
  compact = false,
}: SpeechModelQuickPickerProps) {
  const [dspOn, setDspOn] = useState<boolean>(isDspFilterEnabled);

  const installed = status?.installedModels ?? [];
  const engineReady = Boolean(status?.engineInstalled && installed.length > 0);
  const hasSenseVoice = Boolean(
    status?.engineInstalled && installed.includes('sense-voice'),
  );
  const hasParaformer = Boolean(
    status?.engineInstalled && installed.includes('paraformer-zh'),
  );
  const engineAddMB = status?.engineInstalled ? 0 : 29;

  const handlePick = (id: SpeechModelId) => {
    saveSpeechModelId(id);
    onSelectModel(id);
  };

  const handleToggleDsp = () => {
    const next = !dspOn;
    setDspOn(next);
    setDspFilterEnabled(next);
  };

  if (engineReady) {
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#C83E37] shrink-0" />
            <button
              type="button"
              disabled={isSettingUp}
              onClick={() =>
                hasSenseVoice
                  ? handlePick('sense-voice')
                  : onInstallModel('sense-voice')
              }
              title="Siêu tốc ~0.2 giây, chuẩn cho từ ngắn, câu giao tiếp & chống ồn nền"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-50 ${
                activeModel === 'sense-voice' && hasSenseVoice
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]'
              }`}
            >
              {hasSenseVoice ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <Download className="w-3 h-3" />
              )}
              <span>SenseVoice · Siêu tốc</span>
            </button>

            <button
              type="button"
              disabled={isSettingUp}
              onClick={() =>
                hasParaformer
                  ? handlePick('paraformer-zh')
                  : onInstallModel('paraformer-zh')
              }
              title="Chuyên 100% tiếng Phổ thông Trung Quốc (~0.2 giây), cực mạnh cho câu dài & HSK 5–9"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-50 ${
                activeModel === 'paraformer-zh' && hasParaformer
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]'
              }`}
            >
              {hasParaformer ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <Download className="w-3 h-3" />
              )}
              <span>Paraformer-zh · Phổ thông</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleDsp}
            title="Lọc tiếng quạt, làm rõ phụ âm tiếng Trung và cắt khoảng lặng"
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
              dspOn
                ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                : 'bg-white text-stone-400 border-[#E7E2DA]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Lọc âm DSP: {dspOn ? 'Bật' : 'Tắt'}</span>
          </button>
        </div>

        {isSettingUp && setupProgress && (
          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-amber-900 font-medium">
              <span className="flex items-center gap-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
                {setupProgress.message}
              </span>
              <span>{setupProgress.percent}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-amber-100 overflow-hidden">
              <div
                className="h-full bg-[#C83E37] transition-all duration-200"
                style={{ width: `${Math.max(5, setupProgress.percent)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // Not yet installed: show the 2 ultra-fast Chinese-native model options
  return (
    <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
      <p className="text-xs text-amber-950 leading-relaxed flex items-center gap-1.5 flex-wrap">
        <Zap className="w-3.5 h-3.5 text-[#C83E37] shrink-0" />
        <span>
          Chọn tải <strong>1 lần duy nhất</strong> bộ nhận diện chuyên tiếng Trung offline (phản hồi chỉ <strong>~0.2 giây</strong>):
        </span>
      </p>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-2.5`}>
        <div className="p-3 rounded-xl bg-white border border-[#C83E37]/40 space-y-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-bold text-[#1C1917]">
                Khuyên dùng · SenseVoice
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600">
                ~{156 + engineAddMB} MB
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mt-1">
              Siêu tốc (~0.2 giây), chuẩn cho từ ngắn 1–2 chữ, câu giao tiếp & chống ồn nền tốt.
            </p>
          </div>
          <button
            type="button"
            disabled={isSettingUp}
            onClick={() => onInstallModel('sense-voice')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải SenseVoice</span>
          </button>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E7E2DA] space-y-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-bold text-[#1C1917]">
                Chuyên sâu · Paraformer-zh
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600">
                ~{218 + engineAddMB} MB
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mt-1">
              Thuần 100% tiếng Phổ thông (~0.2 giây), cực sắc bén cho câu dài & đoạn văn HSK 5–9.
            </p>
          </div>
          <button
            type="button"
            disabled={isSettingUp}
            onClick={() => onInstallModel('paraformer-zh')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-900 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải Paraformer-zh</span>
          </button>
        </div>
      </div>

      {isSettingUp && setupProgress && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-amber-900 font-medium">
            <span className="flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
              {setupProgress.message}
            </span>
            <span>{setupProgress.percent}%</span>
          </div>
          <div className="h-2 rounded-full bg-amber-100 overflow-hidden">
            <div
              className="h-full bg-[#C83E37] transition-all duration-200"
              style={{ width: `${Math.max(5, setupProgress.percent)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
