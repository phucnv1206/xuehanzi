import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AudioLines,
  BookOpen,
  CheckCircle2,
  Cpu,
  Info,
  Lightbulb,
  Loader2,
  Mic,
  Repeat,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  Wind,
} from 'lucide-react';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import {
  encodeBlobTo16kMonoWavDetailed,
  normalizeSimplifiedChinese,
  scoreChineseSpeechWithPronunciation,
  type SpeechScoreResult,
} from '../../utils/speechScoring';
import PronunciationBreakdownPanel from './PronunciationBreakdownPanel';
import {
  acquireOptimizedMicStream,
  createOptimizedMediaRecorder,
} from '../../utils/micDevice';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../layout/PageTransition';

export interface PronunciationGuidePanelProps {
  selectedModel: SpeechModelId;
  isModelReady: boolean;
  onOpenModelPanel: () => void;
}

type GuideSubTab = 'tones' | 'initials' | 'finals' | 'sandhi';

interface PracticeTarget {
  id: string;
  zh: string;
  pinyin: string;
  spokenPinyin?: string;
  vi: string;
  categoryLabel: string;
  tip: string;
}

/* ==========================================================================
   1. TONES DATA (4 Thanh điệu & Thanh nhẹ)
   ========================================================================== */

interface ToneItem {
  id: string;
  toneNumber: string;
  contour: string;
  name: string;
  color: string;
  softBg: string;
  border: string;
  syllable: string;
  hanzi: string;
  demoZh: string;
  demoPinyin: string;
  demoMeaning: string;
  howTo: string;
  viMistake: string;
  practice: PracticeTarget;
}

const TONE_ITEMS: ToneItem[] = [
  {
    id: 'tone-1',
    toneNumber: 'Thanh 1',
    contour: '55',
    name: 'Ngang cao, giữ đều',
    color: '#C83E37',
    softBg: 'bg-red-50/70',
    border: 'border-red-200',
    syllable: 'mā',
    hanzi: '妈',
    demoZh: '妈妈',
    demoPinyin: 'māma',
    demoMeaning: 'mẹ',
    howTo:
      'Đặt giọng ở mức cao nhất thoải mái (mức 5) rồi kéo thẳng đều, không lên cũng không hạ đuôi.',
    viMistake:
      'Người Việt hay đọc thấp ở mức giữa (như thanh ngang tiếng Việt) hoặc hơi hạ cuối giọng. Hãy nâng cao hẳn giọng ngay từ đầu âm tiết.',
    practice: {
      id: 'tone-1-prac',
      zh: '妈妈喝咖啡',
      pinyin: 'māma hē kāfēi',
      vi: 'Mẹ uống cà phê',
      categoryLabel: 'Thanh 1 (55 · Cao đều)',
      tip: 'Giữ cao và phẳng đều ở các âm thanh 1: mā, hē, kā, fēi.',
    },
  },
  {
    id: 'tone-2',
    toneNumber: 'Thanh 2',
    contour: '35',
    name: 'Đi lên gọn từ giữa lên cao',
    color: '#2563EB',
    softBg: 'bg-blue-50/70',
    border: 'border-blue-200',
    syllable: 'má',
    hanzi: '麻',
    demoZh: '麻烦',
    demoPinyin: 'máfán',
    demoMeaning: 'phiền phức',
    howTo:
      'Bắt đầu từ tầm giữa (mức 3) rồi vuốt thẳng lên cao (mức 5) dứt khoát, gần giống giọng hỏi ngạc nhiên ngắn gọn "Hả?".',
    viMistake:
      'Đừng võng xuống trước khi đi lên (như dấu hỏi) và đừng ngập ngừng ở cuối. Lên một mạch dứt khoát.',
    practice: {
      id: 'tone-2-prac',
      zh: '明天学习中文',
      pinyin: 'míngtiān xuéxí Zhōngwén',
      vi: 'Ngày mai học tiếng Trung',
      categoryLabel: 'Thanh 2 (35 · Đi lên)',
      tip: 'Lên giọng dứt khoát ở míng, xué, xí, wén.',
    },
  },
  {
    id: 'tone-3',
    toneNumber: 'Thanh 3',
    contour: '214',
    name: 'Hạ sâu cổ họng rồi móc nhẹ lên',
    color: '#15803D',
    softBg: 'bg-emerald-50/70',
    border: 'border-emerald-200',
    syllable: 'mǎ',
    hanzi: '马',
    demoZh: '马上',
    demoPinyin: 'mǎshàng',
    demoMeaning: 'lập tức / ngay',
    howTo:
      'Đọc đầy đủ khi đứng một mình hoặc cuối câu: từ mức 2 hạ thật trầm xuống đáy (mức 1) rồi mới móc nhẹ lên (mức 4). Trong câu nói thực tế trước thanh khác, thường chỉ đọc nửa thanh 3 (hạ trầm 21).',
    viMistake:
      'Hay nhầm thành dấu hỏi tiếng Việt nên móc lên quá sớm mà chưa hạ đủ trầm. Chìa khóa của thanh 3 là độ trầm sâu ở đáy giọng.',
    practice: {
      id: 'tone-3-prac',
      zh: '我很喜欢小狗',
      pinyin: 'wǒ hěn xǐhuan xiǎogǒu',
      spokenPinyin: 'wó hěn xǐhuan xiáogǒu',
      vi: 'Tôi rất thích chó con',
      categoryLabel: 'Thanh 3 (214 · Trầm sâu)',
      tip: 'Chú ý hạ sâu giọng ở các âm thanh 3; đứng trước thanh 3 khác sẽ đổi lên thanh 2.',
    },
  },
  {
    id: 'tone-4',
    toneNumber: 'Thanh 4',
    contour: '51',
    name: 'Rơi nhanh, mạnh, dứt khoát',
    color: '#D97706',
    softBg: 'bg-amber-50/70',
    border: 'border-amber-200',
    syllable: 'mà',
    hanzi: '骂',
    demoZh: '再见',
    demoPinyin: 'zàijiàn',
    demoMeaning: 'tạm biệt',
    howTo:
      'Bắt đầu thật cao (mức 5) rồi rơi thẳng xuống đáy (mức 1) thật nhanh, gọn và có lực như ra lệnh ngắn gọn.',
    viMistake:
      'Thường kéo dài âm cuối thành dấu huyền hoặc đọc trầm nặng ngay từ đầu. Thanh 4 phải khởi đầu cao và kết thúc thật gọn, không kéo đuôi.',
    practice: {
      id: 'tone-4-prac',
      zh: '谢谢大家再见',
      pinyin: 'xièxie dàjiā zàijiàn',
      vi: 'Cảm ơn mọi người, tạm biệt',
      categoryLabel: 'Thanh 4 (51 · Rơi dứt khoát)',
      tip: 'Nhấn cao rồi hạ nhanh gọn ở xiè, dà, zài, jiàn.',
    },
  },
  {
    id: 'tone-0',
    toneNumber: 'Thanh nhẹ',
    contour: 'Nhẹ',
    name: 'Ngắn, nhẹ, thả lỏng hơi',
    color: '#57534E',
    softBg: 'bg-stone-100/80',
    border: 'border-stone-300',
    syllable: 'ma',
    hanzi: '吗',
    demoZh: '你好吗',
    demoPinyin: 'nǐ hǎo ma',
    demoMeaning: 'bạn khỏe không',
    howTo:
      'Không có dấu thanh điệu; đọc thật ngắn (khoảng nửa độ dài âm thường), thả lỏng lực hơi. Cao độ cao hay thấp phụ thuộc tự nhiên vào thanh đứng trước nó.',
    viMistake:
      'Hay đọc rõ và nặng như thanh 1 khiến câu nghe cứng, thiếu tự nhiên. Hãy lướt nhẹ và dứt hơi sớm.',
    practice: {
      id: 'tone-0-prac',
      zh: '谢谢你的东西',
      pinyin: 'xièxie nǐ de dōngxi',
      vi: 'Cảm ơn đồ của bạn',
      categoryLabel: 'Thanh nhẹ (Ngắn · Lướt)',
      tip: 'Lướt thật nhẹ và ngắn ở chữ thứ hai của 谢谢 (xie), 的 (de) và 东西 (xi).',
    },
  },
];

interface ToneContrastPair {
  id: string;
  label: string;
  items: { zh: string; pinyin: string; vi: string }[];
  practiceZh: string;
  practicePinyin: string;
  spokenPinyin?: string;
  practiceVi: string;
  tip: string;
}

const TONE_SERIES_DRILLS: ToneContrastPair[] = [
  {
    id: 'series-ma',
    label: 'Chuỗi 4 thanh: mā · má · mǎ · mà',
    items: [
      { zh: '妈', pinyin: 'mā', vi: 'mẹ' },
      { zh: '麻', pinyin: 'má', vi: 'vừng / tê' },
      { zh: '马', pinyin: 'mǎ', vi: 'ngựa' },
      { zh: '骂', pinyin: 'mà', vi: 'mắng' },
    ],
    practiceZh: '妈，麻，马，骂',
    practicePinyin: 'mā, má, mǎ, mà',
    practiceVi: 'mẹ · vừng · ngựa · mắng',
    tip: 'Ngắt nhịp nhẹ giữa 4 chữ để nghe rõ biên độ 55 → 35 → 214 → 51.',
  },
  {
    id: 'series-tang',
    label: 'Chuỗi 4 thanh: tāng · táng · tǎng · tàng',
    items: [
      { zh: '汤', pinyin: 'tāng', vi: 'canh' },
      { zh: '糖', pinyin: 'táng', vi: 'đường' },
      { zh: '躺', pinyin: 'tǎng', vi: 'nằm' },
      { zh: '烫', pinyin: 'tàng', vi: 'nóng bỏng' },
    ],
    practiceZh: '喝汤，吃糖，躺下，很烫',
    practicePinyin: 'hē tāng, chī táng, tǎngxià, hěn tàng',
    practiceVi: 'uống canh · ăn kẹo · nằm xuống · rất nóng',
    tip: 'Luyện kết hợp thanh mẫu bật hơi t với đủ 4 thanh điệu.',
  },
  {
    id: 'series-shu',
    label: 'Chuỗi 4 thanh: shū · shú · shǔ · shù',
    items: [
      { zh: '书', pinyin: 'shū', vi: 'sách' },
      { zh: '熟', pinyin: 'shú', vi: 'chín / quen' },
      { zh: '鼠', pinyin: 'shǔ', vi: 'chuột' },
      { zh: '树', pinyin: 'shù', vi: 'cây' },
    ],
    practiceZh: '看书，熟悉，老鼠，大树',
    practicePinyin: 'kànshū, shúxī, lǎoshǔ, dàshù',
    practiceVi: 'đọc sách · quen thuộc · con chuột · cây lớn',
    tip: 'Giữ lưỡi uốn đều cho âm sh đồng thời đổi đúng cao độ 4 thanh.',
  },
];

const TONE_MINIMAL_PAIRS: ToneContrastPair[] = [
  {
    id: 'pair-mai',
    label: 'Thanh 3 vs Thanh 4 (rất dễ nhầm)',
    items: [
      { zh: '买东西', pinyin: 'mǎi dōngxi', vi: 'mua đồ' },
      { zh: '卖东西', pinyin: 'mài dōngxi', vi: 'bán đồ' },
    ],
    practiceZh: '买东西，卖东西',
    practicePinyin: 'mǎi dōngxi, mài dōngxi',
    practiceVi: 'mua đồ — bán đồ',
    tip: '买 (mǎi) hạ trầm sâu; 卖 (mài) rơi mạnh dứt khoát từ trên cao.',
  },
  {
    id: 'pair-shui',
    label: 'Đảo thứ tự thanh 3 và thanh 4',
    items: [
      { zh: '水饺', pinyin: 'shuǐjiǎo', vi: 'sủi cảo (đọc: shuíjiǎo)' },
      { zh: '睡觉', pinyin: 'shuìjiào', vi: 'đi ngủ' },
    ],
    practiceZh: '吃水饺，去睡觉',
    practicePinyin: 'chī shuǐjiǎo, qù shuìjiào',
    spokenPinyin: 'chī shuíjiǎo, qù shuìjiào',
    practiceVi: 'ăn sủi cảo — đi ngủ',
    tip: '水饺 có 2 thanh 3 nên đọc thành shuíjiǎo; 睡觉 cả hai đều rơi gọn thanh 4.',
  },
  {
    id: 'pair-lianxi',
    label: 'Thanh 4+2 vs Thanh 2+4',
    items: [
      { zh: '练习', pinyin: 'liànxí', vi: 'luyện tập' },
      { zh: '联系', pinyin: 'liánxì', vi: 'liên hệ' },
    ],
    practiceZh: '天天练习，经常联系',
    practicePinyin: 'tiāntiān liànxí, jīngcháng liánxì',
    practiceVi: 'ngày nào cũng luyện tập — thường xuyên liên hệ',
    tip: '练习 rơi trước rồi lên (4→2); 联系 lên trước rồi rơi gọn (2→4).',
  },
  {
    id: 'pair-laoshi',
    label: 'Thanh 1 vs Thanh nhẹ (đổi nghĩa hoàn toàn)',
    items: [
      { zh: '老师', pinyin: 'lǎoshī', vi: 'thầy / cô giáo' },
      { zh: '老实', pinyin: 'lǎoshi', vi: 'thật thà' },
    ],
    practiceZh: '老师很老实',
    practicePinyin: 'lǎoshī hěn lǎoshi',
    practiceVi: 'Thầy giáo rất thật thà',
    tip: '老师 giữ âm shī cao đều; 老实 thả nhẹ và ngắn ở âm shi.',
  },
];

/* ==========================================================================
   2. 21 INITIALS DATA (21 Thanh mẫu)
   ========================================================================== */

interface InitialItem {
  symbol: string;
  aspirated?: 'yes' | 'no';
  mouthTip: string;
  sampleZh: string;
  samplePinyin: string;
  sampleVi: string;
}

interface InitialGroup {
  id: string;
  title: string;
  subtitle: string;
  placement: string;
  badgeColor: string;
  items: InitialItem[];
}

const INITIAL_GROUPS: InitialGroup[] = [
  {
    id: 'labial',
    title: 'Nhóm 1 · Âm hai môi & môi-răng',
    subtitle: 'b · p · m · f',
    placement:
      'b, p, m khép chặt hai môi rồi bật mở; riêng f đặt răng cửa trên chạm nhẹ môi dưới và thổi luồng hơi ma sát ra ngoài.',
    badgeColor: 'bg-red-50 text-[#C83E37] border-red-200',
    items: [
      {
        symbol: 'b',
        aspirated: 'no',
        mouthTip: 'Hai môi khép mở nhẹ, không bật hơi (gần như "p" nhẹ, không rung như "b" Việt).',
        sampleZh: '爸爸',
        samplePinyin: 'bàba',
        sampleVi: 'bố',
      },
      {
        symbol: 'p',
        aspirated: 'yes',
        mouthTip: 'Khép môi nén hơi rồi bật mạnh luồng gió ra ngoài.',
        sampleZh: '朋友',
        samplePinyin: 'péngyou',
        sampleVi: 'bạn bè',
      },
      {
        symbol: 'm',
        aspirated: 'no',
        mouthTip: 'Hai môi khép, rung thanh quản cho âm thoát qua mũi (giống "m" Việt).',
        sampleZh: '米饭',
        samplePinyin: 'mǐfàn',
        sampleVi: 'cơm',
      },
      {
        symbol: 'f',
        aspirated: 'no',
        mouthTip: 'Răng trên chạm môi dưới, thổi hơi ra đều (giống "ph" Việt).',
        sampleZh: '房间',
        samplePinyin: 'fángjiān',
        sampleVi: 'căn phòng',
      },
    ],
  },
  {
    id: 'alveolar',
    title: 'Nhóm 2 · Âm đầu lưỡi giữa',
    subtitle: 'd · t · n · l',
    placement:
      'Đầu lưỡi chạm nhẹ mặt sau chân răng cửa trên (lợi trên) rồi bật xuống; khẩu hình thoải mái, không uốn lưỡi.',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    items: [
      {
        symbol: 'd',
        aspirated: 'no',
        mouthTip: 'Không bật hơi, giống "t" nhẹ của tiếng Việt (tuyệt đối không đọc thành "đ" Việt).',
        sampleZh: '大家',
        samplePinyin: 'dàjiā',
        sampleVi: 'mọi người',
      },
      {
        symbol: 't',
        aspirated: 'yes',
        mouthTip: 'Đầu lưỡi bật mạnh luồng hơi rõ (giống "th" Việt nhưng gọn sắc hơn).',
        sampleZh: '天气',
        samplePinyin: 'tiānqì',
        sampleVi: 'thời tiết',
      },
      {
        symbol: 'n',
        aspirated: 'no',
        mouthTip: 'Đầu lưỡi chạm lợi trên, luồng âm thoát qua mũi (giống "n" Việt).',
        sampleZh: '牛奶',
        samplePinyin: 'niúnǎi',
        sampleVi: 'sữa bò',
      },
      {
        symbol: 'l',
        aspirated: 'no',
        mouthTip: 'Đầu lưỡi chạm lợi trên, hơi thoát hai bên cạnh lưỡi (giống "l" Việt).',
        sampleZh: '老师',
        samplePinyin: 'lǎoshī',
        sampleVi: 'thầy cô giáo',
      },
    ],
  },
  {
    id: 'velar',
    title: 'Nhóm 3 · Âm gốc lưỡi (cuống lưỡi)',
    subtitle: 'g · k · h',
    placement:
      'Nâng phần gốc lưỡi phía sau chạm sát ngạc mềm trong khoang miệng để chặn hoặc tạo ma sát cho luồng hơi.',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    items: [
      {
        symbol: 'g',
        aspirated: 'no',
        mouthTip: 'Không bật hơi, giống "c/k" nhẹ của tiếng Việt (không rung như "g" Việt).',
        sampleZh: '哥哥',
        samplePinyin: 'gēge',
        sampleVi: 'anh trai',
      },
      {
        symbol: 'k',
        aspirated: 'yes',
        mouthTip: 'Bật luồng hơi mạnh từ cuống lưỡi (gần "kh" gọn, dứt khoát).',
        sampleZh: '咖啡',
        samplePinyin: 'kāfēi',
        sampleVi: 'cà phê',
      },
      {
        symbol: 'h',
        aspirated: 'no',
        mouthTip: 'Thổi hơi ma sát nhẹ ở gốc lưỡi, nghe nằm giữa "h" và "kh" tiếng Việt.',
        sampleZh: '喝茶',
        samplePinyin: 'hē chá',
        sampleVi: 'uống trà',
      },
    ],
  },
  {
    id: 'palatal',
    title: 'Nhóm 4 · Âm mặt lưỡi',
    subtitle: 'j · q · x',
    placement:
      'Đặt đầu lưỡi thấp sau hàm răng dưới, nâng mặt lưỡi lên sát vòm miệng cứng, khóe miệng hơi kéo sang hai bên. Chỉ ghép với i và ü (viết bỏ dấu thành u).',
    badgeColor: 'bg-emerald-50 text-[#15803D] border-emerald-200',
    items: [
      {
        symbol: 'j',
        aspirated: 'no',
        mouthTip: 'Không bật hơi, gần "ch" mềm không chu môi, mặt lưỡi ép nhẹ rồi thả.',
        sampleZh: '今天',
        samplePinyin: 'jīntiān',
        sampleVi: 'hôm nay',
      },
      {
        symbol: 'q',
        aspirated: 'yes',
        mouthTip: 'Cùng vị trí như j nhưng bật hơi gió mạnh qua mặt lưỡi.',
        sampleZh: '请问',
        samplePinyin: 'qǐngwèn',
        sampleVi: 'xin hỏi',
      },
      {
        symbol: 'x',
        aspirated: 'no',
        mouthTip: 'Xì nhẹ luồng hơi mỏng qua khe mặt lưỡi (gần "x" mềm, không uốn lưỡi).',
        sampleZh: '学习',
        samplePinyin: 'xuéxí',
        sampleVi: 'học tập',
      },
    ],
  },
  {
    id: 'dental',
    title: 'Nhóm 5 · Âm đầu lưỡi trước (thẳng lưỡi)',
    subtitle: 'z · c · s',
    placement:
      'Giữ lưỡi thẳng phẳng, đầu lưỡi chạm nhẹ mặt sau răng cửa trên, hai hàm răng khép hờ. Tuyệt đối KHÔNG cong lưỡi.',
    badgeColor: 'bg-sky-50 text-sky-800 border-sky-200',
    items: [
      {
        symbol: 'z',
        aspirated: 'no',
        mouthTip: 'Không bật hơi, bật gọn ở đầu lưỡi sát răng (gần "tx/ch" dẹt môi).',
        sampleZh: '早上',
        samplePinyin: 'zǎoshang',
        sampleVi: 'buổi sáng',
      },
      {
        symbol: 'c',
        aspirated: 'yes',
        mouthTip: 'Bật hơi mạnh qua khe răng tạo tiếng "ts" sắc rõ luồng gió.',
        sampleZh: '菜单',
        samplePinyin: 'càidān',
        sampleVi: 'thực đơn',
      },
      {
        symbol: 's',
        aspirated: 'no',
        mouthTip: 'Xì luồng hơi mảnh đều qua khe răng cửa (giống "x" thẳng lưỡi).',
        sampleZh: '散步',
        samplePinyin: 'sànbù',
        sampleVi: 'đi dạo',
      },
    ],
  },
  {
    id: 'retroflex',
    title: 'Nhóm 6 · Âm đầu lưỡi sau (uốn lưỡi)',
    subtitle: 'zh · ch · sh · r',
    placement:
      'Cong đầu lưỡi ngược lên phía vòm miệng cứng sau chân răng trên, môi hơi chu nhẹ để âm dày và ấm hơn nhóm z, c, s.',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
    items: [
      {
        symbol: 'zh',
        aspirated: 'no',
        mouthTip: 'Uốn lưỡi, không bật hơi (gần âm "tr" nặng nhưng dứt khoát, không rung).',
        sampleZh: '中国',
        samplePinyin: 'Zhōngguó',
        sampleVi: 'Trung Quốc',
      },
      {
        symbol: 'ch',
        aspirated: 'yes',
        mouthTip: 'Uốn lưỡi và bật luồng hơi dày mạnh từ khe vòm miệng.',
        sampleZh: '吃饭',
        samplePinyin: 'chīfàn',
        sampleVi: 'ăn cơm',
      },
      {
        symbol: 'sh',
        aspirated: 'no',
        mouthTip: 'Uốn lưỡi xì luồng hơi ấm dày (gần "s" uốn lưỡi).',
        sampleZh: '时间',
        samplePinyin: 'shíjiān',
        sampleVi: 'thời gian',
      },
      {
        symbol: 'r',
        aspirated: 'no',
        mouthTip: 'Uốn lưỡi giống sh nhưng rung nhẹ dây thanh quản, KHÔNG rung đầu lưỡi như "r" Việt.',
        sampleZh: '认识',
        samplePinyin: 'rènshi',
        sampleVi: 'quen biết',
      },
    ],
  },
];

interface ContrastPairCard {
  id: string;
  pairLabel: string;
  left: { symbol: string; zh: string; pinyin: string; vi: string };
  right: { symbol: string; zh: string; pinyin: string; vi: string };
  practiceZh: string;
  practicePinyin: string;
  practiceVi: string;
  tip: string;
}

const ASPIRATION_PAIRS: ContrastPairCard[] = [
  {
    id: 'asp-bp',
    pairLabel: 'b (không bật hơi) ↔ p (bật hơi)',
    left: { symbol: 'b', zh: '爸爸', pinyin: 'bàba', vi: 'bố' },
    right: { symbol: 'p', zh: '跑步', pinyin: 'pǎobù', vi: 'chạy bộ' },
    practiceZh: '爸爸跑步',
    practicePinyin: 'bàba pǎobù',
    practiceVi: 'Bố chạy bộ',
    tip: 'Chữ 跑 (pǎo) phải bật rõ luồng gió từ hai môi; chữ 爸 và 步 không bật hơi.',
  },
  {
    id: 'asp-dt',
    pairLabel: 'd (không bật hơi) ↔ t (bật hơi)',
    left: { symbol: 'd', zh: '大家', pinyin: 'dàjiā', vi: 'mọi người' },
    right: { symbol: 't', zh: '他们', pinyin: 'tāmen', vi: 'họ' },
    practiceZh: '大家和他们',
    practicePinyin: 'dàjiā hé tāmen',
    practiceVi: 'Mọi người và họ',
    tip: 'Đọc 大 gần như "ta" nhẹ không hơi; đọc 他 bật gió rõ ở đầu lưỡi.',
  },
  {
    id: 'asp-gk',
    pairLabel: 'g (không bật hơi) ↔ k (bật hơi)',
    left: { symbol: 'g', zh: '哥哥', pinyin: 'gēge', vi: 'anh trai' },
    right: { symbol: 'k', zh: '看书', pinyin: 'kànshū', vi: 'đọc sách' },
    practiceZh: '哥哥看书',
    practicePinyin: 'gēge kànshū',
    practiceVi: 'Anh trai đọc sách',
    tip: 'Đọc 哥 (gē) gọn không bật gió; đọc 看 (kàn) đẩy hơi mạnh từ gốc lưỡi.',
  },
  {
    id: 'asp-jq',
    pairLabel: 'j (không bật hơi) ↔ q (bật hơi)',
    left: { symbol: 'j', zh: '见面', pinyin: 'jiànmiàn', vi: 'gặp mặt' },
    right: { symbol: 'q', zh: '七点', pinyin: 'qī diǎn', vi: '7 giờ' },
    practiceZh: '七点见面',
    practicePinyin: 'qī diǎn jiànmiàn',
    practiceVi: '7 giờ gặp mặt',
    tip: 'Giữ mặt lưỡi sát vòm cứng: 七 (qī) bật hơi gió mạnh, 见 (jiàn) bật nhẹ không hơi.',
  },
  {
    id: 'asp-zc',
    pairLabel: 'z (không bật hơi) ↔ c (bật hơi)',
    left: { symbol: 'z', zh: '早上', pinyin: 'zǎoshang', vi: 'buổi sáng' },
    right: { symbol: 'c', zh: '买菜', pinyin: 'mǎi cài', vi: 'đi chợ mua rau' },
    practiceZh: '早上买菜',
    practicePinyin: 'zǎoshang mǎi cài',
    practiceVi: 'Buổi sáng đi mua rau',
    tip: 'Lưỡi thẳng sau răng cửa: 早 (zǎo) không gió; 菜 (cài) bật luồng gió sắc "ts".',
  },
  {
    id: 'asp-zhch',
    pairLabel: 'zh (không bật hơi) ↔ ch (bật hơi)',
    left: { symbol: 'zh', zh: '知道', pinyin: 'zhīdào', vi: 'biết' },
    right: { symbol: 'ch', zh: '迟到', pinyin: 'chídào', vi: 'đến muộn' },
    practiceZh: '知道不迟到',
    practicePinyin: 'zhīdào bù chídào',
    practiceVi: 'Biết để không đến muộn',
    tip: 'Cùng uốn lưỡi: 知 (zhī) nén gọn không gió; 迟 (chí) đẩy mạnh luồng hơi ấm.',
  },
];

const RETROFLEX_PAIRS: ContrastPairCard[] = [
  {
    id: 'ret-zhz',
    pairLabel: 'zh (uốn lưỡi) ↔ z (thẳng lưỡi)',
    left: { symbol: 'zh', zh: '中国', pinyin: 'Zhōngguó', vi: 'Trung Quốc' },
    right: { symbol: 'z', zh: '走路', pinyin: 'zǒulù', vi: 'đi bộ' },
    practiceZh: '在中国走路',
    practicePinyin: 'zài Zhōngguó zǒulù',
    practiceVi: 'Đi bộ ở Trung Quốc',
    tip: 'Chữ 在, 走 thẳng lưỡi sát răng; chữ 中 uốn cong đầu lưỡi lên vòm cứng.',
  },
  {
    id: 'ret-chc',
    pairLabel: 'ch (uốn lưỡi) ↔ c (thẳng lưỡi)',
    left: { symbol: 'ch', zh: '吃饭', pinyin: 'chīfàn', vi: 'ăn cơm' },
    right: { symbol: 'c', zh: '菜单', pinyin: 'càidān', vi: 'thực đơn' },
    practiceZh: '看菜单吃饭',
    practicePinyin: 'kàn càidān chīfàn',
    practiceVi: 'Xem thực đơn ăn cơm',
    tip: '菜 (cài) bật hơi mảnh sát răng cửa; 吃 (chī) uốn cong lưỡi bật hơi dày.',
  },
  {
    id: 'ret-shs',
    pairLabel: 'sh (uốn lưỡi) ↔ s (thẳng lưỡi)',
    left: { symbol: 'sh', zh: '十', pinyin: 'shí', vi: 'số mười' },
    right: { symbol: 's', zh: '四', pinyin: 'sì', vi: 'số bốn' },
    practiceZh: '四是四，十是十',
    practicePinyin: 'sì shì sì, shí shì shí',
    practiceVi: 'Bốn là bốn, mười là mười (câu luyện lưỡi kinh điển)',
    tip: 'Đổi linh hoạt giữa s (thẳng lưỡi, âm mảnh) và sh (uốn lưỡi, âm dày).',
  },
  {
    id: 'ret-r',
    pairLabel: 'r (uốn lưỡi hữu thanh) · Phân biệt với l / d',
    left: { symbol: 'r', zh: '认识', pinyin: 'rènshi', vi: 'quen biết' },
    right: { symbol: 'r', zh: '热闹', pinyin: 'rènao', vi: 'náo nhiệt' },
    practiceZh: '认识很多人真热闹',
    practicePinyin: 'rènshi hěn duō rén zhēn rènao',
    practiceVi: 'Quen rất nhiều người thật náo nhiệt',
    tip: 'Cong đầu lưỡi lên giống sh rồi rung nhẹ thanh quản, giữ đầu lưỡi cố định không rung lắc.',
  },
];

/* ==========================================================================
   3. FINALS & TRICKY SOUNDS DATA (Vận mẫu & Âm khó)
   ========================================================================== */

interface TrickyFinalCard {
  id: string;
  badge: string;
  title: string;
  accent: string;
  rule: string;
  viTip: string;
  examples: { zh: string; pinyin: string; vi: string }[];
  practice: PracticeTarget;
}

const TRICKY_FINALS: TrickyFinalCard[] = [
  {
    id: 'final-u-umlaut',
    badge: 'ü · ju / qu / xu / yu',
    title: 'Âm tròn môi ü & quy tắc bỏ 2 chấm sau j, q, x, y',
    accent: 'border-red-200 bg-red-50/40',
    rule: 'Chu tròn môi nhỏ như đang chuẩn bị đọc "u", giữ nguyên khẩu hình môi tròn đó rồi phát ra âm "i".',
    viTip:
      'Cực kỳ quan trọng: ju, qu, xu, yu thực chất là jü, qü, xü, yü (bỏ 2 chấm cho gọn khi viết). Tuyệt đối KHÔNG đọc 去 (qù) thành "cu" hay 鱼 (yú) thành "du"!',
    examples: [
      { zh: '女人', pinyin: 'nǚrén', vi: 'phụ nữ' },
      { zh: '绿色', pinyin: 'lǜsè', vi: 'màu xanh lá' },
      { zh: '旅游', pinyin: 'lǚyóu', vi: 'du lịch' },
      { zh: '学习', pinyin: 'xuéxí', vi: 'học tập' },
      { zh: '去医院', pinyin: 'qù yīyuàn', vi: 'đi bệnh viện' },
      { zh: '下雨', pinyin: 'xiàyǔ', vi: 'trời mưa' },
    ],
    practice: {
      id: 'prac-umlaut',
      zh: '我喜欢去旅游和学习',
      pinyin: 'wǒ xǐhuan qù lǚyóu hé xuéxí',
      vi: 'Tôi thích đi du lịch và học tập',
      categoryLabel: 'Âm khó ü (ju · qu · xu · lǚ)',
      tip: 'Giữ môi tròn nhỏ ở cả 3 âm 去 (qù), 旅 (lǚ) và 学 (xué).',
    },
  },
  {
    id: 'final-er',
    badge: 'er · 儿 (Nhi hóa)',
    title: 'Âm uốn lưỡi er & hậu tố 儿',
    accent: 'border-amber-200 bg-amber-50/40',
    rule: 'Phát âm "ơ" đồng thời cuộn nhẹ đầu lưỡi lên hướng về vòm miệng trên (không chạm vào vòm miệng hay răng).',
    viTip:
      'Khi 儿 đứng cuối từ (一点儿, 哪儿, 好玩儿), người bản xứ hòa âm uốn lưỡi ngay vào cuối âm tiết đứng trước chứ không tách thành 2 chữ rời.',
    examples: [
      { zh: '儿子', pinyin: 'érzi', vi: 'con trai' },
      { zh: '耳朵', pinyin: 'ěrduo', vi: 'đôi tai' },
      { zh: '一点儿', pinyin: 'yìdiǎnr', vi: 'một chút' },
      { zh: '哪儿', pinyin: 'nǎr', vi: 'ở đâu' },
      { zh: '好玩儿', pinyin: 'hǎowánr', vi: 'vui / thú vị' },
    ],
    practice: {
      id: 'prac-er',
      zh: '这儿有一点儿好玩儿',
      pinyin: 'zhèr yǒu yìdiǎnr hǎowánr',
      vi: 'Chỗ này có chút thú vị',
      categoryLabel: 'Âm uốn lưỡi er / 儿',
      tip: 'Cuộn nhẹ đầu lưỡi ngay ở cuối mỗi âm zhèr, diǎnr, wánr.',
    },
  },
  {
    id: 'final-ian',
    badge: 'ian · üan',
    title: 'Vận mẫu ian & üan đọc gần "iên", không mở rộng "i-an"',
    accent: 'border-indigo-200 bg-indigo-50/40',
    rule: 'Trong ian và üan, chữ a được thu hẹp âm sắc gần giống chữ "ê/e" ngắn, nên tian nghe gần "thiên", mian gần "miên", yuan gần "duyên".',
    viTip:
      'Lỗi phổ biến nhất của người Việt là đọc 天 (tiān) thành "ti-an" há rộng miệng. Hãy khép nhẹ hàm để đọc mượt thành "tiên".',
    examples: [
      { zh: '今天', pinyin: 'jīntiān', vi: 'hôm nay' },
      { zh: '面条', pinyin: 'miàntiáo', vi: 'mì sợi' },
      { zh: '见面', pinyin: 'jiànmiàn', vi: 'gặp mặt' },
      { zh: '电影', pinyin: 'diànyǐng', vi: 'phim ảnh' },
      { zh: '很远', pinyin: 'hěn yuǎn', vi: 'rất xa' },
    ],
    practice: {
      id: 'prac-ian',
      zh: '今天见面吃面条',
      pinyin: 'jīntiān jiànmiàn chī miàntiáo',
      vi: 'Hôm nay gặp mặt ăn mì sợi',
      categoryLabel: 'Âm khó ian (đọc gần "iên")',
      tip: 'Khép nhẹ miệng ở tiān, jiàn, miàn để không bị thành "i-an".',
    },
  },
  {
    id: 'final-abbrev',
    badge: 'iu (iou) · ui (uei) · un (uen)',
    title: 'Bộ 3 vận mẫu viết tắt vẫn phải lướt âm giữa',
    accent: 'border-emerald-200 bg-emerald-50/40',
    rule: 'Khi ghép sau phụ âm đầu, nguyên âm giữa o / e được lược bỏ trên chữ viết, nhưng khi đọc vẫn lướt nhẹ âm giữa — nghe rất rõ ở thanh 3 và thanh 4.',
    viTip:
      'iu đọc gần "i-ôu" (六 liù, 九 jiǔ); ui đọc gần "u-ây" (水 shuǐ, 对 duì); un đọc gần "u-ân" (春 chūn, 准 zhǔn). Đừng đọc cộc như "iu / ui / un" tiếng Việt!',
    examples: [
      { zh: '牛奶', pinyin: 'niúnǎi', vi: 'sữa bò (nióu)' },
      { zh: '休息', pinyin: 'xiūxi', vi: 'nghỉ ngơi (xiōu)' },
      { zh: '水果', pinyin: 'shuǐguǒ', vi: 'hoa quả (shuěi)' },
      { zh: '对不起', pinyin: 'duìbuqǐ', vi: 'xin lỗi (duèi)' },
      { zh: '春天', pinyin: 'chūntiān', vi: 'mùa xuân (chuēn)' },
      { zh: '准备', pinyin: 'zhǔnbèi', vi: 'chuẩn bị (zhuěn)' },
    ],
    practice: {
      id: 'prac-abbrev',
      zh: '春天准备吃水果休息',
      pinyin: 'chūntiān zhǔnbèi chī shuǐguǒ xiūxi',
      spokenPinyin: 'chūntiān zhǔnbèi chī shuíguǒ xiūxi',
      vi: 'Mùa xuân chuẩn bị ăn hoa quả nghỉ ngơi',
      categoryLabel: 'Vận mẫu viết tắt iu / ui / un',
      tip: 'Lướt mềm âm giữa: chuēn (春), zhuěn (准), shuěi (水), xiōu (休).',
    },
  },
  {
    id: 'final-apical-i',
    badge: 'zi · ci · si · zhi · chi · shi · ri',
    title: 'Chữ i đặc biệt (đọc gần "ư") sau z, c, s và zh, ch, sh, r',
    accent: 'border-sky-200 bg-sky-50/40',
    rule: 'Sau 7 thanh mẫu này, chữ i KHÔNG phát âm là "i". Chỉ cần giữ nguyên vị trí lưỡi của phụ âm đầu và ngân nhẹ ra âm gần "ư".',
    viTip:
      'Đừng đọc 是 (shì) thành "si" hay 吃 (chī) thành "chi" như tiếng Việt. Giữ lưỡi ở đúng vị trí uốn/thẳng và ngân gọn.',
    examples: [
      { zh: '写字', pinyin: 'xiězì', vi: 'viết chữ' },
      { zh: '词典', pinyin: 'cídiǎn', vi: 'từ điển' },
      { zh: '公司', pinyin: 'gōngsī', vi: 'công ty' },
      { zh: '知道', pinyin: 'zhīdào', vi: 'biết' },
      { zh: '吃饭', pinyin: 'chīfàn', vi: 'ăn cơm' },
      { zh: '老师', pinyin: 'lǎoshī', vi: 'thầy cô' },
    ],
    practice: {
      id: 'prac-apical-i',
      zh: '老师在公司写字吃饭',
      pinyin: 'lǎoshī zài gōngsī xiězì chīfàn',
      vi: 'Thầy giáo viết chữ và ăn cơm ở công ty',
      categoryLabel: 'Âm i đặc biệt (ngân gần "ư")',
      tip: 'Ngân âm "ư" gọn ở 师 (shī), 司 (sī), 字 (zì), 吃 (chī).',
    },
  },
  {
    id: 'final-e-o',
    badge: 'e đơn · bo / po / mo / fo',
    title: 'Âm e đơn (ư-ơ) & âm o tròn môi sau b, p, m, f',
    accent: 'border-purple-200 bg-purple-50/40',
    rule: 'Chữ e đứng một mình (ge, ke, he, de, le) đọc nằm giữa "ư" và "ơ", khóe miệng hơi kéo ngang (khác với ie/üe đọc là "iê/uyê"). Chữ o sau b, p, m, f đọc lướt "u-ô".',
    viTip:
      'Khi đọc 喝 (hē), 饿 (è), 乐 (lè), đừng mở miệng tròn thành "ơ" Việt mà hơi bè môi nhẹ. Khi đọc 菠 (bō), 泼 (pō), 摸 (mō), hơi tròn môi "uô".',
    examples: [
      { zh: '喝茶', pinyin: 'hē chá', vi: 'uống trà' },
      { zh: '快乐', pinyin: 'kuàilè', vi: 'vui vẻ' },
      { zh: '特别', pinyin: 'tèbié', vi: 'đặc biệt (e đơn vs ie)' },
      { zh: '菠萝', pinyin: 'bōluó', vi: 'quả dứa' },
      { zh: '活泼', pinyin: 'huópō', vi: 'hoạt bát' },
      { zh: '模仿', pinyin: 'mófǎng', vi: 'bắt chước' },
    ],
    practice: {
      id: 'prac-eo',
      zh: '哥哥特别快乐地喝茶',
      pinyin: 'gēge tèbié kuàilè de hē chá',
      vi: 'Anh trai uống trà đặc biệt vui vẻ',
      categoryLabel: 'Âm e đơn (ư-ơ) & ie',
      tip: 'Phân biệt rõ e đơn trong 特 (tè), 乐 (lè), 喝 (hē) với ie trong 别 (bié).',
    },
  },
];

const FINALS_OVERVIEW_ROWS: {
  group: string;
  items: { final: string; sampleZh: string; samplePinyin: string }[];
}[] = [
  {
    group: '6 Vận mẫu đơn',
    items: [
      { final: 'a', sampleZh: '大', samplePinyin: 'dà' },
      { final: 'o', sampleZh: '我', samplePinyin: 'wǒ' },
      { final: 'e', sampleZh: '喝', samplePinyin: 'hē' },
      { final: 'i', sampleZh: '一', samplePinyin: 'yī' },
      { final: 'u', sampleZh: '书', samplePinyin: 'shū' },
      { final: 'ü', sampleZh: '鱼', samplePinyin: 'yú' },
    ],
  },
  {
    group: 'Vận mẫu kép phổ biến',
    items: [
      { final: 'ai', sampleZh: '爱', samplePinyin: 'ài' },
      { final: 'ei', sampleZh: '杯', samplePinyin: 'bēi' },
      { final: 'ao', sampleZh: '好', samplePinyin: 'hǎo' },
      { final: 'ou', sampleZh: '口', samplePinyin: 'kǒu' },
      { final: 'ie', sampleZh: '写', samplePinyin: 'xiě' },
      { final: 'üe', sampleZh: '月', samplePinyin: 'yuè' },
    ],
  },
  {
    group: 'Vận mẫu mũi trước (-n)',
    items: [
      { final: 'an', sampleZh: '看', samplePinyin: 'kàn' },
      { final: 'en', sampleZh: '人', samplePinyin: 'rén' },
      { final: 'in', sampleZh: '新', samplePinyin: 'xīn' },
      { final: 'ün', sampleZh: '云', samplePinyin: 'yún' },
      { final: 'ian', sampleZh: '天', samplePinyin: 'tiān' },
      { final: 'uan', sampleZh: '玩', samplePinyin: 'wán' },
    ],
  },
  {
    group: 'Vận mẫu mũi sau (-ng)',
    items: [
      { final: 'ang', sampleZh: '忙', samplePinyin: 'máng' },
      { final: 'eng', sampleZh: '冷', samplePinyin: 'lěng' },
      { final: 'ing', sampleZh: '听', samplePinyin: 'tīng' },
      { final: 'ong', sampleZh: '东', samplePinyin: 'dōng' },
      { final: 'iang', sampleZh: '想', samplePinyin: 'xiǎng' },
      { final: 'uang', sampleZh: '黄', samplePinyin: 'huáng' },
    ],
  },
];

/* ==========================================================================
   4. TONE SANDHI DATA (Quy tắc Biến điệu)
   ========================================================================== */

interface SandhiExample {
  id: string;
  zh: string;
  writtenPinyin: string;
  spokenPinyin: string;
  vi: string;
  note: string;
}

interface SandhiRuleGroup {
  id: string;
  title: string;
  formula: string;
  accent: string;
  summary: string;
  cases: {
    caseTitle: string;
    caseBadge: string;
    explanation: string;
    examples: SandhiExample[];
  }[];
}

const SANDHI_GROUPS: SandhiRuleGroup[] = [
  {
    id: 'sandhi-tone3',
    title: '1. Biến điệu Thanh 3',
    formula: '3 + 3 → 2 + 3',
    accent: 'bg-emerald-50 text-[#15803D] border-emerald-200',
    summary:
      'Thanh 3 đứng liền nhau sẽ rất khó đọc liên tiếp ở đáy giọng, nên người bản xứ tự động nâng thanh 3 phía trước lên thanh 2.',
    cases: [
      {
        caseTitle: 'Hai thanh 3 liền nhau → đổi thành 2 + 3',
        caseBadge: '3 + 3 → 2 + 3',
        explanation:
          'Thanh 3 thứ nhất đọc mượt lên thành thanh 2; thanh 3 thứ hai giữ nguyên.',
        examples: [
          {
            id: 's3-nihao',
            zh: '你好',
            writtenPinyin: 'nǐ hǎo',
            spokenPinyin: 'ní hǎo',
            vi: 'Xin chào',
            note: 'nǐ đổi thành ní, hǎo giữ nguyên thanh 3.',
          },
          {
            id: 's3-keyi',
            zh: '可以',
            writtenPinyin: 'kěyǐ',
            spokenPinyin: 'kéyǐ',
            vi: 'Có thể',
            note: 'kě đổi thành ké.',
          },
          {
            id: 's3-shuiguo',
            zh: '水果',
            writtenPinyin: 'shuǐguǒ',
            spokenPinyin: 'shuíguǒ',
            vi: 'Hoa quả',
            note: 'shuǐ đổi thành shuí.',
          },
          {
            id: 's3-yufa',
            zh: '语法',
            writtenPinyin: 'yǔfǎ',
            spokenPinyin: 'yúfǎ',
            vi: 'Ngữ pháp',
            note: 'yǔ đổi thành yú (giữ tròn môi ü).',
          },
        ],
      },
      {
        caseTitle: 'Chuỗi 3 thanh 3 liên tiếp → tách theo nhịp nghĩa',
        caseBadge: '2+2+3 hoặc ½3+2+3',
        explanation:
          'Nếu cụm tách kiểu [2 chữ + 1 chữ] đọc 2 + 2 + 3; nếu tách kiểu [1 chữ + 2 chữ] đọc nửa thanh 3 + 2 + 3 (nói nhanh cũng có thể đọc 2 + 2 + 3).',
        examples: [
          {
            id: 's3-zhanlanguan',
            zh: '展览馆',
            writtenPinyin: 'zhǎnlǎn + guǎn',
            spokenPinyin: 'zhánlán guǎn',
            vi: 'Nhà triển lãm (nhóm 2+1)',
            note: 'Cụm 2+1: hai âm đầu đều nâng lên thanh 2.',
          },
          {
            id: 's3-wohenhao',
            zh: '我很好',
            writtenPinyin: 'wǒ + hěn hǎo',
            spokenPinyin: 'wǒ hén hǎo',
            vi: 'Tôi rất khỏe (nhóm 1+2)',
            note: 'Chữ 我 hạ trầm nửa thanh 3, 很 đổi lên hén, 好 giữ thanh 3.',
          },
          {
            id: 's3-zhilaohu',
            zh: '纸老虎',
            writtenPinyin: 'zhǐ + lǎohǔ',
            spokenPinyin: 'zhǐ láohǔ',
            vi: 'Hổ giấy (nhóm 1+2)',
            note: '纸 đọc nửa thanh 3, 老 đổi thành láo.',
          },
          {
            id: 's3-xilianshui',
            zh: '洗脸水',
            writtenPinyin: 'xǐliǎn + shuǐ',
            spokenPinyin: 'xílián shuǐ',
            vi: 'Nước rửa mặt (nhóm 2+1)',
            note: 'Cụm 2+1: 洗 và 脸 đều đổi lên thanh 2.',
          },
        ],
      },
      {
        caseTitle: 'Nửa thanh 3 trước thanh 1, 2, 4 và thanh nhẹ',
        caseBadge: '214 → 21 (chỉ hạ trầm)',
        explanation:
          'Khi thanh 3 đứng trước thanh 1, 2, 4 hoặc thanh nhẹ, chỉ hạ giọng xuống thấp (21) rồi nối sang âm sau ngay mà không cần móc lên.',
        examples: [
          {
            id: 's3-laoshi',
            zh: '老师',
            writtenPinyin: 'lǎoshī',
            spokenPinyin: 'lǎo(21) shī',
            vi: 'Thầy cô giáo',
            note: 'Hạ trầm ở 老 rồi nâng thẳng lên cao ở 师.',
          },
          {
            id: 's3-beijing',
            zh: '北京',
            writtenPinyin: 'Běijīng',
            spokenPinyin: 'Běi(21) jīng',
            vi: 'Bắc Kinh',
            note: 'Đừng móc cao ở 北 mà nối gọn sang 京.',
          },
        ],
      },
    ],
  },
  {
    id: 'sandhi-yi',
    title: '2. Biến điệu của 一 (yī)',
    formula: 'yī → yí (trước thanh 4) · yì (trước thanh 1, 2, 3)',
    accent: 'bg-red-50 text-[#C83E37] border-red-200',
    summary:
      'Thanh gốc của 一 là thanh 1 (yī), nhưng trong giao tiếp chỉ giữ yī khi đếm số, số thứ tự hoặc đứng cuối từ.',
    cases: [
      {
        caseTitle: 'Giữ nguyên thanh 1 (yī): đếm số, số thứ tự, đứng cuối',
        caseBadge: 'Giữ yī',
        explanation: 'Khi đếm 1-2-3, đọc số điện thoại, số phòng, số thứ tự 第 一 hoặc đứng cuối từ.',
        examples: [
          {
            id: 'syi-123',
            zh: '一二三',
            writtenPinyin: 'yī èr sān',
            spokenPinyin: 'yī èr sān',
            vi: 'Một, hai, ba',
            note: 'Đếm số giữ nguyên thanh 1 yī.',
          },
          {
            id: 'syi-diyi',
            zh: '第一',
            writtenPinyin: 'dì-yī',
            spokenPinyin: 'dì-yī',
            vi: 'Thứ nhất',
            note: 'Số thứ tự luôn đọc nguyên yī.',
          },
        ],
      },
      {
        caseTitle: 'Đứng trước thanh 4 → đổi thành thanh 2 (yí)',
        caseBadge: 'yī + thanh 4 → yí',
        explanation: 'Để tránh hai thanh rơi liên tiếp, 一 trước thanh 4 nâng lên thanh 2 (yí).',
        examples: [
          {
            id: 'syi-yige',
            zh: '一个',
            writtenPinyin: 'yī gè',
            spokenPinyin: 'yí gè',
            vi: 'Một cái',
            note: '个 vốn là thanh 4 (gè) nên 一 đọc thành yí.',
          },
          {
            id: 'syi-yiding',
            zh: '一定',
            writtenPinyin: 'yīdìng',
            spokenPinyin: 'yídìng',
            vi: 'Nhất định',
            note: '定 là thanh 4 → đọc yídìng.',
          },
          {
            id: 'syi-yiyang',
            zh: '一样',
            writtenPinyin: 'yīyàng',
            spokenPinyin: 'yíyàng',
            vi: 'Giống nhau',
            note: '样 là thanh 4 → đọc yíyàng.',
          },
          {
            id: 'syi-yici',
            zh: '一次',
            writtenPinyin: 'yī cì',
            spokenPinyin: 'yí cì',
            vi: 'Một lần',
            note: '次 là thanh 4 → đọc yí cì.',
          },
        ],
      },
      {
        caseTitle: 'Đứng trước thanh 1, 2, 3 → đổi thành thanh 4 (yì)',
        caseBadge: 'yī + thanh 1/2/3 → yì',
        explanation: 'Trước các thanh 1, 2 hoặc 3, 一 rơi gọn thành thanh 4 (yì).',
        examples: [
          {
            id: 'syi-yitian',
            zh: '一天',
            writtenPinyin: 'yī tiān',
            spokenPinyin: 'yì tiān',
            vi: 'Một ngày (trước thanh 1)',
            note: '天 là thanh 1 → đọc yì tiān.',
          },
          {
            id: 'syi-yinian',
            zh: '一年',
            writtenPinyin: 'yī nián',
            spokenPinyin: 'yì nián',
            vi: 'Một năm (trước thanh 2)',
            note: '年 là thanh 2 → đọc yì nián.',
          },
          {
            id: 'syi-yiqi',
            zh: '一起',
            writtenPinyin: 'yīqǐ',
            spokenPinyin: 'yìqǐ',
            vi: 'Cùng nhau (trước thanh 3)',
            note: '起 là thanh 3 → đọc yìqǐ.',
          },
          {
            id: 'syi-kanyikan',
            zh: '看一看',
            writtenPinyin: 'kàn yī kàn',
            spokenPinyin: 'kàn yi kàn',
            vi: 'Xem thử một chút (kẹp giữa → thanh nhẹ)',
            note: 'Khi kẹp giữa động từ lặp lại, 一 lướt thành thanh nhẹ yi.',
          },
        ],
      },
    ],
  },
  {
    id: 'sandhi-bu',
    title: '3. Biến điệu của 不 (bù)',
    formula: 'bù → bú (chỉ đổi trước thanh 4)',
    accent: 'bg-amber-50 text-amber-800 border-amber-200',
    summary:
      'Quy tắc của 不 đơn giản hơn 一: thanh gốc là thanh 4 (bù), và chỉ đổi sang thanh 2 (bú) khi đứng ngay trước một thanh 4 khác.',
    cases: [
      {
        caseTitle: 'Giữ nguyên thanh 4 (bù) trước thanh 1, 2, 3 hoặc đứng riêng',
        caseBadge: 'bù + thanh 1/2/3 → bù',
        explanation: 'Đọc rơi gọn dứt khoát thanh 4 khi theo sau là thanh 1, 2 hoặc 3.',
        examples: [
          {
            id: 'sbu-buchi',
            zh: '不吃',
            writtenPinyin: 'bù chī',
            spokenPinyin: 'bù chī',
            vi: 'Không ăn (trước thanh 1)',
            note: 'Giữ nguyên thanh 4 bù.',
          },
          {
            id: 'sbu-buxing',
            zh: '不行',
            writtenPinyin: 'bù xíng',
            spokenPinyin: 'bù xíng',
            vi: 'Không được (trước thanh 2)',
            note: 'Giữ nguyên thanh 4 bù.',
          },
          {
            id: 'sbu-buhao',
            zh: '不好',
            writtenPinyin: 'bù hǎo',
            spokenPinyin: 'bù hǎo',
            vi: 'Không tốt (trước thanh 3)',
            note: 'Giữ nguyên thanh 4 bù.',
          },
        ],
      },
      {
        caseTitle: 'Đứng trước thanh 4 → đổi thành thanh 2 (bú)',
        caseBadge: 'bù + thanh 4 → bú',
        explanation: 'Cực kỳ phổ biến trong khẩu ngữ hàng ngày — hãy luyện thuộc phản xạ nói bú shì, bú duì, bú yào!',
        examples: [
          {
            id: 'sbu-bushi',
            zh: '不是',
            writtenPinyin: 'bù shì',
            spokenPinyin: 'bú shì',
            vi: 'Không phải',
            note: '是 là thanh 4 → 不 nâng lên thanh 2 bú.',
          },
          {
            id: 'sbu-budui',
            zh: '不对',
            writtenPinyin: 'bù duì',
            spokenPinyin: 'bú duì',
            vi: 'Không đúng',
            note: '对 là thanh 4 → đọc bú duì.',
          },
          {
            id: 'sbu-bucuo',
            zh: '不错',
            writtenPinyin: 'bù cuò',
            spokenPinyin: 'bú cuò',
            vi: 'Không tệ / Rất ổn',
            note: '错 là thanh 4 → đọc bú cuò.',
          },
          {
            id: 'sbu-bukeqi',
            zh: '不客气',
            writtenPinyin: 'bù kèqi',
            spokenPinyin: 'bú kèqi',
            vi: 'Đừng khách sáo',
            note: '客 là thanh 4 → đọc bú kèqi.',
          },
        ],
      },
      {
        caseTitle: 'Kẹp giữa cụm động từ / câu hỏi → đọc thanh nhẹ (bu)',
        caseBadge: 'Kẹp giữa → bu (nhẹ)',
        explanation: 'Trong câu hỏi chính phản (好不好) hoặc bổ ngữ khả năng (对不起, 来不及), 不 lướt thật nhẹ.',
        examples: [
          {
            id: 'sbu-haobuhao',
            zh: '好不好',
            writtenPinyin: 'hǎo bù hǎo',
            spokenPinyin: 'hǎo bu hǎo',
            vi: 'Có được không?',
            note: 'Lướt nhẹ chữ 不 ở giữa.',
          },
          {
            id: 'sbu-duibuqi',
            zh: '对不起',
            writtenPinyin: 'duì bù qǐ',
            spokenPinyin: 'duì bu qǐ',
            vi: 'Xin lỗi',
            note: 'Chữ 不 đọc thanh nhẹ ngắn giữa 对 và 起.',
          },
        ],
      },
    ],
  },
];

const DEFAULT_PRACTICE_BY_TAB: Record<GuideSubTab, PracticeTarget> = {
  tones: TONE_ITEMS[0].practice,
  initials: {
    id: 'init-default',
    zh: '知道不迟到',
    pinyin: 'zhīdào bù chídào',
    vi: 'Biết để không đến muộn',
    categoryLabel: 'Thanh mẫu · Bật hơi & Uốn lưỡi',
    tip: 'Phân biệt rõ 知 (zhī, uốn lưỡi không bật hơi) và 迟 (chí, uốn lưỡi bật hơi mạnh).',
  },
  finals: TRICKY_FINALS[0].practice,
  sandhi: {
    id: 'sandhi-default',
    zh: '你好，一个不错，不客气',
    pinyin: 'nǐ hǎo, yī gè bù cuò, bù kèqi',
    spokenPinyin: 'ní hǎo, yí gè bú cuò, bú kèqi',
    vi: 'Xin chào, một cái rất ổn, đừng khách sáo',
    categoryLabel: 'Biến điệu tổng hợp (Thanh 3 · 一 · 不)',
    tip: 'Đọc mượt: ní hǎo · yí gè · bú cuò · bú kèqi.',
  },
};

function formatShortTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function PronunciationGuidePanel({
  selectedModel,
  isModelReady,
  onOpenModelPanel,
}: PronunciationGuidePanelProps) {
  const [subTab, setSubTab] = useState<GuideSubTab>('tones');
  const [selectedToneId, setSelectedToneId] = useState<string>('tone-1');
  const [activeInitialGroup, setActiveInitialGroup] = useState<string>('all');
  const [practiceTarget, setPracticeTarget] = useState<PracticeTarget>(
    DEFAULT_PRACTICE_BY_TAB.tones,
  );

  // Quick Mic Practice State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribeMsg, setTranscribeMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastTranscript, setLastTranscript] = useState<string>('');
  const [scoreResult, setScoreResult] = useState<SpeechScoreResult | null>(
    null,
  );

  const mountedRef = useRef(true);
  const sessionSeqRef = useRef(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<number | null>(null);
  const recStartMsRef = useRef<number>(0);
  const recordedUrlRef = useRef<string | null>(null);
  const practiceCardRef = useRef<HTMLDivElement | null>(null);

  const selectedModelRef = useRef(selectedModel);
  selectedModelRef.current = selectedModel;
  const practiceTargetRef = useRef(practiceTarget);
  practiceTargetRef.current = practiceTarget;

  const isElectronSpeechAvailable =
    typeof window !== 'undefined' && Boolean(window.xuehanziSpeech);

  const releaseMicResources = useCallback(() => {
    if (timerIntervalRef.current !== null) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    const rec = mediaRecorderRef.current;
    if (rec) {
      rec.onstop = null;
      if (rec.state !== 'inactive') {
        try {
          rec.stop();
        } catch {
          // ignore
        }
      }
      mediaRecorderRef.current = null;
    }
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        try {
          track.stop();
        } catch {
          // ignore
        }
      }
      mediaStreamRef.current = null;
    }
    audioChunksRef.current = [];
  }, []);

  const revokeRecordedUrl = useCallback(() => {
    if (recordedUrlRef.current) {
      try {
        URL.revokeObjectURL(recordedUrlRef.current);
      } catch {
        // ignore
      }
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);
  }, []);

  const resetPracticeAudioAndCancel = useCallback(
    (cancelBackend = true) => {
      sessionSeqRef.current += 1;
      releaseMicResources();
      revokeRecordedUrl();
      stopSpeaking();
      setIsRecording(false);
      setIsTranscribing(false);
      setRecordingSeconds(0);
      setTranscribeMsg(null);
      setErrorMsg(null);
      setLastTranscript('');
      setScoreResult(null);
      if (cancelBackend) {
        window.xuehanziSpeech?.cancel().catch(() => {});
      }
    },
    [releaseMicResources, revokeRecordedUrl],
  );

  // Strict cleanup on unmount + progress subscription
  useEffect(() => {
    mountedRef.current = true;
    const unsub = window.xuehanziSpeech?.onTranscribeProgress((payload) => {
      if (!mountedRef.current) return;
      if (payload?.message) {
        setTranscribeMsg(payload.message);
      }
    });

    return () => {
      mountedRef.current = false;
      sessionSeqRef.current += 1;
      unsub?.();
      stopSpeaking();
      releaseMicResources();
      if (recordedUrlRef.current) {
        try {
          URL.revokeObjectURL(recordedUrlRef.current);
        } catch {
          // ignore
        }
        recordedUrlRef.current = null;
      }
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [releaseMicResources]);

  const handleSubTabChange = (nextTab: GuideSubTab) => {
    if (nextTab === subTab) return;
    resetPracticeAudioAndCancel(true);
    setSubTab(nextTab);
    setPracticeTarget(DEFAULT_PRACTICE_BY_TAB[nextTab]);
  };

  const selectPracticeTarget = (target: PracticeTarget, scrollOnSmall = true) => {
    resetPracticeAudioAndCancel(isTranscribing);
    setPracticeTarget(target);
    if (scrollOnSmall && typeof window !== 'undefined' && window.innerWidth < 1024) {
      practiceCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  };

  const handlePlayTts = (text: string, rate = 1.0) => {
    speakChinese(text, rate);
  };

  const transcribeBlob = async (
    blob: Blob,
    elapsedSec: number,
    sessionId: number,
  ) => {
    if (!window.xuehanziSpeech) {
      setErrorMsg(
        'Tính năng chấm phát âm chỉ khả dụng trên ứng dụng XueHanzi Desktop.',
      );
      return;
    }

    setIsTranscribing(true);
    setErrorMsg(null);
    setTranscribeMsg('Đang xử lý âm thanh...');

    try {
      const {
        wav: wavBytes,
        pcm,
        sampleRate,
        quality,
      } = await encodeBlobTo16kMonoWavDetailed(
        blob,
        260,
      );
      if (!mountedRef.current || sessionId !== sessionSeqRef.current) return;
      if (quality.snrHint === 'silent') {
        setErrorMsg(
          'Không nghe thấy tiếng nói từ micro. Hãy kiểm tra Micro đầu vào hoặc nói gần mic hơn.',
        );
        return;
      }

      setTranscribeMsg('Đang nhận diện phát âm tiếng Trung...');
      const res = await window.xuehanziSpeech.transcribe(
        wavBytes,
        selectedModelRef.current,
      );
      if (!mountedRef.current || sessionId !== sessionSeqRef.current) return;

      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy nhận diện.') {
          setErrorMsg(res.error);
        }
        return;
      }

      const normalized = normalizeSimplifiedChinese(res.text || '');
      setLastTranscript(normalized);

      const expected = practiceTargetRef.current.zh.trim();
      if (expected.length > 0) {
        const scored = scoreChineseSpeechWithPronunciation({
          expectedText: expected,
          expectedPinyin: practiceTargetRef.current.pinyin,
          spokenRawText: normalized,
          recordingSeconds: elapsedSec,
          pcm,
          sampleRate,
          asrTokens: res.tokens,
          asrTimestamps: res.timestamps,
        });
        setScoreResult(scored);
      } else {
        setScoreResult(null);
      }
    } catch (err) {
      if (!mountedRef.current || sessionId !== sessionSeqRef.current) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể chấm bản ghi âm. Vui lòng thử đọc lại.',
      );
    } finally {
      if (mountedRef.current && sessionId === sessionSeqRef.current) {
        setIsTranscribing(false);
        setTranscribeMsg(null);
      }
    }
  };

  const handleStartPracticeRecording = async () => {
    if (isRecording || isTranscribing) return;
    if (!isElectronSpeechAvailable) {
      setErrorMsg(
        'Tính năng chấm phát âm chỉ khả dụng trên ứng dụng XueHanzi Desktop.',
      );
      return;
    }
    if (!isModelReady) {
      onOpenModelPanel();
      setErrorMsg(
        'Vui lòng tải bộ nhận diện giọng nói (1 lần duy nhất) trước khi thử đọc chấm điểm.',
      );
      return;
    }

    const sessionId = ++sessionSeqRef.current;
    stopSpeaking();
    revokeRecordedUrl();
    setErrorMsg(null);
    setLastTranscript('');
    setScoreResult(null);

    try {
      const stream = await acquireOptimizedMicStream();
      if (!mountedRef.current || sessionId !== sessionSeqRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      mediaStreamRef.current = stream;
      const { recorder, mimeType: chosenMime } =
        createOptimizedMediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const chunks = audioChunksRef.current;
        const elapsedSec = Math.max(
          0.5,
          (Date.now() - recStartMsRef.current) / 1000,
        );
        const blobType = chosenMime || 'audio/webm';
        const blob = new Blob(chunks, { type: blobType });
        releaseMicResources();

        if (!mountedRef.current || sessionId !== sessionSeqRef.current) return;
        setIsRecording(false);

        if (blob.size < 500) {
          setErrorMsg('Đoạn ghi âm quá ngắn. Hãy đọc rõ rồi bấm Dừng.');
          return;
        }

        const url = URL.createObjectURL(blob);
        recordedUrlRef.current = url;
        setRecordedUrl(url);
        void transcribeBlob(blob, elapsedSec, sessionId);
      };

      mediaRecorderRef.current = recorder;
      recStartMsRef.current = Date.now();
      setRecordingSeconds(0);
      setIsRecording(true);
      recorder.start(500);

      timerIntervalRef.current = window.setInterval(() => {
        setRecordingSeconds(
          Math.floor((Date.now() - recStartMsRef.current) / 1000),
        );
      }, 250);
    } catch (err) {
      releaseMicResources();
      setIsRecording(false);
      setErrorMsg(
        err instanceof Error && err.name === 'NotAllowedError'
          ? 'Chưa được cấp quyền micro. Hãy kiểm tra cài đặt Micro trên máy tính.'
          : 'Không tìm thấy micro hoặc không thể bắt đầu ghi âm.',
      );
    }
  };

  const handleStopPracticeRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  };

  const handleCancelPractice = () => {
    resetPracticeAudioAndCancel(true);
  };

  const subTabOrder =
    subTab === 'tones'
      ? 0
      : subTab === 'initials'
        ? 1
        : subTab === 'finals'
          ? 2
          : 3;
  const subTabDirection = useTransitionDirection(subTabOrder);

  const activeTone =
    TONE_ITEMS.find((t) => t.id === selectedToneId) ?? TONE_ITEMS[0];

  const visibleInitialGroups =
    activeInitialGroup === 'all'
      ? INITIAL_GROUPS
      : INITIAL_GROUPS.filter((g) => g.id === activeInitialGroup);

  const accuracyBadgeClass = (acc: number) => {
    if (acc >= 85) return 'bg-emerald-50 text-[#15803D] border-emerald-200';
    if (acc >= 60) return 'bg-amber-50 text-amber-800 border-amber-200';
    return 'bg-red-50 text-[#C83E37] border-red-200';
  };

  const accuracyVerdict = (acc: number) => {
    if (acc >= 90) return 'Rất chuẩn xác!';
    if (acc >= 75) return 'Khá tốt, phát âm rõ ràng';
    if (acc >= 50) return 'Tương đối, thử nghe chậm 0.7x nhé';
    return 'Chưa khớp, hãy nghe mẫu rồi thử lại';
  };

  return (
    <div className="space-y-5">
      {/* Sub-Tab Navigation Bar */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-2.5 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            {
              id: 'tones' as const,
              title: '4 Thanh điệu & Thanh nhẹ',
              desc: 'Biểu đồ cao độ 55·35·214·51',
              icon: AudioLines,
              activeCls:
                'bg-[#C83E37] text-white border-[#C83E37] shadow-xs',
              idleIconCls: 'text-[#C83E37] bg-red-50',
            },
            {
              id: 'initials' as const,
              title: '21 Thanh mẫu',
              desc: 'Khẩu hình · Bật hơi · Uốn lưỡi',
              icon: Wind,
              activeCls:
                'bg-indigo-600 text-white border-indigo-600 shadow-xs',
              idleIconCls: 'text-indigo-600 bg-indigo-50',
            },
            {
              id: 'finals' as const,
              title: 'Vận mẫu & Âm khó',
              desc: 'ü · er · ian · iu / ui / un',
              icon: BookOpen,
              activeCls:
                'bg-emerald-700 text-white border-emerald-700 shadow-xs',
              idleIconCls: 'text-emerald-700 bg-emerald-50',
            },
            {
              id: 'sandhi' as const,
              title: 'Quy tắc Biến điệu',
              desc: 'Thanh 3 · 一 (yī) · 不 (bù)',
              icon: Repeat,
              activeCls:
                'bg-amber-600 text-white border-amber-600 shadow-xs',
              idleIconCls: 'text-amber-700 bg-amber-50',
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSubTabChange(tab.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? tab.activeCls
                    : 'bg-[#FAF8F5] border-transparent text-[#1C1917] hover:bg-stone-100/80 hover:border-[#E7E2DA]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    active ? 'bg-white/20 text-white' : tab.idleIconCls
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-snug truncate">
                    {tab.title}
                  </div>
                  <div
                    className={`text-[11px] truncate mt-0.5 ${
                      active ? 'text-white/85' : 'text-stone-500'
                    }`}
                  >
                    {tab.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 12-col Grid: Left Guide Content (8 cols) + Right Sticky Practice Studio (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Interactive Pronunciation Guide */}
        <div className="lg:col-span-8 space-y-5 min-w-0">
          <SubViewTransition transitionKey={subTab} direction={subTabDirection}>
            {/* ============================================================
                SUB-TAB 1: 4 THANH ĐIỆU & THANH NHẸ
               ============================================================ */}
            {subTab === 'tones' && (
              <div className="space-y-5">
                {/* Interactive SVG Pitch Contour Chart */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-[#1C1917]">
                        Sơ đồ cao độ 4 Thanh điệu & Thanh nhẹ (Thang 5 bậc)
                      </h2>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Bấm vào từng cột thanh điệu trên biểu đồ để nghe giọng chuẩn và xem mẹo tránh lỗi cho người Việt.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600">
                      <Sparkles className="w-3 h-3 text-[#C83E37]" />
                      Nhấn vào từng thanh để nghe mẫu
                    </span>
                  </div>

                  {/* Visual SVG Diagram (55 / 35 / 214 / 51 / Thanh nhẹ) */}
                  <div className="rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] p-3 overflow-x-auto">
                    <svg
                      viewBox="0 0 680 232"
                      className="w-full min-w-[520px] h-auto select-none"
                      role="img"
                      aria-label="Biểu đồ cao độ 4 thanh điệu và thanh nhẹ tiếng Trung theo thang 5 bậc"
                    >
                      {/* Horizontal Pitch Scale Guidelines (Levels 5 down to 1) */}
                      {[
                        { level: 5, y: 34, label: '5 · Cao' },
                        { level: 4, y: 69, label: '4' },
                        { level: 3, y: 104, label: '3 · Giữa' },
                        { level: 2, y: 139, label: '2' },
                        { level: 1, y: 174, label: '1 · Thấp' },
                      ].map((row) => (
                        <g key={row.level}>
                          <line
                            x1="62"
                            y1={row.y}
                            x2="664"
                            y2={row.y}
                            stroke="#E5DFD5"
                            strokeWidth="1"
                            strokeDasharray={row.level === 3 ? '4 3' : '2 4'}
                          />
                          <text
                            x="54"
                            y={row.y + 4}
                            textAnchor="end"
                            fill="#78716C"
                            fontSize="11"
                            fontWeight={row.level === 5 || row.level === 3 || row.level === 1 ? '600' : '400'}
                          >
                            {row.label}
                          </text>
                        </g>
                      ))}

                      {/* Interactive Columns for each Tone */}
                      {[
                        {
                          id: 'tone-1',
                          x: 72,
                          w: 110,
                          color: '#C83E37',
                          title: 'Thanh 1 (55)',
                          sub: 'mā · 妈',
                          path: 'M 86 34 L 168 34',
                          endDot: { cx: 168, cy: 34 },
                        },
                        {
                          id: 'tone-2',
                          x: 192,
                          w: 110,
                          color: '#2563EB',
                          title: 'Thanh 2 (35)',
                          sub: 'má · 麻',
                          path: 'M 206 104 Q 246 78 288 34',
                          endDot: { cx: 288, cy: 34 },
                        },
                        {
                          id: 'tone-3',
                          x: 312,
                          w: 110,
                          color: '#15803D',
                          title: 'Thanh 3 (214)',
                          sub: 'mǎ · 马',
                          path: 'M 326 139 Q 354 182 374 172 T 408 69',
                          halfPath: 'M 326 139 Q 352 174 378 174',
                          endDot: { cx: 408, cy: 69 },
                        },
                        {
                          id: 'tone-4',
                          x: 432,
                          w: 110,
                          color: '#D97706',
                          title: 'Thanh 4 (51)',
                          sub: 'mà · 骂',
                          path: 'M 448 34 Q 486 92 526 174',
                          endDot: { cx: 526, cy: 174 },
                        },
                        {
                          id: 'tone-0',
                          x: 552,
                          w: 110,
                          color: '#57534E',
                          title: 'Thanh nhẹ',
                          sub: 'ma · 吗',
                          path: '',
                          endDot: { cx: 607, cy: 104 },
                        },
                      ].map((col) => {
                        const isSelected = selectedToneId === col.id;
                        const toneObj = TONE_ITEMS.find((t) => t.id === col.id);
                        return (
                          <g
                            key={col.id}
                            className="cursor-pointer"
                            onClick={() => {
                              setSelectedToneId(col.id);
                              if (toneObj) {
                                handlePlayTts(toneObj.demoZh, 0.9);
                                selectPracticeTarget(toneObj.practice, false);
                              }
                            }}
                          >
                            <rect
                              x={col.x}
                              y="14"
                              width={col.w}
                              height="208"
                              rx="14"
                              fill={isSelected ? '#FFFFFF' : 'transparent'}
                              stroke={isSelected ? col.color : 'transparent'}
                              strokeWidth={isSelected ? '2' : '1'}
                            />
                            {col.halfPath && (
                              <path
                                d={col.halfPath}
                                fill="none"
                                stroke={col.color}
                                strokeWidth="2"
                                strokeDasharray="4 3"
                                opacity="0.45"
                              />
                            )}
                            {col.path ? (
                              <path
                                d={col.path}
                                fill="none"
                                stroke={col.color}
                                strokeWidth={isSelected ? '5' : '4'}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            ) : (
                              <>
                                <circle
                                  cx={col.endDot.cx}
                                  cy={col.endDot.cy}
                                  r="16"
                                  fill={col.color}
                                  opacity="0.14"
                                />
                                <circle
                                  cx={col.endDot.cx}
                                  cy={col.endDot.cy}
                                  r="7"
                                  fill={col.color}
                                />
                              </>
                            )}
                            {col.path && (
                              <circle
                                cx={col.endDot.cx}
                                cy={col.endDot.cy}
                                r="5"
                                fill={col.color}
                              />
                            )}
                            <text
                              x={col.x + col.w / 2}
                              y="198"
                              textAnchor="middle"
                              fill="#1C1917"
                              fontSize="12"
                              fontWeight="700"
                            >
                              {col.title}
                            </text>
                            <text
                              x={col.x + col.w / 2}
                              y="214"
                              textAnchor="middle"
                              fill={col.color}
                              fontSize="11.5"
                              fontWeight="600"
                            >
                              {col.sub}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Active Tone Deep-Dive Callout */}
                  <div
                    className={`rounded-xl border p-4 space-y-3 ${activeTone.softBg} ${activeTone.border}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ backgroundColor: activeTone.color }}
                        >
                          {activeTone.toneNumber} · {activeTone.contour}
                        </span>
                        <h3 className="text-sm font-bold text-[#1C1917]">
                          {activeTone.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handlePlayTts(activeTone.demoZh, 1.0)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-[#E7E2DA] text-[#1C1917] hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>1x ({activeTone.demoZh})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePlayTts(activeTone.demoZh, 0.7)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-white border border-[#E7E2DA] text-stone-600 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                        >
                          <span>0.7x</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => selectPracticeTarget(activeTone.practice)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] cursor-pointer"
                        >
                          <Mic className="w-3.5 h-3.5" />
                          <span>Thử đọc</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                      <div className="p-3 rounded-xl bg-white/90 border border-white">
                        <div className="font-bold text-[#1C1917] mb-1 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                          <span>Cách phát âm chuẩn</span>
                        </div>
                        <p className="text-stone-700">{activeTone.howTo}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-white/90 border border-white">
                        <div className="font-bold text-amber-800 mb-1 flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                          <span>Lỗi người Việt hay gặp</span>
                        </div>
                        <p className="text-stone-700">{activeTone.viMistake}</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick 5-Tone Interactive Pills: mā / má / mǎ / mà / ma */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {TONE_ITEMS.map((t) => {
                      const isSel = selectedToneId === t.id;
                      return (
                        <div
                          key={t.id}
                          onClick={() => setSelectedToneId(t.id)}
                          className={`rounded-xl border p-3 text-center transition-all cursor-pointer ${
                            isSel
                              ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/15 shadow-xs'
                              : 'bg-[#FAF8F5] border-[#E7E2DA] hover:bg-white'
                          }`}
                        >
                          <div
                            className="text-[11px] font-bold"
                            style={{ color: t.color }}
                          >
                            {t.toneNumber} ({t.contour})
                          </div>
                          <div className="text-2xl font-bold text-[#1C1917] mt-1">
                            {t.hanzi}
                          </div>
                          <div className="text-xs font-semibold text-stone-700">
                            {t.syllable}
                          </div>
                          <div className="text-[11px] text-stone-500 truncate">
                            {t.demoZh} · {t.demoMeaning}
                          </div>
                          <div className="flex items-center justify-center gap-1 mt-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedToneId(t.id);
                                handlePlayTts(t.demoZh, 1.0);
                              }}
                              className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white border border-[#E7E2DA] text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                              title="Nghe tốc độ chuẩn 1x"
                            >
                              1x
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedToneId(t.id);
                                handlePlayTts(t.demoZh, 0.7);
                              }}
                              className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white border border-[#E7E2DA] text-stone-500 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                              title="Nghe chậm 0.7x"
                            >
                              0.7x
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Tone Same-Syllable Series */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-3.5">
                  <div>
                    <h3 className="text-sm font-bold text-[#1C1917]">
                      Luyện chuỗi 4 thanh liên tiếp trên cùng một âm tiết
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Bấm từng chữ để nghe độ khác biệt thanh điệu, hoặc bấm Thử đọc để luyện cả cụm.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {TONE_SERIES_DRILLS.map((series) => (
                      <div
                        key={series.id}
                        className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1C1917]">
                            {series.label}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handlePlayTts(series.practiceZh, 1.0)
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white border border-[#E7E2DA] text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>Nghe cả chuỗi 1x</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handlePlayTts(series.practiceZh, 0.7)
                              }
                              className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-white border border-[#E7E2DA] text-stone-500 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                            >
                              0.7x
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                selectPracticeTarget({
                                  id: series.id,
                                  zh: series.practiceZh,
                                  pinyin: series.practicePinyin,
                                  vi: series.practiceVi,
                                  categoryLabel: 'Luyện chuỗi 4 thanh điệu',
                                  tip: series.tip,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] cursor-pointer"
                            >
                              <Mic className="w-3 h-3" />
                              <span>Thử đọc</span>
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {series.items.map((item, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handlePlayTts(item.zh, 0.9)}
                              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-[#E7E2DA] hover:border-[#C83E37] transition-colors cursor-pointer text-left"
                            >
                              <div>
                                <div className="text-base font-bold text-[#1C1917] leading-tight">
                                  {item.zh}{' '}
                                  <span className="text-xs font-semibold text-[#C83E37]">
                                    {item.pinyin}
                                  </span>
                                </div>
                                <div className="text-[11px] text-stone-500">
                                  {item.vi}
                                </div>
                              </div>
                              <Volume2 className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Word Contrast Pairs */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-3.5">
                  <div>
                    <h3 className="text-sm font-bold text-[#1C1917]">
                      Cặp từ đối chiếu thanh điệu dễ nhầm nghĩa
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Chỉ cần sai một thanh điệu, nghĩa câu có thể thay đổi hoàn toàn. Nghe đối chiếu rồi bấm Thử đọc!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {TONE_MINIMAL_PAIRS.map((pair) => (
                      <div
                        key={pair.id}
                        className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-2">
                          <div className="text-[11px] font-bold text-stone-500">
                            {pair.label}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {pair.items.map((it, idx) => (
                              <div
                                key={idx}
                                className="p-2.5 rounded-lg bg-white border border-[#E7E2DA] space-y-1"
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-base font-bold text-[#1C1917]">
                                    {it.zh}
                                  </span>
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => handlePlayTts(it.zh, 1.0)}
                                      className="p-1 rounded bg-[#FAF8F5] text-stone-600 hover:text-[#C83E37] cursor-pointer"
                                      title="Nghe 1x"
                                    >
                                      <Volume2 className="w-3 h-3" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handlePlayTts(it.zh, 0.7)}
                                      className="px-1 py-0.5 rounded bg-[#FAF8F5] text-[10px] font-semibold text-stone-500 hover:text-[#C83E37] cursor-pointer"
                                      title="Nghe chậm 0.7x"
                                    >
                                      0.7x
                                    </button>
                                  </div>
                                </div>
                                <div className="text-xs font-semibold text-[#C83E37]">
                                  {it.pinyin}
                                </div>
                                <div className="text-[11px] text-stone-500">
                                  {it.vi}
                                </div>
                              </div>
                            ))}
                          </div>
                          <p className="text-[11px] text-stone-600 leading-relaxed">
                            {pair.tip}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EDE8E0]">
                          <button
                            type="button"
                            onClick={() => handlePlayTts(pair.practiceZh, 0.9)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-[#C83E37] cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Nghe câu luyện</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              selectPracticeTarget({
                                id: pair.id,
                                zh: pair.practiceZh,
                                pinyin: pair.practicePinyin,
                                spokenPinyin: pair.spokenPinyin,
                                vi: pair.practiceVi,
                                categoryLabel: 'Đối chiếu cặp thanh điệu',
                                tip: pair.tip,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] cursor-pointer"
                          >
                            <Mic className="w-3.5 h-3.5" />
                            <span>Thử đọc cặp này</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SUB-TAB 2: 21 THANH MẪU (PHỤ ÂM ĐẦU)
               ============================================================ */}
            {subTab === 'initials' && (
              <div className="space-y-5">
                {/* Filter by articulation group */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-[#1C1917]">
                        21 Thanh mẫu phân theo vị trí đặt môi và lưỡi
                      </h2>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Bấm vào từng thanh mẫu để nghe giọng chuẩn 1x / 0.7x hoặc nạp ngay vào khung Thử đọc chấm điểm.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveInitialGroup('all')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                        activeInitialGroup === 'all'
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-stone-100'
                      }`}
                    >
                      Tất cả (6 nhóm)
                    </button>
                    {INITIAL_GROUPS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setActiveInitialGroup(g.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                          activeInitialGroup === g.id
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-stone-100'
                        }`}
                      >
                        {g.subtitle}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    {visibleInitialGroups.map((group) => (
                      <div
                        key={group.id}
                        className="rounded-xl border border-[#EDE8E0] bg-[#FAF8F5] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-[#1C1917]">
                              {group.title}
                            </h3>
                            <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                              <strong className="text-[#1C1917]">
                                Vị trí lưỡi & môi:
                              </strong>{' '}
                              {group.placement}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold border ${group.badgeColor}`}
                          >
                            {group.subtitle}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {group.items.map((item) => (
                            <div
                              key={item.symbol}
                              className="p-3 rounded-xl bg-white border border-[#E7E2DA] flex flex-col justify-between gap-2.5"
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="w-9 h-9 rounded-lg bg-[#1C1917] text-white font-bold text-base flex items-center justify-center">
                                      {item.symbol}
                                    </span>
                                    <div>
                                      <div className="text-sm font-bold text-[#1C1917]">
                                        {item.sampleZh}{' '}
                                        <span className="text-xs font-semibold text-[#C83E37]">
                                          {item.samplePinyin}
                                        </span>
                                      </div>
                                      <div className="text-[11px] text-stone-500">
                                        {item.sampleVi}
                                      </div>
                                    </div>
                                  </div>
                                  {item.aspirated === 'yes' && (
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 shrink-0">
                                      Bật hơi
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-stone-600 leading-relaxed">
                                  {item.mouthTip}
                                </p>
                              </div>

                              <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-[#F0ECE4]">
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handlePlayTts(item.sampleZh, 1.0)
                                    }
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                                  >
                                    <Volume2 className="w-3 h-3" />
                                    <span>1x</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handlePlayTts(item.sampleZh, 0.7)
                                    }
                                    className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-500 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                                  >
                                    0.7x
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    selectPracticeTarget({
                                      id: `init-${item.symbol}`,
                                      zh: item.sampleZh,
                                      pinyin: item.samplePinyin,
                                      vi: item.sampleVi,
                                      categoryLabel: `Thanh mẫu "${item.symbol}"`,
                                      tip: item.mouthTip,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-[#C83E37] hover:bg-[#C83E37] hover:text-white hover:border-[#C83E37] transition-colors cursor-pointer"
                                >
                                  <Mic className="w-3 h-3" />
                                  <span>Thử đọc</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Brief note on y & w */}
                  <div className="p-3 rounded-xl bg-stone-50 border border-[#E7E2DA] flex items-start gap-2 text-xs text-stone-600">
                    <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Lưu ý về y và w:</strong> Hai chữ <strong>y</strong> và{' '}
                      <strong>w</strong> là bán nguyên âm dẫn đầu khi âm tiết bắt đầu bằng{' '}
                      <em>i, u, ü</em> (ví dụ: 一 yī, 我 wǒ, 鱼 yú), không tính vào 21 thanh mẫu chính.
                    </span>
                  </div>
                </div>

                {/* Contrast 1: Aspirated vs Unaspirated */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-[#1C1917] flex items-center gap-2">
                      <Wind className="w-4 h-4 text-amber-600" />
                      <span>
                        Đối chiếu 1 · Âm Không bật hơi vs Bật hơi (b/p · d/t · g/k · j/q · z/c · zh/ch)
                      </span>
                    </h3>
                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                      <strong>Mẹo kiểm tra bằng tờ giấy mỏng:</strong> Đặt một tờ giấy ăn cách miệng khoảng 3 cm. Khi đọc nhóm{' '}
                      <strong>b, d, g, j, z, zh</strong> giấy hầu như đứng yên; khi đọc nhóm{' '}
                      <strong>p, t, k, q, c, ch</strong> luồng gió bật ra làm tờ giấy rung bay rõ rệt!
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ASPIRATION_PAIRS.map((pair) => (
                      <div
                        key={pair.id}
                        className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] space-y-2.5"
                      >
                        <div className="text-xs font-bold text-[#1C1917]">
                          {pair.pairLabel}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {[pair.left, pair.right].map((side, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-lg bg-white border border-[#E7E2DA] space-y-1"
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    idx === 0
                                      ? 'bg-stone-100 text-stone-700'
                                      : 'bg-amber-100 text-amber-900'
                                  }`}
                                >
                                  {side.symbol}
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handlePlayTts(side.zh, 1.0)}
                                    className="p-1 rounded bg-[#FAF8F5] text-stone-600 hover:text-[#C83E37] cursor-pointer"
                                    title="Nghe 1x"
                                  >
                                    <Volume2 className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handlePlayTts(side.zh, 0.7)}
                                    className="px-1 py-0.5 rounded bg-[#FAF8F5] text-[10px] font-semibold text-stone-500 hover:text-[#C83E37] cursor-pointer"
                                  >
                                    0.7x
                                  </button>
                                </div>
                              </div>
                              <div className="text-sm font-bold text-[#1C1917]">
                                {side.zh}
                              </div>
                              <div className="text-[11px] font-semibold text-[#C83E37]">
                                {side.pinyin}
                              </div>
                              <div className="text-[11px] text-stone-500">
                                {side.vi}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="text-[11px] text-stone-600 truncate">
                            Luyện: <strong>{pair.practiceZh}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              selectPracticeTarget({
                                id: pair.id,
                                zh: pair.practiceZh,
                                pinyin: pair.practicePinyin,
                                vi: pair.practiceVi,
                                categoryLabel: `Đối chiếu ${pair.left.symbol} / ${pair.right.symbol}`,
                                tip: pair.tip,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] shrink-0 cursor-pointer"
                          >
                            <Mic className="w-3 h-3" />
                            <span>Thử đọc</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contrast 2: Retroflex vs Dental */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-[#1C1917]">
                      Đối chiếu 2 · Uốn lưỡi (zh, ch, sh, r) vs Đầu lưỡi thẳng (z, c, s)
                    </h3>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Nhóm <strong>z, c, s</strong> giữ lưỡi phẳng sát răng cửa cho âm sắc và mảnh; nhóm{' '}
                      <strong>zh, ch, sh, r</strong> cong đầu lưỡi về phía vòm cứng cho âm dày và ấm hơn.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {RETROFLEX_PAIRS.map((pair) => (
                      <div
                        key={pair.id}
                        className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] space-y-2.5"
                      >
                        <div className="text-xs font-bold text-[#1C1917]">
                          {pair.pairLabel}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {[pair.left, pair.right].map((side, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-lg bg-white border border-[#E7E2DA] space-y-1"
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-900">
                                  {side.symbol}
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handlePlayTts(side.zh, 1.0)}
                                    className="p-1 rounded bg-[#FAF8F5] text-stone-600 hover:text-[#C83E37] cursor-pointer"
                                  >
                                    <Volume2 className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handlePlayTts(side.zh, 0.7)}
                                    className="px-1 py-0.5 rounded bg-[#FAF8F5] text-[10px] font-semibold text-stone-500 hover:text-[#C83E37] cursor-pointer"
                                  >
                                    0.7x
                                  </button>
                                </div>
                              </div>
                              <div className="text-sm font-bold text-[#1C1917]">
                                {side.zh}
                              </div>
                              <div className="text-[11px] font-semibold text-[#C83E37]">
                                {side.pinyin}
                              </div>
                              <div className="text-[11px] text-stone-500">
                                {side.vi}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="text-[11px] text-stone-600 truncate">
                            Luyện: <strong>{pair.practiceZh}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              selectPracticeTarget({
                                id: pair.id,
                                zh: pair.practiceZh,
                                pinyin: pair.practicePinyin,
                                vi: pair.practiceVi,
                                categoryLabel: pair.pairLabel,
                                tip: pair.tip,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] shrink-0 cursor-pointer"
                          >
                            <Mic className="w-3 h-3" />
                            <span>Thử đọc</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SUB-TAB 3: VẬN MẪU & ÂM KHÓ (ü, er, ian, iu/ui/un...)
               ============================================================ */}
            {subTab === 'finals' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
                  <div>
                    <h2 className="text-base font-bold text-[#1C1917]">
                      6 Nhóm Vận mẫu & Âm khó người Việt dễ đọc sai nhất
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Nắm vững 6 điểm đặc biệt này sẽ giúp giọng tiếng Trung của bạn tự nhiên và chuẩn bản xứ hơn hẳn.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {TRICKY_FINALS.map((card) => (
                      <div
                        key={card.id}
                        className={`rounded-xl border p-4 space-y-3 ${card.accent}`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-1">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white border border-[#E7E2DA] text-[#C83E37]">
                              {card.badge}
                            </span>
                            <h3 className="text-sm font-bold text-[#1C1917]">
                              {card.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => selectPracticeTarget(card.practice)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] cursor-pointer shrink-0"
                          >
                            <Mic className="w-3.5 h-3.5" />
                            <span>Thử đọc câu mẫu</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs leading-relaxed">
                          <div className="p-3 rounded-lg bg-white/90 border border-white">
                            <div className="font-bold text-[#1C1917] mb-1">
                              Khẩu hình chuẩn
                            </div>
                            <p className="text-stone-700">{card.rule}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-white/90 border border-white">
                            <div className="font-bold text-amber-800 mb-1 flex items-center gap-1">
                              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                              <span>Lưu ý cho người Việt</span>
                            </div>
                            <p className="text-stone-700">{card.viTip}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {card.examples.map((ex, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-lg bg-white border border-[#E7E2DA] flex flex-col justify-between gap-1.5"
                            >
                              <div className="flex items-start justify-between gap-1">
                                <div>
                                  <div className="text-sm font-bold text-[#1C1917]">
                                    {ex.zh}
                                  </div>
                                  <div className="text-[11px] font-semibold text-[#C83E37]">
                                    {ex.pinyin}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handlePlayTts(ex.zh, 1.0)}
                                    className="p-1 rounded bg-[#FAF8F5] text-stone-600 hover:text-[#C83E37] cursor-pointer"
                                    title="Nghe 1x"
                                  >
                                    <Volume2 className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handlePlayTts(ex.zh, 0.7)}
                                    className="px-1 py-0.5 rounded bg-[#FAF8F5] text-[10px] font-semibold text-stone-500 hover:text-[#C83E37] cursor-pointer"
                                    title="Nghe chậm 0.7x"
                                  >
                                    0.7x
                                  </button>
                                </div>
                              </div>
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[11px] text-stone-500 truncate">
                                  {ex.vi}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    selectPracticeTarget({
                                      id: `${card.id}-ex-${idx}`,
                                      zh: ex.zh,
                                      pinyin: ex.pinyin,
                                      vi: ex.vi,
                                      categoryLabel: card.badge,
                                      tip: card.viTip,
                                    })
                                  }
                                  className="text-[10px] font-semibold text-[#C83E37] hover:underline shrink-0 cursor-pointer"
                                >
                                  Đọc thử
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Finals Overview Table */}
                <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-3.5">
                  <div>
                    <h3 className="text-sm font-bold text-[#1C1917]">
                      Bảng tra nhanh hệ thống Vận mẫu cơ bản
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Bấm vào từng ô vận mẫu để nghe âm tiết mẫu minh họa ngay lập tức.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {FINALS_OVERVIEW_ROWS.map((row) => (
                      <div key={row.group} className="space-y-1.5">
                        <div className="text-xs font-bold text-stone-600">
                          {row.group}
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {row.items.map((it) => (
                            <button
                              key={it.final}
                              type="button"
                              onClick={() => handlePlayTts(it.sampleZh, 0.9)}
                              className="p-2 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] hover:border-[#C83E37] hover:bg-white transition-all text-center cursor-pointer"
                            >
                              <div className="text-sm font-bold text-[#1C1917]">
                                {it.final}
                              </div>
                              <div className="text-[11px] text-stone-500">
                                {it.sampleZh} ·{' '}
                                <span className="text-[#C83E37] font-medium">
                                  {it.samplePinyin}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                SUB-TAB 4: QUY TẮC BIẾN ĐIỆU (TONE SANDHI)
               ============================================================ */}
            {subTab === 'sandhi' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3 text-xs text-amber-900 leading-relaxed">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Nguyên tắc vàng cần nhớ:</strong> Trong từ điển và sách giáo khoa, Pinyin thường ghi theo{' '}
                    <strong>thanh điệu gốc</strong> (ví dụ: <em>nǐ hǎo, bù shì, yī gè</em>). Tuy nhiên khi nói tự nhiên, người Trung Quốc luôn biến đổi thanh điệu theo 3 quy tắc dưới đây để câu nói mượt mà, dễ phát âm.
                  </div>
                </div>

                {SANDHI_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h2 className="text-base font-bold text-[#1C1917]">
                          {group.title}
                        </h2>
                        <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                          {group.summary}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${group.accent}`}
                      >
                        {group.formula}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {group.cases.map((c, cIdx) => (
                        <div
                          key={cIdx}
                          className="rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-xs font-bold text-[#1C1917]">
                              {c.caseTitle}
                            </h3>
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-white border border-[#E7E2DA] text-stone-700">
                              {c.caseBadge}
                            </span>
                          </div>
                          <p className="text-xs text-stone-600 leading-relaxed">
                            {c.explanation}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {c.examples.map((ex) => (
                              <div
                                key={ex.id}
                                className="p-3 rounded-xl bg-white border border-[#E7E2DA] flex flex-col justify-between gap-2"
                              >
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-lg font-bold text-[#1C1917]">
                                      {ex.zh}
                                    </span>
                                    <span className="text-[11px] text-stone-500">
                                      {ex.vi}
                                    </span>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                    <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-500">
                                      Viết: {ex.writtenPinyin}
                                    </span>
                                    <span className="text-stone-400">→</span>
                                    <span className="px-2 py-0.5 rounded-md bg-red-50 text-[#C83E37] font-bold border border-red-200/80">
                                      Đọc: {ex.spokenPinyin}
                                    </span>
                                  </div>

                                  <p className="text-[11px] text-stone-500 leading-relaxed">
                                    {ex.note}
                                  </p>
                                </div>

                                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0ECE4]">
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => handlePlayTts(ex.zh, 1.0)}
                                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                                    >
                                      <Volume2 className="w-3 h-3" />
                                      <span>1x</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handlePlayTts(ex.zh, 0.7)}
                                      className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-500 hover:border-[#C83E37] hover:text-[#C83E37] cursor-pointer"
                                    >
                                      0.7x
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      selectPracticeTarget({
                                        id: ex.id,
                                        zh: ex.zh,
                                        pinyin: ex.writtenPinyin,
                                        spokenPinyin: ex.spokenPinyin,
                                        vi: ex.vi,
                                        categoryLabel: group.title,
                                        tip: ex.note,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#C83E37] text-white hover:bg-[#A9322C] cursor-pointer"
                                  >
                                    <Mic className="w-3 h-3" />
                                    <span>Thử đọc</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SubViewTransition>
        </div>

        {/* RIGHT COLUMN: Sticky Quick Mic Practice & Scoring Studio */}
        <div
          ref={practiceCardRef}
          className="lg:col-span-4 lg:sticky lg:top-4 space-y-4"
        >
          <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-red-50 text-[#C83E37] flex items-center justify-center">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1C1917]">
                    Thử đọc chấm điểm
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Chọn bất kỳ mục nào bên trái để luyện ngay
                  </p>
                </div>
              </div>
            </div>

            {/* Active Practice Target Card */}
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] space-y-2.5">
              <div className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-white border border-[#E7E2DA] text-stone-600">
                {practiceTarget.categoryLabel}
              </div>

              <div className="text-2xl font-bold text-[#1C1917] leading-snug break-words">
                {practiceTarget.zh}
              </div>

              <div className="space-y-1">
                <div className="text-sm font-semibold text-[#C83E37]">
                  {practiceTarget.pinyin}
                </div>
                {practiceTarget.spokenPinyin &&
                  practiceTarget.spokenPinyin !== practiceTarget.pinyin && (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-50 text-[#15803D] border border-emerald-200">
                      <span>Đọc thực tế: {practiceTarget.spokenPinyin}</span>
                    </div>
                  )}
                <div className="text-xs text-stone-500">{practiceTarget.vi}</div>
              </div>

              <div className="pt-2 border-t border-[#E7E2DA] text-xs text-stone-600 leading-relaxed flex items-start gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>{practiceTarget.tip}</span>
              </div>

              {/* Listen 1x & 0.7x */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handlePlayTts(practiceTarget.zh, 1.0)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E7E2DA] text-[#1C1917] hover:border-[#C83E37] hover:text-[#C83E37] transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe chuẩn 1x</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlayTts(practiceTarget.zh, 0.7)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E7E2DA] text-stone-600 hover:border-[#C83E37] hover:text-[#C83E37] transition-colors cursor-pointer"
                >
                  <span>Chậm 0.7x</span>
                </button>
              </div>
            </div>

            {/* Mic Controls */}
            {!isElectronSpeechAvailable ? (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 leading-relaxed">
                Tính năng chấm phát âm bằng micro chỉ khả dụng trên ứng dụng{' '}
                <strong>XueHanzi Desktop</strong>. Bạn vẫn có thể nghe toàn bộ âm thanh mẫu 1x / 0.7x.
              </div>
            ) : !isModelReady ? (
              <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 space-y-2.5">
                <p className="text-xs text-amber-900 leading-relaxed">
                  Tải bộ nhận diện giọng nói <strong>1 lần duy nhất</strong> để chấm điểm trực tiếp từng âm bạn vừa đọc.
                </p>
                <button
                  type="button"
                  onClick={onOpenModelPanel}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors cursor-pointer"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Mở bảng cài bộ nhận diện</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {!isRecording && !isTranscribing && (
                  <button
                    type="button"
                    onClick={handleStartPracticeRecording}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-[#C83E37] hover:bg-[#A9322C] text-white shadow-xs transition-all cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Bắt đầu thử đọc</span>
                  </button>
                )}

                {isRecording && (
                  <div className="p-3.5 rounded-xl bg-red-50/80 border border-red-200 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-bold text-[#C83E37]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C83E37] animate-pulse" />
                        <span>Đang ghi âm... Hãy đọc rõ ràng</span>
                      </span>
                      <span className="font-mono font-bold text-[#1C1917]">
                        {formatShortTimer(recordingSeconds)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleStopPracticeRecording}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-[#1C1917] hover:bg-stone-800 text-white cursor-pointer"
                      >
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>Dừng & Chấm điểm</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelPractice}
                        className="px-3 py-2.5 rounded-xl text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:text-red-600 cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                )}

                {isTranscribing && (
                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#1C1917]">
                      <Loader2 className="w-4 h-4 animate-spin text-[#C83E37]" />
                      <span>{transcribeMsg || 'Đang chấm phát âm...'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCancelPractice}
                      className="px-2 py-1 rounded-lg bg-white border border-stone-200 text-stone-600 hover:text-red-600 cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Error Banner */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Playback of user's recording */}
            {recordedUrl && !isRecording && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-stone-500">
                  Nghe lại giọng bạn vừa đọc:
                </div>
                <audio
                  controls
                  src={recordedUrl}
                  className="w-full h-9 rounded-lg"
                />
              </div>
            )}

            {/* Score Result */}
            {scoreResult && (
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${accuracyBadgeClass(scoreResult.accuracy)}`}
                  >
                    <span>Độ khớp: {scoreResult.accuracy}%</span>
                  </span>
                  <span className="text-xs font-semibold text-stone-600">
                    {accuracyVerdict(scoreResult.accuracy)}
                  </span>
                </div>

                {/* Per-character alignment chips */}
                <div className="flex flex-wrap gap-1.5">
                  {scoreResult.tokens.map((tok, i) => {
                    if (tok.status === 'punctuation') {
                      return (
                        <span
                          key={i}
                          className="text-stone-400 self-end px-0.5 text-sm"
                        >
                          {tok.expected}
                        </span>
                      );
                    }
                    const cls =
                      tok.status === 'correct'
                        ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                        : tok.status === 'homophone'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : tok.status === 'tone-mismatch'
                            ? 'bg-orange-50 text-orange-700 border-orange-200'
                            : tok.status === 'substituted'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-red-50 text-[#C83E37] border-red-200 border-dashed';
                    return (
                      <span
                        key={i}
                        title={
                          tok.status === 'correct'
                            ? 'Phát âm chính xác'
                            : tok.status === 'homophone'
                              ? `Đồng âm đúng thanh (nghe thành "${tok.heard}")`
                              : tok.status === 'tone-mismatch'
                                ? `Đúng âm, lệch thanh điệu (${tok.expectedPinyin || tok.expected} ≠ ${tok.heardPinyin || tok.heard})`
                                : tok.status === 'substituted'
                                  ? `Nghe thành "${tok.heard}"`
                                  : 'Chưa nghe thấy chữ này'
                        }
                        className={`inline-flex flex-col items-center px-2 py-1 rounded-lg border text-base font-bold leading-none ${cls}`}
                      >
                        <span>{tok.expected}</span>
                        {tok.status === 'tone-mismatch' && (tok.heardPinyin || tok.heard) && (
                          <span className="text-[10px] font-medium mt-0.5 opacity-90">
                            {tok.heardPinyin || tok.heard}
                          </span>
                        )}
                        {tok.status === 'substituted' && tok.heard && (
                          <span className="text-[10px] font-normal mt-0.5 opacity-80">
                            →{tok.heard}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>

                <div className="text-[11px] text-stone-600 pt-1 border-t border-[#E7E2DA]">
                  <span className="font-semibold text-stone-500">
                    Nhận diện được:{' '}
                  </span>
                  <span className="text-[#1C1917] font-medium">
                    {lastTranscript || '(Chưa nghe rõ âm tiếng Trung)'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-[10px] text-stone-500">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[#15803D]">● Chuẩn</span>
                    <span className="text-sky-700">● Đồng âm</span>
                    <span className="text-amber-700">● Nhầm âm</span>
                    <span className="text-[#C83E37]">● Thiếu</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartPracticeRecording}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Đọc lại</span>
                  </button>
                </div>

                {scoreResult.pronunciation && (
                  <PronunciationBreakdownPanel
                    report={scoreResult.pronunciation}
                    compact
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
