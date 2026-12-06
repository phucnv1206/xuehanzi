import { lookupWordByHanzi } from '../data';
import { stripPinyinTones } from './pinyin';

export type SpeechCharStatus =
  | 'correct'
  | 'homophone'
  | 'substituted'
  | 'missing'
  | 'punctuation';

export interface SpeechAlignedToken {
  expected: string;
  heard?: string;
  status: SpeechCharStatus;
}

export interface SpeechScoreResult {
  accuracy: number;
  completion: number;
  correctCount: number;
  homophoneCount: number;
  substitutedCount: number;
  missingCount: number;
  extraCount: number;
  totalExpectedChars: number;
  totalSpokenChars: number;
  charsPerMinute: number;
  tokens: SpeechAlignedToken[];
  normalizedSpoken: string;
}

const CJK_CHAR_RE = /[\u4e00-\u9fff\u3400-\u4dbf]/;

// Common Traditional -> Simplified pairs (deduplicated at runtime into a compact Map)
const TRAD_SIMP_PAIRS =
  '這这們们個个學学說说來来時时國国會会為为對对開开關关點点經经還还過过進进裡里裏里麼么問问題题見见聽听讀读寫写語语話话請请謝谢買买賣卖錢钱車车機机電电視视腦脑網网書书畫画圖图館馆飯饭飲饮麵面魚鱼雞鸡鳥鸟馬马長长門门間间東东風风雲云氣气無无愛爱親亲發发現现實实際际體体醫医藥药讓让給给從从後后頭头樣样種种類类該该應应當当難难雖虽並并與与專专業业務务動动運运邊边遠远選选擇择決决計计劃划準准備备幫帮習习練练複复記记憶忆認认識识錯错誤误確确證证號号碼码歲岁萬万億亿兩两幾几雙双隻只條条張张塊块輛辆場场處处區区樓楼層层廳厅衛卫歡欢樂乐興兴奮奋緊紧擔担憂忧滿满願愿夢梦較较極极總总終终於于僅仅卻却則则變变換换轉转傳传達达連连結结構构組组織织統统營营銷销產产質质價价費费資资環环護护華华漢汉師师員员廠厂廣广慶庆幹干乾干鐘钟銀银鐵铁鋼钢錄录鍵键鏡镜離离靈灵靜静響响頁页順顺須须預预領领頻频顧顾顯显飛飞餓饿餅饼養养餐餐餘余駕驾駛驶驗验鮮鲜魯鲁鴨鸭鹽盐麗丽麥麦黃黄齊齐齒齿龍龙龜龟兒儿黨党軍军農农劉刘創创辦办勸劝勝胜勞劳勢势勵励協协單单壓压參参嘆叹嘗尝囑嘱園园圓圆團团圍围壞坏堅坚報报執执聲声夠够奪夺獎奖婦妇媽妈孫孙審审寬宽寶宝導导尋寻將将屬属岡冈島岛嶺岭幣币帶带莊庄廢废庫库強强彈弹歸归徹彻態态懷怀憐怜戀恋懇恳惡恶惱恼慣惯慮虑戲戏戰战戶户擴扩掃扫揚扬損损據据擠挤擬拟擁拥擊击數数敵敌斷断舊旧曆历曉晓暫暂術术檢检權权標标樹树橋桥檔档榮荣殘残畢毕沒没沖冲況况測测淨净淺浅減减溫温溝沟滅灭漸渐潔洁潛潜濟济濃浓濕湿濱滨灣湾燈灯燒烧熱热爐炉爛烂爭争爲为爺爷爾尔牆墙狀状獨独獲获獸兽獻献瑪玛異异療疗症症盡尽監监盤盘眾众睜睁瞭了礦矿礎础禮礼稱称稅税穩稳窮穷競竞筆笔築筑節节範范簡简簽签籌筹籃篮糧粮紅红約约級级紀纪純纯紙纸紛纷納纳細细繞绕繪绘絕绝絲丝繼继續续綜综綠绿維维緒绪線线編编緩缓緬缅緯纬緣缘縣县縫缝縮缩縱纵績绩繳缴罰罚罵骂罷罢羅罗義义聯联聰聪職职肅肃脫脱臉脸腫肿腳脚腸肠膚肤膠胶膽胆臟脏臨临臺台舉举艦舰艱艰藝艺蘇苏葉叶著着蓋盖蓮莲藍蓝蘭兰虛虚虧亏蟲虫蝦虾螞蚂蟻蚁補补裝装褲裤襯衬襲袭規规覺觉覽览觀观觸触訂订討讨訓训議议訊讯講讲許许論论設设訪访評评訴诉詞词譯译試试詩诗誠诚誕诞詢询詳详諸诸諾诺課课誰谁調调談谈誼谊謀谋謂谓譜谱警警譽誉讚赞貝贝貞贞負负財财貢贡貧贫貨货販贩貪贪貫贯責责貯贮貴贵貶贬貸贷貼贴賀贺賈贾賄贿賞赏賢贤賤贱賦赋賬账賭赌賴赖賺赚購购賽赛贈赠贏赢趕赶趙赵趨趋躍跃軒轩軟软載载輔辅輕轻輝辉輩辈輪轮輯辑輸输轟轰辭辞辯辩違违遙遥適适遲迟遷迁遺遗遼辽邁迈邏逻郵邮鄰邻鄭郑釋释針针釣钓鈴铃銅铜銘铭鋒锋鋪铺錦锦錫锡鍋锅鎮镇鑑鉴鑽钻閃闪閉闭閏闰閒闲悶闷鬧闹聞闻閩闽閣阁閱阅闊阔闡阐隊队階阶陸陆陳陈陰阴陽阳隨随險险隱隐雜杂霧雾靈灵頂顶項项頑顽頒颁頓顿頗颇顆颗額额顏颜顛颠飄飘飾饰飽饱馮冯馳驰驅驱駁驳駐驻駝驼驕骄駱骆駭骇騎骑騙骗騷骚驟骤驚惊驛驿髮发鬆松鬍胡鬱郁鯉鲤鯨鲸鳴鸣鴻鸿鵝鹅鶴鹤鷹鹰齡龄';

const TRAD_TO_SIMP = new Map<string, string>();
for (let i = 0; i + 1 < TRAD_SIMP_PAIRS.length; i += 2) {
  TRAD_TO_SIMP.set(TRAD_SIMP_PAIRS[i], TRAD_SIMP_PAIRS[i + 1]);
}

export function normalizeSimplifiedChinese(text: string): string {
  let out = '';
  for (const ch of text) {
    out += TRAD_TO_SIMP.get(ch) ?? ch;
  }
  return out;
}

export function extractCjkChars(text: string): string[] {
  const simp = normalizeSimplifiedChinese(text);
  const chars: string[] = [];
  for (const ch of simp) {
    if (CJK_CHAR_RE.test(ch)) {
      chars.push(ch);
    }
  }
  return chars;
}

const COMMON_HOMOPHONE_GROUPS = [
  '他她它',
  '的地得',
  '在再',
  '做作',
  '那哪',
  '以已',
  '像象',
  '须需',
  '坐座',
  '带代',
  '即既',
  '密秘',
  '一壹',
  '二贰两',
  '十拾',
];

function getNormalizedPinyinList(char: string): string[] {
  const entry = lookupWordByHanzi(char);
  if (!entry || !entry.pinyin) return [];
  return entry.pinyin
    .split(/[/,;\s]+/)
    .map((p: string) => p.trim().toLowerCase())
    .filter(Boolean);
}

function isExactToneHomophone(a: string, b: string): boolean {
  if (a === b) return true;
  for (const grp of COMMON_HOMOPHONE_GROUPS) {
    if (grp.includes(a) && grp.includes(b)) return true;
  }
  const pa = getNormalizedPinyinList(a);
  const pb = getNormalizedPinyinList(b);
  if (pa.length === 0 || pb.length === 0) return false;
  for (const x of pa) {
    if (pb.includes(x)) return true;
  }
  // Common neutral-tone / grammar homophones (的/地/得, 他/她/它)
  const plainA = pa.map((x) => stripPinyinTones(x));
  const plainB = pb.map((x) => stripPinyinTones(x));
  const neutralGroup = new Set(['的', '地', '得', '他', '她', '它', '那', '哪', '在', '再']);
  if (neutralGroup.has(a) && neutralGroup.has(b)) {
    return plainA.some((x) => plainB.includes(x));
  }
  return false;
}

/**
 * Aligns expected Chinese text (including long multi-sentence passages) against
 * Whisper transcription using character-level edit-distance alignment with
 * Mandarin homophone recognition.
 */
export function scoreChineseSpeech(
  expectedText: string,
  spokenRawText: string,
  recordingSeconds: number,
): SpeechScoreResult {
  const normalizedSpoken = normalizeSimplifiedChinese(spokenRawText).trim();
  const expectedNorm = normalizeSimplifiedChinese(expectedText);
  const expChars = extractCjkChars(expectedNorm);
  const spkChars = extractCjkChars(normalizedSpoken);

  const n = expChars.length;
  const m = spkChars.length;

  // DP edit distance table (for passages up to ~1200 chars, Int32Array flat buffer is fast & low-RAM)
  const stride = m + 1;
  const dp = new Int32Array((n + 1) * stride);
  const bt = new Uint8Array((n + 1) * stride); // 0=diag-match, 1=diag-homophone, 2=diag-sub, 3=up(missing), 4=left(extra)

  for (let i = 1; i <= n; i += 1) {
    dp[i * stride] = i * 2;
    bt[i * stride] = 3;
  }
  for (let j = 1; j <= m; j += 1) {
    dp[j] = j * 2;
    bt[j] = 4;
  }

  for (let i = 1; i <= n; i += 1) {
    const ec = expChars[i - 1];
    const row = i * stride;
    const prevRow = (i - 1) * stride;
    for (let j = 1; j <= m; j += 1) {
      const sc = spkChars[j - 1];
      let diagCost: number;
      let diagCode: number;
      if (ec === sc) {
        diagCost = dp[prevRow + j - 1];
        diagCode = 0;
      } else if (isExactToneHomophone(ec, sc)) {
        diagCost = dp[prevRow + j - 1] + 0;
        diagCode = 1;
      } else {
        diagCost = dp[prevRow + j - 1] + 3;
        diagCode = 2;
      }

      const upCost = dp[prevRow + j] + 2; // missing expected char
      const leftCost = dp[row + j - 1] + 2; // extra spoken char

      if (diagCost <= upCost && diagCost <= leftCost) {
        dp[row + j] = diagCost;
        bt[row + j] = diagCode;
      } else if (upCost <= leftCost) {
        dp[row + j] = upCost;
        bt[row + j] = 3;
      } else {
        dp[row + j] = leftCost;
        bt[row + j] = 4;
      }
    }
  }

  // Backtrack alignment for each expected character
  const alignedExp: SpeechAlignedToken[] = new Array(n);
  let i = n;
  let j = m;
  let extraCount = 0;

  while (i > 0 || j > 0) {
    const op = bt[i * stride + j];
    if (i > 0 && j > 0 && (op === 0 || op === 1 || op === 2)) {
      alignedExp[i - 1] = {
        expected: expChars[i - 1],
        heard: spkChars[j - 1],
        status: op === 0 ? 'correct' : op === 1 ? 'homophone' : 'substituted',
      };
      i -= 1;
      j -= 1;
    } else if (i > 0 && (op === 3 || j === 0)) {
      alignedExp[i - 1] = {
        expected: expChars[i - 1],
        status: 'missing',
      };
      i -= 1;
    } else {
      extraCount += 1;
      j -= 1;
    }
  }

  // Re-weave punctuation and newlines from expectedText for crisp display
  const tokens: SpeechAlignedToken[] = [];
  let cjkIdx = 0;
  for (const ch of expectedNorm) {
    if (CJK_CHAR_RE.test(ch)) {
      tokens.push(alignedExp[cjkIdx] ?? { expected: ch, status: 'missing' });
      cjkIdx += 1;
    } else {
      tokens.push({ expected: ch, status: 'punctuation' });
    }
  }

  let correctCount = 0;
  let homophoneCount = 0;
  let substitutedCount = 0;
  let missingCount = 0;
  for (const t of alignedExp) {
    if (t.status === 'correct') correctCount += 1;
    else if (t.status === 'homophone') homophoneCount += 1;
    else if (t.status === 'substituted') substitutedCount += 1;
    else if (t.status === 'missing') missingCount += 1;
  }

  const matched = correctCount + homophoneCount;
  const accuracy = n > 0 ? Math.round((matched / n) * 100) : 0;
  const spokenCovered = matched + substitutedCount;
  const completion = n > 0 ? Math.round((spokenCovered / n) * 100) : 0;
  const charsPerMinute =
    recordingSeconds >= 1 && m > 0
      ? Math.round((m / recordingSeconds) * 60)
      : 0;

  return {
    accuracy,
    completion,
    correctCount,
    homophoneCount,
    substitutedCount,
    missingCount,
    extraCount,
    totalExpectedChars: n,
    totalSpokenChars: m,
    charsPerMinute,
    tokens,
    normalizedSpoken,
  };
}

/**
 * Decodes a recorded browser Blob (WebM/Opus/Ogg) and encodes it into a clean
 * 16 kHz mono 16-bit PCM WAV Uint8Array suitable for Whisper.cpp.
 * Explicitly closes AudioContext immediately to avoid retaining audio RAM.
 */
export async function encodeBlobTo16kMonoWav(
  blob: Blob,
  padSilenceMs = 260,
): Promise<Uint8Array> {
  const arrayBuf = await blob.arrayBuffer();
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;

  const decodeCtx = new AudioCtx();
  let decoded: AudioBuffer;
  try {
    decoded = await decodeCtx.decodeAudioData(arrayBuf.slice(0));
  } finally {
    decodeCtx.close().catch(() => {});
  }

  const targetRate = 16000;
  const padSamples = Math.max(0, Math.round((padSilenceMs / 1000) * targetRate));
  const targetLength = Math.max(1, Math.ceil(decoded.duration * targetRate));
  const offline = new OfflineAudioContext(1, targetLength, targetRate);
  const src = offline.createBufferSource();
  src.buffer = decoded;
  src.connect(offline.destination);
  src.start(0);

  const rendered = await offline.startRendering();
  const samples = rendered.getChannelData(0);

  // Gentle peak normalization for quiet laptop microphones
  let peak = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const a = Math.abs(samples[i]);
    if (a > peak) peak = a;
  }
  const gain = peak > 0.008 && peak < 0.4 ? Math.min(4, 0.75 / peak) : 1;

  const numSamples = samples.length + padSamples * 2;
  const wavBuf = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(wavBuf);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i += 1) {
      view.setUint8(offset + i, s.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44 + padSamples * 2;
  for (let i = 0; i < samples.length; i += 1) {
    const s = Math.max(-1, Math.min(1, samples[i] * gain));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Uint8Array(wavBuf);
}
