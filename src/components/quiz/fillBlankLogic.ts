import type { VocabWord } from '../../types';

export interface ClozeParts {
  before: string;
  after: string;
  matched: string;
}

export interface WrongAnswerExplanation {
  titleVi?: string;
  substitutedWrongSentence?: string;
  whyWrongVi: string;
  whyCorrectVi: string;
  grammarTipVi?: string;
}

const CJK_REGEX = /[\u4e00-\u9fff]/g;
const NUMERAL_CHAR_REGEX = /[零〇一二两三四五六七八九十百千万亿半几多少第]/;
const PURE_NUMERAL_REGEX = /^[零〇一二两三四五六七八九十百千万亿半几多少第]+$/;

const PERSONAL_PRONOUNS = new Set([
  '我', '你', '您', '他', '她', '它', '我们', '你们', '他们', '她们', '它们',
  '咱们', '大家', '自己', '别人', '人家', '彼此', '双方', '谁',
]);

const DEMONSTRATIVE_PRONOUNS = new Set([
  '这', '那', '哪', '每', '各', '某', '这个', '那个', '哪个', '这些', '那些', '哪些',
  '这样', '那样', '这么', '那么', '怎样', '怎么', '怎么样', '什么', '啥',
]);

const PLACE_PRONOUNS = new Set([
  '这里', '那里', '哪里', '这儿', '那儿', '哪儿', '到处', '处处',
]);

const QUANTITY_WORDS = new Set([
  '一点儿', '一些', '一半', '好多', '许多', '不少', '好几', '几十', '几百', '几千', '几万',
  '第一', '第二', '第三',
]);

// Curated interchangeable semantic slot groups covering HSK 1-9
const SEMANTIC_GROUPS: ReadonlyArray<{ id: string; words: ReadonlySet<string> }> = [
  {
    id: 'family-roles',
    words: new Set([
      '爸爸', '爸', '妈妈', '妈', '哥哥', '哥', '姐姐', '姐', '弟弟', '弟', '妹妹', '妹',
      '爷爷', '奶奶', '外公', '外婆', '姥姥', '姥爷', '叔叔', '阿姨', '伯伯', '姑姑', '舅舅',
      '儿子', '女儿', '丈夫', '妻子', '老公', '老婆', '先生', '太太', '小姐', '女士',
      '老师', '教师', '教授', '学生', '同学', '朋友', '同事', '老板', '经理', '领导',
      '医生', '大夫', '护士', '警察', '司机', '服务员', '厨师', '工人', '农民',
      '记者', '律师', '演员', '歌手', '作家', '画家', '工程师', '科学家',
      '孩子', '小孩', '小朋友', '男人', '女人', '男生', '女生', '老人', '年轻人',
      '客人', '主人', '邻居', '亲戚', '父母', '家长', '爱人', '情侣', '男朋友', '女朋友',
    ]),
  },
  {
    id: 'time-calendar',
    words: new Set([
      '今天', '明天', '昨天', '前天', '后天', '今年', '明年', '去年', '前年', '后年',
      '早上', '早晨', '上午', '中午', '下午', '晚上', '傍晚', '半夜', '深夜', '凌晨', '白天', '黑夜', '夜里',
      '星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日', '星期天',
      '周一', '周二', '周三', '周四', '周五', '周六', '周日', '周末',
      '礼拜一', '礼拜二', '礼拜三', '礼拜四', '礼拜五', '礼拜六', '礼拜天',
      '春天', '夏天', '秋天', '冬天', '春季', '夏季', '秋季', '冬季',
      '一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月',
      '上个月', '这个月', '下个月', '上周', '这周', '下周',
      '现在', '目前', '如今', '当时', '刚才', '刚刚', '以前', '之前', '以后', '之后',
      '将来', '未来', '过去', '最近', '近来', '平时', '平常', '每天', '天天', '每年', '每周', '从前', '古代', '现代',
    ]),
  },
  {
    id: 'colors',
    words: new Set([
      '红', '黄', '蓝', '绿', '白', '黑', '灰', '紫', '粉', '橙', '棕', '褐', '金', '银',
      '红色', '黄色', '蓝色', '绿色', '白色', '黑色', '灰色', '紫色', '粉色', '粉红', '粉红色',
      '橙色', '棕色', '褐色', '金色', '银色', '彩色',
    ]),
  },
  {
    id: 'directions',
    words: new Set([
      '东', '南', '西', '北', '东边', '南边', '西边', '北边', '东方', '南方', '西方', '北方',
      '东南', '西南', '东北', '西北',
      '左', '右', '左边', '右边', '左侧', '右侧',
      '前', '后', '前面', '后面', '前边', '后边', '前方', '后方',
      '上', '下', '上面', '下面', '上边', '下边',
      '里', '外', '里面', '外面', '里边', '外边', '内部', '外部',
      '旁边', '对面', '中间', '当中', '周围', '四周', '附近', '隔壁', '底下', '头上',
    ]),
  },
  {
    id: 'geo-languages',
    words: new Set([
      '中国', '美国', '日本', '韩国', '英国', '法国', '德国', '越南', '俄罗斯', '俄国',
      '泰国', '新加坡', '马来西亚', '印度', '澳大利亚', '加拿大', '意大利', '西班牙', '巴西',
      '北京', '上海', '广州', '深圳', '成都', '西安', '杭州', '南京', '香港', '台湾',
      '东京', '首尔', '伦敦', '巴黎', '纽约', '河内', '胡志明市',
      '汉语', '中文', '普通话', '英语', '英文', '日语', '韩语', '法语', '德语',
      '越南语', '越语', '西班牙语', '俄语', '外语', '母语',
      '中国人', '美国人', '日本人', '韩国人', '越南人', '外国人',
    ]),
  },
  {
    id: 'food-drink',
    words: new Set([
      '苹果', '香蕉', '西瓜', '草莓', '葡萄', '橙子', '橘子', '梨', '桃子', '芒果', '菠萝', '樱桃', '柠檬', '水果',
      '米饭', '面条', '包子', '饺子', '馒头', '面包', '蛋糕', '饼干', '鸡蛋',
      '鸡肉', '牛肉', '猪肉', '羊肉', '鱼', '虾', '青菜', '白菜', '土豆', '西红柿', '黄瓜', '蔬菜', '豆腐', '汤', '火锅',
      '菜', '饭', '早饭', '午饭', '晚饭', '早餐', '午餐', '晚餐', '零食', '巧克力', '冰淇淋', '糖',
      '牛奶', '酸奶', '茶', '绿茶', '红茶', '奶茶', '咖啡', '水', '开水', '矿泉水', '果汁', '汽水', '可乐', '啤酒', '红酒', '白酒', '酒', '饮料',
    ]),
  },
  {
    id: 'places-venues',
    words: new Set([
      '学校', '大学', '中学', '小学', '幼儿园', '教室', '图书馆', '实验室', '操场', '食堂', '宿舍',
      '医院', '诊所', '药店', '商店', '商场', '超市', '市场', '菜市场', '书店',
      '公司', '工厂', '办公室', '银行', '邮局', '饭店', '餐厅', '餐馆', '咖啡馆', '酒店', '宾馆', '旅馆',
      '机场', '车站', '火车站', '地铁站', '公交站', '港口',
      '公园', '花园', '动物园', '博物馆', '电影院', '剧院', '体育馆', '健身房', '游泳馆', '广场', '街道', '马路',
      '家', '家里', '房间', '卧室', '客厅', '厨房', '卫生间', '洗手间', '厕所', '阳台', '城市', '农村', '乡下', '地方',
    ]),
  },
  {
    id: 'weather-adj',
    words: new Set([
      '冷', '热', '暖和', '凉快', '凉爽', '温暖', '寒冷', '炎热', '晴朗', '阴天', '潮湿', '干燥', '刮风', '下雨', '下雪',
    ]),
  },
  {
    id: 'gradable-size-state-adj',
    words: new Set([
      '大', '小', '高', '矮', '长', '短', '宽', '窄', '厚', '薄', '胖', '瘦', '轻', '重', '深', '浅', '远', '近', '粗', '细',
      '快', '慢', '早', '晚', '多', '少', '好', '坏', '差', '棒', '错', '对', '真', '假', '新', '旧', '老', '年轻', '贵', '便宜',
      '难', '容易', '简单', '复杂', '忙', '闲', '累', '饿', '渴', '困', '饱', '疼', '痛', '舒服', '难受',
      '干净', '脏', '整齐', '乱', '安静', '吵', '热闹', '安全', '危险', '重要', '方便', '清楚', '模糊',
    ]),
  },
  {
    id: 'emotion-appearance-adj',
    words: new Set([
      '高兴', '开心', '快乐', '愉快', '兴奋', '激动', '满意', '放心', '难过', '伤心', '悲伤', '生气', '愤怒',
      '紧张', '担心', '害怕', '着急', '失望', '后悔', '孤独', '寂寞', '无聊', '惊讶', '感动',
      '漂亮', '好看', '美丽', '帅', '帅气', '丑', '可爱', '聪明', '笨', '认真', '努力', '勤奋', '懒',
      '热情', '友好', '善良', '诚实', '勇敢', '谦虚', '骄傲', '温柔', '幽默', '活泼', '内向', '外向',
    ]),
  },
  {
    id: 'degree-adverbs',
    words: new Set([
      '很', '非常', '真', '太', '特别', '十分', '挺', '比较', '最', '更为', '更', '极其', '相当',
      '稍微', '有点儿', '一点儿', '几乎', '简直', '实在', '确实', '多么',
    ]),
  },
  {
    id: 'freq-aspect-adverbs',
    words: new Set([
      '总是', '经常', '常常', '往往', '有时', '偶尔', '从来', '一直', '始终',
      '已经', '曾经', '刚', '刚刚', '刚才', '马上', '立刻', '立即', '顿时', '正在', '依然', '仍然',
      '还', '也', '都', '只', '仅', '仅仅', '就', '才', '又', '再', '却', '倒', '居然', '竟然',
      '大概', '也许', '可能', '肯定', '一定', '必须', '应该', '不', '没', '没有', '别', '不要',
    ]),
  },
  {
    id: 'classifiers',
    words: new Set([
      '个', '位', '名', '件', '条', '张', '本', '只', '辆', '杯', '瓶', '碗', '盘', '块', '双', '对', '副', '套',
      '次', '遍', '下', '趟', '场', '阵', '顿', '种', '样', '类', '些', '点', '批', '群', '排', '行', '层', '楼',
      '间', '所', '家', '座', '栋', '棵', '朵', '支', '枝', '根', '把', '口', '封', '篇', '首', '句', '段', '页',
      '节', '门', '课', '题', '岁', '年', '月', '日', '号', '天', '周', '小时', '分钟', '秒',
      '元', '毛', '角', '分', '米', '厘米', '公里', '斤', '公斤', '克',
    ]),
  },
  {
    id: 'animals',
    words: new Set([
      '猫', '狗', '鸟', '鱼', '马', '牛', '羊', '猪', '鸡', '鸭', '兔子', '熊猫', '老虎', '狮子', '大象', '猴子', '蛇', '龙',
    ]),
  },
  {
    id: 'vehicles',
    words: new Set([
      '车', '汽车', '出租车', '公交车', '公共汽车', '地铁', '火车', '高铁', '飞机', '船', '自行车', '电动车', '摩托车',
    ]),
  },
  {
    id: 'clothing',
    words: new Set([
      '衣服', '裤子', '裙子', '衬衫', '外套', '大衣', '毛衣', 'T恤', '鞋', '鞋子', '袜子', '帽子', '眼镜', '手表',
    ]),
  },
  {
    id: 'body-parts',
    words: new Set([
      '头', '头发', '脸', '眼睛', '鼻子', '嘴巴', '耳朵', '手', '脚', '腿', '胳膊', '肚子', '身体', '心',
    ]),
  },
  {
    id: 'subjects',
    words: new Set([
      '数学', '语文', '历史', '地理', '物理', '化学', '生物', '音乐', '美术', '体育', '电脑', '书法',
    ]),
  },
];

const VI_STOPWORDS = new Set([
  'của', 'là', 'và', 'có', 'một', 'những', 'các', 'được', 'bị', 'làm', 'cho', 'với',
  'trong', 'ngoài', 'trên', 'dưới', 'về', 'để', 'từ', 'khi', 'nếu', 'mà', 'thì',
  'rất', 'quá', 'hơi', 'sự', 'cái', 'con', 'người', 'này', 'kia', 'đó', 'nào', 'sao',
  'gì', 'như', 'cũng', 'đều', 'đã', 'đang', 'sẽ', 'không', 'chưa', 'bằng', 'tại',
  'vì', 'do', 'hay', 'hoặc', 'nhưng', 'nên', 'vậy', 'lại', 'ra', 'vào', 'lên', 'xuống',
  'đi', 'đến', 'ở', 'mang', 'tính', 'chất', 'cách', 'dùng', 'chỉ', 'trạng', 'thái',
]);

const SLOT_AMBIGUOUS_POS = new Set([
  'số từ',
  'đại từ',
  'lượng từ',
  'phó từ',
  'tính từ',
  'từ chỉ thời gian',
]);

const CLASSIFIER_AFTER_PATTERN =
  /^(个|位|名|本|张|件|条|只|辆|杯|瓶|碗|盘|块|双|套|次|遍|下|岁|点|月|号|天|年|周|元|毛|角|分|斤|米|种|些|家|所|座|间)/;
const DEGREE_BEFORE_PATTERN =
  /(很|非常|真|太|特别|十分|挺|比较|最|更为|更|极其|相当|稍微|有点儿|一点儿|多么)$/;
const NUMERAL_OR_DEM_BEFORE_PATTERN =
  /(零|〇|一|二|两|三|四|五|六|七|八|九|十|百|千|万|亿|半|几|多少|这|那|哪|每|各|某)$/;
const EXISTENCE_BEFORE_PATTERN = /(没有|没|有)$/;
const PROGRESSIVE_BEFORE_PATTERN = /(正在|正|在)$/;
const MODAL_OR_PREF_BEFORE_PATTERN =
  /(会|能|可以|可能|应该|必须|需要|想|要|打算|准备|喜欢|爱|讨厌|开始|继续|学会)$/;
const GENERIC_OPEN_BEFORE_PATTERN =
  /(喜欢|爱吃|想吃|想喝|爱|吃|喝|买|卖|去|到|来|回|在|住|是|学|教|看|读|写|找|问|认识|知道)$/;

function stripParen(hanzi: string): string {
  return hanzi.replace(/[（(][^）)]*[）)]/g, '').trim();
}

function countCjk(text: string): number {
  return (text.match(CJK_REGEX) ?? []).length;
}

function getCleanLen(word: VocabWord): number {
  const stripped = stripParen(word.hanzi);
  const cjkLen = countCjk(stripped);
  return cjkLen > 0 ? cjkLen : stripped.length;
}

function normalizePos(pos: string): string {
  return pos.trim().toLowerCase();
}

function normalizeMeaningFull(meaning: string): string {
  return meaning.trim().toLowerCase().replace(/\s+/g, ' ');
}

function shuffleLocal<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Split an example sentence around the target word so we can render an authentic HSK cloze blank.
 * Returns null if the target word does not appear in the sentence.
 */
export function buildClozeSentence(
  exampleHanzi: string,
  targetHanzi: string
): ClozeParts | null {
  if (!exampleHanzi || !targetHanzi) return null;

  const exactIdx = exampleHanzi.indexOf(targetHanzi);
  if (exactIdx !== -1) {
    return {
      before: exampleHanzi.slice(0, exactIdx),
      after: exampleHanzi.slice(exactIdx + targetHanzi.length),
      matched: targetHanzi,
    };
  }

  // Fallback: handle words with parenthetical annotations like "一下（儿）"
  const stripped = stripParen(targetHanzi);
  if (stripped && stripped !== targetHanzi) {
    const strippedIdx = exampleHanzi.indexOf(stripped);
    if (strippedIdx !== -1) {
      return {
        before: exampleHanzi.slice(0, strippedIdx),
        after: exampleHanzi.slice(strippedIdx + stripped.length),
        matched: stripped,
      };
    }
  }

  return null;
}

const GENERIC_TEMPLATE_PATTERNS: readonly RegExp[] = [
  // Original HSK 5-9 boilerplate templates
  /^这篇文章重点讨论了关于.+的问题。$/,
  /^在实际生活中，我们需要学会如何.+。$/,
  /^这个方案的表现显得非常.+。$/,
  /^面对这种情况，他.+做出了明确的决定。$/,
  /^老师用“[^”]+”来形容这段难忘的经历。$/,
  /^在正式表达中，我们常常会用到“[^”]+”。$/,
  // Diversified HSK 5-9 fallback templates
  /^报告中详细介绍了有关.+的最新进展。$/,
  /^大家在研讨会上围绕.+展开了深入交流。$/,
  /^我们在日常生活中经常会接触到.+。$/,
  /^展厅和资料里经常能看到与.+相关的介绍。$/,
  /^在日常工作中，团队成员经常需要认真.+。$/,
  /^通过不断实践，大家逐渐懂得了怎样更好地.+。$/,
  /^老师提醒我们，在遇到类似任务时应当妥善.+。$/,
  /^在日常工作与生活中，大家应当警惕并防止.+的情况发生。$/,
  /^为了保证顺利进行，我们必须提前采取措施避免.+。$/,
  /^在具体分析时，我们需要看清楚这里是否存在.+的情况。$/,
  /^经过全面评估，大家认为这项举措十分.+。$/,
  /^从实际效果来看，这种做法确实相当.+。$/,
  /^面对这样.+的局面，我们必须冷静寻找解决办法。$/,
  /^大家一致认为，当时的状况显得相当.+。$/,
  /^熟悉他的人都知道，他平时为人非常.+。$/,
  /^得知这件事的结果后，大家心里都觉得十分.+。$/,
  /^置身其中时，这种独特的.+感受让人印象深刻。$/,
  /^在相关领域中，这类.+特征十分具有代表性。$/,
  /^经过认真思考，团队.+推进了下一步工作。$/,
  /^在关键时刻，大家.+完成了既定目标。$/,
  /^为了保证质量，他们.+检查了每一个细节。$/,
  /^与过去相比，这里的变化.+明显，大家都很关注。$/,
  /^在讨论相关案例时，大家提到了关于.+的话题。$/,
  /^专题报道深入介绍了有关.+的实际表现。$/,
  /^大家在总结经验时仔细分析了如何应对.+的情形。$/,
  /^记者围绕.+这一现象采访了多位行业专家。$/,
];

function hasQuotedTarget(exampleHanzi: string, targetHanzi: string): boolean {
  const text = exampleHanzi.trim();
  if (!text || !targetHanzi) return false;
  const cleanTarget = stripParen(targetHanzi);
  return (
    text.includes(`“${targetHanzi}”`) ||
    (Boolean(cleanTarget) && text.includes(`“${cleanTarget}”`))
  );
}

/**
 * Return true if `exampleHanzi` is a generic/repetitive HSK 5-9 boilerplate template
 * or a quote-wrapped dictionary mention (`“<word>”`), rather than an authentic contextual sentence.
 */
export function isGenericTemplateSentence(
  exampleHanzi: string,
  targetHanzi?: string
): boolean {
  const text = exampleHanzi.trim();
  if (!text) return true;

  for (const pattern of GENERIC_TEMPLATE_PATTERNS) {
    if (pattern.test(text)) return true;
  }

  if (targetHanzi && hasQuotedTarget(text, targetHanzi)) {
    return true;
  }

  return false;
}

/**
 * Check if a vocabulary word has a valid cloze sentence and enough surrounding context (>= 2 CJK chars),
 * rejecting quote-wrapped dictionary mentions (`“<word>”`) while allowing single-unit HSK 5-9 practice.
 */
export function isGoodFillBlankWord(word: VocabWord): boolean {
  const exampleHanzi = word.example?.hanzi ?? '';
  if (hasQuotedTarget(exampleHanzi, word.hanzi)) return false;

  const cloze = buildClozeSentence(exampleHanzi, word.hanzi);
  if (!cloze) return false;
  if (countCjk(cloze.matched) < 1) return false;
  return countCjk(cloze.before) + countCjk(cloze.after) >= 2;
}

function isNumeralOrQuantity(word: VocabWord): boolean {
  const pos = normalizePos(word.pos);
  const h = stripParen(word.hanzi);
  if (pos === 'số từ' || pos.includes('numeral')) return true;
  if (!h) return false;
  if (PURE_NUMERAL_REGEX.test(h)) return true;
  if (/^第[零〇一二两三四五六七八九十百千万亿几]/.test(h)) return true;
  return QUANTITY_WORDS.has(h);
}

function getPronounSlot(word: VocabWord): string | null {
  const h = stripParen(word.hanzi);
  if (PERSONAL_PRONOUNS.has(h)) return 'personal';
  if (DEMONSTRATIVE_PRONOUNS.has(h)) return 'demonstrative';
  if (PLACE_PRONOUNS.has(h)) return 'place';
  return null;
}

function isTimeCalendarWord(word: VocabWord): boolean {
  const pos = normalizePos(word.pos);
  if (pos === 'từ chỉ thời gian') return true;
  const h = stripParen(word.hanzi);
  if (/^(星期|周|礼拜)[一二三四五六日天末]$/.test(h)) return true;
  if (/^[一二三四五六七八九十]+月$/.test(h)) return true;
  if (/^[今明昨前后][天年]$/.test(h)) return true;
  return false;
}

function getSemanticGroupIds(word: VocabWord): string[] {
  const h = stripParen(word.hanzi);
  const groups: string[] = [];
  for (const g of SEMANTIC_GROUPS) {
    if (g.words.has(h)) {
      groups.push(g.id);
    }
  }
  if (!groups.includes('time-calendar') && isTimeCalendarWord(word)) {
    groups.push('time-calendar');
  }
  return groups;
}

function extractMeaningClauses(meaningVi: string): string[] {
  return meaningVi
    .normalize('NFC')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .split(/[,;/]+/)
    .map((part) =>
      part
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter(Boolean);
}

function tokenizeMeaningCore(meaningVi: string): string[] {
  const cleaned = meaningVi
    .normalize('NFC')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];
  return cleaned
    .split(' ')
    .filter((tok) => tok.length > 0 && !VI_STOPWORDS.has(tok));
}

function hasMeaningOverlap(a: VocabWord, b: VocabWord): boolean {
  const clausesA = extractMeaningClauses(a.meaningVi);
  const clausesB = extractMeaningClauses(b.meaningVi);

  for (const ca of clausesA) {
    for (const cb of clausesB) {
      if (ca === cb) return true;
      // Whole-phrase containment inside another clause (e.g. "đẹp" vs "xinh đẹp")
      if (ca.length >= 2 && cb.length >= 2) {
        if (
          (` ${cb} `.includes(` ${ca} `) && ca.split(' ').length >= 1) ||
          (` ${ca} `.includes(` ${cb} `) && cb.split(' ').length >= 1)
        ) {
          return true;
        }
      }
    }
  }

  const tokensA = tokenizeMeaningCore(a.meaningVi);
  const tokensB = tokenizeMeaningCore(b.meaningVi);
  if (tokensA.length === 0 || tokensB.length === 0) return false;

  const setB = new Set(tokensB);
  const shared = tokensA.filter((t) => setB.has(t));
  if (shared.length === 0) return false;

  if (tokensA.length === 1 && tokensB.length === 1) return true;
  if (shared.length >= 2) return true;

  const minLen = Math.min(tokensA.length, tokensB.length);
  return minLen === 1 && shared.length === 1;
}

function isGenericOpenFrameConfusable(
  target: VocabWord,
  candidate: VocabWord,
  cloze: ClozeParts | null
): boolean {
  if (!cloze) return false;
  const targetPos = normalizePos(target.pos);
  const candPos = normalizePos(candidate.pos);
  if (targetPos !== candPos) return false;

  const before = cloze.before.trim();
  const after = cloze.after.trim();
  const surroundingCjk = countCjk(before) + countCjk(after);

  // Generic degree adverb frame: 很/非常/真/太 + ___
  if (DEGREE_BEFORE_PATTERN.test(before)) {
    return true;
  }

  // Generic 有/没有 + ___ or ___ + classifier
  if (EXISTENCE_BEFORE_PATTERN.test(before) || CLASSIFIER_AFTER_PATTERN.test(after)) {
    return true;
  }

  // Right after numeral/demonstrative: 一/两/这/那 + ___
  if (NUMERAL_OR_DEM_BEFORE_PATTERN.test(before)) {
    return true;
  }

  // Short generic verb/copula frames (e.g., 喜欢___, 爱吃___, 去___, 在___, 是___)
  if (GENERIC_OPEN_BEFORE_PATTERN.test(before)) {
    const beforeCjk = countCjk(before);
    // Sentence-start copula/verb or short subject + generic verb + ___
    if (beforeCjk <= 4 || surroundingCjk <= 7) {
      return true;
    }
  }

  // Very short overall cloze frame: avoid same-POS ambiguity
  if (surroundingCjk <= 5) {
    return true;
  }

  return false;
}

function isSlotAmbiguousWord(word: VocabWord): boolean {
  const pos = normalizePos(word.pos);
  if (SLOT_AMBIGUOUS_POS.has(pos)) return true;
  if (isNumeralOrQuantity(word)) return true;
  if (getPronounSlot(word) !== null) return true;
  return getSemanticGroupIds(word).length > 0;
}

/**
 * Returns true if `candidate` could plausibly slot into the same blank as `target`
 * or shares core semantic/syntactic slot ambiguity.
 */
function areConfusableOrInterchangeable(
  target: VocabWord,
  candidate: VocabWord,
  cloze: ClozeParts | null
): boolean {
  const targetClean = stripParen(target.hanzi);
  const candClean = stripParen(candidate.hanzi);
  if (!targetClean || !candClean || targetClean === candClean) return true;

  // 1. Numerals / Quantities: NEVER pair with another Số từ or any numeral/quantity char word
  if (isNumeralOrQuantity(target)) {
    if (isNumeralOrQuantity(candidate) || NUMERAL_CHAR_REGEX.test(candClean)) {
      return true;
    }
  } else if (isNumeralOrQuantity(candidate)) {
    // Also prevent numeral distractors if blank sits right before a classifier
    if (cloze && CLASSIFIER_AFTER_PATTERN.test(cloze.after.trim())) {
      return true;
    }
  }

  // 2. Pronouns: never pair pronouns of the same syntactic slot (or any two Đại từ in open frames)
  const targetPronoun = getPronounSlot(target);
  const candPronoun = getPronounSlot(candidate);
  if (targetPronoun && candPronoun && targetPronoun === candPronoun) {
    return true;
  }
  const targetPos = normalizePos(target.pos);
  const candPos = normalizePos(candidate.pos);
  if (targetPos === 'đại từ' && candPos === 'đại từ') {
    if (targetPronoun === candPronoun || !targetPronoun || !candPronoun) {
      return true;
    }
  }

  // 3. Classifiers: never pair two Lượng từ together
  if (targetPos === 'lượng từ' && candPos === 'lượng từ') {
    return true;
  }

  // 4. Semantic slot groups (kinship, time, colors, directions, places, foods, weather/state adj, adverbs, classifiers...)
  const targetGroups = getSemanticGroupIds(target);
  if (targetGroups.length > 0) {
    const candGroups = new Set(getSemanticGroupIds(candidate));
    for (const g of targetGroups) {
      if (candGroups.has(g)) return true;
    }
  }

  // 5. Meaning overlap check (near-synonyms)
  if (hasMeaningOverlap(target, candidate)) {
    return true;
  }

  // 6. Generic / short frame protection
  if (isGenericOpenFrameConfusable(target, candidate, cloze)) {
    return true;
  }

  return false;
}

/**
 * Pick unambiguous fill-in-the-blank distractors:
 * - Excludes confusable/interchangeable words (numerals, same-slot pronouns, semantic groups,
 *   meaning overlaps, and generic-frame same-POS words).
 * - Actively prioritizes DIFFERENT-POS distractors (especially for slot-ambiguous POS).
 * - Preserves duplicate guards on id, hanzi, and normalized meaning, with safe fallback on tiny pools.
 */
export function pickFillBlankDistractors(
  target: VocabWord,
  allWords: readonly VocabWord[],
  cloze: ClozeParts | null,
  count = 3
): VocabWord[] {
  const usedIds = new Set<string>([target.id]);
  const usedHanzi = new Set<string>([target.hanzi.trim()]);
  const usedMeanings = new Set<string>([normalizeMeaningFull(target.meaningVi)]);
  const targetLen = getCleanLen(target);
  const targetPos = normalizePos(target.pos);
  const slotAmbiguous = isSlotAmbiguousWord(target);

  const result: VocabWord[] = [];

  const isUniqueEligible = (candidate: VocabWord): boolean => {
    if (usedIds.has(candidate.id)) return false;
    const h = candidate.hanzi.trim();
    if (!h || usedHanzi.has(h)) return false;
    if (cloze?.matched && h === cloze.matched) return false;
    if (usedMeanings.has(normalizeMeaningFull(candidate.meaningVi))) return false;
    return true;
  };

  const addFromBucket = (bucket: VocabWord[]) => {
    if (result.length >= count) return;
    for (const candidate of shuffleLocal(bucket)) {
      if (result.length >= count) break;
      if (!isUniqueEligible(candidate)) continue;
      usedIds.add(candidate.id);
      usedHanzi.add(candidate.hanzi.trim());
      usedMeanings.add(normalizeMeaningFull(candidate.meaningVi));
      result.push(candidate);
    }
  };

  // Strict non-confusable buckets
  const diffPosSameLvlSameLen: VocabWord[] = [];
  const diffPosSameLvlNearLen: VocabWord[] = [];
  const diffPosAnyLvlSameLen: VocabWord[] = [];
  const diffPosAnyLvlNearLen: VocabWord[] = [];
  const diffPosAnyLvlOtherLen: VocabWord[] = [];
  const samePosSameLvlSameLen: VocabWord[] = [];
  const samePosSameLvlNearLen: VocabWord[] = [];
  const samePosAnyLvl: VocabWord[] = [];

  // Fallback buckets (only used if strict pool is exhausted on tiny datasets)
  const fallbackDiffPos: VocabWord[] = [];
  const fallbackAny: VocabWord[] = [];

  for (const w of allWords) {
    if (w.id === target.id) continue;
    const diffPos = normalizePos(w.pos) !== targetPos;
    const sameLevel = w.level === target.level;
    const lenDiff = Math.abs(getCleanLen(w) - targetLen);

    if (areConfusableOrInterchangeable(target, w, cloze)) {
      if (diffPos) fallbackDiffPos.push(w);
      else fallbackAny.push(w);
      continue;
    }

    if (diffPos) {
      if (sameLevel && lenDiff === 0) diffPosSameLvlSameLen.push(w);
      else if (sameLevel && lenDiff === 1) diffPosSameLvlNearLen.push(w);
      else if (lenDiff === 0) diffPosAnyLvlSameLen.push(w);
      else if (lenDiff === 1) diffPosAnyLvlNearLen.push(w);
      else diffPosAnyLvlOtherLen.push(w);
    } else {
      if (sameLevel && lenDiff === 0) samePosSameLvlSameLen.push(w);
      else if (sameLevel && lenDiff === 1) samePosSameLvlNearLen.push(w);
      else samePosAnyLvl.push(w);
    }
  }

  if (slotAmbiguous) {
    // Strictly prioritize DIFFERENT-POS distractors before any non-confusable same-POS word
    addFromBucket(diffPosSameLvlSameLen);
    addFromBucket(diffPosSameLvlNearLen);
    addFromBucket(diffPosAnyLvlSameLen);
    addFromBucket(diffPosAnyLvlNearLen);
    addFromBucket(diffPosAnyLvlOtherLen);
    addFromBucket(samePosSameLvlSameLen);
    addFromBucket(samePosSameLvlNearLen);
    addFromBucket(samePosAnyLvl);
  } else {
    // Non-slot-ambiguous words: still favor different POS / clear structural contrast
    addFromBucket(diffPosSameLvlSameLen);
    addFromBucket(diffPosSameLvlNearLen);
    addFromBucket(samePosSameLvlSameLen);
    addFromBucket(diffPosAnyLvlSameLen);
    addFromBucket(samePosSameLvlNearLen);
    addFromBucket(diffPosAnyLvlNearLen);
    addFromBucket(diffPosAnyLvlOtherLen);
    addFromBucket(samePosAnyLvl);
  }

  // Safe fallback for small pools
  addFromBucket(fallbackDiffPos);
  addFromBucket(fallbackAny);

  return result;
}

// ---------------------------------------------------------------------------
// Classic Chinese Grammar Contrast Explanations
// ---------------------------------------------------------------------------

interface GrammarContrastContext {
  target: VocabWord;
  chosen: VocabWord;
  cloze: ClozeParts | null;
}

interface GrammarContrastRule {
  pair: readonly [string, string];
  build: (ctx: GrammarContrastContext) => {
    titleVi: string;
    whyWrongVi: string;
    grammarTipVi: string;
  };
}

const GRAMMAR_CONTRAST_RULES: ReadonlyArray<GrammarContrastRule> = [
  {
    pair: ['二', '两'],
    build: ({ target, chosen, cloze }) => {
      const beforeClassifier = Boolean(cloze && CLASSIFIER_AFTER_PATTERN.test(cloze.after.trim()));
      const chosenClean = stripParen(chosen.hanzi);
      const whyWrongVi =
        chosenClean === '二'
          ? `「二」dùng khi đếm số, đọc số điện thoại, số thứ tự hoặc ngày tháng (二月, 第二), ${beforeClassifier ? 'không đứng trực tiếp trước lượng từ như trong câu này.' : 'không dùng để chỉ số lượng đi kèm lượng từ ở vị trí này.'}`
          : `「两」thường đứng trực tiếp trước lượng từ để đếm số lượng (两个人, 两本书), không dùng cho số thứ tự, ngày tháng hay số đếm thuần túy như「${target.hanzi}」.`;
      return {
        titleVi: 'Phân biệt số từ「二」và「两」',
        whyWrongVi,
        grammarTipVi: 'Mẹo nhớ: Đứng ngay trước lượng từ (个, 本, 块, 点...) dùng「两」; đếm số 1-2-3, số thứ tự (第二), ngày/tháng (二月) dùng「二」.',
      };
    },
  },
  {
    pair: ['不', '没'],
    build: ({ target, chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt phủ định「不」và「没 / 没有」',
        whyWrongVi:
          chosenClean === '不'
            ? `「不」phủ định hành động mang tính chủ quan, thói quen, hiện tại/tương lai hoặc tính từ — không phù hợp với ngữ cảnh hành động đã xảy ra hoặc phủ định sự sở hữu cần「${target.hanzi}」.`
            : `「${chosen.hanzi}」dùng để phủ định sự việc đã xảy ra trong quá khứ hoặc phủ định sự tồn tại/sở hữu, không dùng cho phủ định ý muốn, thói quen hay tính từ như「${target.hanzi}」.`,
        grammarTipVi: 'Mẹo nhớ:「不」phủ định thói quen, ý chí, tương lai và tính từ (不是, 不去, 不好);「没 / 没有」phủ định quá khứ và sự sở hữu (没去, 没有钱).',
      };
    },
  },
  {
    pair: ['不', '没有'],
    build: ({ target, chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt phủ định「不」và「没有」',
        whyWrongVi:
          chosenClean === '不'
            ? `「不」không dùng để phủ định sự tồn tại/sở hữu ("không có") hay sự việc đã qua; chỗ trống này cần「${target.hanzi}」.`
            : `「没有」phủ định sở hữu hoặc việc chưa xảy ra trong quá khứ, không ghép được trong cấu trúc hiện tại/tính từ/phán đoán「是」như「${target.hanzi}」.`,
        grammarTipVi: 'Mẹo nhớ: Phủ định "là" dùng「不是」, phủ định "có" luôn dùng「没有」(tuyệt đối không nói *不有).',
      };
    },
  },
  {
    pair: ['的', '地'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ kết cấu「的」và「地」',
        whyWrongVi:
          chosenClean === '的'
            ? '「的」nối định ngữ với trung tâm ngữ là DANH TỪ phía sau; còn câu này phía sau chỗ trống là ĐỘNG TỪ nên phải dùng「地」.'
            : '「地」nối trạng ngữ với ĐỘNG TỪ phía sau; còn câu này đứng trước DANH TỪ (hoặc cuối cụm sở hữu) nên cần「的」.',
        grammarTipVi: 'Mẹo nhớ: Cụm bổ nghĩa +「的」+ Danh từ | Tính từ/Trạng ngữ +「地」+ Động từ.',
      };
    },
  },
  {
    pair: ['的', '得'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ「的」và「得」',
        whyWrongVi:
          chosenClean === '的'
            ? '「的」dùng trước danh từ để làm định ngữ; không đứng sau động từ để dẫn ra bổ ngữ mức độ/trạng thái như「得」.'
            : '「得」chỉ đứng SAU động từ hoặc tính từ để dẫn ra bổ ngữ (ví dụ: 说得很好), không dùng để nối sở hữu/định ngữ như「的」.',
        grammarTipVi: 'Mẹo nhớ: ...「的」+ Danh từ | Động từ +「得」+ Bổ ngữ đánh giá/mức độ.',
      };
    },
  },
  {
    pair: ['地', '得'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ「地」và「得」',
        whyWrongVi:
          chosenClean === '地'
            ? '「地」đứng TRƯỚC động từ (Trạng ngữ + 地 + Động từ), không đứng sau động từ để nối bổ ngữ.'
            : '「得」đứng SAU động từ để nối bổ ngữ trình độ, không đứng giữa trạng ngữ và động từ.',
        grammarTipVi: 'Mẹo nhớ: Trạng ngữ +「地」+ Động từ | Động từ +「得」+ Bổ ngữ.',
      };
    },
  },
  {
    pair: ['了', '过'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ động thái「了」và「过」',
        whyWrongVi:
          chosenClean === '了'
            ? '「了」nhấn mạnh hành động đã hoàn thành hoặc sự thay đổi trạng thái; trong khi câu này diễn tả trải nghiệm "đã từng..." trong quá khứ nên cần「过」.'
            : '「过」diễn tả kinh nghiệm từng trải qua và nay đã kết thúc, không dùng để chỉ hành động hoàn tất cụ thể hoặc sự biến đổi tình huống mới như「了」.',
        grammarTipVi: 'Mẹo nhớ:「了」= đã hoàn tất / có sự thay đổi mới;「过」= đã từng trải qua (có kinh nghiệm).',
      };
    },
  },
  {
    pair: ['了', '着'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ「了」và「着」',
        whyWrongVi:
          chosenClean === '了'
            ? '「了」biểu thị sự hoàn thành; nhưng câu này miêu tả trạng thái đang duy trì liên tục nên phải dùng「着」.'
            : '「着」biểu thị trạng thái tĩnh đang duy trì (như 放着, 穿着), không biểu thị hành động đã xong hay thay đổi tình huống như「了」.',
        grammarTipVi: 'Mẹo nhớ:「了」= đã xong / thay đổi;「着」= đang giữ nguyên trạng thái.',
      };
    },
  },
  {
    pair: ['过', '着'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ「过」và「着」',
        whyWrongVi:
          chosenClean === '过'
            ? '「过」nói về trải nghiệm trong quá khứ đã kết thúc, không miêu tả trạng thái đang duy trì lúc nói như「着」.'
            : '「着」miêu tả trạng thái đang kéo dài, không dùng để hỏi/kể về kinh nghiệm "đã từng" như「过」.',
        grammarTipVi: 'Mẹo nhớ:「过」= từng làm trước đây;「着」= trạng thái đang tiếp diễn.',
      };
    },
  },
  {
    pair: ['几', '多少'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt đại từ nghi vấn「几」và「多少」',
        whyWrongVi:
          chosenClean === '几'
            ? '「几」thường hỏi số lượng nhỏ (dưới 10) hoặc hỏi ngày/giờ/tháng và bắt buộc đi kèm lượng từ khi hỏi đồ vật, không hợp với ngữ cảnh hỏi số lượng lớn/không lượng từ của「多少」.'
            : '「多少」dùng khi ước lượng số nhiều (trên 10) hoặc không kèm lượng từ; trong câu cố định như hỏi giờ/ngày/tháng hoặc số ít phải dùng「几」.',
        grammarTipVi: 'Mẹo nhớ:「几」+ lượng từ (số ít <10, 几点/几号);「多少」(+ lượng từ) cho số lượng lớn.',
      };
    },
  },
  {
    pair: ['会', '能'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt động từ năng nguyện「会」và「能」',
        whyWrongVi:
          chosenClean === '会'
            ? '「会」chỉ kỹ năng học được hoặc khả năng sẽ xảy ra, không nhấn mạnh năng lực thể chất hay điều kiện khách quan cho phép như「能」.'
            : '「能」nhấn mạnh khả năng thực hiện/điều kiện cho phép, không thay thế「会」khi nói về kỹ năng cần học tập rèn luyện (như biết nói tiếng Trung, biết bơi) hoặc dự đoán "sẽ".',
        grammarTipVi: 'Mẹo nhớ:「会」= biết làm nhờ học tập / sẽ xảy ra;「能」= có khả năng / điều kiện cho phép.',
      };
    },
  },
  {
    pair: ['会', '可以'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt「会」và「可以」',
        whyWrongVi:
          chosenClean === '会'
            ? '「会」nói về kỹ năng biết làm hoặc sự việc sẽ xảy ra, không dùng để xin phép hay diễn đạt sự cho phép như「可以」.'
            : '「可以」biểu thị sự cho phép ("có thể"), không diễn tả kỹ năng đã học được hoặc phỏng đoán tương lai như「会」.',
        grammarTipVi: 'Mẹo nhớ:「可以」= được phép / có thể;「会」= biết (kỹ năng) / sẽ.',
      };
    },
  },
  {
    pair: ['能', '可以'],
    build: ({ target, chosen }) => ({
      titleVi: 'Phân biệt「能」và「可以」',
      whyWrongVi: `「${chosen.hanzi}」và「${target.hanzi}」khác sắc thái sử dụng: trong cấu trúc xin phép lịch sự hoặc gợi ý giải pháp ưu tiên「可以」, còn nhấn mạnh khả năng đạt mức độ/điều kiện khách quan (hoặc phủ định cấm đoán 不能) dùng「能」.`,
      grammarTipVi: 'Mẹo nhớ: Xin phép ("tôi có thể ngồi đây không?") thường dùng「可以」hoặc「能」; cấm đoán mạnh dùng「不能」.',
    }),
  },
  {
    pair: ['吗', '呢'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ ngữ khí「吗」và「呢」',
        whyWrongVi:
          chosenClean === '吗'
            ? '「吗」chỉ đặt cuối câu hỏi Có/Không (Yes/No); không dùng trong câu đã có đại từ nghi vấn (什么, 谁, 哪儿), câu hỏi tỉnh lược ("còn bạn?") hay câu đang diễn tiến như「呢」.'
            : '「呢」dùng để hỏi vặn lại ("còn... thì sao?"), hỏi vị trí hoặc nhấn mạnh hành động đang diễn ra; không biến câu trần thuật bình thường thành câu hỏi Có/Không như「吗」.',
        grammarTipVi: 'Mẹo nhớ: Câu hỏi Có/Không ->「吗」; hỏi ngược lại / đang diễn ra (正在...呢) ->「呢」.',
      };
    },
  },
  {
    pair: ['吗', '吧'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ ngữ khí「吗」và「吧」',
        whyWrongVi:
          chosenClean === '吗'
            ? '「吗」là câu hỏi nghi vấn hoàn toàn chưa biết câu trả lời, không dùng cho câu đề nghị, rủ rê hoặc phỏng đoán nhẹ nhàng như「吧」.'
            : '「吧」mang ngữ khí rủ rê, đề nghị hoặc đoán chừng nửa tin nửa ngờ, không dùng cho câu hỏi xác nhận thuần túy như「吗」.',
        grammarTipVi: 'Mẹo nhớ: Rủ rê / đề nghị / chắc là ->「吧」; hỏi thông tin Có/Không ->「吗」.',
      };
    },
  },
  {
    pair: ['呢', '吧'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt trợ từ ngữ khí「呢」và「吧」',
        whyWrongVi:
          chosenClean === '呢'
            ? '「呢」mang sắc thái hỏi tiếp/đang diễn ra, không mang ý rủ rê hoặc đề nghị nhẹ nhàng như「吧」.'
            : '「吧」dùng để đề nghị/phỏng đoán, không dùng để hỏi lại "còn... thì sao?" hay đi với「正在」như「呢」.',
        grammarTipVi: 'Mẹo nhớ:「吧」= nhé / nhỉ / đi (đề nghị);「呢」= thế còn... / đang... đấy.',
      };
    },
  },
  {
    pair: ['再', '又'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt phó từ「再」và「又」',
        whyWrongVi:
          chosenClean === '再'
            ? '「再」chỉ sự lặp lại CHƯA xảy ra (trong tương lai hoặc mệnh lệnh), không dùng cho hành động ĐÃ lặp lại rồi như「又」.'
            : '「又」chỉ sự lặp lại ĐÃ xảy ra trong quá khứ/hiện tại, không dùng cho hành động lặp lại dự kiến trong tương lai hoặc câu cầu khiến như「再」.',
        grammarTipVi: 'Mẹo nhớ:「又」= lại (đã xảy ra rồi) |「再」= lại / nữa (sẽ xảy ra, chưa làm).',
      };
    },
  },
  {
    pair: ['在', '正在'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt「在」và「正在」',
        whyWrongVi:
          chosenClean === '正在'
            ? '「正在」chỉ đứng trước ĐỘNG TỪ để nhấn mạnh hành động đang diễn ra, tuyệt đối không đứng trực tiếp trước danh từ chỉ địa điểm (như 在家, 在学校) để chỉ vị trí như「在」.'
            : '「在」có thể chỉ vị trí hoặc hành động đang diễn ra, nhưng khi câu nhấn mạnh đúng thời điểm hành động đang diễn ra (thường đi với 呢) thì cần「正在」.',
        grammarTipVi: 'Mẹo nhớ:「在」+ Địa điểm (ở đâu) hoặc「在」+ Động từ;「正在」CHỈ đi với Động từ.',
      };
    },
  },
  {
    pair: ['一点儿', '有点儿'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt「一点儿」và「有点儿」',
        whyWrongVi:
          chosenClean === '一点儿'
            ? '「一点儿」đứng SAU tính từ/động từ hoặc TRƯỚC danh từ (一杯水/一点儿水), không đứng trước tính từ để diễn đạt "hơi..." như「有点儿」.'
            : '「有点儿」là phó từ đứng TRƯỚC tính từ/động từ (mang sắc thái hơi chê/tiêu cực), không đứng sau động từ hoặc trực tiếp bổ nghĩa cho danh từ như「一点儿」.',
        grammarTipVi: 'Mẹo nhớ:「有点儿」+ Tính từ (hơi...) | Động từ/Tính từ +「一点儿」(+ Danh từ).',
      };
    },
  },
  {
    pair: ['和', '也'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt liên từ「和」và phó từ「也」',
        whyWrongVi:
          chosenClean === '和'
            ? '「和」là liên từ chỉ nối các DANH TỪ hoặc ĐẠI TỪ ngang hàng, không đứng trước động từ/vị ngữ để nối hai mệnh đề như phó từ「也」("cũng").'
            : '「也」là phó từ luôn đứng trước vị ngữ (động từ/tính từ), không dùng để nối trực tiếp hai danh từ/cụm danh từ ngang hàng như「和」("và").',
        grammarTipVi: 'Mẹo nhớ: Danh từ A +「和」+ Danh từ B | Chủ ngữ +「也」+ Động từ/Tính từ.',
      };
    },
  },
  {
    pair: ['和', '都'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt liên từ「和」và phó từ「都」',
        whyWrongVi:
          chosenClean === '和'
            ? '「和」nối hai danh từ chứ không đứng trước động từ để bao quát cả chủ ngữ số nhiều như「都」("đều").'
            : '「都」là phó từ đứng trước động từ/tính từ để tổng quát chủ ngữ phía trước, không đứng giữa hai danh từ để nối như「和」.',
        grammarTipVi: 'Mẹo nhớ: A「和」B +「都」+ Vị ngữ (A và B đều...).',
      };
    },
  },
  {
    pair: ['也', '都'],
    build: ({ chosen }) => {
      const chosenClean = stripParen(chosen.hanzi);
      return {
        titleVi: 'Phân biệt phó từ「也」và「都」',
        whyWrongVi:
          chosenClean === '也'
            ? '「也」("cũng") dùng để thêm đối tượng tương đồng với vế trước, không mang nghĩa bao quát tất cả chủ ngữ số nhiều như「都」("đều").'
            : '「都」("đều") đòi hỏi chủ ngữ số nhiều hoặc tổng thể phía trước, không biểu thị sự tương đồng bổ sung với câu trước như「也」("cũng").',
        grammarTipVi: 'Mẹo nhớ: Chủ ngữ số nhiều (我们/大家) +「都」("đều"); đối chiếu thêm người/vật khác +「也」("cũng").',
      };
    },
  },
];

function matchGrammarContrastRule(
  target: VocabWord,
  chosen: VocabWord,
  cloze: ClozeParts | null
): { titleVi: string; whyWrongVi: string; grammarTipVi: string } | null {
  const t = stripParen(target.hanzi);
  const c = stripParen(chosen.hanzi);
  for (const rule of GRAMMAR_CONTRAST_RULES) {
    const [a, b] = rule.pair;
    if ((t === a && c === b) || (t === b && c === a)) {
      return rule.build({ target, chosen, cloze });
    }
  }
  return null;
}

function describeSyntacticExpectation(
  target: VocabWord,
  chosen: VocabWord,
  cloze: ClozeParts | null
): { whyWrongVi: string; grammarTipVi?: string } | null {
  const before = cloze?.before.trim() ?? '';
  const after = cloze?.after.trim() ?? '';
  const targetPos = normalizePos(target.pos);
  const chosenPos = normalizePos(chosen.pos);

  // 1. Blank immediately precedes a classifier or time/measure unit
  const classifierMatch = after.match(CLASSIFIER_AFTER_PATTERN);
  if (classifierMatch && chosenPos !== 'số từ' && chosenPos !== 'đại từ') {
    const clf = classifierMatch[1];
    return {
      whyWrongVi: `Ngay sau chỗ trống là lượng từ/đơn vị「${clf}」, vị trí này cần một ${target.pos.toLowerCase()} (như số từ hoặc đại từ chỉ định) để bổ nghĩa số lượng. Trong khi đó「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} mang nghĩa "${chosen.meaningVi}", không thể đứng trực tiếp trước「${clf}」.`,
      grammarTipVi: `Cấu trúc chuẩn: Số từ / Đại từ chỉ định (这/那/几) + Lượng từ「${clf}」+ Danh từ.`,
    };
  }

  // 2. Blank immediately follows a numeral/demonstrative -> expects classifier
  const numBeforeMatch = before.match(NUMERAL_OR_DEM_BEFORE_PATTERN);
  if (numBeforeMatch && targetPos === 'lượng từ' && chosenPos !== 'lượng từ') {
    const numWord = numBeforeMatch[1];
    return {
      whyWrongVi: `Ngay trước chỗ trống là「${numWord}」, cần một lượng từ phù hợp (như「${target.hanzi}」) để nối với danh từ hoặc hành động.「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), không thể đóng vai trò lượng từ ở đây.`,
      grammarTipVi: `Trong tiếng Trung, giữa số từ/đại từ chỉ định「${numWord}」và danh từ bắt buộc phải có lượng từ.`,
    };
  }

  // 3. After degree adverb (很/非常/太/真/最...)
  const degreeMatch = before.match(DEGREE_BEFORE_PATTERN);
  if (degreeMatch && chosenPos !== targetPos) {
    const adv = degreeMatch[1];
    return {
      whyWrongVi: `Sau phó từ chỉ mức độ「${adv}」cần một ${target.pos.toLowerCase()} (thường là tính từ hoặc động từ tâm lý) để miêu tả mức độ.「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} mang nghĩa "${chosen.meaningVi}", ghép vào thành「${adv}${chosen.hanzi}」sẽ sai ngữ pháp.`,
      grammarTipVi: `Phó từ mức độ「${adv}」đi với tính từ hoặc động từ tâm lý (喜欢, 爱, 想...), không bổ nghĩa trực tiếp cho ${chosen.pos.toLowerCase()}.`,
    };
  }

  // 4. After 在 / 正在
  const progMatch = before.match(PROGRESSIVE_BEFORE_PATTERN);
  if (progMatch && chosenPos !== targetPos) {
    const marker = progMatch[1];
    return {
      whyWrongVi: `Sau「${marker}」trong câu này cần một ${target.pos.toLowerCase()} phù hợp với ngữ cảnh, còn「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), không khớp cấu trúc sau「${marker}」.`,
    };
  }

  // 5. After 有 / 没有
  const existMatch = before.match(EXISTENCE_BEFORE_PATTERN);
  if (existMatch && chosenPos !== targetPos) {
    const existWord = existMatch[1];
    return {
      whyWrongVi: `Sau「${existWord}」trong câu này cần một ${target.pos.toLowerCase()} làm thành phần câu hợp nghĩa, còn「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), khiến cụm「${existWord}${chosen.hanzi}」sai cấu trúc.`,
    };
  }

  // 6. Immediately before or after 的
  if (after.startsWith('的') && chosenPos !== targetPos) {
    return {
      whyWrongVi: `Vị trí trước trợ từ「的」cần một ${target.pos.toLowerCase()} làm định ngữ bổ nghĩa cho danh từ phía sau, nhưng「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), không phù hợp làm định ngữ ở đây.`,
    };
  }
  if (before.endsWith('的') && chosenPos !== targetPos) {
    return {
      whyWrongVi: `Sau trợ từ kết cấu「的」thường là trung tâm ngữ (danh từ/cụm danh từ) để nhận sự bổ nghĩa.「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), không khớp vai trò trung tâm ngữ của câu.`,
      grammarTipVi: 'Cấu trúc định ngữ: Định ngữ +「的」+ Trung tâm ngữ (thường là Danh từ).',
    };
  }

  // 7. After modal / preference verb (会/能/可以/想/要/喜欢...)
  const modalMatch = before.match(MODAL_OR_PREF_BEFORE_PATTERN);
  if (modalMatch && chosenPos !== targetPos) {
    const modal = modalMatch[1];
    return {
      whyWrongVi: `Sau「${modal}」trong câu này cần một ${target.pos.toLowerCase()} bổ sung hành động/đối tượng.「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), không thể đảm nhiệm chức năng này.`,
    };
  }

  // 8. Sentence-final particle position
  if (/^[。？！?!.\s]*$/.test(after) && targetPos === 'trợ từ' && chosenPos !== 'trợ từ') {
    return {
      whyWrongVi: `Vị trí cuối câu này cần một trợ từ (ngữ khí hoặc động thái) để hoàn thiện sắc thái câu, còn「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} ("${chosen.meaningVi}"), đặt vào cuối câu sẽ làm câu bị gãy cấu trúc.`,
    };
  }

  // 9. General POS mismatch
  if (chosenPos !== targetPos) {
    return {
      whyWrongVi: `Chỗ trống đang cần một ${target.pos.toLowerCase()}, trong khi「${chosen.hanzi}」(${chosen.pinyin}) là ${chosen.pos} mang nghĩa "${chosen.meaningVi}". Khi lắp vào câu sẽ không đúng từ loại và làm câu mất tự nhiên.`,
    };
  }

  return null;
}

/**
 * Generate a clear Vietnamese explanation detailing why `chosen` does not fit the blank
 * and why `target` is the right answer.
 */
export function explainFillBlankChoice(
  target: VocabWord,
  chosen: VocabWord,
  cloze: ClozeParts | null
): WrongAnswerExplanation {
  const substitutedWrongSentence = cloze
    ? `${cloze.before}【${chosen.hanzi}】${cloze.after}`
    : undefined;

  const whyCorrectVi = `Đáp án đúng là「${target.hanzi}」(${target.pinyin} · ${target.pos} — "${target.meaningVi}"), phù hợp cả về ngữ pháp lẫn nghĩa câu: "${target.example.meaningVi}".`;

  // 1. Classic grammar contrast rule check
  const contrastMatch = matchGrammarContrastRule(target, chosen, cloze);
  if (contrastMatch) {
    return {
      titleVi: contrastMatch.titleVi,
      substitutedWrongSentence,
      whyWrongVi: contrastMatch.whyWrongVi,
      whyCorrectVi,
      grammarTipVi: contrastMatch.grammarTipVi,
    };
  }

  // 2. Syntactic-context & POS mismatch check
  const syntactic = describeSyntacticExpectation(target, chosen, cloze);
  if (syntactic) {
    return {
      titleVi: 'Không khớp từ loại & cấu trúc câu',
      substitutedWrongSentence,
      whyWrongVi: syntactic.whyWrongVi,
      whyCorrectVi,
      grammarTipVi: syntactic.grammarTipVi,
    };
  }

  // 3. Same POS -> semantic/collocational mismatch explanation
  const meaningContext = target.example?.meaningVi
    ? `Ngữ cảnh câu gốc là "${target.example.meaningVi}"`
    : 'Ngữ cảnh câu yêu cầu một ý nghĩa khác';

  return {
    titleVi: 'Không phù hợp về nghĩa trong ngữ cảnh câu',
    substitutedWrongSentence,
    whyWrongVi: `Tuy cùng là ${chosen.pos.toLowerCase()}, nhưng「${chosen.hanzi}」(${chosen.pinyin}) có nghĩa là "${chosen.meaningVi}". Nếu điền vào chỗ trống thì câu sẽ mang nghĩa lệch hoặc gượng gạo. ${meaningContext}, nên không thể dùng「${chosen.hanzi}」.`,
    whyCorrectVi,
  };
}
