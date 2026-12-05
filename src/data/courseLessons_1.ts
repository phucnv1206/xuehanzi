import type { CourseLesson } from '../types';

export const COURSE_LESSONS_1: CourseLesson[] = [
  // =========================================================================
  // HSK 3.0 Cấp 1 — 15 Bài khóa theo lộ trình 《新HSK教程1》
  // =========================================================================
  {
    id: 'course-hsk1-01',
    level: 1,
    lessonNumber: 1,
    titleZh: 'AI小语，你好',
    titlePinyin: 'AI Xiǎoyǔ, nǐ hǎo',
    titleVi: 'Chào hỏi cơ bản',
    summaryVi:
      'Làm quen các câu chào hỏi, cảm ơn, xin lỗi và tạm biệt lịch sự trong giao tiếp hằng ngày cùng câu hỏi với 吗 và tính từ với 很.',
    vocabIds: [
      'hsk30-1-275', // 你
      'hsk30-1-140', // 好
      'hsk30-1-384', // 我
      'hsk30-1-278', // 您
      'hsk30-1-300', // 请
      'hsk30-1-383', // 问
      'hsk30-1-414', // 谢谢
      'hsk30-1-034', // 不客气
      'hsk30-1-095', // 对不起
      'hsk30-1-236', // 没关系
      'hsk30-1-460', // 再见
      'hsk30-1-148', // 很
    ],
    grammarIds: ['g-hsk1-02', 'g-hsk1-05'],
    dialogue: [
      {
        speaker: '李文',
        zh: 'AI小语，你好！',
        pinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
        vi: 'AI Tiểu Ngữ, xin chào!',
      },
      {
        speaker: 'AI小语',
        zh: '您好！欢迎使用AI小语。你今天好吗？',
        pinyin: 'Nín hǎo! Huānyíng shǐyòng AI Xiǎoyǔ. Nǐ jīntiān hǎo ma?',
        vi: 'Xin chào bạn! Chào mừng bạn sử dụng AI Tiểu Ngữ. Hôm nay bạn có khỏe không?',
      },
      {
        speaker: '李文',
        zh: '我很好，谢谢！请问，你能帮我学汉语吗？',
        pinyin: 'Wǒ hěn hǎo, xièxie! Qǐngwèn, nǐ néng bāng wǒ xué Hànyǔ ma?',
        vi: 'Mình rất khỏe, cảm ơn! Xin hỏi bạn có thể giúp mình học tiếng Trung không?',
      },
      {
        speaker: 'AI小语',
        zh: '当然可以，不客气！我们一起练习吧。',
        pinyin: 'Dāngrán kěyǐ, bú kèqi! Wǒmen yìqǐ liànxí ba.',
        vi: 'Tất nhiên là được, đừng khách sáo! Chúng ta cùng luyện tập nhé.',
      },
      {
        speaker: '李文',
        zh: '对不起，我刚才点错了。',
        pinyin: 'Duìbuqǐ, wǒ gāngcái diǎn cuò le.',
        vi: 'Xin lỗi, vừa nãy mình bấm nhầm rồi.',
      },
      {
        speaker: 'AI小语',
        zh: '没关系！慢慢来，明天再见！',
        pinyin: 'Méi guānxi! Mànmàn lái, míngtiān zàijiàn!',
        vi: 'Không sao đâu! Cứ từ từ nhé, hẹn gặp lại ngày mai!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-01-1',
        promptVi: 'Khi có người nói "谢谢！" với bạn, câu đáp lại tự nhiên nhất là:',
        options: ['对不起！', '不客气！', '再见！', '请问！'],
        correctIndex: 1,
        explanationVi:
          '不客气 (bú kèqi — đừng khách sáo) là câu đáp lại lịch sự cho 谢谢 (cảm ơn).',
        grammarId: 'g-hsk1-02',
      },
      {
        id: 'q-hsk1-01-2',
        promptVi: 'Chọn câu hỏi Có/Không đúng với trợ từ 吗:',
        options: ['你好吗？', '吗你好？', '你吗好？', '好你吗？'],
        correctIndex: 0,
        explanationVi:
          'Trợ từ nghi vấn 吗 luôn đặt ở CUỐI câu trần thuật: 你好吗？',
        grammarId: 'g-hsk1-02',
      },
      {
        id: 'q-hsk1-01-3',
        promptVi: 'Hoàn thành câu trả lời tự nhiên cho "你今天好吗？":',
        sentenceZh: '我 ______ 好，谢谢！',
        options: ['是', '很', '吗', '的'],
        correctIndex: 1,
        explanationVi:
          'Trước tính từ vị ngữ (好) trong câu khẳng định dùng phó từ 很, không dùng 是.',
        grammarId: 'g-hsk1-05',
      },
      {
        id: 'q-hsk1-01-4',
        promptVi: 'Câu nào dùng để đáp lại lời xin lỗi "对不起" (Xin lỗi)?',
        options: ['没关系', '谢谢你', '你很好', '再见'],
        correctIndex: 0,
        explanationVi:
          '没关系 (méi guānxi — không sao đâu) dùng để đáp lại 对不起.',
        grammarId: 'g-hsk1-05',
      },
    ],
  },
  {
    id: 'course-hsk1-02',
    level: 1,
    lessonNumber: 2,
    titleZh: '我叫李文',
    titlePinyin: 'Wǒ jiào Lǐ Wén',
    titleVi: 'Giới thiệu tên & quốc tịch',
    summaryVi:
      'Học cách giới thiệu tên, hỏi tên và quốc tịch bằng động từ 是, đại từ nghi vấn 什么/哪 và câu hỏi tỉnh lược 呢.',
    vocabIds: [
      'hsk30-1-176', // 叫
      'hsk30-1-331', // 什么
      'hsk30-1-249', // 名字
      'hsk30-1-340', // 是
      'hsk30-1-254', // 哪
      'hsk30-1-130', // 国
      'hsk30-1-309', // 人
      'hsk30-1-483', // 中国
      'hsk30-1-310', // 认识
      'hsk30-1-117', // 高兴
      'hsk30-1-303', // 请问
      'hsk30-1-273', // 呢
    ],
    grammarIds: ['g-hsk1-01', 'g-hsk1-04'],
    dialogue: [
      {
        speaker: '李文',
        zh: '你好！我叫李文。请问你叫什么名字？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Lǐ Wén. Qǐngwèn nǐ jiào shénme míngzi?',
        vi: 'Chào bạn! Mình tên là Lý Văn. Xin hỏi bạn tên là gì?',
      },
      {
        speaker: '安娜',
        zh: '你好！我叫安娜。你是中国人吗？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Ānnà. Nǐ shì Zhōngguórén ma?',
        vi: 'Chào bạn! Mình tên là Anna. Bạn là người Trung Quốc phải không?',
      },
      {
        speaker: '李文',
        zh: '是的，我是中国人。你呢？你是哪国人？',
        pinyin: 'Shì de, wǒ shì Zhōngguórén. Nǐ ne? Nǐ shì nǎ guó rén?',
        vi: 'Đúng vậy, mình là người Trung Quốc. Còn bạn? Bạn là người nước nào?',
      },
      {
        speaker: '安娜',
        zh: '我不是中国人，我是越南人。',
        pinyin: 'Wǒ bú shì Zhōngguórén, wǒ shì Yuènánrén.',
        vi: 'Mình không phải người Trung Quốc, mình là người Việt Nam.',
      },
      {
        speaker: '李文',
        zh: '很高兴认识你，安娜！',
        pinyin: 'Hěn gāoxìng rènshi nǐ, Ānnà!',
        vi: 'Rất vui được làm quen với bạn, Anna!',
      },
      {
        speaker: '安娜',
        zh: '认识你我也很高兴！',
        pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng!',
        vi: 'Làm quen với bạn mình cũng rất vui!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-02-1',
        promptVi: 'Chọn câu đúng để nói "Tôi không phải người Trung Quốc":',
        options: [
          '我不是中国人。',
          '我不中国人。',
          '我没有是中国人。',
          '我是没中国人。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định của động từ 是 là 不是 (bú shì), đặt trước danh từ chỉ quốc tịch.',
        grammarId: 'g-hsk1-01',
      },
      {
        id: 'q-hsk1-02-2',
        promptVi: 'Điền đại từ nghi vấn đúng để hỏi "Bạn tên là gì?":',
        sentenceZh: '你叫 ______ 名字？',
        options: ['哪', '什么', '吗', '呢'],
        correctIndex: 1,
        explanationVi:
          '什么 (shénme — cái gì) đặt trước 名字 để hỏi tên: 你叫什么名字？',
        grammarId: 'g-hsk1-04',
      },
      {
        id: 'q-hsk1-02-3',
        promptVi: 'Điền trợ từ thích hợp để hỏi lại "Còn bạn thì sao?":',
        sentenceZh: '我是越南人，你 ______ ？',
        options: ['吗', '的', '呢', '是'],
        correctIndex: 2,
        explanationVi:
          'Trợ từ 呢 đặt sau đại từ để tạo câu hỏi tỉnh lược dựa theo ngữ cảnh trước đó.',
        grammarId: 'g-hsk1-04',
      },
      {
        id: 'q-hsk1-02-4',
        promptVi: 'Câu hỏi nào sau đây DÙNG ĐÚNG ngữ pháp để hỏi quốc tịch?',
        options: [
          '你是哪国人？',
          '你是哪国人吗？',
          '你什么国人？',
          '哪国人你是？',
        ],
        correctIndex: 0,
        explanationVi:
          'Câu có đại từ nghi vấn 哪 không dùng thêm 吗 ở cuối câu.',
        grammarId: 'g-hsk1-04',
      },
    ],
  },
  {
    id: 'course-hsk1-03',
    level: 1,
    lessonNumber: 3,
    titleZh: '认识你很高兴',
    titlePinyin: 'Rènshi nǐ hěn gāoxìng',
    titleVi: 'Gia đình & bạn bè',
    summaryVi:
      'Giới thiệu thành viên trong gia đình và bạn bè với động từ 有/没有 cùng trợ từ sở hữu 的.',
    vocabIds: [
      'hsk30-1-170', // 家
      'hsk30-1-005', // 爸爸
      'hsk30-1-227', // 妈妈
      'hsk30-1-120', // 哥哥
      'hsk30-1-181', // 姐姐
      'hsk30-1-075', // 弟弟
      'hsk30-1-241', // 妹妹
      'hsk30-1-288', // 朋友
      'hsk30-1-369', // 同学
      'hsk30-1-001', // 爱
      'hsk30-1-445', // 有
      'hsk30-1-239', // 没有
    ],
    grammarIds: ['g-hsk1-03', 'g-hsk1-06'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '小兰，你家有几口人？',
        pinyin: 'Xiǎolán, nǐ jiā yǒu jǐ kǒu rén?',
        vi: 'Tiểu Lan, nhà bạn có mấy người?',
      },
      {
        speaker: '小兰',
        zh: '我家有四口人：爸爸、妈妈、哥哥和我。',
        pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.',
        vi: 'Nhà mình có bốn người: bố, mẹ, anh trai và mình.',
      },
      {
        speaker: '大卫',
        zh: '你有妹妹吗？',
        pinyin: 'Nǐ yǒu mèimei ma?',
        vi: 'Bạn có em gái không?',
      },
      {
        speaker: '小兰',
        zh: '我没有妹妹，也没有弟弟。你呢？',
        pinyin: 'Wǒ méiyǒu mèimei, yě méiyǒu dìdi. Nǐ ne?',
        vi: 'Mình không có em gái, cũng không có em trai. Còn bạn?',
      },
      {
        speaker: '大卫',
        zh: '我有一个姐姐。这是我的朋友李文，他也是我的同学。',
        pinyin: 'Wǒ yǒu yí gè jiějie. Zhè shì wǒ de péngyou Lǐ Wén, tā yě shì wǒ de tóngxué.',
        vi: 'Mình có một chị gái. Đây là bạn của mình Lý Văn, cậu ấy cũng là bạn học của mình.',
      },
      {
        speaker: '小兰',
        zh: '李文你好，认识你很高兴！我很爱我的家人和朋友。',
        pinyin: 'Lǐ Wén nǐ hǎo, rènshi nǐ hěn gāoxìng! Wǒ hěn ài wǒ de jiārén hé péngyou.',
        vi: 'Chào Lý Văn, rất vui được làm quen với bạn! Mình rất yêu gia đình và bạn bè của mình.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-03-1',
        promptVi: 'Phủ định câu "我有哥哥" (Tôi có anh trai) đúng ngữ pháp:',
        options: ['我不有哥哥。', '我没有哥哥。', '我不是哥哥。', '我很有哥哥。'],
        correctIndex: 1,
        explanationVi:
          'Phủ định của động từ 有 bắt buộc dùng 没有, tuyệt đối không dùng 不有.',
        grammarId: 'g-hsk1-06',
      },
      {
        id: 'q-hsk1-03-2',
        promptVi: 'Chọn cụm từ đúng cho "bạn học của chị gái tôi":',
        sentenceZh: '她是 ______ 。',
        options: [
          '同学的我姐姐',
          '我姐姐的同学',
          '我的同学姐姐',
          '姐姐同学的我',
        ],
        correctIndex: 1,
        explanationVi:
          'Định ngữ sở hữu đứng TRƯỚC danh từ trung tâm: 我姐姐的同学.',
        grammarId: 'g-hsk1-03',
      },
      {
        id: 'q-hsk1-03-3',
        promptVi: 'Điền động từ thích hợp để nói "Nhà tôi có bốn người":',
        sentenceZh: '我家 ______ 四口人。',
        options: ['是', '很', '有', '叫'],
        correctIndex: 2,
        explanationVi:
          'Dùng động từ 有 để biểu thị sự sở hữu hoặc số lượng thành viên trong gia đình.',
        grammarId: 'g-hsk1-06',
      },
      {
        id: 'q-hsk1-03-4',
        promptVi: 'Trợ từ 的 trong cụm "我的好朋友" có tác dụng gì?',
        options: [
          'Tạo câu hỏi Có/Không',
          'Nối định ngữ sở hữu với danh từ trung tâm',
          'Phủ định động từ',
          'Chỉ hành động đang diễn ra',
        ],
        correctIndex: 1,
        explanationVi:
          '的 là trợ từ kết cấu đứng giữa định ngữ (我) và danh từ trung tâm (好朋友).',
        grammarId: 'g-hsk1-03',
      },
    ],
  },
  {
    id: 'course-hsk1-04',
    level: 1,
    lessonNumber: 4,
    titleZh: '她是我的汉语老师',
    titlePinyin: 'Tā shì wǒ de Hànyǔ lǎoshī',
    titleVi: 'Nghề nghiệp & trường học',
    summaryVi:
      'Nói về nghề nghiệp, giáo viên, trường học và việc học tiếng Trung với câu chữ 是 và định ngữ có 的.',
    vocabIds: [
      'hsk30-1-360', // 她
      'hsk30-1-358', // 他
      'hsk30-1-211', // 老师
      'hsk30-1-423', // 学生
      'hsk30-1-425', // 学校
      'hsk30-1-138', // 汉语
      'hsk30-1-344', // 书
      'hsk30-1-442', // 医生
      'hsk30-1-443', // 医院
      'hsk30-1-424', // 学习
      'hsk30-1-063', // 大学
      'hsk30-1-010', // 班
    ],
    grammarIds: ['g-hsk1-01', 'g-hsk1-03'],
    dialogue: [
      {
        speaker: '玛丽',
        zh: '李文，那位老师是谁？',
        pinyin: 'Lǐ Wén, nà wèi lǎoshī shì shéi?',
        vi: 'Lý Văn, vị giáo viên kia là ai thế?',
      },
      {
        speaker: '李文',
        zh: '她是王老师，她是我的汉语老师。',
        pinyin: 'Tā shì Wáng lǎoshī, tā shì wǒ de Hànyǔ lǎoshī.',
        vi: 'Cô ấy là cô Vương, cô ấy là giáo viên tiếng Trung của mình.',
      },
      {
        speaker: '玛丽',
        zh: '你也在我们大学学习汉语吗？',
        pinyin: 'Nǐ yě zài wǒmen dàxué xuéxí Hànyǔ ma?',
        vi: 'Bạn cũng học tiếng Trung ở trường đại học của chúng ta à?',
      },
      {
        speaker: '李文',
        zh: '是的，我是汉语一班的学生。这是我的汉语书。',
        pinyin: 'Shì de, wǒ shì Hànyǔ yī bān de xuésheng. Zhè shì wǒ de Hànyǔ shū.',
        vi: 'Đúng vậy, mình là sinh viên lớp tiếng Trung số 1. Đây là sách tiếng Trung của mình.',
      },
      {
        speaker: '玛丽',
        zh: '你爸爸也是学校老师吗？',
        pinyin: 'Nǐ bàba yě shì xuéxiào lǎoshī ma?',
        vi: 'Bố bạn cũng là giáo viên trường học à?',
      },
      {
        speaker: '李文',
        zh: '不是，我爸爸是医生，他在医院工作。',
        pinyin: 'Bú shì, wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò.',
        vi: 'Không phải, bố mình là bác sĩ, bố làm việc ở bệnh viện.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-04-1',
        promptVi: 'Hoàn thành câu "Cô ấy là giáo viên tiếng Trung của tôi":',
        sentenceZh: '她是 ______ 。',
        options: [
          '我的汉语老师',
          '老师我的汉语',
          '汉语我的老师',
          '我老师汉语的',
        ],
        correctIndex: 0,
        explanationVi:
          'Định ngữ 我的汉语 đứng trước danh từ trung tâm 老师: 我的汉语老师.',
        grammarId: 'g-hsk1-03',
      },
      {
        id: 'q-hsk1-04-2',
        promptVi: 'Chọn câu đúng để nói "Anh ấy không phải bác sĩ, anh ấy là sinh viên":',
        options: [
          '他不是医生，他是学生。',
          '他没有医生，他是学生。',
          '他不医生，他很学生。',
          '他不是医生，他有学生。',
        ],
        correctIndex: 0,
        explanationVi:
          'Dùng 是 / 不是 để khẳng định và phủ định danh tính, nghề nghiệp.',
        grammarId: 'g-hsk1-01',
      },
      {
        id: 'q-hsk1-04-3',
        promptVi: 'Câu nào mắc lỗi dùng thừa 是 trước tính từ?',
        options: [
          '王老师是汉语老师。',
          '我们的学校是很大。',
          '这是我的书。',
          '他不是大学生。',
        ],
        correctIndex: 1,
        explanationVi:
          'Không đặt 是 trước cụm 很 + Tính từ. Câu đúng là: 我们的学校很大。',
        grammarId: 'g-hsk1-01',
      },
      {
        id: 'q-hsk1-04-4',
        promptVi: 'Điền trợ từ kết cấu thích hợp vào chỗ trống:',
        sentenceZh: '这本汉语书是王老师 ______ 。',
        options: ['吗', '呢', '的', '很'],
        correctIndex: 2,
        explanationVi:
          'Danh từ + 的 ở cuối câu dùng để chỉ quyền sở hữu ("là của cô Vương").',
        grammarId: 'g-hsk1-03',
      },
    ],
  },
  {
    id: 'course-hsk1-05',
    level: 1,
    lessonNumber: 5,
    titleZh: '她女儿今年二十岁',
    titlePinyin: "Tā nǚ'ér jīnnián èrshí suì",
    titleVi: 'Số đếm & tuổi tác',
    summaryVi:
      'Học cách đếm số, hỏi tuổi với 几岁 / 多大 và dùng cấu trúc Số từ + Lượng từ + Danh từ.',
    vocabIds: [
      'hsk30-1-281', // 女儿
      'hsk30-1-099', // 儿子
      'hsk30-1-182', // 今年
      'hsk30-1-357', // 岁
      'hsk30-1-166', // 几
      'hsk30-1-097', // 多少
      'hsk30-1-431', // 一
      'hsk30-1-100', // 二
      'hsk30-1-315', // 三
      'hsk30-1-335', // 十
      'hsk30-1-137', // 孩子
      'hsk30-1-062', // 大
    ],
    grammarIds: ['g-hsk1-06', 'g-hsk1-08'],
    dialogue: [
      {
        speaker: '张老师',
        zh: '李阿姨，您有几个孩子？',
        pinyin: 'Lǐ āyí, nín yǒu jǐ gè háizi?',
        vi: 'Cô Lý ơi, cô có mấy người con ạ?',
      },
      {
        speaker: '李阿姨',
        zh: '我有两个孩子，一个女儿和一个儿子。',
        pinyin: "Wǒ yǒu liǎng gè háizi, yí gè nǚ'ér hé yí gè érzi.",
        vi: 'Cô có hai đứa con, một con gái và một con trai.',
      },
      {
        speaker: '张老师',
        zh: '您女儿今年多大了？',
        pinyin: "Nín nǚ'ér jīnnián duō dà le?",
        vi: 'Con gái cô năm nay bao nhiêu tuổi rồi ạ?',
      },
      {
        speaker: '李阿姨',
        zh: '她女儿今年二十岁，在大学学习。',
        pinyin: "Tā nǚ'ér jīnnián èrshí suì, zài dàxué xuéxí.",
        vi: 'Con gái cô năm nay hai mươi tuổi, đang học đại học.',
      },
      {
        speaker: '张老师',
        zh: '那您儿子今年几岁了？',
        pinyin: 'Nà nín érzi jīnnián jǐ suì le?',
        vi: 'Thế con trai cô năm nay mấy tuổi rồi ạ?',
      },
      {
        speaker: '李阿姨',
        zh: '他今年八岁，很喜欢看书。你们班有多少学生？',
        pinyin: 'Tā jīnnián bā suì, hěn xǐhuan kànshū. Nǐmen bān yǒu duōshao xuésheng?',
        vi: 'Thằng bé năm nay tám tuổi, rất thích đọc sách. Lớp các cháu có bao nhiêu học sinh?',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-05-1',
        promptVi: 'Cách nói "hai đứa trẻ" đúng chuẩn trong tiếng Trung là:',
        options: ['二个孩子', '两个孩子', '两孩子', '个两孩子'],
        correctIndex: 1,
        explanationVi:
          'Khi đi với lượng từ (个) để chỉ số lượng 2, phải dùng 两 thay cho 二: 两个孩子.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-05-2',
        promptVi: 'Câu nào dùng tự nhiên để hỏi tuổi một em bé khoảng 6–8 tuổi?',
        options: [
          '你今年几岁了？',
          '你今年多少岁吗？',
          '你是二十岁。',
          '你有几岁了？',
        ],
        correctIndex: 0,
        explanationVi:
          '几岁 dùng để hỏi tuổi trẻ nhỏ (thường dưới 10 tuổi); nói tuổi không dùng 是 (她今年二十岁).',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-05-3',
        promptVi: 'Điền từ nghi vấn phù hợp khi hỏi số lượng lớn (trên 10):',
        sentenceZh: '你们学校有 ______ 学生？',
        options: ['几', '多少', '谁', '哪儿'],
        correctIndex: 1,
        explanationVi:
          '多少 (duōshao) dùng để hỏi số lượng ước chừng lớn hơn 10 và có thể lược bỏ lượng từ.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-05-4',
        promptVi: 'Chọn câu đúng nghĩa "Cô ấy không có con trai":',
        options: [
          '她不有儿子。',
          '她没有儿子。',
          '她不是儿子。',
          '她很没儿子。',
        ],
        correctIndex: 1,
        explanationVi:
          'Phủ định sự sở hữu dùng 没有 + Danh từ.',
        grammarId: 'g-hsk1-06',
      },
    ],
  },
  {
    id: 'course-hsk1-06',
    level: 1,
    lessonNumber: 6,
    titleZh: '我会说汉语',
    titlePinyin: 'Wǒ huì shuō Hànyǔ',
    titleVi: 'Ngôn ngữ & khả năng',
    summaryVi:
      'Diễn đạt kỹ năng học được (nói tiếng Trung, viết chữ Hán, nấu ăn) với động từ năng nguyện 会 và câu vị ngữ tính từ.',
    vocabIds: [
      'hsk30-1-161', // 会
      'hsk30-1-353', // 说
      'hsk30-1-092', // 读
      'hsk30-1-413', // 写
      'hsk30-1-365', // 听
      'hsk30-1-139', // 汉字
      'hsk30-1-036', // 菜
      'hsk30-1-506', // 做
      'hsk30-1-141', // 好吃
      'hsk30-1-272', // 难
      'hsk30-1-354', // 说话
    ],
    grammarIds: ['g-hsk1-07', 'g-hsk1-05'],
    dialogue: [
      {
        speaker: '李文',
        zh: '安娜，你会说汉语吗？',
        pinyin: 'Ānnà, nǐ huì shuō Hànyǔ ma?',
        vi: 'Anna, bạn có biết nói tiếng Trung không?',
      },
      {
        speaker: '安娜',
        zh: '我会说一点儿汉语，也会读简单的汉字。',
        pinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì dú jiǎndān de Hànzì.',
        vi: 'Mình biết nói một chút tiếng Trung, cũng biết đọc chữ Hán đơn giản.',
      },
      {
        speaker: '李文',
        zh: '你觉得写汉字难不难？',
        pinyin: 'Nǐ juéde xiě Hànzì nán bù nán?',
        vi: 'Bạn thấy viết chữ Hán có khó không?',
      },
      {
        speaker: '安娜',
        zh: '汉字很好看，但是写汉字有点儿难。你会做中国菜吗？',
        pinyin: 'Hànzì hěn hǎokàn, dànshì xiě Hànzì yǒudiǎnr nán. Nǐ huì zuò Zhōngguó cài ma?',
        vi: 'Chữ Hán rất đẹp, nhưng viết chữ Hán hơi khó. Bạn có biết nấu món Trung Quốc không?',
      },
      {
        speaker: '李文',
        zh: '我不会做中国菜，但是我妈妈会做，她做的菜很好吃！',
        pinyin: 'Wǒ bú huì zuò Zhōngguó cài, dànshì wǒ māma huì zuò, tā zuò de cài hěn hǎochī!',
        vi: 'Mình không biết nấu món Trung Quốc, nhưng mẹ mình biết nấu, món mẹ nấu rất ngon!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-06-1',
        promptVi: 'Chọn động từ đúng để nói kỹ năng học được ("Tôi biết viết chữ Hán"):',
        sentenceZh: '我 ______ 写汉字。',
        options: ['是', '有', '会', '在'],
        correctIndex: 2,
        explanationVi:
          '会 biểu thị kỹ năng có được thông qua học tập hoặc rèn luyện (会说, 会写, 会做菜).',
        grammarId: 'g-hsk1-07',
      },
      {
        id: 'q-hsk1-06-2',
        promptVi: 'Phủ định của "我会做中国菜" là:',
        options: [
          '我不会做中国菜。',
          '我没有会做中国菜。',
          '我不是会做中国菜。',
          '我会不做中国菜。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định của 会 là 不会 (bú huì), đặt trước động từ chính.',
        grammarId: 'g-hsk1-07',
      },
      {
        id: 'q-hsk1-06-3',
        promptVi: 'Câu nào miêu tả tự nhiên rằng "Món Trung Quốc rất ngon"?',
        options: [
          '中国菜是好吃。',
          '中国菜很好吃。',
          '中国菜有好吃。',
          '中国菜会好吃。',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu vị ngữ tính từ dùng 很 + Tính từ (很好吃), không dùng 是.',
        grammarId: 'g-hsk1-05',
      },
      {
        id: 'q-hsk1-06-4',
        promptVi: 'Phủ định câu "写汉字很难" (Viết chữ Hán rất khó) thành "không khó":',
        options: [
          '写汉字不难。',
          '写汉字没难。',
          '写汉字不是难。',
          '写汉字不会难。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định tính từ dùng 不 + Tính từ (不难 = không khó).',
        grammarId: 'g-hsk1-05',
      },
    ],
  },
  {
    id: 'course-hsk1-07',
    level: 1,
    lessonNumber: 7,
    titleZh: '今天几号',
    titlePinyin: 'Jīntiān jǐ hào',
    titleVi: 'Ngày tháng & lịch trình',
    summaryVi:
      'Học cách nói ngày, tháng, thứ trong tuần theo trật tự từ lớn đến nhỏ của tiếng Trung và lên lịch hẹn.',
    vocabIds: [
      'hsk30-1-183', // 今天
      'hsk30-1-252', // 明天
      'hsk30-1-501', // 昨天
      'hsk30-1-277', // 年
      'hsk30-1-458', // 月
      'hsk30-1-312', // 日
      'hsk30-1-145', // 号
      'hsk30-1-417', // 星期
      'hsk30-1-334', // 生日
      'hsk30-1-306', // 去
      'hsk30-1-194', // 看
    ],
    grammarIds: ['g-hsk1-08', 'g-hsk1-04'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '请问，今天几月几号？',
        pinyin: 'Qǐngwèn, jīntiān jǐ yuè jǐ hào?',
        vi: 'Xin hỏi, hôm nay là ngày mấy tháng mấy?',
      },
      {
        speaker: '小兰',
        zh: '今天九月一号，星期三。',
        pinyin: 'Jīntiān jiǔ yuè yī hào, xīngqīsān.',
        vi: 'Hôm nay là ngày mồng một tháng chín, thứ Tư.',
      },
      {
        speaker: '大卫',
        zh: '明天是九月二号，星期四，对吗？',
        pinyin: 'Míngtiān shì jiǔ yuè èr hào, xīngqīsì, duì ma?',
        vi: 'Ngày mai là ngày hai tháng chín, thứ Năm, đúng không?',
      },
      {
        speaker: '小兰',
        zh: '对！明天也是我妈妈的生日。',
        pinyin: 'Duì! Míngtiān yě shì wǒ māma de shēngrì.',
        vi: 'Đúng rồi! Ngày mai cũng là sinh nhật mẹ mình.',
      },
      {
        speaker: '大卫',
        zh: '太好了！你明天去哪儿？',
        pinyin: 'Tài hǎo le! Nǐ míngtiān qù nǎr?',
        vi: 'Tuyệt quá! Ngày mai bạn đi đâu?',
      },
      {
        speaker: '小兰',
        zh: '我明天回家看妈妈，星期五再去学校看书。',
        pinyin: 'Wǒ míngtiān huíjiā kàn māma, xīngqīwǔ zài qù xuéxiào kànshū.',
        vi: 'Ngày mai mình về nhà thăm mẹ, thứ Sáu mới lại đến trường đọc sách.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-07-1',
        promptVi: 'Trật tự nói "Ngày 15 tháng 10 năm nay" đúng chuẩn tiếng Trung là:',
        options: [
          '十五号十月今年',
          '今年十月十五号',
          '十月今年十五号',
          '十五号今年十月',
        ],
        correctIndex: 1,
        explanationVi:
          'Thời gian tiếng Trung xếp từ LỚN đến NHỎ: Năm (年) → Tháng (月) → Ngày (号/日) → Thứ (星期).',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-07-2',
        promptVi: 'Trong tiếng Trung, "Thứ Hai" được nói là:',
        options: ['星期二', '星期一', '星期日', '一星期'],
        correctIndex: 1,
        explanationVi:
          'Thứ trong tiếng Trung bắt đầu từ 星期一 (Thứ Hai) đến 星期六 (Thứ Bảy), Chủ Nhật là 星期日/星期天.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-07-3',
        promptVi: 'Điền từ nghi vấn đúng để hỏi "Hôm nay là thứ mấy?":',
        sentenceZh: '今天星期 ______ ？',
        options: ['什么', '几', '哪', '谁'],
        correctIndex: 1,
        explanationVi:
          'Hỏi thứ trong tuần dùng 星期几 (xīngqī jǐ).',
        grammarId: 'g-hsk1-04',
      },
      {
        id: 'q-hsk1-07-4',
        promptVi: 'Chọn câu hỏi ngày tháng đúng ngữ pháp:',
        options: [
          '明天几月几号？',
          '明天几月几号吗？',
          '明天什么月什么号？',
          '几号几月明天？',
        ],
        correctIndex: 0,
        explanationVi:
          'Hỏi ngày tháng dùng 几月几号 và không thêm 吗 ở cuối câu.',
        grammarId: 'g-hsk1-04',
      },
    ],
  },
  {
    id: 'course-hsk1-08',
    level: 1,
    lessonNumber: 8,
    titleZh: '我想喝茶',
    titlePinyin: 'Wǒ xiǎng hē chá',
    titleVi: 'Đồ ăn & thức uống',
    summaryVi:
      'Gọi đồ ăn thức uống và hỏi giá tiền với động từ năng nguyện 想, số lượng từ (个, 杯, 块) và câu hỏi 多少钱.',
    vocabIds: [
      'hsk30-1-404', // 想
      'hsk30-1-146', // 喝
      'hsk30-1-037', // 茶
      'hsk30-1-349', // 水
      'hsk30-1-047', // 吃
      'hsk30-1-246', // 米饭
      'hsk30-1-350', // 水果
      'hsk30-1-019', // 杯子
      'hsk30-1-298', // 钱
      'hsk30-1-205', // 块
      'hsk30-1-102', // 饭店
      'hsk30-1-247', // 面包
    ],
    grammarIds: ['g-hsk1-08', 'g-hsk1-02'],
    dialogue: [
      {
        speaker: '服务员',
        zh: '你好！请问你想吃什么、喝什么？',
        pinyin: 'Nǐ hǎo! Qǐngwèn nǐ xiǎng chī shénme, hē shénme?',
        vi: 'Chào bạn! Xin hỏi bạn muốn ăn gì, uống gì?',
      },
      {
        speaker: '李文',
        zh: '我想喝一杯茶，还想吃一碗米饭和一点儿水果。',
        pinyin: 'Wǒ xiǎng hē yì bēi chá, hái xiǎng chī yì wǎn mǐfàn hé yìdiǎnr shuǐguǒ.',
        vi: 'Mình muốn uống một ly trà, còn muốn ăn một bát cơm và một ít hoa quả.',
      },
      {
        speaker: '服务员',
        zh: '好的，你还要面包吗？',
        pinyin: 'Hǎo de, nǐ hái yào miànbāo ma?',
        vi: 'Vâng ạ, bạn có muốn thêm bánh mì không?',
      },
      {
        speaker: '李文',
        zh: '不要了，谢谢。请问这个杯子多少钱？',
        pinyin: 'Bú yào le, xièxie. Qǐngwèn zhège bēizi duōshao qián?',
        vi: 'Không cần đâu, cảm ơn. Xin hỏi chiếc cốc này bao nhiêu tiền?',
      },
      {
        speaker: '服务员',
        zh: '这个杯子二十八块钱。',
        pinyin: 'Zhège bēizi èrshíbā kuài qián.',
        vi: 'Chiếc cốc này hai mươi tám tệ ạ.',
      },
      {
        speaker: '李文',
        zh: '好的，我想买一个。一共多少钱？',
        pinyin: 'Hǎo de, wǒ xiǎng mǎi yí gè. Yígòng duōshao qián?',
        vi: 'Được, mình muốn mua một cái. Tổng cộng bao nhiêu tiền?',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-08-1',
        promptVi: 'Chọn câu đúng nghĩa "Tôi muốn uống một tách trà":',
        options: [
          '我想喝一杯茶。',
          '我喝想一杯茶。',
          '我想喝一茶。',
          '我是一杯茶想喝。',
        ],
        correctIndex: 0,
        explanationVi:
          'Động từ năng nguyện 想 đứng trước động từ 喝, giữa số từ 一 và danh từ 茶 cần lượng từ 杯.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-08-2',
        promptVi: 'Điền lượng từ thích hợp cho đồ uống đựng trong cốc/ly:',
        sentenceZh: '下午我想喝两 ______ 水。',
        options: ['本', '杯', '口', '岁'],
        correctIndex: 1,
        explanationVi:
          '杯 (bēi) là lượng từ dùng cho trà, nước, cà phê đựng trong ly/tách.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-08-3',
        promptVi: 'Đơn vị tiền tệ thường dùng trong khẩu ngữ Trung Quốc (tệ/đồng) là:',
        sentenceZh: '这碗米饭十五 ______ 钱。',
        options: ['个', '块', '号', '点'],
        correctIndex: 1,
        explanationVi:
          '块 (kuài) là đơn vị tiền tệ thông dụng trong khẩu ngữ (tương đương 元 trong văn viết).',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-08-4',
        promptVi: 'Câu hỏi Có/Không "Bạn muốn ăn cơm không?" viết đúng là:',
        options: [
          '你想吃米饭吗？',
          '你想吃什么米饭吗？',
          '你吗想吃米饭？',
          '想吃米饭你吗？',
        ],
        correctIndex: 0,
        explanationVi:
          'Thêm 吗 ở cuối câu trần thuật 你想吃米饭 để tạo câu hỏi Có/Không.',
        grammarId: 'g-hsk1-02',
      },
    ],
  },
  {
    id: 'course-hsk1-09',
    level: 1,
    lessonNumber: 9,
    titleZh: '你儿子在哪儿工作',
    titlePinyin: 'Nǐ érzi zài nǎr gōngzuò',
    titleVi: 'Địa điểm & phương hướng',
    summaryVi:
      'Hỏi và chỉ vị trí đồ vật, địa điểm làm việc bằng giới từ 在 + Địa điểm và các phương vị từ (上, 下, 里, 前边, 旁边).',
    vocabIds: [
      'hsk30-1-461', // 在
      'hsk30-1-255', // 哪儿
      'hsk30-1-126', // 工作
      'hsk30-1-493', // 桌子
      'hsk30-1-319', // 上
      'hsk30-1-393', // 下
      'hsk30-1-215', // 里
      'hsk30-1-286', // 旁边
      'hsk30-1-296', // 前边
      'hsk30-1-150', // 后边
      'hsk30-1-103', // 房间
      'hsk30-1-068', // 地方
    ],
    grammarIds: ['g-hsk1-09', 'g-hsk1-04'],
    dialogue: [
      {
        speaker: '王阿姨',
        zh: '李阿姨，你儿子在哪儿工作？',
        pinyin: 'Lǐ āyí, nǐ érzi zài nǎr gōngzuò?',
        vi: 'Cô Lý ơi, con trai cô làm việc ở đâu thế?',
      },
      {
        speaker: '李阿姨',
        zh: '他在医院工作，他是医生。',
        pinyin: 'Tā zài yīyuàn gōngzuò, tā shì yīshēng.',
        vi: 'Nó làm việc ở bệnh viện, nó là bác sĩ.',
      },
      {
        speaker: '王阿姨',
        zh: '真好！医院在你们家附近吗？',
        pinyin: 'Zhēn hǎo! Yīyuàn zài nǐmen jiā fùjìn ma?',
        vi: 'Tốt quá! Bệnh viện có ở gần nhà cô không?',
      },
      {
        speaker: '李阿姨',
        zh: '是的，就在学校旁边。对了，我的手机呢？',
        pinyin: 'Shì de, jiù zài xuéxiào pángbiān. Duìle, wǒ de shǒujī ne?',
        vi: 'Có chứ, ngay bên cạnh trường học. À đúng rồi, điện thoại của tôi đâu rồi nhỉ?',
      },
      {
        speaker: '王阿姨',
        zh: '你看，在桌子上，杯子的前边！',
        pinyin: 'Nǐ kàn, zài zhuōzi shàng, bēizi de qiánbian!',
        vi: 'Cô xem kìa, ở trên bàn, phía trước cái cốc ấy!',
      },
      {
        speaker: '李阿姨',
        zh: '哈哈，谢谢你！我房间里东西太多了。',
        pinyin: 'Hāhā, xièxie nǐ! Wǒ fángjiān lǐ dōngxi tài duō le.',
        vi: 'Haha, cảm ơn cô! Trong phòng tôi nhiều đồ quá rồi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-09-1',
        promptVi: 'Đặt trạng ngữ địa điểm đúng vị trí cho câu "Con trai tôi làm việc ở bệnh viện":',
        options: [
          '我儿子工作在医院。',
          '我儿子在医院工作。',
          '我儿子医院在工作。',
          '在医院工作我儿子。',
        ],
        correctIndex: 1,
        explanationVi:
          'Cụm 在 + Địa điểm phải đứng TRƯỚC động từ chính: 我儿子在医院工作.',
        grammarId: 'g-hsk1-09',
      },
      {
        id: 'q-hsk1-09-2',
        promptVi: 'Cách nói "ở trên bàn" đúng ngữ pháp tiếng Trung là:',
        options: ['在上桌子', '在桌子上', '桌子在上', '上在桌子'],
        correctIndex: 1,
        explanationVi:
          'Phương vị từ (上, 下, 里, 旁边) đặt SAU danh từ: 在桌子上.',
        grammarId: 'g-hsk1-09',
      },
      {
        id: 'q-hsk1-09-3',
        promptVi: 'Điền từ nghi vấn đúng để hỏi "Trường học ở đâu?":',
        sentenceZh: '学校在 ______ ？',
        options: ['谁', '几', '哪儿', '吗'],
        correctIndex: 2,
        explanationVi:
          '哪儿 (nǎr) là đại từ nghi vấn hỏi nơi chốn ("ở đâu").',
        grammarId: 'g-hsk1-04',
      },
      {
        id: 'q-hsk1-09-4',
        promptVi: 'Câu "我的书呢？" dùng trong ngữ cảnh nào?',
        options: [
          'Hỏi giá cuốn sách',
          'Hỏi vị trí cuốn sách đang ở đâu',
          'Khen cuốn sách rất hay',
          'Mượn sách của bạn',
        ],
        correctIndex: 1,
        explanationVi:
          'Danh từ + 呢？ dùng để hỏi vị trí của người hoặc vật đang tìm kiếm.',
        grammarId: 'g-hsk1-04',
      },
    ],
  },
  {
    id: 'course-hsk1-10',
    level: 1,
    lessonNumber: 10,
    titleZh: '我能坐这儿吗',
    titlePinyin: 'Wǒ néng zuò zhèr ma',
    titleVi: 'Xin phép & giao tiếp lịch sự',
    summaryVi:
      'Hỏi xin phép một cách lịch sự với 能……吗 / 请, chỉ vị trí 这儿/那儿 và nói về các thiết bị trong phòng.',
    vocabIds: [
      'hsk30-1-274', // 能
      'hsk30-1-504', // 坐
      'hsk30-1-472', // 这儿
      'hsk30-1-260', // 那儿
      'hsk30-1-184', // 进
      'hsk30-1-081', // 电脑
      'hsk30-1-343', // 手机
      'hsk30-1-082', // 电视
      'hsk30-1-084', // 电影
      'hsk30-1-421', // 休息
      'hsk30-1-014', // 帮
    ],
    grammarIds: ['g-hsk1-02', 'g-hsk1-09'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '请问，我能坐这儿吗？',
        pinyin: 'Qǐngwèn, wǒ néng zuò zhèr ma?',
        vi: 'Xin hỏi, mình có thể ngồi ở đây không?',
      },
      {
        speaker: '李文',
        zh: '请坐！这儿没有人。',
        pinyin: 'Qǐng zuò! Zhèr méiyǒu rén.',
        vi: 'Mời ngồi! Ở đây không có ai cả.',
      },
      {
        speaker: '大卫',
        zh: '谢谢！桌子上有电脑，你在这儿学习吗？',
        pinyin: 'Xièxie! Zhuōzi shàng yǒu diànnǎo, nǐ zài zhèr xuéxí ma?',
        vi: 'Cảm ơn! Trên bàn có máy tính, bạn học bài ở đây à?',
      },
      {
        speaker: '李文',
        zh: '是的，我刚才用电脑看汉语电影，现在休息一下。',
        pinyin: 'Shì de, wǒ gāngcái yòng diànnǎo kàn Hànyǔ diànyǐng, xiànzài xiūxi yíxià.',
        vi: 'Đúng vậy, vừa nãy mình dùng máy tính xem phim tiếng Trung, giờ nghỉ một chút.',
      },
      {
        speaker: '大卫',
        zh: '你能帮我看一下手机上的这个字吗？',
        pinyin: 'Nǐ néng bāng wǒ kàn yíxià shǒujī shàng de zhège zì ma?',
        vi: 'Bạn có thể giúp mình xem chữ này trên điện thoại một chút không?',
      },
      {
        speaker: '李文',
        zh: '没问题，请进里面坐吧，那儿更安静。',
        pinyin: 'Méi wèntí, qǐng jìn lǐmiàn zuò ba, nàr gèng ānjìng.',
        vi: 'Không vấn đề gì, mời vào bên trong ngồi nhé, đằng kia yên tĩnh hơn.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-10-1',
        promptVi: 'Câu xin phép lịch sự "Tôi có thể ngồi đây không?" là:',
        options: [
          '我能坐这儿吗？',
          '我坐能这儿吗？',
          '能我这儿坐吗？',
          '我能坐什么吗？',
        ],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc xin phép lịch sự: Chủ ngữ + 能 + Động từ (+ Tân ngữ) + 吗？',
        grammarId: 'g-hsk1-02',
      },
      {
        id: 'q-hsk1-10-2',
        promptVi: 'Chọn câu đúng để nói "Tôi nghỉ ngơi ở đây":',
        options: [
          '我休息在这儿。',
          '我在这儿休息。',
          '在这儿我休息吗。',
          '我这儿在休息。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trạng ngữ địa điểm 在这儿 phải đứng trước động từ 休息.',
        grammarId: 'g-hsk1-09',
      },
      {
        id: 'q-hsk1-10-3',
        promptVi: 'Đáp lại lời xin phép "我能进来吗？" một cách lịch sự:',
        options: ['请进！', '再见！', '对不起！', '不客气！'],
        correctIndex: 0,
        explanationVi:
          '请 + Động từ (请进 = mời vào, 请坐 = mời ngồi) dùng để mời một cách lịch sự.',
        grammarId: 'g-hsk1-02',
      },
      {
        id: 'q-hsk1-10-4',
        promptVi: 'Chọn từ chỉ nơi chốn phù hợp: "Bên kia có một chiếc TV":',
        sentenceZh: '______ 有一台电视。',
        options: ['那儿', '哪儿', '什么', '几'],
        correctIndex: 0,
        explanationVi:
          '那儿 (nàr) chỉ vị trí ở xa người nói ("đằng kia, bên kia"), khác với 哪儿 (ở đâu).',
        grammarId: 'g-hsk1-09',
      },
    ],
  },
  {
    id: 'course-hsk1-11',
    level: 1,
    lessonNumber: 11,
    titleZh: '现在几点',
    titlePinyin: 'Xiànzài jǐ diǎn',
    titleVi: 'Giờ giấc & sinh hoạt',
    summaryVi:
      'Hỏi và nói giờ phút với 点, 分, 半, đồng thời đặt từ chỉ thời gian đúng vị trí trong câu sinh hoạt hằng ngày.',
    vocabIds: [
      'hsk30-1-403', // 现在
      'hsk30-1-078', // 点
      'hsk30-1-111', // 分
      'hsk30-1-011', // 半
      'hsk30-1-465', // 早上
      'hsk30-1-326', // 上午
      'hsk30-1-486', // 中午
      'hsk30-1-399', // 下午
      'hsk30-1-378', // 晚上
      'hsk30-1-292', // 起床
      'hsk30-1-352', // 睡觉
      'hsk30-1-337', // 时间
    ],
    grammarIds: ['g-hsk1-08', 'g-hsk1-09'],
    dialogue: [
      {
        speaker: '安娜',
        zh: '李文，现在几点了？',
        pinyin: 'Lǐ Wén, xiànzài jǐ diǎn le?',
        vi: 'Lý Văn, bây giờ là mấy giờ rồi?',
      },
      {
        speaker: '李文',
        zh: '现在上午十点十分。你每天早上几点起床？',
        pinyin: 'Xiànzài shàngwǔ shí diǎn shí fēn. Nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?',
        vi: 'Bây giờ là mười giờ mười phút sáng. Mỗi sáng bạn thức dậy lúc mấy giờ?',
      },
      {
        speaker: '安娜',
        zh: '我每天早上六点半起床，七点吃早饭。',
        pinyin: 'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng, qī diǎn chī zǎofàn.',
        vi: 'Mỗi sáng mình thức dậy lúc sáu giờ rưỡi, bảy giờ ăn sáng.',
      },
      {
        speaker: '李文',
        zh: '你起得真早！中午十二点我们在学校食堂吃饭吧。',
        pinyin: 'Nǐ qǐ de zhēn zǎo! Zhōngwǔ shíèr diǎn wǒmen zài xuéxiào shítáng chīfàn ba.',
        vi: 'Bạn dậy sớm thật đấy! Mười hai giờ trưa chúng mình ăn cơm ở căng tin trường nhé.',
      },
      {
        speaker: '安娜',
        zh: '好啊！下午三点我有汉语课，晚上十点半睡觉。',
        pinyin: 'Hǎo a! Xiàwǔ sān diǎn wǒ yǒu Hànyǔ kè, wǎnshang shí diǎn bàn shuìjiào.',
        vi: 'Được thôi! Ba giờ chiều mình có lớp tiếng Trung, tối mười giờ rưỡi đi ngủ.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-11-1',
        promptVi: 'Cách nói "8 giờ 30 phút sáng" tự nhiên nhất trong tiếng Trung là:',
        options: [
          '八点半早上',
          '早上八点半',
          '八半点早上',
          '早上半八点',
        ],
        correctIndex: 1,
        explanationVi:
          'Thời gian xếp từ lớn đến nhỏ: Buổi (早上) → Giờ (八点) → Phút/Rưỡi (半).',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-11-2',
        promptVi: 'Đặt từ chỉ thời gian đúng vị trí cho câu "Tôi đi ngủ lúc 10 giờ tối":',
        options: [
          '我睡觉晚上十点。',
          '我晚上十点睡觉。',
          '我十点睡觉晚上。',
          '睡觉我晚上十点。',
        ],
        correctIndex: 1,
        explanationVi:
          'Từ chỉ thời gian (晚上十点) đứng TRƯỚC động từ chính (hoặc đầu câu trước chủ ngữ).',
        grammarId: 'g-hsk1-09',
      },
      {
        id: 'q-hsk1-11-3',
        promptVi: 'Chọn câu đúng để nói "2 giờ chiều":',
        options: ['下午二点', '下午两点', '两点下午', '二点下午'],
        correctIndex: 1,
        explanationVi:
          'Khi nói 2 giờ, phải dùng 两点 (liǎng diǎn), không dùng 二点.',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-11-4',
        promptVi: 'Chọn thứ tự đúng khi câu có CẢ thời gian và địa điểm:',
        options: [
          '我在学校中午十二点吃饭。',
          '我中午十二点在学校吃饭。',
          '我吃饭中午十二点在学校。',
          '我在学校吃饭中午十二点。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trật tự chuẩn tiếng Trung: Chủ ngữ + Thời gian + Địa điểm (在...) + Động từ.',
        grammarId: 'g-hsk1-09',
      },
    ],
  },
  {
    id: 'course-hsk1-12',
    level: 1,
    lessonNumber: 12,
    titleZh: '明天天气怎么样',
    titlePinyin: 'Míngtiān tiānqì zěnmeyàng',
    titleVi: 'Thời tiết & bốn mùa',
    summaryVi:
      'Hỏi thăm thời tiết với 怎么样, cảm thán bằng 太……了 và miêu tả nóng lạnh, mưa gió bằng câu vị ngữ tính từ.',
    vocabIds: [
      'hsk30-1-364', // 天气
      'hsk30-1-362', // 太
      'hsk30-1-308', // 热
      'hsk30-1-214', // 冷
      'hsk30-1-400', // 下雨
      'hsk30-1-112', // 风
      'hsk30-1-455', // 雨
      'hsk30-1-466', // 怎么
      'hsk30-1-330', // 身体
      'hsk30-1-052', // 穿
      'hsk30-1-363', // 天
    ],
    grammarIds: ['g-hsk1-10', 'g-hsk1-05'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '大卫，明天天气怎么样？',
        pinyin: 'Dàwèi, míngtiān tiānqì zěnmeyàng?',
        vi: 'David, thời tiết ngày mai thế nào?',
      },
      {
        speaker: '大卫',
        zh: '今天太热了，但是明天会下雨，也会刮大风。',
        pinyin: 'Jīntiān tài rè le, dànshì míngtiān huì xiàyǔ, yě huì guā dàfēng.',
        vi: 'Hôm nay nóng quá trời, nhưng ngày mai sẽ mưa, lại có gió to nữa.',
      },
      {
        speaker: '小兰',
        zh: '明天冷不冷？',
        pinyin: 'Míngtiān lěng bù lěng?',
        vi: 'Ngày mai có lạnh không?',
      },
      {
        speaker: '大卫',
        zh: '不太冷，但是下雨的时候风很大，你要多穿一点儿衣服。',
        pinyin: 'Bú tài lěng, dànshì xiàyǔ de shíhou fēng hěn dà, nǐ yào duō chuān yìdiǎnr yīfu.',
        vi: 'Không lạnh lắm, nhưng lúc mưa gió rất to, bạn nên mặc thêm chút quần áo.',
      },
      {
        speaker: '小兰',
        zh: '谢谢你！最近天气变化很大，你也要注意身体，多喝水。',
        pinyin: 'Xièxie nǐ! Zuìjìn tiānqì biànhuà hěn dà, nǐ yě yào zhùyì shēntǐ, duō hē shuǐ.',
        vi: 'Cảm ơn bạn! Dạo này thời tiết thay đổi nhiều, bạn cũng nhớ giữ gìn sức khỏe, uống nhiều nước nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-12-1',
        promptVi: 'Hoàn thành câu cảm thán "Hôm nay nóng quá!":',
        sentenceZh: '今天 ______ 热 ______ ！',
        options: ['太……了', '很……吗', '在……呢', '是……的'],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc cảm thán mức độ cao: 太 + Tính từ + 了！ (太热了 = nóng quá đi!).',
        grammarId: 'g-hsk1-10',
      },
      {
        id: 'q-hsk1-12-2',
        promptVi: 'Chọn dạng phủ định ĐÚNG cho cấu trúc 太……了 ("Không lạnh lắm"):',
        options: ['太不冷了。', '不太冷。', '没有太冷了。', '不是太冷。'],
        correctIndex: 1,
        explanationVi:
          'Dạng phủ định "không ... lắm" dùng 不太 + Tính từ (không thêm 了 ở cuối).',
        grammarId: 'g-hsk1-10',
      },
      {
        id: 'q-hsk1-12-3',
        promptVi: 'Câu hỏi "Thời tiết ngày mai như thế nào?" viết đúng là:',
        options: [
          '明天天气怎么样？',
          '明天天气怎么样吗？',
          '怎么样明天天气？',
          '明天天气是什么？',
        ],
        correctIndex: 0,
        explanationVi:
          '怎么样 (zěnmeyàng) đặt ở cuối câu để hỏi tình trạng, chất lượng và không kèm 吗.',
        grammarId: 'g-hsk1-05',
      },
      {
        id: 'q-hsk1-12-4',
        promptVi: 'Chọn câu miêu tả tự nhiên rằng "Hôm nay gió rất to":',
        options: [
          '今天风是大。',
          '今天风很大。',
          '今天风有大。',
          '今天风太。',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu vị ngữ tính từ dùng 很 + Tính từ (很大), không dùng 是.',
        grammarId: 'g-hsk1-05',
      },
    ],
  },
  {
    id: 'course-hsk1-13',
    level: 1,
    lessonNumber: 13,
    titleZh: '他在学做中国菜呢',
    titlePinyin: 'Tā zài xué zuò Zhōngguó cài ne',
    titleVi: 'Hành động đang diễn ra',
    summaryVi:
      'Diễn tả hành động đang diễn ra ngay tại thời điểm nói với cấu trúc 在 + Động từ + 呢 và các hoạt động giải trí hằng ngày.',
    vocabIds: [
      'hsk30-1-461', // 在
      'hsk30-1-273', // 呢
      'hsk30-1-059', // 打电话
      'hsk30-1-042', // 唱歌
      'hsk30-1-325', // 上网
      'hsk30-1-061', // 打球
      'hsk30-1-422', // 学
      'hsk30-1-375', // 玩儿
      'hsk30-1-377', // 晚饭
      'hsk30-1-233', // 忙
      'hsk30-1-080', // 电话
    ],
    grammarIds: ['g-hsk1-11', 'g-hsk1-07'],
    dialogue: [
      {
        speaker: '安娜',
        zh: '喂，李文，你现在在做什么呢？',
        pinyin: 'Wéi, Lǐ Wén, nǐ xiànzài zài zuò shénme ne?',
        vi: 'Alô, Lý Văn, bây giờ bạn đang làm gì thế?',
      },
      {
        speaker: '李文',
        zh: '我在看书呢。我哥哥在厨房学做中国菜呢！',
        pinyin: 'Wǒ zài kànshū ne. Wǒ gēge zài chúfáng xué zuò Zhōngguó cài ne!',
        vi: 'Mình đang đọc sách. Anh trai mình đang học nấu món Trung Quốc trong bếp đấy!',
      },
      {
        speaker: '安娜',
        zh: '真的吗？你哥哥会做晚饭了？',
        pinyin: 'Zhēn de ma? Nǐ gēge huì zuò wǎnfàn le?',
        vi: 'Thật à? Anh trai bạn biết nấu bữa tối rồi cơ à?',
      },
      {
        speaker: '李文',
        zh: '对呀，他一边上网看视频，一边学做菜，还唱歌呢！',
        pinyin: 'Duì ya, tā yìbiān shàngwǎng kàn shìpín, yìbiān xué zuòcài, hái chànggē ne!',
        vi: 'Đúng rồi, anh ấy vừa lên mạng xem video vừa học nấu ăn, lại còn hát nữa cơ!',
      },
      {
        speaker: '安娜',
        zh: '哈哈，真开心！大卫呢，他在打球吗？',
        pinyin: 'Hāhā, zhēn kāixīn! Dàwèi ne, tā zài dǎqiú ma?',
        vi: 'Haha, vui thật đấy! Còn David, cậu ấy đang chơi bóng à?',
      },
      {
        speaker: '李文',
        zh: '没有，他没在打球，他在给妈妈打电话呢。',
        pinyin: 'Méiyǒu, tā méi zài dǎqiú, tā zài gěi māma dǎ diànhuà ne.',
        vi: 'Không, cậu ấy không chơi bóng đâu, cậu ấy đang gọi điện cho mẹ.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-13-1',
        promptVi: 'Câu nào diễn tả hành động ĐANG diễn ra ngay lúc nói?',
        options: [
          '他学做中国菜了。',
          '他在学做中国菜呢。',
          '他想学做中国菜。',
          '他会做中国菜。',
        ],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc 在 + Động từ (+ Tân ngữ) + 呢 biểu thị hành động đang diễn ra.',
        grammarId: 'g-hsk1-11',
      },
      {
        id: 'q-hsk1-13-2',
        promptVi: 'Phủ định đúng cho câu "他在看电视呢" (Anh ấy đang xem TV) là:',
        options: [
          '他没在看电视。',
          '他不在看电视呢。',
          '他不看电视呢。',
          '他没有呢看电视。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định hành động đang diễn ra dùng 没(有) + 在 + Động từ (và bỏ 呢 ở cuối).',
        grammarId: 'g-hsk1-11',
      },
      {
        id: 'q-hsk1-13-3',
        promptVi: 'Điền từ thích hợp để hoàn thành câu hỏi hành động đang diễn ra:',
        sentenceZh: '你现在 ______ 给谁打电话 ______ ？',
        options: ['在……呢', '太……了', '是……的', '会……吗'],
        correctIndex: 0,
        explanationVi:
          '在……呢 kết hợp với đại từ nghi vấn 谁 để hỏi "bạn đang gọi điện cho ai thế?".',
        grammarId: 'g-hsk1-11',
      },
      {
        id: 'q-hsk1-13-4',
        promptVi: 'Chọn câu đúng nghĩa "Tôi sẽ biết nấu món Trung Quốc":',
        options: [
          '我会做中国菜。',
          '我在做中国菜。',
          '我太做中国菜了。',
          '我有做中国菜。',
        ],
        correctIndex: 0,
        explanationVi:
          '会 + Động từ diễn tả khả năng/kỹ năng có thể làm được việc gì.',
        grammarId: 'g-hsk1-07',
      },
    ],
  },
  {
    id: 'course-hsk1-14',
    level: 1,
    lessonNumber: 14,
    titleZh: '她买了不少衣服',
    titlePinyin: 'Tā mǎi le bùshǎo yīfu',
    titleVi: 'Mua sắm & giá cả',
    summaryVi:
      'Giao tiếp mua sắm tại trung tâm thương mại, khen quần áo đẹp, so giá đắt rẻ với 太……了 và lượng từ mua sắm.',
    vocabIds: [
      'hsk30-1-231', // 买
      'hsk30-1-318', // 商店
      'hsk30-1-317', // 商场
      'hsk30-1-441', // 衣服
      'hsk30-1-129', // 贵
      'hsk30-1-328', // 少
      'hsk30-1-096', // 多
      'hsk30-1-390', // 喜欢
      'hsk30-1-088', // 东西
      'hsk30-1-142', // 好看
      'hsk30-1-415', // 新
      'hsk30-1-016', // 包
    ],
    grammarIds: ['g-hsk1-10', 'g-hsk1-08'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '小兰，你今天上午去哪儿了？',
        pinyin: 'Xiǎolán, nǐ jīntiān shàngwǔ qù nǎr le?',
        vi: 'Tiểu Lan, sáng nay bạn đã đi đâu thế?',
      },
      {
        speaker: '小兰',
        zh: '我和安娜去商场买东西了，她买了不少衣服！',
        pinyin: 'Wǒ hé Ānnà qù shāngchǎng mǎi dōngxi le, tā mǎi le bùshǎo yīfu!',
        vi: 'Mình với Anna đi trung tâm thương mại mua sắm, cậu ấy mua không ít quần áo luôn!',
      },
      {
        speaker: '大卫',
        zh: '那家商店的衣服贵不贵？',
        pinyin: 'Nà jiā shāngdiàn de yīfu guì bú guì?',
        vi: 'Quần áo ở cửa hàng đó có đắt không?',
      },
      {
        speaker: '小兰',
        zh: '不太贵，而且衣服都很新、很好看！',
        pinyin: 'Bú tài guì, érqiě yīfu dōu hěn xīn, hěn hǎokàn!',
        vi: 'Không đắt lắm, mà quần áo đều rất mới, rất đẹp!',
      },
      {
        speaker: '大卫',
        zh: '你买了什么东西？',
        pinyin: 'Nǐ mǎi le shénme dōngxi?',
        vi: 'Bạn đã mua gì thế?',
      },
      {
        speaker: '小兰',
        zh: '我买了一个新包，我很喜欢，太好看了！',
        pinyin: 'Wǒ mǎi le yí gè xīn bāo, wǒ hěn xǐhuan, tài hǎokàn le!',
        vi: 'Mình mua một chiếc túi mới, mình thích lắm, đẹp quá trời luôn!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-14-1',
        promptVi: 'Hoàn thành câu cảm thán "Chiếc túi này đẹp quá!":',
        sentenceZh: '这个包 ______ 好看 ______ ！',
        options: ['太……了', '在……呢', '是……的', '很……吗'],
        correctIndex: 0,
        explanationVi:
          '太 + Tính từ + 了 dùng để cảm thán mức độ cao ("đẹp quá!").',
        grammarId: 'g-hsk1-10',
      },
      {
        id: 'q-hsk1-14-2',
        promptVi: 'Câu nào mang nghĩa "Quần áo ở đây không đắt lắm"?',
        options: [
          '这儿的衣服太不贵了。',
          '这儿的衣服不太贵。',
          '这儿的衣服没有贵了。',
          '这儿的衣服不是贵。',
        ],
        correctIndex: 1,
        explanationVi:
          '不太 + Tính từ mang nghĩa "không ... lắm" (không dùng 了 ở cuối).',
        grammarId: 'g-hsk1-10',
      },
      {
        id: 'q-hsk1-14-3',
        promptVi: 'Chọn cụm Số từ + Lượng từ + Danh từ ĐÚNG:',
        options: ['两新包', '两个新包', '二个新包', '新包两个'],
        correctIndex: 1,
        explanationVi:
          'Dùng 两 + lượng từ 个 + danh từ (两个新包 = hai chiếc túi mới).',
        grammarId: 'g-hsk1-08',
      },
      {
        id: 'q-hsk1-14-4',
        promptVi: 'Trong câu "她买了不少衣服", từ "不少" có nghĩa là gì?',
        options: [
          'Rất ít',
          'Không ít (khá nhiều)',
          'Không đắt',
          'Không mới',
        ],
        correctIndex: 1,
        explanationVi:
          '不少 (bùshǎo) nghĩa là "không ít / khá nhiều".',
        grammarId: 'g-hsk1-08',
      },
    ],
  },
  {
    id: 'course-hsk1-15',
    level: 1,
    lessonNumber: 15,
    titleZh: '大兴机场见！',
    titlePinyin: 'Dàxīng jīchǎng jiàn!',
    titleVi: 'Di chuyển & hẹn gặp',
    summaryVi:
      'Nói về phương tiện giao thông (máy bay, tàu hỏa, ô tô), hẹn gặp ở sân bay và nhấn mạnh thời gian/phương thức quá khứ với 是……的.',
    vocabIds: [
      'hsk30-1-163', // 机场
      'hsk30-1-109', // 飞机
      'hsk30-1-162', // 火车
      'hsk30-1-191', // 开车
      'hsk30-1-497', // 走路
      'hsk30-1-155', // 回
      'hsk30-1-207', // 来
      'hsk30-1-065', // 到
      'hsk30-1-175', // 见面
      'hsk30-1-294', // 汽车
      'hsk30-1-467', // 站
      'hsk30-1-457', // 远
    ],
    grammarIds: ['g-hsk1-12', 'g-hsk1-09'],
    dialogue: [
      {
        speaker: '李文',
        zh: '安娜，你是怎么来北京的？',
        pinyin: 'Ānnà, nǐ shì zěnme lái Běijīng de?',
        vi: 'Anna, bạn đã đến Bắc Kinh bằng cách nào thế?',
      },
      {
        speaker: '安娜',
        zh: '我是坐飞机来的，昨天下午到大兴机场的。',
        pinyin: 'Wǒ shì zuò fēijī lái de, zuótiān xiàwǔ dào Dàxīng jīchǎng de.',
        vi: 'Mình đi máy bay đến, chiều hôm qua đã tới sân bay Đại Hưng.',
      },
      {
        speaker: '李文',
        zh: '大兴机场离市中心有点儿远，你是开车回学校的吗？',
        pinyin: 'Dàxīng jīchǎng lí shìzhōngxīn yǒudiǎnr yuǎn, nǐ shì kāichē huí xuéxiào de ma?',
        vi: 'Sân bay Đại Hưng hơi xa trung tâm thành phố, bạn đi ô tô về trường à?',
      },
      {
        speaker: '安娜',
        zh: '不是，我是坐火车到车站，再走路回学校的。',
        pinyin: 'Bú shì, wǒ shì zuò huǒchē dào chēzhàn, zài zǒulù huí xuéxiào de.',
        vi: 'Không, mình đi tàu đến ga rồi đi bộ về trường.',
      },
      {
        speaker: '李文',
        zh: '下个星期我也坐飞机回上海，明天我们什么时候见面？',
        pinyin: 'Xià gè xīngqī wǒ yě zuò fēijī huí Shànghǎi, míngtiān wǒmen shénme shíhou jiànmiàn?',
        vi: 'Tuần sau mình cũng bay về Thượng Hải, ngày mai mấy giờ chúng mình gặp nhau?',
      },
      {
        speaker: '安娜',
        zh: '明天上午九点，我们在大兴机场见！',
        pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒmen zài Dàxīng jīchǎng jiàn!',
        vi: 'Chín giờ sáng mai, chúng mình gặp nhau ở sân bay Đại Hưng nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk1-15-1',
        promptVi: 'Để nhấn mạnh PHƯƠNG TIỆN đã dùng để đến Bắc Kinh ("Tôi đi máy bay đến"), chọn câu đúng:',
        options: [
          '我是坐飞机来的。',
          '我坐飞机是的来。',
          '我在坐飞机来呢。',
          '我太坐飞机来了。',
        ],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc 是 + [Thời gian / Địa điểm / Phương thức] + Động từ + 的 dùng để nhấn mạnh chi tiết của sự việc đã xảy ra.',
        grammarId: 'g-hsk1-12',
      },
      {
        id: 'q-hsk1-15-2',
        promptVi: 'Điền cặp từ thích hợp để hỏi thời điểm đã xảy ra trong quá khứ:',
        sentenceZh: '你 ______ 什么时候到机场 ______ ？',
        options: ['在……呢', '是……的', '太……了', '有……吗'],
        correctIndex: 1,
        explanationVi:
          'Dùng 是……的 để hỏi nhấn mạnh thời gian đã đến sân bay.',
        grammarId: 'g-hsk1-12',
      },
      {
        id: 'q-hsk1-15-3',
        promptVi: 'Chọn câu đúng nghĩa "Chúng mình gặp nhau ở sân bay Đại Hưng":',
        options: [
          '我们见面在大兴机场。',
          '我们在大兴机场见面。',
          '我们大兴机场在见面。',
          '在大兴机场见面我们吗。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trạng ngữ địa điểm 在大兴机场 đứng trước động từ 见面.',
        grammarId: 'g-hsk1-09',
      },
      {
        id: 'q-hsk1-15-4',
        promptVi: 'Phủ định của câu nhấn mạnh "他是坐火车来的" (Anh ấy đi tàu hỏa đến) là:',
        options: [
          '他不是坐火车来的。',
          '他没有坐火车来的。',
          '他是坐火车不来的。',
          '他不在坐火车来的。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định cấu trúc 是……的 chỉ cần đổi 是 thành 不是.',
        grammarId: 'g-hsk1-12',
      },
    ],
  },
];
