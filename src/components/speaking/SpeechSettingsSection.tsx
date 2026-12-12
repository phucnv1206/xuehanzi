import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Download,
  Loader2,
  Mic,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  getSavedMicDeviceId,
  isDspFilterEnabled,
  listAudioInputDevices,
  loadSavedSpeechModelId,
  notifySpeechConfigChanged,
  onSpeechConfigChanged,
  pickPreferredInstalledModel,
  saveMicDeviceId,
  saveSpeechModelId,
  setDspFilterEnabled,
  type MicDeviceOption,
} from '../../utils/micDevice';

function formatBytesMB(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 MB';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Speech recognition model manager (SenseVoice vs Paraformer-zh),
 * DSP audio filter toggle, and microphone selector hosted inside SettingsDrawer.
 */
export default function SpeechSettingsSection() {
  const isElectronSpeech =
    typeof window !== 'undefined' && Boolean(window.xuehanziSpeech);

  const [status, setStatus] = useState<SpeechStatusResult | null>(null);
  const [selectedModel, setSelectedModel] = useState<SpeechModelId>(
    loadSavedSpeechModelId,
  );
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [setupProgress, setSetupProgress] =
    useState<SpeechSetupProgressPayload | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [dspEnabled, setDspEnabled] = useState<boolean>(isDspFilterEnabled);
  const [micDevices, setMicDevices] = useState<MicDeviceOption[]>([]);
  const [selectedMicId, setSelectedMicId] = useState<string>(getSavedMicDeviceId);

  const mountedRef = useRef(true);

  const refreshStatus = useCallback(async () => {
    if (!window.xuehanziSpeech) return;
    try {
      const st = await window.xuehanziSpeech.getStatus();
      if (!mountedRef.current) return;
      setStatus(st);
      if (st.installedModels.length > 0) {
        const preferred = pickPreferredInstalledModel(st.installedModels);
        setSelectedModel(preferred);
        saveSpeechModelId(preferred);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void refreshStatus();
    void listAudioInputDevices().then((list) => {
      if (mountedRef.current) setMicDevices(list);
    });

    const unsubProgress = window.xuehanziSpeech?.onSetupProgress((p) => {
      if (!mountedRef.current) return;
      setSetupProgress(p);
    });
    const unsubCfg = onSpeechConfigChanged(() => {
      if (!mountedRef.current) return;
      setSelectedModel(loadSavedSpeechModelId());
      setDspEnabled(isDspFilterEnabled());
      setSelectedMicId(getSavedMicDeviceId());
      void refreshStatus();
    });

    return () => {
      mountedRef.current = false;
      unsubProgress?.();
      unsubCfg();
    };
  }, [refreshStatus]);

  const handleSelectModel = (modelId: SpeechModelId) => {
    setSelectedModel(modelId);
    saveSpeechModelId(modelId);
    notifySpeechConfigChanged();
  };

  const handleInstallModel = async (modelId: SpeechModelId) => {
    if (!window.xuehanziSpeech || isSettingUp) return;
    setErrorMsg(null);
    setIsSettingUp(true);
    setSetupProgress({
      stage: 'downloading-engine',
      percent: 0,
      transferred: 0,
      total: 0,
      message: 'Đang chuẩn bị tải xuống...',
    });
    try {
      const res = await window.xuehanziSpeech.setup(modelId);
      if (!mountedRef.current) return;
      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy tải xuống.') {
          setErrorMsg(res.error);
        }
      } else {
        handleSelectModel(modelId);
        await refreshStatus();
        notifySpeechConfigChanged();
      }
    } finally {
      if (mountedRef.current) {
        setIsSettingUp(false);
        setSetupProgress(null);
      }
    }
  };

  const handleDeleteModel = async (modelId: SpeechModelId) => {
    if (!window.xuehanziSpeech || isSettingUp) return;
    setErrorMsg(null);
    const res = await window.xuehanziSpeech.deleteModel(modelId);
    if (!mountedRef.current) return;
    if (!res.ok) {
      setErrorMsg(res.error || 'Không thể xóa mô hình.');
      return;
    }
    await refreshStatus();
    notifySpeechConfigChanged();
  };

  const handleCancelDownload = async () => {
    await window.xuehanziSpeech?.cancel().catch(() => {});
    if (mountedRef.current) {
      setIsSettingUp(false);
      setSetupProgress(null);
    }
  };

  const handleToggleDsp = () => {
    const next = !dspEnabled;
    setDspEnabled(next);
    setDspFilterEnabled(next);
    notifySpeechConfigChanged();
  };

  const handleChangeMic = (deviceId: string) => {
    setSelectedMicId(deviceId);
    saveMicDeviceId(deviceId);
    notifySpeechConfigChanged();
  };

  return (
    <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4 text-sm">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#C83E37] shrink-0" />
          <p className="text-xs font-bold text-[#1C1917]">
            Bộ nhận diện giọng nói luyện nói Offline (Sherpa-ONNX)
          </p>
        </div>
        <p className="text-[11px] text-stone-500 leading-relaxed">
          Mặc định dùng bản <strong>Siêu tốc (SenseVoice)</strong>. Bạn có thể
          tải thêm hoặc đổi sang <strong>Paraformer-zh</strong> ngay tại đây.
        </p>
      </div>

      {!isElectronSpeech ? (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
          Tính năng nhận diện giọng nói offline chỉ khả dụng trên ứng dụng{' '}
          <strong>XueHanzi Desktop</strong>.
        </div>
      ) : (
        <>
          {status?.legacyCleanedMB && status.legacyCleanedMB > 0 ? (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-[#15803D] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                Đã tự động dọn gói mô hình cũ (v1.8.x) và giải phóng ~
                {status.legacyCleanedMB} MB dung lượng máy.
              </span>
            </div>
          ) : null}

          {/* 2 Chinese-native model cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(status?.models ?? []).map((m) => {
              const isActive = selectedModel === m.id;
              const canUse = Boolean(status?.engineInstalled && m.installed);
              return (
                <div
                  key={m.id}
                  className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                    isActive && canUse
                      ? 'bg-red-50/40 border-[#C83E37] ring-2 ring-[#C83E37]/15'
                      : 'bg-white border-[#E7E2DA]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1C1917]">
                        {m.name}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600 shrink-0">
                        ~{m.sizeMB} MB
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1.5 leading-relaxed">
                      {m.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {canUse ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleSelectModel(m.id)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-[#15803D] text-white'
                              : 'bg-[#FAF8F5] border border-[#E7E2DA] text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isActive ? 'Đang dùng' : 'Chọn dùng'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isSettingUp}
                          onClick={() => handleDeleteModel(m.id)}
                          title="Xóa mô hình này để giải phóng ổ cứng"
                          className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] text-stone-500 hover:text-red-600 hover:border-red-200 cursor-pointer disabled:opacity-40"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={isSettingUp}
                        onClick={() => handleInstallModel(m.id)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C83E37] hover:bg-[#A9322C] text-white transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          Tải & Cài (~
                          {status?.engineInstalled ? m.sizeMB : m.sizeMB + 29}{' '}
                          MB)
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {isSettingUp && setupProgress && (
            <div className="p-3 rounded-xl bg-white border border-[#E7E2DA] space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#1C1917] flex items-center gap-2 min-w-0">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37] shrink-0" />
                  <span className="truncate">{setupProgress.message}</span>
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {setupProgress.total > 0 && (
                    <span className="text-stone-500 font-mono text-[11px]">
                      {formatBytesMB(setupProgress.transferred)} /{' '}
                      {formatBytesMB(setupProgress.total)}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleCancelDownload}
                    className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-stone-200 text-stone-600 hover:text-red-600 cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              </div>
              <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-[#C83E37] transition-all duration-200"
                  style={{ width: `${Math.max(4, setupProgress.percent)}%` }}
                />
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* DSP Filter Toggle */}
          <div className="pt-3 border-t border-[#E7E2DA] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#1C1917] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
                <span>Bộ lọc âm thanh DSP khi ghi âm</span>
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5">
                Cắt tiếng quạt/ù 85 Hz, làm rõ phụ âm xì, cắt khoảng lặng &amp;
                cân bằng âm lượng
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={dspEnabled}
              onClick={handleToggleDsp}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                dspEnabled ? 'bg-[#15803D]' : 'bg-stone-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                  dspEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Microphone Input Device Selector */}
          {micDevices.length > 0 && (
            <div className="pt-3 border-t border-[#E7E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label
                htmlFor="xhz-settings-mic"
                className="text-xs font-bold text-[#1C1917] flex items-center gap-1.5 shrink-0"
              >
                <Mic className="w-3.5 h-3.5 text-[#C83E37]" />
                <span>Micro ghi âm</span>
              </label>
              <select
                id="xhz-settings-mic"
                value={selectedMicId}
                onChange={(e) => handleChangeMic(e.target.value)}
                className="w-full sm:max-w-[260px] px-2.5 py-1.5 rounded-xl text-xs font-medium bg-white border border-[#E7E2DA] text-[#1C1917] focus:outline-none focus:border-[#C83E37]"
              >
                <option value="">
                  {window.xuehanziPlatform?.isMac
                    ? 'Mặc định của macOS'
                    : 'Mặc định của Windows'}
                </option>
                {micDevices.map((d) => (
                  <option key={d.deviceId} value={d.deviceId}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </>
      )}
    </div>
  );
}
