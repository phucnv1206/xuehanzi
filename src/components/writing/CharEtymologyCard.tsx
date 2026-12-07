import { BookMarked, Layers, Lightbulb, Sparkles } from 'lucide-react';
import type { CharInfo } from '../../types';

interface CharEtymologyCardProps {
  character: string;
  charInfo?: CharInfo;
}

export default function CharEtymologyCard({
  character,
  charInfo,
}: CharEtymologyCardProps) {
  if (!charInfo) {
    return (
      <section className="rounded-2xl border border-[#E7E0D6] bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E7E0D6] bg-[#FAF8F5]">
            <span className="font-kai text-2xl font-bold text-[#1C1917]" lang="zh-Hans">
              {character}
            </span>
          </div>
          <div className="min-w-0 text-xs text-stone-500">
            <span className="font-semibold text-[#1C1917]">
              Chiết tự &amp; Hán-Việt chữ 「{character}」
            </span>
            <p className="mt-0.5">
              Chữ này nằm ngoài bảng HSK 1–9 nên chưa có thẻ chiết tự — bạn vẫn có thể luyện nét chuẩn &amp; bút lông bình thường.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-[#E7E0D6] bg-white p-4 shadow-xs">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {/* Seal-style character + Hán-Việt badge */}
        <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:gap-1.5 sm:pr-1">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#C83E37]/25 bg-[#FAF8F5] shadow-inner">
            <span
              className="font-kai text-3xl font-bold leading-none text-[#1C1917]"
              lang="zh-Hans"
            >
              {character}
            </span>
          </div>
          <div className="sm:text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
              Âm Hán-Việt
            </div>
            <span className="mt-0.5 inline-block rounded-lg bg-[#C83E37]/10 px-2.5 py-0.5 text-xs font-bold tracking-wide text-[#C83E37]">
              {charInfo.hanViet}
            </span>
          </div>
        </div>

        {/* Radical, Decomposition, Mnemonic */}
        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {/* Bộ thủ */}
            <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 px-3 py-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-500">
                <BookMarked className="h-3.5 w-3.5 text-[#C83E37]" />
                Bộ thủ chính
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[#1C1917]" lang="zh-Hans">
                {charInfo.radical}
              </div>
            </div>

            {/* Cấu tạo / Chiết tự */}
            <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 px-3 py-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-500">
                <Layers className="h-3.5 w-3.5 text-[#D97706]" />
                Cấu tạo / Chiết tự
              </div>
              <div className="mt-0.5 font-kai text-xs font-semibold text-[#1C1917]" lang="zh-Hans">
                {charInfo.components}
              </div>
            </div>
          </div>

          {/* Mẹo nhớ chữ */}
          <div className="flex items-start gap-2 rounded-xl border border-[#D97706]/20 bg-[#D97706]/[0.06] px-3 py-2 text-xs leading-relaxed text-stone-700">
            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
            <div>
              <span className="inline-flex items-center gap-1 font-semibold text-[#9A5204]">
                Mẹo nhớ chữ
                <Sparkles className="h-3 w-3" />:
              </span>{' '}
              <span>{charInfo.mnemonicVi}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
