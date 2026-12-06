import { useEffect, useState } from 'react';

/**
 * Keeps an overlay/drawer mounted briefly while its exit animation plays.
 */
export function useAnimatedVisibility(isOpen: boolean, exitDurationMs = 220) {
  const [shouldRender, setShouldRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setShouldRender(false);
    }, exitDurationMs);
    return () => window.clearTimeout(timer);
  }, [isOpen, exitDurationMs]);

  return {
    shouldRender: isOpen || shouldRender,
    isClosing: !isOpen && shouldRender,
  };
}
