import { CheckCircle2, Clock, Cpu, Download, Loader2, Sparkles, Zap } from 'lucide-react';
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
 * Unified 2-model selector (Small vs Large-v3 Turbo) + DSP filter toggle + OpenBLAS upgrade prompt
 * shared across Vocab, Lessons, Quiz, and Assessment speaking views.
 */
export default function SpeechModelQuickPicker({
  status,
  activeModel,
  isSettingUp,
  setupProgress,
  onSelectModel,
  onInstallModel,
  onUpgradeEngine,
  compact = false,
}: SpeechModelQuickPickerProps) {
  const [dspOn, setDspOn] = useState<boolean>(isDspFilterEnabled);

  const installed = status?.installedModels ?? [];
  const engineReady = Boolean(status?.engineInstalled && installed.length > 0);
  const needsBlas = Boolean(
    status?.engineInstalled && status?.engineAccelerated === false,
  );
  const hasSmall = Boolean(status?.engineInstalled && installed.includes('small'));
  const hasTurbo = Boolean(
    status?.engineInstalled && installed.includes('large-v3-turbo'),
  );
  const engineAddMB = status?.engineAccelerated ? 0 : 21;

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
              onClick={() => (hasSmall ? handlePick('small') : onInstallModel('small'))}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-50 ${
                activeModel === 'small' && hasSmall
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]'
              }`}
            >
              {hasSmall ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <Download className="w-3 h-3" />
              )}
              <span>Small · Nhanh & Chuẩn</span>
            </button>

            <button
              type="button"
              disabled={isSettingUp}
              onClick={() =>
                hasTurbo
                  ? handlePick('large-v3-turbo')
                  : onInstallModel('large-v3-turbo')
              }
              title="Chuẩn bản xứ (Lưu ý: thời gian xử lý khá lâu)"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-50 ${
                activeModel === 'large-v3-turbo' && hasTurbo
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]'
              }`}
            >
              {hasTurbo ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <Download className="w-3 h-3" />
              )}
              <span>Large-v3 Turbo</span>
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

        {activeModel === 'large-v3-turbo' && (
          <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1 flex items-center gap-1.5">
            <Clock className="w-3 h-3 shrink-0 text-amber-600" />
            <span>
              Đang dùng <strong>Chuẩn bản xứ (Large-v3 Turbo)</strong> — lưu ý bản này xử lý khá lâu, đổi sang <strong>Small</strong> nếu muốn chấm nhanh hơn.
            </span>
          </p>
        )}

        {needsBlas && onUpgradeEngine && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
            <span className="flex items-center gap-1.5 font-medium">
              <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              Nâng cấp tăng tốc OpenBLAS (~21 MB) để nhận diện nhanh gấp nhiều lần
            </span>
            <button
              type="button"
              disabled={isSettingUp}
              onClick={onUpgradeEngine}
              className="px-2.5 py-1 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold cursor-pointer disabled:opacity-50"
            >
              Nâng cấp
            </button>
          </div>
        )}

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

  // Not yet installed: show the 2 clear model options (Small vs Large-v3 Turbo)
  return (
    <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
      <p className="text-xs text-amber-950 leading-relaxed">
        Chọn tải <strong>1 lần duy nhất</strong> một trong 2 bộ nhận diện tiếng Trung offline:
      </p>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-2.5`}>
        <div className="p-3 rounded-xl bg-white border border-[#C83E37]/40 space-y-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-bold text-[#1C1917]">
                Khuyên dùng · Small
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600">
                ~{181 + engineAddMB} MB
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mt-1">
              Nhanh & chuẩn cho cả từ vựng, câu ngắn lẫn đoạn văn dài.
            </p>
          </div>
          <button
            type="button"
            disabled={isSettingUp}
            onClick={() => onInstallModel('small')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải bản Small</span>
          </button>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E7E2DA] space-y-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-bold text-[#1C1917]">
                Chuẩn bản xứ · Turbo
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600">
                ~{547 + engineAddMB} MB
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mt-1">
              Chính xác nhất. <span className="text-amber-700 font-medium">Lưu ý: xử lý khá lâu.</span>
            </p>
          </div>
          <button
            type="button"
            disabled={isSettingUp}
            onClick={() => onInstallModel('large-v3-turbo')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-900 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải Large-v3 Turbo</span>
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
