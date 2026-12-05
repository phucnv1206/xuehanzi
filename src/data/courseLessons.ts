import type { CourseLesson, HskLevel } from '../types';

export const COURSE_LESSONS: CourseLesson[] = [
  // =========================================================================
  // HSK 1 — 4 Bài khóa (Bao phủ toàn bộ 12 điểm ngữ pháp HSK 1)
  // =========================================================================
  {
    id: 'course-hsk1-01',
    level: 1,
    lessonNumber: 1,
    titleZh: '认识新朋友',
    titlePinyin: 'Rènshi xīn péngyou',
    titleVi: 'Làm quen bạn mới',
    summaryVi:
      'Học cách giới thiệu bản thân, hỏi tên, quốc tịch và nghề nghiệp với cấu trúc 是, câu hỏi 吗 và trợ từ sở hữu 的.',
    vocabIds: [
      'hsk30-1-310', // 认识
      'hsk30-1-176', // 叫
      'hsk30-1-249', // 名字
      'hsk30-1-211', // 老师
      'hsk30-1-423', // 学生
      'hsk30-1-483', // 中国
      'hsk30-1-288', // 朋友
      'hsk30-1-117', // 高兴
    ],
    grammarIds: ['g-hsk1-01', 'g-hsk1-02', 'g-hsk1-03'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '你好！我叫小兰。请问你叫什么名字？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Xiǎolán. Qǐngwèn nǐ jiào shénme míngzi?',
        vi: 'Chào bạn! Mình tên là Tiểu Lan. Xin hỏi bạn tên là gì?',
      },
      {
        speaker: '大卫',
        zh: '你好！我叫大卫。你是中国学生吗？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Dàwèi. Nǐ shì Zhōngguó xuésheng ma?',
        vi: 'Chào bạn! Mình tên là David. Bạn là sinh viên Trung Quốc phải không?',
      },
      {
        speaker: '小兰',
        zh: '不是，我是越南学生。这是我的汉语书。',
        pinyin: 'Bú shì, wǒ shì Yuènán xuésheng. Zhè shì wǒ de Hànyǔ shū.',
        vi: 'Không phải, mình là sinh viên Việt Nam. Đây là sách tiếng Trung của mình.',
      },
      {
        speaker: '大卫',
        zh: '真巧！我也是学习汉语的学生。王老师是你的老师吗？',
        pinyin: 'Zhēn qiǎo! Wǒ yě shì xuéxí Hànyǔ de xuésheng. Wáng lǎoshī shì nǐ de lǎoshī ma?',
        vi: 'Thật trùng hợp! Mình cũng là sinh viên học tiếng Trung. Thầy Vương là giáo viên của bạn phải không?',
      },
      {
        speaker: '小兰',
        zh: '是的，王老师是我们的汉语老师。很高兴认识你！',
        pinyin: 'Shì de, Wáng lǎoshī shì wǒmen de Hànyǔ lǎoshī. Hěn gāoxìng rènshi nǐ!',
        vi: 'Đúng vậy, thầy Vương là giáo viên tiếng Trung của chúng mình. Rất vui được làm quen với bạn!',
      },
      {
        speaker: '大卫',
        zh: '认识你我也很高兴！我们以后是好朋友了。',
        pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng! Wǒmen yǐhòu shì hǎo péngyou le.',
        vi: 'Quen biết bạn mình cũng rất vui! Sau này chúng ta là bạn tốt rồi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-01-1',
        promptVi: 'Chọn câu đúng để nói "Cô ấy không phải giáo viên, cô ấy là sinh viên":',
        options: [
          '她不是老师，她是学生。',
          '她不老师，她是学生。',
          '她没有是老师，她是学生。',
          '她是很高兴学生。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định của động từ 是 là 不是 (bú shì), đặt trước danh từ nghề nghiệp.',
        grammarId: 'g-hsk1-01',
      },
      {
        id: 'q-hsk1-01-2',
        promptVi: 'Câu hỏi nào sau đây DÙNG SAI trợ từ 吗?',
        options: [
          '你是中国学生吗？',
          '这是你的书吗？',
          '你叫什么名字吗？',
          '王老师是你的老师吗？',
        ],
        correctIndex: 2,
        explanationVi:
          'Không dùng 吗 trong câu đã có đại từ nghi vấn 什么. Câu đúng là: 你叫什么名字？',
        grammarId: 'g-hsk1-02',
      },
      {
        id: 'q-hsk1-01-3',
        promptVi: 'Sắp xếp đúng cụm "sách tiếng Trung của bạn tôi":',
        sentenceZh: '这是 ______ 。',
        options: [
          '书的汉语我朋友',
          '我朋友的汉语书',
          '汉语书的我朋友',
          '我的书朋友汉语',
        ],
        correctIndex: 1,
        explanationVi:
          'Trong tiếng Trung, định ngữ sở hữu đứng TRƯỚC danh từ trung tâm: 我朋友的汉语书.',
        grammarId: 'g-hsk1-03',
      },
      {
        id: 'q-hsk1-01-4',
        promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
        sentenceZh: '她 ______ 我的好朋友。',
        options: ['很', '是', '吗', '的'],
        correctIndex: 1,
        explanationVi:
          'Dùng động từ 是 để nối chủ ngữ 她 với cụm danh từ 我的好朋友.',
        grammarId: 'g-hsk1-01',
      },
    ],
  },
  {
    id: 'course-hsk1-02',
    level: 1,
    lessonNumber: 2,
    titleZh: '我的家与日常生活',
    titlePinyin: 'Wǒ de jiā yǔ rìcháng shēnghuó',
    titleVi: 'Gia đình & Cuộc sống hằng ngày',
    summaryVi:
      'Miêu tả gia đình, thời tiết và công việc hằng ngày với câu hỏi tỉnh lược 呢, phó từ 很 trước tính từ và động từ 有/没有.',
    vocabIds: [
      'hsk30-1-170', // 家
      'hsk30-1-005', // 爸爸
      'hsk30-1-227', // 妈妈
      'hsk30-1-442', // 医生
      'hsk30-1-126', // 工作
      'hsk30-1-337', // 时间
      'hsk30-1-364', // 天气
      'hsk30-1-308', // 热
    ],
    grammarIds: ['g-hsk1-04', 'g-hsk1-05', 'g-hsk1-06'],
    dialogue: [
      {
        speaker: '小明',
        zh: '小兰，你家有几口人？',
        pinyin: 'Xiǎolán, nǐ jiā yǒu jǐ kǒu rén?',
        vi: 'Tiểu Lan, nhà bạn có mấy người?',
      },
      {
        speaker: '小兰',
        zh: '我家有四口人：爸爸、妈妈、弟弟和我。你呢？',
        pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, dìdi hé wǒ. Nǐ ne?',
        vi: 'Nhà mình có bốn người: bố, mẹ, em trai và mình. Còn bạn thì sao?',
      },
      {
        speaker: '小明',
        zh: '我家有三口人。我爸爸是医生，他的工作很忙。',
        pinyin: 'Wǒ jiā yǒu sān kǒu rén. Wǒ bàba shì yīshēng, tā de gōngzuò hěn máng.',
        vi: 'Nhà mình có ba người. Bố mình là bác sĩ, công việc của bố rất bận.',
      },
      {
        speaker: '小兰',
        zh: '你妈妈也在医院工作吗？',
        pinyin: 'Nǐ māma yě zài yīyuàn gōngzuò ma?',
        vi: 'Mẹ bạn cũng làm việc ở bệnh viện à?',
      },
      {
        speaker: '小明',
        zh: '不在，她是老师。今天天气很热，你下午有时间吗？',
        pinyin: 'Bú zài, tā shì lǎoshī. Jīntiān tiānqì hěn rè, nǐ xiàwǔ yǒu shíjiān ma?',
        vi: 'Không, mẹ mình là giáo viên. Hôm nay trời nóng quá, chiều nay bạn có thời gian không?',
      },
      {
        speaker: '小兰',
        zh: '不好意思，我今天没有时间，明天可以吗？',
        pinyin: 'Bù hǎoyìsi, wǒ jīntiān méiyǒu shíjiān, míngtiān kěyǐ ma?',
        vi: 'Ngại quá, hôm nay mình không có thời gian, ngày mai được không?',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-02-1',
        promptVi: 'Phủ định câu "我今天有时间" (Hôm nay tôi có thời gian) đúng cách:',
        options: [
          '我今天不有时间。',
          '我今天没有时间。',
          '我今天不是时间。',
          '我今天很有时间。',
        ],
        correctIndex: 1,
        explanationVi:
          'Phủ định của động từ 有 BẮT BUỘC dùng 没有 (hoặc 没), tuyệt đối không dùng 不有.',
        grammarId: 'g-hsk1-06',
      },
      {
        id: 'q-hsk1-02-2',
        promptVi: 'Câu nào miêu tả tự nhiên rằng "Hôm nay thời tiết nóng"?',
        options: [
          '今天天气是热。',
          '今天天气很热。',
          '今天天气有热。',
          '今天天气热吗。',
        ],
        correctIndex: 1,
        explanationVi:
          'Tính từ làm vị ngữ trong câu khẳng định dùng với phó từ mức độ 很, không dùng 是.',
        grammarId: 'g-hsk1-05',
      },
      {
        id: 'q-hsk1-02-3',
        promptVi: 'Điền trợ từ thích hợp để hỏi lại "Còn bạn thì sao?":',
        sentenceZh: '我是医生，你 ______ ？',
        options: ['吗', '的', '呢', '了'],
        correctIndex: 2,
        explanationVi:
          'Trợ từ 呢 đặt sau đại từ/danh từ để tạo câu hỏi tỉnh lược ("còn ... thì sao?").',
        grammarId: 'g-hsk1-04',
      },
      {
        id: 'q-hsk1-02-4',
        promptVi: 'Chọn câu hỏi vị trí đúng nghĩa "Sách của tôi đâu rồi?":',
        options: [
          '我的书吗？',
          '我的书呢？',
          '我的书很哪儿？',
          '我的书是没有？',
        ],
        correctIndex: 1,
        explanationVi:
          'Danh từ + 呢？ dùng để hỏi vị trí của người hoặc vật đang tìm kiếm.',
        grammarId: 'g-hsk1-04',
      },
    ],
  },
  {
    id: 'course-hsk1-03',
    level: 1,
    lessonNumber: 3,
    titleZh: '去商店买水果',
    titlePinyin: 'Qù shāngdiàn mǎi shuǐguǒ',
    titleVi: 'Đi cửa hàng mua hoa quả',
    summaryVi:
      'Giao tiếp mua sắm, nói về sở thích và khả năng với động từ năng nguyện 会, 想, số lượng từ và trạng ngữ địa điểm 在.',
    vocabIds: [
      'hsk30-1-318', // 商店
      'hsk30-1-231', // 买
      'hsk30-1-350', // 水果
      'hsk30-1-037', // 茶
      'hsk30-1-161', // 会
      'hsk30-1-404', // 想
      'hsk30-1-097', // 多少
      'hsk30-1-298', // 钱
    ],
    grammarIds: ['g-hsk1-07', 'g-hsk1-08', 'g-hsk1-09'],
    dialogue: [
      {
        speaker: '店员',
        zh: '欢迎光临！请问您想买什么？',
        pinyin: 'Huānyíng guānglín! Qǐngwèn nín xiǎng mǎi shénme?',
        vi: 'Hoan nghênh quý khách! Xin hỏi bạn muốn mua gì ạ?',
      },
      {
        speaker: '小兰',
        zh: '我想买一些水果，还想买一个新杯子。',
        pinyin: 'Wǒ xiǎng mǎi yìxiē shuǐguǒ, hái xiǎng mǎi yí gè xīn bēizi.',
        vi: 'Mình muốn mua một ít hoa quả, còn muốn mua một chiếc cốc mới.',
      },
      {
        speaker: '店员',
        zh: '水果在那边。您会说汉语吗？您说得很好！',
        pinyin: 'Shuǐguǒ zài nàbiān. Nín huì shuō Hànyǔ ma? Nín shuō de hěn hǎo!',
        vi: 'Hoa quả ở đằng kia ạ. Bạn biết nói tiếng Trung à? Bạn nói giỏi quá!',
      },
      {
        speaker: '小兰',
        zh: '谢谢！我会说一点儿汉语，我在学校学习汉语。',
        pinyin: 'Xièxie! Wǒ huì shuō yìdiǎnr Hànyǔ, wǒ zài xuéxiào xuéxí Hànyǔ.',
        vi: 'Cảm ơn! Mình biết nói một chút tiếng Trung, mình học tiếng Trung ở trường.',
      },
      {
        speaker: '小兰',
        zh: '请问这些水果和这杯茶一共多少钱？',
        pinyin: 'Qǐngwèn zhèxiē shuǐguǒ hé zhè bēi chá yígòng duōshao qián?',
        vi: 'Xin hỏi chỗ hoa quả này và ly trà này tổng cộng bao nhiêu tiền ạ?',
      },
      {
        speaker: '店员',
        zh: '一共三十五块钱。谢谢您，欢迎下次再来！',
        pinyin: 'Yígòng sānshíwǔ kuài qián. Xièxie nín, huānyíng xiàcì zài lái!',
        vi: 'Tổng cộng 35 tệ ạ. Cảm ơn bạn, hẹn lần sau lại ghé nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-03-1',
        promptVi: 'Đặt trạng ngữ địa điểm đúng vị trí cho câu "Tôi học tiếng Trung ở trường":',
        options: [
          '我学习汉语在学校。',
          '我在学校学习汉语。',
          '在学校学习汉语我。',
          '我学校在学习汉语。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trong tiếng Trung, cụm 在 + địa điểm phải đứng TRƯỚC động từ chính: 我在学校学习汉语.',
        grammarId: 'g-hsk1-09',
      },
      {
        id: 'q-hsk1-03-2',
        promptVi: 'Chọn động từ đúng để nói kỹ năng học được ("Tôi biết viết chữ Hán"):',
        sentenceZh: '我 ______ 写汉字。',
        options: ['在', '是', '会', '有'],
        correctIndex: 2,
        explanationVi:
          '会 biểu thị kỹ năng có được thông qua học tập (会写汉字, 会说汉语).',
        grammarId: 'g-hsk1-07',
      },
      {
        id: 'q-hsk1-03-3',
        promptVi: 'Cụm danh từ nào có cấu trúc Số từ + Lượng từ + Danh từ ĐÚNG?',
        options: ['三书', '三个杯子', '杯子三个', '个三杯子'],
        correctIndex: 1,
        explanationVi:
          'Giữa số từ và danh từ trong tiếng Trung bắt buộc có lượng từ: 三个杯子.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-03-4',
        promptVi: 'Câu "我想喝一杯茶" có nghĩa là gì?',
        options: [
          'Tôi đã uống một tách trà.',
          'Tôi biết pha một tách trà.',
          'Tôi muốn uống một tách trà.',
          'Tôi đang ở quán trà.',
        ],
        correctIndex: 2,
        explanationVi:
          '想 + Động từ biểu thị mong muốn hoặc dự định làm gì ("muốn uống một tách trà").',
        grammarId: 'g-hsk1-08',
      },
    ],
  },
  {
    id: 'course-hsk1-04',
    level: 1,
    lessonNumber: 4,
    titleZh: '周末看电影',
    titlePinyin: 'Zhōumò kàn diànyǐng',
    titleVi: 'Cuối tuần đi xem phim',
    summaryVi:
      'Cảm thán với 太……了, nói hành động đang diễn ra với 在……呢 và nhấn mạnh chi tiết quá khứ bằng 是……的.',
    vocabIds: [
      'hsk30-1-194', // 看
      'hsk30-1-084', // 电影
      'hsk30-1-403', // 现在
      'hsk30-1-461', // 在
      'hsk30-1-506', // 做
      'hsk30-1-081', // 电脑
      'hsk30-1-441', // 衣服
      'hsk30-1-390', // 喜欢
    ],
    grammarIds: ['g-hsk1-10', 'g-hsk1-11', 'g-hsk1-12'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '小兰，你现在在做什么呢？',
        pinyin: 'Xiǎolán, nǐ xiànzài zài zuò shénme ne?',
        vi: 'Tiểu Lan, bây giờ bạn đang làm gì thế?',
      },
      {
        speaker: '小兰',
        zh: '我在用电脑看一部中国电影呢。这部电影太好看了！',
        pinyin: 'Wǒ zài yòng diànnǎo kàn yí bù Zhōngguó diànyǐng ne. Zhè bù diànyǐng tài hǎokàn le!',
        vi: 'Mình đang dùng máy tính xem một bộ phim Trung Quốc. Bộ phim này hay quá trời luôn!',
      },
      {
        speaker: '大卫',
        zh: '真的吗？对了，你今天穿的衣服太漂亮了！',
        pinyin: 'Zhēn de ma? Duìle, nǐ jīntiān chuān de yīfu tài piàoliang le!',
        vi: 'Thật à? À đúng rồi, bộ quần áo hôm nay bạn mặc đẹp quá!',
      },
      {
        speaker: '小兰',
        zh: '谢谢！这件衣服是我在网上买的，我很喜欢。',
        pinyin: 'Xièxie! Zhè jiàn yīfu shì wǒ zài wǎngshàng mǎi de, wǒ hěn xǐhuan.',
        vi: 'Cảm ơn! Bộ quần áo này là mình mua trên mạng đấy, mình rất thích.',
      },
      {
        speaker: '大卫',
        zh: '你是昨天买的吗？明天晚上我们一起去电影院看电影吧！',
        pinyin: 'Nǐ shì zuótiān mǎi de ma? Míngtiān wǎnshang wǒmen yìqǐ qù diànyǐngyuàn kàn diànyǐng ba!',
        vi: 'Bạn mua hôm qua à? Tối mai chúng mình cùng đi rạp xem phim nhé!',
      },
      {
        speaker: '小兰',
        zh: '太好了！那我们明天七点在学校门口见面。',
        pinyin: 'Tài hǎo le! Nà wǒmen míngtiān qī diǎn zài xuéxiào ménkǒu jiànmiàn.',
        vi: 'Tuyệt quá! Vậy 7 giờ tối mai chúng mình gặp nhau ở cổng trường nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-04-1',
        promptVi: 'Hoàn thành câu cảm thán "Bộ phim này hay quá!":',
        sentenceZh: '这部电影 ______ 好看 ______ ！',
        options: ['太……了', '在……呢', '是……的', '很……吗'],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc 太 + Tính từ + 了 biểu thị cảm thán mức độ cao ("quá... rồi!").',
        grammarId: 'g-hsk1-10',
      },
      {
        id: 'q-hsk1-04-2',
        promptVi: 'Câu nào diễn tả hành động ĐANG diễn ra ngay lúc nói?',
        options: [
          '我看电影了。',
          '我在看电影呢。',
          '我是昨天看电影的。',
          '我想看电影。',
        ],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc 在 + Động từ + (Tân ngữ) + 呢 diễn tả hành động đang diễn ra.',
        grammarId: 'g-hsk1-11',
      },
      {
        id: 'q-hsk1-04-3',
        promptVi: 'Để nhấn mạnh ĐỊA ĐIỂM đã mua áo trong quá khứ, chọn câu đúng:',
        options: [
          '这件衣服我在商店买。',
          '这件衣服是我在商店买的。',
          '这件衣服太在商店买了。',
          '这件衣服在商店买呢。',
        ],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc 是……的 dùng để nhấn mạnh thời gian, địa điểm hoặc cách thức của sự việc đã xảy ra.',
        grammarId: 'g-hsk1-12',
      },
      {
        id: 'q-hsk1-04-4',
        promptVi: 'Chọn câu phủ định đúng cho cấu trúc 太……了 ("Không đắt lắm"):',
        options: ['不太贵。', '太不贵了。', '没有太贵了。', '不是太贵了。'],
        correctIndex: 0,
        explanationVi:
          'Dạng phủ định "không ... lắm" dùng 不太 + Tính từ (không thêm 了 ở cuối).',
        grammarId: 'g-hsk1-10',
      },
    ],
  },

  // =========================================================================
  // HSK 2 — 4 Bài khóa (Bao phủ toàn bộ 12 điểm ngữ pháp HSK 2)
  // =========================================================================
  {
    id: 'course-hsk2-01',
    level: 2,
    lessonNumber: 1,
    titleZh: '上班的第一天',
    titlePinyin: 'Shàngbān de dì-yī tiān',
    titleVi: 'Ngày đầu tiên đi làm',
    summaryVi:
      'Trao đổi kế hoạch công việc với 要/吧, phân biệt chuẩn xác phủ định 不 vs 没 và sắc thái sớm/muộn của 就 vs 才.',
    vocabIds: [
      'hsk30-2-185', // 公司
      'hsk30-2-526', // 同事
      'hsk30-2-151', // 方法
      'hsk30-2-451', // 商量
      'hsk30-2-556', // 问题
      'hsk30-2-012', // 帮助
      'hsk30-2-046', // 才
      'hsk30-2-650', // 应该
    ],
    grammarIds: ['g-hsk2-01', 'g-hsk2-02', 'g-hsk2-03'],
    dialogue: [
      {
        speaker: '林经理',
        zh: '欢迎你来我们公司！今天八点半上班，你八点就到了，真早！',
        pinyin: 'Huānyíng nǐ lái wǒmen gōngsī! Jīntiān bā diǎn bàn shàngbān, nǐ bā diǎn jiù dào le, zhēn zǎo!',
        vi: 'Chào mừng bạn đến công ty chúng tôi! Hôm nay 8 rưỡi vào làm, bạn 8 giờ đã đến rồi, sớm thật!',
      },
      {
        speaker: '阿明',
        zh: '谢谢经理！因为今天是第一天，我不想迟到。',
        pinyin: 'Xièxie jīnglǐ! Yīnwèi jīntiān shì dì-yī tiān, wǒ bù xiǎng chídào.',
        vi: 'Cảm ơn giám đốc! Vì hôm nay là ngày đầu tiên nên tôi không muốn đi muộn.',
      },
      {
        speaker: '林经理',
        zh: '昨晚没睡好吗？看起来有点儿累，先喝杯咖啡吧。',
        pinyin: 'Zuówǎn méi shuì hǎo ma? Kàn qǐlái yǒudiǎnr lèi, xiān hē bēi kāfēi ba.',
        vi: 'Tối qua ngủ không ngon à? Trông hơi mệt đấy, uống cốc cà phê trước đi nhé.',
      },
      {
        speaker: '阿明',
        zh: '我昨晚准备资料，十一点半才睡觉。',
        pinyin: 'Wǒ zuówǎn zhǔnbèi zīliào, shíyī diǎn bàn cái shuìjiào.',
        vi: 'Tối qua tôi chuẩn bị tài liệu, 11 rưỡi mới đi ngủ.',
      },
      {
        speaker: '林经理',
        zh: '你真认真！一会儿我要介绍新同事给你认识，有问题随时商量吧。',
        pinyin: 'Nǐ zhēn rènzhēn! Yíhuìr wǒ yào jièshào xīn tóngshì gěi nǐ rènshi, yǒu wèntí suíshí shāngliang ba.',
        vi: 'Bạn chăm chỉ thật! Một lát nữa tôi sẽ giới thiệu đồng nghiệp mới cho bạn quen, có vấn đề gì cứ bàn bạc bất cứ lúc nào nhé.',
      },
      {
        speaker: '阿明',
        zh: '好的，谢谢经理的帮助！我应该先看哪份资料？',
        pinyin: 'Hǎo de, xièxie jīnglǐ de bāngzhù! Wǒ yīnggāi xiān kàn nǎ fèn zīliào?',
        vi: 'Vâng, cảm ơn sự giúp đỡ của giám đốc! Tôi nên xem tập tài liệu nào trước ạ?',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-01-1',
        promptVi: 'Phủ định hành động đã xảy ra trong quá khứ "Hôm qua tôi không đi công ty":',
        sentenceZh: '昨天我 ______ 去公司。',
        options: ['不', '没', '才', '吧'],
        correctIndex: 1,
        explanationVi:
          'Phủ định sự việc chưa/không xảy ra trong quá khứ dùng 没 (không dùng 不).',
        grammarId: 'g-hsk2-02',
      },
      {
        id: 'q-hsk2-01-2',
        promptVi: 'Chọn phó từ nhấn mạnh sự việc diễn ra MUỘN hơn dự kiến:',
        sentenceZh: '八点上课，他八点半 ______ 来。',
        options: ['就', '才', '吧', '要'],
        correctIndex: 1,
        explanationVi:
          '才 nhấn mạnh hành động diễn ra muộn, chậm hoặc mất nhiều thời gian (và không kèm 了 ở cuối).',
        grammarId: 'g-hsk2-03',
      },
      {
        id: 'q-hsk2-01-3',
        promptVi: 'Trợ từ ngữ khí 吧 ở cuối câu "我们商量一下吧" mang sắc thái gì?',
        options: [
          'Hỏi Có/Không dứt khoát',
          'Đề nghị, thương lượng nhẹ nhàng',
          'Nhấn mạnh quá khứ',
          'Cảm thán mức độ cao',
        ],
        correctIndex: 1,
        explanationVi:
          'Trợ từ 吧 đặt cuối câu cầu khiến để đưa ra lời đề nghị lịch sự, thân mật ("nhé, đi").',
        grammarId: 'g-hsk2-01',
      },
      {
        id: 'q-hsk2-01-4',
        promptVi: 'Chọn phó từ nhấn mạnh đến SỚM:',
        sentenceZh: '九点开会，她八点半 ______ 到了。',
        options: ['才', '没', '就', '不'],
        correctIndex: 2,
        explanationVi:
          '就 nhấn mạnh hành động xảy ra sớm, nhanh, dễ dàng (thường đi kèm 了).',
        grammarId: 'g-hsk2-03',
      },
    ],
  },
  {
    id: 'course-hsk2-02',
    level: 2,
    lessonNumber: 2,
    titleZh: '怎么去公司最方便',
    titlePinyin: 'Zěnme qù gōngsī zuì fāngbiàn',
    titleVi: 'Đi đến công ty bằng cách nào tiện nhất',
    summaryVi:
      'Hỏi đường, nói khoảng cách với 离, lập luận nhân quả 因为……所以…… và phân biệt lặp lại 再 vs 又.',
    vocabIds: [
      'hsk30-2-328', // 离
      'hsk30-2-280', // 近
      'hsk30-2-179', // 公共汽车
      'hsk30-2-112', // 地铁
      'hsk30-2-158', // 分钟
      'hsk30-2-642', // 因为
      'hsk30-2-492', // 所以
      'hsk30-2-736', // 租
    ],
    grammarIds: ['g-hsk2-04', 'g-hsk2-05', 'g-hsk2-06'],
    dialogue: [
      {
        speaker: '同事',
        zh: '阿明，你新租的房子离公司远吗？',
        pinyin: 'Āmíng, nǐ xīn zū de fángzi lí gōngsī yuǎn ma?',
        vi: 'A Minh, căn nhà bạn mới thuê cách công ty có xa không?',
      },
      {
        speaker: '阿明',
        zh: '不太远，离地铁站很近，走路只要五分钟。',
        pinyin: 'Bú tài yuǎn, lí dìtiězhàn hěn jìn, zǒulù zhǐ yào wǔ fēnzhōng.',
        vi: 'Không xa lắm, cách ga tàu điện ngầm rất gần, đi bộ chỉ mất 5 phút.',
      },
      {
        speaker: '同事',
        zh: '那太方便了！因为早上公共汽车常常堵车，所以我每天都坐地铁。',
        pinyin: 'Nà tài fāngbiàn le! Yīnwèi zǎoshang gōnggòng qìchē chángcháng dǔchē, suǒyǐ wǒ měitiān dōu zuò dìtiě.',
        vi: 'Vậy tiện quá! Vì buổi sáng xe buýt hay tắc đường nên ngày nào mình cũng đi tàu điện ngầm.',
      },
      {
        speaker: '阿明',
        zh: '昨天坐公共汽车又迟到了，所以我决定以后坐地铁上班。',
        pinyin: 'Zuótiān zuò gōnggòng qìchē yòu chídào le, suǒyǐ wǒ juédìng yǐhòu zuò dìtiě shàngbān.',
        vi: 'Hôm qua đi xe buýt lại bị muộn nữa, nên mình quyết định sau này đi làm bằng tàu điện ngầm.',
      },
      {
        speaker: '同事',
        zh: '地铁站旁边有一家很棒的包子店，明天早上我再带你去尝尝！',
        pinyin: 'Dìtiězhàn pángbiān yǒu yì jiā hěn bàng de bāozidiàn, míngtiān zǎoshang wǒ zài dài nǐ qù chángchang!',
        vi: 'Bên cạnh ga tàu điện ngầm có một tiệm bánh bao ngon lắm, sáng mai mình lại dẫn bạn đi ăn thử nhé!',
      },
      {
        speaker: '阿明',
        zh: '好啊！离地铁站近，吃早饭也方便多了。',
        pinyin: 'Hǎo a! Lí dìtiězhàn jìn, chī zǎofàn yě fāngbiàn duō le.',
        vi: 'Tuyệt quá! Gần ga tàu điện ngầm thì ăn sáng cũng tiện hơn nhiều.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-02-1',
        promptVi: 'Hoàn thành câu chỉ khoảng cách "Nhà tôi cách công ty rất gần":',
        sentenceZh: '我家 ______ 公司很近。',
        options: ['在', '离', '从', '比'],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc A + 离 + B + 远/近 dùng để biểu thị khoảng cách giữa hai địa điểm.',
        grammarId: 'g-hsk2-05',
      },
      {
        id: 'q-hsk2-02-2',
        promptVi: 'Phân biệt 再 và 又: Chọn từ đúng cho sự việc ĐÃ lặp lại trong quá khứ:',
        sentenceZh: '今天早上公共汽车 ______ 堵车了。',
        options: ['再', '又', '才', '离'],
        correctIndex: 1,
        explanationVi:
          '又 dùng cho sự lặp lại ĐÃ xảy ra; 再 dùng cho sự lặp lại SẼ xảy ra trong tương lai.',
        grammarId: 'g-hsk2-06',
      },
      {
        id: 'q-hsk2-02-3',
        promptVi: 'Chọn cặp liên từ nhân quả chuẩn xác:',
        sentenceZh: '______ 下雨了，______ 我没去跑步。',
        options: [
          '虽然……但是……',
          '因为……所以……',
          '不但……而且……',
          '如果……就……',
        ],
        correctIndex: 1,
        explanationVi:
          '因为 (bởi vì) + nguyên nhân, 所以 (cho nên) + kết quả.',
        grammarId: 'g-hsk2-04',
      },
      {
        id: 'q-hsk2-02-4',
        promptVi: 'Chọn từ đúng cho hành động dự định lặp lại trong TƯƠNG LAI:',
        sentenceZh: '这家店很好吃，周末我们 ______ 来吧！',
        options: ['又', '再', '离', '没'],
        correctIndex: 1,
        explanationVi:
          'Hành động lặp lại chưa xảy ra ("cuối tuần lại đến nhé") dùng phó từ 再.',
        grammarId: 'g-hsk2-06',
      },
    ],
  },
  {
    id: 'course-hsk2-03',
    level: 2,
    lessonNumber: 3,
    titleZh: '健康与周末运动',
    titlePinyin: 'Jiànkāng yǔ zhōumò yùndòng',
    titleVi: 'Sức khỏe & Thể thao cuối tuần',
    summaryVi:
      'Dùng bổ ngữ kết quả (完/懂/好), câu khuyên nhủ 别……了 / 正在 và câu so sánh hơn với 比.',
    vocabIds: [
      'hsk30-2-678', // 运动
      'hsk30-2-511', // 体育馆
      'hsk30-2-721', // 周末
      'hsk30-2-535', // 完
      'hsk30-2-128', // 懂
      'hsk30-2-178', // 更
      'hsk30-2-027', // 便宜
      'hsk30-2-316', // 快点儿
    ],
    grammarIds: ['g-hsk2-07', 'g-hsk2-08', 'g-hsk2-09'],
    dialogue: [
      {
        speaker: '小美',
        zh: '阿明，你还在看手机呢？别玩手机了，快点儿换衣服去运动吧！',
        pinyin: 'Āmíng, nǐ hái zài kàn shǒujī ne? Bié wán shǒujī le, kuàidiǎnr huàn yīfu qù yùndòng ba!',
        vi: 'A Minh, bạn vẫn đang xem điện thoại à? Đừng nghịch điện thoại nữa, mau thay đồ đi tập thể thao đi!',
      },
      {
        speaker: '阿明',
        zh: '等我一下，我正在回一封邮件，马上就写完了。',
        pinyin: 'Děng wǒ yíxià, wǒ zhèngzài huí yì fēng yóujiàn, mǎshàng jiù xiě wán le.',
        vi: 'Đợi mình một chút, mình đang trả lời một email, viết xong ngay đây.',
      },
      {
        speaker: '小美',
        zh: '今天天气比昨天凉快多了，去体育馆打球最合适。',
        pinyin: 'Jīntiān tiānqì bǐ zuótiān liángkuai duō le, qù tǐyùguǎn dǎqiú zuì héshì.',
        vi: 'Thời tiết hôm nay mát hơn hôm qua nhiều, đến nhà thi đấu đánh bóng là hợp nhất.',
      },
      {
        speaker: '阿明',
        zh: '那家新体育馆比以前那家更大，而且门票也更便宜。',
        pinyin: 'Nà jiā xīn tǐyùguǎn bǐ yǐqián nà jiā gèng dà, érqiě ménpiào yě gèng piányi.',
        vi: 'Nhà thi đấu mới đó rộng hơn chỗ cũ nhiều, mà vé vào cửa cũng rẻ hơn nữa.',
      },
      {
        speaker: '小美',
        zh: '上次教练讲的动作你听懂了吗？',
        pinyin: 'Shàngcì jiàoliàn jiǎng de dòngzuò nǐ tīng dǒng le ma?',
        vi: 'Động tác lần trước huấn luyện viên giảng bạn đã nghe hiểu chưa?',
      },
      {
        speaker: '阿明',
        zh: '听懂了！走吧，我已经准备好了！',
        pinyin: 'Tīng dǒng le! Zǒu ba, wǒ yǐjīng zhǔnbèi hǎo le!',
        vi: 'Hiểu rồi! Đi thôi, mình đã chuẩn bị xong xuôi rồi!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-03-1',
        promptVi: 'Câu so sánh hơn nào sau đây ĐÚNG ngữ pháp tiếng Trung?',
        options: [
          '今天比昨天很热。',
          '今天比昨天热得多。',
          '今天很热比昨天。',
          '今天比昨天非常热。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trong câu chữ 比 KHÔNG dùng 很/非常 trước tính từ; hãy dùng 更 hoặc thêm 多了 / 得多 sau tính từ.',
        grammarId: 'g-hsk2-09',
      },
      {
        id: 'q-hsk2-03-2',
        promptVi: 'Chọn bổ ngữ kết quả đúng cho câu "Bài tập hôm nay tôi đã làm xong rồi":',
        sentenceZh: '今天的作业我已经做 ______ 了。',
        options: ['完', '懂', '见', '比'],
        correctIndex: 0,
        explanationVi:
          'Động từ + 完 biểu thị hành động đã hoàn thành, kết thúc (做完 = làm xong).',
        grammarId: 'g-hsk2-07',
      },
      {
        id: 'q-hsk2-03-3',
        promptVi: 'Để khuyên ai đó "Đừng thức khuya nữa!", dùng cấu trúc nào?',
        options: ['别熬夜了！', '不熬夜了！', '没熬夜了！', '正在熬夜了！'],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc 别 + Động từ + 了 dùng để ngăn cản hoặc khuyên nhủ ai đó dừng việc đang làm.',
        grammarId: 'g-hsk2-08',
      },
      {
        id: 'q-hsk2-03-4',
        promptVi: 'Bổ ngữ kết quả trong "听懂" (tīng dǒng) mang nghĩa gì?',
        options: [
          'Nghe xong hết',
          'Nghe và hiểu được nội dung',
          'Nghe thấy âm thanh',
          'Nghe sai rồi',
        ],
        correctIndex: 1,
        explanationVi:
          '听 (nghe) + 懂 (hiểu) = nghe hiểu; tương tự 看懂 = đọc/xem hiểu.',
        grammarId: 'g-hsk2-07',
      },
    ],
  },
  {
    id: 'course-hsk2-04',
    level: 2,
    lessonNumber: 4,
    titleZh: '春节旅游计划',
    titlePinyin: 'Chūnjié lǚyóu jìhuà',
    titleVi: 'Kế hoạch du lịch dịp Tết',
    summaryVi:
      'Đánh giá hành động bằng bổ ngữ trạng thái 得, miêu tả trạng thái với 着 và kể trải nghiệm với 过, 虽然……但是…….',
    vocabIds: [
      'hsk30-2-076', // 春节
      'hsk30-2-352', // 旅游
      'hsk30-2-436', // 全家
      'hsk30-2-489', // 虽然
      'hsk30-2-102', // 但是
      'hsk30-2-608', // 雪
      'hsk30-2-330', // 礼物
      'hsk30-2-317', // 快乐
    ],
    grammarIds: ['g-hsk2-10', 'g-hsk2-11', 'g-hsk2-12'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '春节快要到了，你们全家打算去哪儿旅游？',
        pinyin: 'Chūnjié kuàiyào dào le, nǐmen quánjiā dǎsuàn qù nǎr lǚyóu?',
        vi: 'Tết Nguyên Đán sắp đến rồi, cả nhà bạn định đi đâu du lịch thế?',
      },
      {
        speaker: '大卫',
        zh: '我们打算去北方看雪。你去过哈尔滨吗？',
        pinyin: 'Wǒmen dǎsuàn qù běifāng kàn xuě. Nǐ qù guo Hāěrbīn ma?',
        vi: 'Nhà mình định đi miền Bắc ngắm tuyết. Bạn đã từng đến Cáp Nhĩ Tân chưa?',
      },
      {
        speaker: '小兰',
        zh: '我去过一次！虽然冬天很冷，但是那里的雪景美极了。',
        pinyin: 'Wǒ qù guo yí cì! Suīrán dōngtiān hěn lěng, dànshì nàlǐ de xuějǐng měi jí le.',
        vi: 'Mình từng đi một lần rồi! Tuy mùa đông rất lạnh nhưng cảnh tuyết ở đó đẹp tuyệt vời.',
      },
      {
        speaker: '大卫',
        zh: '听起来真棒！你汉语说得越来越流利了，这次旅游肯定没问题。',
        pinyin: 'Tīng qǐlái zhēn bàng! Nǐ Hànyǔ shuō de yuèláiyuè liúlì le, zhè cì lǚyóu kěndìng méi wèntí.',
        vi: 'Nghe thích quá! Bạn nói tiếng Trung ngày càng lưu loát rồi, chuyến du lịch này chắc chắn không có vấn đề gì.',
      },
      {
        speaker: '小兰',
        zh: '记得穿着厚大衣、戴着围巾出去拍照哦！',
        pinyin: 'Jìde chuān zhe hòu dàyī, dài zhe wéijīn chūqù pāizhào o!',
        vi: 'Nhớ mặc áo khoác dày, quàng khăn len rồi mới ra ngoài chụp ảnh đấy nhé!',
      },
      {
        speaker: '大卫',
        zh: '放心吧！回来一定给你带礼物，提前祝你春节快乐！',
        pinyin: 'Fàngxīn ba! Huílái yídìng gěi nǐ dài lǐwù, tíqián zhù nǐ Chūnjié kuàilè!',
        vi: 'Yên tâm đi! Về nhất định sẽ mang quà cho bạn, chúc bạn trước Tết Nguyên Đán vui vẻ!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-04-1',
        promptVi: 'Chọn câu dùng bổ ngữ trạng thái 得 ĐÚNG ("Anh ấy nói tiếng Trung rất nhanh"):',
        options: [
          '他说汉语得很快。',
          '他汉语说得很快。',
          '他得说汉语很快。',
          '他说得汉语很快。',
        ],
        correctIndex: 1,
        explanationVi:
          'Khi động từ có tân ngữ, phải lặp lại động từ (他说汉语说得很快) hoặc đưa tân ngữ lên trước (他汉语说得很快).',
        grammarId: 'g-hsk2-10',
      },
      {
        id: 'q-hsk2-04-2',
        promptVi: 'Trợ từ 着 trong "她穿着一件红大衣" biểu thị ý nghĩa gì?',
        options: [
          'Trải nghiệm từng làm trong quá khứ',
          'Trạng thái đang được duy trì ("đang mặc")',
          'Sự việc sắp xảy ra',
          'Hành động đã kết thúc hoàn toàn',
        ],
        correctIndex: 1,
        explanationVi:
          'Động từ + 着 diễn tả trạng thái đang tồn tại hoặc duy trì (穿着 = đang mặc, 开着 = đang mở).',
        grammarId: 'g-hsk2-11',
      },
      {
        id: 'q-hsk2-04-3',
        promptVi: 'Điền trợ từ đúng để hỏi trải nghiệm "Bạn đã từng ăn vịt quay Bắc Kinh chưa?":',
        sentenceZh: '你吃 ______ 北京烤鸭吗？',
        options: ['着', '得', '过', '的'],
        correctIndex: 2,
        explanationVi:
          'Động từ + 过 biểu thị trải nghiệm đã từng có trong quá khứ.',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-04-4',
        promptVi: 'Chọn cặp liên từ nhượng bộ "Tuy... nhưng..." đúng:',
        sentenceZh: '______ 天气很冷，______ 大家都很开心。',
        options: [
          '因为……所以……',
          '虽然……但是……',
          '一边……一边……',
          '只要……就……',
        ],
        correctIndex: 1,
        explanationVi:
          '虽然……但是…… biểu thị quan hệ tương phản/nhượng bộ ("tuy rằng... nhưng mà...").',
        grammarId: 'g-hsk2-12',
      },
    ],
  },

  // =========================================================================
  // HSK 3 — 4 Bài khóa (Bao phủ toàn bộ 12 điểm ngữ pháp HSK 3)
  // =========================================================================
  {
    id: 'course-hsk3-01',
    level: 3,
    lessonNumber: 1,
    titleZh: '搬进新环境',
    titlePinyin: 'Bān jìn xīn huánjìng',
    titleVi: 'Chuyển đến môi trường sống mới',
    summaryVi:
      'Sử dụng bổ ngữ xu hướng đơn/kép (进来/回去), cấu trúc tăng tiến 越来越…… / 越A越B và hai hành động đồng thời 一边……一边…….',
    vocabIds: [
      'hsk30-3-010', // 搬
      'hsk30-3-324', // 家具
      'hsk30-3-038', // 变化
      'hsk30-3-298', // 环境
      'hsk30-3-381', // 静
      'hsk30-3-590', // 日常
      'hsk30-3-873', // 整理
      'hsk30-3-392', // 决定
    ],
    grammarIds: ['g-hsk3-01', 'g-hsk3-02', 'g-hsk3-03'],
    dialogue: [
      {
        speaker: '阿明',
        zh: '快进来吧！我刚搬进这套新公寓，家具还没整理完呢。',
        pinyin: 'Kuài jìnlái ba! Wǒ gāng bān jìn zhè tào xīn gōngyù, jiājù hái méi zhěnglǐ wán ne.',
        vi: 'Mau vào đi! Mình vừa chuyển vào căn hộ mới này, đồ đạc vẫn chưa dọn xong.',
      },
      {
        speaker: '小美',
        zh: '哇，这里的环境真安静！窗户外面还能看到公园，变化太大了。',
        pinyin: 'Wa, zhèlǐ de huánjìng zhēn ānjìng! Chuānghu wàimiàn hái néng kàndào gōngyuán, biànhuà tài dà le.',
        vi: 'Ồ, môi trường ở đây yên tĩnh thật! Ngoài cửa sổ còn nhìn thấy công viên nữa, thay đổi lớn quá.',
      },
      {
        speaker: '阿明',
        zh: '是啊，我越住越喜欢！日常买菜、坐地铁都越来越方便。',
        pinyin: 'Shì a, wǒ yuè zhù yuè xǐhuan! Rìcháng mǎicài, zuò dìtiě dōu yuèláiyuè fāngbiàn.',
        vi: 'Đúng vậy, mình càng ở càng thích! Đi chợ hằng ngày hay đi tàu điện ngầm đều ngày càng tiện.',
      },
      {
        speaker: '小美',
        zh: '我们一边喝茶，一边帮你整理书架吧！',
        pinyin: 'Wǒmen yìbiān hē chá, yìbiān bāng nǐ zhěnglǐ shūjià ba!',
        vi: 'Chúng mình vừa uống trà vừa giúp bạn sắp xếp giá sách nhé!',
      },
      {
        speaker: '阿明',
        zh: '太感谢了！你把箱子拿进来，我来把书放上去。',
        pinyin: 'Tài gǎnxiè le! Nǐ bǎ xiāngzi ná jìnlái, wǒ lái bǎ shū fàng shàngqù.',
        vi: 'Cảm ơn nhiều nhé! Bạn bê thùng vào đây, để mình xếp sách lên trên.',
      },
      {
        speaker: '小美',
        zh: '你看，整理完以后房间越来越亮堂了，搬家的决定真明智！',
        pinyin: 'Nǐ kàn, zhěnglǐ wán yǐhòu fángjiān yuèláiyuè liàngtang le, bānjiā de juédìng zhēn míngzhì!',
        vi: 'Bạn xem, dọn xong căn phòng ngày càng sáng sủa, quyết định chuyển nhà thật sáng suốt!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-01-1',
        promptVi: 'Người nói đang ở TRONG phòng và gọi bạn vào. Chọn bổ ngữ xu hướng đúng:',
        sentenceZh: '外面很冷，你快 ______ 吧！',
        options: ['进去', '进来', '出去', '回去'],
        correctIndex: 1,
        explanationVi:
          '来 chỉ hướng tiến về phía người nói, 去 chỉ hướng rời xa người nói. Người nói ở trong phòng nên dùng 进来.',
        grammarId: 'g-hsk3-01',
      },
      {
        id: 'q-hsk3-01-2',
        promptVi: 'Hoàn thành câu "Càng học càng thấy thú vị":',
        sentenceZh: '汉语 ______ 学 ______ 有意思。',
        options: ['越来越……越', '越……越', '一边……一边', '先……再'],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc 越 A 越 B diễn tả B thay đổi tăng tiến theo A (越学越有意思).',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-01-3',
        promptVi: 'Câu nào diễn tả hai hành động diễn ra ĐỒNG THỜI?',
        options: [
          '他一边听音乐，一边整理房间。',
          '他先听音乐，再整理房间。',
          '他除了听音乐以外，还整理房间。',
          '他越听音乐，越整理房间。',
        ],
        correctIndex: 0,
        explanationVi:
          '一边 V1，一边 V2 diễn tả hai hành động cùng lúc xảy ra.',
        grammarId: 'g-hsk3-03',
      },
      {
        id: 'q-hsk3-01-4',
        promptVi: 'Câu nào dùng 越来越 ĐÚNG (lưu ý KHÔNG thêm 很)?',
        options: [
          '这里的环境越来越很安静。',
          '这里的环境越来越安静了。',
          '这里的环境安静越来越。',
          '这里的环境越很安静。',
        ],
        correctIndex: 1,
        explanationVi:
          '越来越 đã mang nghĩa mức độ tăng dần nên không đi cùng phó từ 很/非常.',
        grammarId: 'g-hsk3-02',
      },
    ],
  },
  {
    id: 'course-hsk3-02',
    level: 3,
    lessonNumber: 2,
    titleZh: '准备汉语比赛',
    titlePinyin: 'Zhǔnbèi Hànyǔ bǐsài',
    titleVi: 'Chuẩn bị cuộc thi tiếng Trung',
    summaryVi:
      'Luyện bổ ngữ khả năng (V + 得/不 + Bổ ngữ), bổ ngữ thời lượng + trình tự 先……再……然后…… và so sánh ngang bằng 跟……一样.',
    vocabIds: [
      'hsk30-3-035', // 比赛
      'hsk30-3-305', // 积极
      'hsk30-3-803', // 压力
      'hsk30-3-358', // 解决
      'hsk30-3-375', // 经验
      'hsk30-3-033', // 比较
      'hsk30-3-685', // 提前
      'hsk30-3-932', // 状态
    ],
    grammarIds: ['g-hsk3-04', 'g-hsk3-05', 'g-hsk3-06'],
    dialogue: [
      {
        speaker: '老师',
        zh: '小兰，汉语演讲比赛还有两周，你的演讲稿背得下来吗？',
        pinyin: 'Xiǎolán, Hànyǔ yǎnjiǎng bǐsài hái yǒu liǎng zhōu, nǐ de yǎnjiǎnggǎo bèi de xiàlái ma?',
        vi: 'Tiểu Lan, cuộc thi hùng biện tiếng Trung còn hai tuần nữa, bài phát biểu em có học thuộc nổi không?',
      },
      {
        speaker: '小兰',
        zh: '老师，我每天练习一个小时，应该背得下来，只是上台时压力比较大。',
        pinyin: 'Lǎoshī, wǒ měitiān liànxí yí gè xiǎoshí, yīnggāi bèi de xiàlái, zhǐshì shàngtái shí yālì bǐjiào dà.',
        vi: 'Thưa thầy, mỗi ngày em luyện một tiếng nên chắc thuộc được, chỉ là khi lên sân khấu áp lực khá lớn.',
      },
      {
        speaker: '老师',
        zh: '别紧张！你可以先在宿舍录视频，再听录音改发音，然后提前去礼堂适应一下。',
        pinyin: 'Bié jǐnzhāng! Nǐ kěyǐ xiān zài sùshè lù shìpín, zài tīng lùyīn gǎi fāyīn, ránhòu tíqián qù lǐtáng shìyìng yíxià.',
        vi: 'Đừng căng thẳng! Em có thể quay video ở ký túc xá trước, rồi nghe lại bản ghi âm sửa phát âm, sau đó đến hội trường làm quen sớm một chút.',
      },
      {
        speaker: '小兰',
        zh: '这个方法真好！我的状态现在跟上周完全不一样了。',
        pinyin: 'Zhège fāngfǎ zhēn hǎo! Wǒ de zhuàngtài xiànzài gēn shàngzhōu wánquán bù yíyàng le.',
        vi: 'Cách này hay quá! Phong độ hiện tại của em khác hẳn tuần trước rồi.',
      },
      {
        speaker: '老师',
        zh: '你的进步跟大卫一样快。只要保持积极的心态，所有问题都能解决。',
        pinyin: 'Nǐ de jìnbù gēn Dàwèi yíyàng kuài. Zhǐyào bǎochí jījí de xīntài, suǒyǒu wèntí dōu néng jiějué.',
        vi: 'Sự tiến bộ của em nhanh ngang ngửa David đấy. Chỉ cần giữ tâm thế tích cực thì mọi vấn đề đều giải quyết được.',
      },
      {
        speaker: '小兰',
        zh: '谢谢老师的经验和鼓励，我一定好好准备！',
        pinyin: 'Xièxie lǎoshī de jīngyàn hé gǔlì, wǒ yídìng hǎohǎo zhǔnbèi!',
        vi: 'Em cảm ơn kinh nghiệm và sự động viên của thầy, em nhất định sẽ chuẩn bị thật tốt!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-02-1',
        promptVi: 'Dạng phủ định của bổ ngữ khả năng "看得见" (nhìn thấy được) là gì?',
        options: ['没看见', '看不见', '不看得见', '看得不见'],
        correctIndex: 1,
        explanationVi:
          'Bổ ngữ khả năng đổi 得 thành 不 để tạo phủ định: 看得见 ↔ 看不见 (không nhìn thấy nổi).',
        grammarId: 'g-hsk3-04',
      },
      {
        id: 'q-hsk3-02-2',
        promptVi: 'Hoàn thành câu so sánh ngang bằng "Phát âm của cậu ấy chuẩn như người bản xứ":',
        sentenceZh: '他的发音 ______ 中国人 ______ 标准。',
        options: ['比……一样', '跟……一样', '把……一样', '除了……一样'],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc A + 跟/和 + B + 一样 + (Tính từ) dùng để so sánh ngang bằng.',
        grammarId: 'g-hsk3-06',
      },
      {
        id: 'q-hsk3-02-3',
        promptVi: 'Chọn chuỗi liên từ đúng để miêu tả trình tự 3 bước hành động:',
        sentenceZh: '我每天 ______ 复习生词，______ 听课文，______ 做练习。',
        options: [
          '先……再……然后……',
          '一边……一边……而且……',
          '因为……所以……但是……',
          '越……越……就……',
        ],
        correctIndex: 0,
        explanationVi:
          '先……再……然后…… diễn tả trình tự thực hiện lần lượt các bước.',
        grammarId: 'g-hsk3-05',
      },
      {
        id: 'q-hsk3-02-4',
        promptVi: 'Đặt bổ ngữ thời lượng đúng vị trí cho câu "Tôi đã học tiếng Trung được hai năm":',
        options: [
          '我学了两年汉语。',
          '我学汉语了两年。',
          '我两年学汉语了。',
          '我学了汉语两年了了。',
        ],
        correctIndex: 0,
        explanationVi:
          'Khi có tân ngữ, bổ ngữ thời lượng đứng giữa động từ và tân ngữ: 学了两年汉语.',
        grammarId: 'g-hsk3-05',
      },
    ],
  },
  {
    id: 'course-hsk3-03',
    level: 3,
    lessonNumber: 3,
    titleZh: '出差前的细心准备',
    titlePinyin: 'Chūchāi qián de xìxīn zhǔnbèi',
    titleVi: 'Chuẩn bị chu đáo trước chuyến công tác',
    summaryVi:
      'Làm chủ câu chữ 把 cơ bản & với bổ ngữ vị trí (在/到/给/成), cùng cấu trúc loại trừ/bổ sung 除了……以外.',
    vocabIds: [
      'hsk30-3-006', // 把
      'hsk30-3-609', // 身份证
      'hsk30-3-457', // 旅馆
      'hsk30-3-210', // 赶到
      'hsk30-3-343', // 交费
      'hsk30-3-099', // 除了
      'hsk30-3-020', // 保险
      'hsk30-3-495', // 内容
    ],
    grammarIds: ['g-hsk3-07', 'g-hsk3-08', 'g-hsk3-09'],
    dialogue: [
      {
        speaker: '秘书',
        zh: '王经理，我已经把明天出差的旅馆订好了，行程内容也发到您邮箱里了。',
        pinyin: 'Wáng jīnglǐ, wǒ yǐjīng bǎ míngtiān chūchāi de lǚguǎn dìng hǎo le, xíngchéng nèiróng yě fā dào nín yóuxiāng lǐ le.',
        vi: 'Giám đốc Vương, em đã đặt xong khách sạn cho chuyến công tác ngày mai, nội dung lịch trình cũng đã gửi vào email của anh rồi.',
      },
      {
        speaker: '王经理',
        zh: '太周到了！除了机票和旅馆以外，旅游保险也买好了吗？',
        pinyin: 'Tài zhōudào le! Chúle jīpiào hé lǚguǎn yǐwài, lǚyóu bǎoxiǎn yě mǎi hǎo le ma?',
        vi: 'Chu đáo quá! Ngoài vé máy bay và khách sạn ra, bảo hiểm du lịch cũng mua xong chưa?',
      },
      {
        speaker: '秘书',
        zh: '已经交费办好了。请您一定把身份证和合同放到公文包里。',
        pinyin: 'Yǐjīng jiāofèi bàn hǎo le. Qǐng nín yídìng bǎ shēnfènzhèng hé hétong fàng dào gōngwénbāo lǐ.',
        vi: 'Đã đóng phí làm xong rồi ạ. Anh nhớ nhất định phải bỏ căn cước và hợp đồng vào cặp tài liệu nhé.',
      },
      {
        speaker: '王经理',
        zh: '放心，我刚把文件翻译成中文，并把复印件交给了财务部。',
        pinyin: 'Fàngxīn, wǒ gāng bǎ wénjiàn fānyì chéng Zhōngwén, bìng bǎ fùyìnjiàn jiāo gěi le cáiwùbù.',
        vi: 'Yên tâm, tôi vừa dịch tài liệu sang tiếng Trung và đưa bản sao cho phòng tài chính rồi.',
      },
      {
        speaker: '秘书',
        zh: '明天早上七点司机来接您，这样就能提前赶到机场。',
        pinyin: 'Míngtiān zǎoshang qī diǎn sījī lái jiē nín, zhèyàng jiù néng tíqián gǎndào jīchǎng.',
        vi: '7 giờ sáng mai tài xế sẽ đến đón anh, như vậy có thể đến sân bay sớm.',
      },
      {
        speaker: '王经理',
        zh: '辛苦了！除了我以外，小李也会一起去，请你通知他一声。',
        pinyin: 'Xīnkǔ le! Chúle wǒ yǐwài, Xiǎo Lǐ yě huì yìqǐ qù, qǐng nǐ tōngzhī tā yì shēng.',
        vi: 'Vất vả cho em rồi! Ngoài tôi ra, Tiểu Lý cũng sẽ đi cùng, em nhắn cậu ấy một tiếng nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-03-1',
        promptVi: 'Chọn câu chữ 把 ĐÚNG ngữ pháp ("Hãy đặt hộ chiếu lên bàn"):',
        options: [
          '请把护照放。',
          '请把护照放在桌子上。',
          '请放把护照在桌子上。',
          '请把护照在桌子上放。',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu chữ 把 bắt buộc có thành phần bổ sung sau động từ (như 在/到/给/成 + đích đến).',
        grammarId: 'g-hsk3-08',
      },
      {
        id: 'q-hsk3-03-2',
        promptVi: 'Đặt phó từ phủ định 没 đúng vị trí trong câu chữ 把:',
        options: [
          '我把作业没做完。',
          '我没把作业做完。',
          '我把没作业做完。',
          '没我把作业做完。',
        ],
        correctIndex: 1,
        explanationVi:
          'Phó từ phủ định (没/别) và động từ năng nguyện (要/应该) phải đứng TRƯỚC 把.',
        grammarId: 'g-hsk3-07',
      },
      {
        id: 'q-hsk3-03-3',
        promptVi: 'Câu "除了小李以外，大家都同意" mang nghĩa loại trừ hay bổ sung?',
        options: [
          'Loại trừ (Trừ Tiểu Lý ra, mọi người đều đồng ý)',
          'Bổ sung (Ngoài Tiểu Lý ra, mọi người cũng đồng ý)',
          'So sánh hơn',
          'Điều kiện bắt buộc',
        ],
        correctIndex: 0,
        explanationVi:
          '除了……以外，……都…… mang nghĩa loại trừ; còn đi với 还/也 mang nghĩa bổ sung.',
        grammarId: 'g-hsk3-09',
      },
      {
        id: 'q-hsk3-03-4',
        promptVi: 'Điền bổ ngữ thích hợp để nói "dịch bài viết sang tiếng Việt":',
        sentenceZh: '她把这篇文章翻译 ______ 越南语了。',
        options: ['在', '给', '成', '被'],
        correctIndex: 2,
        explanationVi:
          '把 A + Động từ + 成 + B diễn tả việc biến đổi A thành B (翻译成 = dịch thành).',
        grammarId: 'g-hsk3-08',
      },
    ],
  },
  {
    id: 'course-hsk3-04',
    level: 3,
    lessonNumber: 4,
    titleZh: '现代生活与环保意识',
    titlePinyin: 'Xiàndài shēnghuó yǔ huánbǎo yìshí',
    titleVi: 'Đời sống hiện đại & Ý thức bảo vệ môi trường',
    summaryVi:
      'Vận dụng câu điều kiện 如果……就…… / 只要……就……, bổ ngữ mức độ cao 得 + mệnh đề và câu bị động chữ 被.',
    vocabIds: [
      'hsk30-3-761', // 现代
      'hsk30-3-172', // 发展
      'hsk30-3-438', // 利用
      'hsk30-3-419', // 浪费
      'hsk30-3-286', // 后果
      'hsk30-3-028', // 被
      'hsk30-3-913', // 重大
      'hsk30-3-704', // 同意
    ],
    grammarIds: ['g-hsk3-10', 'g-hsk3-11', 'g-hsk3-12'],
    dialogue: [
      {
        speaker: '小张',
        zh: '你看新闻了吗？很多一次性塑料被扔进海里，后果太严重了！',
        pinyin: 'Nǐ kàn xīnwén le ma? Hěnduō yícìxìng sùliào bèi rēng jìn hǎilǐ, hòuguǒ tài yánzhòng le!',
        vi: 'Bạn xem tin tức chưa? Rất nhiều đồ nhựa dùng một lần bị vứt xuống biển, hậu quả nghiêm trọng quá!',
      },
      {
        speaker: '小兰',
        zh: '我看了，心里难过得说不出话来。现代社会发展这么快，环保成了重大问题。',
        pinyin: 'Wǒ kàn le, xīnlǐ nánguò de shuō bu chū huà lái. Xiàndài shèhuì fāzhǎn zhème kuài, huánbǎo chéng le zhòngdà wèntí.',
        vi: 'Mình xem rồi, trong lòng buồn đến mức không nói nên lời. Xã hội hiện đại phát triển nhanh thế này, bảo vệ môi trường trở thành vấn đề trọng đại.',
      },
      {
        speaker: '小张',
        zh: '如果大家继续浪费资源，自然环境就会被破坏得越来越严重。',
        pinyin: 'Rúguǒ dàjiā jìxù làngfèi zīyuán, zìrán huánjìng jiù huì bèi pòhuài de yuèláiyuè yánzhòng.',
        vi: 'Nếu mọi người tiếp tục lãng phí tài nguyên thì môi trường tự nhiên sẽ bị phá hủy ngày càng nghiêm trọng.',
      },
      {
        speaker: '小兰',
        zh: '我完全同意！其实只要每个人从日常小事做起，就能减少很多浪费。',
        pinyin: 'Wǒ wánquán tóngyì! Qíshí zhǐyào měi gè rén cóng rìcháng xiǎoshì zuòqǐ, jiù néng jiǎnshǎo hěnduō làngfèi.',
        vi: 'Mình hoàn toàn đồng ý! Thực ra chỉ cần mỗi người bắt đầu từ việc nhỏ hằng ngày là đã có thể giảm rất nhiều lãng phí.',
      },
      {
        speaker: '小张',
        zh: '对，比如旧纸和塑料瓶都可以被重新利用起来。',
        pinyin: 'Duì, bǐrú jiù zhǐ hé sùliàopíng dōu kěyǐ bèi chóngxīn lìyòng qǐlái.',
        vi: 'Đúng, ví dụ giấy cũ và chai nhựa đều có thể được tái sử dụng.',
      },
      {
        speaker: '小兰',
        zh: '那我们周末去参加社区环保活动吧，一定会忙得很有意义！',
        pinyin: 'Nà wǒmen zhōumò qù cānjiā shèqū huánbǎo huódòng ba, yídìng huì máng de hěn yǒu yìyì!',
        vi: 'Vậy cuối tuần chúng mình tham gia hoạt động bảo vệ môi trường của khu phố nhé, chắc chắn sẽ bận rộn một cách thật ý nghĩa!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-04-1',
        promptVi: 'Hoàn thành câu bị động "Chiếc điện thoại của tôi bị lấy nhầm rồi":',
        sentenceZh: '我的手机 ______ 别人拿错了。',
        options: ['把', '被', '跟', '离'],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc bị động: Đối tượng chịu tác động + 被 + (Tác nhân) + Động từ + Thành phần khác.',
        grammarId: 'g-hsk3-12',
      },
      {
        id: 'q-hsk3-04-2',
        promptVi: 'Phân biệt 如果……就…… và 只要……就……: Câu nào nhấn mạnh ĐIỀU KIỆN ĐỦ ("chỉ cần... là...")?',
        options: [
          '只要坚持练习，就一定能进步。',
          '虽然坚持练习，但是能进步。',
          '因为坚持练习，所以被进步。',
          '除了坚持练习，都进步。',
        ],
        correctIndex: 0,
        explanationVi:
          '只要……就…… nhấn mạnh điều kiện tối thiểu/đủ để đạt kết quả ("chỉ cần... là...").',
        grammarId: 'g-hsk3-10',
      },
      {
        id: 'q-hsk3-04-3',
        promptVi: 'Chọn trợ từ thích hợp cho bổ ngữ mức độ cao "Mệt đến mức không muốn bước nữa":',
        sentenceZh: '今天累 ______ 一步也不想走了。',
        options: ['的', '地', '得', '了'],
        correctIndex: 2,
        explanationVi:
          'Tính từ / Động từ + 得 + Mệnh đề diễn tả mức độ cao dẫn đến kết quả phía sau.',
        grammarId: 'g-hsk3-11',
      },
      {
        id: 'q-hsk3-04-4',
        promptVi: 'Trong câu chữ 被, thành phần nào có thể lược bỏ nếu không rõ ai gây ra hành động?',
        options: [
          'Động từ chính',
          'Tác nhân gây ra hành động đứng sau 被',
          'Chữ 被',
          'Thành phần kết quả sau động từ',
        ],
        correctIndex: 1,
        explanationVi:
          'Có thể nói 我的伞被拿走了 (lược bỏ tác nhân sau 被) khi không biết hoặc không cần nêu ai làm.',
        grammarId: 'g-hsk3-12',
      },
    ],
  },

  // =========================================================================
  // HSK 4 — 4 Bài khóa (Bao phủ toàn bộ 12 điểm ngữ pháp HSK 4)
  // =========================================================================
  {
    id: 'course-hsk4-01',
    level: 4,
    lessonNumber: 1,
    titleZh: '职场成长与团队合作',
    titlePinyin: 'Zhíchǎng chéngzhǎng yǔ tuánduì hézuò',
    titleVi: 'Trưởng thành nơi công sở & Hợp tác nhóm',
    summaryVi:
      'Lập luận nâng cao với câu tăng tiến 不仅……而且……, giả thiết nhượng bộ 即使……也…… và nhượng bộ thực tế 尽管……还是…….',
    vocabIds: [
      'hsk30-4-552', // 企业
      'hsk30-4-785', // 效率
      'hsk30-4-691', // 挑战
      'hsk30-4-614', // 失败
      'hsk30-4-188', // 独立
      'hsk30-4-864', // 勇敢
      'hsk30-4-044', // 表扬
      'hsk30-4-820', // 严格
    ],
    grammarIds: ['g-hsk4-01', 'g-hsk4-02', 'g-hsk4-03'],
    dialogue: [
      {
        speaker: '陈总监',
        zh: '小周，这个季度你不仅提高了团队的工作效率，而且还独立完成了新项目，值得表扬！',
        pinyin: 'Xiǎo Zhōu, zhège jìdù nǐ bùjǐn tígāo le tuánduì de gōngzuò xiàolǜ, érqiě hái dúlì wánchéng le xīn xiàngmù, zhídé biǎoyáng!',
        vi: 'Tiểu Châu, quý này cậu không những nâng cao hiệu suất làm việc của nhóm mà còn hoàn thành độc lập dự án mới, rất đáng biểu dương!',
      },
      {
        speaker: '小周',
        zh: '谢谢总监！尽管这次任务的要求非常严格，但我还是从中学到了很多。',
        pinyin: 'Xièxie zǒngjiān! Jǐnguǎn zhè cì rènwu de yāoqiú fēicháng yángé, dàn wǒ háishì cóngzhōng xuédào le hěnduō.',
        vi: 'Cảm ơn giám đốc! Mặc dù yêu cầu của nhiệm vụ lần này rất nghiêm khắc, nhưng em vẫn học hỏi được rất nhiều từ đó.',
      },
      {
        speaker: '陈总监',
        zh: '年轻人在企业里工作，面对挑战一定要勇敢。即使偶尔遇到失败，也不要轻易放弃。',
        pinyin: 'Niánqīngrén zài qǐyè lǐ gōngzuò, miànduì tiǎozhàn yídìng yào yǒnggǎn. Jíshǐ ǒuěr yùdào shībài, yě búyào qīngyì fàngqì.',
        vi: 'Người trẻ làm việc trong doanh nghiệp, đối mặt thử thách nhất định phải dũng cảm. Cho dù thỉnh thoảng gặp thất bại cũng đừng dễ dàng bỏ cuộc.',
      },
      {
        speaker: '小周',
        zh: '您说得对。其实不仅是我个人的努力，而且整个团队都很支持我。',
        pinyin: 'Nín shuō de duì. Qíshí bùjǐn shì wǒ gèrén de nǔlì, érqiě zhěnggè tuánduì dōu hěn zhīchí wǒ.',
        vi: 'Anh nói rất đúng. Thực ra không chỉ có nỗ lực của riêng em, mà cả đội ngũ đều rất ủng hộ em.',
      },
      {
        speaker: '陈总监',
        zh: '尽管市场竞争越来越激烈，只要大家保持这种态度，我们一定能做得更好。',
        pinyin: 'Jǐnguǎn shìchǎng jìngzhēng yuèláiyuè jīliè, zhǐyào dàjiā bǎochí zhè zhǒng tàidù, wǒmen yídìng néng zuò de gèng hǎo.',
        vi: 'Dù cạnh tranh thị trường ngày càng khốc liệt, chỉ cần mọi người giữ thái độ này thì chúng ta nhất định sẽ làm tốt hơn nữa.',
      },
      {
        speaker: '小周',
        zh: '明白！即使后面的挑战更大，我也会全力以赴的。',
        pinyin: 'Míngbai! Jíshǐ hòumiàn de tiǎozhàn gèng dà, wǒ yě huì quánlì yǐ fù de.',
        vi: 'Em rõ rồi! Cho dù thử thách phía sau có lớn hơn nữa, em cũng sẽ dốc toàn lực.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-01-1',
        promptVi: 'Phân biệt 即使……也…… và 尽管……还是……: Chọn cặp đúng cho tình huống GIẢ THIẾT chưa xảy ra:',
        sentenceZh: '______ 明天暴风雨，比赛 ______ 照常进行。',
        options: [
          '即使……也……',
          '既然……就……',
          '不仅……而且……',
          '因为……所以……',
        ],
        correctIndex: 0,
        explanationVi:
          '即使……也…… dùng cho giả thiết nhượng bộ (chưa chắc xảy ra); 尽管……还是…… dùng cho thực tế đã rõ.',
        grammarId: 'g-hsk4-02',
      },
      {
        id: 'q-hsk4-01-2',
        promptVi: 'Khi hai vế câu tăng tiến CÓ CÙNG CHỦ NGỮ, vị trí đúng của 不仅 là:',
        options: [
          '不仅他会说汉语，而且会写汉字。',
          '他不仅会说汉语，而且还会写汉字。',
          '他会说汉语不仅，而且会写汉字。',
          '他不仅会说汉语，但是会写汉字。',
        ],
        correctIndex: 1,
        explanationVi:
          'Cùng chủ ngữ: Chủ ngữ + 不仅……，而且……。 Khác chủ ngữ mới đặt 不仅 ở đầu câu trước chủ ngữ 1.',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-01-3',
        promptVi: 'Điền liên từ nhượng bộ thực tế thích hợp:',
        sentenceZh: '______ 这份工作很累，他 ______ 坚持下来了。',
        options: [
          '尽管……还是……',
          '既然……就……',
          '不仅……而且……',
          '无论……都……',
        ],
        correctIndex: 0,
        explanationVi:
          '尽管 thừa nhận một sự thật khách quan, vế sau dùng 还是/但是 nêu kết quả ngược lại.',
        grammarId: 'g-hsk4-03',
      },
      {
        id: 'q-hsk4-01-4',
        promptVi: 'Phó từ nào BẮT BUỘC đi cặp với 即使 ở vế sau?',
        options: ['就', '都', '也', '所以'],
        correctIndex: 2,
        explanationVi:
          'Cấu trúc cố định của giả thiết nhượng bộ là 即使……，也…… ("cho dù... cũng...").',
        grammarId: 'g-hsk4-02',
      },
    ],
  },
  {
    id: 'course-hsk4-02',
    level: 4,
    lessonNumber: 2,
    titleZh: '时间管理与自律习惯',
    titlePinyin: 'Shíjiān guǎnlǐ yǔ zìlǜ xíguàn',
    titleVi: 'Quản lý thời gian & Thói quen kỷ luật',
    summaryVi:
      'Diễn đạt sự bất đắc dĩ với 不得不 / 来不及, suy luận từ tiền đề 既然……就…… và nhấn mạnh cực độ 连……都/也…….',
    vocabIds: [
      'hsk30-4-437', // 来不及
      'hsk30-4-438', // 来得及
      'hsk30-4-353', // 既然
      'hsk30-4-286', // 规律
      'hsk30-4-229', // 分散
      'hsk30-4-039', // 避免
      'hsk30-4-913', // 着急
      'hsk30-4-096', // 充分
    ],
    grammarIds: ['g-hsk4-04', 'g-hsk4-05', 'g-hsk4-06'],
    dialogue: [
      {
        speaker: '阿明',
        zh: '惨了！快九点了，我连早饭都还没来得及吃，不得不打车去公司了！',
        pinyin: 'Cǎn le! Kuài jiǔ diǎn le, wǒ lián zǎofàn dōu hái méi láidejí chī, bùdébù dǎchē qù gōngsī le!',
        vi: 'Toang rồi! Sắp 9 giờ rồi, mình ngay cả bữa sáng cũng chưa kịp ăn, đành phải bắt taxi đi làm mất thôi!',
      },
      {
        speaker: '小美',
        zh: '你别太着急，先看看路上堵不堵。既然已经晚了，就提前发消息跟同事说一声吧。',
        pinyin: 'Nǐ bié tài zháojí, xiān kànkan lùshang dǔ bu dǔ. Jìrán yǐjīng wǎn le, jiù tíqián fā xiāoxi gēn tóngshì shuō yì shēng ba.',
        vi: 'Bạn đừng quá sốt ruột, xem đường có tắc không đã. Đã lỡ muộn rồi thì nhắn trước cho đồng nghiệp một tiếng đi.',
      },
      {
        speaker: '阿明',
        zh: '说得对。最近我作息太不规律了，连周末都睡不好，白天注意力很容易分散。',
        pinyin: 'Shuō de duì. Zuìjìn wǒ zuòxī tài bù guīlǜ le, lián zhōumò dōu shuì bù hǎo, báitiān zhùyìlì hěn róngyì fēnsàn.',
        vi: 'Nói đúng đấy. Gần đây sinh hoạt của mình quá thiếu quy luật, ngay cả cuối tuần cũng ngủ không ngon, ban ngày rất dễ mất tập trung.',
      },
      {
        speaker: '小美',
        zh: '既然你知道问题出在哪儿，就应该彻底调整一下，避免每天都手忙脚乱。',
        pinyin: 'Jìrán nǐ zhīdào wèntí chū zài nǎr, jiù yīnggāi chèdǐ tiáozhěng yíxià, bìmiǎn měitiān dōu shǒumángjiǎoluàn.',
        vi: 'Đã biết vấn đề nằm ở đâu thì bạn nên điều chỉnh triệt để một lần, tránh ngày nào cũng cuống cuồng.',
      },
      {
        speaker: '阿明',
        zh: '你说得太有道理了，从今晚开始，我十一点前必须关手机，保证充分休息。',
        pinyin: 'Nǐ shuō de tài yǒu dàolǐ le, cóng jīnwǎn kāishǐ, wǒ shíyī diǎn qián bìxū guān shǒujī, bǎozhèng chōngfèn xiūxi.',
        vi: 'Bạn nói quá có lý, bắt đầu từ tối nay trước 11 giờ mình bắt buộc tắt điện thoại, đảm bảo nghỉ ngơi đầy đủ.',
      },
      {
        speaker: '小美',
        zh: '现在出发还来得及赶上九点半的会，路上小心！',
        pinyin: 'Xiànzài chūfā hái láidejí gǎnshàng jiǔ diǎn bàn de huì, lùshang xiǎoxīn!',
        vi: 'Bây giờ xuất phát vẫn còn kịp cuộc họp lúc 9 rưỡi đấy, đi đường cẩn thận nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-02-1',
        promptVi: 'Cụm từ 不得不 (bùdébù) biểu thị sắc thái gì?',
        options: [
          'Không được phép làm',
          'Bắt buộc, đành phải làm vì hoàn cảnh khách quan',
          'Làm không kịp thời gian',
          'Không cần thiết phải làm',
        ],
        correctIndex: 1,
        explanationVi:
          'Phủ định hai lần 不得不 = "không thể không / đành phải", nhấn mạnh sự bất đắc dĩ.',
        grammarId: 'g-hsk4-04',
      },
      {
        id: 'q-hsk4-02-2',
        promptVi: 'Hoàn thành câu suy luận "Đã hứa với cậu ấy rồi thì nhất định phải làm được":',
        sentenceZh: '______ 答应了他，______ 一定要做到。',
        options: [
          '既然……就……',
          '即使……也……',
          '尽管……但是……',
          '连……都……',
        ],
        correctIndex: 0,
        explanationVi:
          '既然 + tiền đề đã biết/đã xảy ra, 就 + kết luận hoặc đề xuất hợp lý.',
        grammarId: 'g-hsk4-05',
      },
      {
        id: 'q-hsk4-02-3',
        promptVi: 'Chọn câu nhấn mạnh cực độ ĐÚNG ("Ngay cả trẻ con cũng biết đạo lý này"):',
        options: [
          '连小孩子也知道这个道理。',
          '小孩子连知道也这个道理。',
          '连小孩子就知道这个道理。',
          '小孩子都连知道这个道理。',
        ],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc 连 + đối tượng cực đoan + 都/也 + Vị ngữ ("ngay cả... cũng...").',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-02-4',
        promptVi: 'Chọn từ trái nghĩa với 来不及 (không kịp):',
        options: ['不得不', '来得及', '一般来', '来不了'],
        correctIndex: 1,
        explanationVi:
          '来得及 (còn kịp) là dạng khẳng định tương ứng với 来不及 (không kịp).',
        grammarId: 'g-hsk4-04',
      },
    ],
  },
  {
    id: 'course-hsk4-03',
    level: 4,
    lessonNumber: 3,
    titleZh: '科技改变生活方式',
    titlePinyin: 'Kējì gǎibiàn shēnghuó fāngshì',
    titleVi: 'Công nghệ thay đổi lối sống',
    summaryVi:
      'Bàn luận chủ đề xã hội với 无论/不管……都……, phân biệt 关于 vs 对于, xu hướng 随着 và cấu trúc 以……为…….',
    vocabIds: [
      'hsk30-4-741', // 无论
      'hsk30-4-049', // 不管
      'hsk30-4-279', // 关于
      'hsk30-4-198', // 对于
      'hsk30-4-685', // 替代
      'hsk30-4-476', // 率先
      'hsk30-4-837', // 一般来说
      'hsk30-4-457', // 利益
    ],
    grammarIds: ['g-hsk4-07', 'g-hsk4-08', 'g-hsk4-09'],
    dialogue: [
      {
        speaker: '主持人',
        zh: '今天我们讨论一个关于人工智能的话题：随着科技的发展，哪些工作会被替代？',
        pinyin: 'Jīntiān wǒmen tǎolùn yí gè guānyú réngōng zhìnéng de huàtí: suízhe kējì de fāzhǎn, nǎxiē gōngzuò huì bèi tìdài?',
        vi: 'Hôm nay chúng ta thảo luận một chủ đề về trí tuệ nhân tạo: cùng với sự phát triển của công nghệ, những công việc nào sẽ bị thay thế?',
      },
      {
        speaker: '林教授',
        zh: '对于这个问题，一般来说，重复性高的工作最容易被替代，但创造性工作很难被取代。',
        pinyin: 'Duìyú zhège wèntí, yìbān láishuō, chóngfùxìng gāo de gōngzuò zuì róngyì bèi tìdài, dàn chuàngzàoxìng gōngzuò hěn nán bèi qǔdài.',
        vi: 'Đối với vấn đề này, nói chung các công việc lặp đi lặp lại cao dễ bị thay thế nhất, nhưng công việc sáng tạo rất khó bị thay thế.',
      },
      {
        speaker: '主持人',
        zh: '很多企业率先引入了新工具，居然在半年内把效率提高了一倍！',
        pinyin: 'Hěnduō qǐyè shuàixiān yǐnrù le xīn gōngjù, jūrán zài bànnián nèi bǎ xiàolǜ tígāo le yí bèi!',
        vi: 'Nhiều doanh nghiệp tiên phong đưa công cụ mới vào sử dụng, thế mà chỉ trong nửa năm đã nâng hiệu suất lên gấp đôi!',
      },
      {
        speaker: '林教授',
        zh: '没错。无论哪个行业，不管年纪多大，我们都应该保持终身学习的习惯。',
        pinyin: 'Méicuò. Wúlùn nǎge hángyè, bùguǎn niánjì duō dà, wǒmen dōu yīnggāi bǎochí zhōngshēn xuéxí de xíguàn.',
        vi: 'Không sai. Bất kể ngành nghề nào, cho dù tuổi tác bao nhiêu, chúng ta đều nên duy trì thói quen học tập suốt đời.',
      },
      {
        speaker: '主持人',
        zh: '您认为科技公司应该以什么为核心原则呢？',
        pinyin: 'Nín rènwéi kējì gōngsī yīnggāi yǐ shénme wéi héxīn yuánzé ne?',
        vi: 'Giáo sư cho rằng các công ty công nghệ nên lấy điều gì làm nguyên tắc cốt lõi?',
      },
      {
        speaker: '林教授',
        zh: '我认为必须以人的利益和安全为出发点，这样科技才能真正造福社会。',
        pinyin: 'Wǒ rènwéi bìxū yǐ rén de lìyì hé ānquán wéi chūfādiǎn, zhèyàng kējì cái néng zhēnzhèng zàofú shèhuì.',
        vi: 'Tôi cho rằng bắt buộc phải lấy lợi ích và sự an toàn của con người làm điểm xuất phát, như vậy công nghệ mới thực sự mang lại phúc lợi cho xã hội.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-03-1',
        promptVi: 'Hoàn thành câu điều kiện không hạn chế "Bất kể khó khăn lớn đến đâu, chúng ta đều không sợ":',
        sentenceZh: '______ 困难有多大，我们 ______ 不怕。',
        options: [
          '无论……都……',
          '既然……就……',
          '关于……都……',
          '随着……也……',
        ],
        correctIndex: 0,
        explanationVi:
          '无论 / 不管 + (đại từ nghi vấn / lựa chọn) + 都/也 biểu thị kết quả không đổi trong mọi điều kiện.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-03-2',
        promptVi: 'Giới từ nào có thể làm định ngữ đứng trực tiếp trước 的 + Danh từ ("một cuốn sách về lịch sử")?',
        sentenceZh: '这是一本 ______ 历史的书。',
        options: ['对于', '关于', '随着', '无论'],
        correctIndex: 1,
        explanationVi:
          '关于 có thể làm định ngữ (关于历史的书), còn 对于 không dùng làm định ngữ trực tiếp trước danh từ.',
        grammarId: 'g-hsk4-08',
      },
      {
        id: 'q-hsk4-03-3',
        promptVi: 'Cấu trúc 随着 + A + 的变化/发展 biểu thị điều gì?',
        options: [
          'Một sự vật biến đổi kéo theo sự biến đổi khác diễn ra cùng nhịp',
          'Sự phản bác gay gắt',
          'Mệnh lệnh bắt buộc',
          'So sánh ngang bằng',
        ],
        correctIndex: 0,
        explanationVi:
          '随着 ("cùng với, theo sự...") diễn tả một xu hướng biến đổi đi kèm một điều kiện thay đổi.',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-03-4',
        promptVi: 'Hoàn thành cấu trúc "lấy chất lượng làm tiêu chuẩn":',
        sentenceZh: '这家企业一直 ______ 质量 ______ 标准。',
        options: ['以……为……', '把……为……', '对于……为……', '无论……为……'],
        correctIndex: 0,
        explanationVi:
          '以 A 为 B mang nghĩa "lấy A làm B" (rất hay gặp trong văn viết và HSK 4+).',
        grammarId: 'g-hsk4-09',
      },
    ],
  },
  {
    id: 'course-hsk4-04',
    level: 4,
    lessonNumber: 4,
    titleZh: '一场误会与真相',
    titlePinyin: 'Yì chǎng wùhuì yǔ zhēnxiàng',
    titleVi: 'Một sự hiểu lầm & Sự thật',
    summaryVi:
      'Thể hiện sắc thái biểu cảm sâu sắc với câu hỏi tu từ 难道……吗？, phân biệt 原来 vs 怪不得 và truy vấn 究竟 vs 到底.',
    vocabIds: [
      'hsk30-4-403', // 究竟
      'hsk30-4-400', // 竟然
      'hsk30-4-875', // 于是
      'hsk30-4-305', // 合同
      'hsk30-4-495', // 秘书
      'hsk30-4-210', // 发票
      'hsk30-4-723', // 微笑
      'hsk30-4-970', // 作出
    ],
    grammarIds: ['g-hsk4-10', 'g-hsk4-11', 'g-hsk4-12'],
    dialogue: [
      {
        speaker: '王经理',
        zh: '小李，桌上的合同和发票怎么不见了？这件事究竟是怎么回事？',
        pinyin: 'Xiǎo Lǐ, zhuōshàng de hétong hé fāpiào zěnme bújiàn le? Zhè jiàn shì jiūjìng shì zěnme huíshì?',
        vi: 'Tiểu Lý, hợp đồng và hóa đơn trên bàn sao không thấy đâu rồi? Chuyện này rốt cuộc là thế nào?',
      },
      {
        speaker: '小李',
        zh: '经理别急，难道秘书刚才没告诉您吗？财务部来拿去核对了！',
        pinyin: 'Jīnglǐ bié jí, nándào mìshū gāngcái méi gàosu nín ma? Cáiwùbù lái ná qù héduì le!',
        vi: 'Giám đốc đừng vội, chẳng lẽ thư ký vừa nãy chưa báo với anh à? Phòng tài chính vừa sang lấy đi đối chiếu rồi!',
      },
      {
        speaker: '王经理',
        zh: '哦，原来是财务部拿走了！怪不得我找了半天都没找到。',
        pinyin: 'Ò, yuánlái shì cáiwùbù názǒu le! Guàibude wǒ zhǎo le bàntiān dōu méi zhǎodào.',
        vi: 'Ồ, hóa ra là phòng tài chính lấy đi rồi! Thảo nào tôi tìm mãi mà không thấy.',
      },
      {
        speaker: '小李',
        zh: '您手机静音了，秘书打不通，于是就在您电脑上留了便条。',
        pinyin: 'Nín shǒujī jìngyīn le, mìshū dǎ bu tōng, yúshì jiù zài nín diànnǎo shàng liú le biàntiáo.',
        vi: 'Điện thoại anh để im lặng, thư ký gọi không được nên đã dán giấy nhớ trên máy tính của anh đấy.',
      },
      {
        speaker: '王经理',
        zh: '哈哈，我竟然没看见！真不好意思，刚才差点儿作出错误判断。',
        pinyin: 'Hāhā, wǒ jìngrán méi kànjiàn! Zhēn bù hǎoyìsi, gāngcái chàdiǎnr zuòchū cuòwù pànduàn.',
        vi: 'Haha, tôi thế mà lại không nhìn thấy! Ngại quá, vừa nãy suýt chút nữa đưa ra phán đoán sai lầm.',
      },
      {
        speaker: '小李',
        zh: '小李微笑着说：没关系，误会解开就好！到底还是虚惊一场。',
        pinyin: 'Xiǎo Lǐ wēixiào zhe shuō: Méiguānxi, wùhuì jiěkāi jiù hǎo! Dàodǐ háishì xūjīng yìchǎng.',
        vi: 'Tiểu Lý mỉm cười nói: Không sao đâu ạ, giải tỏa hiểu lầm là tốt rồi! Rốt cuộc cũng chỉ là một phen hú vía.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-04-1',
        promptVi: 'Câu hỏi tu từ "难道你忘记了吗？" thực chất muốn nhấn mạnh ý gì?',
        options: [
          'Bạn không nên quên / Sao bạn lại có thể quên được chứ!',
          'Hỏi lịch sự xem bạn có nhớ không',
          'Chúc bạn đừng quên',
          'Xác nhận bạn đã nhớ rất kỹ',
        ],
        correctIndex: 0,
        explanationVi:
          '难道……吗？ nhấn mạnh thái độ ngạc nhiên hoặc chất vấn: dùng dạng khẳng định để biểu thị ý phủ định và ngược lại.',
        grammarId: 'g-hsk4-10',
      },
      {
        id: 'q-hsk4-04-2',
        promptVi: 'Phân biệt 原来 và 怪不得: Chọn câu ghép đúng ngữ nghĩa ("Hóa ra trời mưa rồi, thảo nào đường trơn thế"):',
        sentenceZh: '______ 下雨了，______ 地上这么滑！',
        options: [
          '怪不得……原来……',
          '原来……怪不得……',
          '究竟……原来……',
          '难道……怪不得……',
        ],
        correctIndex: 1,
        explanationVi:
          '原来 đứng trước NGUYÊN NHÂN vừa phát hiện ("hóa ra là..."); 怪不得 đứng trước KẾT QUẢ ("thảo nào...").',
        grammarId: 'g-hsk4-11',
      },
      {
        id: 'q-hsk4-04-3',
        promptVi: 'Khi muốn truy vấn "Rốt cuộc chuyện gì đã xảy ra?", có thể dùng cặp phó từ nào?',
        options: [
          '究竟 hoặc 到底',
          '原来 hoặc 怪不得',
          '关于 hoặc 对于',
          '既然 hoặc 即使',
        ],
        correctIndex: 0,
        explanationVi:
          'Cả 究竟 và 到底 đều dùng trong câu hỏi để truy vấn đến cùng ("rốt cuộc là...").',
        grammarId: 'g-hsk4-12',
      },
      {
        id: 'q-hsk4-04-4',
        promptVi: 'Từ nào chỉ dùng được trong câu hỏi (truy vấn), KHÔNG dùng làm danh từ hoặc kết luận như 到底?',
        options: ['原来', '竟然', '究竟 (khi làm phó từ truy vấn)', '于是'],
        correctIndex: 2,
        explanationVi:
          'Phó từ 究竟 chủ yếu dùng trong câu hỏi nghi vấn (và câu có từ nghi vấn), trong khi 到底 còn có thể đứng trong câu trần thuật (到底还是...).',
        grammarId: 'g-hsk4-12',
      },
    ],
  },

  // =========================================================================
  // HSK 5 — 3 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 5)
  // =========================================================================
  {
    id: 'course-hsk5-01',
    level: 5,
    lessonNumber: 1,
    titleZh: '创业与成本控制',
    titlePinyin: 'Chuàngyè yǔ chéngběn kòngzhì',
    titleVi: 'Khởi nghiệp & Kiểm soát chi phí',
    summaryVi:
      'So sánh lựa chọn tối ưu với 与其……不如…… và đặt điều kiện duy nhất bằng 除非……才 / 否则.',
    vocabIds: [
      'hsk30-5-100', // 成本
      'hsk30-5-991', // 支出
      'hsk30-5-067', // 不足
      'hsk30-5-166', // 大致
      'hsk30-5-430', // 考核
      'hsk30-5-826', // 消费者
      'hsk30-5-958', // 展示
      'hsk30-5-1024', // 主管
    ],
    grammarIds: ['g-hsk5-01', 'g-hsk5-02'],
    dialogue: [
      {
        speaker: '林主管',
        zh: '这个季度的运营支出比原先高了不少，大致情况你核对清楚了吗？',
        pinyin: 'Zhège jìdù de yùnyíng zhīchū bǐ yuánxiān gāo le bùshǎo, dàzhì qíngkuàng nǐ héduì qīngchu le ma?',
        vi: 'Chi tiêu vận hành quý này cao hơn ban đầu khá nhiều, tình hình đại khái cậu đối chiếu rõ chưa?',
      },
      {
        speaker: '小陈',
        zh: '核对过了。与其一味压缩广告预算，不如优化供应链来降低成本。',
        pinyin: 'Héduì guo le. Yǔqí yíwèi yāsuō guǎnggào yùsuàn, bùrú yōuhuà gōngyìngliàn lái jiàngdī chéngběn.',
        vi: 'Đối chiếu rồi ạ. Thay vì chỉ biết cắt giảm ngân sách quảng cáo, chi bằng tối ưu chuỗi cung ứng để hạ chi phí.',
      },
      {
        speaker: '林主管',
        zh: '有道理。不过除非各部门都严格执行考核标准，否则很难看到明显效果。',
        pinyin: 'Yǒu dàolǐ. Búguò chúfēi gè bùmén dōu yángé zhíxíng kǎohé biāozhǔn, fǒuzé hěn nán kàndào míngxiǎn xiàoguǒ.',
        vi: 'Có lý đấy. Nhưng trừ phi các phòng ban đều nghiêm túc thực hiện tiêu chuẩn đánh giá, bằng không rất khó thấy hiệu quả rõ rệt.',
      },
      {
        speaker: '小陈',
        zh: '而且我们目前对消费者需求的调研还有不足，明天会议上我会把数据展示给大家。',
        pinyin: 'Érqiě wǒmen mùqián duì xiāofèizhě xūqiú de diàoyán hái yǒu bùzú, míngtiān huìyì shàng wǒ huì bǎ shùjù zhǎnshì gěi dàjiā.',
        vi: 'Hơn nữa hiện tại khâu khảo sát nhu cầu người tiêu dùng của chúng ta vẫn còn thiếu sót, cuộc họp ngày mai em sẽ trình bày dữ liệu cho mọi người.',
      },
      {
        speaker: '林主管',
        zh: '好！除非真正解决消费者的痛点，新产品才能赢得市场。',
        pinyin: 'Hǎo! Chúfēi zhēnzhèng jiějué xiāofèizhě de tòngdiǎn, xīn chǎnpǐn cái néng yíngdé shìchǎng.',
        vi: 'Tốt! Chỉ khi thực sự giải quyết được nỗi đau của người tiêu dùng thì sản phẩm mới có thể chinh phục thị trường.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-01-1',
        promptVi: 'Hoàn thành câu lựa chọn "Thay vì ngồi than vãn, chi bằng bắt tay vào làm ngay":',
        sentenceZh: '______ 在这里抱怨，______ 马上行动起来。',
        options: [
          '与其……不如……',
          '除非……否则……',
          '宁可……也不……',
          '一旦……就……',
        ],
        correctIndex: 0,
        explanationVi:
          '与其 A，不如 B dùng để so sánh hai phương án và chọn phương án B ("thay vì A, chi bằng B").',
        grammarId: 'g-hsk5-01',
      },
      {
        id: 'q-hsk5-01-2',
        promptVi: 'Trong cấu trúc 除非 A，否则 B, vế B biểu thị điều gì?',
        options: [
          'Kết quả tích cực khi A xảy ra',
          'Hậu quả xảy ra nếu điều kiện A KHÔNG được đáp ứng',
          'Nguyên nhân bổ sung',
          'Sự nhượng bộ',
        ],
        correctIndex: 1,
        explanationVi:
          '除非 A，否则 B = "trừ phi A, nếu không thì B" (B là kết quả ngược khi thiếu điều kiện A).',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-01-3',
        promptVi: 'Điền phó từ thích hợp để hoàn thành câu điều kiện duy nhất:',
        sentenceZh: '除非亲自去考察，______ 能了解真实成本。',
        options: ['就', '才', '也', '反而'],
        correctIndex: 1,
        explanationVi:
          '除非 A，才 B nhấn mạnh A là điều kiện duy nhất để đạt B ("chỉ khi A thì mới B").',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-01-4',
        promptVi: 'Trong "与其买便宜的，不如买质量好的", người nói khuyên chọn phương án nào?',
        options: [
          'Mua đồ rẻ',
          'Mua đồ chất lượng tốt',
          'Không mua cả hai',
          'Mua cả hai',
        ],
        correctIndex: 1,
        explanationVi:
          'Phương án đứng sau 不如 luôn là phương án được người nói ưu tiên khuyên chọn.',
        grammarId: 'g-hsk5-01',
      },
    ],
  },
  {
    id: 'course-hsk5-02',
    level: 5,
    lessonNumber: 2,
    titleZh: '坚持原则与团队分工',
    titlePinyin: 'Jiānchí yuánzé yǔ tuánduì fēngōng',
    titleVi: 'Giữ vững nguyên tắc & Phân công nhóm',
    summaryVi:
      'Thể hiện lập trường kiên quyết bằng 宁可……也…… và nêu rõ người phụ trách / căn cứ với 由 / 凭.',
    vocabIds: [
      'hsk30-5-331', // 划分
      'hsk30-5-727', // 损害
      'hsk30-5-001', // 安慰
      'hsk30-5-529', // 女性
      'hsk30-5-628', // 入门
      'hsk30-5-859', // 延伸
      'hsk30-5-925', // 原先
      'hsk30-5-232', // 返回
    ],
    grammarIds: ['g-hsk5-03', 'g-hsk5-04'],
    dialogue: [
      {
        speaker: '周经理',
        zh: '这个新项目由你全权负责，各小组的任务请按专业特长清晰划分。',
        pinyin: 'Zhège xīn xiàngmù yóu nǐ quánquán fùzé, gè xiǎozǔ de rènwu qǐng àn zhuānyè tècháng qīngxī huàfēn.',
        vi: 'Dự án mới này do cô toàn quyền phụ trách, nhiệm vụ các nhóm hãy phân chia rõ ràng theo thế mạnh chuyên môn.',
      },
      {
        speaker: '安娜',
        zh: '明白！不过刚才合作方提议降低材料标准，我宁可延长工期，也绝不损害产品质量。',
        pinyin: 'Míngbai! Búguò gāngcái hézuòfāng tíyì jiàngdī cáiliào biāozhǔn, wǒ nìngkě yáncháng gōngqī, yě jué bù sǔnhài chǎnpǐn zhìliàng.',
        vi: 'Rõ ạ! Nhưng vừa nãy đối tác đề nghị hạ tiêu chuẩn nguyên liệu, em thà kéo dài tiến độ chứ quyết không làm tổn hại chất lượng sản phẩm.',
      },
      {
        speaker: '周经理',
        zh: '我非常赞赏你的原则！凭你这几年积累的口碑，客户一定会理解我们的坚持。',
        pinyin: 'Wǒ fēicháng zànshǎng nǐ de yuánzé! Píng nǐ zhè jǐ nián jīlěi de kǒubēi, kèhù yídìng huì lǐjiě wǒmen de jiānchí.',
        vi: 'Tôi rất trân trọng nguyên tắc của cô! Dựa vào uy tín cô tích lũy mấy năm nay, khách hàng chắc chắn sẽ hiểu sự kiên định của chúng ta.',
      },
      {
        speaker: '安娜',
        zh: '谢谢经理安慰和支持！新来的几位女性同事虽然刚入门，但学习能力极强。',
        pinyin: 'Xièxie jīnglǐ ānwèi hé zhīchí! Xīn lái de jǐ wèi nǚxìng tóngshì suīrán gāng rùmén, dàn xuéxí nénglì jí qiáng.',
        vi: 'Cảm ơn giám đốc đã động viên và ủng hộ! Mấy đồng nghiệp nữ mới vào tuy mới nhập môn nhưng khả năng học hỏi cực mạnh.',
      },
      {
        speaker: '周经理',
        zh: '太好了，后续延伸业务也由你们团队优先跟进吧。',
        pinyin: 'Tài hǎo le, hòuxù yánshēn yèwù yě yóu nǐmen tuánduì yōuxiān gēnjìn ba.',
        vi: 'Tuyệt lắm, mảng nghiệp vụ mở rộng sau này cũng do nhóm cô ưu tiên theo sát nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-02-1',
        promptVi: 'Hoàn thành câu kiên định "Thà tự mình làm vất vả, cũng không muốn làm phiền người khác":',
        sentenceZh: '我 ______ 自己辛苦一点儿，______ 不愿麻烦别人。',
        options: [
          '宁可……也……',
          '与其……才……',
          '除非……反而……',
          '由……凭……',
        ],
        correctIndex: 0,
        explanationVi:
          '宁可 A，也(不) B biểu thị thái độ dứt khoát chấp nhận A để giữ lập trường B ("thà... chứ không...").',
        grammarId: 'g-hsk5-03',
      },
      {
        id: 'q-hsk5-02-2',
        promptVi: 'Giới từ nào dùng để chỉ rõ NGƯỜI PHỤ TRÁCH ("Buổi họp hôm nay do anh Vương chủ trì")?',
        sentenceZh: '今天的会议 ______ 王经理主持。',
        options: ['凭', '由', '宁可', '反而'],
        correctIndex: 1,
        explanationVi:
          '由 + Chủ thể + Động từ chỉ rõ việc gì do ai đảm nhiệm hoặc do nguyên nhân nào tạo thành.',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-02-3',
        promptVi: 'Chọn giới từ thích hợp chỉ căn cứ/bằng chứng ("Dựa vào vé để vào cửa"):',
        sentenceZh: '请各位观众 ______ 门票入场。',
        options: ['由', '凭', '宁可', '除非'],
        correctIndex: 1,
        explanationVi:
          '凭 + Danh từ biểu thị căn cứ, điều kiện hoặc năng lực ("dựa vào, căn cứ vào").',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-02-4',
        promptVi: 'Điểm khác nhau cốt lõi giữa 与其……不如…… và 宁可……也…… là gì?',
        options: [
          '与其……不如…… chọn vế sau; 宁可……也…… chọn vế trước (chấp nhận cái bất lợi hơn để giữ nguyên tắc)',
          'Hai cấu trúc hoàn toàn giống nhau',
          '宁可 chỉ dùng trong câu hỏi',
          '与其 chỉ dùng trong văn cổ',
        ],
        correctIndex: 0,
        explanationVi:
          '与其 A 不如 B chọn B; còn 宁可 A 也 B chọn chấp nhận A (dù khó khăn) để bảo vệ B.',
        grammarId: 'g-hsk5-03',
      },
    ],
  },
  {
    id: 'course-hsk5-03',
    level: 5,
    lessonNumber: 3,
    titleZh: '气候变化与生活应变',
    titlePinyin: 'Qìhòu biànhuà yǔ shēnghuó yìngbiàn',
    titleVi: 'Biến đổi khí hậu & Ứng phó đời sống',
    summaryVi:
      'Diễn đạt kết quả ngược kỳ vọng bằng 反而 / 倒是 và tình huống tất yếu với 一旦……就…… / 难免.',
    vocabIds: [
      'hsk30-5-265', // 高温
      'hsk30-5-694', // 受灾
      'hsk30-5-397', // 接连
      'hsk30-5-199', // 电池
      'hsk30-5-133', // 窗帘
      'hsk30-5-298', // 光线
      'hsk30-5-793', // 物业
      'hsk30-5-892', // 饮料
    ],
    grammarIds: ['g-hsk5-05', 'g-hsk5-06'],
    dialogue: [
      {
        speaker: '住户',
        zh: '今年夏天接连出现极端高温，几个地区都受灾了，天气真让人担心。',
        pinyin: 'Jīnnián xiàtiān jiēlián chūxiàn jíduān gāowēn, jǐ gè dìqū dōu shòuzāi le, tiānqì zhēn ràng rén dānxīn.',
        vi: 'Mùa hè năm nay liên tiếp xuất hiện nắng nóng cực đoan, mấy khu vực đều bị thiên tai, thời tiết thật đáng lo.',
      },
      {
        speaker: '物业经理',
        zh: '是啊，一旦持续高温，用电负荷就会暴增，老旧线路难免出现故障。',
        pinyin: 'Shì a, yídàn chíxù gāowēn, yòngdiàn fùhè jiù huì bàozēng, lǎojiù xiànlù nánmiǎn chūxiàn gùzhàng.',
        vi: 'Đúng vậy, một khi nắng nóng kéo dài thì phụ tải điện sẽ tăng vọt, đường dây cũ khó tránh khỏi sự cố.',
      },
      {
        speaker: '住户',
        zh: '我原以为把空调调到最低会更舒服，结果反而容易感冒！',
        pinyin: 'Wǒ yuányǐwéi bǎ kōngtiáo tiáo dào zuìdī huì gèng shūfu, jiéguǒ fǎn ér róngyì gǎnmào!',
        vi: 'Tôi cứ tưởng bật điều hòa thấp nhất sẽ dễ chịu hơn, kết quả trái lại dễ bị cảm lạnh!',
      },
      {
        speaker: '物业经理',
        zh: '没错，拉上遮光窗帘挡住强烈光线，室内温度倒是很快就能降下来。',
        pinyin: 'Méicuò, lāshang zhēguāng chuānglián dǎngzhù qiángliè guāngxiàn, shìnèi wēndù dàoshì hěn kuài jiù néng jiàng xiàlái.',
        vi: 'Chuẩn luôn, kéo rèm chống nắng chắn ánh sáng gắt thì nhiệt độ trong phòng trái lại giảm xuống rất nhanh.',
      },
      {
        speaker: '住户',
        zh: '提醒得很及时！另外我家里备了应急电池和清凉饮料，防患于未然。',
        pinyin: 'Tíxǐng de hěn jíshí! Lìngwài wǒ jiālǐ bèi le yìngjí diànchí hé qīngliáng yǐnliào, fánghuànyúwèirán.',
        vi: 'Nhắc nhở rất kịp thời! Ngoài ra nhà tôi cũng chuẩn bị sẵn pin dự phòng và đồ uống giải nhiệt, phòng bệnh hơn chữa bệnh.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-03-1',
        promptVi: 'Điền phó từ diễn đạt kết quả TRÁI NGƯỢC hoàn toàn với dự đoán:',
        sentenceZh: '吃了药以后，他的烧不但没退，______ 更高了。',
        options: ['反而', '难免', '一旦', '除非'],
        correctIndex: 0,
        explanationVi:
          '反而 ("trái lại, ngược lại") nhấn mạnh kết quả đi ngược lại chiều hướng thông thường.',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-03-2',
        promptVi: 'Hoàn thành câu "Một khi đã đánh mất niềm tin thì rất khó xây dựng lại":',
        sentenceZh: '______ 失去信任，______ 很难重新建立。',
        options: [
          '一旦……就……',
          '宁可……也……',
          '与其……不如……',
          '反而……倒是……',
        ],
        correctIndex: 0,
        explanationVi:
          '一旦……就…… diễn tả giả thiết về một bước ngoặt ("một khi... thì sẽ...").',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-03-3',
        promptVi: 'Phó từ 难免 (nánmiǎn) trong "初学外语难免犯错" mang nghĩa gì?',
        options: [
          'Tuyệt đối không thể',
          'Khó tránh khỏi (thể hiện sự thông cảm, khách quan)',
          'Ngược lại hoàn toàn',
          'Nhất định phải tránh',
        ],
        correctIndex: 1,
        explanationVi:
          '难免 = "khó tránh khỏi", thường đi với tình huống không mong muốn nhưng dễ hiểu.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-03-4',
        promptVi: 'Sắc thái của 倒是 trong "这件衣服虽然贵了点，质量倒是挺好的" là gì?',
        options: [
          'Chuyển ngoặt nhẹ, thừa nhận một mặt tích cực ngoài dự đoán',
          'Phủ định hoàn toàn cả câu',
          'Đặt điều kiện bắt buộc',
          'Hỏi tu từ gay gắt',
        ],
        correctIndex: 0,
        explanationVi:
          '倒是 tạo sự chuyển ý mềm mại, nhấn mạnh điểm trái ngược tích cực hoặc đáng bất ngờ.',
        grammarId: 'g-hsk5-05',
      },
    ],
  },

  // =========================================================================
  // HSK 6 — 3 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 6)
  // =========================================================================
  {
    id: 'course-hsk6-01',
    level: 6,
    lessonNumber: 1,
    titleZh: '科研创新与团队协作',
    titlePinyin: 'Kēyán chuàngxīn yǔ tuánduì xiézuò',
    titleVi: 'Nghiên cứu sáng tạo & Hợp tác đội ngũ',
    summaryVi:
      'Chuyển chủ đề học thuật bằng 至于 / 就……而言 và diễn đạt hệ quả sâu rộng với 以至于.',
    vocabIds: [
      'hsk30-6-911', // 研发
      'hsk30-6-806', // 团队
      'hsk30-6-526', // 联手
      'hsk30-6-736', // 首次
      'hsk30-6-876', // 协会
      'hsk30-6-596', // 排行榜
      'hsk30-6-386', // 会见
      'hsk30-6-946', // 异常
    ],
    grammarIds: ['g-hsk6-01', 'g-hsk6-02'],
    dialogue: [
      {
        speaker: '记者',
        zh: '祝贺你们团队首次登上国际科技研发排行榜前列！这次联手合作的关键是什么？',
        pinyin: 'Zhùhè nǐmen tuánduì shǒucì dēngshàng guójì kējì yánfā páihángbǎng qiánliè! Zhè cì liánshǒu hézuò de guānjiàn shì shénme?',
        vi: 'Chúc mừng đội ngũ của ông lần đầu tiên lọt top đầu bảng xếp hạng nghiên cứu công nghệ quốc tế! Chìa khóa của sự bắt tay hợp tác lần này là gì?',
      },
      {
        speaker: '张博士',
        zh: '就核心算法而言，我们打破了学科壁垒；至于资金和场地，行业协会给予了大力支持。',
        pinyin: 'Jiù héxīn suànfǎ éryán, wǒmen dǎpò le xuékē bìlěi; zhìyú zījīn hé chǎngdì, hángyè xiéhuì jǐyǔ le dàlì zhīchí.',
        vi: 'Xét riêng về thuật toán lõi, chúng tôi đã phá vỡ rào cản liên ngành; còn về vốn và mặt bằng, hiệp hội ngành đã hỗ trợ rất lớn.',
      },
      {
        speaker: '记者',
        zh: '听说在攻关阶段，大家投入得非常忘我？',
        pinyin: 'Tīngshuō zài gōngguān jiēduàn, dàjiā tóurù de fēicháng wàngwǒ?',
        vi: 'Nghe nói trong giai đoạn nước rút, mọi người dốc sức đến mức quên cả bản thân?',
      },
      {
        speaker: '张博士',
        zh: '确实，有一周实验数据异常波动，大家连续熬夜排查，以至于连春节放假都忘了。',
        pinyin: 'Quèshí, yǒu yì zhōu shíyàn shùjù yìcháng bōdòng, dàjiā liánxù áoyè páichá, yǐzhìyú lián Chūnjié fàngjià dōu wàng le.',
        vi: 'Đúng vậy, có một tuần dữ liệu thí nghiệm biến động bất thường, cả nhóm thức đêm rà soát liên tục, đến nỗi quên luôn cả kỳ nghỉ Tết.',
      },
      {
        speaker: '记者',
        zh: '明天的国际会见上，您最想向年轻科研人员分享什么？',
        pinyin: 'Míngtiān de guójì huìjiàn shàng, nín zuì xiǎng xiàng niánqīng kēyán rényuán fēnxiǎng shénme?',
        vi: 'Tại buổi gặp gỡ quốc tế ngày mai, ông muốn chia sẻ điều gì nhất với các nhà nghiên cứu trẻ?',
      },
      {
        speaker: '张博士',
        zh: '就科研道路而言，保持好奇心与耐心比短期名利重要得多。',
        pinyin: 'Jiù kēyán dàolù éryán, bǎochí hàoqíxīn yǔ nàixīn bǐ duǎnqī mínglì zhòngyào de duō.',
        vi: 'Xét trên con đường nghiên cứu khoa học, giữ sự tò mò và kiên nhẫn quan trọng hơn danh lợi ngắn hạn rất nhiều.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-01-1',
        promptVi: 'Hoàn thành câu giới hạn phạm vi đánh giá "Xét về mặt chất lượng, sản phẩm này rất đáng tin":',
        sentenceZh: '______ 质量 ______，这款产品非常可靠。',
        options: [
          '就……而言',
          '以至于……而言',
          '尚且……何况',
          '非……不可',
        ],
        correctIndex: 0,
        explanationVi:
          '就 + Đối tượng + 而言 = "xét về mặt..., đối với... mà nói" (văn viết trang trọng HSK 6).',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-01-2',
        promptVi: 'Liên từ 以至于 (yǐzhìyú) dùng để nối mối quan hệ nào?',
        options: [
          'Mức độ cao ở vế trước dẫn đến một kết quả/hệ quả đáng kể ở vế sau ("đến nỗi mà")',
          'Chuyển sang một chủ đề hoàn toàn khác',
          'So sánh hai đối tượng ngang hàng',
          'Phủ định toàn bộ mệnh đề',
        ],
        correctIndex: 0,
        explanationVi:
          '以至于 đứng đầu vế sau để nêu kết quả/hệ quả (thường bất ngờ hoặc tiêu cực) do mức độ ở vế trước gây ra.',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-01-3',
        promptVi: 'Từ 至于 (zhìyú) thường dùng ở đầu vế câu với chức năng gì?',
        options: [
          'Chuyển sang đề cập một khía cạnh/chủ đề liên quan khác ("còn về phần...")',
          'Diễn đạt sự quyết tâm bắt buộc',
          'Nhấn mạnh "một chút cũng không"',
          'Nêu nguyên nhân trực tiếp',
        ],
        correctIndex: 0,
        explanationVi:
          '至于 + Chủ đề mới chuyển mạch sang khía cạnh thứ hai sau khi đã nói xong ý thứ nhất.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-01-4',
        promptVi: 'Chọn câu sử dụng 以至于 ĐÚNG ngữ cảnh:',
        options: [
          '他讲得太快，以至于我没听清楚重点。',
          '以至于明天下雨，我们取消活动。',
          '他以至于很聪明，所以考第一。',
          '你以至于去不去都没关系。',
        ],
        correctIndex: 0,
        explanationVi:
          '以至于 đứng ở vế KẾT QUẢ ("anh ấy nói quá nhanh, đến nỗi tôi không nghe rõ trọng tâm").',
        grammarId: 'g-hsk6-02',
      },
    ],
  },
  {
    id: 'course-hsk6-02',
    level: 6,
    lessonNumber: 2,
    titleZh: '未雨绸缪与终身学习',
    titlePinyin: 'Wèiyǔchóumóu yǔ zhōngshēn xuéxí',
    titleVi: 'Lo xa phòng trước & Học tập suốt đời',
    summaryVi:
      'Phòng tránh rủi ro với 以免 / 免得 và lập luận tăng tiến mạnh mẽ bằng 尚且……何况…….',
    vocabIds: [
      'hsk30-6-036', // 笔试
      'hsk30-6-421', // 讲课
      'hsk30-6-246', // 法语
      'hsk30-6-281', // 富有
      'hsk30-6-491', // 康复
      'hsk30-6-071', // 不值
      'hsk30-6-141', // 处处
      'hsk30-6-631', // 前方
    ],
    grammarIds: ['g-hsk6-03', 'g-hsk6-04'],
    dialogue: [
      {
        speaker: '教授',
        zh: '这次高级笔试涵盖面很广，建议大家提前梳理笔记，以免临考时手忙脚乱。',
        pinyin: 'Zhè cì gāojí bǐshì hángàimiàn hěn guǎng, jiànyì dàjiā tíqián shūlǐ bǐjì, yǐmiǎn línkǎo shí shǒumángjiǎoluàn.',
        vi: 'Kỳ thi viết cao cấp lần này bao quát rất rộng, khuyên mọi người hệ thống lại ghi chép từ sớm để tránh lúc sát thi bị luống cuống.',
      },
      {
        speaker: '林琳',
        zh: '老师讲课总是富有启发！连资深翻译尚且每天坚持背诵语料，何况我们这些初学者呢？',
        pinyin: 'Lǎoshī jiǎngkè zǒngshì fùyǒu qǐfā! Lián zīshēn fānyì shàngqiě měitiān jiānchí bèisòng yǔliào, hékuàng wǒmen zhèxiē chūxuézhě ne?',
        vi: 'Thầy giảng bài lúc nào cũng giàu tính gợi mở! Ngay cả phiên dịch viên kỳ cựu còn kiên trì học thuộc ngữ liệu mỗi ngày, huống chi người mới học như chúng em?',
      },
      {
        speaker: '教授',
        zh: '说得好！不过复习也要注意劳逸结合，免得过度疲劳影响健康。',
        pinyin: 'Shuō de hǎo! Búguò fùxí yě yào zhùyì láoyìjiéhé, miǎnde guòdù píláo yǐngxiǎng jiànkāng.',
        vi: 'Nói hay lắm! Nhưng ôn thi cũng phải chú ý cân bằng nghỉ ngơi, kẻo mệt mỏi quá độ ảnh hưởng sức khỏe.',
      },
      {
        speaker: '林琳',
        zh: '是的，前阵子我生病康复后才明白，为了短期分数熬夜实在不值。',
        pinyin: 'Shì de, qiánzhènzi wǒ shēngbìng kāngfù hòu cái míngbai, wèile duǎnqī fēnshù áoyè shízài bùzhí.',
        vi: 'Vâng ạ, dạo trước em ốm xong hồi phục mới hiểu, thức đêm vì điểm số ngắn hạn thực sự không đáng.',
      },
      {
        speaker: '教授',
        zh: '前方机会处处都有，打好扎实基础才是最长远的优势。',
        pinyin: 'Qiánfāng jīhuì chùchù dōu yǒu, dǎhǎo zhāshi jīchǔ cái shì zuì chángyuǎn de yōushì.',
        vi: 'Phía trước cơ hội ở đâu cũng có, xây nền tảng vững chắc mới là lợi thế lâu dài nhất.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-02-1',
        promptVi: 'Hoàn thành câu lập luận tăng tiến "Ngay cả người lớn còn thấy khó, huống chi trẻ con":',
        sentenceZh: '大人 ______ 觉得难，______ 小孩子呢？',
        options: [
          '尚且……何况……',
          '以免……免得……',
          '非……不可……',
          '就……而言……',
        ],
        correctIndex: 0,
        explanationVi:
          '尚且 A，何况 B (thường kết hợp 呢) = "A còn như thế, huống chi là B".',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-02-2',
        promptVi: 'Sau 以免 / 免得 là loại tình huống nào?',
        options: [
          'Kết quả xấu, điều không mong muốn cần tránh xảy ra',
          'Mục đích tích cực muốn đạt được',
          'Điều kiện bắt buộc phải có',
          'Nguyên nhân đã xảy ra trong quá khứ',
        ],
        correctIndex: 0,
        explanationVi:
          '以免 (văn viết) và 免得 (khẩu ngữ) đều mang nghĩa "để tránh, kẻo..." và luôn đứng trước tình huống bất lợi.',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-02-3',
        promptVi: 'Chọn từ thích hợp điền vào câu trang trọng:',
        sentenceZh: '请及时备份重要文件，______ 发生意外丢失。',
        options: ['以免', '何况', '丝毫', '尚且'],
        correctIndex: 0,
        explanationVi:
          'Trong văn viết/thông báo trang trọng ưu tiên dùng 以免 ("để tránh xảy ra mất mát ngoài ý muốn").',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-02-4',
        promptVi: 'Câu "专业选手尚且失误，何况业余爱好者？" muốn nhấn mạnh điều gì?',
        options: [
          'Người nghiệp dư chắc chắn càng dễ mắc lỗi hơn (nên dễ thông cảm)',
          'Người nghiệp dư giỏi hơn vận động viên chuyên nghiệp',
          'Cả hai đều không bao giờ mắc lỗi',
          'Người chuyên nghiệp không được phép thi đấu',
        ],
        correctIndex: 0,
        explanationVi:
          '尚且……何况…… lấy trường hợp cao hơn làm tiền đề để suy ra trường hợp thấp hơn càng tất nhiên.',
        grammarId: 'g-hsk6-04',
      },
    ],
  },
  {
    id: 'course-hsk6-03',
    level: 6,
    lessonNumber: 3,
    titleZh: '文化保护与坚定信念',
    titlePinyin: 'Wénhuà bǎohù yǔ jiāndìng xìnniàn',
    titleVi: 'Bảo tồn văn hóa & Niềm tin kiên định',
    summaryVi:
      'Biểu đạt quyết tâm tuyệt đối bằng 非……不可 và phủ định triệt để với 丝毫 / 毫无.',
    vocabIds: [
      'hsk30-6-456', // 景点
      'hsk30-6-316', // 宫
      'hsk30-6-701', // 上演
      'hsk30-6-1086', // 柱子
      'hsk30-6-176', // 大道
      'hsk30-6-841', // 为何
      'hsk30-6-666', // 却是
      'hsk30-6-1016', // 债
    ],
    grammarIds: ['g-hsk6-05', 'g-hsk6-06'],
    dialogue: [
      {
        speaker: '修复师',
        zh: '这座古宫殿的木柱子历经数百年风雨，修复工作丝毫不能马虎。',
        pinyin: 'Zhè zuò gǔ gōngdiàn de mù zhùzi lìjīng shùbǎi nián fēngyǔ, xiūfù gōngzuò sīháo bùnéng mǎhu.',
        vi: 'Những cây cột gỗ của cung điện cổ này đã trải qua hàng trăm năm mưa gió, công tác phục dựng tuyệt đối không thể qua loa dù chỉ một chút.',
      },
      {
        speaker: '志愿者',
        zh: '很多人问您为何放弃高薪工作来做古建保护，您却毫无后悔之意？',
        pinyin: 'Hěnduō rén wèn nín wèihé fàngqì gāoxīn gōngzuò lái zuò gǔjiàn bǎohù, nín què háowú hòuhuǐ zhī yì?',
        vi: 'Nhiều người hỏi chú vì sao từ bỏ công việc lương cao để làm bảo tồn kiến trúc cổ, chú lại hoàn toàn không có chút hối tiếc nào?',
      },
      {
        speaker: '修复师',
        zh: '对！这件事对我来说非做不可。历史遗产一旦毁坏，留给后人的就是无法偿还的债。',
        pinyin: 'Duì! Zhè jiàn shì duì wǒ láishuō fēi zuò bùkě. Lìshǐ yíchǎn yídàn huǐhuài, liúgěi hòurén de jiùshì wúfǎ chánghuán de zhài.',
        vi: 'Đúng! Việc này đối với tôi là nhất định phải làm. Di sản lịch sử một khi bị hủy hoại thì thứ để lại cho hậu thế là món nợ không thể trả nổi.',
      },
      {
        speaker: '志愿者',
        zh: '听说修缮完成后，这里不仅是景点，还会上演传统非遗演出！',
        pinyin: 'Tīngshuō xiūshàn wánchéng hòu, zhèlǐ bùjǐn shì jǐngdiǎn, hái huì shàngyǎn chuántǒng fēiyí yǎnchū!',
        vi: 'Nghe nói sau khi tu bổ xong, nơi đây không chỉ là điểm tham quan mà còn biểu diễn nghệ thuật di sản phi vật thể truyền thống!',
      },
      {
        speaker: '修复师',
        zh: '没错，让老建筑重新焕发生机，我们丝毫不敢懈怠，必须把每处细节做到极致。',
        pinyin: 'Méicuò, ràng lǎo jiànzhù chóngxīn huànfā shēngjī, wǒmen sīháo bùgǎn xièdài, bìxū bǎ měi chù xìjié zuòdào jízhì.',
        vi: 'Đúng vậy, để công trình cổ hồi sinh sức sống, chúng tôi tuyệt đối không dám lơ là, phải làm từng chi tiết đạt đến độ tinh xảo nhất.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-03-1',
        promptVi: 'Cấu trúc phủ định hai lần 非……不可 biểu thị ý nghĩa gì?',
        options: [
          'Nhất định phải làm, không thể không làm (quyết tâm hoặc tất yếu cao độ)',
          'Tuyệt đối cấm đoán không được làm',
          'Có làm cũng được, không làm cũng không sao',
          'Khó mà thực hiện nổi',
        ],
        correctIndex: 0,
        explanationVi:
          '非 + V + 不可 = "bắt buộc phải, nhất định phải" (nhấn mạnh ý chí mạnh mẽ hoặc kết quả tất yếu).',
        grammarId: 'g-hsk6-05',
      },
      {
        id: 'q-hsk6-03-2',
        promptVi: 'Phân biệt cách dùng 丝毫 và 毫无: Điền từ đúng trước DANH TỪ trừu tượng:',
        sentenceZh: '面对困难，她表现得 ______ 畏惧。',
        options: ['丝毫', '毫无', '非', '以免'],
        correctIndex: 1,
        explanationVi:
          '毫无 (= hoàn toàn không có) đi trực tiếp trước danh từ trừu tượng (毫无畏惧, 毫无根据); còn 丝毫 thường đi với 不/没有 (丝毫不怕).',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-03-3',
        promptVi: 'Chọn câu sử dụng 丝毫 ĐÚNG ngữ pháp:',
        options: [
          '他对这件事丝毫不关心。',
          '他对这件事丝毫很关心。',
          '他丝毫有兴趣。',
          '丝毫他非常努力。',
        ],
        correctIndex: 0,
        explanationVi:
          '丝毫 ("một mảy may") dùng trong câu PHỦ ĐỊNH (丝毫不 / 丝毫没有).',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-03-4',
        promptVi: 'Hoàn thành câu quyết tâm "Lần thi này tôi nhất định phải đỗ":',
        sentenceZh: '这次考试我 ______ 考过 ______ ！',
        options: ['非……不可', '丝毫……不', '尚且……何况', '就……而言'],
        correctIndex: 0,
        explanationVi:
          '非考过不可 = "nhất định phải thi đỗ bằng được".',
        grammarId: 'g-hsk6-05',
      },
    ],
  },

  // =========================================================================
  // HSK 7 — 3 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 7)
  // =========================================================================
  {
    id: 'course-hsk7-01',
    level: 7,
    lessonNumber: 1,
    titleZh: '政策评估与客观分析',
    titlePinyin: 'Zhèngcè pínggū yǔ kèguān fēnxī',
    titleVi: 'Đánh giá chính sách & Phân tích khách quan',
    summaryVi:
      'Lập luận biện chứng với 固然……但…… và nêu căn cứ trang trọng bằng 鉴于 / 基于.',
    vocabIds: [
      'hsk30-7-1509', // 国情
      'hsk30-7-523', // 出发点
      'hsk30-7-1625', // 核实
      'hsk30-7-1393', // 估算
      'hsk30-7-1683', // 呼声
      'hsk30-7-987', // 恶化
      'hsk30-7-1567', // 旱灾
      'hsk30-7-1161', // 封顶
    ],
    grammarIds: ['g-hsk7-01', 'g-hsk7-02'],
    dialogue: [
      {
        speaker: '研究员',
        zh: '鉴于今年多地遭遇旱灾，农业减产风险加大，我们必须及时调整补贴方案。',
        pinyin: 'Jiànyú jīnnián duōdì zāoyù hànzāi, nóngyè jiǎnchǎn fēngxiǎn jiādà, wǒmen bìxū jíshí tiáozhěng bǔtiē fāngàn.',
        vi: 'Xét thấy năm nay nhiều địa phương gặp hạn hán, nguy cơ giảm sản lượng nông nghiệp gia tăng, chúng ta bắt buộc phải kịp thời điều chỉnh phương án trợ cấp.',
      },
      {
        speaker: '政策顾问',
        zh: '这项新政策的出发点固然很好，但具体补贴封顶标准还需要进一步核实。',
        pinyin: 'Zhè xiàng xīn zhèngcè de chūfādiǎn gùrán hěn hǎo, dàn jùtǐ bǔtiē fēngdǐng biāozhǔn hái xūyào jìnyíbù héshí.',
        vi: 'Điểm xuất phát của chính sách mới này tất nhiên rất tốt, nhưng mức trần trợ cấp cụ thể vẫn cần xác minh thêm.',
      },
      {
        speaker: '研究员',
        zh: '没错，基于各地国情和初步估算，不同省份的受灾程度差异很大。',
        pinyin: 'Méicuò, jīyú gèdì guóqíng hé chūbù gūsuàn, bùtóng shěngfèn de shòuzāi chéngdù chāyì hěn dà.',
        vi: 'Đúng vậy, dựa trên điều kiện từng địa phương và ước tính sơ bộ, mức độ thiệt hại giữa các tỉnh chênh lệch rất lớn.',
      },
      {
        speaker: '政策顾问',
        zh: '基层的呼声非常强烈，我们既要防止局势恶化，也要保证资金精准落地。',
        pinyin: 'Jīcéng de hūshēng fēicháng qiángliè, wǒmen jì yào fángzhǐ júshì èhuà, yě yào bǎozhèng zījīn jīngzhǔn luòdì.',
        vi: 'Tiếng nói từ cơ sở rất mạnh mẽ, chúng ta vừa phải ngăn tình hình xấu đi, vừa phải đảm bảo nguồn vốn đến đúng đối tượng.',
      },
      {
        speaker: '研究员',
        zh: '短期救助固然紧迫，但建立长期抗旱机制才是根本之策。',
        pinyin: 'Duǎnqī jiùzhù gùrán jǐnpò, dàn jiànlì chángqī kànghàn jīzhì cái shì gēnběn zhī cè.',
        vi: 'Cứu trợ ngắn hạn dĩ nhiên cấp bách, nhưng xây dựng cơ chế chống hạn dài hạn mới là giải pháp căn bản.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-01-1',
        promptVi: 'Cấu trúc 固然……但…… mang sắc thái lập luận như thế nào?',
        options: [
          'Thừa nhận một sự thật không thể phủ nhận ở vế trước, rồi chuyển sang điểm quan trọng hơn ở vế sau',
          'Phủ định hoàn toàn vế trước',
          'Nêu điều kiện giả thiết không có thật',
          'Chỉ quan hệ thời gian trước sau',
        ],
        correctIndex: 0,
        explanationVi:
          '固然 ("dĩ nhiên là, cố nhiên là") thừa nhận mặt hợp lý của vế 1, sau đó 但/但是 nhấn mạnh trọng tâm ở vế 2.',
        grammarId: 'g-hsk7-01',
      },
      {
        id: 'q-hsk7-01-2',
        promptVi: 'Phân biệt 鉴于 và 基于: Chọn từ đúng để nêu CƠ SỞ/NỀN TẢNG lý thuyết hoặc dữ liệu:',
        sentenceZh: '______ 过去十年的调研数据，我们提出了这套模型。',
        options: ['基于', '固然', '未必', '未免'],
        correctIndex: 0,
        explanationVi:
          '基于 = "dựa trên cơ sở/nền tảng của..."; 鉴于 = "xét thấy tình hình/bối cảnh thực tế...".',
        grammarId: 'g-hsk7-02',
      },
      {
        id: 'q-hsk7-01-3',
        promptVi: 'Chọn từ thích hợp cho văn bản hành chính ("Xét thấy tình hình khẩn cấp hiện nay, cuộc họp dời sang ngày mai"):',
        sentenceZh: '______ 目前情况紧急，会议提前至明天召开。',
        options: ['鉴于', '固然', '未免', '与其说'],
        correctIndex: 0,
        explanationVi:
          '鉴于 + bối cảnh/tình hình thực tế dẫn tới quyết định/biện pháp ở vế sau.',
        grammarId: 'g-hsk7-02',
      },
      {
        id: 'q-hsk7-01-4',
        promptVi: 'Hoàn thành câu biện chứng:',
        sentenceZh: '速度 ______ 重要，______ 质量更不能忽视。',
        options: ['固然……但……', '基于……就……', '鉴于……才……', '未必……也……'],
        correctIndex: 0,
        explanationVi:
          '固然……但…… cân bằng lập luận rất tự nhiên trong văn viết HSK 7+.',
        grammarId: 'g-hsk7-01',
      },
    ],
  },
  {
    id: 'course-hsk7-02',
    level: 7,
    lessonNumber: 2,
    titleZh: '理性看待社会热点',
    titlePinyin: 'Lǐxìng kàndài shèhuì rèdiǎn',
    titleVi: 'Nhìn nhận lý trí về vấn đề nóng xã hội',
    summaryVi:
      'Đánh giá chừng mực bằng 未必 / 未免 và định nghĩa lại bản chất sự việc với 与其说……倒不如说…….',
    vocabIds: [
      'hsk30-7-581', // 传闻
      'hsk30-7-291', // 不以为然
      'hsk30-7-697', // 大名鼎鼎
      'hsk30-7-755', // 当之无愧
      'hsk30-7-1045', // 反常
      'hsk30-7-349', // 操控
      'hsk30-7-465', // 逞强
      'hsk30-7-871', // 迭起
    ],
    grammarIds: ['g-hsk7-03', 'g-hsk7-04'],
    dialogue: [
      {
        speaker: '评论员',
        zh: '最近网上关于这位大名鼎鼎的企业家的传闻风波迭起，你怎么看？',
        pinyin: 'Zuìjìn wǎngshàng guānyú zhè wèi dàmíngdǐngdǐng de qǐyèjiā de chuánwén fēngbō diéqǐ, nǐ zěnme kàn?',
        vi: 'Gần đây trên mạng tin đồn về vị doanh nhân lừng danh này nổi lên hết đợt này đến đợt khác, cậu nhìn nhận thế nào?',
      },
      {
        speaker: '学者',
        zh: '未经核实的传闻未必属实，单凭几张截图就下结论未免过于草率了。',
        pinyin: 'Wèijīng héshí de chuánwén wèibì shǔshí, dānpíng jǐ zhāng jiétú jiù xià jiélùn wèimiǎn guòyú cǎoshuài le.',
        vi: 'Tin đồn chưa qua xác minh chưa chắc đã đúng sự thật, chỉ dựa vào vài ảnh chụp màn hình đã vội kết luận thì e rằng quá vội vàng rồi.',
      },
      {
        speaker: '评论员',
        zh: '确实有人对这种跟风现象不以为然，怀疑背后有舆论操控。',
        pinyin: 'Quèshí yǒurén duì zhè zhǒng gēnfēng xiànxiàng bùyǐwéirán, huáiyí bèihòu yǒu yúlùn cāokòng.',
        vi: 'Quả thật có người không đồng tình với hiện tượng hùa theo này, nghi ngờ phía sau có sự thao túng dư luận.',
      },
      {
        speaker: '学者',
        zh: '与其说这是一次商业危机，倒不如说是一场对公众信息辨别力的考验。',
        pinyin: 'Yǔqíshuō zhè shì yí cì shāngyè wēijī, dàobùrúshuō shì yì chǎng duì gōngzhòng xìnxī biànbiélì de kǎoyàn.',
        vi: 'Nói đây là một cuộc khủng hoảng thương mại, chi bằng nói đây là phép thử năng lực sàng lọc thông tin của công chúng.',
      },
      {
        speaker: '评论员',
        zh: '精辟！面对反常的流量热潮，保持冷静思考才配得上当之无愧的理性读者。',
        pinyin: 'Jīngpì! Miànduì fǎncháng de liúliàng rècháo, bǎochí lěngjìng sīkǎo cái pèideshàng dāngzhīwúkuì de lǐxìng dúzhě.',
        vi: 'Quá sắc sảo! Trước làn sóng lưu lượng bất thường, giữ đầu óc tỉnh táo mới xứng đáng là độc giả lý trí thực thụ.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-02-1',
        promptVi: 'Phân biệt 未必 và 未免: Từ nào mang nghĩa "chưa chắc, không hẳn"?',
        sentenceZh: '价格最贵的产品 ______ 最适合你。',
        options: ['未必', '未免', '固然', '基于'],
        correctIndex: 0,
        explanationVi:
          '未必 = "chưa chắc, không hẳn là"; còn 未免 = "e rằng hơi quá..." (phê bình uyển chuyển).',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-02-2',
        promptVi: 'Điền từ đúng để diễn đạt sự đánh giá uyển chuyển "làm vậy e rằng hơi khắt khe quá":',
        sentenceZh: '因为一次小错就开除他，______ 太严厉了。',
        options: ['未必', '未免', '鉴于', '以便'],
        correctIndex: 1,
        explanationVi:
          '未免 + (太/过于 + Tính từ) biểu thị nhận xét nhẹ nhàng rằng mức độ hơi quá đáng.',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-02-3',
        promptVi: 'Hoàn thành cấu trúc đánh giá lại bản chất sự việc:',
        sentenceZh: '______ 他是我的老师，______ 他是我的人生导师。',
        options: [
          '与其说……倒不如说……',
          '之所以……是因为……',
          '固然……但……',
          '鉴于……基于……',
        ],
        correctIndex: 0,
        explanationVi:
          '与其说 A，倒不如说 B = "nói là A, chi bằng nói là B thì chính xác hơn".',
        grammarId: 'g-hsk7-04',
      },
      {
        id: 'q-hsk7-02-4',
        promptVi: 'Trong "与其说他运气好，倒不如说他准备充分", người nói cho rằng yếu tố nào chính xác hơn?',
        options: [
          'Anh ấy chuẩn bị chu đáo',
          'Anh ấy chỉ gặp may',
          'Cả hai đều sai',
          'Không rõ ý người nói',
        ],
        correctIndex: 0,
        explanationVi:
          'Vế sau 倒不如说 luôn là cách diễn đạt/đánh giá mà người nói khẳng định là chính xác hơn.',
        grammarId: 'g-hsk7-04',
      },
    ],
  },
  {
    id: 'course-hsk7-03',
    level: 7,
    lessonNumber: 3,
    titleZh: '工匠精神与追求卓越',
    titlePinyin: 'Gōngjiàng jīngshén yǔ zhuīqiú zhuōyuè',
    titleVi: 'Tinh thần nghệ nhân & Theo đuổi sự xuất sắc',
    summaryVi:
      'Phân tích nguyên nhân sâu xa bằng 之所以……是因为…… / 归根结底 và diễn đạt mục đích bằng 以便 / 以……为…….',
    vocabIds: [
      'hsk30-7-1103', // 废寝忘食
      'hsk30-7-407', // 朝夕相处
      'hsk30-7-1277', // 高龄
      'hsk30-7-059', // 拜会
      'hsk30-7-639', // 凑合
      'hsk30-7-813', // 低下
      'hsk30-7-233', // 病症
      'hsk30-7-175', // 编号
    ],
    grammarIds: ['g-hsk7-05', 'g-hsk7-06'],
    dialogue: [
      {
        speaker: '徒弟',
        zh: '今天我去拜会了八十岁高龄的李大师，他至今仍对每件器物精细编号。',
        pinyin: 'Jīntiān wǒ qù bàihuì le bāshí suì gāolíng de Lǐ dàshī, tā zhìjīn réng duì měi jiàn qìwù jīngxì biānhào.',
        vi: 'Hôm nay mình đến thăm đại sư Lý đã 80 tuổi cao niên, đến tận bây giờ ông vẫn đánh số tỉ mỉ cho từng tác phẩm.',
      },
      {
        speaker: '同行',
        zh: '李大师之所以备受敬仰，是因为他几十年来从不肯凑合，总以完美为追求。',
        pinyin: 'Lǐ dàshī zhīsuǒyǐ bèishòu jìngyǎng, shì yīnwèi tā jǐshí nián lái cóng bùkěn còuhe, zǒng yǐ wánměi wéi zhuīqiú.',
        vi: 'Đại sư Lý sở dĩ được kính trọng hết mực là bởi mấy chục năm qua ông chưa từng chịu làm qua loa, luôn lấy sự hoàn mỹ làm mục tiêu theo đuổi.',
      },
      {
        speaker: '徒弟',
        zh: '他说年轻时为了钻研釉色，常常废寝忘食，与陶泥朝夕相处。',
        pinyin: 'Tā shuō niánqīng shí wèile zuānyán yòusè, chángcháng fèiqǐnwàngshí, yǔ táoní zhāoxīxiāngchǔ.',
        vi: 'Ông kể thời trẻ để nghiên cứu màu men, thường xuyên quên ăn quên ngủ, sớm tối gắn bó với đất sét.',
      },
      {
        speaker: '同行',
        zh: '归根结底，任何行业要想摆脱效率低下的困境，都离不开专注与热爱。',
        pinyin: 'Guīgēnjiédǐ, rènhé hángyè yào xiǎng bǎituō xiàolǜ dīxià de kùnjìng, dōu líbukāi zhuānzhù yǔ rèài.',
        vi: 'Suy cho cùng, bất kỳ ngành nghề nào muốn thoát khỏi cảnh hiệu suất thấp kém đều không thể thiếu sự chuyên tâm và đam mê.',
      },
      {
        speaker: '徒弟',
        zh: '他特意把毕生笔记整理成册，以便年轻一代系统传承这门手艺。',
        pinyin: 'Tā tèyì bǎ bìshēng bǐjì zhěnglǐ chéng cè, yǐbiàn niánqīng yídài xìtǒng chuánchéng zhè mén shǒuyì.',
        vi: 'Ông đặc biệt biên soạn ghi chép cả đời thành sách, để thế hệ trẻ kế thừa bài bản nghề thủ công này.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-03-1',
        promptVi: 'Trật tự của câu nhân quả đảo 之所以……是因为…… là:',
        options: [
          'KẾT QUẢ trước (sau 之所以), NGUYÊN NHÂN sau (sau 是因为)',
          'NGUYÊN NHÂN trước, KẾT QUẢ sau',
          'MỤC ĐÍCH trước, ĐIỀU KIỆN sau',
          'GIẢ THIẾT trước, NHƯỢNG BỘ sau',
        ],
        correctIndex: 0,
        explanationVi:
          '之所以 + Kết quả，是因为 + Nguyên nhân ("Sở dĩ [kết quả], là bởi vì [nguyên nhân]").',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-03-2',
        promptVi: 'Thành ngữ 归根结底 (guīgēnjiédǐ) dùng để làm gì trong đoạn nghị luận?',
        options: [
          'Tổng kết lại bản chất cốt lõi nhất của vấn đề ("suy cho cùng, rốt cuộc thì")',
          'Mở đầu một câu chuyện cổ tích',
          'Từ chối một lời mời',
          'So sánh hai con số',
        ],
        correctIndex: 0,
        explanationVi:
          '归根结底 đưa lập luận về nguyên nhân/bản chất căn bản nhất.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-03-3',
        promptVi: 'Chọn liên từ chỉ MỤC ĐÍCH TÍCH CỰC ("để thuận tiện cho...") trong văn viết:',
        sentenceZh: '请提前提交材料，______ 工作人员统一审核。',
        options: ['以便', '以免', '未免', '固然'],
        correctIndex: 0,
        explanationVi:
          '以便 ("để, nhằm thuận tiện cho") đứng trước mục đích tích cực; đối lập với 以免 (để tránh điều xấu).',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-03-4',
        promptVi: 'Hoàn thành câu "Sở dĩ dự án thành công là nhờ cả nhóm đồng lòng":',
        sentenceZh: '项目 ______ 成功，______ 全队齐心协力。',
        options: [
          '之所以……是因为……',
          '固然……但……',
          '与其说……倒不如说……',
          '未必……未免……',
        ],
        correctIndex: 0,
        explanationVi:
          '之所以……是因为…… nhấn mạnh mối quan hệ nhân quả sắc nét ở trình độ cao cấp.',
        grammarId: 'g-hsk7-05',
      },
    ],
  },

  // =========================================================================
  // HSK 8 — 3 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 8)
  // =========================================================================
  {
    id: 'course-hsk8-01',
    level: 8,
    lessonNumber: 1,
    titleZh: '城市治理与长远眼光',
    titlePinyin: 'Chéngshì zhìlǐ yǔ chángyuǎn yǎnguāng',
    titleVi: 'Quản trị đô thị & Tầm nhìn dài hạn',
    summaryVi:
      'Dùng cấu trúc nhượng bộ cao cấp 诚然……但是…… và bóc tách sự thật ẩn giấu với 殊不知.',
    vocabIds: [
      'hsk30-8-117', // 简化
      'hsk30-8-1741', // 审批
      'hsk30-8-523', // 空前
      'hsk30-8-1161', // 攀升
      'hsk30-8-1509', // 缺口
      'hsk30-8-407', // 据此
      'hsk30-8-1103', // 拟定
      'hsk30-8-1567', // 日后
    ],
    grammarIds: ['g-hsk8-01', 'g-hsk8-02'],
    dialogue: [
      {
        speaker: '规划师',
        zh: '近年来城市人口空前攀升，公共交通缺口日益明显，我们已据此拟定新方案。',
        pinyin: 'Jìnnián lái chéngshì rénkǒu kōngqián pānshēng, gōnggòng jiāotōng quēkǒu rìyì míngxiǎn, wǒmen yǐ jùcǐ nǐdìng xīn fāngàn.',
        vi: 'Những năm gần đây dân số đô thị tăng vọt chưa từng có, khoảng trống giao thông công cộng ngày càng lộ rõ, chúng tôi đã căn cứ vào đó soạn thảo phương án mới.',
      },
      {
        speaker: '专家',
        zh: '简化审批流程诚然能加快建设进度，但是如果忽视生态承载力，日后隐患极大。',
        pinyin: 'Jiǎnhuà shěnpī liúchéng chéngrán néng jiākuài jiànshè jìndù, dànshì rúguǒ hūshì shēngtài chéngzàilì, rìhòu yǐnhuàn jídà.',
        vi: 'Đơn giản hóa quy trình phê duyệt quả thực có thể đẩy nhanh tiến độ xây dựng, nhưng nếu xem nhẹ sức chịu tải sinh thái thì hậu họa về sau rất lớn.',
      },
      {
        speaker: '规划师',
        zh: '很多人只看到高楼大厦带来的繁华，殊不知地下管网和排水系统才是城市的生命线。',
        pinyin: 'Hěnduō rén zhǐ kàndào gāolóu dàshà dàilái de fánhuá, shūbùzhī dìxià guǎnwǎng hé páishuǐ xìtǒng cái shì chéngshì de shēngmìngxiàn.',
        vi: 'Nhiều người chỉ thấy sự phồn hoa do nhà cao tầng mang lại, nào ngờ hệ thống đường ống ngầm và thoát nước mới là mạch sống của đô thị.',
      },
      {
        speaker: '专家',
        zh: '说得太透彻了！前期投入诚然耗资不菲，但是从长远看却能避免更大损失。',
        pinyin: 'Shuō de tài tòuchè le! Qiánqī tóurù chéngrán hàozī bùfěi, dànshì cóng chángyuǎn kàn què néng bìmiǎn gèng dà sǔnshī.',
        vi: 'Nói quá thấu đáo! Đầu tư ban đầu quả thực tốn kém không nhỏ, nhưng xét về lâu dài lại tránh được tổn thất lớn hơn nhiều.',
      },
      {
        speaker: '规划师',
        zh: '我们会把您的建议纳入修订稿，力争兼顾效率与可持续发展。',
        pinyin: 'Wǒmen huì bǎ nín de jiànyì nàrù xiūdìnggǎo, lìzhēng jiāngù xiàolǜ yǔ kěchíxù fāzhǎn.',
        vi: 'Chúng tôi sẽ đưa kiến nghị của giáo sư vào bản chỉnh sửa, phấn đấu hài hòa giữa hiệu suất và phát triển bền vững.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-01-1',
        promptVi: 'Động từ/liên từ 殊不知 (shūbùzhī) dùng để diễn đạt sắc thái nào?',
        options: [
          'Chuyển ngoặt sắc bén, chỉ ra một sự thật quan trọng mà người khác hoàn toàn không hay biết ("nào ngờ, đâu biết rằng")',
          'Khẳng định điều ai cũng biết rõ',
          'Đưa ra lời khuyên nhẹ nhàng',
          'Liệt kê các ví dụ tương đồng',
        ],
        correctIndex: 0,
        explanationVi:
          '殊不知 đứng đầu vế chuyển ý để vạch ra thực tế trái ngược với nhận thức nông cạn ở vế trước.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-01-2',
        promptVi: 'Hoàn thành câu nghị luận trang trọng "Kinh nghiệm quả thực quý giá, nhưng tư duy đổi mới càng then chốt":',
        sentenceZh: '经验 ______ 宝贵，______ 创新思维更为关键。',
        options: [
          '诚然……但是……',
          '殊不知……因此……',
          '倘若……无非……',
          '况且……并非……',
        ],
        correctIndex: 0,
        explanationVi:
          '诚然……但是…… là cấu trúc nhượng bộ trang trọng ở văn viết cao cấp (tương đương 固然……但……).',
        grammarId: 'g-hsk8-01',
      },
      {
        id: 'q-hsk8-01-3',
        promptVi: 'Chọn câu dùng 殊不知 ĐÚNG văn cảnh:',
        options: [
          '大家以为他轻而易举就成功了，殊不知他背后付出了十年汗水。',
          '殊不知明天天气很好，我们去爬山吧。',
          '他殊不知喜欢喝茶，也喜欢喝咖啡。',
          '因为殊不知下雨，所以没带伞。',
        ],
        correctIndex: 0,
        explanationVi:
          '殊不知 nối giữa nhận thức sai/phiến diện ở vế 1 và sự thật bất ngờ ở vế 2.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-01-4',
        promptVi: 'Từ nào có sắc thái văn viết cao cấp gần nghĩa nhất với 诚然?',
        options: ['固然', '未必', '以免', '反而'],
        correctIndex: 0,
        explanationVi:
          '诚然 và 固然 đều thừa nhận mặt đúng của vế trước rồi chuyển trọng tâm sang vế sau.',
        grammarId: 'g-hsk8-01',
      },
    ],
  },
  {
    id: 'course-hsk8-02',
    level: 8,
    lessonNumber: 2,
    titleZh: '职场突破与清醒认知',
    titlePinyin: 'Zhíchǎng tūpò yǔ qīngxǐng rènzhī',
    titleVi: 'Bứt phá sự nghiệp & Nhận thức tỉnh táo',
    summaryVi:
      'Bổ sung luận cứ tăng tiến với 况且 / 更何况 và bác bỏ hiểu lầm bằng 并非……而是…… / 无非.',
    vocabIds: [
      'hsk30-8-233', // 竭尽全力
      'hsk30-8-1799', // 十字路口
      'hsk30-8-697', // 力争
      'hsk30-8-1335', // 恰到好处
      'hsk30-8-1219', // 偏向
      'hsk30-8-349', // 敬重
      'hsk30-8-001', // 极少数
      'hsk30-8-175', // 焦急
    ],
    grammarIds: ['g-hsk8-03', 'g-hsk8-04'],
    dialogue: [
      {
        speaker: '导师',
        zh: '站在职业发展的十字路口，感到焦急很正常，但千万别盲目跟风。',
        pinyin: 'Zhàn zài zhíyè fāzhǎn de shízìlùkǒu, gǎndào jiāojí hěn zhèngcháng, dàn qiānwàn bié mángmù gēnfēng.',
        vi: 'Đứng ở ngã tư đường phát triển sự nghiệp, cảm thấy lo lắng là bình thường, nhưng tuyệt đối đừng hùa theo mù quáng.',
      },
      {
        speaker: '学员',
        zh: '我之所以想转行，并非厌倦了现在的团队，而是希望在更广阔的领域竭尽全力。',
        pinyin: 'Wǒ zhīsuǒyǐ xiǎng zhuǎnháng, bìngfēi yànjuàn le xiànzài de tuánduì, érshì xīwàng zài gèng guǎngkuò de lǐngyù jiéjìnquánlì.',
        vi: 'Em sở dĩ muốn chuyển ngành không phải vì chán đội ngũ hiện tại, mà là muốn dốc hết sức mình ở một lĩnh vực rộng mở hơn.',
      },
      {
        speaker: '导师',
        zh: '心态摆得恰到好处！况且你已有扎实的跨界背景，更何况新行业正急需复合型人才。',
        pinyin: 'Xīntài bǎi de qiàdàohǎochù! Kuàngqiě nǐ yǐ yǒu zhāshi de kuàjiè bèijǐng, gèng hékuàng xīn hángyè zhèng jíxū fùhéxíng réncái.',
        vi: 'Tâm thế đặt rất vừa vặn! Huống hồ em đã có nền tảng liên ngành vững chắc, huống chi ngành mới đang rất khát nhân tài đa năng.',
      },
      {
        speaker: '学员',
        zh: '其实我最大的顾虑无非是初期收入会有所波动。',
        pinyin: 'Qíshí wǒ zuìdà de gùlǜ wúfēi shì chūqī shōurù huì yǒusuǒ bōdòng.',
        vi: 'Thực ra nỗi lo lớn nhất của em chẳng qua chỉ là thu nhập giai đoạn đầu có chút biến động.',
      },
      {
        speaker: '导师',
        zh: '能看清核心矛盾的只是极少数人。你既然想透了，就放手去力争突破吧！',
        pinyin: 'Néng kànqīng héxīn máodùn de zhǐshì jíshǎoshù rén. Nǐ jìrán xiǎngtòu le, jiù fàngshǒu qù lìzhēng tūpò ba!',
        vi: 'Người nhìn thấu mâu thuẫn cốt lõi chỉ là số rất ít. Em đã nghĩ thông suốt rồi thì cứ mạnh dạn phấn đấu bứt phá đi!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-02-1',
        promptVi: 'Cấu trúc 并非 A，而是 B dùng để làm gì?',
        options: [
          'Phủ định dứt khoát nhận định sai A và khẳng định sự thật B (trang trọng hơn 不是……而是……)',
          'So sánh mức độ cao thấp giữa A và B',
          'Nêu hai lựa chọn đều đúng',
          'Đặt điều kiện giả thiết',
        ],
        correctIndex: 0,
        explanationVi:
          '并非……而是…… = "hoàn toàn không phải A, mà chính là B".',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-02-2',
        promptVi: 'Phó từ 无非 (wúfēi) trong "他这么做无非是想引起注意" có nghĩa là gì?',
        options: [
          'Chẳng qua chỉ là, không ngoài mục đích là',
          'Tuyệt đối không phải là',
          'Hơn thế nữa là',
          'Trái ngược hoàn toàn với',
        ],
        correctIndex: 0,
        explanationVi:
          '无非 thu hẹp nguyên nhân/mục đích vào phạm vi đơn giản nhất ("chẳng qua chỉ là").',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-02-3',
        promptVi: 'Điền liên từ bổ sung thêm lý do thuyết phục hơn ("Huống hồ đường xa, huống chi trời lại đang mưa"):',
        sentenceZh: '今天路本来就远，______ 外面还下着大雨。',
        options: ['况且', '无非', '并非', '诚然'],
        correctIndex: 0,
        explanationVi:
          '况且 / 更何况 bổ sung thêm một luận cứ mạnh hơn để củng cố kết luận trước đó.',
        grammarId: 'g-hsk8-03',
      },
      {
        id: 'q-hsk8-02-4',
        promptVi: 'Hoàn thành câu bác bỏ hiểu lầm:',
        sentenceZh: '成功 ______ 偶然，______ 长期积累的结果。',
        options: [
          '并非……而是……',
          '况且……更何况……',
          '诚然……殊不知……',
          '无非……而已……',
        ],
        correctIndex: 0,
        explanationVi:
          '并非偶然，而是长期积累的结果 ("Thành công không phải ngẫu nhiên, mà là kết quả tích lũy lâu dài").',
        grammarId: 'g-hsk8-04',
      },
    ],
  },
  {
    id: 'course-hsk8-03',
    level: 8,
    lessonNumber: 3,
    titleZh: '传统节日与现代传承',
    titlePinyin: 'Chuántǒng jiérì yǔ xiàndài chuánchéng',
    titleVi: 'Lễ hội truyền thống & Kế thừa hiện đại',
    summaryVi:
      'Đặt giả thiết văn viết trang trọng với 倘若 / 假使……则…… và phân tích quan hệ tương hỗ bằng 相辅相成 / 密不可分.',
    vocabIds: [
      'hsk30-8-929', // 每逢
      'hsk30-8-813', // 龙舟
      'hsk30-8-1625', // 扫墓
      'hsk30-8-1277', // 朴实
      'hsk30-8-1451', // 情调
      'hsk30-8-1393', // 抢眼
      'hsk30-8-1045', // 目瞪口呆
      'hsk30-8-581', // 宽松
    ],
    grammarIds: ['g-hsk8-05', 'g-hsk8-06'],
    dialogue: [
      {
        speaker: '文化学者',
        zh: '每逢端午赛龙舟或清明扫墓，传统习俗总能唤起人们内心最朴实的情感。',
        pinyin: 'Měiféng Duānwǔ sài lóngzhōu huò Qīngmíng sǎomù, chuántǒng xísú zǒng néng huànqǐ rénmen nèixīn zuì pǔshí de qínggǎn.',
        vi: 'Mỗi dịp đua thuyền rồng Tết Đoan Ngọ hay tảo mộ Thanh Minh, phong tục truyền thống luôn khơi dậy tình cảm mộc mạc nhất trong lòng người.',
      },
      {
        speaker: '设计师',
        zh: '确实如此！倘若我们只是一味照搬旧形式，则很难吸引年轻群体的目光。',
        pinyin: 'Quèshí rúcǐ! Tǎngruò wǒmen zhǐshì yíwèi zhàobān jiù xíngshì, zé hěn nán xīyǐn niánqīng qúntǐ de mùguāng.',
        vi: 'Quả đúng như vậy! Giả sử chúng ta chỉ rập khuôn hình thức cũ thì rất khó thu hút ánh nhìn của giới trẻ.',
      },
      {
        speaker: '文化学者',
        zh: '说得好！文化底蕴与现代创意相辅相成，二者密不可分。',
        pinyin: 'Shuō de hǎo! Wénhuà dǐyùn yǔ xiàndài chuàngyì xiāngfǔxiāngchéng, èrzhě mìbùkěfēn.',
        vi: 'Nói hay lắm! Chiều sâu văn hóa và sáng tạo hiện đại bổ trợ lẫn nhau, hai yếu tố không thể tách rời.',
      },
      {
        speaker: '设计师',
        zh: '去年我们设计的国风文创在展会上非常抢眼，不少外国游客看得目瞪口呆。',
        pinyin: 'Qùnián wǒmen shèjì de guófēng wénchuàng zài zhǎnhuì shàng fēicháng qiǎngyǎn, bùshǎo wàiguó yóukè kàn de mùdèngkǒudāi.',
        vi: 'Năm ngoái sản phẩm văn hóa sáng tạo phong cách cổ điển chúng tôi thiết kế cực kỳ bắt mắt tại triển lãm, nhiều du khách nước ngoài xem đến ngỡ ngàng.',
      },
      {
        speaker: '文化学者',
        zh: '假使更多年轻人愿意在宽松包容的氛围中参与创新，传统文化的生命力必将绵延不绝。',
        pinyin: 'Jiǎshǐ gèng duō niánqīngrén yuànyì zài kuānsōng bāoróng de fēnwéi zhōng cānyù chuàngxīn, chuántǒng wénhuà de shēngmìnglì bìjiāng miányánbùjué.',
        vi: 'Giả sử càng nhiều bạn trẻ sẵn sàng tham gia sáng tạo trong bầu không khí cởi mở bao dung, sức sống của văn hóa truyền thống ắt sẽ trường tồn bất tận.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-03-1',
        promptVi: 'Cặp liên từ văn viết 倘若 / 假使……，则…… tương đương với cấu trúc nào ở khẩu ngữ?',
        options: [
          '如果……，就……',
          '虽然……，但是……',
          '因为……，所以……',
          '不仅……，而且……',
        ],
        correctIndex: 0,
        explanationVi:
          '倘若 / 假使 ("giả sử, nếu như") kết hợp 则 ("thì") là phiên bản văn viết trang trọng của 如果……就…….',
        grammarId: 'g-hsk8-05',
      },
      {
        id: 'q-hsk8-03-2',
        promptVi: 'Thành ngữ 相辅相成 (xiāngfǔxiāngchéng) biểu thị quan hệ gì giữa hai sự vật?',
        options: [
          'Hỗ trợ, bổ sung cho nhau để cùng hoàn thiện và phát triển',
          'Đối lập gay gắt, loại trừ lẫn nhau',
          'Thay thế hoàn toàn cái cũ bằng cái mới',
          'Không liên quan gì đến nhau',
        ],
        correctIndex: 0,
        explanationVi:
          '相辅相成 = "tương hỗ bổ trợ, cùng nhau làm nên thành công".',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-03-3',
        promptVi: 'Hoàn thành câu "Lý thuyết và thực tiễn gắn bó chặt chẽ không thể tách rời":',
        sentenceZh: '理论与实践 ______ 。',
        options: ['密不可分', '殊不知', '无非如此', '目瞪口呆'],
        correctIndex: 0,
        explanationVi:
          '密不可分 = "khăng khít không thể tách rời", rất hay dùng trong bài luận HSK 8–9.',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-03-4',
        promptVi: 'Điền cặp từ giả thiết trang trọng đúng:',
        sentenceZh: '______ 忽视基础研究，______ 难以实现核心突破。',
        options: [
          '倘若……则……',
          '并非……则……',
          '况且……则……',
          '诚然……则……',
        ],
        correctIndex: 0,
        explanationVi:
          '倘若 + giả thiết，则 + hệ quả là cấu trúc chuẩn mực trong văn bản học thuật.',
        grammarId: 'g-hsk8-05',
      },
    ],
  },

  // =========================================================================
  // HSK 9 — 3 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 9)
  // =========================================================================
  {
    id: 'course-hsk9-01',
    level: 9,
    lessonNumber: 1,
    titleZh: '思辨之道与文明对话',
    titlePinyin: 'Sībiàn zhī dào yǔ wénmíng duìhuà',
    titleVi: 'Nghệ thuật tư duy phản biện & Đối thoại văn minh',
    summaryVi:
      'Làm chủ câu phản vấn trang trọng 岂非 / 岂能 và phép phân loại / đối lập sắc sảo 抑或 / 反之.',
    vocabIds: [
      'hsk30-9-059', // 束缚
      'hsk30-9-639', // 吸纳
      'hsk30-9-813', // 携手
      'hsk30-9-1219', // 引入
      'hsk30-9-291', // 提议
      'hsk30-9-1393', // 阅历
      'hsk30-9-1741', // 转折
      'hsk30-9-1683', // 周密
    ],
    grammarIds: ['g-hsk9-01', 'g-hsk9-02'],
    dialogue: [
      {
        speaker: '主讲人',
        zh: '面对全球化带来的历史转折，我们应选择封闭自守，抑或携手吸纳多元智慧？',
        pinyin: 'Miànduì quánqiúhuà dàilái de lìshǐ zhuǎnzhé, wǒmen yīng xuǎnzé fēngbì zìshǒu, yìhuò xiéshǒu xīnà duōyuán zhìhuì?',
        vi: 'Trước bước ngoặt lịch sử do toàn cầu hóa mang lại, chúng ta nên chọn khép kín cố thủ, hay là bắt tay tiếp thu trí tuệ đa nguyên?',
      },
      {
        speaker: '学者',
        zh: '若固步自封、拒绝引入新思想，岂非自设束缚？文明唯有交流互鉴方能生生不息。',
        pinyin: 'Ruò gùbùzìfēng, jùjué yǐnrù xīn sīxiǎng, qǐfēi zìshè shùfù? Wénmíng wéiyǒu jiāoliú hùjiàn fāngnéng shēngshēngbùxī.',
        vi: 'Nếu bảo thủ khép kín, từ chối tiếp nhận tư tưởng mới, chẳng phải là tự trói buộc mình sao? Văn minh chỉ có giao lưu học hỏi lẫn nhau mới có thể sinh sôi bất tận.',
      },
      {
        speaker: '主讲人',
        zh: '您提议建立跨文化研究机制，方案构思十分周密。缺乏阅历与视野，岂能洞悉复杂格局？',
        pinyin: 'Nín tíyì jiànlì kuàwénhuà yánjiū jīzhì, fāngàn gòusī shífēn zhōumì. Quēfá yuèlì yǔ shìyě, qǐnéng dòngxī fùzá géjú?',
        vi: 'Giáo sư đề xuất thiết lập cơ chế nghiên cứu liên văn hóa, phương án bố cục vô cùng chặt chẽ. Thiếu trải nghiệm và tầm nhìn thì làm sao thấu hiểu nổi cục diện phức tạp?',
      },
      {
        speaker: '学者',
        zh: '尊重差异则对话顺畅，反之，若以偏概全、傲慢轻视，误解只会愈演愈烈。',
        pinyin: 'Zūnzhòng chāyì zé duìhuà shùnchàng, fǎnzhī, ruò yǐpiāngàiquán, àomàn qīngshì, wùjiě zhǐ huì yùyǎnyùliè.',
        vi: 'Tôn trọng khác biệt thì đối thoại suôn sẻ; trái lại, nếu vơ đũa cả nắm, kiêu ngạo coi thường thì hiểu lầm chỉ ngày càng trầm trọng.',
      },
      {
        speaker: '主讲人',
        zh: '今天的思想碰撞令人豁然开朗，开放包容才是通往未来的正道！',
        pinyin: 'Jīntiān de sīxiǎng pèngzhuàng lìng rén huòránkāilǎng, kāifàng bāoróng cái shì tōngwǎng wèilái de zhèngdào!',
        vi: 'Cuộc giao thoa tư tưởng hôm nay khiến người nghe bừng tỉnh, cởi mở bao dung mới là con đường chính đạo hướng tới tương lai!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-01-1',
        promptVi: 'Câu phản vấn văn viết "如此良机，岂能错过？" có ý nghĩa tương đương với:',
        options: [
          'Cơ hội tốt như thế này, tuyệt đối không thể bỏ lỡ!',
          'Cơ hội này có nên bỏ lỡ không?',
          'Chắc chắn đã bỏ lỡ cơ hội rồi',
          'Không cần quan tâm đến cơ hội này',
        ],
        correctIndex: 0,
        explanationVi:
          '岂能 ("lẽ nào có thể") là câu hỏi tu từ mang nghĩa phủ định mạnh mẽ ("tuyệt đối không thể").',
        grammarId: 'g-hsk9-01',
      },
      {
        id: 'q-hsk9-01-2',
        promptVi: 'Liên từ lựa chọn văn viết 抑或 (yìhuò) tương đương với từ nào?',
        options: ['还是 / 或者', '但是', '因为', '不仅'],
        correctIndex: 0,
        explanationVi:
          '抑或 = "hay là, hoặc là", thường dùng trong văn nghị luận, báo chí, học thuật cao cấp.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-01-3',
        promptVi: 'Từ 反之 (fǎnzhī) đứng đầu vế câu thứ hai có tác dụng gì?',
        options: [
          'Nêu tình huống/kết quả đối lập ngược lại ("trái lại, ngược lại")',
          'Bổ sung ví dụ cùng chiều',
          'Hỏi tu từ chất vấn',
          'Khẳng định điều hiển nhiên',
        ],
        correctIndex: 0,
        explanationVi:
          '反之 = "ngược lại, trái lại", cô đọng và sắc bén trong lập luận tương phản.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-01-4',
        promptVi: 'Điền từ phản vấn mang nghĩa "chẳng phải là... sao?":',
        sentenceZh: '半途而废，______ 前功尽弃？',
        options: ['岂非', '抑或', '反之', '纵然'],
        correctIndex: 0,
        explanationVi:
          '岂非 (= 难道不是) mang nghĩa khẳng định mạnh qua hình thức phản vấn ("chẳng phải là công cốc sao!").',
        grammarId: 'g-hsk9-01',
      },
    ],
  },
  {
    id: 'course-hsk9-02',
    level: 9,
    lessonNumber: 2,
    titleZh: '逆境坚守与时代担当',
    titlePinyin: 'Nìjìng jiānshǒu yǔ shídài dāndāng',
    titleVi: 'Kiên định trong nghịch cảnh & Trách nhiệm thời đại',
    summaryVi:
      'Vận dụng cấu trúc nhượng bộ văn ngôn 纵然 / 纵使……亦…… và cấu trúc bị động cổ điển 为……所…….',
    vocabIds: [
      'hsk30-9-1451', // 扎根
      'hsk30-9-1277', // 优异
      'hsk30-9-1335', // 予以
      'hsk30-9-1103', // 一度
      'hsk30-9-871', // 形影不离
      'hsk30-9-1045', // 洋溢
      'hsk30-9-1799', // 自私自利
      'hsk30-9-523', // 唯
    ],
    grammarIds: ['g-hsk9-03', 'g-hsk9-04'],
    dialogue: [
      {
        speaker: '主持人',
        zh: '林教授扎根偏远山区二十年，您培养的学生取得了优异成绩，令人由衷敬佩！',
        pinyin: 'Lín jiàoshòu zhāgēn piānyuǎn shānqū èrshí nián, nín péiyǎng de xuésheng qǔdé le yōuyì chéngjì, lìng rén yóuzhōng jìngpèi!',
        vi: 'Giáo sư Lâm cắm rễ ở vùng núi hẻo lánh suốt 20 năm, học trò thầy đào tạo đạt thành tích xuất sắc, thật đáng kính phục từ tận đáy lòng!',
      },
      {
        speaker: '林教授',
        zh: '不敢当。创业初期一度非常艰难，纵然条件简陋，我们亦未曾动摇初心。',
        pinyin: 'Bùgǎndāng. Chuàngyè chūqī yídù fēicháng jiānnán, zòngrán tiáojiàn jiǎnlòu, wǒmen yì wèicéng dòngyáo chūxīn.',
        vi: 'Không dám nhận. Giai đoạn đầu từng có lúc vô cùng gian nan, dẫu điều kiện thiếu thốn nhưng chúng tôi cũng chưa từng lung lay tâm nguyện ban đầu.',
      },
      {
        speaker: '主持人',
        zh: '您这种无私奉献的精神，早已为社会各界所赞誉，官方也予以高度评价。',
        pinyin: 'Nín zhè zhǒng wúsī fèngxiàn de jīngshén, zǎoyǐ wéi shèhuì gèjiè suǒ zànyù, guānfāng yě yǔyǐ gāodù píngjià.',
        vi: 'Tinh thần cống hiến vô tư của thầy từ lâu đã được mọi tầng lớp xã hội ca ngợi, phía chính quyền cũng dành sự đánh giá rất cao.',
      },
      {
        speaker: '林教授',
        zh: '一个人若只顾自私自利，终究难成大器；唯有心怀大爱，生命才能洋溢光彩。',
        pinyin: 'Yí gè rén ruò zhǐgù zìsīzìlì, zhōngjiū nánchéng dàqì; wéiyǒu xīnhuái dàài, shēngmìng cái néng yángyì guāngcǎi.',
        vi: 'Một người nếu chỉ biết ích kỷ tư lợi thì rốt cuộc khó làm nên việc lớn; chỉ khi mang trong tim tình yêu lớn thì cuộc đời mới rạng ngời ánh sáng.',
      },
      {
        speaker: '主持人',
        zh: '纵使前路仍有风浪，相信这份信念也会永远与年轻一代形影不离！',
        pinyin: 'Zòngshǐ qiánlù réng yǒu fēnglàng, xiāngxìn zhè fèn xìnniàn yě huì yǒngyuǎn yǔ niánqīng yídài xíngyǐngbùlí!',
        vi: 'Dẫu chặng đường phía trước vẫn còn sóng gió, tin rằng niềm tin này sẽ mãi song hành không rời cùng thế hệ trẻ!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-02-1',
        promptVi: 'Cấu trúc bị động cổ điển 为 A 所 B trong "这部作品广为读者所喜爱" mang nghĩa gì?',
        options: [
          'Tác phẩm này được đông đảo độc giả yêu thích',
          'Tác phẩm này viết vì độc giả',
          'Độc giả không thích tác phẩm này',
          'Tác phẩm này thay thế độc giả',
        ],
        correctIndex: 0,
        explanationVi:
          '为 + Tác nhân + 所 + Động từ là cấu trúc bị động trang trọng có nguồn gốc văn ngôn ("được/bị A làm B").',
        grammarId: 'g-hsk9-04',
      },
      {
        id: 'q-hsk9-02-2',
        promptVi: 'Cấu trúc 纵然 / 纵使……，亦…… tương đương với cấu trúc nào ở HSK 4?',
        options: [
          '即使……，也……',
          '因为……，所以……',
          '只要……，就……',
          '既然……，就……',
        ],
        correctIndex: 0,
        explanationVi:
          '纵然 / 纵使 = "dẫu cho, cho dù", 亦 = "cũng", mang âm hưởng trang trọng, hào sảng.',
        grammarId: 'g-hsk9-03',
      },
      {
        id: 'q-hsk9-02-3',
        promptVi: 'Hoàn thành câu bị động trang trọng "Hành động đó bị mọi người coi thường":',
        sentenceZh: '这种自私的行为必将 ______ 众人 ______ 不齿。',
        options: ['为……所……', '纵然……亦……', '岂非……所……', '抑或……为……'],
        correctIndex: 0,
        explanationVi:
          '为众人所不齿 = "bị mọi người khinh bỉ/coi thường" (cấu trúc 为……所…… chuẩn xác).',
        grammarId: 'g-hsk9-04',
      },
      {
        id: 'q-hsk9-02-4',
        promptVi: 'Hoàn thành câu nhượng bộ cao cấp:',
        sentenceZh: '______ 前路坎坷，我们 ______ 要勇往直前。',
        options: [
          '纵使……亦……',
          '为……所……',
          '岂能……亦……',
          '反之……亦……',
        ],
        correctIndex: 0,
        explanationVi:
          '纵使……亦…… thể hiện ý chí bất khuất trước giả thiết khó khăn.',
        grammarId: 'g-hsk9-03',
      },
    ],
  },
  {
    id: 'course-hsk9-03',
    level: 9,
    lessonNumber: 3,
    titleZh: '经济转型与未来大势',
    titlePinyin: 'Jīngjì zhuǎnxíng yǔ wèilái dàshì',
    titleVi: 'Chuyển đổi kinh tế & Xu thế tương lai',
    summaryVi:
      'Khẳng định xu thế tất yếu với 势必 / 毋庸置疑 và vận dụng tinh tế hư từ văn ngôn 之 / 乃 trong văn viết hiện đại.',
    vocabIds: [
      'hsk30-9-001', // 收支
      'hsk30-9-1161', // 移交
      'hsk30-9-349', // 通告
      'hsk30-9-1625', // 制品
      'hsk30-9-233', // 谈不上
      'hsk30-9-117', // 顺心
      'hsk30-9-1567', // 整洁
      'hsk30-9-697', // 下意识
    ],
    grammarIds: ['g-hsk9-05', 'g-hsk9-06'],
    dialogue: [
      {
        speaker: '经济学家',
        zh: '绿色低碳转型乃时代大势所趋，传统高耗能制品势必面临深度洗牌。',
        pinyin: 'Lǜsè dītàn zhuǎnxíng nǎi shídài dàshìsuǒqū, chuántǒng gāohàonéng zhìpǐn shìbì miànlín shēndù xǐpái.',
        vi: 'Chuyển đổi xanh ít carbon chính là xu thế tất yếu của thời đại, các sản phẩm tiêu hao năng lượng cao truyền thống ắt sẽ phải đối mặt với cuộc thanh lọc sâu sắc.',
      },
      {
        speaker: '企业代表',
        zh: '这一点毋庸置疑。我们近期发布通告，正将旧产线逐步移交升级，同时优化财政收支。',
        pinyin: 'Zhè yìdiǎn wúyōngzhìyí. Wǒmen jìnqī fābù tōnggào, zhèng jiāng jiù chǎnxiàn zhúbù yíjiāo shēngjí, tóngshí yōuhuà cáizhèng shōuzhī.',
        vi: 'Điều này không còn gì phải nghi ngờ. Gần đây chúng tôi đã ra thông báo, đang từng bước bàn giao nâng cấp dây chuyền cũ, đồng thời tối ưu thu chi tài chính.',
      },
      {
        speaker: '经济学家',
        zh: '转型之初往往谈不上事事顺心，但革新之举关乎企业长远兴衰。',
        pinyin: 'Zhuǎnxíng zhī chū wǎngwǎng tánbushàng shìshì shùnxīn, dàn géxīn zhī jǔ guānhū qǐyè chángyuǎn xīngshuāi.',
        vi: 'Buổi đầu chuyển đổi thường chưa thể nói là mọi việc đều thuận buồm xuôi gió, nhưng bước đi cải cách liên quan đến sự hưng suy lâu dài của doanh nghiệp.',
      },
      {
        speaker: '企业代表',
        zh: '过去很多管理层下意识依赖老经验，如今大家才明白，居安思危乃立身之本。',
        pinyin: 'Guòqù hěnduō guǎnlǐcéng xiàyìshí yīlài lǎo jīngyàn, rújīn dàjiā cái míngbai, jūānsīwēi nǎi lìshēn zhī běn.',
        vi: 'Trước đây nhiều lãnh đạo theo tiềm thức dựa vào kinh nghiệm cũ, nay mọi người mới hiểu rằng lo xa lúc an bình mới là gốc rễ để đứng vững.',
      },
      {
        speaker: '经济学家',
        zh: '只要坚持技术革新与精细管理，贵司未来发展势必迈上新台阶！',
        pinyin: 'Zhǐyào jiānchí jìshù géxīn yǔ jīngxì guǎnlǐ, guìsī wèilái fāzhǎn shìbì mài shàng xīn táijiē!',
        vi: 'Chỉ cần kiên trì đổi mới công nghệ và quản trị tinh gọn, sự phát triển tương lai của quý công ty ắt sẽ bước lên tầm cao mới!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-03-1',
        promptVi: 'Phó từ 势必 (shìbì) biểu thị sắc thái gì?',
        options: [
          'Dựa trên xu thế khách quan, chắc chắn/tất yếu sẽ dẫn đến kết quả đó ("ắt sẽ, nhất định sẽ")',
          'Có thể xảy ra hoặc không',
          'Hoàn toàn không thể xảy ra',
          'Đã xảy ra từ rất lâu',
        ],
        correctIndex: 0,
        explanationVi:
          '势必 dự báo kết quả tất yếu theo đà phát triển của tình thế ("ắt sẽ").',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-03-2',
        promptVi: 'Thành ngữ 毋庸置疑 (wúyōngzhìyí) có nghĩa là gì?',
        options: [
          'Không cần phải nghi ngờ gì nữa (hiển nhiên, chắc chắn tuyệt đối)',
          'Cần phải đặt câu hỏi nghi vấn',
          'Chưa thể đưa ra kết luận',
          'Không liên quan đến vấn đề đang bàn',
        ],
        correctIndex: 0,
        explanationVi:
          '毋庸 (không cần) + 置疑 (nghi ngờ) = "hiển nhiên không thể bàn cãi".',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-03-3',
        promptVi: 'Trong câu "诚信乃立身之本", hai hư từ văn ngôn 乃 và 之 lần lượt tương đương với:',
        options: [
          '乃 = 是 (chính là), 之 = 的 (của)',
          '乃 = 不 (không), 之 = 了 (rồi)',
          '乃 = 也 (cũng), 之 = 吗 (không?)',
          '乃 = 把 (đem), 之 = 被 (bị)',
        ],
        correctIndex: 0,
        explanationVi:
          '乃 = 是 (mang tính khẳng định trang trọng), 之 = 的 (nối định ngữ trong cụm từ 4 chữ hoặc văn viết cổ điển).',
        grammarId: 'g-hsk9-06',
      },
      {
        id: 'q-hsk9-03-4',
        promptVi: 'Chọn câu sử dụng 势必 ĐÚNG ngữ cảnh:',
        options: [
          '新政策出台后，市场格局势必发生深刻变化。',
          '我昨天势必去超市买了水果。',
          '你势必喜欢喝绿茶还是红茶？',
          '他势必已经睡了十个小时了。',
        ],
        correctIndex: 0,
        explanationVi:
          '势必 luôn dùng để dự báo xu thế tất yếu ở hiện tại/tương lai, không dùng cho hành động nhỏ đã qua.',
        grammarId: 'g-hsk9-05',
      },
    ],
  },
];

export function getCourseLessonsByLevel(level: HskLevel): CourseLesson[] {
  return COURSE_LESSONS.filter((l) => l.level === level).sort(
    (a, b) => a.lessonNumber - b.lessonNumber,
  );
}

export function getCourseLessonById(id: string): CourseLesson | undefined {
  return COURSE_LESSONS.find((l) => l.id === id);
}
