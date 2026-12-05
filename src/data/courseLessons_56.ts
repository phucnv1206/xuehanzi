import type { CourseLesson } from '../types';

export const COURSE_LESSONS_56: CourseLesson[] = [
  // =========================================================================
  // HSK 5 — 12 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 5)
  // =========================================================================
  {
    id: 'course-hsk5-01',
    level: 5,
    lessonNumber: 1,
    titleZh: '职业规划与职场选择',
    titlePinyin: 'Zhíyè guīhuà yǔ zhíchǎng xuǎnzé',
    titleVi: 'Định hướng nghề nghiệp và lựa chọn nơi công sở',
    summaryVi:
      'Thảo luận về chuyển việc, cạnh tranh ngành nghề và nguyên tắc làm việc qua cấu trúc 与其……不如…… và 宁可……也…….',
    vocabIds: [
      'hsk30-5-090', // 产业
      'hsk30-5-096', // 倡导
      'hsk30-5-102', // 成效
      'hsk30-5-137', // 辞职
      'hsk30-5-259', // 干预
      'hsk30-5-412', // 竞争
      'hsk30-5-998', // 职务
      'hsk30-5-253', // 负责人
      'hsk30-5-279', // 工作日
      'hsk30-5-006', // 白酒
    ],
    grammarIds: ['g-hsk5-01', 'g-hsk5-03'],
    dialogue: [
      {
        speaker: '陈经理',
        zh: '听说你打算辞职，是因为现在这个职务的竞争压力太大吗？',
        pinyin: 'Tīngshuō nǐ dǎsuàn cízhí, shì yīnwèi xiànzài zhège zhíwù de jìngzhēng yālì tài dà ma?',
        vi: 'Nghe nói cậu định nghỉ việc, là vì áp lực cạnh tranh ở chức vụ hiện tại quá lớn sao?',
      },
      {
        speaker: '林涛',
        zh: '不是怕压力，只是这个传统产业转型太慢。与其原地等待，不如趁年轻去新领域闯一闯。',
        pinyin: 'Bú shì pà yālì, zhǐshì zhège chuántǒng chǎnyè zhuǎnxíng tài màn. Yǔqí yuándì děngdài, bùrú chèn niánqīng qù xīn lǐngyù chuǎng yì chuǎng.',
        vi: 'Không phải em ngại áp lực, chỉ là ngành truyền thống này chuyển đổi chậm quá. Thay vì đứng yên chờ đợi, thà nhân lúc còn trẻ sang lĩnh vực mới thử sức.',
      },
      {
        speaker: '陈经理',
        zh: '你作为项目负责人，去年带队取得了很明显的成效，公司其实很看重你。',
        pinyin: 'Nǐ zuòwéi xiàngmù fùzérén, qùnián dàiduì qǔdéle hěn míngxiǎn de chéngxiào, gōngsī qíshí hěn kànzhòng nǐ.',
        vi: 'Cậu là người phụ trách dự án, năm ngoái dẫn dắt nhóm đạt hiệu quả rất rõ rệt, công ty thực sự rất coi trọng cậu.',
      },
      {
        speaker: '林涛',
        zh: '谢谢您的认可。不过我宁可少拿一点儿薪水，也想找一个提倡创新、不过度干预团队的环境。',
        pinyin: 'Xièxie nín de rènkě. Búguò wǒ nìngkě shǎo ná yìdiǎnr xīnshuǐ, yě xiǎng zhǎo yígè tíchàng chuàngxīn, bú guòdù gānyù tuánduì de huánjìng.',
        vi: 'Cảm ơn sự ghi nhận của anh. Nhưng em thà nhận ít lương hơn một chút, cũng muốn tìm một môi trường khuyến khích sáng tạo và không can thiệp quá sâu vào nhóm.',
      },
      {
        speaker: '陈经理',
        zh: '我理解你的想法。周末不用谈工作，咱们找个工作日晚上喝杯白酒，好好聊聊你的未来规划。',
        pinyin: 'Wǒ lǐjiě nǐ de xiǎngfǎ. Zhōumò búyòng tán gōngzuò, zánmen zhǎo ge gōngzuòrì wǎnshang hē bēi báijiǔ, hǎohāo liáoliao nǐ de wèilái guīhuà.',
        vi: 'Anh hiểu suy nghĩ của cậu. Cuối tuần không cần bàn công việc, hôm nào ngày thường buổi tối anh em mình uống ly rượu trắng, trò chuyện kỹ về kế hoạch tương lai của cậu nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-01-1',
        promptVi: 'Chọn cặp liên từ thích hợp để diễn đạt "Thay vì phàn nàn, chi bằng chủ động nâng cao năng lực":',
        sentenceZh: '______ 天天抱怨，______ 主动提升自己的核心竞争力。',
        options: ['与其……不如……', '宁可……也……', '除非……否则……', '一旦……就……'],
        correctIndex: 0,
        explanationVi: '与其 A，不如 B dùng để so sánh hai phương án và nghiêng hẳn về phương án B.',
        grammarId: 'g-hsk5-01',
      },
      {
        id: 'q-hsk5-01-2',
        promptVi: 'Câu nào dùng đúng cấu trúc 宁可……也…… để thể hiện sự lựa chọn kiên quyết?',
        options: [
          '他宁可辞职，也不愿意违背职业原则。',
          '他宁可不辞职，不如换一个新部门。',
          '因为宁可加班，所以他按时完成了。',
          '与其加班，宁可回家早点休息。',
        ],
        correctIndex: 0,
        explanationVi: '宁可 + điều chấp nhận chịu thiệt，也 + (不) điều kiên quyết làm/không làm.',
        grammarId: 'g-hsk5-03',
      },
      {
        id: 'q-hsk5-01-3',
        promptVi: 'Điền từ đúng vào chỗ trống để hoàn thành câu khuyên nhủ trong công việc:',
        sentenceZh: '与其把时间浪费在无意义的争论上，______ 先把方案做出来看看成效。',
        options: ['不如', '也', '反而', '除非'],
        correctIndex: 0,
        explanationVi: 'Vế sau của 与其 phải đi với 不如 để đưa ra đề xuất tốt hơn.',
        grammarId: 'g-hsk5-01',
      },
      {
        id: 'q-hsk5-01-4',
        promptVi: 'Ý nghĩa của câu "我宁可慢一点儿，也要保证方案零失误" là gì?',
        options: [
          'Tôi thà làm chậm một chút, cũng phải đảm bảo phương án không sai sót.',
          'Tôi làm chậm nên phương án chắc chắn không sai sót.',
          'Chỉ cần làm chậm thì phương án sẽ không sai sót.',
          'Thay vì đảm bảo không sai sót thì nên làm chậm.',
        ],
        correctIndex: 0,
        explanationVi: '宁可……也…… biểu thị chủ thể chấp nhận nhượng bộ (chậm hơn) để giữ vững mục tiêu (không sai sót).',
        grammarId: 'g-hsk5-03',
      },
    ],
  },
  {
    id: 'course-hsk5-02',
    level: 5,
    lessonNumber: 2,
    titleZh: '理财观念与市场变化',
    titlePinyin: 'Lǐcái guānniàn yǔ shìchǎng biànhuà',
    titleVi: 'Quan niệm tài chính và biến động thị trường',
    summaryVi:
      'Phân tích chi phí, lợi nhuận, vay vốn và tâm lý tiêu dùng cùng cấu trúc 除非……才/否则 và 一旦……就…… / 难免.',
    vocabIds: [
      'hsk30-5-072', // 采购
      'hsk30-5-100', // 成本
      'hsk30-5-101', // 成交
      'hsk30-5-172', // 贷款
      'hsk30-5-408', // 经费
      'hsk30-5-465', // 利润
      'hsk30-5-494', // 贸易
      'hsk30-5-826', // 消费者
      'hsk30-5-025', // 本人
      'hsk30-5-031', // 必需
    ],
    grammarIds: ['g-hsk5-02', 'g-hsk5-06'],
    dialogue: [
      {
        speaker: '周总监',
        zh: '今年国际贸易波动很大，原材料采购成本又涨了不少，利润空间被明显压缩了。',
        pinyin: 'Jīnnián guójì màoyì bōdòng hěn dà, yuáncáiliào cǎigòu chéngběn yòu zhǎngle bùshǎo, lìrùn kōngjiān bèi míngxiǎn yāsuōle.',
        vi: 'Năm nay thương mại quốc tế biến động lớn, chi phí thu mua nguyên liệu lại tăng không ít, biên lợi nhuận bị thu hẹp rõ rệt.',
      },
      {
        speaker: '苏晴',
        zh: '确实如此。除非我们优化供应链、压缩非必需经费，否则年底的财务压力会非常大。',
        pinyin: 'Quèshí rúcǐ. Chúfēi wǒmen yōuhuà gōngyìngliàn, yāsuō fēibìxū jīngfèi, fǒuzé niándǐ de cáiwù yālì huì fēicháng dà.',
        vi: 'Đúng là như vậy. Trừ khi chúng ta tối ưu chuỗi cung ứng và cắt giảm kinh phí không thiết yếu, nếu không áp lực tài chính cuối năm sẽ rất lớn.',
      },
      {
        speaker: '周总监',
        zh: '银行那边提议申请一笔低息贷款，你觉得稳妥吗？',
        pinyin: 'Yínháng nàbiān tíyì shēnqǐng yì bǐ dīxī dàikuǎn, nǐ juéde wěntuǒ ma?',
        vi: 'Phía ngân hàng đề xuất vay một khoản lãi suất thấp, cô thấy có an toàn không?',
      },
      {
        speaker: '苏晴',
        zh: '贷款一旦借下来，每个月就必须按时还本付息；如果市场需求下滑，资金链难免吃紧。',
        pinyin: 'Dàikuǎn yídàn jiè xiàlái, měi ge yuè jiù bìxū ànshí huánběn-fùxī; rúguǒ shìchǎng xūqiú xiàhuá, zījīnliàn nánmiǎn chījǐn.',
        vi: 'Khoản vay một khi đã giải ngân thì mỗi tháng đều phải trả gốc và lãi đúng hạn; nếu nhu cầu thị trường sụt giảm, dòng tiền khó tránh khỏi căng thẳng.',
      },
      {
        speaker: '周总监',
        zh: '有道理。那我本人再去和大客户谈谈，尽量把这一批订单顺利成交。',
        pinyin: 'Yǒu dàolǐ. Nà wǒ běnrén zài qù hé dà kèhù tántan, jǐnliàng bǎ zhè yì pī dìngdān shùnlì chéngjiāo.',
        vi: 'Có lý đấy. Vậy chính tôi sẽ đích thân đi trao đổi lại với khách hàng lớn, cố gắng chốt thành công lô đơn hàng này.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-02-1',
        promptVi: 'Điền liên từ phù hợp để hoàn chỉnh câu điều kiện duy nhất:',
        sentenceZh: '______ 控制好采购成本，企业 ______ 能在激烈竞争中保持利润。',
        options: ['除非……才……', '一旦……否则……', '宁可……才……', '与其……就……'],
        correctIndex: 0,
        explanationVi: '除非 + điều kiện duy nhất，才 + kết quả đạt được.',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-02-2',
        promptVi: 'Chọn cách dùng đúng của 一旦……就……:',
        options: [
          '商品一旦降价过多，品牌形象就会受损。',
          '昨天我一旦买完东西，就回家了。',
          '一旦明天不下雨，否则我们去爬山。',
          '他一旦很聪明，就考上了大学。',
        ],
        correctIndex: 0,
        explanationVi: '一旦 chỉ giả thiết một sự việc chưa xảy ra nhưng một khi xảy ra sẽ lập tức kéo theo hệ quả (không dùng cho chuyện thường ngày đã xảy ra).',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-02-3',
        promptVi: 'Từ 难免 trong câu "初次投资股票，难免会遇到一些亏损" mang sắc thái gì?',
        options: [
          'Khó tránh khỏi (thường đi với kết quả bất lợi hoặc ngoài ý muốn)',
          'Hoàn toàn không thể xảy ra',
          'Nhất định phải cố gắng đạt được',
          'Hoàn toàn miễn phí',
        ],
        correctIndex: 0,
        explanationVi: '难免 biểu thị một tình huống bất lợi nào đó rất khó tránh khỏi trong hoàn cảnh nhất định.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-02-4',
        promptVi: 'Hoàn thành câu với 除非……否则……:',
        sentenceZh: '除非消费者真正认可产品价值，______ 再多的广告也难以促成长期成交。',
        options: ['否则', '才', '反而', '不如'],
        correctIndex: 0,
        explanationVi: 'Vế sau nêu hệ quả xấu nếu không thỏa điều kiện 除非, nên dùng 否则 (nếu không thì).',
        grammarId: 'g-hsk5-02',
      },
    ],
  },
  {
    id: 'course-hsk5-03',
    level: 5,
    lessonNumber: 3,
    titleZh: '传统文化与现代生活',
    titlePinyin: 'Chuántǒng wénhuà yǔ xiàndài shēnghuó',
    titleVi: 'Văn hóa truyền thống và đời sống hiện đại',
    summaryVi:
      'Khám phá cách bảo tồn nghề thủ công, kiến trúc cổ và nghệ thuật sân khấu bằng giới từ 由 / 凭 cùng phó từ 反而 / 倒是.',
    vocabIds: [
      'hsk30-5-197', // 典礼
      'hsk30-5-270', // 歌曲
      'hsk30-5-277', // 工艺
      'hsk30-5-289', // 古老
      'hsk30-5-330', // 化石
      'hsk30-5-384', // 建筑
      'hsk30-5-673', // 诗歌
      'hsk30-5-798', // 戏剧
      'hsk30-5-278', // 工艺品
      'hsk30-5-019', // 悲剧
    ],
    grammarIds: ['g-hsk5-04', 'g-hsk5-05'],
    dialogue: [
      {
        speaker: '许文',
        zh: '这次非遗文化节的开幕典礼由当地博物馆主办，展出了许多古老的手工工艺品。',
        pinyin: 'Zhè cì fēiyí wénhuàjié de kāimù diǎnlǐ yóu dāngdì bówùguǎn zhǔbàn, zhǎnchūle xǔduō gǔlǎo de shǒugōng gōngyìpǐn.',
        vi: 'Lễ khai mạc lễ hội văn hóa phi vật thể lần này do bảo tàng địa phương chủ trì, trưng bày rất nhiều đồ thủ công mỹ nghệ cổ xưa.',
      },
      {
        speaker: '安琪',
        zh: '我原以为年轻人对传统戏剧和古代诗歌不感兴趣，没想到现场观众反而以年轻人居多！',
        pinyin: 'Wǒ yuán yǐwéi niánqīngrén duì chuántǒng xìjù hé gǔdài shīgē bù gǎn xìngqù, méi xiǎngdào xiànchǎng guānzhòng fǎn’ér yǐ niánqīngrén jūduō!',
        vi: 'Mình vốn tưởng giới trẻ không hứng thú với hí kịch truyền thống và thơ ca cổ đại, không ngờ khán giả tại hiện trường trái lại phần đông là người trẻ!',
      },
      {
        speaker: '许文',
        zh: '是啊，他们把传统工艺和现代建筑美学结合起来，连改编的古风歌曲都在网上火了。',
        pinyin: 'Shì a, tāmen bǎ chuántǒng gōngyì hé xiàndài jiànzhù měixué jiéhé qǐlái, lián gǎibiān de gǔfēng gēqǔ dōu zài wǎngshang huǒle.',
        vi: 'Đúng vậy, họ kết hợp thủ công truyền thống với thẩm mỹ kiến trúc hiện đại, ngay cả ca khúc cổ phong cải biên cũng nổi tiếng trên mạng.',
      },
      {
        speaker: '安琪',
        zh: '不过这些手艺全凭老匠人几十年积累下来的经验，如果没人接班，那真是文化的悲剧。',
        pinyin: 'Búguò zhèxiē shǒuyì quán píng lǎo jiàngrén jǐshí nián jīlěi xiàlái de jīngyàn, rúguǒ méirén jiēbān, nà zhēn shì wénhuà de bēijù.',
        vi: 'Nhưng những tay nghề này hoàn toàn dựa vào kinh nghiệm mấy chục năm của các nghệ nhân cao tuổi, nếu không có người kế thừa thì đúng là bi kịch văn hóa.',
      },
      {
        speaker: '许文',
        zh: '我倒是觉得不用太悲观，现在越来越多高校开设了传统艺术课程，让古老文化重新焕发生机。',
        pinyin: 'Wǒ dàoshi juéde búyòng tài bēiguān, xiànzài yuèláiyuè duō gāoxiào kāishèle chuántǒng yìshù kèchéng, ràng gǔlǎo wénhuà chóngxīn huànfā shēngjī.',
        vi: 'Mình lại thấy không cần quá bi quan, giờ ngày càng nhiều trường đại học mở lớp nghệ thuật truyền thống, giúp văn hóa cổ xưa hồi sinh sức sống mới.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-03-1',
        promptVi: 'Chọn giới từ đúng để chỉ đơn vị phụ trách tổ chức sự kiện:',
        sentenceZh: '本次传统建筑修复工程 ______ 几位资深专家共同负责。',
        options: ['由', '凭', '被', '把'],
        correctIndex: 0,
        explanationVi: 'Giới từ 由 đặt trước chủ thể đảm nhận, phụ trách hoặc tổ chức một công việc.',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-03-2',
        promptVi: 'Điền từ đúng để chỉ căn cứ, cơ sở thực hiện hành động:',
        sentenceZh: '观众可以 ______ 学生证免费参观博物馆的古老化石展区。',
        options: ['凭', '由', '反而', '倒是'],
        correctIndex: 0,
        explanationVi: '凭 + giấy tờ / căn cứ / năng lực + động từ (dựa vào thẻ sinh viên để tham quan miễn phí).',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-03-3',
        promptVi: 'Câu nào dùng đúng phó từ 反而 để diễn tả kết quả trái ngược dự đoán?',
        options: [
          '票价提高之后，来看经典戏剧的观众反而增加了。',
          '因为天气很冷，反而大家都穿上了厚衣服。',
          '我反而喜欢喝茶，也很喜欢喝咖啡。',
          '他努力学习了半年，反而顺利通过了考试。',
        ],
        correctIndex: 0,
        explanationVi: '反而 chỉ dùng khi kết quả đi ngược lại với kỳ vọng thông thường (tăng giá vé lẽ ra ít khách hơn, trái lại lại đông hơn).',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-03-4',
        promptVi: 'Sắc thái của 倒是 trong câu "这件工艺品价格倒是公道，只是包装不够精致" là gì?',
        options: [
          'Nhượng bộ thừa nhận một ưu điểm rồi chuyển ý nêu điểm hạn chế',
          'Nhấn mạnh sự việc diễn ra cực kỳ nhanh chóng',
          'Phủ định hoàn toàn giá trị của món đồ',
          'Biểu thị điều kiện bắt buộc phải có',
        ],
        correctIndex: 0,
        explanationVi: 'A 倒是 + đánh giá tích cực，只是/不过 + B là mẫu chuyển ngoặt mềm mại rất phổ biến ở HSK 5.',
        grammarId: 'g-hsk5-05',
      },
    ],
  },
  {
    id: 'course-hsk5-04',
    level: 5,
    lessonNumber: 4,
    titleZh: '智能科技与数字生活',
    titlePinyin: 'Zhìnéng kējì yǔ shùzì shēnghuó',
    titleVi: 'Công nghệ thông minh và cuộc sống số',
    summaryVi:
      'Bàn về phần mềm, phần cứng, mã QR và robot phục vụ đời sống cùng cấu trúc 与其……不如…… và 一旦……就…….',
    vocabIds: [
      'hsk30-5-130', // 传达
      'hsk30-5-131', // 传递
      'hsk30-5-199', // 电池
      'hsk30-5-222', // 二维码
      'hsk30-5-630', // 软件
      'hsk30-5-684', // 视频
      'hsk30-5-896', // 硬件
      'hsk30-5-201', // 电子版
      'hsk30-5-353', // 机器人
      'hsk30-5-023', // 被动
    ],
    grammarIds: ['g-hsk5-01', 'g-hsk5-06'],
    dialogue: [
      {
        speaker: '赵明',
        zh: '现在出门几乎用不着带现金，扫一下二维码就能完成支付，连合同都改用电子版传递了。',
        pinyin: 'Xiànzài chūmén jīhū yòngbuzháo dài xiànjīn, sǎo yíxià èrwéimǎ jiù néng wánchéng zhīfù, lián hétong dōu gǎiyòng diànzǐbǎn chuándìle.',
        vi: 'Giờ ra ngoài hầu như chẳng cần mang tiền mặt, quét mã QR một cái là thanh toán xong, đến hợp đồng cũng chuyển sang gửi bản điện tử rồi.',
      },
      {
        speaker: '吴敏',
        zh: '方便是方便，可一旦手机电池没电，或者网络信号中断，整个人就会陷入非常被动的局面。',
        pinyin: 'Fāngbiàn shì fāngbiàn, kě yídàn shǒujī diànchí méidiàn, huòzhě wǎngluò xìnhào zhōngduàn, zhěnggè rén jiù huì xiànrù fēicháng bèidòng de júmiàn.',
        vi: 'Tiện thì có tiện, nhưng một khi pin điện thoại hết hoặc mất sóng mạng, cả người sẽ rơi vào thế vô cùng bị động.',
      },
      {
        speaker: '赵明',
        zh: '没错，而且很多软件更新太频繁，旧手机的硬件很快跟不上，看高清视频都卡顿。',
        pinyin: 'Méicuò, érqiě hěnduō ruǎnjiàn gēngxīn tài pínfán, jiù shǒujī de yìngjiàn hěn kuài gēnbushàng, kàn gāoqīng shìpín dōu kǎdùn.',
        vi: 'Đúng thế, hơn nữa nhiều phần mềm cập nhật quá thường xuyên, phần cứng máy cũ nhanh chóng không theo kịp, xem video sắc nét cũng giật lag.',
      },
      {
        speaker: '吴敏',
        zh: '与其盲目追捧最新款电子产品，不如根据实际需要选择，把精力留给更重要的事。',
        pinyin: 'Yǔqí mángmù zhuīpěng zuìxīnkuǎn diànzǐ chǎnpǐn, bùrú gēnjù shíjì xūyào xuǎnzé, bǎ jīnglì liúgěi gèng zhòngyào de shì.',
        vi: 'Thay vì mù quáng chạy theo đồ điện tử đời mới nhất, chi bằng chọn theo nhu cầu thực tế, dành sức lực cho việc quan trọng hơn.',
      },
      {
        speaker: '赵明',
        zh: '说得对。不过家里那台扫地机器人倒是真帮了大忙，帮我省出了不少休息时间。',
        pinyin: 'Shuō de duì. Búguò jiālǐ nà tái sǎodì jīqìrén dàoshi zhēn bāngle dàmáng, bāng wǒ shěngchūle bùshǎo xiūxi shíjiān.',
        vi: 'Nói chuẩn lắm. Cơ mà con robot hút bụi ở nhà thì đúng là giúp việc lớn, tiết kiệm cho mình bao nhiêu thời gian nghỉ ngơi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-04-1',
        promptVi: 'Điền cặp từ đúng để diễn đạt hệ quả lập tức khi rò rỉ dữ liệu:',
        sentenceZh: '个人隐私信息 ______ 泄露，______ 可能被不法分子利用。',
        options: ['一旦……就……', '与其……不如……', '由……凭……', '宁可……反而……'],
        correctIndex: 0,
        explanationVi: '一旦……就…… diễn tả một khi tình huống xảy ra thì lập tức dẫn đến hệ quả nghiêm trọng.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-04-2',
        promptVi: 'Hoàn thành câu khuyên dùng bản điện tử thay cho in giấy:',
        sentenceZh: '______ 打印几百页纸质材料，______ 直接发一份电子版给大家。',
        options: ['与其……不如……', '除非……才……', '宁可……也……', '即使……也……'],
        correctIndex: 0,
        explanationVi: '与其 A，不如 B dùng để so sánh và đề xuất phương án B tối ưu hơn.',
        grammarId: 'g-hsk5-01',
      },
      {
        id: 'q-hsk5-04-3',
        promptVi: 'Chọn câu sử dụng đúng phó từ 难免:',
        options: [
          '长期依赖导航软件，方向感难免会逐渐退化。',
          '这款软件的界面设计难免非常漂亮。',
          '他每天按时充电，手机难免不会关机。',
          '难免你把二维码发给我一下。',
        ],
        correctIndex: 0,
        explanationVi: '难免 đi với kết quả tiêu cực khó tránh (giảm khả năng định hướng khi phụ thuộc quá mức vào phần mềm).',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-04-4',
        promptVi: 'Vị trí đúng của chủ ngữ khi dùng 与其……不如…… cùng một chủ ngữ là:',
        options: [
          'Đặt trước 与其 hoặc sau 与其 đều được, ví dụ: 你与其干等，不如先发消息问问。',
          'Bắt buộc đặt ở cuối câu sau 不如.',
          'Không bao giờ được xuất hiện chủ ngữ trong câu.',
          'Phải lặp lại chủ ngữ ba lần ở đầu, giữa và cuối câu.',
        ],
        correctIndex: 0,
        explanationVi: 'Khi hai vế chung chủ ngữ, chủ ngữ thường đặt trước 与其 (hoặc ngay sau 与其).',
        grammarId: 'g-hsk5-01',
      },
    ],
  },
  {
    id: 'course-hsk5-05',
    level: 5,
    lessonNumber: 5,
    titleZh: '情绪管理与心理健康',
    titlePinyin: 'Qíngxù guǎnlǐ yǔ xīnlǐ jiànkāng',
    titleVi: 'Quản lý cảm xúc và sức khỏe tinh thần',
    summaryVi:
      'Học cách điều chỉnh tâm thái, đối diện áp lực và an ủi người khác với 宁可……也…… cùng 反而 / 倒是.',
    vocabIds: [
      'hsk30-5-001', // 安慰
      'hsk30-5-020', // 悲伤
      'hsk30-5-114', // 冲动
      'hsk30-5-243', // 风度
      'hsk30-5-256', // 感想
      'hsk30-5-515', // 耐心
      'hsk30-5-833', // 心态
      'hsk30-5-037', // 变动
      'hsk30-5-059', // 不耐烦
      'hsk30-5-110', // 吃力
    ],
    grammarIds: ['g-hsk5-03', 'g-hsk5-05'],
    dialogue: [
      {
        speaker: '顾佳',
        zh: '最近部门人事变动很大，我一个人兼顾两个项目，感觉越来越吃力，动不动就想发脾气。',
        pinyin: 'Zuìjìn bùmén rénshì biàndòng hěn dà, wǒ yígè rén jiāngù liǎng ge xiàngmù, gǎnjué yuèláiyuè chīlì, dòngbudòng jiù xiǎng fā píqi.',
        vi: 'Gần đây nhân sự phòng biến động lớn, một mình mình gánh hai dự án, thấy ngày càng đuối sức, hơi tí là muốn nổi nóng.',
      },
      {
        speaker: '沈远',
        zh: '先别急，情绪紧张的时候如果越强迫自己冷静，反而越容易陷入焦虑或冲动。',
        pinyin: 'Xiān bié jí, qíngxù jǐnzhāng de shíhou rúguǒ yuè qiǎngpò zìjǐ lěngjìng, fǎn’ér yuè róngyì xiànrù jiāolǜ huò chōngdòng.',
        vi: 'Đừng vội, lúc căng thẳng nếu càng ép bản thân bình tĩnh thì trái lại càng dễ rơi vào lo âu hoặc bốc đồng.',
      },
      {
        speaker: '顾佳',
        zh: '听你这么一安慰，心里舒服多了。其实我宁可自己加班熬夜，也不愿在同事面前表现出不耐烦。',
        pinyin: 'Tīng nǐ zhème yì ānwèi, xīnlǐ shūfu duōle. Qíshí wǒ nìngkě zìjǐ jiābān áoyè, yě búyuàn zài tóngshì miànqián biǎoxiàn chū búnàifán.',
        vi: 'Nghe cậu an ủi vậy thấy nhẹ lòng hơn hẳn. Thực ra mình thà tự thức đêm tăng ca, chứ không muốn tỏ ra mất kiên nhẫn trước mặt đồng nghiệp.',
      },
      {
        speaker: '沈远',
        zh: '保持风度固然好，可把悲伤和疲惫全憋在心里，长久下来心态会失衡的。',
        pinyin: 'Bǎochí fēngdù gùrán hǎo, kě bǎ bēishāng hé píbèi quán biē zài xīnlǐ, chángjiǔ xiàlái xīntài huì shīhéng de.',
        vi: 'Giữ phong thái lịch thiệp tất nhiên là tốt, nhưng dồn nén hết buồn bã và mệt mỏi trong lòng, lâu dần tâm lý sẽ mất cân bằng đấy.',
      },
      {
        speaker: '顾佳',
        zh: '你倒是提醒了我，明天我耐心跟主管沟通一下工作分配，顺便谈谈自己的感想。',
        pinyin: 'Nǐ dàoshi tíxǐngle wǒ, míngtiān wǒ nàixīn gēn zhǔguǎn gōutōng yíxià gōngzuò fēnpèi, shùnbiàn tántan zìjǐ de gǎnxiǎng.',
        vi: 'Cậu lại nhắc đúng lúc đấy, mai mình sẽ kiên nhẫn trao đổi với quản lý về việc phân bổ công việc, tiện thể chia sẻ cảm nhận của bản thân.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-05-1',
        promptVi: 'Điền phó từ thích hợp để diễn tả kết quả ngược với mong muốn:',
        sentenceZh: '遇到矛盾时一味压抑情绪，问题不但没解决，______ 变得更严重了。',
        options: ['反而', '倒是', '宁可', '由'],
        correctIndex: 0,
        explanationVi: '不但没……，反而…… là cấu trúc kinh điển diễn tả kết quả đi ngược kỳ vọng.',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-05-2',
        promptVi: 'Chọn câu đúng nghĩa "Tôi thà nói thẳng ra còn hơn giữ mãi trong lòng":',
        options: [
          '我宁可当面说清楚，也不愿一直憋在心里。',
          '我宁可当面说清楚，不如一直憋在心里。',
          '我反而当面说清楚，也一直憋在心里。',
          '除非当面说清楚，宁可一直憋在心里。',
        ],
        correctIndex: 0,
        explanationVi: '宁可 + A，也不愿 + B diễn đạt sự lựa chọn dứt khoát giữa hai cách ứng xử.',
        grammarId: 'g-hsk5-03',
      },
      {
        id: 'q-hsk5-05-3',
        promptVi: 'Từ 倒是 trong câu "每天散步半小时，心情倒是轻松了不少" biểu thị:',
        options: [
          'Sự thừa nhận một chuyển biến tích cực ngoài dự tính ban đầu',
          'Sự phản đối gay gắt hành động đi bộ',
          'Điều kiện duy nhất để vui vẻ',
          'Hành động bắt buộc phải làm',
        ],
        correctIndex: 0,
        explanationVi: '倒是 mang sắc thái nhận xét khách quan có chút bất ngờ nhẹ ("tâm trạng lại nhẹ nhõm hơn hẳn").',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-05-4',
        promptVi: 'Hoàn thành câu về giữ bình tĩnh khi giao tiếp:',
        sentenceZh: '在冲动时，______ 沉默三分钟，______ 不要说出伤害别人的话。',
        options: ['宁可……也……', '由……凭……', '除非……才……', '一旦……反而……'],
        correctIndex: 0,
        explanationVi: '宁可 A，也不要 B: thà im lặng ba phút cũng đừng nói lời làm tổn thương người khác.',
        grammarId: 'g-hsk5-03',
      },
    ],
  },
  {
    id: 'course-hsk5-06',
    level: 5,
    lessonNumber: 6,
    titleZh: '低碳环保与绿色出行',
    titlePinyin: 'Dītàn huánbǎo yǔ lǜsè chūxíng',
    titleVi: 'Bảo vệ môi trường ít carbon và di chuyển xanh',
    summaryVi:
      'Trao đổi về ô nhiễm, thiên tai, nhiệt độ cực đoan và trách nhiệm bảo vệ hệ sinh thái qua 除非……才/否则 và 由 / 凭.',
    vocabIds: [
      'hsk30-5-014', // 保卫
      'hsk30-5-265', // 高温
      'hsk30-5-351', // 火灾
      'hsk30-5-786', // 污染
      'hsk30-5-937', // 灾害
      'hsk30-5-015', // 保养
      'hsk30-5-035', // 边境
      'hsk30-5-060', // 不能不
      'hsk30-5-192', // 等候
      'hsk30-5-194', // 低于
    ],
    grammarIds: ['g-hsk5-02', 'g-hsk5-04'],
    dialogue: [
      {
        speaker: '陆明',
        zh: '今年夏天多地连续出现极端高温，边境森林还发生了严重的火灾，让人不能不担心气候变化。',
        pinyin: 'Jīnnián xiàtiān duōdì liánxù chūxiàn jíduān gāowēn, biānjìng sēnlín hái fāshēngle yánzhòng de huǒzāi, ràng rén bùnéngbù dānxīn qìhòu biànhuà.',
        vi: 'Mùa hè năm nay nhiều nơi liên tiếp xuất hiện nắng nóng cực đoan, rừng vùng biên giới còn xảy ra cháy lớn, khiến người ta không thể không lo ngại về biến đổi khí hậu.',
      },
      {
        speaker: '韩雪',
        zh: '是啊，如果空气污染和碳排放得不到控制，自然灾害只会越来越频繁。',
        pinyin: 'Shì a, rúguǒ kōngqì wūrǎn hé tànpáifàng débúdào kòngzhì, zìrán zāihài zhǐhuì yuèláiyuè pínfán.',
        vi: 'Đúng thế, nếu ô nhiễm không khí và khí thải carbon không được kiểm soát, thiên tai sẽ chỉ ngày càng dày đặc hơn.',
      },
      {
        speaker: '陆明',
        zh: '保卫环境光凭政府出台政策远远不够，必须由每一位公民从日常习惯做起。',
        pinyin: 'Bǎowèi huánjìng guāng píng zhèngfǔ chūtái zhèngcè yuǎnyuǎn búgòu, bìxū yóu měi yí wèi gōngmín cóng rìcháng xíguàn zuòqǐ.',
        vi: 'Bảo vệ môi trường chỉ dựa vào chính phủ ban hành chính sách là chưa đủ xa, mà phải do mỗi công dân bắt đầu từ thói quen hằng ngày.',
      },
      {
        speaker: '韩雪',
        zh: '非常赞同！除非大家真正养成绿色出行和垃圾分类的习惯，否则城市很难恢复蓝天。',
        pinyin: 'Fēicháng zàntóng! Chúfēi dàjiā zhēnzhèng yǎngchéng lǜsè chūxíng hé lājī fēnlèi de xíguàn, fǒuzé chéngshì hěn nán huīfù lántiān.',
        vi: 'Hoàn toàn đồng ý! Trừ khi mọi người thực sự hình thành thói quen di chuyển xanh và phân loại rác, nếu không thành phố rất khó lấy lại bầu trời xanh.',
      },
      {
        speaker: '陆明',
        zh: '我现在只要气温不低于零度，就骑自行车上班，既不用在路口长时间等候，还能帮车子省保养费。',
        pinyin: 'Wǒ xiànzài zhǐyào qìwēn bù dīyú língdù, jiù qí zìxíngchē shàngbān, jì búyòng zài lùkǒu chángshíjiān děnghòu, hái néng bāng chēzi shěng bǎoyǎngfèi.',
        vi: 'Giờ mình chỉ cần nhiệt độ không dưới 0 độ là đạp xe đi làm, vừa không phải chờ lâu ở ngã tư, lại tiết kiệm tiền bảo dưỡng ô tô.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-06-1',
        promptVi: 'Điền giới từ thích hợp vào hai chỗ trống:',
        sentenceZh: '这次社区环保倡议 ______ 志愿者协会发起，成员们 ______ 热情和行动力感染了大家。',
        options: ['由……凭……', '凭……由……', '把……被……', '由……反而……'],
        correctIndex: 0,
        explanationVi: '由 + chủ thể khởi xướng (hội tình nguyện viên); 凭 + phương tiện/phẩm chất dựa vào (nhiệt huyết và hành động).',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-06-2',
        promptVi: 'Hoàn thành câu điều kiện cần thiết để giảm ô nhiễm:',
        sentenceZh: '______ 工业废水经过严格处理，______ 允许排放。',
        options: ['除非……才……', '除非……就……', '宁可……才……', '与其……才……'],
        correctIndex: 0,
        explanationVi: '除非 + điều kiện duy nhất，才 + kết quả được phép xảy ra.',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-06-3',
        promptVi: 'Câu nào diễn đạt đúng nghĩa "Không thể chỉ dựa vào một mình anh ấy để bảo vệ cả khu rừng"?',
        options: [
          '保护整片森林不能只凭他一个人的力量。',
          '保护整片森林不能只由他一个人的力量。',
          '保护整片森林除非凭他一个人的力量。',
          '保护整片森林反而凭他一个人的力量。',
        ],
        correctIndex: 0,
        explanationVi: '凭 + 力量 (dựa vào sức lực) là kết hợp tự nhiên và chính xác.',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-06-4',
        promptVi: 'Chọn vế sau đúng cho câu: "除非全球各国携手减排，______ 。"',
        options: [
          '否则极端高温和自然灾害将会愈演愈烈',
          '不如极端高温和自然灾害就会减少',
          '反而极端高温和自然灾害不会发生',
          '也极端高温和自然灾害无法避免',
        ],
        correctIndex: 0,
        explanationVi: '除非 A，否则 B nêu hậu quả tiêu cực nếu không thực hiện điều kiện A.',
        grammarId: 'g-hsk5-02',
      },
    ],
  },
  {
    id: 'course-hsk5-07',
    level: 5,
    lessonNumber: 7,
    titleZh: '社交媒体与信息甄别',
    titlePinyin: 'Shèjiāo méitǐ yǔ xìnxī zhēnbié',
    titleVi: 'Mạng xã hội và kỹ năng kiểm chứng thông tin',
    summaryVi:
      'Phân tích tin giả, bình luận mạng và đạo đức xuất bản với cấu trúc 反而 / 倒是 và 一旦……就…… / 难免.',
    vocabIds: [
      'hsk30-5-036', // 编辑
      'hsk30-5-223', // 发布
      'hsk30-5-224', // 发觉
      'hsk30-5-559', // 评论
      'hsk30-5-007', // 拜访
      'hsk30-5-016', // 报答
      'hsk30-5-017', // 报警
      'hsk30-5-085', // 差点儿
      'hsk30-5-087', // 差一点儿
      'hsk30-5-132', // 传真
    ],
    grammarIds: ['g-hsk5-05', 'g-hsk5-06'],
    dialogue: [
      {
        speaker: '许记者',
        zh: '刚才有个自媒体账号发布了一条耸人听闻的消息，我差点儿信以为真，幸好及时发觉数据对不上。',
        pinyin: 'Gāngcái yǒu ge zìméitǐ zhànghào fābùle yì tiáo sǒngrén-tīngwén de xiāoxi, wǒ chàdiǎnr xìnyǐwéizhēn, xìnghǎo jíshí fājué shùjù duìbushàng.',
        vi: 'Lúc nãy có một tài khoản tự truyền thông đăng tin giật gân, tôi suýt chút nữa tin là thật, may mà kịp phát hiện số liệu không khớp.',
      },
      {
        speaker: '程编辑',
        zh: '现在谣言传播太快，一旦未经核实的消息被大量转发，就很难彻底消除负面影响。',
        pinyin: 'Xiànzài yáoyán chuánbō tài kuài, yídàn wèijīng héshí de xiāoxi bèi dàliàng zhuǎnfā, jiù hěn nán chèdǐ xiāochú fùmiàn yǐngxiǎng.',
        vi: 'Giờ tin đồn lan nhanh quá, một khi tin chưa kiểm chứng bị chia sẻ hàng loạt thì rất khó xóa sạch ảnh hưởng tiêu cực.',
      },
      {
        speaker: '许记者',
        zh: '我昨天去拜访一位新闻学教授，他说有些评论区越是情绪化，读者反而越难看到事实真相。',
        pinyin: 'Wǒ zuótiān qù bàifǎng yí wèi xīnwénxué jiàoshòu, tā shuō yǒuxiē pínglùnqū yuèshì qíngxùhuà, dúzhě fǎn’ér yuè nán kàndào shìshí zhēnxiàng.',
        vi: 'Hôm qua tôi đi thăm một giáo sư báo chí học, ông bảo một số mục bình luận càng mang tính cảm xúc thì độc giả trái lại càng khó thấy sự thật.',
      },
      {
        speaker: '程编辑',
        zh: '我们做编辑的，面对海量信息难免会有遗漏，但底线是绝不为了流量违背新闻道德。',
        pinyin: 'Wǒmen zuò biānjí de, miànduì hǎiliàng xìnxī nánmiǎn huì yǒu yílòu, dàn dǐxiàn shì juébù wèile liúliàng wéibèi xīnwén dàodé.',
        vi: 'Làm biên tập như chúng ta, trước biển thông tin khó tránh khỏi sơ sót, nhưng giới hạn cuối cùng là tuyệt đối không vì lượt xem mà trái đạo đức báo chí.',
      },
      {
        speaker: '许记者',
        zh: '对，如果有人恶意造谣造成严重损失，当事人直接报警维权倒是很有必要。',
        pinyin: 'Duì, rúguǒ yǒurén èyì zàoyáo zàochéng yánzhòng sǔnshī, dāngshìrén zhíjiē bàojǐng wéiquán dàoshi hěn yǒu bìyào.',
        vi: 'Đúng vậy, nếu có kẻ cố ý tung tin đồn gây thiệt hại nghiêm trọng, đương sự báo cảnh sát bảo vệ quyền lợi lại là điều rất cần thiết.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-07-1',
        promptVi: 'Điền từ thích hợp để hoàn thành câu về tác hại của tin giả:',
        sentenceZh: '虚假新闻 ______ 在网络上扩散，辟谣的成本 ______ 会成倍增加。',
        options: ['一旦……就……', '与其……不如……', '除非……才……', '宁可……也……'],
        correctIndex: 0,
        explanationVi: '一旦……就…… diễn đạt hệ quả tất yếu ngay khi tin giả phát tán.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-07-2',
        promptVi: 'Câu nào dùng đúng phó từ 反而?',
        options: [
          '他急着辩解，结果越说越乱，反而让大家更怀疑了。',
          '因为报道很客观，反而获得了读者的好评。',
          '他一边看评论，反而一边写文章。',
          '这篇文章的内容反而很丰富，结构也很清晰。',
        ],
        correctIndex: 0,
        explanationVi: 'Mục đích là giải thích cho hết nghi ngờ, nhưng kết quả lại khiến mọi người nghi hơn -> dùng 反而.',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-07-3',
        promptVi: 'Chọn từ đúng điền vào chỗ trống:',
        sentenceZh: '在信息爆炸的时代，普通人面对真假难辨的报道，______ 会产生困惑。',
        options: ['难免', '宁可', '由', '凭'],
        correctIndex: 0,
        explanationVi: '难免 (khó tránh khỏi) kết hợp tự nhiên với 会产生困惑.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-07-4',
        promptVi: 'Câu "这篇报道角度倒是新颖，只是缺乏权威数据支撑" có nghĩa là:',
        options: [
          'Bài viết này góc nhìn thì mới mẻ đấy, chỉ tiếc là thiếu số liệu uy tín chứng minh.',
          'Bài viết này góc nhìn cũ kỹ mà lại có nhiều số liệu.',
          'Chỉ cần có góc nhìn mới là không cần số liệu uy tín.',
          'Bài viết này trái lại không có góc nhìn mới nào.',
        ],
        correctIndex: 0,
        explanationVi: '倒是……只是…… thừa nhận mặt được (góc nhìn mới) rồi chỉ ra điểm thiếu sót (thiếu dữ liệu).',
        grammarId: 'g-hsk5-05',
      },
    ],
  },
  {
    id: 'course-hsk5-08',
    level: 5,
    lessonNumber: 8,
    titleZh: '跨文化交流与礼仪',
    titlePinyin: 'Kuàwénhuà jiāoliú yǔ lǐyí',
    titleVi: 'Giao tiếp liên văn hóa và lễ nghi đối ngoại',
    summaryVi:
      'Trao đổi về thương thảo thỏa thuận, tôn trọng khác biệt văn hóa trong công tác đối ngoại với 与其……不如…… và 由 / 凭.',
    vocabIds: [
      'hsk30-5-287', // 沟通
      'hsk30-5-830', // 协议
      'hsk30-5-1058', // 尊重
      'hsk30-5-831', // 协议书
      'hsk30-5-028', // 比重
      'hsk30-5-065', // 不易
      'hsk30-5-071', // 裁判
      'hsk30-5-119', // 出版
      'hsk30-5-120', // 出差
      'hsk30-5-121', // 出汗
    ],
    grammarIds: ['g-hsk5-01', 'g-hsk5-04'],
    dialogue: [
      {
        speaker: '叶兰',
        zh: '下周你去海外出差签署合作协议书，紧张吗？跨文化谈判确实来之不易。',
        pinyin: 'Xiàzhōu nǐ qù hǎiwài chūchāi qiānshǔ hézuò xiéyìshū, jǐnzhāng ma? Kuàwénhuà tánpàn quèshí láizhībúyì.',
        vi: 'Tuần sau cậu đi công tác nước ngoài ký văn bản thỏa thuận hợp tác, có hồi hộp không? Đàm phán liên văn hóa quả thực không hề dễ dàng.',
      },
      {
        speaker: '方毅',
        zh: '紧张得手心都快出汗了。这次会谈由我代表部门发言，既要维护我方比重，又要顾及对方的表达习惯。',
        pinyin: 'Jǐnzhāng de shǒuxīn dōu kuài chūhànle. Zhè cì huìtán yóu wǒ dàibiǎo bùmén fāyán, jì yào wéihù wǒfāng bǐzhòng, yòu yào gùjí duìfāng de biǎodá xíguàn.',
        vi: 'Hồi hộp đến nỗi lòng bàn tay sắp toát mồ hôi rồi đây. Buổi hội đàm lần này do mình đại diện phòng phát biểu, vừa phải bảo vệ tỷ trọng bên mình, vừa phải để ý thói quen diễn đạt của đối tác.',
      },
      {
        speaker: '叶兰',
        zh: '与其一味担心说错话，不如提前多了解对方的商务礼仪和文化背景，真诚沟通最打动人。',
        pinyin: 'Yǔqí yíwèi dānxīn shuōcuòhuà, bùrú tíqián duō liǎojiě duìfāng de shāngwù lǐyí hé wénhuà bèijǐng, zhēnchéng gōutōng zuì dǎdòng rén.',
        vi: 'Thay vì cứ lo nói sai, chi bằng tìm hiểu trước lễ nghi thương mại và nền tảng văn hóa của họ, giao tiếp chân thành luôn chạm tới lòng người nhất.',
      },
      {
        speaker: '方毅',
        zh: '说得太对了。国与国之间的合作从来不是单凭口才就能促成的，关键在于相互尊重。',
        pinyin: 'Shuō de tài duìle. Guó yǔ guó zhījiān de hézuò cónglái búshì dānpíng kǒucái jiù néng cùchéng de, guānjiàn zàiyú xiānghù zūnzhòng.',
        vi: 'Nói quá chuẩn. Hợp tác giữa các quốc gia xưa nay không phải chỉ dựa vào tài ăn nói là thành, mấu chốt nằm ở sự tôn trọng lẫn nhau.',
      },
      {
        speaker: '叶兰',
        zh: '放轻松，你把这份协议的细节研究得这么透彻，一定能顺利达成共识的！',
        pinyin: 'Fàng qīngsōng, nǐ bǎ zhè fèn xiéyì de xìjié yánjiū de zhème tòuchè, yídìng néng shùnlì dáchéng gòngshí de!',
        vi: 'Thả lỏng đi, cậu đã nghiên cứu chi tiết bản thỏa thuận này kỹ đến vậy, nhất định sẽ đạt được đồng thuận suôn sẻ thôi!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-08-1',
        promptVi: 'Điền giới từ đúng để chỉ người chịu trách nhiệm biên dịch văn bản thỏa thuận:',
        sentenceZh: '这份双语合作协议书 ______ 外事处专业译员审定。',
        options: ['由', '凭', '被', '替'],
        correctIndex: 0,
        explanationVi: '由 + chủ thể phụ trách hành động (biên dịch viên chuyên nghiệp phòng đối ngoại thẩm định).',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-08-2',
        promptVi: 'Chọn câu sử dụng đúng 凭:',
        options: [
          '不能仅凭表面印象就评判另一种文化。',
          '不能仅由表面印象就评判另一种文化。',
          '这份协议凭两位代表共同签署。',
          '他凭着明天要出差，提前收拾了行李。',
        ],
        correctIndex: 0,
        explanationVi: '仅凭 + căn cứ (ấn tượng bề ngoài) diễn tả "chỉ dựa vào...".',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-08-3',
        promptVi: 'Hoàn thành câu khuyên nhủ về giao tiếp liên văn hóa:',
        sentenceZh: '出现误会时，与其互相指责，______ 静下心来平等沟通。',
        options: ['不如', '反而', '除非', '难免'],
        correctIndex: 0,
        explanationVi: '与其……不如…… so sánh hai cách ứng xử và khuyên chọn cách tốt hơn.',
        grammarId: 'g-hsk5-01',
      },
      {
        id: 'q-hsk5-08-4',
        promptVi: 'Trong hai câu sau, sự khác biệt giữa 由 và 凭 là gì?',
        options: [
          '由 giới thiệu người/đơn vị phụ trách thực hiện; 凭 giới thiệu căn cứ, chứng từ hoặc năng lực làm cơ sở.',
          '由 chỉ dùng trong văn nói, 凭 chỉ dùng trong văn viết cổ.',
          'Hai từ hoàn toàn đồng nghĩa và thay thế nhau trong mọi ngữ cảnh.',
          '凭 chỉ dùng cho câu phủ định, 由 chỉ dùng cho câu nghi vấn.',
        ],
        correctIndex: 0,
        explanationVi: 'Phân biệt cốt lõi: 由 = do ai phụ trách; 凭 = dựa vào căn cứ/chứng từ/bản lĩnh gì.',
        grammarId: 'g-hsk5-04',
      },
    ],
  },
  {
    id: 'course-hsk5-09',
    level: 5,
    lessonNumber: 9,
    titleZh: '消费维权与法律意识',
    titlePinyin: 'Xiāofèi wéiquán yǔ fǎlǜ yìshí',
    titleVi: 'Bảo vệ quyền lợi người tiêu dùng và ý thức pháp luật',
    summaryVi:
      'Tìm hiểu quy định pháp luật, bồi thường, xử phạt hành vi vi phạm với 除非……才/否则 và 宁可……也…….',
    vocabIds: [
      'hsk30-5-050', // 补偿
      'hsk30-5-127', // 处罚
      'hsk30-5-128', // 处分
      'hsk30-5-228', // 罚款
      'hsk30-5-229', // 法规
      'hsk30-5-770', // 违法
      'hsk30-5-984', // 正义
      'hsk30-5-038', // 便利
      'hsk30-5-039', // 便条
      'hsk30-5-051', // 补贴
    ],
    grammarIds: ['g-hsk5-02', 'g-hsk5-03'],
    dialogue: [
      {
        speaker: '孙律师',
        zh: '网购虽然给生活带来了极大便利，但遇到假冒伪劣商品时，消费者一定要懂得运用法规维护自身权益。',
        pinyin: 'Wǎnggòu suīrán gěi shēnghuó dàiláile jídà biànlì, dàn yùdào jiǎmào-wěiliè shāngpǐn shí, xiāofèizhě yídìng yào dǒngde yùnyòng fǎguī wéihù zìshēn quányì.',
        vi: 'Mua sắm trực tuyến tuy mang lại nhiều tiện lợi cho cuộc sống, nhưng khi gặp hàng giả hàng kém chất lượng, người tiêu dùng nhất định phải biết vận dụng pháp quy để bảo vệ quyền lợi.',
      },
      {
        speaker: '郑洁',
        zh: '我上次买到质量有问题的家电，商家起初拒绝退换，还只愿意给一点儿小额补贴打发我。',
        pinyin: 'Wǒ shàngcì mǎidào zhìliàng yǒu wèntí de jiādiàn, shāngjiā qǐchū jùjué tuìhuàn, hái zhǐ yuànyì gěi yìdiǎnr xiǎo’é bǔtiē dǎfa wǒ.',
        vi: 'Lần trước tôi mua phải đồ gia dụng lỗi chất lượng, ban đầu cửa hàng từ chối đổi trả, còn chỉ chịu hỗ trợ một khoản tiền nhỏ cho xong chuyện.',
      },
      {
        speaker: '孙律师',
        zh: '这种做法明显违法。除非商家依法退赔并给予合理补偿，否则监管部门完全可以对其处以罚款和行政处罚。',
        pinyin: 'Zhè zhǒng zuòfǎ míngxiǎn wéifǎ. Chúfēi shāngjiā yīfǎ tuìpéi bìng jǐyǔ hélǐ bǔcháng, fǒuzé jiānguǎn bùmén wánquán kěyǐ duì qí chǔyǐ fákuǎn hé xíngzhèng chǔfá.',
        vi: 'Cách làm này rõ ràng là vi phạm pháp luật. Trừ khi người bán hoàn tiền đúng luật và bồi thường hợp lý, nếu không cơ quan quản lý hoàn toàn có thể phạt tiền và xử phạt hành chính.',
      },
      {
        speaker: '郑洁',
        zh: '所以我宁可多花些时间整理聊天记录和发票，也要坚持投诉到底，为自己讨回正义。',
        pinyin: 'Suǒyǐ wǒ nìngkě duō huā xiē shíjiān zhěnglǐ liáotiān jìlù hé fāpiào, yě yào jiānchí tóusù dàodǐ, wèi zìjǐ tǎohuí zhèngyì.',
        vi: 'Vì thế tôi thà bỏ thêm thời gian tổng hợp lịch sử trò chuyện và hóa đơn, cũng kiên quyết khiếu nại đến cùng để đòi lại công bằng cho mình.',
      },
      {
        speaker: '孙律师',
        zh: '做得好！只有每个人都认真维权，市场秩序才能越来越规范。',
        pinyin: 'Zuò de hǎo! Zhǐyǒu měi ge rén dōu rènzhēn wéiquán, shìchǎng zhìxù cáinéng yuèláiyuè guīfàn.',
        vi: 'Làm tốt lắm! Chỉ khi mỗi người đều nghiêm túc bảo vệ quyền lợi, trật tự thị trường mới ngày càng chuẩn mực được.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-09-1',
        promptVi: 'Điền cặp liên từ đúng để diễn đạt điều kiện pháp lý bắt buộc:',
        sentenceZh: '______ 保留完整的购物凭证，______ 能顺利申请法律补偿。',
        options: ['除非……才……', '宁可……也……', '与其……不如……', '一旦……反而……'],
        correctIndex: 0,
        explanationVi: '除非 + điều kiện duy nhất，才 + kết quả có thể đạt được.',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-09-2',
        promptVi: 'Hoàn thành câu thể hiện thái độ kiên quyết bảo vệ công lý:',
        sentenceZh: '作为法官，他 ______ 得罪权贵，______ 绝不违背法律的公平正义。',
        options: ['宁可……也……', '除非……否则……', '与其……不如……', '由……凭……'],
        correctIndex: 0,
        explanationVi: '宁可……也(绝不)…… nhấn mạnh lập trường kiên định, chấp nhận bất lợi để giữ nguyên tắc.',
        grammarId: 'g-hsk5-03',
      },
      {
        id: 'q-hsk5-09-3',
        promptVi: 'Câu nào sau đây DÙNG SAI cấu trúc 除非?',
        options: [
          '除非商家主动道歉，但是我才撤回投诉。',
          '除非商家主动道歉并赔偿，否则我会起诉。',
          '除非有确凿证据，才能认定对方违法。',
          '除非双方达成一致，不然协议无法生效。',
        ],
        correctIndex: 0,
        explanationVi: '除非 đi với 才 hoặc 否则/不然, không đi chung với 但是.',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-09-4',
        promptVi: 'Câu "我宁可少买几件，也要挑选合规合法的正品" có sắc thái gì?',
        options: [
          'Chấp nhận mua ít hơn để kiên quyết chỉ chọn hàng chính hãng đúng quy định',
          'Thích mua nhiều hàng giá rẻ hơn là hàng chính hãng',
          'Bắt buộc phải mua ít vì không có hàng chính hãng',
          'Đang phân vân không biết nên mua ít hay mua nhiều',
        ],
        correctIndex: 0,
        explanationVi: '宁可 A，也要 B thể hiện sự lựa chọn rõ ràng ưu tiên chất lượng/tính hợp pháp.',
        grammarId: 'g-hsk5-03',
      },
    ],
  },
  {
    id: 'course-hsk5-10',
    level: 5,
    lessonNumber: 10,
    titleZh: '终身学习与教育理念',
    titlePinyin: 'Zhōngshēn xuéxí yǔ jiàoyù lǐniàn',
    titleVi: 'Học tập suốt đời và triết lý giáo dục',
    summaryVi:
      'Thảo luận về phương pháp học, tư duy phản biện và rèn luyện kỹ năng cùng 与其……不如…… và 反而 / 倒是.',
    vocabIds: [
      'hsk30-5-093', // 尝试
      'hsk30-5-347', // 活力
      'hsk30-5-362', // 技能
      'hsk30-5-430', // 考核
      'hsk30-5-442', // 课题
      'hsk30-5-523', // 能量
      'hsk30-5-568', // 启发
      'hsk30-5-716', // 思维
      'hsk30-5-863', // 研究所
      'hsk30-5-104', // 承办
    ],
    grammarIds: ['g-hsk5-01', 'g-hsk5-05'],
    dialogue: [
      {
        speaker: '高教授',
        zh: '我们研究所最近承办了一场教育论坛，很多专家都认为单纯为了考核而刷题，反而会限制学生的独立思维。',
        pinyin: 'Wǒmen yánjiūsuǒ zuìjìn chéngbànle yì chǎng jiàoyù lùntán, hěnduō zhuānjiā dōu rènwéi dānchún wèile kǎohé ér shuātí, fǎn’ér huì xiànzhì xuésheng de dúlì sīwéi.',
        vi: 'Viện nghiên cứu chúng tôi gần đây tổ chức một diễn đàn giáo dục, nhiều chuyên gia đều cho rằng chỉ luyện đề để đối phó sát hạch thì trái lại sẽ hạn chế tư duy độc lập của học sinh.',
      },
      {
        speaker: '许宁',
        zh: '我深有体会。与其把精力全花在死记硬背上，不如围绕真实课题去主动探索和尝试。',
        pinyin: 'Wǒ shēnyǒutǐhuì. Yǔqí bǎ jīnglì quán huā zài sǐjì-yìngbèi shàng, bùrú wéirào zhēnshí kètí qù zhǔdòng tànsuǒ hé chángshì.',
        vi: 'Em rất thấm thía điều đó. Thay vì dồn hết sức vào học vẹt, chi bằng xoay quanh đề tài thực tế để chủ động khám phá và thử nghiệm.',
      },
      {
        speaker: '高教授',
        zh: '没错。好老师的职责在于启发思考，帮学生掌握终身受用的学习技能，而不是单向灌输知识。',
        pinyin: 'Méicuò. Hǎo lǎoshī de zhízé zàiyú qǐfā sīkǎo, bāng xuésheng zhǎngwò zhōngshēn shòuyòng de xuéxí jìnéng, ér búshì dānxiàng guànshū zhīshi.',
        vi: 'Đúng vậy. Trách nhiệm của người thầy giỏi là khơi gợi tư duy, giúp học trò nắm vững kỹ năng học tập hữu ích suốt đời, chứ không phải nhồi nhét kiến thức một chiều.',
      },
      {
        speaker: '许宁',
        zh: '毕业工作以后，我倒是比在学校时更爱读书了，每次跨界学习都觉得充满了活力和能量。',
        pinyin: 'Bìyè gōngzuò yǐhòu, wǒ dàoshi bǐ zài xuéxiào shí gèng ài dúshūle, měicì kuàjiè xuéxí dōu juéde chōngmǎnle huólì hé néngliàng.',
        vi: 'Sau khi tốt nghiệp đi làm, em lại thích đọc sách hơn cả hồi đi học, mỗi lần học sang lĩnh vực mới đều thấy tràn đầy sức sống và năng lượng.',
      },
      {
        speaker: '高教授',
        zh: '这正是终身学习的魅力所在——保持好奇心，人就永远不会落伍。',
        pinyin: 'Zhè zhèngshì zhōngshēn xuéxí de mèilì suǒzài — bǎochí hàoqíxīn, rén jiù yǒngyuǎn búhuì luòwǔ.',
        vi: 'Đó chính là sức hút của việc học suốt đời — giữ được lòng hiếu kỳ thì con người sẽ mãi không bị tụt hậu.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-10-1',
        promptVi: 'Hoàn thành câu khuyên học theo phương pháp thực hành:',
        sentenceZh: '学习新技能时，______ 纸上谈兵，______ 尽早动手尝试。',
        options: ['与其……不如……', '除非……才……', '宁可……也……', '一旦……就……'],
        correctIndex: 0,
        explanationVi: '与其 A，不如 B dùng để so sánh và đề xuất cách học hiệu quả hơn.',
        grammarId: 'g-hsk5-01',
      },
      {
        id: 'q-hsk5-10-2',
        promptVi: 'Điền phó từ thích hợp để diễn tả kết quả ngược dự kiến:',
        sentenceZh: '家长给孩子报了太多补习班，成绩不仅没提高，______ 让他失去了学习兴趣。',
        options: ['反而', '倒是', '不如', '难免'],
        correctIndex: 0,
        explanationVi: '不仅没……，反而…… nhấn mạnh hệ quả đi ngược lại mục đích ban đầu.',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-10-3',
        promptVi: 'Chọn câu dùng đúng 倒是:',
        options: [
          '这个课题难度倒是挺大，不过非常能启发思维。',
          '他倒是每天不学习，所以成绩很差。',
          '倒是你把作业交上来吧。',
          '因为今天下雨，倒是我们没出门。',
        ],
        correctIndex: 0,
        explanationVi: '倒是……不过…… tạo phép chuyển ngoặt tự nhiên giữa khó khăn và giá trị tích cực.',
        grammarId: 'g-hsk5-05',
      },
      {
        id: 'q-hsk5-10-4',
        promptVi: 'Câu "与其羡慕别人的能力，不如静下心来打好自己的基础" mang ý nghĩa gì?',
        options: [
          'Thay vì ghen tị với năng lực của người khác, chi bằng tĩnh tâm xây nền tảng cho bản thân.',
          'Chỉ cần ghen tị với người khác là sẽ xây được nền tảng tốt.',
          'Dù có xây nền tảng tốt cũng không bằng năng lực người khác.',
          'Không nên xây nền tảng mà hãy học hỏi người khác.',
        ],
        correctIndex: 0,
        explanationVi: '与其 A，不如 B bác bỏ phương án A và khẳng định phương án B là lựa chọn sáng suốt hơn.',
        grammarId: 'g-hsk5-01',
      },
    ],
  },
  {
    id: 'course-hsk5-11',
    level: 5,
    lessonNumber: 11,
    titleZh: '创新思维与创业探索',
    titlePinyin: 'Chuàngxīn sīwéi yǔ chuàngyè tànsuǒ',
    titleVi: 'Tư duy đổi mới và hành trình khởi nghiệp',
    summaryVi:
      'Chia sẻ câu chuyện khởi nghiệp, cải cách mô hình và vượt qua xung đột bằng 宁可……也…… cùng 一旦……就…… / 难免.',
    vocabIds: [
      'hsk30-5-135', // 创立
      'hsk30-5-255', // 改革
      'hsk30-5-276', // 更新
      'hsk30-5-282', // 公式
      'hsk30-5-510', // 模式
      'hsk30-5-759', // 突破
      'hsk30-5-034', // 闭幕式
      'hsk30-5-115', // 冲突
      'hsk30-5-141', // 聪明
      'hsk30-5-181', // 当前
    ],
    grammarIds: ['g-hsk5-03', 'g-hsk5-06'],
    dialogue: [
      {
        speaker: '宋杰',
        zh: '你在当前竞争这么激烈的环境下创立新品牌，还敢于改革传统销售模式，真需要魄力！',
        pinyin: 'Nǐ zài dāngqián jìngzhēng zhème jīliè de huánjìng xià chuànglì xīn pǐnpái, hái gǎnyú gǎigé chuántǒng xiāoshòu móshì, zhēn xūyào pòlì!',
        vi: 'Cậu sáng lập thương hiệu mới trong bối cảnh cạnh tranh khốc liệt hiện nay, lại dám cải cách mô hình bán hàng truyền thống, thật cần bản lĩnh!',
      },
      {
        speaker: '唐薇',
        zh: '其实创业哪有什么现成的成功公式？团队在摸索阶段难免会遇到意见冲突和挫折。',
        pinyin: 'Qíshí chuàngyè nǎ yǒu shénme xiànchéng de chénggōng gōngshì? Tuánduì zài mōsuǒ jiēduàn nánmiǎn huì yùdào yìjiàn chōngtū hé cuòzhé.',
        vi: 'Thực ra khởi nghiệp làm gì có công thức thành công có sẵn nào? Nhóm trong giai đoạn mày mò khó tránh khỏi xung đột ý kiến và vấp ngã.',
      },
      {
        speaker: '宋杰',
        zh: '遇到技术瓶颈的时候，你们是怎么实现突破的？',
        pinyin: 'Yùdào jìshù píngjǐng de shíhou, nǐmen shì zěnme shíxiàn tūpò de?',
        vi: 'Lúc gặp nút thắt công nghệ, các cậu làm thế nào để tạo ra đột phá?',
      },
      {
        speaker: '唐薇',
        zh: '我们宁可推迟产品上线，也要把核心功能反复打磨更新，绝不把半成品交给用户。',
        pinyin: 'Wǒmen nìngkě tuīchí chǎnpǐn shàngxiàn, yě yào bǎ héxīn gōngnéng fǎnfù dǎmó gēngxīn, juébù bǎ bànchéngpǐn jiāogěi yònghù.',
        vi: 'Bọn mình thà lùi ngày ra mắt sản phẩm, cũng phải mài giũa cập nhật kỹ tính năng cốt lõi, tuyệt đối không giao sản phẩm dang dở cho người dùng.',
      },
      {
        speaker: '宋杰',
        zh: '这种坚持太难得了。市场一旦认可你们的品质，口碑很快就会传播开来。',
        pinyin: 'Zhè zhǒng jiānchí tài nándéle. Shìchǎng yídàn rènkě nǐmen de pǐnzhì, kǒubēi hěn kuài jiù huì chuánbō kāilái.',
        vi: 'Sự kiên trì này thật đáng quý. Thị trường một khi đã công nhận chất lượng của các cậu thì danh tiếng sẽ nhanh chóng lan rộng thôi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-11-1',
        promptVi: 'Điền cặp từ đúng để thể hiện quyết tâm bảo vệ chất lượng sản phẩm:',
        sentenceZh: '真正的创业者 ______ 承担短期亏损，______ 不愿牺牲产品的核心品质。',
        options: ['宁可……也……', '与其……不如……', '除非……才……', '一旦……就……'],
        correctIndex: 0,
        explanationVi: '宁可……也(不愿)…… thể hiện lập trường chấp nhận thiệt trước mắt để giữ vững giá trị cốt lõi.',
        grammarId: 'g-hsk5-03',
      },
      {
        id: 'q-hsk5-11-2',
        promptVi: 'Hoàn thành câu về tốc độ thay đổi công nghệ:',
        sentenceZh: '企业 ______ 停止创新和自我更新，很快 ______ 会被市场淘汰。',
        options: ['一旦……就……', '除非……否则……', '由……凭……', '反而……倒是……'],
        correctIndex: 0,
        explanationVi: '一旦 + tình huống xảy ra，就 + hệ quả tất yếu theo sau.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-11-3',
        promptVi: 'Chọn từ phù hợp điền vào chỗ trống:',
        sentenceZh: '任何大胆的改革在初期都 ______ 引起一些争议，关键是要看长远价值。',
        options: ['难免', '宁可', '不如', '除非'],
        correctIndex: 0,
        explanationVi: '难免 (khó tránh khỏi) diễn tả việc cải cách ban đầu tất yếu sẽ gặp tranh cãi.',
        grammarId: 'g-hsk5-06',
      },
      {
        id: 'q-hsk5-11-4',
        promptVi: 'Câu nào sau đây đúng ngữ pháp và tự nhiên nhất?',
        options: [
          '宁可失败十次，也要坚持把这项技术突破做出来。',
          '宁可成功一次，也不想尝试新的方法。',
          '一旦失败了十次，难免我就成功了。',
          '因为宁可改革，所以团队出现了冲突。',
        ],
        correctIndex: 0,
        explanationVi: '宁可 chấp nhận rủi ro/thất bại để kiên trì hướng tới mục tiêu tích cực ở vế 也.',
        grammarId: 'g-hsk5-03',
      },
    ],
  },
  {
    id: 'course-hsk5-12',
    level: 5,
    lessonNumber: 12,
    titleZh: '人生感悟与价值取舍',
    titlePinyin: 'Rénshēng gǎnwù yǔ jiàzhí qǔshě',
    titleVi: 'Chiêm nghiệm cuộc sống và lựa chọn giá trị',
    summaryVi:
      'Suy ngẫm về niềm tin, đạo đức, tu dưỡng và chân lý sống thông qua 除非……才/否则 và giới từ 由 / 凭.',
    vocabIds: [
      'hsk30-5-186', // 道德
      'hsk30-5-464', // 立场
      'hsk30-5-469', // 联想
      'hsk30-5-499', // 迷信
      'hsk30-5-837', // 信念
      'hsk30-5-847', // 修养
      'hsk30-5-973', // 真理
      'hsk30-5-077', // 草原
      'hsk30-5-095', // 场面
      'hsk30-5-168', // 代价
    ],
    grammarIds: ['g-hsk5-02', 'g-hsk5-04'],
    dialogue: [
      {
        speaker: '谢老师',
        zh: '人到中年回望过去，才明白人生的方向从来不是由别人决定的，而是掌握在自己手中。',
        pinyin: 'Rén dào zhōngnián huíwàng guòqù, cái míngbai rénshēng de fāngxiàng cónglái búshì yóu biérén juédìng de, érshì zhǎngwò zài zìjǐ shǒuzhōng.',
        vi: 'Con người đến tuổi trung niên nhìn lại quá khứ mới hiểu phương hướng cuộc đời xưa nay không phải do người khác quyết định, mà nằm trong tay chính mình.',
      },
      {
        speaker: '何川',
        zh: '是啊，年轻时总爱迷信外界的成功标准，结果为了追逐热闹场面付出了不少代价。',
        pinyin: 'Shì a, niánqīng shí zǒng ài míxìn wàijiè de chénggōng biāozhǔn, jiéguǒ wèile zhuīzhú rènào chǎngmiàn fùchūle bùshǎo dàijià.',
        vi: 'Đúng vậy, hồi trẻ cứ hay mê tín theo tiêu chuẩn thành công bên ngoài, kết quả vì chạy theo vẻ hào nhoáng mà phải trả không ít cái giá.',
      },
      {
        speaker: '谢老师',
        zh: '除非内心有坚定的信念和清晰的道德立场，否则面对诱惑时很容易迷失自我。',
        pinyin: 'Chúfēi nèixīn yǒu jiāndìng de xìnniàn hé qīngxī de dàodé lìchǎng, fǒuzé miànduì yòuhuò shí hěn róngyì míshī zìwǒ.',
        vi: 'Trừ khi trong lòng có niềm tin vững vàng và lập trường đạo đức rõ ràng, nếu không trước cám dỗ rất dễ đánh mất chính mình.',
      },
      {
        speaker: '何川',
        zh: '您说得很有道理。一个人的修养不在于说了多少大道理，而在于凭良知做事、用行动践行真理。',
        pinyin: 'Nín shuō de hěn yǒu dàolǐ. Yígè rén de xiūyǎng bú zàiyú shuōle duōshao dàdàolǐ, ér zàiyú píng liángzhī zuòshì, yòng xíngdòng jiànxíng zhēnlǐ.',
        vi: 'Thầy nói rất có lý. Sự tu dưỡng của một người không nằm ở việc nói bao nhiêu đạo lý cao siêu, mà ở chỗ làm việc theo lương tri, dùng hành động thực thi chân lý.',
      },
      {
        speaker: '谢老师',
        zh: '没错。心胸像草原一样辽阔，懂得取舍，人生自然就会越走越从容。',
        pinyin: 'Méicuò. Xīnxiōng xiàng cǎoyuán yíyàng liáokuò, dǒngde qǔshě, rénshēng zìrán jiù huì yuè zǒu yuè cóngróng.',
        vi: 'Chính xác. Tấm lòng rộng mở như thảo nguyên, biết lựa chọn và buông bỏ, cuộc đời tự nhiên sẽ càng đi càng ung dung.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk5-12-1',
        promptVi: 'Điền giới từ đúng vào chỗ trống:',
        sentenceZh: '人生的每一次重要选择，归根到底都应该 ______ 自己负责，而不是盲从他人。',
        options: ['由', '凭', '被', '跟'],
        correctIndex: 0,
        explanationVi: '由 + 自己 + 负责 (do chính bản thân chịu trách nhiệm).',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-12-2',
        promptVi: 'Hoàn thành câu nói về điều kiện để tìm thấy giá trị sống:',
        sentenceZh: '______ 真正听从内心的声音，你 ______ 能做出不后悔的取舍。',
        options: ['除非……才……', '宁可……也……', '与其……不如……', '一旦……反而……'],
        correctIndex: 0,
        explanationVi: '除非 + điều kiện duy nhất，才 + kết quả.',
        grammarId: 'g-hsk5-02',
      },
      {
        id: 'q-hsk5-12-3',
        promptVi: 'Chọn câu sử dụng đúng giới từ 凭:',
        options: [
          '做人做事都要凭良心，不能为了私利伤害别人。',
          '这件事凭我来安排，你放心吧。',
          '真理是由不断思考凭出来的。',
          '他凭着明天要考试，今天很早睡觉。',
        ],
        correctIndex: 0,
        explanationVi: '凭良心 (dựa vào lương tâm) là cụm từ cố định chuẩn mực.',
        grammarId: 'g-hsk5-04',
      },
      {
        id: 'q-hsk5-12-4',
        promptVi: 'Điền từ thích hợp cho vế sau:',
        sentenceZh: '除非不断反思和提升修养，______ 很难在复杂社会中保持清醒的立场。',
        options: ['否则', '才', '反而', '不如'],
        correctIndex: 0,
        explanationVi: '除非 A，否则 B diễn tả hệ quả bất lợi nếu thiếu điều kiện A.',
        grammarId: 'g-hsk5-02',
      },
    ],
  },
  // =========================================================================
  // HSK 6 — 12 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 6)
  // =========================================================================
  {
    id: 'course-hsk6-01',
    level: 6,
    lessonNumber: 1,
    titleZh: '团队领导与企业管理',
    titlePinyin: 'Tuánduì lǐngdǎo yǔ qǐyè guǎnlǐ',
    titleVi: 'Lãnh đạo đội ngũ và quản trị doanh nghiệp',
    summaryVi:
      'Phân tích phân công công việc, tuyển dụng và văn hóa đội ngũ với 至于 / 就……而言 và 非……不可.',
    vocabIds: [
      'hsk30-6-005', // 罢工
      'hsk30-6-007', // 白领
      'hsk30-6-264', // 分工
      'hsk30-6-292', // 岗位
      'hsk30-6-806', // 团队
      'hsk30-6-1055', // 职责
      'hsk30-6-608', // 聘请
      'hsk30-6-1034', // 招聘
      'hsk30-6-006', // 罢了
      'hsk30-6-008', // 百分点
    ],
    grammarIds: ['g-hsk6-01', 'g-hsk6-05'],
    dialogue: [
      {
        speaker: '钱总',
        zh: '就目前的组织架构而言，各部门岗位职责还不够清晰，导致跨团队协作效率下降了好几个百分点。',
        pinyin: 'Jiù mùqián de zǔzhī jiàgòu éryán, gè bùmén gǎngwèi zhízé hái búgòu qīngxī, dǎozhì kuàtuánduì xiézuò xiàolǜ xiàjiàngle hǎo jǐ ge bǎifēndiǎn.',
        vi: 'Xét về cơ cấu tổ chức hiện tại, trách nhiệm vị trí của các phòng ban vẫn chưa đủ rõ ràng, khiến hiệu suất phối hợp liên nhóm giảm mất mấy điểm phần trăm.',
      },
      {
        speaker: '冯经理',
        zh: '确实，我们需要重新梳理分工。至于下半年的招聘计划，重点应该放在聘请具备实战经验的骨干上。',
        pinyin: 'Quèshí, wǒmen xūyào chóngxīn shūlǐ fēngōng. Zhìyú xiàbànnián de zhāopìn jìhuà, zhòngdiǎn yīnggāi fàngzài pìnqǐng jùbèi shízhàn jīngyàn de gǔgàn shàng.',
        vi: 'Đúng vậy, chúng ta cần sắp xếp lại sự phân công. Còn về kế hoạch tuyển dụng nửa cuối năm, trọng tâm nên đặt vào việc mời những nhân sự nòng cốt có kinh nghiệm thực chiến.',
      },
      {
        speaker: '钱总',
        zh: '员工满意度也绝不能忽视。最近同行业几家企业因为薪资纠纷闹出了罢工风波，教训非常深刻。',
        pinyin: 'Yuángōng mǎnyìdù yě jué bùnéng hūshì. Zuìjìn tónghángyè jǐ jiā qǐyè yīnwèi xīnzī jiūfēn nàochūle bàgōng fēngbō, jiàoxùn fēicháng shēnkè.',
        vi: 'Mức độ hài lòng của nhân viên cũng tuyệt đối không được xem nhẹ. Gần đây vài doanh nghiệp cùng ngành vì tranh chấp lương thưởng mà xảy ra sóng gió đình công, bài học rất sâu sắc.',
      },
      {
        speaker: '冯经理',
        zh: '是啊，现在的年轻白领看重的不只是待遇，还有成长空间。这场管理制度改革，我们今年非推进到底不可。',
        pinyin: 'Shì a, xiànzài de niánqīng báilǐng kànzhòng de bùzhǐ shì dàiyù, hái yǒu chéngzhǎng kōngjiān. Zhè chǎng guǎnlǐ zhìdù gǎigé, wǒmen jīnnián fēi tuījìn dàodǐ bùkě.',
        vi: 'Vâng, giới nhân viên văn phòng trẻ hiện nay coi trọng không chỉ đãi ngộ mà còn không gian phát triển. Cuộc cải cách chế độ quản trị này năm nay chúng ta nhất định phải đẩy tới cùng.',
      },
      {
        speaker: '钱总',
        zh: '好，那本周五前把方案拿出来，大家集思广益，绝不能让改革流于形式罢了。',
        pinyin: 'Hǎo, nà běn zhōuwǔ qián bǎ fāng’àn ná chūlái, dàjiā jísī-guǎngyì, jué bùnéng ràng gǎigé liúyú xíngshì bàle.',
        vi: 'Tốt, vậy trước thứ Sáu tuần này đưa phương án ra, mọi người cùng đóng góp trí tuệ, tuyệt đối không để cải cách chỉ dừng ở hình thức suông.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-01-1',
        promptVi: 'Điền cấu trúc đúng để giới hạn phạm vi đánh giá:',
        sentenceZh: '______ 团队长远发展 ______，建立公平的考核机制比短期激励更重要。',
        options: ['就……而言', '非……不可', '尚且……何况', '以至于……'],
        correctIndex: 0,
        explanationVi: '就 + đối tượng + 而言 (xét về phương diện...) dùng để xác định góc độ bình luận trang trọng.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-01-2',
        promptVi: 'Câu nào sử dụng đúng cấu trúc 非……不可 để biểu thị quyết tâm bắt buộc?',
        options: [
          '为了扭转亏损局面，公司非进行组织改革不可。',
          '为了扭转亏损局面，公司非不进行组织改革不可。',
          '他非但完成了职责，不可还帮助了同事。',
          '至于团队分工，非不可由经理决定。',
        ],
        correctIndex: 0,
        explanationVi: '非 + động từ/cụm động từ + 不可 là phủ định kép mang nghĩa khẳng định cực mạnh ("nhất định phải...").',
        grammarId: 'g-hsk6-05',
      },
      {
        id: 'q-hsk6-01-3',
        promptVi: 'Từ 至于 thường đứng ở vị trí nào và có tác dụng gì?',
        options: [
          'Đứng đầu vế câu sau để chuyển sang đề cập một chủ đề phụ hoặc khía cạnh khác.',
          'Đứng cuối câu để biểu thị cảm thán.',
          'Đặt giữa chủ ngữ và động từ để phủ định tuyệt đối.',
          'Chỉ dùng để nối hai danh từ ngang hàng.',
        ],
        correctIndex: 0,
        explanationVi: '至于 + chủ đề phụ，…… giúp chuyển mạch tự nhiên từ vấn đề chính sang khía cạnh bổ sung.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-01-4',
        promptVi: 'Chọn câu có nghĩa tương đương với "Để giữ chân nhân tài, doanh nghiệp bắt buộc phải nâng cao phúc lợi":',
        options: [
          '为了留住核心人才，企业非提高福利待遇不可。',
          '为了留住核心人才，企业至于提高福利待遇。',
          '为了留住核心人才，企业丝毫不提高福利待遇。',
          '为了留住核心人才，企业以免提高福利待遇。',
        ],
        correctIndex: 0,
        explanationVi: '非 + 提高福利待遇 + 不可 diễn đạt tính tất yếu bắt buộc phải thực hiện.',
        grammarId: 'g-hsk6-05',
      },
    ],
  },
  {
    id: 'course-hsk6-02',
    level: 6,
    lessonNumber: 2,
    titleZh: '宏观经济与国际贸易',
    titlePinyin: 'Hóngguān jīngjì yǔ guójì màoyì',
    titleVi: 'Kinh tế vĩ mô và thương mại quốc tế',
    summaryVi:
      'Bàn luận về thị trường tài chính, chứng khoán, sản lượng nội địa qua 以至于 và 丝毫 / 毫无.',
    vocabIds: [
      'hsk30-6-033', // 本土
      'hsk30-6-097', // 产量
      'hsk30-6-326', // 股票
      'hsk30-6-444', // 金融
      'hsk30-6-030', // 本地
      'hsk30-6-031', // 本期
      'hsk30-6-032', // 本身
      'hsk30-6-034', // 本质
      'hsk30-6-062', // 不成
      'hsk30-6-071', // 不值
    ],
    grammarIds: ['g-hsk6-02', 'g-hsk6-06'],
    dialogue: [
      {
        speaker: '马研究员',
        zh: '本期国际金融市场剧烈震荡，部分能源出口国削减产量，以至于多国股市出现连锁下跌。',
        pinyin: 'Běnqī guójì jīnróng shìchǎng jùliè zhèndàng, bùfen néngyuán chūkǒuguó xuējiǎn chǎnliàng, yǐzhìyú duōguó gǔshì chūxiàn liánsuǒ xiàdiē.',
        vi: 'Kỳ này thị trường tài chính quốc tế rung lắc dữ dội, một số nước xuất khẩu năng lượng cắt giảm sản lượng, đến mức chứng khoán nhiều nước giảm dây chuyền.',
      },
      {
        speaker: '姜宁',
        zh: '但从本质上看，我们本土制造业的产业链依然完整，基本面本身并没有丝毫动摇。',
        pinyin: 'Dàn cóng běnzhì shàng kàn, wǒmen běntǔ zhìzàoyè de chǎnyèliàn yīrán wánzhěng, jīběnmiàn běnshēn bìng méiyǒu sīháo dòngyáo.',
        vi: 'Nhưng xét về bản chất, chuỗi công nghiệp ngành chế tạo nội địa của chúng ta vẫn hoàn chỉnh, nền tảng cơ bản tự thân không hề lung lay chút nào.',
      },
      {
        speaker: '马研究员',
        zh: '话虽如此，不少散户看到股票价格下跌就盲目抛售，毫无长线投资的耐心。',
        pinyin: 'Huà suī rúcǐ, bùshǎo sǎnhù kàndào gǔpiào jiàgé xiàdiē jiù mángmù pāoshòu, háowú chángxiàn tóuzī de nàixīn.',
        vi: 'Nói vậy nhưng không ít nhà đầu tư cá nhân thấy giá cổ phiếu giảm là bán tháo mù quáng, hoàn toàn không có sự kiên nhẫn đầu tư dài hạn.',
      },
      {
        speaker: '姜宁',
        zh: '市场情绪有时会放大恐慌，以至于许多优质本地企业的估值都被严重低估了。',
        pinyin: 'Shìchǎng qíngxù yǒushí huì fàngdà kǒnghuāng, yǐzhìyú xǔduō yōuzhì běndì qǐyè de gūzhí dōu bèi yánzhòng dīgūle.',
        vi: 'Tâm lý thị trường đôi khi khuếch đại nỗi hoang mang, đến nỗi định giá của nhiều doanh nghiệp địa phương chất lượng tốt đều bị đánh giá thấp nghiêm trọng.',
      },
      {
        speaker: '马研究员',
        zh: '没错，投资最忌讳毫无依据地跟风，看清经济规律才不会在波动中迷失方向。',
        pinyin: 'Méicuò, tóuzī zuì jìhuì háowú yījù de gēnfēng, kànqīng jīngjì guīlǜ cái búhuì zài bōdòng zhōng míshī fāngxiàng.',
        vi: 'Đúng thế, đầu tư kỵ nhất là chạy theo đám đông không có căn cứ chút nào, nhìn rõ quy luật kinh tế mới không lạc hướng giữa biến động.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-02-1',
        promptVi: 'Điền liên từ đúng để diễn tả mức độ quá lớn dẫn đến hậu quả bất ngờ:',
        sentenceZh: '原材料价格上涨太快，______ 不少中小工厂不得不暂时停产。',
        options: ['以至于', '以免', '至于', '尚且'],
        correctIndex: 0,
        explanationVi: '以至于 nối nguyên nhân/mức độ ở vế trước với hệ quả nghiêm trọng hoặc ngoài ý muốn ở vế sau.',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-02-2',
        promptVi: 'Phân biệt cách kết hợp đúng của 丝毫 và 毫无:',
        options: [
          '丝毫 đi với động từ/tính từ phủ định (丝毫不怕); 毫无 đi trực tiếp với danh từ trừu tượng (毫无依据).',
          '毫无 phải luôn đứng trước 不 hoặc 没.',
          '丝毫 chỉ dùng trong câu khẳng định.',
          'Cả hai đều chỉ đứng cuối câu làm bổ ngữ.',
        ],
        correctIndex: 0,
        explanationVi: '丝毫 + 不/没 + V/Adj; 毫无 + danh từ trừu tượng (đã mang sẵn nghĩa phủ định "không hề có").',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-02-3',
        promptVi: 'Chọn câu dùng SAI 毫无:',
        options: [
          '这项金融政策毫无不合理的地方。',
          '面对市场波动，他显得毫无畏惧。',
          '这种毫无根据的猜测会误导投资者。',
          '如果毫无准备就进入股市，风险极大。',
        ],
        correctIndex: 0,
        explanationVi: '毫无 đã mang nghĩa phủ định tuyệt đối, không đi với 不/没 ở sau (câu đúng phải là 丝毫没有不合理的地方 hoặc 毫无破绽).',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-02-4',
        promptVi: 'Hoàn thành câu: "他对国际贸易规则 ______ 了解，贸然签约肯定会吃亏。"',
        options: ['毫无', '丝毫', '以至于', '非'],
        correctIndex: 0,
        explanationVi: '毫无了解 (hoàn toàn không hiểu biết chút nào) là kết hợp chuẩn xác (丝毫 cần thêm 不/没有).',
        grammarId: 'g-hsk6-06',
      },
    ],
  },
  {
    id: 'course-hsk6-03',
    level: 6,
    lessonNumber: 3,
    titleZh: '文化遗产与艺术审美',
    titlePinyin: 'Wénhuà yíchǎn yǔ yìshù shěnměi',
    titleVi: 'Di sản văn hóa và thẩm mỹ nghệ thuật',
    summaryVi:
      'Khám phá hội họa cổ điển, thẩm định di sản và tiếp biến văn hóa với 至于 / 就……而言 và 尚且……何况…….',
    vocabIds: [
      'hsk30-6-323', // 古典
      'hsk30-6-388', // 绘画
      'hsk30-6-418', // 鉴定
      'hsk30-6-441', // 借鉴
      'hsk30-6-225', // 端午节
      'hsk30-6-432', // 节假日
      'hsk30-6-011', // 办学
      'hsk30-6-018', // 暴风雨
      'hsk30-6-089', // 测定
      'hsk30-6-126', // 宠物
    ],
    grammarIds: ['g-hsk6-01', 'g-hsk6-04'],
    dialogue: [
      {
        speaker: '沈馆长',
        zh: '就东方古典绘画的意境而言，留白艺术往往比浓墨重彩更能引发观者的无限想象。',
        pinyin: 'Jiù Dōngfāng gǔdiǎn huìhuà de yìjìng éryán, liúbái yìshù wǎngwǎng bǐ nóngmò-zhòngcǎi gèng néng yǐnfā guānzhě de wúxiàn xiǎngxiàng.',
        vi: 'Xét về ý cảnh của hội họa cổ điển phương Đông, nghệ thuật chừa khoảng trắng thường khơi gợi trí tưởng tượng vô hạn cho người xem hơn cả nét vẽ đậm màu.',
      },
      {
        speaker: '杜芸',
        zh: '确实如此。就连专业文物鉴定专家尚且要借助科学仪器测定年代，何况我们普通观众呢？',
        pinyin: 'Quèshí rúcǐ. Jiùlián zhuānyè wénwù jiàndìng zhuānjiā shàngqiě yào jièzhù kēxué yíqì cèdìng niándài, hékuàng wǒmen pǔtōng guānzhòng ne?',
        vi: 'Đúng là như vậy. Ngay cả chuyên gia thẩm định cổ vật chuyên nghiệp còn phải nhờ thiết bị khoa học xác định niên đại, huống chi khán giả bình thường như chúng ta?',
      },
      {
        speaker: '沈馆长',
        zh: '每逢端午节这类传统节假日，来美术馆参观的家庭越来越多，大家对审美的追求明显提升了。',
        pinyin: 'Měiféng Duānwǔjié zhèlèi chuántǒng jiéjiàrì, lái měishùguǎn cānguān de jiātíng yuèláiyuè duō, dàjiā duì shěnměi de zhuīqiú míngxiǎn tíshēngle.',
        vi: 'Mỗi dịp lễ truyền thống như Tết Đoan Ngọ, các gia đình đến bảo tàng mỹ thuật tham quan ngày càng đông, nhu cầu thưởng thức thẩm mỹ của mọi người tăng rõ rệt.',
      },
      {
        speaker: '杜芸',
        zh: '至于当代艺术创作，我觉得既要扎根民族传统，也要大胆借鉴世界各地的优秀表达手法。',
        pinyin: 'Zhìyú dāngdài yìshù chuàngzuò, wǒ juéde jì yào zhāgēn mínzú chuántǒng, yě yào dàdǎn jièjiàn shìjiè gèdì de yōuxiù biǎodá shǒufǎ.',
        vi: 'Còn về sáng tác nghệ thuật đương đại, tôi thấy vừa phải bám rễ vào truyền thống dân tộc, vừa cần mạnh dạn tham khảo các thủ pháp xuất sắc khắp thế giới.',
      },
      {
        speaker: '沈馆长',
        zh: '很赞同。只有历经时代暴风雨的考验并不断吐故纳新，文化遗产才能真正流传千古。',
        pinyin: 'Hěn zàntóng. Zhǐyǒu lìjīng shídài bàofēngyǔ de kǎoyàn bìng búduàn tǔgù-nàxīn, wénhuà yíchǎn cáinéng zhēnzhèng liúchuán qiāngǔ.',
        vi: 'Rất đồng tình. Chỉ khi trải qua thử thách giông bão của thời đại và không ngừng đổi mới, di sản văn hóa mới thực sự lưu truyền ngàn đời.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-03-1',
        promptVi: 'Điền cặp từ đúng để tạo câu suy luận tăng tiến mạnh:',
        sentenceZh: '经验丰富的修复师 ______ 觉得这幅古画难以复原，______ 初出茅庐的新手呢？',
        options: ['尚且……何况……', '就……而言……', '以至于……甚至……', '非……不可……'],
        correctIndex: 0,
        explanationVi: 'A 尚且 X，何况 B (呢)？ nhấn mạnh nếu đối tượng A giỏi/dễ hơn còn vậy thì B càng như thế.',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-03-2',
        promptVi: 'Hoàn thành câu phân tích giá trị nghệ thuật:',
        sentenceZh: '______ 历史研究价值 ______，这批出土器物堪称无价之宝。',
        options: ['就……而言', '至于……而言', '以免……而言', '非……而言'],
        correctIndex: 0,
        explanationVi: '就 + đối tượng + 而言 (hoặc 来说) là cấu trúc cố định mang văn phong học thuật.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-03-3',
        promptVi: 'Chọn câu sử dụng đúng 尚且……何况……:',
        options: [
          '古人尚且懂得因地制宜保护建筑，何况拥有现代技术的我们呢？',
          '我们尚且拥有现代技术，何况古人懂得保护建筑。',
          '他尚且喜欢古典音乐，何况也喜欢流行歌曲。',
          '因为尚且不懂绘画，何况他去参观了展览。',
        ],
        correctIndex: 0,
        explanationVi: 'Vế 尚且 nêu đối tượng điều kiện kém hơn/đặc biệt hơn (người xưa còn biết), vế 何况 nêu đối tượng lẽ ra càng phải làm tốt hơn (chúng ta ngày nay).',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-03-4',
        promptVi: 'Từ 至于 trong câu "这件瓷器的年代已经确定，至于它的作者，学界仍有争议" có nghĩa là:',
        options: [
          'Còn về / Nói đến (chuyển sang một khía cạnh khác liên quan)',
          'Đến mức mà',
          'Bắt buộc phải',
          'Để tránh việc',
        ],
        correctIndex: 0,
        explanationVi: '至于 dùng để chuyển chủ đề sang một phương diện khác (đã xác định niên đại, còn về tác giả thì vẫn tranh cãi).',
        grammarId: 'g-hsk6-01',
      },
    ],
  },
  {
    id: 'course-hsk6-04',
    level: 6,
    lessonNumber: 4,
    titleZh: '人工智能与产业变革',
    titlePinyin: 'Réngōng zhìnéng yǔ chǎnyè biàngé',
    titleVi: 'Trí tuệ nhân tạo và chuyển đổi ngành nghề',
    summaryVi:
      'Thảo luận về công nghệ cao, nền tảng số, truyền dữ liệu và phòng ngừa rủi ro AI với 以至于 và 以免 / 免得.',
    vocabIds: [
      'hsk30-6-144', // 传媒
      'hsk30-6-145', // 传输
      'hsk30-6-612', // 平台
      'hsk30-6-174', // 打印机
      'hsk30-6-299', // 高科技
      'hsk30-6-002', // 挨打
      'hsk30-6-052', // 拨打
      'hsk30-6-053', // 波动
      'hsk30-6-128', // 出动
      'hsk30-6-135', // 出台
    ],
    grammarIds: ['g-hsk6-02', 'g-hsk6-03'],
    dialogue: [
      {
        speaker: '魏工程师',
        zh: '这几年人工智能和高科技平台迭代太快，以至于许多传统传媒流程都被彻底重构了。',
        pinyin: 'Zhè jǐ nián réngōng zhìnéng hé gāokējì píngtái diédài tài kuài, yǐzhìyú xǔduō chuántǒng chuánméi liúchéng dōu bèi chèdǐ chónggòule.',
        vi: 'Mấy năm nay AI và các nền tảng công nghệ cao cập nhật nhanh quá, đến mức nhiều quy trình truyền thông truyền thống đều bị tái cấu trúc hoàn toàn.',
      },
      {
        speaker: '严琳',
        zh: '是啊，数据高速传输加上自动化工具，连办公室里常见的打印机和客服拨打系统都越来越智能化。',
        pinyin: 'Shì a, shùjù gāosù chuánshū jiāshàng zìdònghuà gōngjù, lián bàngōngshì lǐ chángjiàn de dǎyìnjī hé kèfú bōdǎ xìtǒng dōu yuèláiyuè zhìnénghuà.',
        vi: 'Đúng thế, truyền tải dữ liệu tốc độ cao cộng với công cụ tự động hóa, đến máy in và hệ thống gọi chăm sóc khách hàng ở văn phòng cũng ngày càng thông minh hơn.',
      },
      {
        speaker: '魏工程师',
        zh: '不过企业在引入智能系统时，必须做好数据加密和权限隔离，以免发生核心机密泄露。',
        pinyin: 'Búguò qǐyè zài yǐnrù zhìnéng xìtǒng shí, bìxū zuòhǎo shùjù jiāmì hé quánxiàn gélí, yǐmiǎn fāshēng héxīn jīmì xièlòu.',
        vi: 'Nhưng khi doanh nghiệp đưa hệ thống thông minh vào vận hành, bắt buộc phải mã hóa dữ liệu và phân quyền rõ ràng, để tránh rò rỉ bí mật cốt lõi.',
      },
      {
        speaker: '严琳',
        zh: '国家也正在抓紧出台相关行业规范，免得技术失控带来就业剧烈波动或伦理风险。',
        pinyin: 'Guójiā yě zhèngzài zhuājǐn chūtái xiāngguān hángyè guīfàn, miǎnde jìshù shīkòng dàilái jiùyè jùliè bōdòng huò lúnlǐ fēngxiǎn.',
        vi: 'Nhà nước cũng đang gấp rút ban hành các quy chuẩn ngành liên quan, tránh để công nghệ mất kiểm soát gây biến động việc làm mạnh hoặc rủi ro đạo đức.',
      },
      {
        speaker: '魏工程师',
        zh: '归根到底，我们要主动拥抱技术升级，否则在行业竞争中落后就难免被动挨打。',
        pinyin: 'Guīgēn-dàodǐ, wǒmen yào zhǔdòng yōngbào jìshù shēngjí, fǒuzé zài hángyè jìngzhēng zhōng luòhòu jiù nánmiǎn bèidòng áidǎ.',
        vi: 'Suy cho cùng, chúng ta cần chủ động đón nhận nâng cấp công nghệ, nếu không tụt hậu trong cạnh tranh ngành sẽ khó tránh khỏi rơi vào thế bị động.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-04-1',
        promptVi: 'Điền liên từ thích hợp để chỉ mục đích phòng tránh rủi ro:',
        sentenceZh: '研发团队反复进行了安全压力测试，______ 系统上线后出现故障。',
        options: ['以免', '以至于', '至于', '尚且'],
        correctIndex: 0,
        explanationVi: 'Hành động phòng ngừa，以免 + hậu quả không mong muốn.',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-04-2',
        promptVi: 'Sự khác biệt về sắc thái giữa 以免 và 免得 là gì?',
        options: [
          'Cả hai đều có nghĩa "để tránh khỏi", nhưng 以免 trang trọng thiên về văn viết, còn 免得 thiên về khẩu ngữ tự nhiên.',
          '以免 dùng cho chuyện tốt, 免得 dùng cho chuyện xấu.',
          '免得 luôn đứng đầu câu, 以免 luôn đứng cuối câu.',
          'Hai từ trái nghĩa hoàn toàn nhau.',
        ],
        correctIndex: 0,
        explanationVi: '以免 và 免得 giống nhau về cấu trúc và nghĩa, chỉ khác mức độ trang trọng (văn viết vs văn nói).',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-04-3',
        promptVi: 'Chọn câu dùng đúng 以至于:',
        options: [
          '算力需求增长过猛，以至于全球芯片一度严重短缺。',
          '我们提前备份了数据，以至于丢失重要文件。',
          '以至于人工智能发展很快，所以我们要学习。',
          '他买了新电脑，以至于工作效率更高了。',
        ],
        correctIndex: 0,
        explanationVi: '以至于 nối vế nguyên nhân mức độ cực lớn với hệ quả bất ngờ/tiêu cực ở vế sau.',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-04-4',
        promptVi: 'Hoàn thành câu: "使用人工智能生成内容时务必核对来源，______ 引用虚假数据。"',
        options: ['免得', '以至于', '丝毫', '非'],
        correctIndex: 0,
        explanationVi: '免得 + hậu quả không mong muốn (tránh trích dẫn phải số liệu giả).',
        grammarId: 'g-hsk6-03',
      },
    ],
  },
  {
    id: 'course-hsk6-05',
    level: 6,
    lessonNumber: 5,
    titleZh: '认知偏差与社会心理',
    titlePinyin: 'Rènzhī piānchā yǔ shèhuì xīnlǐ',
    titleVi: 'Thiên kiến nhận thức và tâm lý xã hội',
    summaryVi:
      'Phân tích cảm xúc đám đông, sự cô đơn và định kiến xã hội qua 尚且……何况…… và 丝毫 / 毫无.',
    vocabIds: [
      'hsk30-6-025', // 悲惨
      'hsk30-6-241', // 发怒
      'hsk30-6-266', // 愤怒
      'hsk30-6-289', // 感人
      'hsk30-6-321', // 孤独
      'hsk30-6-650', // 情绪
      'hsk30-6-004', // 安检
      'hsk30-6-019', // 暴力
      'hsk30-6-023', // 爆发
      'hsk30-6-026', // 背心
    ],
    grammarIds: ['g-hsk6-04', 'g-hsk6-06'],
    dialogue: [
      {
        speaker: '白博士',
        zh: '心理学研究表明，成年人尚且容易受到群体情绪的感染，何况心智尚未成熟的青少年呢？',
        pinyin: 'Xīnlǐxué yánjiū biǎomíng, chéngniánrén shàngqiě róngyì shòudào qúntǐ qíngxù de gǎnrǎn, hékuàng xīnzhì shàngwèi chéngshú de qīngshàonián ne?',
        vi: 'Nghiên cứu tâm lý học cho thấy người trưởng thành còn dễ bị lây nhiễm cảm xúc đám đông, huống chi thanh thiếu niên tâm trí chưa hoàn thiện?',
      },
      {
        speaker: '乔安',
        zh: '怪不得网上有些事件一经传播，就会迅速爆发强烈的愤怒，甚至演变成毫无底线的语言暴力。',
        pinyin: 'Guàibude wǎngshang yǒuxiē shìjiàn yìjīng chuánbō, jiù huì xùnsù bàofā qiángliè de fènnù, shènzhì yǎnbiàn chéng háowú dǐxiàn de yǔyán bàolì.',
        vi: 'Thảo nào trên mạng có những sự việc vừa lan truyền là lập tức bùng phát cơn phẫn nộ dữ dội, thậm chí biến thành bạo lực ngôn từ không chút giới hạn.',
      },
      {
        speaker: '白博士',
        zh: '人在极度发怒或悲惨遭遇面前，往往只愿意相信符合自己预设的观点，对相反证据丝毫不加理会。',
        pinyin: 'Rén zài jídù fānù huò bēicǎn zāoyù miànqián, wǎngwǎng zhǐ yuànyì xiāngxìn fúhé zìjǐ yùshè de guāndiǎn, duì xiāngfǎn zhèngjù sīháo bùjiā lǐhuì.',
        vi: 'Con người trước cơn giận cực độ hay hoàn cảnh bi thảm thường chỉ chịu tin vào quan điểm khớp với định kiến sẵn có, chẳng mảy may để tâm tới bằng chứng ngược lại.',
      },
      {
        speaker: '乔安',
        zh: '此外，现代都市人虽然每天在社交媒体上很活跃，内心深处却常常感到孤独，一点儿感人的善意就能让他们落泪。',
        pinyin: 'Cǐwài, xiàndài dūshìrén suīrán měitiān zài shèjiāo méitǐ shàng hěn huóyuè, nèixīn shēnchù què chángcháng gǎndào gūdú, yìdiǎnr gǎnrén de shànyì jiù néng ràng tāmen luòlèi.',
        vi: 'Ngoài ra, người sống ở đô thị hiện đại tuy mỗi ngày rất sôi nổi trên mạng xã hội, nhưng sâu trong lòng lại hay thấy cô đơn, chỉ một chút thiện ý cảm động cũng đủ khiến họ rơi nước mắt.',
      },
      {
        speaker: '白博士',
        zh: '所以给心灵定期做一次“安检”很重要，学会觉察认知偏差，才能保持清醒与同理心。',
        pinyin: 'Suǒyǐ gěi xīnlíng dìngqī zuò yícì "ānjiǎn" hěn zhòngyào, xuéhuì juéchá rènzhī piānchā, cáinéng bǎochí qīngxǐng yǔ tónglǐxīn.',
        vi: 'Vì vậy định kỳ làm một cuộc "kiểm tra an ninh" cho tâm hồn rất quan trọng, học cách nhận diện thiên kiến nhận thức mới giữ được sự tỉnh táo và lòng thấu cảm.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-05-1',
        promptVi: 'Điền cặp từ phù hợp cho câu suy luận tâm lý:',
        sentenceZh: '心理咨询师 ______ 需要定期自我疏导，______ 长期承受高压的普通上班族呢？',
        options: ['尚且……何况……', '以免……何况……', '丝毫……毫无……', '非……不可……'],
        correctIndex: 0,
        explanationVi: '尚且……何况…… so sánh tăng tiến từ chuyên gia tâm lý sang người đi làm bình thường.',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-05-2',
        promptVi: 'Chọn câu dùng đúng 丝毫:',
        options: [
          '面对网络上的恶意攻击，他丝毫没有动摇自己的初衷。',
          '他对这件事丝毫兴趣。',
          '他丝毫非常高兴地接受了建议。',
          '丝毫人都不愿意感到孤独。',
        ],
        correctIndex: 0,
        explanationVi: '丝毫 + 没有/不 + động từ (丝毫没有动摇 = không hề lung lay chút nào).',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-05-3',
        promptVi: 'Điền từ thích hợp trước danh từ trừu tượng 理性:',
        sentenceZh: '在情绪失控时发表的言论往往 ______ 理性，事后很容易后悔。',
        options: ['毫无', '丝毫', '尚且', '以免'],
        correctIndex: 0,
        explanationVi: '毫无 + danh từ trừu tượng (毫无理性 = hoàn toàn thiếu lý trí).',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-05-4',
        promptVi: 'Câu "亲密朋友之间尚且会有误解，何况素不相识的陌生人呢？" nhấn mạnh điều gì?',
        options: [
          'Người lạ càng dễ hiểu lầm nhau hơn nữa.',
          'Bạn thân thì không bao giờ hiểu lầm nhau.',
          'Người lạ hiểu nhau hơn cả bạn thân.',
          'Cả bạn thân lẫn người lạ đều không nên giao tiếp.',
        ],
        correctIndex: 0,
        explanationVi: 'Bạn thân còn có lúc hiểu lầm, huống chi người xa lạ -> nhấn mạnh hiểu lầm giữa người lạ là điều rất dễ xảy ra.',
        grammarId: 'g-hsk6-04',
      },
    ],
  },
  {
    id: 'course-hsk6-06',
    level: 6,
    lessonNumber: 6,
    titleZh: '气候变化与可持续发展',
    titlePinyin: 'Qìhòu biànhuà yǔ kěchíxù fāzhǎn',
    titleVi: 'Biến đổi khí hậu và phát triển bền vững',
    summaryVi:
      'Trao đổi về tiết kiệm năng lượng, kinh tế tuần hoàn và ứng phó thời tiết cực đoan qua 以免 / 免得 và 非……不可.',
    vocabIds: [
      'hsk30-6-203', // 低温
      'hsk30-6-371', // 洪水
      'hsk30-6-433', // 节能
      'hsk30-6-905', // 循环
      'hsk30-6-014', // 保健
      'hsk30-6-187', // 诞生
      'hsk30-6-202', // 低头
      'hsk30-6-240', // 发放
      'hsk30-6-294', // 高层
      'hsk30-6-295', // 高档
    ],
    grammarIds: ['g-hsk6-03', 'g-hsk6-05'],
    dialogue: [
      {
        speaker: '罗教授',
        zh: '近年来极端天气频发，不是冬季遭遇罕见低温，就是雨季爆发特大洪水，人类必须深刻反思。',
        pinyin: 'Jìnniánlái jíduān tiānqì pínfā, búshì dōngjì zāoyù hǎnjiàn dīwēn, jiùshì yǔjì bàofā tèdà hóngshuǐ, rénlèi bìxū shēnkè fǎnsī.',
        vi: 'Những năm gần đây thời tiết cực đoan xảy ra liên tục, không gặp rét đậm hiếm thấy vào mùa đông thì lại bùng phát lũ lớn vào mùa mưa, nhân loại cần suy ngẫm sâu sắc.',
      },
      {
        speaker: '陶明',
        zh: '为了避免生态进一步恶化，向绿色节能和资源循环经济转型，我们非走这条路不可。',
        pinyin: 'Wèile bìmiǎn shēngtài jìnyíbù èhuà, xiàng lǜsè jiénéng hé zīyuán xúnhuán jīngjì zhuǎnxíng, wǒmen fēi zǒu zhè tiáo lù bùkě.',
        vi: 'Để tránh hệ sinh thái xấu đi thêm, chuyển đổi sang tiết kiệm năng lượng xanh và kinh tế tuần hoàn tài nguyên, chúng ta bắt buộc phải đi con đường này.',
      },
      {
        speaker: '罗教授',
        zh: '没错，政府正在向环保企业发放专项补贴，同时要求新建高层建筑采用节能材料，以免造成长期能耗浪费。',
        pinyin: 'Méicuò, zhèngfǔ zhèngzài xiàng huánbǎo qǐyè fāfàng zhuānxiàng bǔtiē, tóngshí yāoqiú xīnjiàn gāocéng jiànzhù cǎiyòng jiénéng cáiliào, yǐmiǎn zàochéng chángqī nénghào làngfèi.',
        vi: 'Đúng thế, chính phủ đang cấp trợ cấp chuyên biệt cho doanh nghiệp xanh, đồng thời yêu cầu nhà cao tầng xây mới dùng vật liệu tiết kiệm năng lượng, để tránh lãng phí điện năng lâu dài.',
      },
      {
        speaker: '陶明',
        zh: '很多新兴清洁能源技术就是在这股环保浪潮中诞生的，连高档酒店也开始取消一次性用品了。',
        pinyin: 'Hěnduō xīnxīng qīngjié néngyuán jìshù jiùshì zài zhè gǔ huánbǎo làngcháo zhōng dànshēng de, lián gāodàng jiǔdiàn yě kāishǐ qǔxiāo yícìxìng yòngpǐn le.',
        vi: 'Nhiều công nghệ năng lượng sạch mới nổi chính là ra đời trong làn sóng bảo vệ môi trường này, đến khách sạn cao cấp cũng bắt đầu bỏ đồ dùng một lần rồi.',
      },
      {
        speaker: '罗教授',
        zh: '是的，保护自然不是向发展低头，而是提前筑牢防线，免得子孙后代为我们今天的透支买单。',
        pinyin: 'Shì de, bǎohù zìrán búshì xiàng fāzhǎn dītóu, érshì tíqián zhùláo fángxiàn, miǎnde zǐsūn-hòudài wèi wǒmen jīntiān de tòuzhī mǎidān.',
        vi: 'Đúng vậy, bảo vệ tự nhiên không phải là cúi đầu trước phát triển, mà là dựng vững phòng tuyến từ sớm, tránh để thế hệ sau phải trả giá cho sự khai thác quá mức hôm nay.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-06-1',
        promptVi: 'Hoàn thành câu thể hiện sự cấp bách của mục tiêu giảm phát thải:',
        sentenceZh: '面对全球变暖危机，各国 ______ 采取实质性节能行动 ______。',
        options: ['非……不可', '至于……而言', '尚且……何况', '丝毫……毫无'],
        correctIndex: 0,
        explanationVi: '非 + động từ + 不可 nhấn mạnh tính tất yếu không thể trì hoãn.',
        grammarId: 'g-hsk6-05',
      },
      {
        id: 'q-hsk6-06-2',
        promptVi: 'Điền liên từ đúng để chỉ mục đích phòng tránh thiệt hại thiên tai:',
        sentenceZh: '水利部门在汛期前加固了堤坝，______ 突发洪水危及周边居民安全。',
        options: ['以免', '以至于', '毫无', '非'],
        correctIndex: 0,
        explanationVi: '以免 + kết quả xấu cần phòng ngừa (để tránh lũ bất ngờ đe dọa người dân).',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-06-3',
        promptVi: 'Câu nào sau đây DÙNG SAI cấu trúc 非……不可?',
        options: [
          '推进循环经济非要做好垃圾分类不可不行。',
          '推进循环经济非做好垃圾分类不可。',
          '这项环保工程今年非完成不可。',
          '想实现可持续发展，我们非改变高耗能模式不可。',
        ],
        correctIndex: 0,
        explanationVi: 'Trong 非……不可 đã đủ nghĩa bắt buộc, không thêm thừa 不行 ở cuối câu.',
        grammarId: 'g-hsk6-05',
      },
      {
        id: 'q-hsk6-06-4',
        promptVi: 'Vế nào phù hợp nhất đi sau 免得 trong câu "出门前请关闭空调电源，免得 ______"?',
        options: [
          '浪费电能并引发安全隐患',
          '节约了很多电费',
          '让房间更加环保舒适',
          '顺利实现绿色循环经济',
        ],
        correctIndex: 0,
        explanationVi: 'Sau 免得 / 以免 luôn là hậu quả tiêu cực hoặc tình huống không mong muốn.',
        grammarId: 'g-hsk6-03',
      },
    ],
  },
  {
    id: 'course-hsk6-07',
    level: 6,
    lessonNumber: 7,
    titleZh: '新闻舆论与媒体责任',
    titlePinyin: 'Xīnwén yúlùn yǔ méitǐ zérèn',
    titleVi: 'Dư luận báo chí và trách nhiệm truyền thông',
    summaryVi:
      'Thảo luận về báo chí đa phương tiện, điểm nóng dư luận và kiểm chứng tin đồn qua 至于 / 就……而言 và 以至于.',
    vocabIds: [
      'hsk30-6-015', // 报刊
      'hsk30-6-075', // 采纳
      'hsk30-6-146', // 传言
      'hsk30-6-668', // 热点
      'hsk30-6-233', // 多媒体
      'hsk30-6-016', // 报考
      'hsk30-6-028', // 被告
      'hsk30-6-041', // 编制
      'hsk30-6-073', // 布满
      'hsk30-6-124', // 冲击
    ],
    grammarIds: ['g-hsk6-01', 'g-hsk6-02'],
    dialogue: [
      {
        speaker: '范主编',
        zh: '就新闻传播形态而言，传统纸质报刊正受到多媒体和短视频平台的强烈冲击。',
        pinyin: 'Jiù xīnwén chuánbō xíngtài éryán, chuántǒng zhǐzhì bàokān zhèng shòudào duōméitǐ hé duǎnshìpín píngtái de qiángliè chōngjī.',
        vi: 'Xét về hình thái truyền bá tin tức, báo in truyền thống đang chịu tác động mạnh mẽ từ đa phương tiện và các nền tảng video ngắn.',
      },
      {
        speaker: '吕记者',
        zh: '而且有些平台一味追逐社会热点，对未经证实的传言直接转发，以至于舆论多次出现反转。',
        pinyin: 'Érqiě yǒuxiē píngtái yíwèi zhuīzhú shèhuì rèdiǎn, duì wèijīng zhèngshí de chuányán zhíjiē zhuǎnfā, yǐzhìyú yúlùn duōcì chūxiàn fǎnzhuǎn.',
        vi: 'Hơn nữa một số nền tảng cứ chạy theo điểm nóng xã hội, chia sẻ thẳng tin đồn chưa kiểm chứng, đến mức dư luận nhiều lần đảo chiều.',
      },
      {
        speaker: '范主编',
        zh: '最近就有一起案件，当事人在法院宣判前就被网络舆论贴上“被告”标签，生活受到极大干扰。',
        pinyin: 'Zuìjìn jiù yǒu yì qǐ ànjiàn, dāngshìrén zài fǎyuàn xuānpàn qián jiù bèi wǎngluò yúlùn tiēshàng "bèigào" biāoqiān, shēnghuó shòudào jídà gānrǎo.',
        vi: 'Gần đây có một vụ việc, đương sự trước khi tòa tuyên án đã bị dư luận mạng gắn mác "bị cáo", cuộc sống bị xáo trộn nghiêm trọng.',
      },
      {
        speaker: '吕记者',
        zh: '所以我们的深度调查栏目必须采纳多方信源，宁慢勿错。至于年轻记者的培养，高校报考新闻专业也更强调伦理教育了。',
        pinyin: 'Suǒyǐ wǒmen de shēndù diàochá lánmù bìxū cǎinà duōfāng xìnyuán, nìng màn wù cuò. Zhìyú niánqīng jìzhě de péiyǎng, gāoxiào bàokǎo xīnwén zhuānyè yě gèng qiángdiào lúnlǐ jiàoyù le.',
        vi: 'Vì thế chuyên mục điều tra chuyên sâu của chúng ta bắt buộc phải tiếp nhận nguồn tin đa chiều, thà chậm còn hơn sai. Còn về đào tạo phóng viên trẻ, việc thi vào ngành báo chí ở đại học cũng chú trọng giáo dục đạo đức nghề nghiệp hơn rồi.',
      },
      {
        speaker: '范主编',
        zh: '说得好，新闻的公信力一旦透支就极难挽回，我们每发一篇稿件都必须对事实负责。',
        pinyin: 'Shuō de hǎo, xīnwén de gōngxìnlì yídàn tòuzhī jiù jínán wǎnhuí, wǒmen měi fā yì piān gǎojiàn dōu bìxū duì shìshí fùzé.',
        vi: 'Nói hay lắm, uy tín của báo chí một khi bị bào mòn thì cực khó cứu vãn, mỗi bài viết chúng ta đăng đều phải chịu trách nhiệm với sự thật.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-07-1',
        promptVi: 'Điền cấu trúc phù hợp để nêu góc độ đánh giá:',
        sentenceZh: '______ 深度报道的公信力 ______，严谨核查远比抢发速度更重要。',
        options: ['就……而言', '以至于……而言', '以免……而言', '非……而言'],
        correctIndex: 0,
        explanationVi: '就……而言 dùng để mở đầu câu nhận định theo một tiêu chí cụ thể.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-07-2',
        promptVi: 'Hoàn thành câu diễn tả hệ quả nghiêm trọng của tin đồn:',
        sentenceZh: '不实传言在各大社交平台疯狂发酵，______ 当事企业股价单日暴跌。',
        options: ['以至于', '至于', '以免', '尚且'],
        correctIndex: 0,
        explanationVi: '以至于 nối nguyên nhân mức độ cao (tin đồn lan điên cuồng) với kết quả nghiêm trọng (cổ phiếu lao dốc).',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-07-3',
        promptVi: 'Phân biệt chính xác giữa 至于 và 以至于:',
        options: [
          '至于 dùng để chuyển sang chủ đề phụ ("còn về..."); 以至于 biểu thị kết quả do mức độ cao ("đến nỗi mà...").',
          'Hai từ hoàn toàn đồng nghĩa và thay thế được cho nhau.',
          '至于 chỉ nguyên nhân, 以至于 chỉ điều kiện.',
          '以至于 luôn đứng ở đầu đoạn văn để mở chủ đề mới.',
        ],
        correctIndex: 0,
        explanationVi: 'Đừng nhầm lẫn hai từ gần hình: 至于 = còn về; 以至于 = đến mức mà.',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-07-4',
        promptVi: 'Chọn câu sử dụng đúng 至于:',
        options: [
          '这家媒体已经发布道歉声明，至于后续赔偿方案，双方仍在协商。',
          '这篇报道写得太仓促，至于出现了多处事实错误。',
          '至于避免误导读者，编辑反复核对了数据。',
          '他至于每天读报刊，所以知识面很广。',
        ],
        correctIndex: 0,
        explanationVi: '至于 + 后续赔偿方案 chuyển mạch tự nhiên từ tuyên bố xin lỗi sang phương án bồi thường tiếp theo.',
        grammarId: 'g-hsk6-01',
      },
    ],
  },
  {
    id: 'course-hsk6-08',
    level: 6,
    lessonNumber: 8,
    titleZh: '国际合作与多边外交',
    titlePinyin: 'Guójì hézuò yǔ duōbiān wàijiāo',
    titleVi: 'Hợp tác quốc tế và ngoại giao đa phương',
    summaryVi:
      'Bàn về chuyến thăm cấp cao, liên minh khu vực và hợp tác đối ngoại qua 尚且……何况…… và 非……不可.',
    vocabIds: [
      'hsk30-6-105', // 畅通
      'hsk30-6-129', // 出访
      'hsk30-6-183', // 大使
      'hsk30-6-229', // 对外
      'hsk30-6-332', // 关联
      'hsk30-6-340', // 国产
      'hsk30-6-341', // 国歌
      'hsk30-6-524', // 联盟
      'hsk30-6-040', // 边缘
      'hsk30-6-067', // 不通
    ],
    grammarIds: ['g-hsk6-04', 'g-hsk6-05'],
    dialogue: [
      {
        speaker: '秦参赞',
        zh: '全球经济高度关联的今天，大国尚且无法独自应对气候与能源挑战，何况发展中的中小国家呢？',
        pinyin: 'Quánqiú jīngjì gāodù guānlián de jīntiān, dàguó shàngqiě wúfǎ dúzì yìngduì qìhòu yǔ néngyuán tiǎozhàn, hékuàng fāzhǎnzhōng de zhōngxiǎo guójiā ne?',
        vi: 'Trong thời đại kinh tế toàn cầu gắn kết chặt chẽ ngày nay, nước lớn còn không thể đơn độc ứng phó thách thức khí hậu và năng lượng, huống chi các nước vừa và nhỏ đang phát triển?',
      },
      {
        speaker: '黎秘书',
        zh: '是的，这也是为什么大使下周出访多国，重点推动区域贸易联盟和对外物流通道更加畅通。',
        pinyin: 'Shì de, zhè yě shì wèishénme dàshǐ xiàzhōu chūfǎng duōguó, zhòngdiǎn tuīdòng qūyù màoyì liánméng hé duìwài wùliú tōngdào gèngjiā chàngtōng.',
        vi: 'Vâng, đó cũng là lý do tuần sau đại sứ công du nhiều nước, trọng tâm thúc đẩy liên minh thương mại khu vực và các tuyến logistics đối ngoại thông suốt hơn.',
      },
      {
        speaker: '秦参赞',
        zh: '以往有些偏远边缘地区因为交通不通，优质国产农产品很难走出去，现在跨境铁路正在改变这一切。',
        pinyin: 'Yǐwǎng yǒuxiē piānyuǎn biānyuán dìqū yīnwèi jiāotōng bùtōng, yōuzhì guóchǎn nóngchǎnpǐn hěn nán zǒuchūqù, xiànzài kuàjìng tiělù zhèngzài gǎibiàn zhè yíqiè.',
        vi: 'Trước đây một số vùng biên viễn hẻo lánh do giao thông tắc nghẽn nên nông sản nội địa chất lượng cao khó xuất khẩu, giờ đường sắt xuyên biên giới đang thay đổi tất cả.',
      },
      {
        speaker: '黎秘书',
        zh: '确实令人振奋。每次在国际合作论坛奏响国歌时，我都能深切感受到多边对话的力量。',
        pinyin: 'Quèshí lìngrén zhènfèn. Měicì zài guójì hézuò lùntán zòuxiǎng guógē shí, wǒ dōu néng shēnqiè gǎnshòudào duōbiān duìhuà de lìliàng.',
        vi: 'Quả thực rất phấn chấn. Mỗi lần quốc ca vang lên tại diễn đàn hợp tác quốc tế, tôi đều cảm nhận sâu sắc sức mạnh của đối thoại đa phương.',
      },
      {
        speaker: '秦参赞',
        zh: '面对分歧，我们要保持战略定力——多边共赢这条路，无论遇到多少阻力都非坚持下去不可。',
        pinyin: 'Miànduì fēnqí, wǒmen yào bǎochí zhànlüè dìnglì — duōbiān gòngyíng zhè tiáo lù, wúlùn yùdào duōshao zǔlì dōu fēi jiānchí xiàqù bùkě.',
        vi: 'Trước bất đồng, chúng ta cần giữ vững bản lĩnh chiến lược — con đường đa phương cùng thắng này, dù gặp bao nhiêu lực cản cũng nhất định phải kiên trì đi tiếp.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-08-1',
        promptVi: 'Điền cặp từ đúng để hoàn thiện lập luận ngoại giao:',
        sentenceZh: '邻国之间 ______ 需要通过平等对话化解分歧，______ 文化差异更大的远邦呢？',
        options: ['尚且……何况……', '非……不可……', '以至于……何况……', '就……而言……'],
        correctIndex: 0,
        explanationVi: '尚且……何况……(呢) đẩy lập luận tăng tiến mạnh mẽ từ nước láng giềng sang quốc gia xa xôi.',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-08-2',
        promptVi: 'Hoàn thành câu nhấn mạnh tính bắt buộc của hợp tác:',
        sentenceZh: '想让跨境供应链保持长期畅通，各国 ______ 加强政策协调 ______。',
        options: ['非……不可', '以免……不可', '尚且……不可', '丝毫……不可'],
        correctIndex: 0,
        explanationVi: '非 + 加强政策协调 + 不可 (nhất thiết phải tăng cường điều phối chính sách).',
        grammarId: 'g-hsk6-05',
      },
      {
        id: 'q-hsk6-08-3',
        promptVi: 'Câu nào sau đây diễn đạt đúng cấu trúc 尚且……何况……?',
        options: [
          '经验丰富的外交官尚且审慎措辞，何况初次参加谈判的代表呢？',
          '初次参加谈判的代表尚且审慎措辞，何况经验丰富的外交官呢？',
          '外交官尚且出访欧洲，何况也出访了亚洲。',
          '尚且我们建立了联盟，何况贸易更加畅通了。',
        ],
        correctIndex: 0,
        explanationVi: 'Đối tượng có năng lực cao hơn (nhà ngoại giao kỳ cựu) đặt ở vế 尚且; đối tượng cần cẩn trọng hơn nữa (đại biểu mới) đặt ở vế 何况.',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-08-4',
        promptVi: 'Nghĩa của câu "这份多边协议意义重大，我们非全力推动落实不可" là:',
        options: [
          'Hiệp định đa phương này có ý nghĩa to lớn, chúng ta nhất định phải dốc toàn lực thúc đẩy thực thi.',
          'Hiệp định đa phương này không thể nào thực thi được.',
          'Chúng ta không cần thúc đẩy hiệp định này.',
          'Nếu không có hiệp định này thì cũng chẳng sao.',
        ],
        correctIndex: 0,
        explanationVi: '非……不可 dùng phủ định kép để nhấn mạnh quyết tâm tuyệt đối.',
        grammarId: 'g-hsk6-05',
      },
    ],
  },
  {
    id: 'course-hsk6-09',
    level: 6,
    lessonNumber: 9,
    titleZh: '法治精神与知识产权',
    titlePinyin: 'Fǎzhì jīngshén yǔ zhīshi chǎnquán',
    titleVi: 'Tinh thần pháp quyền và quyền sở hữu trí tuệ',
    summaryVi:
      'Trao đổi về hợp đồng, quy chuẩn pháp lý và bảo hộ sáng chế qua 以免 / 免得 và 丝毫 / 毫无.',
    vocabIds: [
      'hsk30-6-099', // 常规
      'hsk30-6-362', // 合约
      'hsk30-6-009', // 办公
      'hsk30-6-010', // 办事处
      'hsk30-6-012', // 半决赛
      'hsk30-6-056', // 补考
      'hsk30-6-057', // 补课
      'hsk30-6-058', // 补习
      'hsk30-6-059', // 补助
      'hsk30-6-100', // 常年
    ],
    grammarIds: ['g-hsk6-03', 'g-hsk6-06'],
    dialogue: [
      {
        speaker: '曹法务',
        zh: '我们在海外办事处签署技术授权合约前，必须逐条审查知识产权条款，以免日后陷入漫长的侵权纠纷。',
        pinyin: 'Wǒmen zài hǎiwài bànshìchù qiānshǔ jìshù shòuquán héyuē qián, bìxū zhútiáo shěnchá zhīshi chǎnquán tiáokuǎn, yǐmiǎn rìhòu xiànrù màncháng de qīnquán jiūfēn.',
        vi: 'Trước khi ký hợp đồng chuyển giao công nghệ tại văn phòng đại diện nước ngoài, chúng ta phải rà soát từng điều khoản sở hữu trí tuệ, để tránh sau này vướng vào tranh chấp xâm phạm kéo dài.',
      },
      {
        speaker: '邓总监',
        zh: '完全同意。这可不是常规办公流程，对待核心专利保护，我们绝不能有丝毫松懈。',
        pinyin: 'Wánquán tóngyì. Zhè kě búshì chángguī bàngōng liúchéng, duìdài héxīn zhuānlì bǎohù, wǒmen jué bùnéng yǒu sīháo sōngxiè.',
        vi: 'Hoàn toàn đồng ý. Đây đâu phải quy trình văn phòng thông thường, đối với việc bảo hộ bằng sáng chế cốt lõi, chúng ta tuyệt đối không được lơi lỏng mảy may.',
      },
      {
        speaker: '曹法务',
        zh: '有些企业常年忽视商标注册，等到产品走红才发现品牌被抢注，那时往往毫无还手之力。',
        pinyin: 'Yǒuxiē qǐyè chángnián hūshì shāngbiāo zhùcè, děngdào chǎnpǐn zǒuhóng cái fāxiàn pǐnpái bèi qiǎngzhù, nàshí wǎngwǎng háowú huánshǒu zhī lì.',
        vi: 'Một số doanh nghiệp nhiều năm bỏ qua đăng ký nhãn hiệu, đến khi sản phẩm nổi tiếng mới phát hiện thương hiệu bị đăng ký trước, lúc đó thường hoàn toàn không có sức phản kháng.',
      },
      {
        speaker: '邓总监',
        zh: '公司准备给法务和研发团队增设合规培训补助，帮大家补课，免得因为不懂法规而踩红线。',
        pinyin: 'Gōngsī zhǔnbèi gěi fǎwù hé yánfā tuánduì zēngshè héguī péixùn bǔzhù, bāng dàjiā bǔkè, miǎnde yīnwèi bùdǒng fǎguī ér cǎi hóngxiàn.',
        vi: 'Công ty dự định bổ sung trợ cấp đào tạo tuân thủ cho đội pháp chế và R&D, giúp mọi người học bổ túc, tránh vì không hiểu luật mà giẫm vào lằn ranh đỏ.',
      },
      {
        speaker: '曹法务',
        zh: '这个举措非常及时！法治精神一旦融入企业文化，创新成果才能得到最坚实的保障。',
        pinyin: 'Zhège jǔcuò fēicháng jíshí! Fǎzhì jīngshén yídàn róngrù qǐyè wénhuà, chuàngxīn chéngguǒ cáinéng dédào zuì jiānshí de bǎozhàng.',
        vi: 'Biện pháp này rất kịp thời! Tinh thần thượng tôn pháp luật một khi thấm vào văn hóa doanh nghiệp thì thành quả sáng tạo mới được bảo vệ vững chắc nhất.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-09-1',
        promptVi: 'Điền từ thích hợp để diễn đạt sự thận trọng tuyệt đối:',
        sentenceZh: '审查商业合约时必须严谨细致，绝不能存在 ______ 马虎。',
        options: ['丝毫', '毫无', '以免', '以至于'],
        correctIndex: 0,
        explanationVi: '绝不能存在 + 丝毫 + 马虎 (tuyệt đối không được có mảy may sơ suất) vì đã có động từ phủ định 不能存在 ở trước.',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-09-2',
        promptVi: 'Hoàn thành câu bằng từ phòng ngừa phù hợp:',
        sentenceZh: '设计师在公开发布作品前先完成了版权登记，______ 被他人恶意抄袭。',
        options: ['以免', '以至于', '至于', '尚且'],
        correctIndex: 0,
        explanationVi: '以免 + 被他人恶意抄袭 (để tránh bị người khác cố ý sao chép).',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-09-3',
        promptVi: 'Chọn câu sử dụng đúng 毫无:',
        options: [
          '在确凿的法律证据面前，侵权方的狡辩显得毫无说服力。',
          '在确凿的法律证据面前，侵权方毫无不承认错误。',
          '他对知识产权法毫无没有概念。',
          '他毫无认真阅读了这份合约。',
        ],
        correctIndex: 0,
        explanationVi: '毫无 + 说服力 (hoàn toàn không có sức thuyết phục) đúng cấu trúc 毫无 + danh từ trừu tượng.',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-09-4',
        promptVi: 'Câu "把合作细节白纸黑字写进合约，免得日后各执一词" có nghĩa là:',
        options: [
          'Viết rõ ràng chi tiết hợp tác vào hợp đồng, tránh để sau này mỗi bên nói một kiểu.',
          'Vì viết vào hợp đồng nên sau này mỗi bên nói một kiểu.',
          'Thà không ký hợp đồng còn hơn tranh cãi sau này.',
          'Chỉ khi tranh cãi mới cần viết hợp đồng.',
        ],
        correctIndex: 0,
        explanationVi: 'Hành động phòng ngừa (viết giấy trắng mực đen)，免得 + hậu quả xấu (mỗi bên nói một phách).',
        grammarId: 'g-hsk6-03',
      },
    ],
  },
  {
    id: 'course-hsk6-10',
    level: 6,
    lessonNumber: 10,
    titleZh: '高等教育与科研探索',
    titlePinyin: 'Gāoděng jiàoyù yǔ kēyán tànsuǒ',
    titleVi: 'Giáo dục đại học và nghiên cứu khoa học',
    summaryVi:
      'Thảo luận về bồi dưỡng tố chất, khảo sát thực địa và tinh thần học thuật qua 至于 / 就……而言 và 非……不可.',
    vocabIds: [
      'hsk30-6-036', // 笔试
      'hsk30-6-182', // 大师
      'hsk30-6-212', // 调研
      'hsk30-6-756', // 素质
      'hsk30-6-428', // 教育部
      'hsk30-6-139', // 厨师
      'hsk30-6-152', // 创办
      'hsk30-6-171', // 打发
      'hsk30-6-176', // 大道
      'hsk30-6-177', // 大街
    ],
    grammarIds: ['g-hsk6-01', 'g-hsk6-05'],
    dialogue: [
      {
        speaker: '胡院长',
        zh: '就当代高等教育改革而言，仅仅依靠笔试成绩选拔学生已经难以全面衡量综合素质了。',
        pinyin: 'Jiù dāngdài gāoděng jiàoyù gǎigé éryán, jǐnjǐn yīkào bǐshì chéngjì xuǎnbá xuésheng yǐjīng nányǐ quánmiàn héngliáng zōnghé sùzhì le.',
        vi: 'Xét về cải cách giáo dục đại học đương đại, chỉ dựa vào điểm thi viết để tuyển chọn sinh viên đã khó đo lường toàn diện tố chất tổng hợp.',
      },
      {
        speaker: '季博士',
        zh: '没错，教育部近年倡导产学研结合，鼓励高校创办交叉学科实验室，带着学生深入基层做实地调研。',
        pinyin: 'Méicuò, Jiàoyùbù jìnnián chàngdǎo chǎn-xué-yán jiéhé, gǔlì gāoxiào chuàngbàn jiāochā xuékē shíyànshì, dàizhe xuésheng shēnrù jīcéng zuò shídì diàoyán.',
        vi: 'Đúng thế, Bộ Giáo dục những năm gần đây chủ trương gắn kết doanh nghiệp - nhà trường - nghiên cứu, khuyến khích đại học lập phòng thí nghiệm liên ngành và đưa sinh viên đi khảo sát thực địa.',
      },
      {
        speaker: '胡院长',
        zh: '真正的学术大师从来不是关在书房里空谈理论的，而是能把论文写在社会发展的大道上。',
        pinyin: 'Zhēnzhèng de xuéshù dàshī cónglái búshì guān zài shūfáng lǐ kōngtán lǐlùn de, érshì néng bǎ lùnwén xiě zài shèhuì fāzhǎn de dàdào shàng.',
        vi: 'Bậc thầy học thuật thực thụ xưa nay không phải người đóng cửa phòng sách nói suông lý thuyết, mà là người biết viết luận văn trên con đường lớn của sự phát triển xã hội.',
      },
      {
        speaker: '季博士',
        zh: '至于科研评价机制，我觉得绝不能只看发表数量，更要看研究有没有解决真问题。',
        pinyin: 'Zhìyú kēyán píngjià jīzhì, wǒ juéde jué bùnéng zhǐ kàn fābiǎo shùliàng, gèng yào kàn yánjiū yǒuméiyǒu jiějué zhēn wèntí.',
        vi: 'Còn về cơ chế đánh giá nghiên cứu khoa học, tôi nghĩ tuyệt đối không thể chỉ nhìn số lượng công bố, mà phải xem nghiên cứu có giải quyết được vấn đề thực sự không.',
      },
      {
        speaker: '胡院长',
        zh: '说得好！要培养出有独立思考能力的拔尖人才，这种重质轻量的学术风气非树立起来不可。',
        pinyin: 'Shuō de hǎo! Yào péiyǎng chū yǒu dúlì sīkǎo nénglì de bájiān réncái, zhè zhǒng zhòngzhì-qīngliàng de xuéshù fēngqì fēi shùlì qǐlái bùkě.',
        vi: 'Nói rất hay! Muốn đào tạo ra nhân tài xuất sắc có tư duy độc lập, phong khí học thuật trọng chất hơn lượng này nhất định phải xây dựng cho bằng được.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-10-1',
        promptVi: 'Điền cấu trúc thích hợp vào chỗ trống:',
        sentenceZh: '______ 青年学者的长远成长 ______，扎实的调研功夫比急于发表论文更可贵。',
        options: ['就……而言', '非……不可', '尚且……何况', '以免……而言'],
        correctIndex: 0,
        explanationVi: '就 + đối tượng + 而言 mở đầu nhận định theo góc độ chuyên môn.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-10-2',
        promptVi: 'Hoàn thành câu thể hiện quyết tâm hoàn thành đề tài nghiên cứu:',
        sentenceZh: '为了解开这个基础科学难题，课题组 ______ 查明背后的规律 ______。',
        options: ['非……不可', '至于……不可', '以免……不可', '以至于……不可'],
        correctIndex: 0,
        explanationVi: '非 + 查明背后的规律 + 不可 (nhất quyết phải tìm ra quy luật đằng sau).',
        grammarId: 'g-hsk6-05',
      },
      {
        id: 'q-hsk6-10-3',
        promptVi: 'Trong văn viết trang trọng, cụm từ nào có thể thay thế cho 就……而言 với nghĩa tương đương?',
        options: ['就……来说', '以至于……来说', '尚且……来说', '毫无……来说'],
        correctIndex: 0,
        explanationVi: '就……而言 (văn viết) và 就……来说 (trung tính hơn) có cấu trúc và nghĩa tương đương.',
        grammarId: 'g-hsk6-01',
      },
      {
        id: 'q-hsk6-10-4',
        promptVi: 'Câu nào dùng đúng 至于 để chuyển ý trong thảo luận học thuật?',
        options: [
          '本学期课程安排已经公布，至于选修课的考核方式，请以各院系通知为准。',
          '他学习非常刻苦，至于获得了全额奖学金。',
          '至于通过笔试，他每天熬夜背书。',
          '至于大师的讲座，我们非去不可。',
        ],
        correctIndex: 0,
        explanationVi: '至于 đặt ở vế sau để chuyển sang đề cập một hạng mục phụ (cách thức đánh giá môn tự chọn).',
        grammarId: 'g-hsk6-01',
      },
    ],
  },
  {
    id: 'course-hsk6-11',
    level: 6,
    lessonNumber: 11,
    titleZh: '自主创新与研发突破',
    titlePinyin: 'Zìzhǔ chuàngxīn yǔ yánfā tūpò',
    titleVi: 'Đổi mới tự chủ và đột phá nghiên cứu phát triển',
    summaryVi:
      'Khám phá hành trình R&D, thiết kế sáng tạo và nâng cấp công nghệ với 以至于 và 尚且……何况…….',
    vocabIds: [
      'hsk30-6-153', // 创建
      'hsk30-6-154', // 创意
      'hsk30-6-633', // 潜力
      'hsk30-6-710', // 升级
      'hsk30-6-767', // 探索
      'hsk30-6-911', // 研发
      'hsk30-6-705', // 设计师
      'hsk30-6-043', // 变更
      'hsk30-6-044', // 变换
      'hsk30-6-045', // 变形
    ],
    grammarIds: ['g-hsk6-02', 'g-hsk6-04'],
    dialogue: [
      {
        speaker: '彭总工',
        zh: '自主研发从来不是一帆风顺的，全球顶尖实验室尚且经历过无数次失败，何况我们刚刚创建的创新中心呢？',
        pinyin: 'Zìzhǔ yánfā cónglái búshì yìfān-fēngshùn de, quánqiú dǐngjiān shíyànshì shàngqiě jīnglìguò wúshùcì shībài, hékuàng wǒmen gānggāng chuàngjiàn de chuàngxīn zhōngxīn ne?',
        vi: 'Tự chủ nghiên cứu phát triển xưa nay đâu có thuận buồm xuôi gió, phòng thí nghiệm hàng đầu thế giới còn trải qua vô số thất bại, huống chi trung tâm đổi mới chúng ta vừa mới thành lập?',
      },
      {
        speaker: '袁设计师',
        zh: '是啊，为了解决新材料在高温下容易变形的难题，团队连续三个月通宵探索，以至于好几位同事都瘦了一圈。',
        pinyin: 'Shì a, wèile jiějué xīncáiliào zài gāowēn xià róngyì biànxíng de nántí, tuánduì liánxù sān ge yuè tōngxiāo tànsuǒ, yǐzhìyú hǎo jǐ wèi tóngshì dōu shòule yìquān.',
        vi: 'Đúng vậy, để giải bài toán vật liệu mới dễ biến dạng ở nhiệt độ cao, cả nhóm thức trắng mày mò suốt ba tháng liền, đến nỗi mấy đồng nghiệp đều gầy rộc đi.',
      },
      {
        speaker: '彭总工',
        zh: '但正是这种反复变更思路、大胆融合创意的精神，才让我们的产品顺利完成了代际升级。',
        pinyin: 'Dàn zhèngshì zhè zhǒng fǎnfù biàngēng sīlù, dàdǎn rónghé chuàngyì de jīngshén, cái ràng wǒmen de chǎnpǐn shùnlì wánchéngle dàijì shēngjí.',
        vi: 'Nhưng chính tinh thần liên tục đổi mới tư duy và mạnh dạn kết hợp sáng tạo ấy đã giúp sản phẩm của chúng ta hoàn thành nâng cấp thế hệ suôn sẻ.',
      },
      {
        speaker: '袁设计师',
        zh: '看到客户试用后的惊喜反馈，我真觉得这个领域的发展潜力无可限量。',
        pinyin: 'Kàndào kèhù shìyòng hòu de jīngxǐ fǎnkuì, wǒ zhēn juéde zhège lǐngyù de fāzhǎn qiánlì wúkě-xiànliàng.',
        vi: 'Thấy phản hồi đầy bất ngờ của khách hàng sau khi dùng thử, tôi thật sự thấy tiềm năng phát triển của lĩnh vực này là vô hạn.',
      },
      {
        speaker: '彭总工',
        zh: '接下来我们还要持续投入研发经费，让中国原创设计在国际舞台上绽放更大光彩。',
        pinyin: 'Jiēxiàlái wǒmen hái yào chíxù tóurù yánfā jīngfèi, ràng Zhōngguó yuánchuàng shèjì zài guójì wǔtái shàng zhànfàng gèng dà guāngcǎi.',
        vi: 'Tiếp theo chúng ta vẫn phải tiếp tục đầu tư kinh phí R&D để thiết kế nguyên bản tỏa sáng mạnh mẽ hơn nữa trên sân khấu quốc tế.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-11-1',
        promptVi: 'Điền liên từ đúng để diễn tả cường độ làm việc dẫn đến kết quả bất ngờ:',
        sentenceZh: '他对这项创意设计过于痴迷，______ 连周末约好的家庭聚餐都忘得一干二净。',
        options: ['以至于', '以免', '至于', '尚且'],
        correctIndex: 0,
        explanationVi: '以至于 diễn tả mức độ quá say mê dẫn đến hệ quả quên bẵng buổi ăn gia đình.',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-11-2',
        promptVi: 'Hoàn thành câu lập luận về quá trình đổi mới:',
        sentenceZh: '大企业 ______ 需要不断探索新赛道，______ 抗风险能力较弱的初创公司呢？',
        options: ['尚且……何况……', '非……不可……', '以至于……甚至……', '丝毫……毫无……'],
        correctIndex: 0,
        explanationVi: '尚且……何况…… so sánh tăng tiến giữa doanh nghiệp lớn và công ty khởi nghiệp.',
        grammarId: 'g-hsk6-04',
      },
      {
        id: 'q-hsk6-11-3',
        promptVi: 'Câu nào sử dụng đúng 以至于?',
        options: [
          '核心零件研发进展缓慢，以至于整条生产线的升级计划被迫推迟。',
          '我们加大了研发投入，以至于为了尽快突破技术瓶颈。',
          '以至于设计方案多次变更，设计师感到很疲惫。',
          '这家公司潜力很大，以至于大家不相信它。',
        ],
        correctIndex: 0,
        explanationVi: '以至于 đặt ở đầu vế kết quả, nối trực tiếp nguyên nhân mức độ cao với hệ quả thực tế.',
        grammarId: 'g-hsk6-02',
      },
      {
        id: 'q-hsk6-11-4',
        promptVi: 'Ý nghĩa của câu "模仿别人的创意尚且不易，何况从零开始原创研发呢？" là:',
        options: [
          'Bắt chước sáng tạo của người khác còn chẳng dễ, huống hồ tự nghiên cứu phát triển từ con số 0.',
          'Tự nghiên cứu từ con số 0 dễ hơn nhiều so với bắt chước.',
          'Nên bắt chước người khác thay vì tự nghiên cứu.',
          'Cả bắt chước lẫn tự nghiên cứu đều rất đơn giản.',
        ],
        correctIndex: 0,
        explanationVi: 'Câu dùng 尚且……何况…… để nhấn mạnh độ khó gấp bội của việc tự nghiên cứu nguyên bản.',
        grammarId: 'g-hsk6-04',
      },
    ],
  },
  {
    id: 'course-hsk6-12',
    level: 6,
    lessonNumber: 12,
    titleZh: '中西哲学与思辨精神',
    titlePinyin: 'Zhōng-Xī zhéxué yǔ sībiàn jīngshén',
    titleVi: 'Triết học Đông - Tây và tinh thần tư biện',
    summaryVi:
      'Đối thoại về triết học, trí tuệ Đạo gia và tư duy phản biện thông qua 以免 / 免得 và 丝毫 / 毫无.',
    vocabIds: [
      'hsk30-6-1037', // 哲学
      'hsk30-6-1066', // 智慧
      'hsk30-6-038', // 必修
      'hsk30-6-081', // 残疾人
      'hsk30-6-102', // 场地
      'hsk30-6-103', // 场馆
      'hsk30-6-104', // 场景
      'hsk30-6-127', // 出场
      'hsk30-6-197', // 道教
      'hsk30-6-198', // 道歉
    ],
    grammarIds: ['g-hsk6-03', 'g-hsk6-06'],
    dialogue: [
      {
        speaker: '贺教授',
        zh: '很多学生觉得哲学抽象枯燥、毫无实用价值，其实它是培养独立思辨能力的必修课。',
        pinyin: 'Hěnduō xuésheng juéde zhéxué chōuxiàng kūzào, háowú shíyòng jiàzhí, qíshí tā shì péiyǎng dúlì sībiàn nénglì de bìxiūkè.',
        vi: 'Nhiều sinh viên thấy triết học trừu tượng khô khan, chẳng có giá trị thực dụng nào, thực ra nó là môn bắt buộc để rèn năng lực tư duy phản biện độc lập.',
      },
      {
        speaker: '舒晴',
        zh: '我最近在比较西方逻辑哲学和中国道教智慧，发现两者虽然视角不同，却丝毫不矛盾。',
        pinyin: 'Wǒ zuìjìn zài bǐjiào Xīfāng luójí zhéxué hé Zhōngguó Dàojiào zhìhuì, fāxiàn liǎngzhě suīrán shìjiǎo bùtóng, què sīháo bù máodùn.',
        vi: 'Gần đây em so sánh triết học logic phương Tây và trí tuệ Đạo gia Trung Hoa, phát hiện hai bên tuy góc nhìn khác nhau nhưng không hề mâu thuẫn chút nào.',
      },
      {
        speaker: '贺教授',
        zh: '说得好！阅读哲学经典时要结合历史场景去理解，以免断章取义、曲解思想家的本意。',
        pinyin: 'Shuō de hǎo! Yuèdú zhéxué jīngdiǎn shí yào jiéhé lìshǐ chǎngjǐng qù lǐjiě, yǐmiǎn duànzhāng-qǔyì, qūjiě sīxiǎngjiā de běnyì.',
        vi: 'Nói hay lắm! Khi đọc kinh điển triết học cần gắn với bối cảnh lịch sử để thấu hiểu, để tránh cắt câu lấy chữ, xuyên tạc ý gốc của nhà tư tưởng.',
      },
      {
        speaker: '舒晴',
        zh: '而且思辨精神也提醒我们关注弱势群体，比如公共场馆为残疾人设置无障碍通道，这正是人文关怀的体现。',
        pinyin: 'Érqiě sībiàn jīngshén yě tíxǐng wǒmen guānzhù ruòshì qúntǐ, bǐrú gōnggòng chǎngguǎn wèi cánjírén shèzhì wúzhàng’ài tōngdào, zhè zhèngshì rénwén guānhuái de tǐxiàn.',
        vi: 'Hơn nữa tinh thần tư biện cũng nhắc chúng ta quan tâm đến nhóm yếu thế, ví dụ công trình công cộng bố trí lối đi không rào cản cho người khuyết tật, đó chính là biểu hiện của tinh thần nhân văn.',
      },
      {
        speaker: '贺教授',
        zh: '没错，真正的智慧懂得自省，犯错时敢于坦然道歉，免得傲慢蒙蔽了理性双眼。',
        pinyin: 'Méicuò, zhēnzhèng de zhìhuì dǒngde zìxǐng, fàncuò shí gǎnyú tǎnrán dàoqiàn, miǎnde àomàn méngbìle lǐxìng shuāngyǎn.',
        vi: 'Chính xác, trí tuệ đích thực biết tự soi xét, khi sai dám thẳng thắn xin lỗi, tránh để sự ngạo mạn che mờ đôi mắt lý trí.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk6-12-1',
        promptVi: 'Điền từ phủ định tuyệt đối phù hợp trước danh từ 偏见:',
        sentenceZh: '开展跨文化哲学对话时，我们应当保持开放心态，不带 ______ 偏见。',
        options: ['丝毫', '毫无', '以免', '非'],
        correctIndex: 0,
        explanationVi: 'Vì trước đó đã có động từ phủ định 不带 nên dùng 丝毫 (不带丝毫偏见 = không mang mảy may định kiến).',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-12-2',
        promptVi: 'Hoàn thành câu khuyên rèn luyện tư duy phản biện:',
        sentenceZh: '讨论复杂问题时要先界定概念，______ 双方在鸡同鸭讲中浪费时间。',
        options: ['以免', '以至于', '至于', '尚且'],
        correctIndex: 0,
        explanationVi: '以免 + hậu quả không mong muốn (để tránh hai bên ông nói gà bà nói vịt làm mất thời gian).',
        grammarId: 'g-hsk6-03',
      },
      {
        id: 'q-hsk6-12-3',
        promptVi: 'Chọn câu dùng đúng 毫无:',
        options: [
          '没有独立思考的盲从，在哲学家眼中是毫无意义的。',
          '他对东西方智慧毫无不感兴趣。',
          '这篇文章毫无很深刻地剖析了人性。',
          '他毫无没有读过这本哲学著作。',
        ],
        correctIndex: 0,
        explanationVi: '毫无意义 (hoàn toàn vô nghĩa) đúng cấu trúc 毫无 + danh từ trừu tượng.',
        grammarId: 'g-hsk6-06',
      },
      {
        id: 'q-hsk6-12-4',
        promptVi: 'Trong câu "多听取不同流派的见解，免得陷入思维定式", cụm 免得…… có vai trò gì?',
        options: [
          'Chỉ kết quả tiêu cực mà hành động ở vế trước muốn phòng tránh',
          'Chỉ nguyên nhân khiến người ta rơi vào lối mòn tư duy',
          'Chỉ điều kiện duy nhất để thành công',
          'So sánh hai trường phái triết học',
        ],
        correctIndex: 0,
        explanationVi: '免得 đứng trước hậu quả tiêu cực (rơi vào lối mòn tư duy) để giải thích mục đích phòng ngừa.',
        grammarId: 'g-hsk6-03',
      },
    ],
  },
];
