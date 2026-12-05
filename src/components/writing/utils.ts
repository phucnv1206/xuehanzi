export type GridStyle = 'mi' | 'tian' | 'blank';

export type XingFontKey = 'xing-1' | 'xing-2' | 'xing-3';

export type WritingScriptMode = 'kai' | 'xing';

export interface XingFontOption {
  key: XingFontKey;
  label: string;
  zhLabel: string;
  fontName: string;
  className: string;
  description: string;
}

export const XING_FONT_OPTIONS: XingFontOption[] = [
  {
    key: 'xing-1',
    label: 'Hành Khải',
    zhLabel: '行楷',
    fontName: 'Ma Shan Zheng',
    className: 'font-xing-1',
    description: 'Cân bằng giữa Khải thư và Hành thư, nét rõ ràng, dễ học theo.',
  },
  {
    key: 'xing-2',
    label: 'Hành Thảo',
    zhLabel: '行草',
    fontName: 'Liu Jian Mao Cao',
    className: 'font-xing-2',
    description: 'Liên bút phóng khoáng, tốc độ nhanh, giàu nhịp điệu thư pháp.',
  },
  {
    key: 'xing-3',
    label: 'Phóng khoáng',
    zhLabel: '龙藏',
    fontName: 'Long Cang',
    className: 'font-xing-3',
    description: 'Nét bút mềm mại, uyển chuyển, mang khí chất bút lông cổ điển.',
  },
];

export interface GridOption {
  key: GridStyle;
  label: string;
  zhLabel: string;
}

export const GRID_OPTIONS: GridOption[] = [
  { key: 'mi', label: 'Mễ tự cách', zhLabel: '米字格' },
  { key: 'tian', label: 'Điền tự cách', zhLabel: '田字格' },
  { key: 'blank', label: 'Trống', zhLabel: '空白' },
];

export interface InkPreset {
  id: string;
  label: string;
  color: string;
}

export const INK_PRESETS: InkPreset[] = [
  { id: 'ink', label: 'Mực tàu', color: '#1C1917' },
  { id: 'cinnabar', label: 'Đỏ son', color: '#B91C1C' },
  { id: 'cobalt', label: 'Xanh lam', color: '#1D4ED8' },
];

export interface CalligraphyTip {
  title: string;
  zhTerm: string;
  detail: string;
}

export const CALLIGRAPHY_TIPS: CalligraphyTip[] = [
  {
    title: 'Liên bút tự nhiên',
    zhTerm: '连笔',
    detail:
      'Trong Hành thư, cuối nét trước thường có sợi tơ mảnh (khiên ti) dẫn sang đầu nét sau thay vì nhấc hẳn bút như Khải thư.',
  },
  {
    title: 'Giản hóa nét lặp',
    zhTerm: '减省',
    detail:
      'Các bộ chấm (氵, 灬, 讠) hoặc nét gấp vuông góc được bo tròn, gộp gọn để giữ dòng chảy liền mạch và tốc độ viết nhanh.',
  },
  {
    title: 'Nhịp độ nhấn – lướt',
    zhTerm: '提按节奏',
    detail:
      'Nhấn chậm đầu nét và góc ngoặt để tạo độ đậm; lướt nhanh và nhấc nhẹ tay ở thân/đuôi nét để tạo thanh sắc sắc sảo.',
  },
  {
    title: 'Dáng chữ sinh động',
    zhTerm: '左低右高',
    detail:
      'Nét ngang trong Hành thư thường hơi chếch lên về bên phải (5°–8°), giúp chữ có thần thái bay bổng mà vẫn vững trọng tâm.',
  },
];

const CJK_REGEX = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/g;

/**
 * Extract only valid CJK ideographs from a Chinese word or user-entered string,
 * automatically ignoring punctuation, spaces, Latin characters, and digits.
 */
export function extractHanziChars(input: string): string[] {
  const matches = input.match(CJK_REGEX);
  return matches ? Array.from(matches) : [];
}

/**
 * Remove tone marks from Pinyin for accent-insensitive search matching.
 */
export function normalizeSearchText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/ü/g, 'u')
    .trim();
}
