import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Volume2,
  Waves,
} from 'lucide-react';
import type {
  MandarinTone,
  PronunciationReport,
  SyllablePronunciationDetail,
} from '../../utils/pronunciationAnalysis';
import { speakChinese } from '../../utils/tts';

interface PronunciationBreakdownPanelProps {
  report: PronunciationReport;
  compact?: boolean;
}

const TONE_SHORT_LABELS: Record<MandarinTone, string> = {
  1: 'Thanh 1 (55)',
  2: 'Thanh 2 (35)',
  3: 'Thanh 3 (214)',
  4: 'Thanh 4 (51)',
  5: 'Thanh nhẹ',
};

function scoreBadgeTone(score: number): string {
  if (score >= 82) return 'text-[#15803D] bg-emerald-50 border-emerald-200';
  if (score >= 62) return 'text-amber-700 bg-amber-50 border-amber-200';
  return 'text-[#C83E37] bg-red-50 border-red-200';
}

function scoreBarFill(score: number): string {
  if (score >= 82) return 'bg-[#15803D]';
  if (score >= 62) return 'bg-[#D97706]';
  return 'bg-[#C83E37]';
}

function buildPolylinePath(
  points: number[],
  width: number,
  height: number,
  padX: number,
  padY: number,
): string {
  if (points.length === 0) return '';
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  return points
    .map((lv, idx) => {
      const x =
        points.length === 1
          ? padX + innerW / 2
          : padX + (idx / (points.length - 1)) * innerW;
      // Chao level 5 -> top (padY), level 1 -> bottom (padY + innerH)
      const clamped = Math.max(1, Math.min(5, lv));
      const y = padY + ((5 - clamped) / 4) * innerH;
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function PitchContourSvg({
  syllable,
  compact,
}: {
  syllable: SyllablePronunciationDetail;
  compact: boolean;
}) {
  const width = compact ? 220 : 280;
  const height = compact ? 96 : 112;
  const padX = 24;
  const padY = 12;

  const idealPath = buildPolylinePath(
    syllable.idealCurve,
    width,
    height,
    padX,
    padY,
  );
  const userPath = buildPolylinePath(
    syllable.pitchPoints,
    width,
    height,
    padX,
    padY,
  );
  const userStroke =
    syllable.toneScore >= 80
      ? '#15803D'
      : syllable.toneScore >= 60
        ? '#D97706'
        : '#C83E37';

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto max-w-[280px] select-none"
      role="img"
      aria-label={`Biểu đồ cao độ F0 cho chữ ${syllable.char}`}
    >
      {/* Chao 5-level horizontal grid lines (5 = high .. 1 = low) */}
      {[5, 4, 3, 2, 1].map((lv) => {
        const y = padY + ((5 - lv) / 4) * (height - padY * 2);
        return (
          <g key={lv}>
            <line
              x1={padX}
              y1={y}
              x2={width - 8}
              y2={y}
              stroke="#E7E2DA"
              strokeWidth={lv === 3 ? 1 : 0.75}
              strokeDasharray={lv === 3 ? '3 3' : undefined}
            />
            <text
              x={8}
              y={y + 3.5}
              fontSize="9"
              fill="#A8A29E"
              fontFamily="monospace"
            >
              {lv}
            </text>
          </g>
        );
      })}

      {/* Ideal canonical Mandarin Chao contour (dashed) */}
      {idealPath && (
        <path
          d={idealPath}
          fill="none"
          stroke="#A8A29E"
          strokeWidth={2.2}
          strokeDasharray="5 4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* User measured pYIN F0 contour (solid) */}
      {userPath && (
        <path
          d={userPath}
          fill="none"
          stroke={userStroke}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Endpoint dot on user curve */}
      {syllable.pitchPoints.length > 0 && (() => {
        const last = syllable.pitchPoints[syllable.pitchPoints.length - 1];
        const x = width - padX;
        const y = padY + ((5 - Math.max(1, Math.min(5, last))) / 4) * (height - padY * 2);
        return <circle cx={x} cy={y} r={3.5} fill={userStroke} />;
      })()}

      {syllable.pitchPoints.length === 0 && (
        <text
          x={width / 2}
          y={height / 2 + 3}
          textAnchor="middle"
          fontSize="10"
          fill="#A8A29E"
        >
          Chưa tách đủ khung hữu thanh F0
        </text>
      )}
    </svg>
  );
}

export default function PronunciationBreakdownPanel({
  report,
  compact = false,
}: PronunciationBreakdownPanelProps) {
  const defaultIdx = useMemo(() => {
    if (report.syllables.length === 0) return 0;
    let worstIdx = 0;
    let worstScore = report.syllables[0].overallScore;
    for (let i = 1; i < report.syllables.length; i += 1) {
      if (report.syllables[i].overallScore < worstScore) {
        worstScore = report.syllables[i].overallScore;
        worstIdx = i;
      }
    }
    return worstScore < 85 ? worstIdx : 0;
  }, [report]);

  const [selectedIdx, setSelectedIdx] = useState<number>(defaultIdx);

  useEffect(() => {
    setSelectedIdx(defaultIdx);
  }, [defaultIdx]);

  if (report.syllables.length === 0) return null;

  const selected = report.syllables[selectedIdx] ?? report.syllables[0];

  const metrics = [
    { label: 'Thanh điệu (F0)', score: report.toneScore },
    { label: 'Thanh mẫu', score: report.initialScore },
    { label: 'Vận mẫu', score: report.finalScore },
    { label: 'Trôi chảy', score: report.fluencyScore },
  ];

  return (
    <div
      className={`rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] ${
        compact ? 'p-3 space-y-3' : 'p-4 space-y-4'
      }`}
    >
      {/* Header + 4-Dimension Gauges */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
            <Activity className="w-3.5 h-3.5 text-[#C83E37]" />
            <span>Phân tích phát âm F0 · Thanh mẫu · Vận mẫu</span>
          </div>
          {report.speakerF0Hz.median > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 bg-white border border-[#E7E2DA] px-2 py-0.5 rounded-full">
              <Waves className="w-3 h-3 text-[#C83E37]" />
              Dải giọng: {report.speakerF0Hz.min}–{report.speakerF0Hz.max} Hz
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-white border border-[#E7E2DA] px-2.5 py-2 space-y-1"
            >
              <div className="flex items-center justify-between gap-1 text-[11px]">
                <span className="text-stone-500 font-medium truncate">
                  {m.label}
                </span>
                <span className="font-bold text-[#1C1917] tabular-nums">
                  {m.score}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${scoreBarFill(m.score)}`}
                  style={{ width: `${Math.max(4, m.score)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clickable Syllable Selector Ribbon */}
      <div className="space-y-1.5">
        <p className="text-[11px] text-stone-500">
          Chạm vào từng chữ bên dưới để xem đường cao độ F0 và chẩn đoán âm vị:
        </p>
        <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto pr-0.5">
          {report.syllables.map((syl, idx) => {
            const isSelected = idx === selectedIdx;
            const toneStyle = scoreBadgeTone(syl.overallScore);
            return (
              <button
                key={`${syl.char}-${idx}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`inline-flex flex-col items-center px-2 py-1 rounded-xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/20 shadow-xs'
                    : `${toneStyle} hover:opacity-90`
                }`}
              >
                <span className="font-kai text-base font-bold leading-tight text-[#1C1917]">
                  {syl.char}
                </span>
                <span className="text-[10px] font-medium text-stone-600 leading-tight">
                  {syl.sandhiApplied
                    ? `${syl.writtenPinyin}→${syl.spokenPinyin}`
                    : syl.spokenPinyin}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Selected Syllable Inspector: F0 Pitch Contour + Phoneme Metrics */}
      {selected && (
        <div className="rounded-xl bg-white border border-[#E7E2DA] p-3 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-3 items-center">
          <div className="flex flex-col items-center bg-[#FAF8F5] rounded-xl border border-[#EDE8E0] px-2.5 py-2">
            <PitchContourSvg syllable={selected} compact={compact} />
            <div className="flex items-center gap-3 text-[10px] text-stone-500 mt-0.5">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 border-t-2 border-dashed border-stone-400" />
                Mẫu {TONE_SHORT_LABELS[selected.expectedTone]}
              </span>
              <span className="inline-flex items-center gap-1">
                <span
                  className={`w-3 border-t-2 ${
                    selected.toneScore >= 80
                      ? 'border-[#15803D]'
                      : selected.toneScore >= 60
                        ? 'border-[#D97706]'
                        : 'border-[#C83E37]'
                  }`}
                />
                F0 của bạn
              </span>
            </div>
          </div>

          <div className="space-y-2 min-w-0 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-kai text-2xl font-bold text-[#1C1917]">
                  {selected.char}
                </span>
                <div>
                  <div className="text-xs font-bold text-[#C83E37]">
                    {selected.spokenPinyin}
                    {selected.sandhiApplied && (
                      <span className="ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                        Biến điệu từ {selected.writtenPinyin}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-stone-500">
                    Thanh mẫu: <strong>{selected.initial || '∅'}</strong> · Vận mẫu:{' '}
                    <strong>{selected.final || '—'}</strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => speakChinese(selected.char, 0.8)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] hover:border-[#C83E37] text-[11px] font-semibold text-stone-700 hover:text-[#C83E37] cursor-pointer"
                title="Nghe chậm chữ này"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#C83E37]" />
                Nghe chữ này
              </button>
            </div>

            {/* Acoustic badges: F0 / VOT / Fricative Spectral Centroid */}
            <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
              <span
                className={`px-2 py-0.5 rounded-md border ${scoreBadgeTone(selected.toneScore)}`}
              >
                Thanh điệu F0: {selected.toneScore}%
              </span>
              <span
                className={`px-2 py-0.5 rounded-md border ${scoreBadgeTone(selected.initialScore)}`}
              >
                Thanh mẫu: {selected.initialScore}%
              </span>
              <span
                className={`px-2 py-0.5 rounded-md border ${scoreBadgeTone(selected.finalScore)}`}
              >
                Vận mẫu: {selected.finalScore}%
              </span>
              {selected.votMs !== null && (
                <span className="px-2 py-0.5 rounded-md border border-stone-200 bg-stone-50 text-stone-600">
                  Bật hơi VOT: {selected.votMs} ms
                </span>
              )}
              {selected.fricativeCentroidHz !== null && (
                <span className="px-2 py-0.5 rounded-md border border-stone-200 bg-stone-50 text-stone-600">
                  Tần số âm xì: {selected.fricativeCentroidHz} Hz
                </span>
              )}
            </div>

            {/* Per-syllable diagnosis & mouth-position coaching */}
            {selected.issues.length > 0 ? (
              <div className="space-y-1.5">
                {selected.issues.map((iss, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] leading-relaxed border ${
                      iss.severity === 'error'
                        ? 'bg-red-50/70 border-red-200 text-red-900'
                        : 'bg-amber-50/80 border-amber-200 text-amber-900'
                    }`}
                  >
                    <span className="font-bold">{iss.label}: </span>
                    <span>{iss.tip}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg px-2.5 py-1.5 text-[11px] bg-emerald-50/80 border border-emerald-200 text-[#15803D] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Phát âm chuẩn! Đường cao độ {TONE_SHORT_LABELS[selected.expectedTone]}, thanh mẫu và vận mẫu đều khớp mẫu.
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Top Recurring Coaching Summary across the utterance */}
      {report.topIssues.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-stone-700">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Điểm cần cải thiện ưu tiên</span>
          </div>
          <div className="space-y-1.5">
            {report.topIssues.map((item) => (
              <div
                key={item.kind}
                className="flex items-start gap-2 rounded-xl bg-white border border-amber-200/80 px-3 py-2 text-[11px] text-stone-700"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <span className="font-bold text-[#1C1917]">{item.title}</span>{' '}
                  <span className="font-kai text-[#C83E37] font-semibold">
                    ({item.chars.join(' · ')})
                  </span>
                  <span className="text-stone-600"> — {item.tip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
