import {
  CheckCircle2,
  Cpu,
  Download,
  Loader2,
  Settings2,
  Zap,
} from 'lucide-react';
import {
  getSpeechModelShortLabel,
  openSpeechSettingsModal,
} from '../../utils/micDevice';

interface SpeechModelQuickPickerProps {
  status: SpeechStatusResult | null;
  activeModel: SpeechModelId;
  isSettingUp: boolean;
  setupProgress?: { percent: number; message: string } | null;
  onSelectModel?: (modelId: SpeechModelId) => void;
  onInstallModel: (modelId: SpeechModelId) => void;
  onUpgradeEngine?: () => void;
  compact?: boolean;
}

/**
 * Clean speaking engine status bar & default 1-click SenseVoice (Siêu tốc) installer.
 * Full 2-model switcher, DSP toggle, and Mic device selector live in Settings -> Âm thanh & Luyện nói.
 */
export default function SpeechModelQuickPicker({
  status,
  activeModel,
  isSettingUp,
  setupProgress,
  onInstallModel,
}: SpeechModelQuickPickerProps) {
  const installed = status?.installedModels ?? [];
  const engineReady = Boolean(status?.engineInstalled && installed.length > 0);
  const engineAddMB = status?.engineInstalled ? 0 : 29;

  if (engineReady) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] text-xs">
        <div className="inline-flex items-center gap-1.5 text-[#15803D] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{getSpeechModelShortLabel(activeModel)} · Sẵn sàng</span>
        </div>

        <button
          type="button"
          onClick={openSpeechSettingsModal}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-white text-stone-600 border border-[#E7E2DA] hover:border-[#C83E37] hover:text-[#C83E37] transition-colors cursor-pointer"
        >
          <Settings2 className="w-3 h-3" />
          <span>Đổi mô hình / Mic</span>
        </button>
      </div>
    );
  }

  // Not yet installed: default 1-click install for SenseVoice (Siêu tốc)
  return (
    <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-0.5 text-left">
          <p className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#C83E37] shrink-0" />
            <span>Tải bộ nhận diện Siêu tốc (SenseVoice)</span>
          </p>
          <p className="text-[11px] text-amber-900/80 leading-relaxed">
            Chỉ cần tải <strong>1 lần duy nhất</strong> (~{156 + engineAddMB}{' '}
            MB), chấm phát âm offline chỉ ~0.2 giây.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={isSettingUp}
            onClick={() => onInstallModel('sense-voice')}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải ngay (~{156 + engineAddMB} MB)</span>
          </button>
          <button
            type="button"
            disabled={isSettingUp}
            onClick={openSpeechSettingsModal}
            title="Mở Cài đặt để chọn mô hình khác"
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-amber-300/80 text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37] text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Cài đặt</span>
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
