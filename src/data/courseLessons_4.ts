import type { CourseLesson } from '../types';

export const COURSE_LESSONS_4: CourseLesson[] = [
  // =========================================================================
  // HSK 3.0 Cấp 4 — 20 Bài khóa chuẩn 《新HSK教程4上/下》
  // =========================================================================
  {
    id: 'course-hsk4-01',
    level: 4,
    lessonNumber: 1,
    titleZh: '简单的爱情',
    titlePinyin: 'Jiǎndān de àiqíng',
    titleVi: 'Tình yêu giản dị',
    summaryVi:
      'Bàn về tình yêu bền vững, sự thấu hiểu giữa vợ chồng và luyện cấu trúc tăng tiến 不仅……而且…….',
    vocabIds: [
      'hsk30-4-005', // 爱护
      'hsk30-4-024', // 宝贝
      'hsk30-4-246', // 夫妇
      'hsk30-4-247', // 夫妻
      'hsk30-4-446', // 了解
      'hsk30-4-562', // 亲爱
      'hsk30-4-746', // 误会
      'hsk30-4-752', // 喜爱
      'hsk30-4-889', // 约会
      'hsk30-4-897', // 在乎
    ],
    grammarIds: ['g-hsk4-01'],
    dialogue: [
      {
        speaker: '林娜',
        zh: '你看公园里那对老夫妇，每天傍晚都手牵手散步，真是让人羡慕。',
        pinyin: 'Nǐ kàn gōngyuán lǐ nà duì lǎo fūfù, měitiān bàngwǎn dōu shǒu qiān shǒu sànbù, zhēn shì ràng rén xiànmù.',
        vi: 'Cậu nhìn đôi vợ chồng già trong công viên kìa, chiều tối nào cũng nắm tay nhau đi dạo, thật đáng ngưỡng mộ.',
      },
      {
        speaker: '周明',
        zh: '是啊，他们结婚四十年了，不仅很少吵架，而且一直都很在乎对方的感受。',
        pinyin: 'Shì a, tāmen jiéhūn sìshí nián le, bùjǐn hěn shǎo chǎojià, érqiě yìzhí dōu hěn zàihu duìfāng de gǎnshòu.',
        vi: 'Đúng thế, họ kết hôn bốn mươi năm rồi, không chỉ ít khi cãi vã mà còn luôn rất quan tâm tới cảm nhận của đối phương.',
      },
      {
        speaker: '林娜',
        zh: '其实简单的爱情不需要多浪漫的约会，关键是夫妻之间要彼此了解和爱护。',
        pinyin: 'Qíshí jiǎndān de àiqíng bù xūyào duō làngmàn de yuēhuì, guānjiàn shì fūqī zhījiān yào bǐcǐ liǎojiě hé àihù.',
        vi: 'Thật ra tình yêu giản dị chẳng cần những buổi hẹn hò quá lãng mạn, mấu chốt là vợ chồng phải thấu hiểu và yêu thương nhau.',
      },
      {
        speaker: '周明',
        zh: '没错！就算偶尔产生误会，只要坐下来好好沟通，感情反而会越来越深。',
        pinyin: 'Méicuò! Jiùsuàn ǒu’ěr chǎnshēng wùhuì, zhǐyào zuò xiàlái hǎohǎo gōutōng, gǎnqíng fǎn’ér huì yuèláiyuè shēn.',
        vi: 'Chuẩn rồi! Cho dù thi thoảng nảy sinh hiểu lầm, chỉ cần ngồi xuống trò chuyện tử tế, tình cảm ngược lại sẽ càng thêm sâu đậm.',
      },
      {
        speaker: '林娜',
        zh: '说得真好，陪伴和理解才是最长久的幸福。',
        pinyin: 'Shuō de zhēn hǎo, péibàn hé lǐjiě cái shì zuì chángjiǔ de xìngfú.',
        vi: 'Nói hay lắm, sự đồng hành và thấu hiểu mới chính là hạnh phúc lâu bền nhất.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-01-1',
        promptVi: 'Chọn câu đặt vị trí chủ ngữ ĐÚNG với cấu trúc 不仅……而且…… (cùng một chủ ngữ):',
        options: [
          '不仅他很细心，而且很温柔。',
          '他不仅很细心，而且很温柔。',
          '他不仅很细心，而且他温柔很。',
          '不仅他细心，而且温柔。',
        ],
        correctIndex: 1,
        explanationVi: 'Khi hai vế có CÙNG chủ ngữ, chủ ngữ đứng TRƯỚC 不仅: 他不仅……，而且…….',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-01-2',
        promptVi: 'Khi hai vế có KHÁC chủ ngữ ("Không chỉ tôi thích, mà bố mẹ tôi cũng rất quý anh ấy"), câu nào ĐÚNG?',
        options: [
          '我不仅喜欢他，而且我父母也很喜欢他。',
          '不仅我喜欢他，而且我父母也很喜欢他。',
          '我喜欢他不仅，而且父母也喜欢他。',
          '不仅喜欢他我，而且父母喜欢他。',
        ],
        correctIndex: 1,
        explanationVi: 'Khi hai vế KHÁC chủ ngữ, 不仅 phải đặt TRƯỚC chủ ngữ thứ nhất: 不仅 A……，而且 B也…….',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-01-3',
        promptVi: 'Hoàn thành câu: "Tình yêu giản dị không chỉ cần lãng mạn mà còn cần sự bao dung":',
        sentenceZh: '爱情 ______ 需要浪漫，______ 需要彼此的包容。',
        options: ['不仅 / 而且', '即使 / 也', '既然 / 就', '尽管 / 还是'],
        correctIndex: 0,
        explanationVi: '不仅……而且…… diễn tả quan hệ tăng tiến ("không những... mà còn...").',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-01-4',
        promptVi: 'Trong câu "他们不仅互相了解，还非常信任对方", phó từ 还 có tác dụng gì?',
        options: [
          'Thay thế cho 而且 ở vế tăng tiến.',
          'Biểu thị sự đối lập tương phản.',
          'Biểu thị hành động chưa xảy ra.',
          'Biểu thị giả thiết nhượng bộ.',
        ],
        correctIndex: 0,
        explanationVi: '不仅 có thể kết hợp với 而且, 还 hoặc 也 ở vế sau để tạo câu tăng tiến.',
        grammarId: 'g-hsk4-01',
      },
    ],
  },
  {
    id: 'course-hsk4-02',
    level: 4,
    lessonNumber: 2,
    titleZh: '真正的朋友',
    titlePinyin: 'Zhēnzhèng de péngyou',
    titleVi: 'Người bạn thực sự',
    summaryVi:
      'Suy ngẫm về giá trị của tình bạn chân thành và luyện cấu trúc giả thiết nhượng bộ 即使……也…….',
    vocabIds: [
      'hsk30-4-086', // 诚实
      'hsk30-4-087', // 诚信
      'hsk30-4-303', // 好友
      'hsk30-4-327', // 伙伴
      'hsk30-4-595', // 善良
      'hsk30-4-684', // 替
      'hsk30-4-700', // 痛快
      'hsk30-4-724', // 微信
      'hsk30-4-757', // 细致
      'hsk30-4-843', // 依靠
    ],
    grammarIds: ['g-hsk4-02'],
    dialogue: [
      {
        speaker: '周明',
        zh: '昨天晚上我跟大学好友聊了两个小时微信，感觉心里痛快多了！',
        pinyin: 'Zuótiān wǎnshang wǒ gēn dàxué hǎoyǒu liáo le liǎng ge xiǎoshí Wēixìn, gǎnjué xīnlǐ tòngkuai duō le!',
        vi: 'Tối qua mình trò chuyện WeChat hai tiếng với người bạn thân thời đại học, cảm thấy trong lòng nhẹ nhõm hẳn!',
      },
      {
        speaker: '林娜',
        zh: '真好！你们毕业这么多年了，平时工作都忙，联系会不会变少？',
        pinyin: 'Zhēn hǎo! Nǐmen bìyè zhème duō nián le, píngshí gōngzuò dōu máng, liánxì huì bu huì biàn shǎo?',
        vi: 'Thích thật! Các cậu tốt nghiệp bao nhiêu năm rồi, bình thường công việc đều bận, liên lạc có bị ít đi không?',
      },
      {
        speaker: '周明',
        zh: '真正的朋友就是这样，即使很久不联系，一见面也一点儿都不觉得陌生。',
        pinyin: 'Zhēnzhèng de péngyou jiù shì zhèyàng, jíshǐ hěn jiǔ bù liánxì, yí jiànmiàn yě yìdiǎnr dōu bù juéde mòshēng.',
        vi: 'Bạn bè thực sự là như vậy đấy, cho dù rất lâu không liên lạc, vừa gặp mặt cũng chẳng hề thấy xa lạ chút nào.',
      },
      {
        speaker: '林娜',
        zh: '我非常赞同！而且诚实善良的好伙伴，会在你犯错时直接提醒你，而不是只说好听的话。',
        pinyin: 'Wǒ fēicháng zàntóng! Érqiě chéngshí shànliáng de hǎo huǒbàn, huì zài nǐ fàncuò shí zhíjiē tíxǐng nǐ, ér búshì zhǐ shuō hǎotīng de huà.',
        vi: 'Mình hoàn toàn đồng tình! Hơn nữa người bạn chân thành lương thiện sẽ thẳng thắn nhắc nhở khi cậu mắc lỗi, chứ không chỉ nói lời dễ nghe.',
      },
      {
        speaker: '周明',
        zh: '没错，在遇到困难时能互相依靠、替对方着想，这样的友谊值得珍惜一辈子。',
        pinyin: 'Méicuò, zài yùdào kùnnan shí néng hùxiāng yīkào, tì duìfāng zhuóxiǎng, zhèyàng de yǒuyì zhídé zhēnxī yíbèizi.',
        vi: 'Đúng vậy, khi gặp khó khăn có thể nương tựa lẫn nhau, nghĩ cho đối phương, tình bạn như thế đáng trân trọng cả đời.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-02-1',
        promptVi: 'Hoàn thành câu giả thiết nhượng bộ "Cho dù ở hai thành phố khác nhau, tình bạn của chúng tôi cũng không thay đổi":',
        sentenceZh: '______ 在不同的城市，我们的友谊 ______ 不会改变。',
        options: ['即使 / 也', '既然 / 就', '不仅 / 而且', '因为 / 所以'],
        correctIndex: 0,
        explanationVi: '即使……也…… dùng để đưa ra giả thiết nhượng bộ ("cho dù... thì cũng...").',
        grammarId: 'g-hsk4-02',
      },
      {
        id: 'q-hsk4-02-2',
        promptVi: 'Điểm khác nhau cốt lõi giữa 即使……也…… và 尽管……还是…… là gì?',
        options: [
          '即使 nêu tình huống giả thiết (chưa chắc đã xảy ra); 尽管 nêu sự thật đã/đang tồn tại.',
          '即使 dùng cho quá khứ; 尽管 dùng cho tương lai.',
          'Hai cấu trúc hoàn toàn giống nhau.',
          '即使 chỉ dùng trong câu hỏi.',
        ],
        correctIndex: 0,
        explanationVi: '即使……也…… là giả thiết nhượng bộ; còn 尽管……但是/还是…… là nhượng bộ thực tế.',
        grammarId: 'g-hsk4-02',
      },
      {
        id: 'q-hsk4-02-3',
        promptVi: 'Chọn câu ĐÚNG ngữ pháp với 即使:',
        options: [
          '即使工作再忙，他也会抽空帮朋友。',
          '即使工作再忙，但是他会帮朋友。',
          '即使工作再忙，所以他帮朋友。',
          '即使工作再忙，他才帮朋友。',
        ],
        correctIndex: 0,
        explanationVi: 'Vế sau của 即使 bắt buộc đi với phó từ 也 (không dùng 但是 hay 所以).',
        grammarId: 'g-hsk4-02',
      },
      {
        id: 'q-hsk4-02-4',
        promptVi: 'Dịch đúng câu "即使别人误会你，真正的朋友也会相信你":',
        options: [
          'Vì người khác hiểu lầm bạn nên bạn thân tin bạn.',
          'Cho dù người khác hiểu lầm bạn, người bạn thực sự vẫn sẽ tin tưởng bạn.',
          'Chỉ khi người khác hiểu lầm bạn thì bạn mới có bạn thân.',
          'Mặc dù không ai hiểu lầm bạn nhưng bạn thân không tin bạn.',
        ],
        correctIndex: 1,
        explanationVi: '即使……也…… dịch tự nhiên là "cho dù... cũng vẫn...".',
        grammarId: 'g-hsk4-02',
      },
    ],
  },
  {
    id: 'course-hsk4-03',
    level: 4,
    lessonNumber: 3,
    titleZh: '经理对我印象不错',
    titlePinyin: 'Jīnglǐ duì wǒ yìnxiàng búcuò',
    titleVi: 'Giám đốc có ấn tượng khá tốt về tôi',
    summaryVi:
      'Học cách chuẩn bị phỏng vấn xin việc, thể hiện sự tự tin và luyện câu nhượng bộ thực tế 尽管……还是 / 但是…….',
    vocabIds: [
      'hsk30-4-083', // 承担
      'hsk30-4-102', // 出色
      'hsk30-4-335', // 机遇
      'hsk30-4-365', // 简历
      'hsk30-4-409', // 具备
      'hsk30-4-474', // 录取
      'hsk30-4-501', // 面试
      'hsk30-4-521', // 能干
      'hsk30-4-900', // 赞赏
      'hsk30-4-961', // 自信
    ],
    grammarIds: ['g-hsk4-03'],
    dialogue: [
      {
        speaker: '陈明',
        zh: '小赵，听说你上午去那家外企面试了，感觉怎么样？',
        pinyin: 'Xiǎo Zhào, tīngshuō nǐ shàngwǔ qù nà jiā wàiqǐ miànshì le, gǎnjué zěnmeyàng?',
        vi: 'Tiểu Triệu, nghe nói sáng nay cậu đi phỏng vấn ở công ty nước ngoài đó, cảm giác thế nào?',
      },
      {
        speaker: '小赵',
        zh: '尽管我刚毕业、工作经验不多，但经理对我印象不错，还赞赏我回答得很自信！',
        pinyin: 'Jǐnguǎn wǒ gāng bìyè, gōngzuò jīngyàn bù duō, dàn jīnglǐ duì wǒ yìnxiàng búcuò, hái zànshǎng wǒ huídá de hěn zìxìn!',
        vi: 'Mặc dù mình mới tốt nghiệp, kinh nghiệm làm việc chưa nhiều, nhưng giám đốc có ấn tượng khá tốt về mình, còn khen mình trả lời rất tự tin!',
      },
      {
        speaker: '陈明',
        zh: '太棒了！你之前把简历改了好几遍，准备得这么充分，难怪表现这么出色。',
        pinyin: 'Tài bàng le! Nǐ zhīqián bǎ jiǎnlì gǎi le hǎo jǐ biàn, zhǔnbèi de zhème chōngfèn, nánguài biǎoxiàn zhème chūsè.',
        vi: 'Tuyệt quá! Trước đó cậu sửa CV mấy lần liền, chuẩn bị chu đáo thế, thảo nào thể hiện xuất sắc vậy.',
      },
      {
        speaker: '小赵',
        zh: '经理说这个岗位需要能干、敢于承担责任的人，他觉得我具备这些条件。',
        pinyin: 'Jīnglǐ shuō zhège gǎngwèi xūyào nénggàn, gǎnyú chéngdān zérèn de rén, tā juéde wǒ jùbèi zhèxiē tiáojiàn.',
        vi: 'Giám đốc nói vị trí này cần người giỏi giang, dám gánh vác trách nhiệm, ông ấy thấy mình có đủ những tố chất đó.',
      },
      {
        speaker: '陈明',
        zh: '这真是个难得的机遇！祝你早日收到正式录取通知！',
        pinyin: 'Zhè zhēn shì gè nándé de jīyù! Zhù nǐ zǎorì shōudào zhèngshì lùqǔ tōngzhī!',
        vi: 'Đây đúng là cơ hội hiếm có! Chúc cậu sớm nhận được thông báo trúng tuyển chính thức!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-03-1',
        promptVi: 'Hoàn thành câu nhượng bộ thực tế "Mặc dù phỏng vấn rất căng thẳng nhưng anh ấy vẫn trả lời rất lưu loát":',
        sentenceZh: '______ 面试很紧张，他 ______ 回答得很流利。',
        options: ['尽管 / 还是', '即使 / 就', '既然 / 但是', '不仅 / 还是'],
        correctIndex: 0,
        explanationVi: '尽管……还是 / 但是…… dùng cho sự thật khách quan có tính tương phản ("mặc dù... nhưng vẫn...").',
        grammarId: 'g-hsk4-03',
      },
      {
        id: 'q-hsk4-03-2',
        promptVi: 'Chọn câu DÙNG ĐÚNG cấu trúc 尽管:',
        options: [
          '尽管这份工作压力很大，但是我还是想试试。',
          '尽管这份工作压力很大，所以我不想试试。',
          '尽管这份工作压力很大，也我想试试。',
          '这份工作尽管压力很大，因此我试试。',
        ],
        correctIndex: 0,
        explanationVi: '尽管 phối hợp với 但是 / 可是 / 还是 ở vế sau, không dùng với 所以 hay 因此.',
        grammarId: 'g-hsk4-03',
      },
      {
        id: 'q-hsk4-03-3',
        promptVi: 'Vì sao dùng 尽管 (chứ không dùng 即使) trong câu "尽管他经验不多，经理还是录取了他"?',
        options: [
          'Vì "anh ấy ít kinh nghiệm" là một SỰ THẬT đã/đang tồn tại.',
          'Vì 即使 không thể đứng đầu câu.',
          'Vì 尽管 chỉ dùng cho văn nói.',
          'Vì vế sau có chữ 经理.',
        ],
        correctIndex: 0,
        explanationVi: '尽管 biểu thị sự thật hiện hữu; 即使 biểu thị giả thiết.',
        grammarId: 'g-hsk4-03',
      },
      {
        id: 'q-hsk4-03-4',
        promptVi: 'Trong câu "尽管竞争很激烈，她依然保持着自信", từ 依然 tương đương với từ nào?',
        options: ['还是 (vẫn)', '所以 (cho nên)', '于是 (thế là)', '并且 (hơn nữa)'],
        correctIndex: 0,
        explanationVi: '依然 (vẫn như cũ) đồng nghĩa với 还是 khi đi cùng 尽管.',
        grammarId: 'g-hsk4-03',
      },
    ],
  },
  {
    id: 'course-hsk4-04',
    level: 4,
    lessonNumber: 4,
    titleZh: '不要太着急赚钱',
    titlePinyin: 'Búyào tài zháojí zhuànqián',
    titleVi: 'Đừng quá vội vàng kiếm tiền',
    summaryVi:
      'Thảo luận về tầm nhìn nghề nghiệp dài hạn, tích lũy kinh nghiệm trước khi kiếm tiền và luyện 不得不 cùng 来不及.',
    vocabIds: [
      'hsk30-4-057', // 财产
      'hsk30-4-058', // 财富
      'hsk30-4-147', // 待遇
      'hsk30-4-242', // 付出
      'hsk30-4-336', // 积累
      'hsk30-4-343', // 急忙
      'hsk30-4-443', // 老实
      'hsk30-4-634', // 收益
      'hsk30-4-702', // 投入
      'hsk30-4-704', // 投资
    ],
    grammarIds: ['g-hsk4-04'],
    dialogue: [
      {
        speaker: '小赵',
        zh: '王哥，我现在同时接了三份兼职，每天忙得连饭都来不及吃，就想多赚点儿钱。',
        pinyin: 'Wáng gē, wǒ xiànzài tóngshí jiē le sān fèn jiānzhí, měitiān máng de lián fàn dōu láibují chī, jiù xiǎng duō zhuàn diǎnr qián.',
        vi: 'Anh Vương, giờ em nhận liền ba việc làm thêm, ngày nào cũng bận đến mức không kịp ăn cơm, chỉ muốn kiếm thêm chút tiền.',
      },
      {
        speaker: '王哥',
        zh: '年轻时不要太着急赚钱。如果只顾着眼前的收益，反而会耽误长期的成长。',
        pinyin: 'Niánqīng shí búyào tài zháojí zhuànqián. Rúguǒ zhǐ gùzhe yǎnqián de shōuyì, fǎn’ér huì dānwu chángqī de chéngzhǎng.',
        vi: 'Còn trẻ đừng quá vội vàng kiếm tiền. Nếu chỉ chăm chăm vào lợi ích trước mắt, ngược lại sẽ làm lỡ sự phát triển lâu dài.',
      },
      {
        speaker: '小赵',
        zh: '我也知道，可是房租和生活费压力大，我不得不努力多挣一点儿。',
        pinyin: 'Wǒ yě zhīdào, kěshì fángzū hé shēnghuófèi yālì dà, wǒ bùdébù nǔlì duō zhèng yìdiǎnr.',
        vi: 'Em cũng biết vậy, nhưng áp lực tiền nhà và sinh hoạt phí lớn quá, em buộc phải cố gắng kiếm thêm một chút.',
      },
      {
        speaker: '王哥',
        zh: '理解！但最好的投资其实是投入时间积累专业能力。等能力强了，待遇和财富自然会跟着来。',
        pinyin: 'Lǐjiě! Dàn zuì hǎo de tóuzī qíshí shì tóurù shíjiān jīlěi zhuānyè nénglì. Děng nénglì qiáng le, dàiyù hé cáifù zìrán huì gēnzhe lái.',
        vi: 'Anh hiểu! Nhưng khoản đầu tư tốt nhất thật ra là đầu tư thời gian tích lũy năng lực chuyên môn. Khi năng lực mạnh rồi, đãi ngộ và tài sản tự khắc sẽ theo tới.',
      },
      {
        speaker: '小赵',
        zh: '谢谢王哥提醒！我打算停掉一份兼职，把精力放到核心专业上。',
        pinyin: 'Xièxie Wáng gē tíxǐng! Wǒ dǎsuàn tíngdiào yí fèn jiānzhí, bǎ jīnglì fàng dào héxīn zhuānyè shàng.',
        vi: 'Cảm ơn anh Vương nhắc nhở! Em định nghỉ bớt một việc làm thêm, dồn sức vào chuyên môn cốt lõi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-04-1',
        promptVi: 'Cụm từ 不得不 (bùdébù) biểu thị sắc thái gì?',
        options: [
          'Rất tự nguyện và vui vẻ làm',
          'Bất đắc dĩ, buộc phải làm vì hoàn cảnh không có lựa chọn khác',
          'Không cần thiết phải làm',
          'Không kịp thời gian để làm',
        ],
        correctIndex: 1,
        explanationVi: '不得不 (phủ định kép) mang nghĩa "đành phải, buộc phải" do tình thế bắt buộc.',
        grammarId: 'g-hsk4-04',
      },
      {
        id: 'q-hsk4-04-2',
        promptVi: 'Hoàn thành câu "Sắp muộn giờ họp rồi, không kịp ăn sáng nữa đâu":',
        sentenceZh: '开会快迟到了，______ 吃早饭了。',
        options: ['来不及', '不得不', '来得及', '不一定'],
        correctIndex: 0,
        explanationVi: '来不及 + Động từ nghĩa là "không kịp làm gì" vì thiếu thời gian.',
        grammarId: 'g-hsk4-04',
      },
      {
        id: 'q-hsk4-04-3',
        promptVi: 'Chọn câu DÙNG ĐÚNG 不得不:',
        options: [
          '因为突然下大雨，我们不得不取消了活动。',
          '因为天气很好，我们不得不去散步。',
          '他不得不来不及去机场。',
          '我不得不很喜欢这本书。',
        ],
        correctIndex: 0,
        explanationVi: '不得不 đi trước động từ hành động khi hoàn cảnh khách quan ép buộc.',
        grammarId: 'g-hsk4-04',
      },
      {
        id: 'q-hsk4-04-4',
        promptVi: 'Dạng khẳng định của 来不及 (không kịp) là:',
        options: ['来得及', '来很及', '得来及', '及得来'],
        correctIndex: 0,
        explanationVi: '来得及 (láidejí) nghĩa là "vẫn còn kịp".',
        grammarId: 'g-hsk4-04',
      },
    ],
  },
  {
    id: 'course-hsk4-05',
    level: 4,
    lessonNumber: 5,
    titleZh: '只买对的，不买贵的',
    titlePinyin: 'Zhǐ mǎi duì de, bù mǎi guì de',
    titleVi: 'Chỉ mua thứ phù hợp, không mua thứ đắt',
    summaryVi:
      'Học cách tiêu dùng thông minh, so sánh giá trị sử dụng và luyện câu suy luận tiền đề 既然……就…….',
    vocabIds: [
      'hsk30-4-131', // 打折
      'hsk30-4-196', // 对比
      'hsk30-4-255', // 高价
      'hsk30-4-272', // 购买
      'hsk30-4-273', // 购物
      'hsk30-4-329', // 货
      'hsk30-4-376', // 降价
      'hsk30-4-621', // 实用
      'hsk30-4-804', // 选择
      'hsk30-4-933', // 质量
    ],
    grammarIds: ['g-hsk4-05'],
    dialogue: [
      {
        speaker: '林娜',
        zh: '商场今天大打折，好多大牌衣服都在降价，你不想买几件吗？',
        pinyin: 'Shāngchǎng jīntiān dà dǎzhé, hǎo duō dàpái yīfu dōu zài jiàngjià, nǐ bù xiǎng mǎi jǐ jiàn ma?',
        vi: 'Trung tâm thương mại hôm nay giảm giá lớn, rất nhiều quần áo hàng hiệu đều hạ giá, cậu không muốn mua vài bộ sao?',
      },
      {
        speaker: '小美',
        zh: '我现在购物越来越理性了，只买对的，不买贵的。不需要的东西，再便宜也是浪费。',
        pinyin: 'Wǒ xiànzài gòuwù yuèláiyuè lǐxìng le, zhǐ mǎi duì de, bù mǎi guì de. Bù xūyào de dōngxi, zài piányi yě shì làngfèi.',
        vi: 'Giờ mình mua sắm ngày càng lý trí rồi, chỉ mua thứ phù hợp, không mua thứ đắt. Đồ không cần thì rẻ mấy cũng là lãng phí.',
      },
      {
        speaker: '林娜',
        zh: '有道理！刚才我试了一件高价外套，仔细对比了一下，其实款式并不适合我。',
        pinyin: 'Yǒu dàolǐ! Gāngcái wǒ shì le yí jiàn gāojià wàitào, zǐxì duìbǐ le yíxià, qíshí kuǎnshì bìng bú shìhé wǒ.',
        vi: 'Có lý đấy! Lúc nãy mình thử một chiếc áo khoác giá cao, so sánh kỹ lại thì kiểu dáng thật ra chẳng hợp với mình.',
      },
      {
        speaker: '小美',
        zh: '既然不适合，就别勉强购买了。我们可以看看那边实用、质量又好的基础款。',
        pinyin: 'Jìrán bú shìhé, jiù bié miǎnqiǎng gòumǎi le. Wǒmen kěyǐ kànkan nàbiān shíyòng, zhìliàng yòu hǎo de jīchǔkuǎn.',
        vi: 'Đã không hợp rồi thì đừng miễn cưỡng mua nữa. Chúng ta có thể sang kia xem mấy mẫu cơ bản vừa thực dụng vừa chất lượng tốt.',
      },
      {
        speaker: '林娜',
        zh: '好主意！学会理性选择，既省钱又舒心。',
        pinyin: 'Hǎo zhǔyi! Xuéhuì lǐxìng xuǎnzé, jì shěngqián yòu shūxīn.',
        vi: 'Ý hay đó! Học được cách lựa chọn lý trí, vừa tiết kiệm tiền vừa thoải mái tinh thần.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-05-1',
        promptVi: 'Hoàn thành câu suy luận "Đã không thích màu này rồi thì chọn màu khác đi":',
        sentenceZh: '______ 你不喜欢这个颜色，______ 换一种吧。',
        options: ['既然 / 就', '即使 / 也', '尽管 / 还是', '无论 / 都'],
        correctIndex: 0,
        explanationVi: '既然……就…… nêu một tiền đề đã xác định ("đã... rồi thì...") để suy ra kết luận hoặc đề nghị.',
        grammarId: 'g-hsk4-05',
      },
      {
        id: 'q-hsk4-05-2',
        promptVi: 'Phân biệt 既然……就…… với 因为……所以……:',
        options: [
          '既然 nhấn mạnh tiền đề đã biết để đưa ra đề nghị/suy luận chủ quan; 因为 chỉ nêu nguyên nhân khách quan.',
          '既然 chỉ dùng cho câu phủ định.',
          '因为 không dùng được với động từ.',
          'Hai cấu trúc không có sự khác biệt.',
        ],
        correctIndex: 0,
        explanationVi: '既然……就…… thường dùng khi cả người nói và người nghe đều đã biết sự thật đó, rồi rút ra lời khuyên/quyết định.',
        grammarId: 'g-hsk4-05',
      },
      {
        id: 'q-hsk4-05-3',
        promptVi: 'Chọn câu DÙNG ĐÚNG 既然……就……:',
        options: [
          '既然质量这么好，我就买这件吧。',
          '既然质量这么好，但是我不买。',
          '既然质量这么好，所以也买。',
          '既然质量这么好，虽然贵。',
        ],
        correctIndex: 0,
        explanationVi: 'Vế sau của 既然 thường dùng 就, 那(么) để nối kết luận hợp logic.',
        grammarId: 'g-hsk4-05',
      },
      {
        id: 'q-hsk4-05-4',
        promptVi: 'Dịch chính xác: "既然已经买了，就好好用吧":',
        options: [
          'Nếu sau này mua thì hãy dùng thật tốt.',
          'Đã lỡ mua rồi thì cứ dùng cho thật tốt đi.',
          'Mặc dù đã mua rồi nhưng không cần dùng.',
          'Cho dù có mua cũng không dùng tốt được.',
        ],
        correctIndex: 1,
        explanationVi: '既然已经……，就…… dịch là "đã... rồi thì...".',
        grammarId: 'g-hsk4-05',
      },
    ],
  },
  {
    id: 'course-hsk4-06',
    level: 4,
    lessonNumber: 6,
    titleZh: '一分钱一分货',
    titlePinyin: 'Yì fēn qián yì fēn huò',
    titleVi: 'Tiền nào của nấy',
    summaryVi:
      'Bàn về chất lượng sản phẩm, uy tín thương hiệu và luyện cấu trúc nhấn mạnh cực độ 连……都 / 也…….',
    vocabIds: [
      'hsk30-4-056', // 材料
      'hsk30-4-066', // 测试
      'hsk30-4-069', // 产品
      'hsk30-4-087', // 诚信
      'hsk30-4-154', // 担保
      'hsk30-4-364', // 检测
      'hsk30-4-538', // 品质
      'hsk30-4-690', // 挑选
      'hsk30-4-753', // 系列
      'hsk30-4-757', // 细致
    ],
    grammarIds: ['g-hsk4-06'],
    dialogue: [
      {
        speaker: '陈明',
        zh: '真倒霉！我上周在网上贪便宜买了个耳机，连一个星期都没用到就坏了！',
        pinyin: 'Zhēn dǎoméi! Wǒ shàng zhōu zài wǎngshang tān piányi mǎi le gè ěrjī, lián yí gè xīngqī dōu méi yòngdào jiù huài le!',
        vi: 'Xui quá! Tuần trước mình ham rẻ mua một chiếc tai nghe trên mạng, dùng còn chưa nổi một tuần đã hỏng rồi!',
      },
      {
        speaker: '周明',
        zh: '哈哈，老话说得好，“一分钱一分货”。价格太低的产品，材料和做工往往很难保证。',
        pinyin: 'Hāhā, lǎohuà shuō de hǎo, “yì fēn qián yì fēn huò”. Jiàgé tài dī de chǎnpǐn, cáiliào hé zuògōng wǎngwǎng hěn nán bǎozhèng.',
        vi: 'Ha ha, người xưa nói đúng lắm, "tiền nào của nấy". Sản phẩm giá quá thấp thì nguyên liệu và gia công thường rất khó đảm bảo.',
      },
      {
        speaker: '陈明',
        zh: '可不是嘛！连售后服务都没有，找商家退货他们根本不理我。',
        pinyin: 'Kě búshì ma! Lián shòuhòu fúwù dōu méiyǒu, zhǎo shāngjiā tuìhuò tāmen gēnběn bù lǐ wǒ.',
        vi: 'Chứ còn gì nữa! Ngay cả dịch vụ hậu mãi cũng không có, tìm người bán trả hàng thì họ chẳng thèm đoái hoài.',
      },
      {
        speaker: '周明',
        zh: '以后挑选电子产品，还是要选有诚信的品牌，经过严格检测、品质过关才放心。',
        pinyin: 'Yǐhòu tiāoxuǎn diànzǐ chǎnpǐn, háishì yào xuǎn yǒu chéngxìn de pǐnpái, jīngguò yángé jiǎncè, pǐnzhì guòguān cái fàngxīn.',
        vi: 'Sau này chọn mua đồ điện tử, vẫn nên chọn thương hiệu uy tín, qua kiểm định nghiêm ngặt và đạt chuẩn chất lượng mới yên tâm.',
      },
      {
        speaker: '陈明',
        zh: '这次真是花钱买教训了，下次宁愿多花点儿钱买耐用的！',
        pinyin: 'Zhè cì zhēn shì huāqián mǎi jiàoxun le, xià cì nìngyuàn duō huā diǎnr qián mǎi nàiyòng de!',
        vi: 'Lần này đúng là bỏ tiền mua bài học rồi, lần sau thà tốn thêm chút tiền mua đồ bền!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-06-1',
        promptVi: 'Hoàn thành câu nhấn mạnh cực độ "Ngay cả một xu anh ấy cũng không chịu bớt":',
        sentenceZh: '他 ______ 一分钱 ______ 不肯少。',
        options: ['连 / 都', '既 / 又', '不仅 / 也', '把 / 都'],
        correctIndex: 0,
        explanationVi: '连 + Thành phần cực độ + 都 / 也 + Động từ nhấn mạnh mức độ tột cùng ("ngay cả... cũng...").',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-06-2',
        promptVi: 'Chọn câu DÙNG ĐÚNG cấu trúc 连……都……:',
        options: [
          '这个品牌连包装都很细致。',
          '连这个品牌都很细致包装。',
          '这个品牌包装连很细致。',
          '这个品牌都连包装很细致。',
        ],
        correctIndex: 0,
        explanationVi: 'Thành phần được nhấn mạnh (包装) đặt ngay giữa 连 và 都/也.',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-06-3',
        promptVi: 'Dịch đúng câu "连专业人士都挑不出一点儿毛病":',
        options: [
          'Chỉ có chuyên gia mới tìm thấy lỗi.',
          'Ngay cả người trong nghề cũng không bắt bẻ được chút lỗi nào.',
          'Người trong nghề đã chỉ ra rất nhiều lỗi.',
          'Ai cũng có thể tìm ra lỗi trừ chuyên gia.',
        ],
        correctIndex: 1,
        explanationVi: '连专业人士都…… nhấn mạnh đến cả chuyên gia cũng không chê được.',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-06-4',
        promptVi: 'Hoàn thành câu phủ định mạnh: "Một chút bảo đảm chất lượng cũng không có":',
        sentenceZh: '这种便宜货连 ______ 质量保证也没有。',
        options: ['一点儿', '非常', '十分', '越来越'],
        correctIndex: 0,
        explanationVi: '连 + 一点儿 / 一 + Lượng từ + N + 也/都 + 没/不 là mẫu câu phủ định hoàn toàn rất phổ biến.',
        grammarId: 'g-hsk4-06',
      },
    ],
  },
  {
    id: 'course-hsk4-07',
    level: 4,
    lessonNumber: 7,
    titleZh: '最好的医生是自己',
    titlePinyin: 'Zuì hǎo de yīshēng shì zìjǐ',
    titleVi: 'Bác sĩ tốt nhất chính là bản thân mình',
    summaryVi:
      'Bàn về lối sống lành mạnh, rèn luyện thể chất, quản lý áp lực và luyện cấu trúc 无论 / 不管……都…….',
    vocabIds: [
      'hsk30-4-039', // 避免
      'hsk30-4-195', // 锻炼
      'hsk30-4-225', // 放松
      'hsk30-4-286', // 规律
      'hsk30-4-366', // 健身
      'hsk30-4-534', // 培养
      'hsk30-4-556', // 器官
      'hsk30-4-682', // 体检
      'hsk30-4-683', // 体重
      'hsk30-4-565', // 轻松
    ],
    grammarIds: ['g-hsk4-07'],
    dialogue: [
      {
        speaker: '张阿姨',
        zh: '小周，看你最近气色好多了，体重也控制得很标准，是不是去健身了？',
        pinyin: 'Xiǎo Zhōu, kàn nǐ zuìjìn qìsè hǎo duō le, tǐzhòng yě kòngzhì de hěn biāozhǔn, shì bu shì qù jiànshēn le?',
        vi: 'Tiểu Chu, cô thấy dạo này sắc mặt cháu tốt hơn nhiều, cân nặng cũng giữ rất chuẩn, có phải đi tập gym rồi không?',
      },
      {
        speaker: '周明',
        zh: '是的！上次体检以后我才意识到，无论工作多忙，都得抽出时间锻炼身体。',
        pinyin: 'Shì de! Shàng cì tǐjiǎn yǐhòu wǒ cái yìshídào, wúlùn gōngzuò duō máng, dōu děi chōuchū shíjiān duànliàn shēntǐ.',
        vi: 'Vâng ạ! Sau đợt khám sức khỏe lần trước cháu mới nhận ra, bất kể công việc bận rộn thế nào cũng phải dành thời gian rèn luyện cơ thể.',
      },
      {
        speaker: '张阿姨',
        zh: '说得太对了！最好的医生其实是自己，平时作息有规律，才能避免很多毛病。',
        pinyin: 'Shuō de tài duì le! Zuì hǎo de yīshēng qíshí shì zìjǐ, píngshí zuòxī yǒu guīlǜ, cái néng bìmiǎn hěn duō máobìng.',
        vi: 'Nói đúng quá! Bác sĩ tốt nhất thật ra chính là bản thân mình, bình thường sinh hoạt điều độ mới tránh được nhiều bệnh tật.',
      },
      {
        speaker: '周明',
        zh: '现在我每天十一点前睡觉，周末去公园跑跑步放松心情，整个人都轻松了。',
        pinyin: 'Xiànzài wǒ měitiān shíyī diǎn qián shuìjiào, zhōumò qù gōngyuán pǎopao bù fàngsōng xīnqíng, zhěng gè rén dōu qīngsōng le.',
        vi: 'Giờ ngày nào cháu cũng ngủ trước 11 giờ, cuối tuần ra công viên chạy bộ thư giãn tinh thần, cả người nhẹ nhõm hẳn.',
      },
      {
        speaker: '张阿姨',
        zh: '不管年纪多大，培养好习惯永远都不晚！',
        pinyin: 'Bùguǎn niánjì duō dà, péiyǎng hǎo xíguàn yǒngyuǎn dōu bù wǎn!',
        vi: 'Bất kể tuổi tác bao nhiêu, rèn luyện thói quen tốt không bao giờ là muộn!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-07-1',
        promptVi: 'Hoàn thành câu "Bất kể thời tiết thế nào, ông ấy đều đi bộ buổi sáng":',
        sentenceZh: '______ 天气怎么样，他 ______ 坚持早起散步。',
        options: ['无论 / 都', '即使 / 就', '既然 / 也', '尽管 / 都'],
        correctIndex: 0,
        explanationVi: '无论 / 不管 + (đại từ nghi vấn / lựa chọn) + 都 / 也 diễn tả kết quả không đổi trong mọi điều kiện.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-07-2',
        promptVi: 'Vì sao câu "不管明天晴天，我都要去跑步" bị SAI ngữ pháp?',
        options: [
          'Sau 不管 / 无论 phải là mệnh đề chứa yếu tố nghi vấn (怎么, 多) hoặc lựa chọn (还是, A不A), không dùng một điều kiện đơn lẻ.',
          'Vì 不管 không đi với 都.',
          'Vì 明天 phải đứng trước 不管.',
          'Vì thiếu chữ 了 ở cuối câu.',
        ],
        correctIndex: 0,
        explanationVi: 'Câu đúng phải có tính lựa chọn/mở rộng, ví dụ: 不管明天晴天还是下雨，我都要去跑步.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-07-3',
        promptVi: 'Chọn câu DÙNG ĐÚNG 无论……都……:',
        options: [
          '无论男女老少，都应该注意定期体检。',
          '无论我很累，都要去健身。',
          '无论工作忙，就休息一下。',
          '无论他喜欢游泳，而且喜欢跑步。',
        ],
        correctIndex: 0,
        explanationVi: '男女老少 bao hàm nhiều đối tượng nên phù hợp sau 无论 và kết hợp với 都.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-07-4',
        promptVi: 'Điền vào chỗ trống: "Dù công việc có bận đến đâu, bạn cũng đừng thức khuya":',
        sentenceZh: '不管工作 ______ 忙，你 ______ 别熬夜。',
        options: ['多 / 都', '很 / 都', '非常 / 也', '太 / 就'],
        correctIndex: 0,
        explanationVi: '不管……多 + Adj，……都/也…… dùng đại từ nghi vấn mức độ 多 ("bao nhiêu/đến đâu").',
        grammarId: 'g-hsk4-07',
      },
    ],
  },
  {
    id: 'course-hsk4-08',
    level: 4,
    lessonNumber: 8,
    titleZh: '生活中不缺少美',
    titlePinyin: 'Shēnghuó zhōng bù quēshǎo měi',
    titleVi: 'Trong cuộc sống không thiếu cái đẹp',
    summaryVi:
      'Cảm nhận vẻ đẹp từ những chi tiết giản dị thường ngày và phân biệt giới từ 关于, 对于 cùng phó từ 居然.',
    vocabIds: [
      'hsk30-4-189', // 独特
      'hsk30-4-236', // 风景
      'hsk30-4-256', // 高尚
      'hsk30-4-459', // 良好
      'hsk30-4-591', // 色彩
      'hsk30-4-745', // 五颜六色
      'hsk30-4-756', // 细节
      'hsk30-4-867', // 优良
      'hsk30-4-868', // 优美
      'hsk30-4-888', // 圆满
    ],
    grammarIds: ['g-hsk4-08'],
    dialogue: [
      {
        speaker: '林娜',
        zh: '哇，你拍的这组胡同摄影作品色彩太优美了！没想到平时路过的小巷居然这么有味道。',
        pinyin: 'Wā, nǐ pāi de zhè zǔ hútòng shèyǐng zuòpǐn sècǎi tài yōuměi le! Méi xiǎngdào píngshí lùguò de xiǎoxiàng jūrán zhème yǒu wèidào.',
        vi: 'Oa, bộ ảnh chụp ngõ nhỏ của cậu màu sắc đẹp tuyệt vời! Không ngờ con hẻm bình thường đi ngang qua lại có nét cuốn hút đến vậy.',
      },
      {
        speaker: '陈明',
        zh: '其实生活中从来不缺少美，只是我们平时走得太急，忽略了很多独特的细节。',
        pinyin: 'Qíshí shēnghuó zhōng cónglái bù quēshǎo měi, zhǐshì wǒmen píngshí zǒu de tài jí, hūlüè le hěn duō dútè de xìjié.',
        vi: 'Thật ra cuộc sống chưa bao giờ thiếu cái đẹp, chỉ là bình thường chúng ta đi quá vội nên bỏ lỡ nhiều chi tiết độc đáo.',
      },
      {
        speaker: '林娜',
        zh: '对于摄影初学者来说，怎样才能练出一双善于发现美的眼睛呢？',
        pinyin: 'Duìyú shèyǐng chūxuézhě lái shuō, zěnyàng cái néng liàn chū yì shuāng shànyú fāxiàn měi de yǎnjing ne?',
        vi: 'Đối với người mới học nhiếp ảnh, làm thế nào để rèn được đôi mắt nhạy bén biết phát hiện cái đẹp vậy?',
      },
      {
        speaker: '陈明',
        zh: '关于这个问题，我的建议是放慢脚步。早晨的阳光、窗台五颜六色的花，都是很好的风景。',
        pinyin: 'Guānyú zhège wèntí, wǒ de jiànyì shì fàngmàn jiǎobù. Zǎochén de yángguāng, chuāngtái wǔyánliùsè de huā, dōu shì hěn hǎo de fēngjǐng.',
        vi: 'Về vấn đề này, gợi ý của mình là hãy bước chậm lại. Ánh nắng sớm mai, hoa rực rỡ sắc màu bên bậu cửa sổ đều là những khung cảnh tuyệt đẹp.',
      },
      {
        speaker: '林娜',
        zh: '听你这么一说，我觉得今天下班路上也能发现不少小惊喜！',
        pinyin: 'Tīng nǐ zhème yì shuō, wǒ juéde jīntiān xiàbān lùshang yě néng fāxiàn bù shǎo xiǎo jīngxǐ!',
        vi: 'Nghe cậu nói thế, mình thấy trên đường tan làm hôm nay cũng có thể phát hiện ra không ít điều bất ngờ nho nhỏ đấy!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-08-1',
        promptVi: 'Chọn giới từ ĐÚNG khi đứng TRƯỚC chủ ngữ để nêu phạm vi chủ đề ("Về bộ phim này, mọi người đánh giá rất cao"):',
        sentenceZh: '______ 这部电影，大家评价都很高。',
        options: ['关于', '把', '被', '跟'],
        correctIndex: 0,
        explanationVi: '关于 nêu phạm vi, chủ đề được đề cập ("về...") và thường đứng đầu câu trước chủ ngữ.',
        grammarId: 'g-hsk4-08',
      },
      {
        id: 'q-hsk4-08-2',
        promptVi: 'Điền giới từ thích hợp vào câu "Đối với tôi mà nói, cái đẹp nằm ở sự chân thành":',
        sentenceZh: '______ 我来说，美在于真诚。',
        options: ['关于', '对于', '居然', '除了'],
        correctIndex: 1,
        explanationVi: 'Cụm cố định 对于……来说 ("đối với... mà nói") chỉ dùng 对于, không dùng 关于.',
        grammarId: 'g-hsk4-08',
      },
      {
        id: 'q-hsk4-08-3',
        promptVi: 'Phó từ 居然 (jūrán) trong câu "他居然用手机拍出了这么美的照片" biểu thị sắc thái gì?',
        options: [
          'Đúng như dự đoán từ trước',
          'Bất ngờ, ngoài sức tưởng tượng ("lại có thể, thế mà lại")',
          'Bắt buộc phải làm',
          'Hối hận vì đã làm',
        ],
        correctIndex: 1,
        explanationVi: '居然 diễn tả sự ngạc nhiên vì kết quả vượt ngoài dự đoán.',
        grammarId: 'g-hsk4-08',
      },
      {
        id: 'q-hsk4-08-4',
        promptVi: 'Khi làm định ngữ cho danh từ ("một cuốn sách về nghệ thuật"), phải dùng giới từ nào?',
        sentenceZh: '这是一本 ______ 艺术的书。',
        options: ['关于', '对于', '居然', '随着'],
        correctIndex: 0,
        explanationVi: 'Chỉ có 关于 + N + 的 + Danh từ mới dùng làm định ngữ nêu chủ đề; không nói 对于艺术的书.',
        grammarId: 'g-hsk4-08',
      },
    ],
  },
  {
    id: 'course-hsk4-09',
    level: 4,
    lessonNumber: 9,
    titleZh: '阳光总在风雨后',
    titlePinyin: 'Yángguāng zǒng zài fēngyǔ hòu',
    titleVi: 'Ánh nắng luôn đến sau cơn mưa bão',
    summaryVi:
      'Khích lệ tinh thần vượt qua thử thách, thất bại để trưởng thành và luyện cấu trúc 随着…… cùng 以……为…….',
    vocabIds: [
      'hsk30-4-016', // 败
      'hsk30-4-194', // 度过
      'hsk30-4-234', // 奋斗
      'hsk30-4-383', // 教训
      'hsk30-4-500', // 面临
      'hsk30-4-542', // 平稳
      'hsk30-4-614', // 失败
      'hsk30-4-633', // 收获
      'hsk30-4-691', // 挑战
      'hsk30-4-864', // 勇敢
      'hsk30-4-904', // 战胜
    ],
    grammarIds: ['g-hsk4-09'],
    dialogue: [
      {
        speaker: '小赵',
        zh: '我创业的第一个项目失败了，感觉这半年的奋斗好像白费了。',
        pinyin: 'Wǒ chuàngyè de dì-yī gè xiàngmù shībài le, gǎnjué zhè bànnián de fèndòu hǎoxiàng báifèi le.',
        vi: 'Dự án khởi nghiệp đầu tiên của mình thất bại rồi, cảm giác nửa năm phấn đấu vừa qua như công cốc vậy.',
      },
      {
        speaker: '王哥',
        zh: '别这么想！每一次失败留下的教训，其实都是你宝贵的收获。',
        pinyin: 'Bié zhème xiǎng! Měi yí cì shībài liúxià de jiàoxun, qíshí dōu shì nǐ bǎoguì de shōuhuò.',
        vi: 'Đừng nghĩ thế! Bài học đọng lại sau mỗi lần thất bại thật ra đều là thu hoạch quý giá của em.',
      },
      {
        speaker: '小赵',
        zh: '话虽如此，但现在面临这么大的挑战，我心里还是有点儿慌。',
        pinyin: 'Huà suī rúcǐ, dàn xiànzài miànlín zhème dà de tiǎozhàn, wǒ xīnlǐ háishì yǒudiǎnr huāng.',
        vi: 'Nói thì nói vậy, nhưng giờ đối mặt với thử thách lớn thế này, trong lòng em vẫn hơi hoang mang.',
      },
      {
        speaker: '王哥',
        zh: '你要以这次经验为起点，勇敢地调整方向。随着时间推移，你会发现自己比想象中更坚强。',
        pinyin: 'Nǐ yào yǐ zhè cì jīngyàn wéi qǐdiǎn, yǒnggǎn de tiáozhěng fāngxiàng. Suízhe shíjiān tuīyí, nǐ huì fāxiàn zìjǐ bǐ xiǎngxiàng zhōng gèng jiānqiáng.',
        vi: 'Em hãy lấy kinh nghiệm lần này làm điểm xuất phát, dũng cảm điều chỉnh hướng đi. Cùng với thời gian trôi qua, em sẽ thấy mình mạnh mẽ hơn tưởng tượng nhiều.',
      },
      {
        speaker: '小赵',
        zh: '谢谢哥！阳光总在风雨后，我一定能战胜困难、度过难关！',
        pinyin: 'Xièxie gē! Yángguāng zǒng zài fēngyǔ hòu, wǒ yídìng néng zhànshèng kùnnan, dùguò nánguān!',
        vi: 'Cảm ơn anh! Sau cơn mưa trời lại sáng, em nhất định sẽ chiến thắng khó khăn và vượt qua thử thách!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-09-1',
        promptVi: 'Hoàn thành câu "Cùng với sự tăng lên của kinh nghiệm, anh ấy xử lý vấn đề càng bình tĩnh hơn":',
        sentenceZh: '______ 经验的增加，他处理问题越来越冷静了。',
        options: ['随着', '关于', '既然', '连'],
        correctIndex: 0,
        explanationVi: '随着 + Cụm danh từ/động từ chỉ biến đổi diễn tả sự thay đổi kéo theo ở vế sau ("cùng với...").',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-09-2',
        promptVi: 'Chọn câu DÙNG ĐÚNG cấu trúc 以……为…… ("lấy... làm..."):',
        options: [
          '我们应该以质量为第一位。',
          '我们应该为质量以第一位。',
          '我们应该以质量为很好。',
          '我们应该质量以为第一。',
        ],
        correctIndex: 0,
        explanationVi: '以 A 为 B nghĩa là "lấy A làm B" (A và B đều là danh từ/cụm danh từ).',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-09-3',
        promptVi: 'Câu "我以你为骄傲" có nghĩa là gì?',
        options: [
          'Tôi thấy bạn hơi kiêu ngạo.',
          'Tôi lấy bạn làm niềm tự hào (Tôi tự hào về bạn).',
          'Bạn tự hào về tôi.',
          'Chúng ta cùng nhau tự hào.',
        ],
        correctIndex: 1,
        explanationVi: '以……为骄傲 là cách diễn đạt trang trọng, tự nhiên mang nghĩa "tự hào về...".',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-09-4',
        promptVi: 'Vế sau của 随着…… thường miêu tả điều gì?',
        options: [
          'Một sự biến đổi tương ứng xảy ra theo thời gian hoặc điều kiện.',
          'Một câu hỏi tu từ mang tính chất vấn.',
          'Một mệnh lệnh cấm đoán.',
          'Một hành động đã kết thúc hoàn toàn từ lâu không liên quan.',
        ],
        correctIndex: 0,
        explanationVi: '随着 A 的变化，B 也随之变化 (khi A thay đổi thì B cũng biến đổi theo).',
        grammarId: 'g-hsk4-09',
      },
    ],
  },
  {
    id: 'course-hsk4-10',
    level: 4,
    lessonNumber: 10,
    titleZh: '幸福的标准',
    titlePinyin: 'Xìngfú de biāozhǔn',
    titleVi: 'Tiêu chuẩn của hạnh phúc',
    summaryVi:
      'Suy ngẫm về ý nghĩa của hạnh phúc, sự bình yên nội tâm và luyện câu hỏi tu từ 难道……吗？.',
    vocabIds: [
      'hsk30-4-151', // 单纯
      'hsk30-4-295', // 含义
      'hsk30-4-444', // 乐趣
      'hsk30-4-450', // 冷静
      'hsk30-4-522', // 宁静
      'hsk30-4-540', // 平静
      'hsk30-4-565', // 轻松
      'hsk30-4-568', // 情景
      'hsk30-4-582', // 人家
      'hsk30-4-955', // 追求
    ],
    grammarIds: ['g-hsk4-10'],
    dialogue: [
      {
        speaker: '林娜',
        zh: '你看朋友圈里大家都在晒名车和旅行，有时候真觉得自己不够成功。',
        pinyin: 'Nǐ kàn péngyouquān lǐ dàjiā dōu zài shài míngchē hé lǚxíng, yǒu shíhou zhēn juéde zìjǐ búgòu chénggōng.',
        vi: 'Cậu xem trên trang cá nhân ai cũng khoe xe sang với du lịch, đôi lúc mình thấy bản thân chưa đủ thành công.',
      },
      {
        speaker: '周明',
        zh: '难道有钱就是幸福的唯一标准吗？每个人的追求和生活含义都不一样啊。',
        pinyin: 'Nándào yǒuqián jiù shì xìngfú de wéiyī biāozhǔn ma? Měi gè rén de zhuīqiú hé shēnghuó hányì dōu bù yíyàng a.',
        vi: 'Chẳng lẽ có tiền là tiêu chuẩn duy nhất của hạnh phúc sao? Mục tiêu theo đuổi và ý nghĩa cuộc sống của mỗi người đều khác nhau mà.',
      },
      {
        speaker: '林娜',
        zh: '你这么一说我冷静多了。老是跟人家比较，只会让自己越来越焦虑。',
        pinyin: 'Nǐ zhème yì shuō wǒ lěngjìng duō le. Lǎoshi gēn rénjiā bǐjiào, zhǐ huì ràng zìjǐ yuèláiyuè jiāolǜ.',
        vi: 'Nghe cậu nói thế mình bình tĩnh hơn nhiều rồi. Cứ suốt ngày so sánh với người ta chỉ khiến bản thân ngày càng lo âu.',
      },
      {
        speaker: '周明',
        zh: '其实一家人平平安安、下班后享受宁静轻松的时光，不也是一种单纯的乐趣吗？',
        pinyin: 'Qíshí yì jiā rén píngpíng’ān’ān, xiàbān hòu xiǎngshòu níngjìng qīngsōng de shíguāng, bù yě shì yì zhǒng dānchún de lèqù ma?',
        vi: 'Thật ra cả nhà bình an khỏe mạnh, tan làm tận hưởng khoảnh khắc yên bình nhẹ nhõm, chẳng phải cũng là niềm vui thuần khiết sao?',
      },
      {
        speaker: '林娜',
        zh: '嗯！内心平静、懂得珍惜眼前，才是真正属于自己的幸福。',
        pinyin: 'Ng! Nèixīn píngjìng, dǒngde zhēnxī yǎnqián, cái shì zhēnzhèng shǔyú zìjǐ de xìngfú.',
        vi: 'Ừ! Nội tâm bình yên, biết trân trọng hiện tại mới là hạnh phúc thực sự thuộc về mình.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-10-1',
        promptVi: 'Câu hỏi tu từ "难道有钱就一定幸福吗？" mang ý khẳng định hay phủ định?',
        options: [
          'Phủ định: "Có tiền chưa chắc đã hạnh phúc đâu!"',
          'Khẳng định: "Có tiền chắc chắn sẽ hạnh phúc."',
          'Hỏi thông tin vì người nói không biết câu trả lời.',
          'Thể hiện sự ngạc nhiên vui sướng.',
        ],
        correctIndex: 0,
        explanationVi: 'Câu hỏi tu từ 难道 + khẳng định + 吗? biểu thị ý PHỦ ĐỊNH mạnh; ngược lại 难道 + phủ định + 吗? biểu thị ý KHẲNG ĐỊNH mạnh.',
        grammarId: 'g-hsk4-10',
      },
      {
        id: 'q-hsk4-10-2',
        promptVi: 'Chuyển câu "你应该知道这个道理" thành câu hỏi tu từ nhấn mạnh với 难道……吗？:',
        options: [
          '难道你不知道这个道理吗？',
          '难道你知道这个道理吗？',
          '你知道难道这个道理吗？',
          '难道你不知道这个道理？吗',
        ],
        correctIndex: 0,
        explanationVi: 'Để khẳng định mạnh "Bạn lẽ ra phải biết chứ!", ta dùng 难道 + phủ định (不知道) + 吗?.',
        grammarId: 'g-hsk4-10',
      },
      {
        id: 'q-hsk4-10-3',
        promptVi: 'Hoàn thành câu: "Chẳng lẽ cậu quên mất hôm nay là sinh nhật mẹ sao?"',
        sentenceZh: '______ 你忘了今天是妈妈的生日 ______ ？',
        options: ['难道 / 吗', '既然 / 呢', '无论 / 吗', '居然 / 吧'],
        correctIndex: 0,
        explanationVi: '难道……吗？ là khung câu hỏi tu từ chuẩn mực nhất trong HSK 4.',
        grammarId: 'g-hsk4-10',
      },
      {
        id: 'q-hsk4-10-4',
        promptVi: 'Trong câu "难道健康不比金钱更重要吗？", người nói muốn khẳng định điều gì?',
        options: [
          'Tiền bạc quan trọng hơn sức khỏe.',
          'Sức khỏe đương nhiên quan trọng hơn tiền bạc.',
          'Cả hai đều không quan trọng.',
          'Người nói đang phân vân chưa rõ.',
        ],
        correctIndex: 1,
        explanationVi: '难道 + 不比……更重要 + 吗? (phủ định trong tu từ) = khẳng định mạnh mẽ rằng sức khỏe quan trọng hơn.',
        grammarId: 'g-hsk4-10',
      },
    ],
  },
  {
    id: 'course-hsk4-11',
    level: 4,
    lessonNumber: 11,
    titleZh: '读书好，读好书，好读书',
    titlePinyin: 'Dúshū hǎo, dú hǎoshū, hào dúshū',
    titleVi: 'Đọc sách tốt, đọc sách hay, ham đọc sách',
    summaryVi:
      'Khám phá thói quen đọc sách kinh điển, mở rộng tri thức và phân biệt 原来 (Yuánlái) với 怪不得 (Guàibude).',
    vocabIds: [
      'hsk30-4-070', // 常识
      'hsk30-4-336', // 积累
      'hsk30-4-398', // 经典
      'hsk30-4-466', // 列入
      'hsk30-4-660', // 思考
      'hsk30-4-753', // 系列
      'hsk30-4-808', // 学术
      'hsk30-4-809', // 学问
      'hsk30-4-891', // 阅读
      'hsk30-4-915', // 著作
    ],
    grammarIds: ['g-hsk4-11'],
    dialogue: [
      {
        speaker: '陈明',
        zh: '林娜，你平时说话这么有深度，原来你每天睡前都坚持阅读半个小时啊！',
        pinyin: 'Lín Nà, nǐ píngshí shuōhuà zhème yǒu shēndù, yuánlái nǐ měitiān shuìqián dōu jiānchí yuèdú bàn ge xiǎoshí a!',
        vi: 'Lâm Na, bình thường cậu nói chuyện sâu sắc thế, hóa ra tối nào trước khi ngủ cậu cũng kiên trì đọc sách nửa tiếng à!',
      },
      {
        speaker: '林娜',
        zh: '哈哈，我从小就喜欢逛图书馆。著名作家冰心说过：“读书好，读好书，好读书。”',
        pinyin: 'Hāhā, wǒ cóngxiǎo jiù xǐhuan guàng túshūguǎn. Zhùmíng zuòjiā Bīngxīn shuōguo: “Dúshū hǎo, dú hǎoshū, hào dúshū.”',
        vi: 'Ha ha, từ nhỏ mình đã thích đi thư viện. Nữ nhà văn nổi tiếng Băng Tâm từng nói: "Đọc sách tốt, đọc sách hay, ham đọc sách."',
      },
      {
        speaker: '陈明',
        zh: '怪不得你历史常识和文学学问这么丰富！你一般怎么挑选好书？',
        pinyin: 'Guàibude nǐ lìshǐ chángshí hé wénxué xuéwen zhème fēngfù! Nǐ yìbān zěnme tiāoxuǎn hǎoshū?',
        vi: 'Thảo nào kiến thức lịch sử và vốn văn học của cậu phong phú thế! Cậu thường chọn sách hay kiểu gì?',
      },
      {
        speaker: '林娜',
        zh: '我会先读经过时间检验的经典著作，一边读一边独立思考，还会记下读书笔记。',
        pinyin: 'Wǒ huì xiān dú jīngguò shíjiān jiǎnyàn de jīngdiǎn zhùzuò, yìbiān dú yìbiān dúlì sīkǎo, hái huì jìxià dúshū bǐjì.',
        vi: 'Mình sẽ đọc trước những tác phẩm kinh điển đã qua thử thách của thời gian, vừa đọc vừa suy ngẫm độc lập, lại còn ghi chép sổ tay đọc sách nữa.',
      },
      {
        speaker: '陈明',
        zh: '真受启发！我也决定把每周读完一本书列入今年的计划。',
        pinyin: 'Zhēn shòu qǐfā! Wǒ yě juédìng bǎ měi zhōu dúwán yì běn shū lièrù jīnnián de jìhuà.',
        vi: 'Thật được truyền cảm hứng! Mình cũng quyết định đưa mục tiêu mỗi tuần đọc xong một cuốn sách vào kế hoạch năm nay.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-11-1',
        promptVi: 'Phân biệt chính xác cách dùng của 原来 (hóa ra) và 怪不得 (thảo nào):',
        options: [
          '原来 đứng trước NGUYÊN NHÂN vừa phát hiện; 怪不得 đứng trước KẾT QUẢ/HIỆN TƯỢNG đã thấy từ trước.',
          '怪不得 đứng trước nguyên nhân; 原来 đứng trước kết quả.',
          'Hai từ hoàn toàn thay thế được cho nhau ở mọi vị trí.',
          '原来 chỉ mang nghĩa "trước đây", không có nghĩa "hóa ra".',
        ],
        correctIndex: 0,
        explanationVi: 'Ví dụ: 原来你每天都看书，怪不得你懂这么多！(Hóa ra cậu đọc sách mỗi ngày, thảo nào cậu biết nhiều thế!).',
        grammarId: 'g-hsk4-11',
      },
      {
        id: 'q-hsk4-11-2',
        promptVi: 'Điền đúng 原来 hoặc 怪不得: "______ sách này là tác phẩm kinh điển, ______ nhiều độc giả khen ngợi đến thế!":',
        options: ['原来 / 怪不得', '怪不得 / 原来', '原来 / 原来', '怪不得 / 怪不得'],
        correctIndex: 0,
        explanationVi: 'Vế 1 là nguyên nhân vừa vỡ lẽ (原来), vế 2 là hiện tượng/kết quả đã thấy (怪不得).',
        grammarId: 'g-hsk4-11',
      },
      {
        id: 'q-hsk4-11-3',
        promptVi: 'Trong câu "他原来不太爱看书，现在却成了书迷", từ 原来 có nghĩa là gì?',
        options: ['Hóa ra', 'Trước đây / Ban đầu', 'Thảo nào', 'Rốt cuộc'],
        correctIndex: 1,
        explanationVi: 'Khi đối lập với 现在 (hiện tại), 原来 mang nghĩa "trước đây, vốn dĩ".',
        grammarId: 'g-hsk4-11',
      },
      {
        id: 'q-hsk4-11-4',
        promptVi: 'Hoàn thành câu: "Cậu ấy nói tiếng Trung lưu loát thế, ______ từng du học ở Bắc Kinh ba năm!":',
        sentenceZh: '他中文说得这么好，______ 他在北京留过三年学！',
        options: ['原来', '怪不得', '难道', '究竟'],
        correctIndex: 0,
        explanationVi: 'Vế sau là nguyên nhân mới phát hiện nên dùng 原来.',
        grammarId: 'g-hsk4-11',
      },
    ],
  },
  {
    id: 'course-hsk4-12',
    level: 4,
    lessonNumber: 12,
    titleZh: '用心发现世界',
    titlePinyin: 'Yòngxīn fāxiàn shìjiè',
    titleVi: 'Dùng cả tấm lòng để khám phá thế giới',
    summaryVi:
      'Khơi dậy trí tò mò, quan sát tinh tế thế giới xung quanh và phân biệt 究竟 (Jiūjìng) với 到底 (Dàodǐ).',
    vocabIds: [
      'hsk30-4-060', // 参考
      'hsk30-4-209', // 发挥
      'hsk30-4-253', // 感兴趣
      'hsk30-4-346', // 记载
      'hsk30-4-419', // 考察
      'hsk30-4-420', // 考虑
      'hsk30-4-581', // 热心
      'hsk30-4-583', // 日记
      'hsk30-4-660', // 思考
      'hsk30-4-757', // 细致
    ],
    grammarIds: ['g-hsk4-12'],
    dialogue: [
      {
        speaker: '小美',
        zh: '我一直很好奇，为什么有些科学家能从最普通的生活现象里发现重大规律呢？',
        pinyin: 'Wǒ yìzhí hěn hàoqí, wèishénme yǒuxiē kēxuéjiā néng cóng zuì pǔtōng de shēnghuó xiànxiàng lǐ fāxiàn zhòngdà guīlǜ ne?',
        vi: 'Mình vẫn luôn tò mò, tại sao một số nhà khoa học có thể phát hiện ra quy luật lớn từ những hiện tượng đời thường nhất nhỉ?',
      },
      {
        speaker: '周明',
        zh: '这正是因为他们对世界始终感兴趣，遇到疑问总想弄清楚背后究竟是什么原因。',
        pinyin: 'Zhè zhèng shì yīnwèi tāmen duì shìjiè shǐzhōng gǎn xìngqù, yùdào yíwèn zǒng xiǎng nòng qīngchu bèihòu jiūjìng shì shénme yuányīn.',
        vi: 'Đó chính là vì họ luôn giữ niềm hứng thú với thế giới, gặp thắc mắc là luôn muốn tìm rõ rốt cuộc đằng sau là nguyên nhân gì.',
      },
      {
        speaker: '小美',
        zh: '对呀！就像牛顿看到苹果落地，换作别人可能只顾着吃，他却去细致考察和思考。',
        pinyin: 'Duì ya! Jiù xiàng Niúdùn kàndào píngguǒ luòdì, huàn zuò biérén kěnéng zhǐ gùzhe chī, tā què qù xìzhì kǎochá hé sīkǎo.',
        vi: 'Đúng thế! Giống như Newton thấy quả táo rơi, người khác chắc chỉ mải ăn, còn ông ấy lại tỉ mỉ quan sát và suy ngẫm.',
      },
      {
        speaker: '周明',
        zh: '我们普通人也可以养成写观察日记的习惯，把每天的新想法记载下来，慢慢发挥创造力。',
        pinyin: 'Wǒmen pǔtōng rén yě kěyǐ yǎngchéng xiě guānchá rìjì de xíguàn, bǎ měitiān de xīn xiǎngfǎ jìzǎi xiàlái, mànmàn fāhuī chuàngzàolì.',
        vi: 'Người bình thường như chúng ta cũng có thể rèn thói quen viết nhật ký quan sát, ghi lại ý tưởng mới mỗi ngày, dần dần phát huy sức sáng tạo.',
      },
      {
        speaker: '小美',
        zh: '用心去听、去看，世界到底藏着多少精彩，等着我们一步步去探索呢！',
        pinyin: 'Yòngxīn qù tīng, qù kàn, shìjiè dàodǐ cángzhe duōshao jīngcǎi, děngzhe wǒmen yíbùbù qù tànsuǒ ne!',
        vi: 'Dùng tâm để nghe, để nhìn, thế giới rốt cuộc ẩn chứa bao nhiêu điều tuyệt vời đang chờ chúng ta từng bước khám phá!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-12-1',
        promptVi: 'Khi truy vấn trong câu hỏi ("Rốt cuộc là vì sao?"), cả 究竟 và 到底 có dùng được không?',
        options: [
          'Có, cả hai đều dùng được (究竟 thiên về văn viết, 到底 thiên về khẩu ngữ).',
          'Không, chỉ có 究竟 dùng trong câu hỏi.',
          'Không, chỉ có 到底 dùng trong câu hỏi.',
          'Cả hai chỉ dùng trong câu trần thuật khẳng định.',
        ],
        correctIndex: 0,
        explanationVi: 'Trong câu hỏi truy vấn, 究竟 và 到底 đều nghĩa là "rốt cuộc"; 究竟 trang trọng hơn, 到底 khẩu ngữ hơn.',
        grammarId: 'g-hsk4-12',
      },
      {
        id: 'q-hsk4-12-2',
        promptVi: 'Câu trần thuật "他到底还是通过了考试" (Cuối cùng anh ấy vẫn đỗ) CÓ THỂ thay 到底 bằng 究竟 không?',
        options: [
          'Không thể — chỉ có 到底 mới mang nghĩa "cuối cùng thì cũng" trong câu trần thuật.',
          'Có thể thay thế hoàn toàn.',
          'Phải thêm 吗 vào cuối câu.',
          'Cả hai đều sai trong câu này.',
        ],
        correctIndex: 0,
        explanationVi: '到底 có thêm nghĩa "cuối cùng thì" (dùng trong câu trần thuật), còn 究竟 KHÔNG có cách dùng này.',
        grammarId: 'g-hsk4-12',
      },
      {
        id: 'q-hsk4-12-3',
        promptVi: 'Điền từ đúng để làm danh từ ("xem cho rõ ngọn ngành / thực hư"): "我想去看个 ______ 。"',
        options: ['究竟', '到底', '难道', '原来'],
        correctIndex: 0,
        explanationVi: '究竟 có thể làm danh từ (看个究竟 = xem cho rõ ngọn ngành), còn 到底 thì không.',
        grammarId: 'g-hsk4-12',
      },
      {
        id: 'q-hsk4-12-4',
        promptVi: 'Chọn câu đặt vị trí 究竟 / 到底 ĐÚNG khi chủ ngữ là đại từ nghi vấn 谁:',
        options: [
          '究竟谁打破了这个花瓶？',
          '谁打破了究竟这个花瓶？',
          '这个花瓶谁究竟打破了？',
          '打破了究竟谁这个花瓶？',
        ],
        correctIndex: 0,
        explanationVi: 'Khi đại từ nghi vấn (谁, 什么) làm chủ ngữ, 究竟 / 到底 phải đứng TRƯỚC chủ ngữ đó.',
        grammarId: 'g-hsk4-12',
      },
    ],
  },
  {
    id: 'course-hsk4-13',
    level: 4,
    lessonNumber: 13,
    titleZh: '喝着茶看京剧',
    titlePinyin: 'Hēzhe chá kàn Jīngjù',
    titleVi: 'Vừa uống trà vừa xem Kinh kịch',
    summaryVi:
      'Trải nghiệm văn hóa truyền thống Trung Hoa (trà đạo, Kinh kịch) và luyện cấu trúc 不仅……而且…… cùng 连……都…….',
    vocabIds: [
      'hsk30-4-068', // 茶叶
      'hsk30-4-071', // 唱片
      'hsk30-4-075', // 潮流
      'hsk30-4-108', // 传统
      'hsk30-4-145', // 大众
      'hsk30-4-175', // 典型
      'hsk30-4-254', // 高潮
      'hsk30-4-454', // 历史
      'hsk30-4-470', // 流传
      'hsk30-4-673', // 台上
    ],
    grammarIds: ['g-hsk4-01', 'g-hsk4-06'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '今晚老舍茶馆的气氛太棒了！一边喝着香浓的茶叶，一边看台上的京剧表演，真是享受！',
        pinyin: 'Jīnwǎn Lǎoshě Cháguǎn de qìfēn tài bàng le! Yìbiān hēzhe xiāngnóng de cháyè, yìbiān kàn táishàng de Jīngjù biǎoyǎn, zhēn shì xiǎngshòu!',
        vi: 'Không khí ở Trà quán Lão Xá tối nay tuyệt quá! Vừa nhâm nhi trà thơm đậm vừa xem biểu diễn Kinh kịch trên sân khấu, đúng là tận hưởng!',
      },
      {
        speaker: '林娜',
        zh: '是啊，京剧有着两百多年的历史，是中国最具代表性的传统艺术之一。',
        pinyin: 'Shì a, Jīngjù yǒuzhe liǎngbǎi duō nián de lìshǐ, shì Zhōngguó zuì jù dàibiǎoxìng de chuántǒng yìshù zhī yī.',
        vi: 'Đúng vậy, Kinh kịch có hơn hai trăm năm lịch sử, là một trong những nghệ thuật truyền thống tiêu biểu nhất của Trung Quốc.',
      },
      {
        speaker: '大卫',
        zh: '刚才剧情到高潮的时候，演员的唱腔和武打动作太精彩了，连我这个外国人都看得入迷了！',
        pinyin: 'Gāngcái jùqíng dào gāocháo de shíhou, yǎnyuán de chàngqiāng hé wǔdǎ dòngzuò tài jīngcǎi le, lián wǒ zhège wàiguórén dōu kàn de rùmí le!',
        vi: 'Lúc nãy khi cốt truyện lên cao trào, giọng hát và động tác võ thuật của diễn viên đặc sắc quá, ngay cả người nước ngoài như mình cũng xem mê mẩn!',
      },
      {
        speaker: '林娜',
        zh: '而且京剧不仅在老年人中很受欢迎，现在还结合现代潮流，吸引了越来越多年轻大众。',
        pinyin: 'Érqiě Jīngjù bùjǐn zài lǎoniánrén zhōng hěn shòu huānyíng, xiànzài hái jiéhé xiàndài cháoliú, xīyǐn le yuèláiyuè duō niánqīng dàzhòng.',
        vi: 'Hơn nữa Kinh kịch không chỉ được người lớn tuổi yêu thích mà nay còn kết hợp xu hướng hiện đại, thu hút ngày càng nhiều khán giả trẻ.',
      },
      {
        speaker: '大卫',
        zh: '优秀的文化能够流传至今，一定有它独特的魅力。下次我还想买几张经典唱片收藏！',
        pinyin: 'Yōuxiù de wénhuà nénggòu liúchuán zhìjīn, yídìng yǒu tā dútè de mèilì. Xià cì wǒ hái xiǎng mǎi jǐ zhāng jīngdiǎn chàngpiàn shōucáng!',
        vi: 'Nền văn hóa xuất sắc có thể lưu truyền tới ngày nay nhất định có sức hút độc đáo của nó. Lần sau mình còn muốn mua vài đĩa nhạc kinh điển về sưu tầm!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-13-1',
        promptVi: 'Hoàn thành câu nhấn mạnh "Ngay cả các bạn trẻ cũng bắt đầu yêu thích Kinh kịch":',
        sentenceZh: '______ 很多年轻人 ______ 开始喜欢上京剧了。',
        options: ['连 / 都', '既 / 又', '无论 / 就', '既然 / 也'],
        correctIndex: 0,
        explanationVi: '连……都…… nhấn mạnh một đối tượng bất ngờ cũng có đặc điểm/hành động đó.',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-13-2',
        promptVi: 'Chọn câu tăng tiến ĐÚNG ngữ pháp:',
        options: [
          '喝茶不仅能解渴，而且能让人放松心情。',
          '不仅喝茶能解渴，而且能让人放松心情。',
          '喝茶不仅能解渴，但是能让人放松心情。',
          '喝茶能解渴不仅，而且放松心情。',
        ],
        correctIndex: 0,
        explanationVi: 'Cùng chủ ngữ 喝茶 nên đặt 喝茶 trước 不仅.',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-13-3',
        promptVi: 'Trong câu "演员在台上演得太精彩了，连外行都鼓掌叫好", nghĩa của vế sau là:',
        options: [
          'Chỉ có người ngoài nghề vỗ tay.',
          'Ngay cả người không chuyên cũng vỗ tay tán thưởng.',
          'Người ngoài nghề không hiểu nên không vỗ tay.',
          'Diễn viên không thích người ngoài nghề.',
        ],
        correctIndex: 1,
        explanationVi: '连外行都…… nhấn mạnh màn biểu diễn xuất sắc đến mức người không rành cũng khen ngợi.',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-13-4',
        promptVi: 'Hoàn thành câu: "Văn hóa trà không những có lịch sử lâu đời mà còn mang ý nghĩa sâu sắc":',
        sentenceZh: '茶文化 ______ 历史悠久，______ 含义深刻。',
        options: ['不仅 / 而且', '尽管 / 还是', '即使 / 也', '既然 / 就'],
        correctIndex: 0,
        explanationVi: '不仅……而且…… nối hai đặc điểm theo chiều tăng tiến.',
        grammarId: 'g-hsk4-01',
      },
    ],
  },
  {
    id: 'course-hsk4-14',
    level: 4,
    lessonNumber: 14,
    titleZh: '保护地球母亲',
    titlePinyin: 'Bǎohù dìqiú mǔqīn',
    titleVi: 'Bảo vệ Mẹ Trái Đất',
    summaryVi:
      'Thảo luận trách nhiệm bảo vệ hệ sinh thái, tiết kiệm tài nguyên và luyện 随着…… cùng 既然……就…….',
    vocabIds: [
      'hsk30-4-005', // 爱护
      'hsk30-4-083', // 承担
      'hsk30-4-126', // 措施
      'hsk30-4-291', // 海水
      'hsk30-4-386', // 节省
      'hsk30-4-434', // 垃圾
      'hsk30-4-647', // 树林
      'hsk30-4-727', // 维护
      'hsk30-4-731', // 未来
      'hsk30-4-958', // 资源
    ],
    grammarIds: ['g-hsk4-09', 'g-hsk4-05'],
    dialogue: [
      {
        speaker: '陈明',
        zh: '随着全球工业的发展，海水污染和树林减少的问题越来越引起大家的重视。',
        pinyin: 'Suízhe quánqiú gōngyè de fāzhǎn, hǎishuǐ wūrǎn hé shùlín jiǎnshǎo de wèntí yuèláiyuè yǐnqǐ dàjiā de zhòngshì.',
        vi: 'Cùng với sự phát triển công nghiệp toàn cầu, vấn đề ô nhiễm nước biển và suy giảm rừng cây ngày càng được mọi người quan tâm.',
      },
      {
        speaker: '林娜',
        zh: '是啊，地球上的自然资源并不是用不完的。如果不赶紧采取有效措施，未来的后果不堪设想。',
        pinyin: 'Shì a, dìqiú shàng de zìrán zīyuán bìng búshì yòng bù wán de. Rúguǒ bù gǎnjǐn cǎiqǔ yǒuxiào cuòshī, wèilái de hòuguǒ bùkān shèxiǎng.',
        vi: 'Đúng thế, tài nguyên thiên nhiên trên Trái Đất đâu phải vô tận. Nếu không mau chóng áp dụng biện pháp hữu hiệu thì hậu quả tương lai thật khó lường.',
      },
      {
        speaker: '陈明',
        zh: '既然地球是我们共同的家园，每个人就都应该承担起爱护环境、维护生态的责任。',
        pinyin: 'Jìrán dìqiú shì wǒmen gòngtóng de jiāyuán, měi gè rén jiù dōu yīnggāi chéngdān qǐ àihù huánjìng, wéihù shēngtài de zérèn.',
        vi: 'Đã là ngôi nhà chung của chúng ta, thì mỗi người đều nên gánh vác trách nhiệm bảo vệ môi trường và gìn giữ hệ sinh thái.',
      },
      {
        speaker: '林娜',
        zh: '没错！平时做好垃圾分类、节省水电，自带环保购物袋，看似小事却意义重大。',
        pinyin: 'Méicuò! Píngshí zuòhǎo lājī fēnlèi, jiéshěng shuǐdiàn, zìdài huánbǎo gòuwùdài, kànsì xiǎoshì què yìyì zhòngdà.',
        vi: 'Chuẩn luôn! Hàng ngày phân loại rác tốt, tiết kiệm điện nước, tự mang túi mua sắm thân thiện môi trường, tưởng chuyện nhỏ nhưng ý nghĩa lớn.',
      },
      {
        speaker: '陈明',
        zh: '保护地球母亲，就是保护我们自己的未来！',
        pinyin: 'Bǎohù dìqiú mǔqīn, jiù shì bǎohù wǒmen zìjǐ de wèilái!',
        vi: 'Bảo vệ Mẹ Trái Đất cũng chính là bảo vệ tương lai của chính chúng ta!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-14-1',
        promptVi: 'Hoàn thành câu: "Cùng với việc ý thức bảo vệ môi trường nâng cao, ngày càng nhiều người tham gia trồng cây":',
        sentenceZh: '______ 环保意识的提高，越来越多的人参与到植树活动中来。',
        options: ['随着', '关于', '居然', '难道'],
        correctIndex: 0,
        explanationVi: '随着 + Cụm danh từ biểu thị sự phát triển kéo theo biến đổi ở vế sau.',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-14-2',
        promptVi: 'Điền cặp từ phù hợp: "Đã biết tài nguyên có hạn rồi thì chúng ta phải tiết kiệm từ hôm nay":',
        sentenceZh: '______ 知道资源有限，我们 ______ 要从今天开始节省。',
        options: ['既然 / 就', '即使 / 也', '尽管 / 还是', '无论 / 都'],
        correctIndex: 0,
        explanationVi: '既然……就…… nêu tiền đề đã biết để rút ra hành động cần làm.',
        grammarId: 'g-hsk4-05',
      },
      {
        id: 'q-hsk4-14-3',
        promptVi: 'Chọn câu DÙNG ĐÚNG 以……为…… ("lấy bảo vệ sinh thái làm ưu tiên"):',
        options: [
          '城市发展应该以保护生态为前提。',
          '城市发展应该为保护生态以前提。',
          '城市发展应该以保护生态很重要。',
          '城市发展以生态保护为。',
        ],
        correctIndex: 0,
        explanationVi: '以 A 为 B (以保护生态为前提 = lấy bảo vệ sinh thái làm tiền đề).',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-14-4',
        promptVi: 'Câu "既然大家都同意这个环保方案，那就马上执行吧" có chức năng giao tiếp gì?',
        options: [
          'Dựa trên sự đồng thuận đã có để đề xuất thực thi ngay.',
          'Phản đối phương án bảo vệ môi trường.',
          'Đặt giả thiết chưa xảy ra.',
          'Hỏi ngược lại mang tính chất vấn.',
        ],
        correctIndex: 0,
        explanationVi: '既然……，那就…… thường dùng để chốt hành động dựa trên tiền đề đã rõ.',
        grammarId: 'g-hsk4-05',
      },
    ],
  },
  {
    id: 'course-hsk4-15',
    level: 4,
    lessonNumber: 15,
    titleZh: '教育孩子的艺术',
    titlePinyin: 'Jiàoyù háizi de yìshù',
    titleVi: 'Nghệ thuật giáo dục con cái',
    summaryVi:
      'Trao đổi phương pháp nuôi dạy con độc lập, khích lệ đúng cách và luyện 无论……都…… cùng 对于 / 关于.',
    vocabIds: [
      'hsk30-4-044', // 表扬
      'hsk30-4-081', // 称赞
      'hsk30-4-082', // 成人
      'hsk30-4-188', // 独立
      'hsk30-4-204', // 儿童
      'hsk30-4-532', // 培训
      'hsk30-4-534', // 培养
      'hsk30-4-535', // 培育
      'hsk30-4-536', // 批
      'hsk30-4-856', // 引导
    ],
    grammarIds: ['g-hsk4-07', 'g-hsk4-08'],
    dialogue: [
      {
        speaker: '张阿姨',
        zh: '关于教育孩子这件事，现在的父母压力真不小，周末还要送孩子去各种培训班。',
        pinyin: 'Guānyú jiàoyù háizi zhè jiàn shì, xiànzài de fùmǔ yālì zhēn bù xiǎo, zhōumò hái yào sòng háizi qù gèzhǒng péixùnbān.',
        vi: 'Về chuyện giáo dục con cái, cha mẹ thời nay áp lực không nhỏ chút nào, cuối tuần còn phải đưa con đi đủ loại lớp học thêm.',
      },
      {
        speaker: '王哥',
        zh: '其实对于儿童成长来说，比起报太多班，培养他们独立思考和解决问题的能力更重要。',
        pinyin: 'Qíshí duìyú értóng chéngzhǎng lái shuō, bǐqǐ bào tài duō bān, péiyǎng tāmen dúlì sīkǎo hé jiějué wèntí de nénglì gèng zhòngyào.',
        vi: 'Thật ra đối với sự trưởng thành của trẻ nhỏ, so với việc đăng ký quá nhiều lớp, rèn cho con khả năng tư duy độc lập và giải quyết vấn đề còn quan trọng hơn.',
      },
      {
        speaker: '张阿姨',
        zh: '你说得很有道理！以前孩子考不好我就忍不住批评，结果他反而越来越没自信。',
        pinyin: 'Nǐ shuō de hěn yǒu dàolǐ! Yǐqián háizi kǎo bù hǎo wǒ jiù rěn bú zhù pīpíng, jiéguǒ tā fǎn’ér yuèláiyuè méi zìxìn.',
        vi: 'Cậu nói có lý lắm! Trước đây con thi không tốt là cô không nhịn được lại phê bình, kết quả cháu ngược lại ngày càng mất tự tin.',
      },
      {
        speaker: '王哥',
        zh: '多表扬和称赞孩子的努力，耐心地引导他们。无论孩子遇到什么挫折，父母都应该先倾听。',
        pinyin: 'Duō biǎoyáng hé chēngzàn háizi de nǔlì, nàixīn de yǐndǎo tāmen. Wúlùn háizi yùdào shénme cuòzhé, fùmǔ dōu yīnggāi xiān qīngtīng.',
        vi: 'Hãy khen ngợi và biểu dương sự nỗ lực của con nhiều hơn, kiên nhẫn định hướng cho con. Dù con gặp trắc trở gì, cha mẹ đều nên lắng nghe trước.',
      },
      {
        speaker: '张阿姨',
        zh: '是啊，父母本身就是最好的榜样，用尊重和爱去培育孩子，他们才能健康成长。',
        pinyin: 'Shì a, fùmǔ běnshēn jiù shì zuì hǎo de bǎngyàng, yòng zūnzhòng hé ài qù péiyù háizi, tāmen cái néng jiànkāng chéngzhǎng.',
        vi: 'Đúng thế, cha mẹ chính là tấm gương tốt nhất, dùng sự tôn trọng và yêu thương để nuôi dưỡng thì con mới trưởng thành khỏe mạnh được.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-15-1',
        promptVi: 'Điền giới từ đúng: "______ việc nuôi dạy trẻ, tôi rất đồng tình với quan điểm của anh":',
        sentenceZh: '______ 怎么培养孩子，我非常同意你的看法。',
        options: ['关于', '对于', '居然', '随着'],
        correctIndex: 0,
        explanationVi: 'Nêu phạm vi chủ đề rộng đứng đầu câu ("về việc...") dùng 关于 (hoặc 对于 khi chỉ đối tượng thái độ, nhưng trước mệnh đề câu hỏi 怎么…… thì 关于 tự nhiên nhất).',
        grammarId: 'g-hsk4-08',
      },
      {
        id: 'q-hsk4-15-2',
        promptVi: 'Hoàn thành câu "Bất kể kết quả thi ra sao, bố mẹ đều tự hào về nỗ lực của con":',
        sentenceZh: '______ 考试结果怎么样，爸爸妈妈 ______ 为你的努力感到骄傲。',
        options: ['无论 / 都', '即使 / 就', '既然 / 也', '尽管 / 都'],
        correctIndex: 0,
        explanationVi: '无论 + ……怎么样 + 都…… diễn tả thái độ không đổi bất chấp kết quả.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-15-3',
        promptVi: 'Chọn giới từ ĐÚNG cho cụm "Đối với trẻ em mà nói, sự động viên rất quan trọng":',
        sentenceZh: '______ 孩子来说，鼓励非常重要。',
        options: ['对于', '关于', '把', '被'],
        correctIndex: 0,
        explanationVi: 'Cụm cố định 对于……来说 bắt buộc dùng 对于.',
        grammarId: 'g-hsk4-08',
      },
      {
        id: 'q-hsk4-15-4',
        promptVi: 'Chọn câu DÙNG ĐÚNG 不管……都……:',
        options: [
          '不管工作多忙，他每天都抽时间陪孩子读书。',
          '不管工作很忙，他每天都陪孩子。',
          '不管今天下雨，我还是去接孩子。',
          '不管孩子努力，所以考得很好。',
        ],
        correctIndex: 0,
        explanationVi: 'Sau 不管 dùng 多忙 (mức độ không giới hạn) đi kèm 都 ở vế sau.',
        grammarId: 'g-hsk4-07',
      },
    ],
  },
  {
    id: 'course-hsk4-16',
    level: 4,
    lessonNumber: 16,
    titleZh: '职场沟通与合作',
    titlePinyin: 'Zhíchǎng gōutōng yǔ hézuò',
    titleVi: 'Giao tiếp và hợp tác nơi công sở',
    summaryVi:
      'Rèn luyện kỹ năng trao đổi phương án, dung hòa bất đồng trong đội nhóm và ôn 尽管……还是…… cùng 不得不.',
    vocabIds: [
      'hsk30-4-053', // 布置
      'hsk30-4-083', // 承担
      'hsk30-4-223', // 方案
      'hsk30-4-327', // 伙伴
      'hsk30-4-380', // 交际
      'hsk30-4-785', // 效率
      'hsk30-4-854', // 议论
      'hsk30-4-899', // 赞成
      'hsk30-4-921', // 征求
      'hsk30-4-961', // 自信
    ],
    grammarIds: ['g-hsk4-03', 'g-hsk4-04'],
    dialogue: [
      {
        speaker: '小赵',
        zh: '王哥，我们组讨论新项目方案时意见不太统一，大家议论了半天还没定下来。',
        pinyin: 'Wáng gē, wǒmen zǔ tǎolùn xīn xiàngmù fāng’àn shí yìjiàn bú tài tǒngyī, dàjiā yìlùn le bàntiān hái méi dìng xiàlái.',
        vi: 'Anh Vương, nhóm em thảo luận phương án dự án mới mà ý kiến chưa thống nhất, mọi người bàn mãi vẫn chưa chốt được.',
      },
      {
        speaker: '王哥',
        zh: '团队合作有不同看法很正常。你先征求每个人的理由，把各自的优点列出来对比一下。',
        pinyin: 'Tuánduì hézuò yǒu bùtóng kànfǎ hěn zhèngcháng. Nǐ xiān zhēngqiú měi gè rén de lǐyóu, bǎ gèzì de yōudiǎn liè chūlái duìbǐ yíxià.',
        vi: 'Làm việc nhóm có quan điểm khác nhau là bình thường. Em hãy hỏi lý do của từng người trước, liệt kê ưu điểm của mỗi phương án ra so sánh.',
      },
      {
        speaker: '小赵',
        zh: '好主意！尽管时间很紧，我们还是得先把沟通做好，免得后面返工，那样更来不及。',
        pinyin: 'Hǎo zhǔyi! Jǐnguǎn shíjiān hěn jǐn, wǒmen háishì děi xiān bǎ gōutōng zuòhǎo, miǎnde hòumiàn fǎngōng, nàyàng gèng láibují.',
        vi: 'Ý hay đấy! Mặc dù thời gian gấp nhưng tụi em vẫn phải giao tiếp cho thông suốt trước, tránh sau này phải làm lại thì càng không kịp.',
      },
      {
        speaker: '王哥',
        zh: '没错！等大家达成一致、都赞成最终方案，再合理布置任务，团队效率就会大大提高。',
        pinyin: 'Méicuò! Děng dàjiā dáchéng yízhì, dōu zànchéng zuìzhōng fāng’àn, zài hélǐ bùzhì rènwu, tuánduì xiàolǜ jiù huì dàdà tígāo.',
        vi: 'Đúng thế! Đợi mọi người đạt được đồng thuận, cùng tán thành phương án cuối, rồi phân công nhiệm vụ hợp lý thì hiệu suất nhóm sẽ tăng vọt.',
      },
      {
        speaker: '小赵',
        zh: '明白了！我这就去组织一次短会，跟伙伴们好好协调。',
        pinyin: 'Míngbai le! Wǒ zhè jiù qù zǔzhī yí cì duǎnhuì, gēn huǒbànmen hǎohǎo xiétiáo.',
        vi: 'Em hiểu rồi! Em đi tổ chức ngay một cuộc họp ngắn để phối hợp thật tốt với các đồng đội.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-16-1',
        promptVi: 'Hoàn thành câu "Mặc dù ban đầu có bất đồng, cuối cùng cả nhóm vẫn đạt được đồng thuận":',
        sentenceZh: '______ 一开始有分歧，最后全组 ______ 达成了一致。',
        options: ['尽管 / 还是', '即使 / 就', '既然 / 但是', '无论 / 还是'],
        correctIndex: 0,
        explanationVi: '尽管……还是…… diễn tả sự tương phản thực tế đã xảy ra.',
        grammarId: 'g-hsk4-03',
      },
      {
        id: 'q-hsk4-16-2',
        promptVi: 'Chọn câu DÙNG ĐÚNG 不得不 trong bối cảnh công sở:',
        options: [
          '因为客户临时修改要求，我们不得不加班调整方案。',
          '因为效率很高，我们不得不提前下班。',
          '因为大家都赞成，我们不得不很开心。',
          '我们不得不来得及完成任务。',
        ],
        correctIndex: 0,
        explanationVi: '不得不 biểu thị việc buộc phải làm ngoài ý muốn do hoàn cảnh khách quan.',
        grammarId: 'g-hsk4-04',
      },
      {
        id: 'q-hsk4-16-3',
        promptVi: 'Điền cụm từ đúng: "Tài liệu nhiều quá, trước năm giờ chiều sợ rằng ______ kiểm tra xong":',
        sentenceZh: '材料太多了，下午五点前恐怕 ______ 检查完。',
        options: ['来不及', '不得不', '来得及', '居然'],
        correctIndex: 0,
        explanationVi: '来不及 + Động từ (来不及检查完) nghĩa là "không kịp kiểm tra xong".',
        grammarId: 'g-hsk4-04',
      },
      {
        id: 'q-hsk4-16-4',
        promptVi: 'Câu "尽管任务很重，大家依然按时完成了" đồng nghĩa với câu nào?',
        options: [
          '虽然任务很重，但大家还是按时完成了。',
          '因为任务很重，所以大家没完成。',
          '如果任务很重，大家就按时完成。',
          '只有任务很重，大家才按时完成。',
        ],
        correctIndex: 0,
        explanationVi: '尽管……依然…… tương đương về nghĩa với 虽然……但还是…… nhưng trang trọng hơn.',
        grammarId: 'g-hsk4-03',
      },
    ],
  },
  {
    id: 'course-hsk4-17',
    level: 4,
    lessonNumber: 17,
    titleZh: '绿色出行与环保',
    titlePinyin: 'Lǜsè chūxíng yǔ huánbǎo',
    titleVi: 'Di chuyển xanh và bảo vệ môi trường',
    summaryVi:
      'Khuyến khích đi phương tiện công cộng, đi bộ, giảm ùn tắc khí thải và luyện 不仅……而且…… cùng 即使……也…….',
    vocabIds: [
      'hsk30-4-011', // 巴士
      'hsk30-4-054', // 步行
      'hsk30-4-133', // 大巴
      'hsk30-4-178', // 电动车
      'hsk30-4-192', // 堵车
      'hsk30-4-257', // 高铁
      'hsk30-4-317', // 缓解
      'hsk30-4-363', // 减少
      'hsk30-4-375', // 降低
      'hsk30-4-386', // 节省
    ],
    grammarIds: ['g-hsk4-01', 'g-hsk4-02'],
    dialogue: [
      {
        speaker: '林娜',
        zh: '周明，你最近怎么不开私家车上班，改骑共享单车和步行了？',
        pinyin: 'Zhōu Míng, nǐ zuìjìn zěnme bù kāi sījiāchē shàngbān, gǎi qí gòngxiǎng dānchē hé bùxíng le?',
        vi: 'Chu Minh, dạo này sao cậu không lái xe riêng đi làm mà chuyển sang đạp xe công cộng với đi bộ thế?',
      },
      {
        speaker: '周明',
        zh: '早高峰太容易堵车了！坐地铁或者骑车不仅能节省油费和时间，而且还能锻炼身体。',
        pinyin: 'Zǎo gāofēng tài róngyì dǔchē le! Zuò dìtiě huòzhě qíchē bùjǐn néng jiéshěng yóufèi hé shíjiān, érqiě hái néng duànliàn shēntǐ.',
        vi: 'Giờ cao điểm sáng dễ tắc đường lắm! Đi tàu điện ngầm hoặc đạp xe không chỉ tiết kiệm tiền xăng và thời gian mà còn rèn luyện sức khỏe nữa.',
      },
      {
        speaker: '林娜',
        zh: '确实！现在城市里的公交巴士和电动车越来越多，大大缓解了交通拥堵，也降低了空气污染。',
        pinyin: 'Quèshí! Xiànzài chéngshì lǐ de gōngjiāo bāshì hé diàndòngchē yuèláiyuè duō, dàdà huǎnjiě le jiāotōng yōngdǔ, yě jiàngdī le kōngqì wūrǎn.',
        vi: 'Đúng thật! Giờ xe buýt và xe điện trong thành phố ngày càng nhiều, giảm tải ùn tắc giao thông đáng kể, lại còn hạ thấp ô nhiễm không khí.',
      },
      {
        speaker: '周明',
        zh: '是啊，即使出差去外地，我也优先选高铁，既准时又低碳环保。',
        pinyin: 'Shì a, jíshǐ chūchāi qù wàidì, wǒ yě yōuxiān xuǎn gāotiě, jì zhǔnshí yòu dītàn huánbǎo.',
        vi: 'Đúng vậy, cho dù đi công tác tỉnh xa, mình cũng ưu tiên chọn tàu cao tốc, vừa đúng giờ vừa giảm phát thải thân thiện môi trường.',
      },
      {
        speaker: '林娜',
        zh: '绿色出行好处这么多，明天我也加入你的行列，坐公交上班！',
        pinyin: 'Lǜsè chūxíng hǎochù zhème duō, míngtiān wǒ yě jiārù nǐ de hángliè, zuò gōngjiāo shàngbān!',
        vi: 'Di chuyển xanh nhiều lợi ích thế này, mai mình cũng gia nhập đội ngũ của cậu, đi xe buýt tới công ty!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-17-1',
        promptVi: 'Hoàn thành câu: "Đi bộ đi làm không những giảm ô nhiễm mà còn tốt cho sức khỏe":',
        sentenceZh: '步行上班 ______ 能减少污染，______ 对健康很有好处。',
        options: ['不仅 / 而且', '即使 / 也', '尽管 / 还是', '既然 / 就'],
        correctIndex: 0,
        explanationVi: '不仅……而且…… liệt kê hai lợi ích theo chiều tăng tiến.',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-17-2',
        promptVi: 'Chọn câu diễn tả "Cho dù trời hơi lạnh, anh ấy vẫn đạp xe đi làm":',
        options: [
          '即使天气有点儿冷，他也会骑车上班。',
          '即使天气有点儿冷，但是他骑车上班。',
          '即使天气有点儿冷，所以他骑车上班。',
          '他骑车上班，即使天气有点儿冷才。',
        ],
        correctIndex: 0,
        explanationVi: '即使……也…… diễn tả giả thiết nhượng bộ.',
        grammarId: 'g-hsk4-02',
      },
      {
        id: 'q-hsk4-17-3',
        promptVi: 'Câu "不仅年轻人，连很多老人也习惯骑共享单车了" có đặc điểm ngữ pháp nào?',
        options: [
          'Hai vế khác chủ ngữ nên 不仅 đứng trước chủ ngữ thứ nhất (年轻人).',
          'Hai vế cùng chủ ngữ nên 不仅 đứng sau chủ ngữ.',
          'Câu bị sai vì có chữ 连.',
          'Câu mang nghĩa phủ định.',
        ],
        correctIndex: 0,
        explanationVi: '不仅 A，连 B 也…… là dạng mở rộng rất tự nhiên của câu tăng tiến khác chủ ngữ.',
        grammarId: 'g-hsk4-01',
      },
      {
        id: 'q-hsk4-17-4',
        promptVi: 'Điền từ còn thiếu: "Cho dù quãng đường hơi xa, tôi cũng ưu tiên đi tàu điện ngầm":',
        sentenceZh: '______ 路程稍微远一点儿，我 ______ 优先坐地铁。',
        options: ['即使 / 也', '既然 / 也', '不仅 / 就', '无论 / 还是'],
        correctIndex: 0,
        explanationVi: '即使……也…… ghép cặp chuẩn xác cho câu giả thiết nhượng bộ.',
        grammarId: 'g-hsk4-02',
      },
    ],
  },
  {
    id: 'course-hsk4-18',
    level: 4,
    lessonNumber: 18,
    titleZh: '人工智能与未来',
    titlePinyin: 'Réngōng zhìnéng yǔ wèilái',
    titleVi: 'Trí tuệ nhân tạo và tương lai',
    summaryVi:
      'Bàn về cơ hội và thách thức của trí tuệ nhân tạo (AI), dữ liệu lớn và ôn 随着…… cùng 究竟 / 到底.',
    vocabIds: [
      'hsk30-4-088', // 程序
      'hsk30-4-266', // 工程
      'hsk30-4-432', // 扩展
      'hsk30-4-649', // 数据
      'hsk30-4-650', // 数码
      'hsk30-4-721', // 网络
      'hsk30-4-754', // 系统
      'hsk30-4-785', // 效率
      'hsk30-4-792', // 行业
      'hsk30-4-935', // 智能
    ],
    grammarIds: ['g-hsk4-09', 'g-hsk4-12'],
    dialogue: [
      {
        speaker: '陈明',
        zh: '随着人工智能和大数据系统的飞速发展，几乎每个行业都在发生深刻的变化。',
        pinyin: 'Suízhe réngōng zhìnéng hé dàshùjù xìtǒng de fēisù fāzhǎn, jīhū měi gè hángyè dōu zài fāshēng shēnkè de biànhuà.',
        vi: 'Cùng với sự phát triển thần tốc của trí tuệ nhân tạo và hệ thống dữ liệu lớn, hầu như mọi ngành nghề đều đang có những biến đổi sâu sắc.',
      },
      {
        speaker: '小赵',
        zh: '是啊，现在很多智能程序都能帮我们写报告、整理资料，工作效率提高了好几倍！',
        pinyin: 'Shì a, xiànzài hěn duō zhìnéng chéngxù dōu néng bāng wǒmen xiě bàogào, zhěnglǐ zīliào, gōngzuò xiàolǜ tígāo le hǎo jǐ bèi!',
        vi: 'Đúng thế, giờ rất nhiều chương trình thông minh có thể giúp chúng ta viết báo cáo, tổng hợp tài liệu, hiệu suất công việc tăng lên gấp mấy lần!',
      },
      {
        speaker: '陈明',
        zh: '不过也有不少人担心：未来人工智能究竟会不会取代人类的工作？',
        pinyin: 'Búguò yě yǒu bù shǎo rén dānxīn: wèilái réngōng zhìnéng jiūjìng huì bu huì qǔdài rénlèi de gōngzuò?',
        vi: 'Nhưng cũng có không ít người lo lắng: tương lai rốt cuộc trí tuệ nhân tạo có thay thế công việc của con người không?',
      },
      {
        speaker: '小赵',
        zh: '我觉得重复性的工作可能会被替代，但人类的创造力、情感交流和综合判断，机器是很难完全模仿的。',
        pinyin: 'Wǒ juéde chóngfùxìng de gōngzuò kěnéng huì bèi tìdài, dàn rénlèi de chuàngzàolì, qínggǎn jiāoliú hé zōnghé pànduàn, jīqì shì hěn nán wánquán mófǎng de.',
        vi: 'Mình nghĩ những công việc lặp đi lặp lại có thể bị thay thế, nhưng sức sáng tạo, giao tiếp cảm xúc và phán đoán tổng hợp của con người thì máy móc rất khó bắt chước hoàn toàn.',
      },
      {
        speaker: '陈明',
        zh: '有道理！我们应该把新技术当成好帮手，不断学习，才能跟上智能时代的步伐。',
        pinyin: 'Yǒu dàolǐ! Wǒmen yīnggāi bǎ xīn jìshù dàngchéng hǎo bāngshǒu, búduàn xuéxí, cái néng gēnshàng zhìnéng shídài de bùfá.',
        vi: 'Có lý! Chúng ta nên coi công nghệ mới là trợ thủ đắc lực, không ngừng học hỏi mới theo kịp bước tiến của kỷ nguyên thông minh.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-18-1',
        promptVi: 'Hoàn thành câu: "Cùng với sự phổ cập của mạng lưới, việc học trực tuyến ngày càng tiện lợi":',
        sentenceZh: '______ 网络的普及，在线学习越来越方便了。',
        options: ['随着', '难道', '原来', '怪不得'],
        correctIndex: 0,
        explanationVi: '随着 + N 的变化 diễn tả xu hướng biến đổi song hành.',
        grammarId: 'g-hsk4-09',
      },
      {
        id: 'q-hsk4-18-2',
        promptVi: 'Điền phó từ truy vấn phù hợp: "Rốt cuộc hệ thống thông minh này hoạt động như thế nào?":',
        sentenceZh: '这个智能系统 ______ 是怎么工作的？',
        options: ['究竟', '居然', '原来', '怪不得'],
        correctIndex: 0,
        explanationVi: '究竟 (hoặc 到底) dùng trong câu hỏi để truy vấn đến tận gốc rễ.',
        grammarId: 'g-hsk4-12',
      },
      {
        id: 'q-hsk4-18-3',
        promptVi: 'Chọn câu trần thuật DÙNG ĐÚNG 到底 ("Cuối cùng nhóm kỹ sư vẫn giải quyết được sự cố"):',
        options: [
          '工程团队到底还是解决了这个难题。',
          '工程团队究竟还是解决了这个难题。',
          '工程团队难道解决了这个难题。',
          '工程团队到底解决吗了这个难题。',
        ],
        correctIndex: 0,
        explanationVi: 'Trong câu trần thuật mang nghĩa "cuối cùng thì vẫn", chỉ dùng 到底, không dùng 究竟.',
        grammarId: 'g-hsk4-12',
      },
      {
        id: 'q-hsk4-18-4',
        promptVi: 'Hoàn thành câu "Công ty này lấy sáng tạo công nghệ làm động lực cốt lõi":',
        sentenceZh: '这家公司 ______ 技术创新 ______ 核心动力。',
        options: ['以 / 为', '把 / 为', '随着 / 为', '对于 / 以'],
        correctIndex: 0,
        explanationVi: '以……为…… nghĩa là "lấy... làm...".',
        grammarId: 'g-hsk4-09',
      },
    ],
  },
  {
    id: 'course-hsk4-19',
    level: 4,
    lessonNumber: 19,
    titleZh: '生活的味道',
    titlePinyin: 'Shēnghuó de wèidào',
    titleVi: 'Hương vị của cuộc sống',
    summaryVi:
      'Cảm nhận dư vị ngọt bùi đắng cay của đời thường qua ẩm thực gia đình và ôn 原来 / 怪不得 cùng 难道……吗？.',
    vocabIds: [
      'hsk30-4-157', // 淡
      'hsk30-4-166', // 的确
      'hsk30-4-369', // 讲究
      'hsk30-4-444', // 乐趣
      'hsk30-4-580', // 热闹
      'hsk30-4-603', // 烧
      'hsk30-4-734', // 味儿
      'hsk30-4-764', // 鲜
      'hsk30-4-782', // 小吃
      'hsk30-4-872', // 有趣
    ],
    grammarIds: ['g-hsk4-11', 'g-hsk4-10'],
    dialogue: [
      {
        speaker: '林娜',
        zh: '哇，一进门就闻到红烧肉的香味儿了！原来今天你亲自下厨烧菜呀！',
        pinyin: 'Wā, yí jìnmén jiù wéndào hóngshāoròu de xiāngwèir le! Yuánlái jīntiān nǐ qīnzì xiàchú shāocài ya!',
        vi: 'Oa, vừa bước vào cửa đã ngửi thấy mùi thơm của thịt kho tàu rồi! Hóa ra hôm nay cậu tự tay vào bếp nấu cơm à!',
      },
      {
        speaker: '小美',
        zh: '是啊，周末逛菜市场买点儿新鲜食材，慢慢熬一锅鲜汤，我觉得特别有生活的乐趣。',
        pinyin: 'Shì a, zhōumò guàng càishìchǎng mǎi diǎnr xīnxiān shícái, mànmàn áo yì guō xiāntāng, wǒ juéde tèbié yǒu shēnghuó de lèqù.',
        vi: 'Đúng thế, cuối tuần dạo chợ mua ít nguyên liệu tươi, từ từ hầm một nồi canh ngọt thanh, mình thấy cuộc sống thú vị lắm.',
      },
      {
        speaker: '林娜',
        zh: '怪不得你最近气色这么好！我平时天天点外卖，吃久了总觉得少了点儿家里的味儿。',
        pinyin: 'Guàibude nǐ zuìjìn qìsè zhème hǎo! Wǒ píngshí tiāntiān diǎn wàimài, chī jiǔ le zǒng juéde shǎo le diǎnr jiālǐ de wèir.',
        vi: 'Thảo nào dạo này sắc mặt cậu tốt thế! Bình thường mình ngày nào cũng gọi đồ ăn ngoài, ăn mãi cứ thấy thiếu thiếu hương vị gia đình.',
      },
      {
        speaker: '小美',
        zh: '的确，自己做饭既干净又讲究健康，咸淡还能按自己的口味调。难道你不觉得亲手做饭很有成就感吗？',
        pinyin: 'Díquè, zìjǐ zuòfàn jì gānjìng yòu jiǎngjiu jiànkāng, xiándàn hái néng àn zìjǐ de kǒuwèi tiáo. Nándào nǐ bù juéde qīnshǒu zuòfàn hěn yǒu chéngjiùgǎn ma?',
        vi: 'Đúng thật, tự nấu cơm vừa sạch sẽ vừa chú trọng sức khỏe, mặn nhạt lại nêm theo khẩu vị mình. Chẳng lẽ cậu không thấy tự tay nấu nướng rất có cảm giác thành tựu sao?',
      },
      {
        speaker: '林娜',
        zh: '太有道理了！酸甜苦辣都是生活的味道，下周你也教我做几道家常菜和地方小吃吧！',
        pinyin: 'Tài yǒu dàolǐ le! Suāntiánkǔlà dōu shì shēnghuó de wèidào, xià zhōu nǐ yě jiāo wǒ zuò jǐ dào jiāchángcài hé dìfāng xiǎochī ba!',
        vi: 'Chí lý quá! Chua cay mặn ngọt đều là hương vị của cuộc sống, tuần sau cậu cũng dạy mình nấu vài món cơm nhà và món ăn vặt địa phương nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-19-1',
        promptVi: 'Điền 原来 hoặc 怪不得: "______ canh này hầm tận hai tiếng, ______ mùi vị ngọt thanh đến vậy!":',
        options: ['原来 / 怪不得', '怪不得 / 原来', '难道 / 怪不得', '原来 / 难道'],
        correctIndex: 0,
        explanationVi: '原来 dẫn ra nguyên nhân mới biết; 怪不得 dẫn ra hiện tượng đã cảm nhận.',
        grammarId: 'g-hsk4-11',
      },
      {
        id: 'q-hsk4-19-2',
        promptVi: 'Câu hỏi tu từ "难道自己做饭不比吃外卖更健康吗？" có ý nghĩa là:',
        options: [
          'Tự nấu cơm đương nhiên lành mạnh hơn ăn đồ gọi ngoài.',
          'Đồ gọi ngoài lành mạnh hơn tự nấu cơm.',
          'Tự nấu cơm không hề lành mạnh.',
          'Người nói muốn hỏi ý kiến vì không biết.',
        ],
        correctIndex: 0,
        explanationVi: '难道 + 不…… + 吗? khẳng định mạnh mẽ vế đối lập.',
        grammarId: 'g-hsk4-10',
      },
      {
        id: 'q-hsk4-19-3',
        promptVi: 'Hoàn thành câu: "Món này hơi nhạt, ______ cậu quên bỏ muối rồi!":',
        sentenceZh: '这道菜有点儿淡，______ 你忘放盐了！',
        options: ['原来', '怪不得', '难道', '随着'],
        correctIndex: 0,
        explanationVi: 'Vế sau là nguyên nhân mới phát hiện ("hóa ra cậu quên bỏ muối") nên dùng 原来.',
        grammarId: 'g-hsk4-11',
      },
      {
        id: 'q-hsk4-19-4',
        promptVi: 'Chọn câu hỏi tu từ ĐÚNG ngữ pháp:',
        options: [
          '难道你不想尝尝这道特色小吃吗？',
          '你难道不想尝尝吗这道特色小吃？',
          '难道不想尝尝你这道特色小吃吗？',
          '难道你不想尝尝这道特色小吃呢吗？',
        ],
        correctIndex: 0,
        explanationVi: '难道 đứng đầu câu (hoặc sau chủ ngữ) và kết thúc bằng 吗？.',
        grammarId: 'g-hsk4-10',
      },
    ],
  },
  {
    id: 'course-hsk4-20',
    level: 4,
    lessonNumber: 20,
    titleZh: '路上的风景',
    titlePinyin: 'Lùshang de fēngjǐng',
    titleVi: 'Phong cảnh trên đường đi',
    summaryVi:
      'Trân trọng hành trình trải nghiệm hơn cả đích đến, tổng ôn 无论……都…… và 连……都…… ở chặng cuối HSK 4.',
    vocabIds: [
      'hsk30-4-030', // 背景
      'hsk30-4-158', // 导游
      'hsk30-4-172', // 登山
      'hsk30-4-235', // 风格
      'hsk30-4-236', // 风景
      'hsk30-4-237', // 风俗
      'hsk30-4-493', // 梦想
      'hsk30-4-568', // 情景
      'hsk30-4-633', // 收获
      'hsk30-4-868', // 优美
    ],
    grammarIds: ['g-hsk4-07', 'g-hsk4-06'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '这次云南徒步登山旅行太难忘了！连沿途不知名的小村庄都有着优美的风景和独特的风俗。',
        pinyin: 'Zhè cì Yúnnán túbù dēngshān lǚxíng tài nánwàng le! Lián yántú bù zhīmíng de xiǎo cūnzhuāng dōu yǒuzhe yōuměi de fēngjǐng hé dútè de fēngsú.',
        vi: 'Chuyến đi bộ leo núi ở Vân Nam lần này khó quên quá! Ngay cả những ngôi làng nhỏ vô danh dọc đường cũng có phong cảnh tuyệt đẹp và phong tục độc đáo.',
      },
      {
        speaker: '王芳',
        zh: '是啊，以前我旅行总急着赶去著名景点打卡，这次跟着当地导游慢慢走，反而收获最大。',
        pinyin: 'Shì a, yǐqián wǒ lǚxíng zǒng jízhe gǎn qù zhùmíng jǐngdiǎn dǎkǎ, zhè cì gēnzhe dāngdì dǎoyóu mànmàn zǒu, fǎn’ér shōuhuò zuì dà.',
        vi: 'Đúng thế, trước đây mình đi du lịch cứ vội vàng chạy tới điểm nổi tiếng check-in, lần này đi chậm cùng hướng dẫn viên địa phương lại thu hoạch nhiều nhất.',
      },
      {
        speaker: '大卫',
        zh: '其实人生也像一场旅行，无论目的地在哪里，都不能忽略路上的风景和同行的人。',
        pinyin: 'Qíshí rénshēng yě xiàng yì chǎng lǚxíng, wúlùn mùdìdì zài nǎlǐ, dōu bù néng hūlüè lùshang de fēngjǐng hé tóngxíng de rén.',
        vi: 'Thật ra cuộc đời cũng giống như một chuyến du hành, bất kể đích đến ở đâu cũng đừng bỏ lỡ phong cảnh dọc đường và những người đồng hành.',
      },
      {
        speaker: '王芳',
        zh: '说得太好了！每次走出去看看不同的建筑风格和文化背景，我的梦想和视野都变得更宽广了。',
        pinyin: 'Shuō de tài hǎo le! Měi cì zǒu chūqù kànkan bùtóng de jiànzhù fēnggé hé wénhuà bèijǐng, wǒ de mèngxiǎng hé shìyě dōu biàn de gèng kuānguǎng le.',
        vi: 'Nói hay lắm! Mỗi lần bước ra ngoài ngắm nhìn những phong cách kiến trúc và bối cảnh văn hóa khác nhau, ước mơ và tầm nhìn của mình lại càng thêm rộng mở.',
      },
      {
        speaker: '大卫',
        zh: '恭喜我们一起学完了这一阶段的课程！带着这份热情，继续奔向下一段更精彩的旅程吧！',
        pinyin: 'Gōngxǐ wǒmen yìqǐ xuéwán le zhè yí jiēduàn de kèchéng! Dàizhe zhè fèn rèqíng, jìxù bēnxiàng xià yí duàn gèng jīngcǎi de lǚchéng ba!',
        vi: 'Chúc mừng chúng ta đã cùng nhau học xong chặng khóa học này! Hãy mang theo nhiệt huyết này để tiếp tục tiến tới chặng hành trình tuyệt vời tiếp theo nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk4-20-1',
        promptVi: 'Hoàn thành câu: "Bất kể con đường phía trước xa đến đâu, chúng tôi cũng sẽ kiên trì đi hết":',
        sentenceZh: '______ 前面的路有多远，我们 ______ 会坚持走完。',
        options: ['无论 / 都', '即使 / 就', '既然 / 都', '尽管 / 也'],
        correctIndex: 0,
        explanationVi: '无论……多……，……都…… biểu thị quyết tâm không đổi trong mọi điều kiện.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-20-2',
        promptVi: 'Hoàn thành câu nhấn mạnh: "Phong cảnh trên đỉnh núi đẹp đến mức ngay cả mệt mỏi cũng tan biến hết":',
        sentenceZh: '山顶的风景美极了，______ 一路的疲惫 ______ 忘记了。',
        options: ['连 / 都', '既 / 又', '不仅 / 也', '把 / 也'],
        correctIndex: 0,
        explanationVi: '连……都…… nhấn mạnh mức độ quên sạch cả nỗi mệt nhọc.',
        grammarId: 'g-hsk4-06',
      },
      {
        id: 'q-hsk4-20-3',
        promptVi: 'Chọn câu DÙNG ĐÚNG 不管……都……:',
        options: [
          '不管去哪个地方旅行，我都喜欢体验当地风俗。',
          '不管去云南旅行，我都喜欢体验风俗。',
          '不管去哪个地方旅行，所以我很开心。',
          '不管风俗很独特，我都去看看。',
        ],
        correctIndex: 0,
        explanationVi: 'Sau 不管 có đại từ nghi vấn 哪个地方 kết hợp với 都 ở vế sau.',
        grammarId: 'g-hsk4-07',
      },
      {
        id: 'q-hsk4-20-4',
        promptVi: 'Trong câu "他走过很多国家，连极地都去过", sắc thái của 连……都…… là:',
        options: [
          'Nhấn mạnh phạm vi trải nghiệm cực kỳ rộng lớn, đến cả vùng cực hiểm trở cũng từng đặt chân.',
          'Phủ định việc anh ấy từng đi vùng cực.',
          'So sánh vùng cực với các quốc gia khác.',
          'Nêu nguyên nhân tại sao anh ấy thích du lịch.',
        ],
        correctIndex: 0,
        explanationVi: '连极地都去过 đưa ra ví dụ cực đoan nhất để nhấn mạnh kinh nghiệm du lịch phong phú.',
        grammarId: 'g-hsk4-06',
      },
    ],
  },
];
