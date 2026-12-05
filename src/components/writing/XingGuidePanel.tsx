import { useMemo, useState } from 'react';
import {
  BookOpen,
  Feather,
  PenTool,
  Sparkles,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { XING_FONT_OPTIONS, type XingFontKey } from './utils';

type RadicalPosition = 'all' | 'left' | 'top-wrap' | 'bottom';

interface GoldenRule {
  num: string;
  title: string;
  zhTerm: string;
  summary: string;
}

interface XingRadicalItem {
  radical: string;
  nameVi: string;
  position: Exclude<RadicalPosition, 'all'>;
  exampleChar: string;
  examplePinyin: string;
  exampleMeaningVi: string;
  tipVi: string;
}

const GOLDEN_RULES: GoldenRule[] = [
  {
    num: '01',
    title: 'Liên bút · Khiên ti',
    zhTerm: '连笔 · 牵丝',
    summary:
      'Nối nét bằng sợi tơ mảnh (khiên ti), giữ tinh thần "bút đoạn ý liên" — dù nhấc bút khỏi giấy nhưng hướng đi vẫn tự nhiên đón sang đầu nét kế tiếp.',
  },
  {
    num: '02',
    title: 'Tỉnh lược nét',
    zhTerm: '省笔',
    summary:
      'Gộp các chấm và nét lặp rườm rà thành một đường cong mượt mà (ví dụ: 3 chấm 氵 gọn thành 2 nhịp; bỏ 2 ngang trong 贝; nét mác dài thu gọn thành chấm ngắn).',
  },
  {
    num: '03',
    title: 'Bút thuận biến hóa',
    zhTerm: '笔顺变化',
    summary:
      'Điều chỉnh linh hoạt thứ tự nét cho thuận đà cổ tay, chuyển các góc gập vuông cứng của Khải thư sang vê tròn (方变圆) để dòng mực trôi chảy không bị khựng.',
  },
  {
    num: '04',
    title: 'Khinh trọng nhịp điệu',
    zhTerm: '轻重节奏',
    summary:
      'Nét chính nhấn chắc có lực, nét nối lướt nhẹ thanh thoát; dáng chữ có thể hơi nghiêng hoặc co giãn thoáng đãng nhưng luôn giữ vững trọng tâm cân bằng.',
  },
];

const XING_RADICALS: XingRadicalItem[] = [
  {
    radical: '亻',
    nameVi: 'Nhân đứng (người)',
    position: 'left',
    exampleChar: '他',
    examplePinyin: 'tā',
    exampleMeaningVi: 'anh ấy',
    tipVi:
      'Phẩy và sổ nối liền thành một mạch uốn nhẹ, cuối nét sổ hất khẽ lên phải để đón sang phần thân chữ.',
  },
  {
    radical: '氵',
    nameVi: 'Ba chấm thủy (nước)',
    position: 'left',
    exampleChar: '海',
    examplePinyin: 'hǎi',
    exampleMeaningVi: 'biển',
    tipVi:
      'Chấm 1 viết tách gọn; chấm 2 và nét hất gộp thành 1 nét sổ-hất cong mềm (3 nét → 2 nét) hướng lên bên phải.',
  },
  {
    radical: '讠',
    nameVi: 'Bộ ngôn (lời nói)',
    position: 'left',
    exampleChar: '说',
    examplePinyin: 'shuō',
    exampleMeaningVi: 'nói',
    tipVi:
      'Chấm trên dẫn ý trực tiếp xuống ngang-gập-hất, góc gập vê tròn mượt mà không dừng bút cứng góc.',
  },
  {
    radical: '扌',
    nameVi: 'Tài gẩy / Thủ (tay)',
    position: 'left',
    exampleChar: '打',
    examplePinyin: 'dǎ',
    exampleMeaningVi: 'đánh, gọi',
    tipVi:
      'Nét ngang ngắn nối mềm xuống sổ móc, rồi từ đầu móc lướt thẳng lên thành nét hất sắc bén sang phải.',
  },
  {
    radical: '辶',
    nameVi: 'Quai xước (đi lại)',
    position: 'top-wrap',
    exampleChar: '这',
    examplePinyin: 'zhè',
    exampleMeaningVi: 'này',
    tipVi:
      'Chấm đầu có thể nối nhẹ hoặc lược gọn; phần gập biến thành đường cong chữ S uyển chuyển, mác đáy vươn rộng nâng chữ.',
  },
  {
    radical: '木',
    nameVi: 'Bộ mộc (cây cối)',
    position: 'left',
    exampleChar: '校',
    examplePinyin: 'xiào',
    exampleMeaningVi: 'trường học',
    tipVi:
      'Ngang nối sổ bằng vòng xoay nhẹ; nét mác thu thành chấm ngắn để nhường không gian cho bộ phận bên phải.',
  },
  {
    radical: '心',
    nameVi: 'Bộ tâm (trái tim)',
    position: 'bottom',
    exampleChar: '想',
    examplePinyin: 'xiǎng',
    exampleMeaningVi: 'nghĩ, nhớ',
    tipVi:
      'Nét ngọa câu nằm ngang mềm mại có độ đàn hồi; hai chấm phải nối khiên ti tạo thành vòng chữ V nhỏ gọn.',
  },
  {
    radical: '口',
    nameVi: 'Bộ khẩu (miệng)',
    position: 'left',
    exampleChar: '吃',
    examplePinyin: 'chī',
    exampleMeaningVi: 'ăn',
    tipVi:
      'Dáng trên rộng dưới hẹp, cố ý để hở nhẹ góc cho thoáng khí; nét ngang-gập và nét đáy lướt nhanh liền một nhịp.',
  },
  {
    radical: '女',
    nameVi: 'Bộ nữ (phụ nữ)',
    position: 'left',
    exampleChar: '好',
    examplePinyin: 'hǎo',
    exampleMeaningVi: 'tốt, khỏe',
    tipVi:
      'Điểm giao giữa hai nét phẩy được vê tròn mềm mại; nét ngang dài đổi thành nét hất chếch lên phải để nối nét.',
  },
  {
    radical: '艹',
    nameVi: 'Thảo đầu (cỏ cây)',
    position: 'top-wrap',
    exampleChar: '茶',
    examplePinyin: 'chá',
    exampleMeaningVi: 'trà',
    tipVi:
      'Giản lược thành 2 nhịp trái–phải nối ý (hoặc đi liền nét ngắn), dáng dẹt rộng che phủ hài hòa phần dưới.',
  },
  {
    radical: '宀',
    nameVi: 'Bộ miên (mái nhà)',
    position: 'top-wrap',
    exampleChar: '家',
    examplePinyin: 'jiā',
    exampleMeaningVi: 'nhà, gia đình',
    tipVi:
      'Chấm đỉnh nối liền mạch xuống ngang-móc, góc gập vê tròn, thân ngang hơi vồng nhẹ để ôm trọn phần dưới.',
  },
  {
    radical: '贝',
    nameVi: 'Bộ bối (vỏ sò, tiền)',
    position: 'bottom',
    exampleChar: '贵',
    examplePinyin: 'guì',
    exampleMeaningVi: 'đắt, quý',
    tipVi:
      'Tỉnh lược phần nét bên trong thành đường lượn nhẹ gọn gàng; khi nằm bên trái hất lên phải, khi ở đáy thu gọn.',
  },
  {
    radical: '纟',
    nameVi: 'Bộ mịch (sợi tơ)',
    position: 'left',
    exampleChar: '红',
    examplePinyin: 'hóng',
    exampleMeaningVi: 'màu đỏ',
    tipVi:
      'Hai góc gập phía trên vê tròn thành vòng xoắn mềm liên tiếp, kết thúc bằng nét hất dứt khoát hướng vào tâm chữ.',
  },
  {
    radical: '阝',
    nameVi: 'Bộ phụ / ấp (gò đất)',
    position: 'left',
    exampleChar: '院',
    examplePinyin: 'yuàn',
    exampleMeaningVi: 'viện, sân',
    tipVi:
      'Phần ngang-phẩy-cong-móc vê tròn liền một nét hình số "3" uyển chuyển, rồi kéo thẳng nét sổ dứt khoát.',
  },
  {
    radical: '广',
    nameVi: 'Bộ nghiễm (mái hiên)',
    position: 'top-wrap',
    exampleChar: '店',
    examplePinyin: 'diàn',
    exampleMeaningVi: 'cửa hàng',
    tipVi:
      'Chấm trên nối nhẹ sang ngang (hơi chếch lên phải), sau đó đưa nét phẩy dài uốn cong bao che trọn phần ruột.',
  },
  {
    radical: '门',
    nameVi: 'Bộ môn (cánh cửa)',
    position: 'top-wrap',
    exampleChar: '问',
    examplePinyin: 'wèn',
    exampleMeaningVi: 'hỏi',
    tipVi:
      'Cột trái ngắn gọn, cột phải dài vững; khung chữ mở thoáng, góc gập vê tròn và giản lược gọn các nét bên trong.',
  },
];

const POSITION_FILTERS: { key: RadicalPosition; label: string }[] = [
  { key: 'all', label: 'Tất cả (16)' },
  { key: 'left', label: 'Bộ bên trái (9)' },
  { key: 'top-wrap', label: 'Đầu / Bao ngoài (5)' },
  { key: 'bottom', label: 'Bộ dưới (2)' },
];

interface XingGuidePanelProps {
  selectedXingFont: XingFontKey;
  onSelectXingFont: (font: XingFontKey) => void;
  onPracticeRadicalChar: (char: string) => void;
}

export default function XingGuidePanel({
  selectedXingFont,
  onSelectXingFont,
  onPracticeRadicalChar,
}: XingGuidePanelProps) {
  const [positionFilter, setPositionFilter] = useState<RadicalPosition>('all');

  const activeFont =
    XING_FONT_OPTIONS.find((f) => f.key === selectedXingFont) ??
    XING_FONT_OPTIONS[0];

  const filteredRadicals = useMemo(() => {
    if (positionFilter === 'all') return XING_RADICALS;
    return XING_RADICALS.filter((r) => r.position === positionFilter);
  }, [positionFilter]);

  return (
    <div className="space-y-5">
      {/* Section 1: 4 Golden Rules of Classical Hành thư */}
      <section className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C83E37]/10 text-[#C83E37]">
              <Compass className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1C1917]">
                4 Nguyên tắc vàng của Hành thư (行书四大法则)
              </h3>
              <p className="text-xs text-stone-500">
                Nắm vững cốt lõi thư pháp Hành thư để chuyển nét mượt mà từ Khải thư
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-medium text-stone-600 ring-1 ring-[#E7E0D6]">
            <Sparkles className="h-3 w-3 text-[#D97706]" />
            Thư pháp cổ điển chuẩn mực
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GOLDEN_RULES.map((rule) => (
            <div
              key={rule.num}
              className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/85 p-3.5 transition hover:border-[#C83E37]/30"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-6 items-center justify-center rounded-md bg-[#C83E37] text-[10px] font-bold text-white">
                    {rule.num}
                  </span>
                  <h4 className="text-xs font-bold text-[#1C1917]">
                    {rule.title}
                  </h4>
                </div>
                <span className="font-kai text-xs font-semibold text-[#C83E37]" lang="zh-Hans">
                  {rule.zhTerm}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                {rule.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: 16 Common Radicals Khải ↔ Hành thư Interactive Table */}
      <section className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#F1ECE4] pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C1917] text-white">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1C1917]">
                Bảng 16 bộ thủ phổ biến: Khải thư ↔ Hành thư
              </h3>
              <p className="text-xs text-stone-500">
                Quan sát cách liên bút &amp; giản hóa từng bộ thủ, bấm để tập viết ngay trên bảng bút lông
              </p>
            </div>
          </div>

          {/* Font style preview toggle */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#FAF8F5] p-1">
            <Feather className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-stone-400" />
            {XING_FONT_OPTIONS.map((font) => {
              const active = font.key === selectedXingFont;
              return (
                <button
                  key={font.key}
                  type="button"
                  onClick={() => onSelectXingFont(font.key)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-[#C83E37] text-white shadow-2xs'
                      : 'text-stone-600 hover:text-[#1C1917]'
                  }`}
                >
                  {font.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Position filter pills */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {POSITION_FILTERS.map((tab) => {
            const active = positionFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPositionFilter(tab.key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#FAF8F5] text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 16 Radicals Responsive Grid */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredRadicals.map((item) => (
            <div
              key={item.radical}
              className="flex flex-col justify-between rounded-xl border border-[#EAE3D9] bg-[#FAF8F5]/75 p-3.5 transition hover:border-[#C83E37]/40 hover:bg-white hover:shadow-2xs"
            >
              <div>
                {/* Header: Radical Name + Example Word Info */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-kai inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C83E37]/10 text-base font-bold text-[#C83E37]"
                      lang="zh-Hans"
                    >
                      {item.radical}
                    </span>
                    <span className="text-xs font-bold text-[#1C1917]">
                      {item.nameVi}
                    </span>
                  </div>
                  <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-stone-600 ring-1 ring-[#E7E0D6]">
                    Mẫu: <strong className="font-kai text-[#1C1917]">{item.exampleChar}</strong>{' '}
                    ({item.examplePinyin} · {item.exampleMeaningVi})
                  </span>
                </div>

                {/* Side-by-side Kai vs Xing comparison boxes */}
                <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border border-[#EFE9E1] bg-white px-3 py-2.5">
                  {/* Khải thư side */}
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-medium text-stone-400">
                      Khải thư (楷书)
                    </span>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span
                        className="font-kai text-3xl leading-none text-stone-400"
                        lang="zh-Hans"
                      >
                        {item.radical}
                      </span>
                      <span
                        className="font-kai text-4xl leading-none text-[#1C1917]"
                        lang="zh-Hans"
                      >
                        {item.exampleChar}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 text-[#C83E37]/60" />

                  {/* Hành thư side */}
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-semibold text-[#C83E37]">
                      {activeFont.label} ({activeFont.zhLabel})
                    </span>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span
                        className={`${activeFont.className} text-3xl leading-none text-[#C83E37]/75`}
                        lang="zh-Hans"
                      >
                        {item.radical}
                      </span>
                      <span
                        className={`${activeFont.className} text-4xl leading-none text-[#1C1917]`}
                        lang="zh-Hans"
                      >
                        {item.exampleChar}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Concise Vietnamese stroke-connection tip */}
                <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
                  {item.tipVi}
                </p>
              </div>

              {/* 1-click practice button */}
              <button
                type="button"
                onClick={() => onPracticeRadicalChar(item.exampleChar)}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#C83E37]/30 bg-[#C83E37]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#C83E37] transition hover:bg-[#C83E37] hover:text-white active:scale-[0.99]"
              >
                <PenTool className="h-3.5 w-3.5" />
                Tập viết bộ thủ này (chữ 「{item.exampleChar}」)
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
