import { BookMarked, CheckCircle2, Circle } from 'lucide-react';
import type { WordStatus } from '../../types';

interface StatusPillsProps {
  status: WordStatus;
  onChange: (status: WordStatus) => void;
  compact?: boolean;
}

const STATUS_OPTIONS: {
  value: WordStatus;
  label: string;
  shortLabel: string;
  icon: typeof Circle;
  activeClass: string;
}[] = [
  {
    value: 'new',
    label: 'Chưa học',
    shortLabel: 'Chưa học',
    icon: Circle,
    activeClass:
      'bg-stone-700 text-white border-stone-700 shadow-xs',
  },
  {
    value: 'learning',
    label: 'Đang học',
    shortLabel: 'Đang học',
    icon: BookMarked,
    activeClass:
      'bg-[#D97706] text-white border-[#D97706] shadow-xs',
  },
  {
    value: 'mastered',
    label: 'Đã thuộc',
    shortLabel: 'Đã thuộc',
    icon: CheckCircle2,
    activeClass:
      'bg-[#15803D] text-white border-[#15803D] shadow-xs',
  },
];

export function StatusBadge({ status }: { status: WordStatus }) {
  if (status === 'mastered') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-[#15803D] border border-emerald-200">
        <CheckCircle2 className="w-3 h-3" />
        Đã thuộc
      </span>
    );
  }
  if (status === 'learning') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-[#D97706] border border-amber-200">
        <BookMarked className="w-3 h-3" />
        Đang học
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-500 border border-stone-200">
      <Circle className="w-3 h-3" />
      Chưa học
    </span>
  );
}

export default function StatusPills({
  status,
  onChange,
  compact = false,
}: StatusPillsProps) {
  return (
    <div
      className="inline-flex items-center rounded-lg bg-[#F5F1EB] p-0.5 border border-[#E7E2DA]"
      role="group"
      aria-label="Trạng thái học từ"
    >
      {STATUS_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const isActive = status === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange(opt.value);
            }}
            className={`inline-flex items-center gap-1 rounded-md border transition-all cursor-pointer font-medium ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
            } ${
              isActive
                ? opt.activeClass
                : 'border-transparent text-stone-600 hover:text-[#1C1917] hover:bg-white/80'
            }`}
          >
            <Icon className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
            <span>{compact ? opt.shortLabel : opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
