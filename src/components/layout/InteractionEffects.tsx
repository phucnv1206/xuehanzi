import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { playClickSound } from '../../utils/soundEffects';

interface BurstItem {
  id: number;
  x: number;
  y: number;
  kind: 'ripple' | 'spark' | 'petal' | 'ink-drop';
}

const SPARK_VECTORS = [
  { dx: 0, dy: -28 },
  { dx: 24, dy: -14 },
  { dx: 24, dy: 14 },
  { dx: 0, dy: 28 },
  { dx: -24, dy: 14 },
  { dx: -24, dy: -14 },
];

const PETAL_VECTORS = [
  { dx: -26, dy: -22, rot: -45 },
  { dx: 26, dy: -18, rot: 40 },
  { dx: -20, dy: 22, rot: -110 },
  { dx: 24, dy: 20, rot: 95 },
];

const INK_SPECK_VECTORS = [
  { dx: -24, dy: -20, size: 5, delay: '15ms' },
  { dx: 26, dy: -16, size: 4, delay: '40ms' },
  { dx: -18, dy: 24, size: 4, delay: '30ms' },
  { dx: 22, dy: 22, size: 5.5, delay: '10ms' },
];

const MAX_BURSTS = 12;
const BURST_LIFETIME_MS = 600;

export default function InteractionEffects() {
  const { settings } = useSettingsStore();
  const [bursts, setBursts] = useState<BurstItem[]>([]);

  const clickEffectRef = useRef(settings.clickEffect);
  const clickSoundRef = useRef(settings.clickSound);
  clickEffectRef.current = settings.clickEffect;
  clickSoundRef.current = settings.clickSound;

  const nextIdRef = useRef(1);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const rawTarget = event.target;
      if (!(rawTarget instanceof Element)) return;

      const interactive = rawTarget.closest(
        'button, [role="button"], a',
      ) as HTMLElement | null;
      if (!interactive) return;

      if (
        interactive.matches(':disabled') ||
        interactive.getAttribute('aria-disabled') === 'true'
      ) {
        return;
      }

      const soundId = clickSoundRef.current;
      if (
        soundId !== 'off' &&
        !interactive.closest('[data-no-global-sound="true"]')
      ) {
        playClickSound(soundId);
      }

      const effectId = clickEffectRef.current;
      if (effectId === 'none') return;

      if (effectId === 'bounce') {
        interactive.classList.remove('xh-btn-bounce');
        void interactive.offsetWidth;
        interactive.classList.add('xh-btn-bounce');
        const bounceTimer = window.setTimeout(() => {
          interactive.classList.remove('xh-btn-bounce');
          timers.delete(bounceTimer);
        }, 320);
        timers.add(bounceTimer);
        return;
      }

      const id = nextIdRef.current++;
      const x = event.clientX;
      const y = event.clientY;

      setBursts((prev) => {
        const trimmed =
          prev.length >= MAX_BURSTS
            ? prev.slice(prev.length - (MAX_BURSTS - 1))
            : prev;
        return [...trimmed, { id, x, y, kind: effectId }];
      });

      const cleanupTimer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
        timers.delete(cleanupTimer);
      }, BURST_LIFETIME_MS);
      timers.add(cleanupTimer);
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[90] overflow-hidden"
      aria-hidden="true"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="fixed"
          style={{ left: burst.x, top: burst.y }}
        >
          {burst.kind === 'ripple' && (
            <span className="xh-ripple-ring" />
          )}

          {burst.kind === 'spark' &&
            SPARK_VECTORS.map((vec, idx) => (
              <span
                key={idx}
                className="xh-spark-dot"
                style={
                  {
                    '--dx': `${vec.dx}px`,
                    '--dy': `${vec.dy}px`,
                    backgroundColor:
                      idx % 2 === 0
                        ? 'var(--app-accent, #C83E37)'
                        : '#F59E0B',
                  } as CSSProperties
                }
              />
            ))}

          {burst.kind === 'petal' &&
            PETAL_VECTORS.map((vec, idx) => (
              <span
                key={idx}
                className="xh-petal-leaf"
                style={
                  {
                    '--dx': `${vec.dx}px`,
                    '--dy': `${vec.dy}px`,
                    '--rot': `${vec.rot}deg`,
                    backgroundColor:
                      idx % 2 === 0
                        ? '#F472B6'
                        : 'var(--app-accent, #C83E37)',
                  } as CSSProperties
                }
              />
            ))}

          {burst.kind === 'ink-drop' && (
            <>
              <span className="xhz-ink-drop-blot" />
              <span className="xhz-ink-drop-ring" />
              {INK_SPECK_VECTORS.map((vec, idx) => (
                <span
                  key={idx}
                  className="xhz-ink-drop-speck"
                  style={
                    {
                      width: `${vec.size}px`,
                      height: `${vec.size}px`,
                      animationDelay: vec.delay,
                      '--dx': `${vec.dx}px`,
                      '--dy': `${vec.dy}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </>
          )}
        </div>
      ))}
    </div>
  );
}
