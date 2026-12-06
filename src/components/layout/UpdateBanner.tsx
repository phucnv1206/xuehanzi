import { useEffect, useRef } from 'react';

interface UpdateBannerProps {
  onStartUpdate: (info: UpdateCheckResult) => void;
  isUpdating: boolean;
}

/**
 * Startup Auto-Update Trigger:
 * Runs once when the desktop app launches. If a newer GitHub Release exists,
 * it immediately starts the in-app UpdateScreen (download -> apply -> restart)
 * without requiring a manual click. While the app remains open, users can still
 * check and apply updates manually from Settings -> Hệ thống & Cập nhật.
 */
export default function UpdateBanner({
  onStartUpdate,
  isUpdating,
}: UpdateBannerProps) {
  const onStartUpdateRef = useRef(onStartUpdate);
  onStartUpdateRef.current = onStartUpdate;
  const isUpdatingRef = useRef(isUpdating);
  isUpdatingRef.current = isUpdating;
  const startupCheckedRef = useRef(false);

  useEffect(() => {
    if (startupCheckedRef.current) return;
    const updater = window.xuehanziUpdater;
    if (!updater) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled || startupCheckedRef.current) return;
      startupCheckedRef.current = true;
      updater
        .checkForUpdate()
        .then((res) => {
          if (
            !cancelled &&
            !isUpdatingRef.current &&
            res.status === 'available' &&
            (res.asarUrl || res.downloadUrl)
          ) {
            onStartUpdateRef.current(res);
          }
        })
        .catch(() => {
          // Silent startup check: ignore offline/network errors
        });
    }, 450);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
