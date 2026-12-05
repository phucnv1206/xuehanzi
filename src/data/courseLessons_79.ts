import type { CourseLesson } from '../types';

export const COURSE_LESSONS_79: CourseLesson[] = [
  // =========================================================================
  // HSK 7 — 10 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 7)
  // =========================================================================
  {
    id: 'course-hsk7-01',
    level: 7,
    lessonNumber: 1,
    titleZh: '学术论证与研究方法',
    titlePinyin: 'Xuéshù lùnzhèng yǔ yánjiū fāngfǎ',
    titleVi: 'Lập luận học thuật và phương pháp nghiên cứu',
    summaryVi:
      'Rèn kỹ năng lập luận học thuật chặt chẽ, quy nạp số liệu và đánh giá bằng chứng qua 固然……但/然而 và 鉴于 / 基于.',
    vocabIds: [
      'hsk30-7-1488', // 归纳
      'hsk30-7-012', // 爱理不理
      'hsk30-7-016', // 安定
      'hsk30-7-024', // 按理说
      'hsk30-7-052', // 百分比
      'hsk30-7-058', // 摆设
      'hsk30-7-067', // 斑点
      'hsk30-7-078', // 半真半假
      'hsk30-7-126', // 悲观
      'hsk30-7-141', // 本分
    ],
    grammarIds: ['g-hsk7-01', 'g-hsk7-02'],
    dialogue: [
      {
        speaker: '严教授',
        zh: '你这篇论文的样本量固然可观，然而核心结论的归纳过程略显仓促，缺乏对照组检验。',
        pinyin: 'Nǐ zhè piān lùnwén de yàngběnliàng gùrán kěguān, rán’ér héxīn jiélùn de guīnà guòchéng lüèxiǎn cāngcù, quēfá duìzhàozǔ jiǎnyàn.',
        vi: 'Cỡ mẫu luận văn này của em tuy đáng kể, nhưng quá trình quy nạp kết luận cốt lõi hơi vội vàng, thiếu kiểm chứng nhóm đối chứng.',
      },
      {
        speaker: '钟诚',
        zh: '谢谢老师指正。按理说，基于问卷百分比得出的趋势应该结合访谈数据做交叉验证。',
        pinyin: 'Xièxie lǎoshī zhǐzhèng. Ànlǐshuō, jīyú wènjuàn bǎifēnbǐ déchū de qūshì yīnggāi jiéhé fǎngtán shùjù zuò jiāochā yànzhèng.',
        vi: 'Cảm ơn thầy đã góp ý. Theo lý thì xu hướng rút ra dựa trên tỷ lệ phần trăm bảng hỏi cần kết hợp dữ liệu phỏng vấn để kiểm chứng chéo.',
      },
      {
        speaker: '严教授',
        zh: '没错。鉴于部分网络二手材料半真半假，引用文献时必须溯源核实，绝不能让参考文献沦为摆设。',
        pinyin: 'Méicuò. Jiànyú bùfen wǎngluò èrshǒu cáiliào bànzhēn-bànjiǎ, yǐnyòng wénxiàn shí bìxū sùyuán héshí, jué bùnéng ràng cānkǎo wénxiàn lúnwéi bǎishè.',
        vi: 'Đúng vậy. Xét thấy một số tài liệu thứ cấp trên mạng nửa thật nửa giả, khi trích dẫn học liệu phải truy nguồn kiểm chứng, tuyệt đối không để danh mục tham khảo trở thành đồ trang trí.',
      },
      {
        speaker: '钟诚',
        zh: '我明白，严谨治学是研究者的本分。我对修改后的框架并不悲观，这周就能补全实证分析。',
        pinyin: 'Wǒ míngbai, yánjǐn zhìxué shì yánjiūzhě de běnfèn. Wǒ duì xiūgǎi hòu de kuàngjià bìng bù bēiguān, zhè zhōu jiù néng bǔquán shízhèng fēnxī.',
        vi: 'Em hiểu rồi, nghiên cứu nghiêm cẩn là bổn phận của học giả. Em không hề bi quan về khung bài sau khi chỉnh sửa, tuần này sẽ bổ sung đủ phân tích thực chứng.',
      },
      {
        speaker: '严教授',
        zh: '很好，心态安定下来慢慢打磨，好文章都是改出来的。',
        pinyin: 'Hěn hǎo, xīntài āndìng xiàlái mànmàn dǎmó, hǎo wénzhāng dōu shì gǎi chūlái de.',
        vi: 'Rất tốt, bình tâm lại rồi mài giũa từ từ, bài viết hay đều ra đời từ quá trình chỉnh sửa.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-01-1',
        promptVi: 'Điền cặp từ đúng để tạo câu biện luận thừa nhận mặt phải rồi chuyển ý phản biện:',
        sentenceZh: '理论假设 ______ 富有启发性，______ 若缺乏实证数据支撑，仍难以令人信服。',
        options: ['固然……然而……', '鉴于……基于……', '未必……未免……', '以便……以……为……'],
        correctIndex: 0,
        explanationVi: '固然……但/然而…… thừa nhận một sự thật ở vế trước rồi nhấn mạnh giới hạn/ý chính ở vế sau.',
        grammarId: 'g-hsk7-01',
      },
      {
        id: 'q-hsk7-01-2',
        promptVi: 'Phân biệt cách dùng chính xác giữa 鉴于 và 基于:',
        options: [
          '鉴于 nêu thực trạng/lý do khách quan dẫn đến quyết định ("xét thấy..."); 基于 nêu nền tảng, dữ liệu hoặc nguyên tắc ("dựa trên...").',
          '鉴于 chỉ dùng cuối câu, 基于 chỉ dùng làm động từ chính.',
          'Hai từ hoàn toàn giống nhau và luôn thay thế nhau được.',
          '基于 chỉ dùng trong câu phủ định.',
        ],
        correctIndex: 0,
        explanationVi: '鉴于 + thực trạng khách quan -> biện pháp; 基于 + nền tảng/dữ liệu -> kết luận/hành động.',
        grammarId: 'g-hsk7-02',
      },
      {
        id: 'q-hsk7-01-3',
        promptVi: 'Chọn từ đúng điền vào chỗ trống:',
        sentenceZh: '______ 原始实验数据存在较大误差，评审委员会决定要求作者重新抽样检测。',
        options: ['鉴于', '固然', '未免', '以便'],
        correctIndex: 0,
        explanationVi: '鉴于 + thực trạng (dữ liệu gốc có sai số lớn) làm căn cứ cho quyết định ở vế sau.',
        grammarId: 'g-hsk7-02',
      },
      {
        id: 'q-hsk7-01-4',
        promptVi: 'Hoàn thành câu: "这项结论完全 ______ 过去十年的长期追踪观察，具有很高的学术价值。"',
        options: ['基于', '鉴于', '固然', '未必'],
        correctIndex: 0,
        explanationVi: '基于 + nền tảng dữ liệu (quan sát theo dõi 10 năm qua).',
        grammarId: 'g-hsk7-02',
      },
    ],
  },
  {
    id: 'course-hsk7-02',
    level: 7,
    lessonNumber: 2,
    titleZh: '成语典故与语言魅力',
    titlePinyin: 'Chéngyǔ diǎngù yǔ yǔyán mèilì',
    titleVi: 'Thành ngữ điển cố và sức hấp dẫn ngôn từ',
    summaryVi:
      'Khám phá thành ngữ bốn chữ giàu hình ảnh và chiều sâu văn hóa qua 与其说……倒不如说…… và 归根结底 / 之所以……是因为…….',
    vocabIds: [
      'hsk30-7-001', // 阿拉伯语
      'hsk30-7-007', // 挨家挨户
      'hsk30-7-011', // 爱不释手
      'hsk30-7-054', // 百科全书
      'hsk30-7-076', // 半途而废
      'hsk30-7-077', // 半信半疑
      'hsk30-7-118', // 暴风骤雨
      'hsk30-7-127', // 悲欢离合
      'hsk30-7-158', // 比比皆是
      'hsk30-7-164', // 必不可少
    ],
    grammarIds: ['g-hsk7-04', 'g-hsk7-05'],
    dialogue: [
      {
        speaker: '欧阳老师',
        zh: '成语之所以历经千年依然充满生命力，是因为它们浓缩了古人的历史智慧与悲欢离合。',
        pinyin: 'Chéngyǔ zhīsuǒyǐ lìjīng qiānnián yīrán chōngmǎn shēngmìnglì, shì yīnwèi tāmen nóngsuōle gǔrén de lìshǐ zhìhuì yǔ bēihuān-líhé.',
        vi: 'Thành ngữ sở dĩ trải qua ngàn năm vẫn tràn đầy sức sống là vì chúng cô đọng trí tuệ lịch sử và bao nỗi buồn vui ly hợp của người xưa.',
      },
      {
        speaker: '文静',
        zh: '我最近读了一本成语典故词典，真是爱不释手。与其说它是一本工具书，倒不如说是一部文化百科全书。',
        pinyin: 'Wǒ zuìjìn dúle yì běn chéngyǔ diǎngù cídiǎn, zhēn shì àibúshìshǒu. Yǔqíshuō tā shì yì běn gōngjùshū, dàobùrúshuō shì yí bù wénhuà bǎikē-quánshū.',
        vi: 'Gần đây em đọc một cuốn từ điển điển cố thành ngữ, thật sự mê mẩn không nỡ rời tay. Thay vì nói nó là sách công cụ, chi bằng nói đó là bộ bách khoa toàn thư văn hóa.',
      },
      {
        speaker: '欧阳老师',
        zh: '说得好！在高级写作中，精准运用成语必不可少，但望文生义、胡乱套用的现象也比比皆是。',
        pinyin: 'Shuō de hǎo! Zài gāojí xiězuò zhōng, jīngzhǔn yùnyòng chéngyǔ bìbùkěshǎo, dàn wàngwén-shēngyì, húluàn tàoyòng de xiànxiàng yě bǐbǐ-jiēshì.',
        vi: 'Nói hay lắm! Trong viết lách cao cấp, vận dụng chuẩn xác thành ngữ là không thể thiếu, nhưng hiện tượng đoán chữ sinh nghĩa, áp dụng bừa bãi cũng nhan nhản khắp nơi.',
      },
      {
        speaker: '文静',
        zh: '很多人学成语容易半途而废，归根结底还是因为只背字面意思，没有理解背后的故事语境。',
        pinyin: 'Hěnduō rén xué chéngyǔ róngyì bàntú-érfèi, guīgēn-jiédǐ háishì yīnwèi zhǐ bèi zìmiàn yìsi, méiyǒu lǐjiě bèihòu de gùshi yǔjìng.',
        vi: 'Nhiều người học thành ngữ dễ bỏ dở giữa chừng, suy cho cùng vẫn là vì chỉ học thuộc nghĩa mặt chữ mà không hiểu ngữ cảnh câu chuyện phía sau.',
      },
      {
        speaker: '欧阳老师',
        zh: '没错，就像学习阿拉伯语或其他语言一样，只有深入文化土壤，才能真正领略表达的精妙。',
        pinyin: 'Méicuò, jiù xiàng xuéxí Ālābóyǔ huò qítā yǔyán yíyàng, zhǐyǒu shēnrù wénhuà tǔrǎng, cáinéng zhēnzhèng lǐnglüè biǎodá de jīngmiào.',
        vi: 'Đúng thế, cũng giống như học tiếng Ả Rập hay ngôn ngữ khác, chỉ khi đi sâu vào mảnh đất văn hóa mới thực sự cảm thụ được sự tinh diệu của ngôn từ.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-02-1',
        promptVi: 'Điền cấu trúc thích hợp để điều chỉnh cách định nghĩa sao cho chính xác hơn:',
        sentenceZh: '语言学习 ______ 是一场记忆力的比拼，______ 是一场耐力与语感的修行。',
        options: ['与其说……倒不如说……', '固然……然而……', '鉴于……基于……', '未必……未免……'],
        correctIndex: 0,
        explanationVi: '与其说 A，(倒)不如说 B dùng để đánh giá lại bản chất sự việc bằng cách diễn đạt chính xác hơn.',
        grammarId: 'g-hsk7-04',
      },
      {
        id: 'q-hsk7-02-2',
        promptVi: 'Hoàn thành câu nhấn mạnh nguyên nhân kết quả:',
        sentenceZh: '这则历史典故 ______ 流传至今，______ 它蕴含着跨越时代的处世哲理。',
        options: ['之所以……是因为……', '归根结底……是因为……', '与其说……是因为……', '固然……是因为……'],
        correctIndex: 0,
        explanationVi: '之所以 + kết quả，是因为 / 在于 + nguyên nhân sâu xa.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-02-3',
        promptVi: 'Cụm thành ngữ 归根结底 dùng để làm gì trong bài nghị luận?',
        options: [
          'Tổng kết lại bản chất cốt lõi hoặc nguyên nhân sâu xa nhất của vấn đề.',
          'Mở đầu một ví dụ minh họa nhỏ.',
          'Phủ định nhẹ nhàng một nhận định.',
          'Chỉ mục đích thuận tiện của hành động.',
        ],
        correctIndex: 0,
        explanationVi: '归根结底 (suy cho cùng / xét đến tận gốc rễ) dùng để chốt lại bản chất vấn đề.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-02-4',
        promptVi: 'Câu nào dùng đúng 与其说……倒不如说……?',
        options: [
          '他之所以成功，与其说是靠运气，倒不如说是靠十年如一日的坚持。',
          '与其说明天下雨，倒不如说我们取消郊游。',
          '与其说读书，倒不如说去打篮球吧。',
          '他与其说很聪明，倒不如说不爱学习。',
        ],
        correctIndex: 0,
        explanationVi: '与其说……倒不如说…… so sánh hai cách định danh/nhận định về cùng một sự việc (không dùng để đề xuất hành động như 与其……不如……).',
        grammarId: 'g-hsk7-04',
      },
    ],
  },
  {
    id: 'course-hsk7-03',
    level: 7,
    lessonNumber: 3,
    titleZh: '全球经济与金融韧性',
    titlePinyin: 'Quánqiú jīngjì yǔ jīnróng rènxìng',
    titleVi: 'Kinh tế toàn cầu và sức chống chịu tài chính',
    summaryVi:
      'Phân tích tiền tệ, cung cầu thị trường và cơ chế phòng ngừa khủng hoảng với 鉴于 / 基于 và 以便 / 以……为…….',
    vocabIds: [
      'hsk30-7-1825', // 货币
      'hsk30-7-327', // 菜市场
      'hsk30-7-1371', // 供不应求
      'hsk30-7-005', // 哀求
      'hsk30-7-072', // 半场
      'hsk30-7-119', // 暴利
      'hsk30-7-142', // 本能
      'hsk30-7-143', // 本钱
      'hsk30-7-144', // 本色
      'hsk30-7-145', // 本性
    ],
    grammarIds: ['g-hsk7-02', 'g-hsk7-06'],
    dialogue: [
      {
        speaker: '任分析师',
        zh: '鉴于近期主要经济体货币政策持续分化，跨国企业必须重新评估汇率风险，以便及时调整资金布局。',
        pinyin: 'Jiànyú jìnqī zhǔyào jīngjìtǐ huòbì zhèngcè chíxù fēnhuà, kuàguó qǐyè bìxū chóngxīn pínggū huìlǜ fēngxiǎn, yǐbiàn jíshí tiáozhěng zījīn bùjú.',
        vi: 'Xét thấy chính sách tiền tệ của các nền kinh tế lớn gần đây tiếp tục phân hóa, doanh nghiệp đa quốc gia phải đánh giá lại rủi ro tỷ giá để kịp thời điều chỉnh bố trí dòng vốn.',
      },
      {
        speaker: '萧主管',
        zh: '确实如此。从高端芯片到日常菜市场的生鲜价格，供应链一旦受阻，许多商品立刻出现供不应求的局面。',
        pinyin: 'Quèshí rúcǐ. Cóng gāoduān xīnpiàn dào rìcháng càishìchǎng de shēngxiān jiàgé, gōngyìngliàn yídàn shòuzǔ, xǔduō shāngpǐn lìkè chūxiàn gōngbùyìngqiú de júmiàn.',
        vi: 'Đúng vậy. Từ chip cao cấp cho tới giá thực phẩm tươi sống ngoài chợ dân sinh, chuỗi cung ứng một khi bị tắc nghẽn là nhiều mặt hàng lập tức rơi vào cảnh cung không đủ cầu.',
      },
      {
        speaker: '任分析师',
        zh: '基于历史金融危机的教训，稳健的实体经济始终以制造业升级为核心，绝不能依赖短期炒作攫取暴利。',
        pinyin: 'Jīyú lìshǐ jīnróng wēijī de jiàoxùn, wěnjiàn de shítǐ jīngjì shǐzhōng yǐ zhìzàoyè shēngjí wéi héxīn, jué bùnéng yīlài duǎnqī chǎozuò juéqǔ bàolì.',
        vi: 'Dựa trên bài học các cuộc khủng hoảng tài chính lịch sử, nền kinh tế thực vững chắc luôn lấy nâng cấp công nghiệp chế tạo làm trọng tâm, tuyệt đối không thể dựa vào đầu cơ ngắn hạn kiếm lợi nhuận kếch xù.',
      },
      {
        speaker: '萧主管',
        zh: '避险是资本的本能，但企业如果留足现金流本钱，就能在周期下行时守住经营本色。',
        pinyin: 'Bìxiǎn shì zīběn de běnnéng, dàn qǐyè rúguǒ liúzú xiànjīnliú běnqián, jiù néng zài zhōuqī xiàxíng shí shǒuzhù jīngyíng běnsè.',
        vi: 'Tránh rủi ro là bản năng của dòng vốn, nhưng doanh nghiệp nếu giữ đủ vốn liếng dòng tiền thì có thể giữ vững bản sắc kinh doanh khi chu kỳ đi xuống.',
      },
      {
        speaker: '任分析师',
        zh: '对，我们将建立季度预警模型，以便管理层在市场波动前提前做好对冲安排。',
        pinyin: 'Duì, wǒmen jiāng jiànlì jìdù yùjǐng móxíng, yǐbiàn guǎnlǐcéng zài shìchǎng bōdòng qián tíqián zuòhǎo duìchōng ānpái.',
        vi: 'Đúng thế, chúng tôi sẽ xây dựng mô hình cảnh báo theo quý để ban lãnh đạo sớm chuẩn bị phương án phòng vệ trước biến động thị trường.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-03-1',
        promptVi: 'Điền liên từ chỉ mục đích thuận tiện phù hợp:',
        sentenceZh: '央行提前公布了下一季度的流动性操作计划，______ 商业银行合理安排信贷节奏。',
        options: ['以便', '以免', '以至于', '鉴于'],
        correctIndex: 0,
        explanationVi: '以便 + mục đích tích cực/thuận tiện (để ngân hàng thương mại chủ động sắp xếp nhịp tín dụng).',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-03-2',
        promptVi: 'Hoàn thành cấu trúc văn viết chỉ tiêu chuẩn/trọng tâm:',
        sentenceZh: '现代金融监管体系始终 ______ 防范系统性风险 ______ 首要目标。',
        options: ['以……为……', '就……为……', '基于……为……', '以便……为……'],
        correctIndex: 0,
        explanationVi: '以 + A + 为 + B (lấy A làm B) là khung văn viết cực kỳ phổ biến ở HSK 7–9.',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-03-3',
        promptVi: 'Phân biệt nhanh 以便 và 以免:',
        options: [
          '以便 chỉ mục đích tích cực mong muốn đạt được ("để dễ dàng..."); 以免 chỉ hậu quả tiêu cực muốn tránh ("để tránh khỏi...").',
          'Cả hai đều chỉ hậu quả tiêu cực.',
          '以便 chỉ dùng trong văn nói, 以免 chỉ dùng trong văn viết.',
          'Hai từ có thể thay thế cho nhau trong mọi câu.',
        ],
        correctIndex: 0,
        explanationVi: '以便 = để thuận tiện đạt mục đích tốt; 以免 = để phòng tránh điều xấu.',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-03-4',
        promptVi: 'Điền từ thích hợp mở đầu câu căn cứ thực trạng:',
        sentenceZh: '______ 全球能源市场持续供不应求，新能源板块吸引了大量长期资本。',
        options: ['鉴于', '以便', '未必', '固然'],
        correctIndex: 0,
        explanationVi: '鉴于 + thực trạng khách quan (thị trường năng lượng tiếp tục cung không đủ cầu).',
        grammarId: 'g-hsk7-02',
      },
    ],
  },
  {
    id: 'course-hsk7-04',
    level: 7,
    lessonNumber: 4,
    titleZh: '现当代文学与叙事美学',
    titlePinyin: 'Xiàndāngdài wénxué yǔ xùshì měixué',
    titleVi: 'Văn học hiện đương đại và mỹ học tự sự',
    summaryVi:
      'Bình luận về phong mạo tác phẩm, ý định sáng tác và nghệ thuật kể chuyện qua 固然……但/然而 và 未必 / 未免.',
    vocabIds: [
      'hsk30-7-1150', // 风貌
      'hsk30-7-015', // 碍事
      'hsk30-7-025', // 按说
      'hsk30-7-070', // 办不到
      'hsk30-7-103', // 保修
      'hsk30-7-146', // 本意
      'hsk30-7-193', // 辨别
      'hsk30-7-214', // 别具匠心
      'hsk30-7-215', // 别看
      'hsk30-7-216', // 别扭
    ],
    grammarIds: ['g-hsk7-01', 'g-hsk7-03'],
    dialogue: [
      {
        speaker: '叶评论家',
        zh: '这部当代长篇小说结构别具匠心，细腻呈现了江南古镇的时代风貌，但也引发了不少争议。',
        pinyin: 'Zhè bù dāngdài chángpiān xiǎoshuō jiégòu biéjù-jiàngxīn, xìnì chéngxiànle Jiāngnán gǔzhèn de shídài fēngmào, dàn yě yǐnfāle bùshǎo zhēngyì.',
        vi: 'Cuốn tiểu thuyết dài đương đại này có kết cấu vô cùng độc đáo, tái hiện tinh tế diện mạo thời đại của cổ trấn Giang Nam, nhưng cũng gây ra không ít tranh luận.',
      },
      {
        speaker: '柯雪',
        zh: '有人批评它节奏太慢，可我觉得仅仅因为叙事舒缓就否定整部作品，未免太过武断了。',
        pinyin: 'Yǒurén pīpíng tā jiézòu tài màn, kě wǒ juéde jǐnjǐn yīnwèi xùshì shūhuǎn jiù fǒudìng zhěngbù zuòpǐn, wèimiǎn tàiguò wǔduàn le.',
        vi: 'Có người chê tiết tấu quá chậm, nhưng tôi thấy chỉ vì lối tự sự thong thả mà phủ nhận cả tác phẩm thì e là quá võ đoán.',
      },
      {
        speaker: '叶评论家',
        zh: '说得对。快节奏的情节固然容易抓住眼球，但真正能留存人心的，往往是那些耐人寻味的细节。',
        pinyin: 'Shuō de duì. Kuàijiézòu de qíngjié gùrán róngyì zhuāzhù yǎnqiú, dàn zhēnzhèng néng liúcún rénxīn de, wǎngwǎng shì nàxiē nàirén-xúnwèi de xìjié.',
        vi: 'Nói đúng lắm. Tình tiết nhanh tuy dễ thu hút ánh nhìn, nhưng thứ thực sự đọng lại trong lòng người thường là những chi tiết giàu dư vị.',
      },
      {
        speaker: '柯雪',
        zh: '而且别看作者文笔含蓄，其实读者细心辨别后，未必体会不到字里行间的本意。',
        pinyin: 'Érqiě biékàn zuòzhě wénbǐ hánxù, qíshí dúzhě xìxīn biànbié hòu, wèibì tǐhuìbúdào zìlǐ-hángjiān de běnyì.',
        vi: 'Hơn nữa đừng thấy ngòi bút tác giả hàm súc, thực ra độc giả tinh ý phân tích thì chưa chắc đã không cảm nhận được dụng ý ẩn giữa các dòng chữ.',
      },
      {
        speaker: '叶评论家',
        zh: '文学解读本来就是多元的，只要言之有理，哪怕视角与作者初衷不同也并不碍事。',
        pinyin: 'Wénxué jiědú běnlái jiùshì duōyuán de, zhǐyào yánzhīyǒulǐ, nǎpà shìjiǎo yǔ zuòzhě chūzhōng bùtóng yě bìng bù àishì.',
        vi: 'Giải mã văn học vốn dĩ đa chiều, chỉ cần lập luận có lý thì dù góc nhìn khác với ý ban đầu của tác giả cũng chẳng hề hấn gì.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-04-1',
        promptVi: 'Phân biệt chính xác giữa 未必 và 未免:',
        options: [
          '未必 = chưa chắc đã (phủ định uyển chuyển khả năng); 未免 = e rằng hơi/quá (đánh giá chê nhẹ một mức độ tiêu cực).',
          '未必 luôn đi với tính từ tiêu cực; 未免 luôn đi với động từ.',
          'Hai từ hoàn toàn đồng nghĩa.',
          '未免 mang nghĩa khẳng định mạnh mẽ.',
        ],
        correctIndex: 0,
        explanationVi: '未必 (không hẳn/chưa chắc) vs 未免 (e là hơi quá..., thường đi với 太/有点儿 + tính từ tiêu cực).',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-04-2',
        promptVi: 'Điền từ phù hợp vào chỗ trống:',
        sentenceZh: '只读了前两章就给这部小说打低分，这种评价 ______ 有点儿草率。',
        options: ['未免', '未必', '固然', '鉴于'],
        correctIndex: 0,
        explanationVi: '未免 + 有点儿 + 草率 (e rằng hơi vội vàng) diễn đạt sự phê bình khéo léo.',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-04-3',
        promptVi: 'Chọn câu sử dụng đúng 未必:',
        options: [
          '销量最高的小说，艺术水准未必也是最高的。',
          '这篇散文写得未必太感人了。',
          '他未必完成了作业，所以老师表扬了他。',
          '你这样批评作者未必太苛刻了。',
        ],
        correctIndex: 0,
        explanationVi: '未必 (chưa chắc đã) phủ định nhẹ tính tuyệt đối giữa doanh số và trình độ nghệ thuật.',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-04-4',
        promptVi: 'Hoàn thành câu biện luận văn học:',
        sentenceZh: '华丽的辞藻 ______ 能增添文采，______ 缺乏真情实感的作品终究难以打动读者。',
        options: ['固然……但……', '未必……但……', '未免……但……', '以便……但……'],
        correctIndex: 0,
        explanationVi: '固然……但…… thừa nhận tác dụng của ngôn từ hoa mỹ nhưng nhấn mạnh tầm quan trọng của cảm xúc chân thật.',
        grammarId: 'g-hsk7-01',
      },
    ],
  },
  {
    id: 'course-hsk7-05',
    level: 7,
    lessonNumber: 5,
    titleZh: '前沿科技与生命科学',
    titlePinyin: 'Qiányán kējì yǔ shēngmìng kēxué',
    titleVi: 'Khoa học tiên phong và khoa học sự sống',
    summaryVi:
      'Trao đổi về gen, dữ liệu lớn, hàng không vũ trụ và quan sát khoa học với 未必 / 未免 và 以便 / 以……为…….',
    vocabIds: [
      'hsk30-7-1446', // 观测
      'hsk30-7-1571', // 航天
      'hsk30-7-1847', // 基因
      'hsk30-7-703', // 大数据
      'hsk30-7-1281', // 高新技术
      'hsk30-7-1572', // 航天员
      'hsk30-7-013', // 爱面子
      'hsk30-7-044', // 靶子
      'hsk30-7-065', // 颁发
      'hsk30-7-071', // 半边天
    ],
    grammarIds: ['g-hsk7-03', 'g-hsk7-06'],
    dialogue: [
      {
        speaker: '施研究员',
        zh: '结合大数据与基因测序的高新技术，正在推动精准医疗迈入以个体化诊疗为核心的新阶段。',
        pinyin: 'Jiéhé dàshùjù yǔ jīyīn cèxù de gāoxīnjìshù, zhèngzài tuīdòng jīngzhǔn yīliáo màirù yǐ gètǐhuà zhěnliáo wéi héxīn de xīn jiēduàn.',
        vi: 'Công nghệ cao kết hợp dữ liệu lớn và giải trình tự gen đang thúc đẩy y học chính xác bước sang giai đoạn mới lấy điều trị cá thể hóa làm trung tâm.',
      },
      {
        speaker: '傅博士',
        zh: '没错，就连航天员在空间站开展的生命科学观测实验，也在实时回传数据，以便地面团队同步比对分析。',
        pinyin: 'Méicuò, jiùlián hángtiānyuán zài kōngjiānzhàn kāizhǎn de shēngmìng kēxué guāncè shíyàn, yě zài shíshí huíchuán shùjù, yǐbiàn dìmiàn tuánduì tóngbù bǐduì fēnxī.',
        vi: 'Đúng thế, ngay cả các thí nghiệm quan sát khoa học sự sống do phi hành gia thực hiện trên trạm vũ trụ cũng truyền dữ liệu theo thời gian thực để nhóm mặt đất đối chiếu phân tích đồng bộ.',
      },
      {
        speaker: '施研究员',
        zh: '不过有人宣称某项基因疗法能彻底攻克所有遗传病，这种说法未免过于乐观了。',
        pinyin: 'Búguò yǒurén xuānchēng mǒu xiàng jīyīn liáofǎ néng chèdǐ gōngkè suǒyǒu yíchuánbìng, zhè zhǒng shuōfǎ wèimiǎn guòyú lèguān le.',
        vi: 'Nhưng có người tuyên bố một liệu pháp gen nào đó có thể trị dứt điểm mọi bệnh di truyền, cách nói này e rằng quá lạc quan.',
      },
      {
        speaker: '傅博士',
        zh: '是啊，实验室里有效的方法，放到复杂人体环境中未必能取得同样效果，科学探索最忌急功近利。',
        pinyin: 'Shì a, shíyànshì lǐ yǒuxiào de fāngfǎ, fàngdào fùzá réntǐ huánjìng zhōng wèibì néng qǔdé tóngyàng xiàoguǒ, kēxué tànsuǒ zuì jì jígōng-jìnlì.',
        vi: 'Đúng vậy, phương pháp hiệu quả trong phòng thí nghiệm khi đưa vào môi trường cơ thể phức tạp chưa chắc đã đạt hiệu quả tương tự, khám phá khoa học kỵ nhất là nóng vội cầu thành.',
      },
      {
        speaker: '施研究员',
        zh: '所以学术界一直以可重复验证为金标准，绝不因爱面子而掩盖实验中的负面结果。',
        pinyin: 'Suǒyǐ xuéshùjiè yìzhí yǐ kěchóngfù yànzhèng wéi jīnbiāozhǔn, juébù yīn àimiànzi ér yǎngài shíyàn zhōng de fùmiàn jiéguǒ.',
        vi: 'Vì thế giới học thuật luôn lấy khả năng kiểm chứng lặp lại làm tiêu chuẩn vàng, tuyệt đối không vì sĩ diện mà che giấu kết quả âm tính trong thí nghiệm.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-05-1',
        promptVi: 'Điền cấu trúc văn viết chỉ tiêu chuẩn cốt lõi:',
        sentenceZh: '空间站生命科学项目始终 ______ 临床安全 ______ 最高准则。',
        options: ['以……为……', '以便……为……', '未必……为……', '鉴于……为……'],
        correctIndex: 0,
        explanationVi: '以临床安全为最高准则 (lấy an toàn lâm sàng làm chuẩn mực cao nhất).',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-05-2',
        promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
        sentenceZh: '仅靠一次小样本观测就下定论，这种科研态度 ______ 显得不够严谨。',
        options: ['未免', '未必', '以便', '固然'],
        correctIndex: 0,
        explanationVi: '未免 + 显得不够严谨 (e rằng tỏ ra chưa đủ nghiêm cẩn).',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-05-3',
        promptVi: 'Hoàn thành câu nêu mục đích thuận tiện của việc công khai dữ liệu:',
        sentenceZh: '研究团队将基因测序原始数据全部开源，______ 全球同行共同复核验证。',
        options: ['以便', '以免', '未免', '未必'],
        correctIndex: 0,
        explanationVi: '以便 + mục đích tích cực (để đồng nghiệp toàn cầu cùng kiểm chứng lại).',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-05-4',
        promptVi: 'Câu "最先进的高新技术未必适合所有临床场景" mang ý nghĩa gì?',
        options: [
          'Công nghệ cao tiên tiến nhất chưa chắc đã phù hợp với mọi bối cảnh lâm sàng.',
          'Công nghệ cao tiên tiến nhất hoàn toàn vô ích trong lâm sàng.',
          'Công nghệ cao tiên tiến nhất chắc chắn phù hợp mọi nơi.',
          'Không nên dùng công nghệ cao trong y học.',
        ],
        correctIndex: 0,
        explanationVi: '未必 phủ định mềm mại tính tuyệt đối ("chưa chắc đã...").',
        grammarId: 'g-hsk7-03',
      },
    ],
  },
  {
    id: 'course-hsk7-06',
    level: 7,
    lessonNumber: 6,
    titleZh: '城市治理与公共服务',
    titlePinyin: 'Chéngshì zhìlǐ yǔ gōnggòng fúwù',
    titleVi: 'Quản trị đô thị và dịch vụ công',
    summaryVi:
      'Bàn về cải cách hành chính, không gian công cộng và hạ tầng số đô thị qua 鉴于 / 基于 và 归根结底 / 之所以……是因为…….',
    vocabIds: [
      'hsk30-7-1178', // 服务器
      'hsk30-7-1229', // 改革开放
      'hsk30-7-1339', // 公共场所
      'hsk30-7-060', // 拜见
      'hsk30-7-099', // 保管
      'hsk30-7-180', // 鞭策
      'hsk30-7-183', // 变革
      'hsk30-7-208', // 表决
      'hsk30-7-231', // 并行
      'hsk30-7-236', // 拨通
    ],
    grammarIds: ['g-hsk7-02', 'g-hsk7-05'],
    dialogue: [
      {
        speaker: '汪处长',
        zh: '改革开放以来城市规模迅速扩张，基于居民日益多元的民生需求，公共服务必须加快数字化变革。',
        pinyin: 'Gǎigé kāifàng yǐlái chéngshì guīmó xùnsù kuòzhāng, jīyú jūmín rìyì duōyuán de mínshēng xūqiú, gōnggòng fúwù bìxū jiākuài shùzìhuà biàngé.',
        vi: 'Từ sau cải cách mở cửa quy mô đô thị mở rộng nhanh chóng, dựa trên nhu cầu dân sinh ngày càng đa dạng của cư dân, dịch vụ công cần đẩy nhanh chuyển đổi số.',
      },
      {
        speaker: '宁科长',
        zh: '政务热线之所以能做到一通电话就解决难题，是因为后台服务器把十几个部门的数据打通了。',
        pinyin: 'Zhèngwù rèxiàn zhīsuǒyǐ néng zuòdào yì tōng diànhuà jiù jiějué nántí, shì yīnwèi hòutái fúwùqì bǎ shíjǐ ge bùmén de shùjù dǎtōngle.',
        vi: 'Đường dây nóng hành chính sở dĩ chỉ cần một cuộc gọi là giải quyết được khó khăn, là vì máy chủ hậu đài đã kết nối thông suốt dữ liệu của hơn chục sở ban ngành.',
      },
      {
        speaker: '汪处长',
        zh: '鉴于部分老年人不习惯使用智能手机，我们在公共场所依然保留了线下窗口，坚持线上线下并行服务。',
        pinyin: 'Jiànyú bùfen lǎoniánrén bù xíguàn shǐyòng zhìnéng shǒujī, wǒmen zài gōnggòng chǎngsuǒ yīrán bǎoliúle xiànxià chuāngkǒu, jiānchí xiànshàng xiànxià bìngxíng fúwù.',
        vi: 'Xét thấy một bộ phận người cao tuổi chưa quen dùng điện thoại thông minh, chúng tôi vẫn giữ lại quầy trực tiếp ở nơi công cộng, kiên trì phục vụ song song trực tuyến và trực tiếp.',
      },
      {
        speaker: '宁科长',
        zh: '社区改造方案在表决前也广泛征求了居民意见，大家的建议对我们既是监督，也是鞭策。',
        pinyin: 'Shèqū gǎizào fāng’àn zài biǎojué qián yě guǎngfàn zhēngqiúle jūmín yìjiàn, dàjiā de jiànyì duì wǒmen jì shì jiāndū, yě shì biāncè.',
        vi: 'Phương án cải tạo khu dân cư trước khi biểu quyết cũng lấy ý kiến rộng rãi của cư dân, góp ý của mọi người vừa là giám sát vừa là động lực thúc đẩy chúng tôi.',
      },
      {
        speaker: '汪处长',
        zh: '没错，城市治理现代化归根结底是为了让每一位市民生活得更有温度、更有安全感。',
        pinyin: 'Méicuò, chéngshì zhìlǐ xiàndàihuà guīgēn-jiédǐ shì wèile ràng měi yí wèi shìmín shēnghuó de gèng yǒu wēndù, gèng yǒu ānquángǎn.',
        vi: 'Đúng thế, hiện đại hóa quản trị đô thị suy cho cùng là để mỗi người dân sống ấm áp hơn và an tâm hơn.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-06-1',
        promptVi: 'Điền cặp từ đúng để giải thích nguyên nhân thành công của chính sách đô thị:',
        sentenceZh: '这座城市 ______ 宜居指数名列前茅，______ 其在绿地规划与公共交通上持续投入。',
        options: ['之所以……是因为……', '鉴于……基于……', '固然……然而……', '与其说……倒不如说……'],
        correctIndex: 0,
        explanationVi: '之所以 + kết quả，是因为 + nguyên nhân cụ thể.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-06-2',
        promptVi: 'Chọn từ đúng để nêu thực trạng làm căn cứ cho quyết định hành chính:',
        sentenceZh: '______ 老旧小区停车位严重不足，街道办决定利用闲置地块建设立体车库。',
        options: ['鉴于', '基于', '归根结底', '未免'],
        correctIndex: 0,
        explanationVi: '鉴于 + thực trạng khách quan (thiếu chỗ đỗ xe nghiêm trọng) -> đưa ra biện pháp giải quyết.',
        grammarId: 'g-hsk7-02',
      },
      {
        id: 'q-hsk7-06-3',
        promptVi: 'Hoàn thành câu tổng kết bản chất quản trị công:',
        sentenceZh: '公共政策无论技术手段多么先进，______ 还是要检验群众的实际获得感。',
        options: ['归根结底', '之所以', '鉴于', '未免'],
        correctIndex: 0,
        explanationVi: '归根结底 (suy cho cùng) chốt lại tiêu chí bản chất nhất của chính sách công.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-06-4',
        promptVi: 'Điền từ đúng trước danh từ chỉ cơ sở dữ liệu:',
        sentenceZh: '新出台的交通限行方案 ______ 过去一年的早晚高峰车流监测数据，兼顾了效率与公平。',
        options: ['基于', '鉴于', '之所以', '固然'],
        correctIndex: 0,
        explanationVi: '基于 + 监测数据 (dựa trên dữ liệu quan trắc lưu lượng xe).',
        grammarId: 'g-hsk7-02',
      },
    ],
  },
  {
    id: 'course-hsk7-07',
    level: 7,
    lessonNumber: 7,
    titleZh: '科技伦理与社会责任',
    titlePinyin: 'Kējì lúnlǐ yǔ shèhuì zérèn',
    titleVi: 'Đạo đức công nghệ và trách nhiệm xã hội',
    summaryVi:
      'Thảo luận về trách nhiệm của nhà phát triển công nghệ, quyền riêng tư và giới hạn đạo đức với 固然……但/然而 và 与其说……倒不如说…….',
    vocabIds: [
      'hsk30-7-731', // 担当
      'hsk30-7-057', // 摆平
      'hsk30-7-132', // 备受
      'hsk30-7-134', // 背面
      'hsk30-7-182', // 贬值
      'hsk30-7-188', // 便道
      'hsk30-7-256', // 不得而知
      'hsk30-7-272', // 不理
      'hsk30-7-275', // 不平
      'hsk30-7-283', // 不为人知
    ],
    grammarIds: ['g-hsk7-01', 'g-hsk7-04'],
    dialogue: [
      {
        speaker: '莫教授',
        zh: '算法推荐固然极大提升了信息匹配效率，然而它背面隐藏的“信息茧房”与隐私风险正备受学界质疑。',
        pinyin: 'Suànfǎ tuījiàn gùrán jídà tíshēngle xìnxī pǐpèi xiàolǜ, rán’ér tā bèimiàn yǐncáng de "xìnxī jiǎnfáng" yǔ yǐnsī fēngxiǎn zhèng bèishòu xuéjiè zhìyí.',
        vi: 'Thuật toán đề xuất tuy nâng cao vượt bậc hiệu quả khớp nối thông tin, nhưng "kén thông tin" và rủi ro quyền riêng tư ẩn ở mặt trái của nó đang bị giới học thuật chất vấn gay gắt.',
      },
      {
        speaker: '常律师',
        zh: '与其说这是单纯的技术漏洞，倒不如说是部分企业缺乏伦理担当、盲目追逐商业利益的结果。',
        pinyin: 'Yǔqíshuō zhè shì dānchún de jìshù lòudòng, dàobùrúshuō shì bùfen qǐyè quēfá lúnlǐ dāndāng, mángmù zhuīzhú shāngyè lìyì de jiéguǒ.',
        vi: 'Thay vì nói đây là lỗ hổng kỹ thuật đơn thuần, chi bằng nói đó là hệ quả của việc một số doanh nghiệp thiếu trách nhiệm đạo đức và mù quáng chạy theo lợi nhuận.',
      },
      {
        speaker: '莫教授',
        zh: '有些不为人知的数据交易到底波及了多少用户，外界至今不得而知，这怎么能不让人感到不平？',
        pinyin: 'Yǒuxiē bùwéirénzhī de shùjù jiāoyì dàodǐ bōjíle duōshao yònghù, wàijiè zhìjīn bùdé’érzhī, zhè zěnme néng bú ràng rén gǎndào bùpíng?',
        vi: 'Một số giao dịch dữ liệu ngầm rốt cuộc đã ảnh hưởng tới bao nhiêu người dùng, bên ngoài đến nay vẫn chẳng thể biết, điều đó sao có thể không khiến người ta bất bình?',
      },
      {
        speaker: '常律师',
        zh: '一旦失去公众信任，再高的品牌估值也会迅速贬值，绝不是靠公关手段就能轻易摆平的。',
        pinyin: 'Yídàn shīqù gōngzhòng xìnrèn, zài gāo de pǐnpái gūzhí yě huì xùnsù biǎnzhí, jué búshì kào gōngguān shǒuduàn jiù néng qīngyì bǎipíng de.',
        vi: 'Một khi đánh mất niềm tin công chúng, định giá thương hiệu cao đến đâu cũng nhanh chóng sụt giá, tuyệt đối không phải chỉ dựa vào chiêu trò truyền thông là dễ dàng dàn xếp được.',
      },
      {
        speaker: '莫教授',
        zh: '没错，科技向善不能停留在口号上，必须把伦理审查嵌入研发的每一个环节。',
        pinyin: 'Méicuò, kējì xiàngshàn bùnéng tíngliú zài kǒuhào shàng, bìxū bǎ lúnlǐ shěnchá qiànrù yánfā de měi yígè huánjié.',
        vi: 'Đúng thế, công nghệ vị nhân sinh không thể dừng ở khẩu hiệu, mà phải tích hợp thẩm định đạo đức vào từng khâu của quá trình R&D.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-07-1',
        promptVi: 'Điền cặp từ đúng để chuyển hóa cách nhìn nhận vấn đề đạo đức AI:',
        sentenceZh: '人工智能伦理规范 ______ 是对技术创新的束缚，______ 是为行业长远发展保驾护航的护栏。',
        options: ['与其说……倒不如说……', '固然……然而……', '鉴于……基于……', '之所以……是因为……'],
        correctIndex: 0,
        explanationVi: '与其说 A，倒不如说 B điều chỉnh nhận thức từ góc nhìn tiêu cực (trói buộc) sang bản chất chính xác hơn (hàng rào bảo vệ).',
        grammarId: 'g-hsk7-04',
      },
      {
        id: 'q-hsk7-07-2',
        promptVi: 'Hoàn thành câu lập luận cân bằng hai mặt:',
        sentenceZh: '生物基因编辑技术 ______ 拥有治愈顽疾的潜力，______ 一旦突破伦理底线将带来不可控风险。',
        options: ['固然……但……', '未必……但……', '与其说……但……', '基于……但……'],
        correctIndex: 0,
        explanationVi: '固然……但…… thừa nhận tiềm năng tích cực trước rồi cảnh báo rủi ro đạo đức ở vế sau.',
        grammarId: 'g-hsk7-01',
      },
      {
        id: 'q-hsk7-07-3',
        promptVi: 'Câu nào dùng SAI 固然?',
        options: [
          '他固然努力，而且成绩非常优秀。',
          '这项技术固然先进，但成本仍然过高。',
          '商业盈利固然重要，然而社会责任同样不可推卸。',
          '效率固然值得追求，不过公平更是底线。',
        ],
        correctIndex: 0,
        explanationVi: '固然 luôn đòi hỏi vế sau có ý chuyển ngoặt/đối lập (但/然而/不过), không đi với quan hệ tăng tiến 而且.',
        grammarId: 'g-hsk7-01',
      },
      {
        id: 'q-hsk7-07-4',
        promptVi: 'Ý nghĩa của câu "与其说人们担忧技术本身，倒不如说担忧技术被滥用" là:',
        options: [
          'Nói đúng hơn thì người ta lo ngại công nghệ bị lạm dụng hơn là lo ngại bản thân công nghệ.',
          'Người ta không hề lo ngại công nghệ bị lạm dụng.',
          'Nên cấm hoàn toàn công nghệ để khỏi bị lạm dụng.',
          'Bản thân công nghệ luôn đáng sợ hơn việc lạm dụng nó.',
        ],
        correctIndex: 0,
        explanationVi: '与其说 A，倒不如说 B nhấn mạnh B là cách diễn đạt sát bản chất hơn A.',
        grammarId: 'g-hsk7-04',
      },
    ],
  },
  {
    id: 'course-hsk7-08',
    level: 7,
    lessonNumber: 8,
    titleZh: '历史变迁与文明演进',
    titlePinyin: 'Lìshǐ biànqiān yǔ wénmíng yǎnjìn',
    titleVi: 'Biến thiên lịch sử và tiến trình văn minh',
    summaryVi:
      'Suy ngẫm về sự hưng suy các triều đại, kế thừa văn minh cổ kim với 与其说……倒不如说…… và 归根结底 / 之所以……是因为…….',
    vocabIds: [
      'hsk30-7-185', // 变迁
      'hsk30-7-404', // 朝代
      'hsk30-7-574', // 传承
      'hsk30-7-1403', // 古今中外
      'hsk30-7-068', // 搬迁
      'hsk30-7-184', // 变幻莫测
      'hsk30-7-186', // 变异
      'hsk30-7-187', // 变质
      'hsk30-7-227', // 秉承
      'hsk30-7-263', // 不见得
    ],
    grammarIds: ['g-hsk7-04', 'g-hsk7-05'],
    dialogue: [
      {
        speaker: '段史学家',
        zh: '纵观古今中外，朝代更替、风云变幻莫测，但中华文明之所以绵延不绝，是因为它始终秉承开放包容的基因。',
        pinyin: 'Zòngguān gǔjīn-zhōngwài, cháodài gēngtì, fēngyún biànhuàn-mòcè, dàn Zhōnghuá wénmíng zhīsuǒyǐ miányán-bùjué, shì yīnwèi tā shǐzhōng bǐngchéng kāifàng bāoróng de jīyīn.',
        vi: 'Nhìn suốt cổ kim Đông Tây, triều đại thay đổi, thời cuộc biến ảo khôn lường, nhưng văn minh Trung Hoa sở dĩ trường tồn bất tuyệt là vì luôn kế thừa tinh thần cởi mở và bao dung.',
      },
      {
        speaker: '尹琳',
        zh: '我觉得与其说历史是一串冰冷的年代数字，倒不如说是一部记录人类社会变迁与智慧传承的宏大史诗。',
        pinyin: 'Wǒ juéde yǔqíshuō lìshǐ shì yí chuàn bīnglěng de niándài shùzì, dàobùrúshuō shì yí bù jìlù rénlèi shèhuì biànqiān yǔ zhìhuì chuánchéng de hóngdà shǐshī.',
        vi: 'Em thấy thay vì nói lịch sử là chuỗi con số niên đại lạnh lẽo, chi bằng nói đó là bản sử thi hùng vĩ ghi lại biến thiên xã hội và sự kế thừa trí tuệ nhân loại.',
      },
      {
        speaker: '段史学家',
        zh: '非常精辟！许多古城遗址即便经历人口搬迁或战火破坏，文化血脉也并未断裂。',
        pinyin: 'Fēicháng jīngpì! Xǔduō gǔchéng yízhǐ jíbiàn jīnglì rénkǒu bānqiān huò zhànhuǒ pòhuài, wénhuà xuèmài yě bìngwèi duànliè.',
        vi: 'Rất sắc sảo! Nhiều di tích thành cổ dù trải qua di dân hay tàn phá của chiến tranh, mạch máu văn hóa vẫn không hề đứt đoạn.',
      },
      {
        speaker: '尹琳',
        zh: '那您认为决定一个时代盛衰的关键因素是什么？单靠疆域大小不见得能维持长治久安吧？',
        pinyin: 'Nà nín rènwéi juédìng yígè shídài shèngshuāi de guānjiàn yīnsù shì shénme? Dānkào jiāngyù dàxiǎo bújiànde néng wéichí chángzhì-jiǔ’ān ba?',
        vi: 'Vậy thầy cho rằng nhân tố then chốt quyết định sự thịnh suy của một thời đại là gì? Chỉ dựa vào lãnh thổ rộng lớn chưa chắc đã giữ được thái bình lâu dài phải không ạ?',
      },
      {
        speaker: '段史学家',
        zh: '说得好，归根结底在于制度是否顺应民心、文化是否具备自我革新的活力。',
        pinyin: 'Shuō de hǎo, guīgēn-jiédǐ zàiyú zhìdù shìfǒu shùnyìng mínxīn, wénhuà shìfǒu jùbèi zìwǒ géxīn de huólì.',
        vi: 'Nói hay lắm, suy cho cùng nằm ở việc chế độ có thuận lòng dân hay không, và văn hóa có sức sống tự đổi mới hay không.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-08-1',
        promptVi: 'Hoàn thành câu giải thích nguyên nhân lịch sử:',
        sentenceZh: '丝绸之路 ______ 成为东西方文明交流的动脉，______ 它满足了沿线各国互通有无的共同需求。',
        options: ['之所以……是因为……', '与其说……倒不如说……', '固然……然而……', '以便……以……为……'],
        correctIndex: 0,
        explanationVi: '之所以 + kết quả，是因为 + nguyên nhân sâu xa.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-08-2',
        promptVi: 'Điền thành ngữ tổng kết bản chất sự hưng thịnh của nền văn minh:',
        sentenceZh: '历史经验告诉我们，国家兴盛 ______ 要靠人才辈出与制度清明。',
        options: ['归根结底', '变幻莫测', '半途而废', '不得而知'],
        correctIndex: 0,
        explanationVi: '归根结底 (suy cho cùng) dùng để kết luận nguyên nhân cốt lõi.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-08-3',
        promptVi: 'Chọn câu dùng đúng 与其说……倒不如说……:',
        options: [
          '与其说我们在研究过去的历史，倒不如说我们在寻找走向未来的镜子。',
          '与其说去参观遗址，倒不如说留在家里看书。',
          '与其说这个朝代很强大，倒不如说它非常富有。',
          '因为与其说历史变迁很快，倒不如说我们记不住。',
        ],
        correctIndex: 0,
        explanationVi: 'So sánh và điều chỉnh cách định nghĩa cùng một hành động (nghiên cứu lịch sử = tìm tấm gương cho tương lai).',
        grammarId: 'g-hsk7-04',
      },
      {
        id: 'q-hsk7-08-4',
        promptVi: 'Trong cấu trúc 之所以……是因为……, trật tự nào sau đây ĐÚNG?',
        options: [
          'Kết quả đứng sau 之所以; nguyên nhân đứng sau 是因为 (hoặc 在于).',
          'Nguyên nhân đứng sau 之所以; kết quả đứng sau 是因为.',
          '之所以 luôn đứng ở cuối câu.',
          '是因为 luôn đứng trước 之所以.',
        ],
        correctIndex: 0,
        explanationVi: '之所以 nêu KẾT QUẢ trước, rồi 是因为 / 在于 giải thích NGUYÊN NHÂN sau — tạo điểm nhấn hùng biện.',
        grammarId: 'g-hsk7-05',
      },
    ],
  },
  {
    id: 'course-hsk7-09',
    level: 7,
    lessonNumber: 9,
    titleZh: '跨文化阐释与文明互鉴',
    titlePinyin: 'Kuàwénhuà chǎnshì yǔ wénmíng hùjiàn',
    titleVi: 'Diễn giải liên văn hóa và học hỏi lẫn nhau giữa các nền văn minh',
    summaryVi:
      'Trao đổi về dịch thuật văn hóa, sự bao dung đa nguyên và xây dựng đồng thuận qua 未必 / 未免 và 以便 / 以……为…….',
    vocabIds: [
      'hsk30-7-092', // 包容
      'hsk30-7-384', // 阐述
      'hsk30-7-973', // 多元
      'hsk30-7-1381', // 共识
      'hsk30-7-053', // 百合
      'hsk30-7-056', // 摆放
      'hsk30-7-091', // 包袱
      'hsk30-7-093', // 包扎
      'hsk30-7-210', // 表述
      'hsk30-7-218', // 别说
    ],
    grammarIds: ['g-hsk7-03', 'g-hsk7-06'],
    dialogue: [
      {
        speaker: '田译审',
        zh: '跨文化翻译绝不只是字面转换。有些典籍概念逐字直译，外国读者未必能准确理解其中的深意。',
        pinyin: 'Kuàwénhuà fānyì jué bùzhǐ shì zìmiàn zhuǎnhuàn. Yǒuxiē diǎnjí gàiniàn zhúzì zhíyì, wàiguó dúzhě wèibì néng zhǔnquè lǐjiě qízhōng de shēnyì.',
        vi: 'Dịch thuật liên văn hóa tuyệt đối không chỉ là chuyển đổi từng chữ. Một số khái niệm kinh điển nếu dịch sát từng từ thì độc giả nước ngoài chưa chắc đã hiểu đúng tầng nghĩa sâu xa.',
      },
      {
        speaker: '米娅',
        zh: '确实如此。我们在译本里加上了简明的文化注释，以便不同背景的读者都能顺畅领会作者的阐述。',
        pinyin: 'Quèshí rúcǐ. Wǒmen zài yìběn lǐ jiāshàngle jiǎnmíng de wénhuà zhùshì, yǐbiàn bùtóng bèijǐng de dúzhě dōu néng shùnchàng lǐnghuì zuòzhě de chǎnshù.',
        vi: 'Đúng là như vậy. Chúng tôi đã thêm chú thích văn hóa ngắn gọn trong bản dịch để độc giả thuộc nhiều nền tảng khác nhau đều dễ dàng lĩnh hội phần diễn giải của tác giả.',
      },
      {
        speaker: '田译审',
        zh: '如果把多元文化差异一律视为交流障碍，甚至背上心理包袱，那未免太过狭隘了。',
        pinyin: 'Rúguǒ bǎ duōyuán wénhuà chāyì yílǜ shìwéi jiāoliú zhàng’ài, shènzhì bēishàng xīnlǐ bāofu, nà wèimiǎn tàiguò xiá’ài le.',
        vi: 'Nếu coi mọi khác biệt văn hóa đa nguyên đều là rào cản giao tiếp, thậm chí mang nặng gánh tâm lý thì e rằng quá hẹp hòi.',
      },
      {
        speaker: '米娅',
        zh: '赞同！真正的文明互鉴应该以平等尊重为前提，在多元表述中寻找人类的共同价值与共识。',
        pinyin: 'Zàntóng! Zhēnzhèng de wénmíng hùjiàn yīnggāi yǐ píngděng zūnzhòng wéi qiántí, zài duōyuán biǎoshù zhōng xúnzhǎo rénlèi de gòngtóng jiàzhí yǔ gòngshí.',
        vi: 'Đồng tình! Giao lưu học hỏi giữa các nền văn minh đích thực nên lấy bình đẳng tôn trọng làm tiền đề, tìm kiếm giá trị chung và đồng thuận của nhân loại trong những cách diễn đạt đa dạng.',
      },
      {
        speaker: '田译审',
        zh: '说得好，就像花瓶里摆放着不同色泽的百合，彼此包容映衬，世界才会格外丰富动人。',
        pinyin: 'Shuō de hǎo, jiù xiàng huāpíng lǐ bǎifàngzhe bùtóng sèzé de bǎihé, bǐcǐ bāoróng yìngchèn, shìjiè cái huì géwài fēngfù dòngrén.',
        vi: 'Nói hay lắm, cũng giống như những bông bách hợp nhiều sắc màu cắm trong bình hoa, bao dung và tôn nhau lên thì thế giới mới trở nên phong phú lay động lòng người.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-09-1',
        promptVi: 'Điền cấu trúc văn viết chỉ tiền đề/nền tảng:',
        sentenceZh: '国际文化交流应当 ______ 包容互信 ______ 基础，逐步扩大合作共识。',
        options: ['以……为……', '以便……为……', '未必……为……', '未免……为……'],
        correctIndex: 0,
        explanationVi: '以包容互信为基础 (lấy sự bao dung và tin cậy lẫn nhau làm nền tảng).',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-09-2',
        promptVi: 'Hoàn thành câu chỉ mục đích thuận tiện của việc biên soạn song ngữ:',
        sentenceZh: '出版社推出了中英对照注释本，______ 海外学者深入研究中国古典文献。',
        options: ['以便', '以免', '未免', '固然'],
        correctIndex: 0,
        explanationVi: '以便 + mục đích tích cực (giúp học giả nước ngoài thuận tiện nghiên cứu sâu hơn).',
        grammarId: 'g-hsk7-06',
      },
      {
        id: 'q-hsk7-09-3',
        promptVi: 'Điền từ thích hợp biểu thị lời nhận xét chê nhẹ:',
        sentenceZh: '仅用单一文化标准去评判全世界的艺术传统，这种做法 ______ 显得过于片面。',
        options: ['未免', '未必', '以便', '鉴于'],
        correctIndex: 0,
        explanationVi: '未免 + 显得过于片面 (e rằng tỏ ra quá phiến diện).',
        grammarId: 'g-hsk7-03',
      },
      {
        id: 'q-hsk7-09-4',
        promptVi: 'Chọn câu dùng đúng 未必:',
        options: [
          '字面完全对等的翻译，在目标语境中未必是最传神的表达。',
          '这种文化误解未必太令人遗憾了。',
          '他未必认真学习了外语，以便出国留学。',
          '因为未必有共识，所以我们达成了一致。',
        ],
        correctIndex: 0,
        explanationVi: '未必 phủ định mềm mại ("chưa chắc đã là cách diễn đạt truyền thần nhất").',
        grammarId: 'g-hsk7-03',
      },
    ],
  },
  {
    id: 'course-hsk7-10',
    level: 7,
    lessonNumber: 10,
    titleZh: '批判思维与公共辩论',
    titlePinyin: 'Pīpàn sīwéi yǔ gōnggòng biànlùn',
    titleVi: 'Tư duy phản biện và tranh biện công cộng',
    summaryVi:
      'Luyện cách phân biệt lập luận, phản biện khách quan và tổng kết bản chất vấn đề qua 固然……但/然而 và 归根结底 / 之所以……是因为…….',
    vocabIds: [
      'hsk30-7-097', // 饱和
      'hsk30-7-194', // 辨认
      'hsk30-7-196', // 辩护
      'hsk30-7-197', // 辩解
      'hsk30-7-269', // 不可思议
      'hsk30-7-390', // 常态
      'hsk30-7-262', // 不假思索
      'hsk30-7-268', // 不可避免
      'hsk30-7-002', // 呵护
      'hsk30-7-027', // 暗地里
    ],
    grammarIds: ['g-hsk7-01', 'g-hsk7-05'],
    dialogue: [
      {
        speaker: '评审主席',
        zh: '在信息高度饱和的舆论场里，观点交锋已成常态，情绪化的争执固然热闹，却很难推动理性进步。',
        pinyin: 'Zài xìnxī gāodù bǎohé de yúlùnchǎng lǐ, guāndiǎn jiāofēng yǐ chéng chángtài, qíngxùhuà de zhēngzhí gùrán rènào, què hěn nán tuīdòng lǐxìng jìnbù.',
        vi: 'Trong không gian dư luận đã bão hòa thông tin, va chạm quan điểm đã thành chuyện thường ngày, tranh cãi cảm tính tuy ồn ào nhưng rất khó thúc đẩy tiến bộ lý trí.',
      },
      {
        speaker: '方辩手',
        zh: '我非常认同。很多公共讨论之所以陷入僵局，是因为发言者不假思索就急于为立场辩护，而不愿倾听对方论据。',
        pinyin: 'Wǒ fēicháng rèntóng. Hěnduō gōnggòng tǎolùn zhīsuǒyǐ xiànrù jiāngjú, shì yīnwèi fāyánzhě bùjiǎ-sīsuǒ jiù jíyú wèi lìchǎng biànhù, ér búyuàn qīngtīng duìfāng lùnjù.',
        vi: 'Tôi hoàn toàn đồng tình. Nhiều cuộc thảo luận công cộng sở dĩ rơi vào bế tắc là vì người phát biểu chẳng buồn suy nghĩ đã vội vàng biện hộ cho lập trường, mà không chịu lắng nghe luận cứ của đối phương.',
      },
      {
        speaker: '评审主席',
        zh: '确实，面对看似不可思议的新观点，分歧是不可避免的，关键在于能否清晰辨认事实与偏见的边界。',
        pinyin: 'Quèshí, miànduì kànsì bùkě-sīyì de xīn guāndiǎn, fēnqí shì bùkě-bìmiǎn de, guānjiàn zàiyú néngfǒu qīngxī biànrèn shìshí yǔ piānjiàn de biānjiè.',
        vi: 'Đúng vậy, trước quan điểm mới tưởng chừng khó tin, bất đồng là điều khó tránh khỏi, mấu chốt là có phân định rõ ranh giới giữa sự thật và định kiến hay không.',
      },
      {
        speaker: '方辩手',
        zh: '批判思维并不是为了挑刺或苍白地辩解，归根结底是为了通过严谨推理逼近更可靠的真相。',
        pinyin: 'Pīpàn sīwéi bìng búshì wèile tiāocì huò cāngbái de biànjiě, guīgēn-jiédǐ shì wèile tōngguò yánjǐn tuīlǐ bījìn gèng kěkào de zhēnxiàng.',
        vi: 'Tư duy phản biện không phải để bới móc hay bào chữa yếu ớt, suy cho cùng là để thông qua suy luận chặt chẽ tiến gần hơn tới chân lý đáng tin cậy.',
      },
      {
        speaker: '评审主席',
        zh: '说得好！社会需要共同呵护理性对话的空间，让公共辩论成为凝聚智慧的桥梁。',
        pinyin: 'Shuō de hǎo! Shèhuì xūyào gòngtóng hēhù lǐxìng duìhuà de kōngjiān, ràng gōnggòng biànlùn chéngwéi níngjù zhìhuì de qiáoliáng.',
        vi: 'Nói hay lắm! Xã hội cần cùng nhau nâng niu không gian đối thoại lý trí, để tranh biện công cộng trở thành nhịp cầu kết nối trí tuệ.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk7-10-1',
        promptVi: 'Điền cặp từ đúng để diễn đạt mối quan hệ kết quả - nguyên nhân sâu xa:',
        sentenceZh: '高质量的公共辩论 ______ 难能可贵，______ 它要求参与者既坚持原则又尊重逻辑。',
        options: ['之所以……是因为……', '固然……然而……', '鉴于……基于……', '与其说……倒不如说……'],
        correctIndex: 0,
        explanationVi: '之所以 + kết quả (đáng quý)，是因为 + nguyên nhân (đòi hỏi vừa giữ nguyên tắc vừa tôn trọng logic).',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-10-2',
        promptVi: 'Hoàn thành câu lập luận cân bằng trong tranh biện:',
        sentenceZh: '流利的口才 ______ 能在辩论赛上加分，______ 缺乏严密逻辑的发言依然站不住脚。',
        options: ['固然……但……', '未免……但……', '归根结底……但……', '以便……但……'],
        correctIndex: 0,
        explanationVi: '固然……但…… thừa nhận lợi thế của tài ăn nói nhưng nhấn mạnh logic mới là nền tảng quyết định.',
        grammarId: 'g-hsk7-01',
      },
      {
        id: 'q-hsk7-10-3',
        promptVi: 'Chọn từ đúng để chốt lại bản chất của tư duy phản biện:',
        sentenceZh: '培养独立判断能力，______ 是为了在海量信息中不被轻易误导。',
        options: ['归根结底', '之所以', '未免', '固然'],
        correctIndex: 0,
        explanationVi: '归根结底 (suy cho cùng) chốt lại mục đích cốt lõi.',
        grammarId: 'g-hsk7-05',
      },
      {
        id: 'q-hsk7-10-4',
        promptVi: 'Câu "质疑精神固然重要，然而没有证据的盲目否定同样不可取" có cấu trúc lập luận như thế nào?',
        options: [
          'Thừa nhận giá trị của tinh thần hoài nghi, rồi phản biện việc phủ định mù quáng không bằng chứng.',
          'Phủ nhận hoàn toàn tinh thần hoài nghi.',
          'Khuyến khích phủ định mọi thứ dù không có bằng chứng.',
          'Nêu nguyên nhân tại sao người ta hay hoài nghi.',
        ],
        correctIndex: 0,
        explanationVi: '固然 thừa nhận mặt đúng, 然而 chuyển ý chỉ ra giới hạn cần tránh.',
        grammarId: 'g-hsk7-01',
      },
    ],
  },
  // =========================================================================
  // HSK 8 — 10 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 8)
  // =========================================================================
  {
    id: 'course-hsk8-01',
    level: 8,
    lessonNumber: 1,
    titleZh: '实证研究与学术评议',
    titlePinyin: 'Shízhèng yánjiū yǔ xuéshù píngyì',
    titleVi: 'Nghiên cứu thực chứng và bình duyệt học thuật',
    summaryVi:
      'Trao đổi về giả thuyết, lập luận thực chứng và bình duyệt đồng cấp qua 诚然……但是…… và 并非 / 无非.',
    vocabIds: [
      'hsk30-8-860', // 论证
      'hsk30-8-031', // 纪实
      'hsk30-8-062', // 假定
      'hsk30-8-064', // 假设
      'hsk30-8-065', // 假使
      'hsk30-8-014', // 集结
      'hsk30-8-027', // 纪录片
      'hsk30-8-028', // 纪念碑
      'hsk30-8-029', // 纪念馆
      'hsk30-8-030', // 纪念日
    ],
    grammarIds: ['g-hsk8-01', 'g-hsk8-04'],
    dialogue: [
      {
        speaker: '评审专家',
        zh: '诚然，这篇论文集结了大量珍贵的田野纪实资料；但是，核心论证部分依然建立在未经检验的假设之上。',
        pinyin: 'Chéngrán, zhè piān lùnwén jíjiéle dàliàng zhēnguì de tiányě jìshí zīliào; dànshì, héxīn lùnzhèng bùfen yīrán jiànlì zài wèijīng jiǎnyàn de jiǎshè zhīshàng.',
        vi: 'Quả thật, bài luận văn này đã tập hợp lượng lớn tư liệu thực địa quý giá; tuy nhiên, phần lập luận cốt lõi vẫn đặt trên giả thuyết chưa được kiểm chứng.',
      },
      {
        speaker: '梁博士',
        zh: '您指出的问题切中要害。同行评议的严苛要求并非刻意刁难作者，而是为了守住学术研究的公信力。',
        pinyin: 'Nín zhǐchū de wèntí qièzhòng-yàohài. Tóngháng píngyì de yánkē yāoqiú bìngfēi kèyì diāonàn zuòzhě, érshì wèile shǒuzhù xuéshù yánjiū de gōngxìnlì.',
        vi: 'Vấn đề thầy chỉ ra rất trúng trọng tâm. Yêu cầu khắt khe của bình duyệt đồng cấp không hề cố ý làm khó tác giả, mà nhằm giữ vững uy tín nghiên cứu học thuật.',
      },
      {
        speaker: '评审专家',
        zh: '没错。假使你在第二章先假定两种对照模型，再对比不同纪念馆的历史档案，结论就会扎实得多。',
        pinyin: 'Méicuò. Jiǎshǐ nǐ zài dì’èr zhāng xiān jiǎdìng liǎng zhǒng duìzhào móxíng, zài duìbǐ bùtóng jìniànguǎn de lìshǐ dàng’àn, jiélùn jiù huì zhāshi de duō.',
        vi: 'Đúng vậy. Giả sử ở chương hai cậu đặt trước hai mô hình đối chiếu, rồi so sánh hồ sơ lịch sử của các nhà tưởng niệm khác nhau, kết luận sẽ vững chắc hơn nhiều.',
      },
      {
        speaker: '梁博士',
        zh: '其实我当初犹豫要不要删掉纪录片访谈章节，无非是担心篇幅超限影响审稿周期。',
        pinyin: 'Qíshí wǒ dāngchū yóuyù yàobuyào shāndiào jìlùpiàn fǎngtán zhāngjié, wúfēi shì dānxīn piānfu chāoxiàn yǐngxiǎng shěngǎo zhōuqī.',
        vi: 'Thực ra ban đầu em do dự có nên lược bỏ chương phỏng vấn phim tài liệu hay không, chẳng qua chỉ lo dung lượng vượt chuẩn ảnh hưởng chu kỳ duyệt bài.',
      },
      {
        speaker: '评审专家',
        zh: '好研究从不怕多花时间打磨，把论据链条补齐后，这篇稿件完全具备发表在顶级期刊的水准。',
        pinyin: 'Hǎo yánjiū cóng búpà duō huā shíjiān dǎmó, bǎ lùnjù liàntiáo bǔqí hòu, zhè piān gǎojiàn wánquán jùbèi fābiǎo zài dǐngjí qīkān de shuǐzhǔn.',
        vi: 'Nghiên cứu tốt chưa bao giờ ngại bỏ thêm thời gian mài giũa, bổ sung đủ chuỗi luận cứ xong, bài viết này hoàn toàn đạt tầm đăng trên tạp chí hàng đầu.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-01-1',
        promptVi: 'Điền cặp từ phù hợp để tạo lập luận thừa nhận - phản biện trang trọng:',
        sentenceZh: '______，田野调查耗费了巨大精力；______，若缺乏严谨的统计论证，仍难以得出普适结论。',
        options: ['诚然……但是……', '无非……但是……', '倘若……但是……', '殊不知……但是……'],
        correctIndex: 0,
        explanationVi: '诚然，A；但是 / 然而，B là khung biện luận học thuật trang trọng bậc cao.',
        grammarId: 'g-hsk8-01',
      },
      {
        id: 'q-hsk8-01-2',
        promptVi: 'Hoàn thành câu phủ định biện chứng:',
        sentenceZh: '科学假设的价值 ______ 在于立刻被证实，______ 在于为后续实验提供可检验的方向。',
        options: ['并非……而是……', '诚然……而是……', '无非……而是……', '况且……而是……'],
        correctIndex: 0,
        explanationVi: '并非 A，而是 B (hoàn toàn không phải A, mà chính là B).',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-01-3',
        promptVi: 'Phó từ 无非 trong câu "学术争鸣的最终目的，无非是越辩越明、逼近真理" biểu thị điều gì?',
        options: [
          'Chẳng qua chỉ là (thu gọn bản chất vấn đề về một điểm đơn giản, cốt lõi)',
          'Hoàn toàn phủ định mục đích của tranh luận',
          'Nhấn mạnh sự bất ngờ trái ngược hoàn toàn',
          'Đặt ra giả thiết trang trọng',
        ],
        correctIndex: 0,
        explanationVi: '无非(是) dùng để rút gọn, chỉ thẳng thực chất đơn giản của sự việc.',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-01-4',
        promptVi: 'So với 固然, phó từ 诚然 trong văn nghị luận mang sắc thái đặc trưng nào?',
        options: [
          'Trang trọng hơn, thường đứng đầu câu có dấu phẩy (诚然，……；但是，……) để tăng sức nặng lập luận.',
          'Chỉ dùng trong khẩu ngữ thân mật hằng ngày.',
          'Không bao giờ đi kèm vế chuyển ngoặt 但是/然而.',
          'Chỉ dùng để phủ định hoàn toàn mệnh đề sau nó.',
        ],
        correctIndex: 0,
        explanationVi: '诚然 (quả thật là vậy) rất giàu tính văn viết, hay đứng đầu câu rồi nối vế phản biện 但是/然而.',
        grammarId: 'g-hsk8-01',
      },
    ],
  },
  {
    id: 'course-hsk8-02',
    level: 8,
    lessonNumber: 2,
    titleZh: '文雅表达与修辞精妙',
    titlePinyin: 'Wényǎ biǎodá yǔ xiūcí jīngmiào',
    titleVi: 'Diễn đạt tao nhã và sự tinh diệu của tu từ',
    summaryVi:
      'Làm chủ thành ngữ cao cấp và phép tu từ sắc bén qua 殊不知 / 岂料 và 相辅相成 / 密不可分.',
    vocabIds: [
      'hsk30-8-026', // 记忆犹新
      'hsk30-8-053', // 家家户户
      'hsk30-8-058', // 家喻户晓
      'hsk30-8-079', // 坚持不懈
      'hsk30-8-093', // 艰苦奋斗
      'hsk30-8-124', // 见钱眼开
      'hsk30-8-125', // 见仁见智
      'hsk30-8-129', // 见义勇为
      'hsk30-8-165', // 交头接耳
      'hsk30-8-204', // 接二连三
    ],
    grammarIds: ['g-hsk8-02', 'g-hsk8-06'],
    dialogue: [
      {
        speaker: '裴主编',
        zh: '许多人以为写好文章只要堆砌家喻户晓的华丽成语就行，殊不知脱离语境的辞藻只会让文字显得空洞。',
        pinyin: 'Xǔduō rén yǐwéi xiěhǎo wénzhāng zhǐyào duīqì jiāyù-hùxiǎo de huálì chéngyǔ jiù xíng, shūbùzhī tuōlí yǔjìng de cízǎo zhǐhuì ràng wénzì xiǎnde kōngdòng.',
        vi: 'Nhiều người tưởng viết văn hay chỉ cần chồng chất các thành ngữ hoa mỹ ai ai cũng biết là xong, nào ngờ ngôn từ tách rời ngữ cảnh chỉ khiến bài viết trở nên sáo rỗng.',
      },
      {
        speaker: '宋编辑',
        zh: '确实如此。在我看来，思想深度与语言修辞相辅相成，二者密不可分。',
        pinyin: 'Quèshí rúcǐ. Zài wǒ kànlái, sīxiǎng shēndù yǔ yǔyán xiūcí xiāngfǔ-xiāngchéng, èrzhě mìbùkěfēn.',
        vi: 'Đúng là như vậy. Theo tôi, chiều sâu tư tưởng và tu từ ngôn ngữ bổ trợ lẫn nhau, hai yếu tố không thể tách rời.',
      },
      {
        speaker: '裴主编',
        zh: '我至今对老前辈那篇歌颂见义勇为、批评见钱眼开的杂文记忆犹新，全文简练有力，直击人心。',
        pinyin: 'Wǒ zhìjīn duì lǎo qiánbèi nà piān gēsòng jiànyì-yǒngwéi, pīpíng jiànqián-yǎnkāi de záwén jìyì-yóuxīn, quánwén jiǎnliàn yǒulì, zhíjī rénxīn.',
        vi: 'Đến nay tôi vẫn nhớ như in bài tạp văn của bậc tiền bối ca ngợi tinh thần thấy nghĩa quên mình, phê phán thói thấy tiền sáng mắt; cả bài ngắn gọn sắc bén, chạm thẳng lòng người.',
      },
      {
        speaker: '宋编辑',
        zh: '当时大家都以为这类严肃评论不会受年轻读者欢迎，岂料发表后好评接二连三，引发了热烈讨论。',
        pinyin: 'Dāngshí dàjiā dōu yǐwéi zhèlèi yánsù pínglùn búhuì shòu niánqīng dúzhě huānyíng, qǐliào fābiǎo hòu hǎopíng jiē’èr-liánsān, yǐnfāle rèliè tǎolùn.',
        vi: 'Hồi đó ai cũng tưởng loại bình luận nghiêm túc này sẽ không được độc giả trẻ đón nhận, nào ngờ sau khi đăng lời khen nối tiếp nhau, tạo ra thảo luận sôi nổi.',
      },
      {
        speaker: '裴主编',
        zh: '写作风格固然可以见仁见智，但好文字离不开长期阅读与坚持不懈打磨的支撑。',
        pinyin: 'Xiězuò fēnggé gùrán kěyǐ jiànrén-jiànzhì, dàn hǎo wénzì líbukāi chángqī yuèdú yǔ jiānchí-búxiè dǎmó de zhīchēng.',
        vi: 'Phong cách viết lách tuy có thể mỗi người một quan điểm, nhưng văn hay không thể thiếu sự nâng đỡ của việc đọc lâu dài và mài giũa bền bỉ.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-02-1',
        promptVi: 'Điền từ thích hợp để đảo ngược nhận thức sai lầm trước đó:',
        sentenceZh: '不少人以为省略标点显得洒脱，______ 这种做法会严重破坏句子的节奏与逻辑。',
        options: ['殊不知', '诚然', '无非', '倘若'],
        correctIndex: 0,
        explanationVi: '殊不知 (nào có biết đâu / không ngờ rằng) lật ngược mạnh suy nghĩ chủ quan ở vế trước.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-02-2',
        promptVi: 'Hoàn thành câu diễn tả quan hệ tương hỗ không thể tách rời:',
        sentenceZh: '精准的用词与严密的结构 ______，共同决定了高级汉语写作的表达力。',
        options: ['相辅相成', '殊不知', '岂料', '见仁见智'],
        correctIndex: 0,
        explanationVi: 'A 与 B 相辅相成 (A và B bổ trợ, làm hoàn thiện lẫn nhau).',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-02-3',
        promptVi: 'Chọn câu dùng đúng 岂料:',
        options: [
          '我们本以为这场辩论会平淡收场，岂料最后十分钟双方交锋精彩纷呈。',
          '他平时坚持不懈地练习写作，岂料如愿获得了一等奖。',
          '岂料语言与文化密不可分，我们要认真学习。',
          '我岂料明天一定会下大雨。',
        ],
        correctIndex: 0,
        explanationVi: '岂料 (nào ngờ đâu) dùng khi kết quả thực tế xảy ra hoàn toàn bất ngờ, trái với dự đoán trước đó.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-02-4',
        promptVi: 'Cụm từ 密不可分 và 相辅相成 khác nhau ở điểm tinh tế nào?',
        options: [
          '密不可分 nhấn mạnh hai yếu tố gắn bó chặt chẽ không thể tách rời; 相辅相成 nhấn mạnh hai yếu tố hỗ trợ, thúc đẩy nhau cùng phát triển.',
          '密不可分 chỉ dùng cho người, 相辅相成 chỉ dùng cho vật.',
          '相辅相成 mang nghĩa tiêu cực, 密不可分 mang nghĩa tích cực.',
          'Hai thành ngữ hoàn toàn trái nghĩa nhau.',
        ],
        correctIndex: 0,
        explanationVi: 'Nắm đúng sắc thái giúp dùng chính xác trong bài luận HSK 8–9.',
        grammarId: 'g-hsk8-06',
      },
    ],
  },
  {
    id: 'course-hsk8-03',
    level: 8,
    lessonNumber: 3,
    titleZh: '货币政策与数字金融',
    titlePinyin: 'Huòbì zhèngcè yǔ shùzì jīnróng',
    titleVi: 'Chính sách tiền tệ và tài chính số',
    summaryVi:
      'Phân tích huy động vốn, kinh tế thị trường và rủi ro tín dụng qua 况且 / 更何况 và 倘若 / 假使……则…….',
    vocabIds: [
      'hsk30-8-017', // 集资
      'hsk30-8-206', // 接济
      'hsk30-8-1828', // 市场经济
      'hsk30-8-007', // 急需
      'hsk30-8-013', // 集会
      'hsk30-8-015', // 集邮
      'hsk30-8-016', // 集装箱
      'hsk30-8-019', // 几率
      'hsk30-8-122', // 简易
      'hsk30-8-157', // 交集
    ],
    grammarIds: ['g-hsk8-03', 'g-hsk8-05'],
    dialogue: [
      {
        speaker: '董行长',
        zh: '在现代市场经济体系中，中小微企业急需高效融资渠道，况且跨境电商与集装箱贸易对实时结算的要求越来越高。',
        pinyin: 'Zài xiàndài shìchǎng jīngjì tǐxì zhōng, zhōngxiǎowēi qǐyè jíxū gāoxiào róngzī qúdào, kuàngqiě kuàjìng diànshāng yǔ jízhuāngxiāng màoyì duì shíshí jiésuàn de yāoqiú yuèláiyuè gāo.',
        vi: 'Trong hệ thống kinh tế thị trường hiện đại, doanh nghiệp vừa và nhỏ rất cần kênh huy động vốn hiệu quả, huống hồ thương mại điện tử xuyên biên giới và vận tải container ngày càng đòi hỏi thanh toán tức thời.',
      },
      {
        speaker: '章经济师',
        zh: '没错，数字支付虽然操作简易，但倘若监管规则滞后于金融创新，则非法集资与欺诈风险的几率必然上升。',
        pinyin: 'Méicuò, shùzì zhīfù suīrán cāozuò jiǎnyì, dàn tǎngruò jiānguǎn guīzé zhìhòu yú jīnróng chuàngxīn, zé fēifǎ jízī yǔ qīzhà fēngxiǎn de jīlǜ bìrán shàngshēng.',
        vi: 'Đúng thế, thanh toán số tuy thao tác đơn giản, nhưng giả sử quy định giám sát tụt hậu so với đổi mới tài chính, thì xác suất rủi ro huy động vốn trái phép và lừa đảo tất yếu tăng cao.',
      },
      {
        speaker: '董行长',
        zh: '正是如此。大型商业银行尚且需要严格压力测试，更何况抗风险能力薄弱的新兴互联网金融平台呢？',
        pinyin: 'Zhèngshì rúcǐ. Dàxíng shāngyè yínháng shàngqiě xūyào yángé yālì cèshì, gèng hékuàng kàngfēngxiǎn nénglì bóruò de xīnxīng hùliánwǎng jīnróng píngtái ne?',
        vi: 'Chính xác là vậy. Ngân hàng thương mại lớn còn phải kiểm tra sức chịu đựng nghiêm ngặt, huống chi các nền tảng tài chính Internet mới nổi vốn có năng lực chống chịu rủi ro mỏng manh?',
      },
      {
        speaker: '章经济师',
        zh: '假使央行数字货币能够与实体供应链找到更紧密的交集，则资金流向将更加透明可控。',
        pinyin: 'Jiǎshǐ yāngháng shùzì huòbì nénggòu yǔ shítǐ gōngyìngliàn zhǎodào gèng jǐnmì de jiāojí, zé zījīn liúxiàng jiāng gèngjiā tòumíng kěkòng.',
        vi: 'Giả sử tiền kỹ thuật số ngân hàng trung ương có thể tìm được giao điểm chặt chẽ hơn với chuỗi cung ứng thực, thì dòng chảy vốn sẽ minh bạch và dễ kiểm soát hơn nhiều.',
      },
      {
        speaker: '董行长',
        zh: '对，普惠金融不是单向接济，而是通过健全机制激发实体经济的内生动力。',
        pinyin: 'Duì, pǔhuì jīnróng búshì dānxiàng jiējì, érshì tōngguò jiànquán jīzhì jīfā shítǐ jīngjì de nèishēng dònglì.',
        vi: 'Đúng vậy, tài chính toàn diện không phải là cứu trợ một chiều, mà là khơi dậy động lực nội sinh của nền kinh tế thực thông qua cơ chế lành mạnh.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-03-1',
        promptVi: 'Điền cặp từ giả định trang trọng trong văn nghị luận kinh tế:',
        sentenceZh: '______ 长期维持超低利率而不注重结构改革，______ 容易催生严重的资产泡沫。',
        options: ['倘若……则……', '况且……则……', '诚然……则……', '无非……则……'],
        correctIndex: 0,
        explanationVi: '倘若 / 假使 + giả thiết，则 / 便 + kết quả suy ra là cấu trúc giả định trang trọng đặc trưng HSK 8.',
        grammarId: 'g-hsk8-05',
      },
      {
        id: 'q-hsk8-03-2',
        promptVi: 'Chọn từ bổ sung lý do mạnh mẽ hơn cho nhận định trước:',
        sentenceZh: '这笔高息理财项目缺乏抵押保障，______ 发行机构连基本资质都查不到，千万不能轻信。',
        options: ['况且', '倘若', '殊不知', '并非'],
        correctIndex: 0,
        explanationVi: '况且 (huống hồ / hơn nữa) bổ sung thêm một lý do thuyết phục mạnh hơn để củng cố kết luận.',
        grammarId: 'g-hsk8-03',
      },
      {
        id: 'q-hsk8-03-3',
        promptVi: 'Phân biệt nhanh 况且 và 更何况:',
        options: [
          '况且 bổ sung thêm lý do mới củng cố lập luận; 更何况 đẩy mạnh so sánh tăng tiến (thường dùng câu hỏi tu từ cuối câu với 呢？).',
          '况且 chỉ dùng trong câu hỏi, 更何况 chỉ dùng trong câu trần thuật.',
          'Hai từ trái nghĩa nhau.',
          '更何况 chỉ đứng đầu câu không cần vế trước.',
        ],
        correctIndex: 0,
        explanationVi: 'Lý do 1，况且 + lý do 2; A còn..., 更何况 B (呢)？',
        grammarId: 'g-hsk8-03',
      },
      {
        id: 'q-hsk8-03-4',
        promptVi: 'Hoàn thành câu: "专业机构尚且难以准确预测短期汇率走势，______ 缺乏经验的普通投资者呢？"',
        options: ['更何况', '倘若', '无非', '殊不知'],
        correctIndex: 0,
        explanationVi: '尚且……，更何况……呢？ nhấn mạnh tính tăng tiến cực mạnh.',
        grammarId: 'g-hsk8-03',
      },
    ],
  },
  {
    id: 'course-hsk8-04',
    level: 8,
    lessonNumber: 4,
    titleZh: '古典诗词与意境审美',
    titlePinyin: 'Gǔdiǎn shīcí yǔ yìjìng shěnměi',
    titleVi: 'Thơ ca cổ điển và mỹ học ý cảnh',
    summaryVi:
      'Thưởng thức nghệ thuật miêu tả, giám thưởng thi ca và mối quan hệ giữa tình và cảnh qua 诚然……但是…… và 相辅相成 / 密不可分.',
    vocabIds: [
      'hsk30-8-139', // 鉴别
      'hsk30-8-140', // 鉴赏
      'hsk30-8-148', // 讲学
      'hsk30-8-989', // 描绘
      'hsk30-8-1739', // 审美
      'hsk30-8-052', // 家伙
      'hsk30-8-054', // 家教
      'hsk30-8-055', // 家境
      'hsk30-8-056', // 家禽
      'hsk30-8-057', // 家用
    ],
    grammarIds: ['g-hsk8-01', 'g-hsk8-06'],
    dialogue: [
      {
        speaker: '顾教授',
        zh: '我今年在各地高校讲学时发现，古典诗词的鉴赏不仅考验文字功底，更与个人的审美阅历密不可分。',
        pinyin: 'Wǒ jīnnián zài gèdì gāoxiào jiǎngxué shí fāxiàn, gǔdiǎn shīcí de jiànshǎng bùjǐn kǎoyàn wénzì gōngdǐ, gèng yǔ gèrén de shěnměi yuèlì mìbùkěfēn.',
        vi: 'Năm nay đi thỉnh giảng ở các trường đại học, tôi nhận thấy việc thưởng thức thơ từ cổ điển không chỉ thử thách nền tảng ngôn từ mà còn gắn bó khăng khít với trải nghiệm thẩm mỹ của mỗi người.',
      },
      {
        speaker: '苏岚',
        zh: '诚然，熟记格律平仄有助于理解音韵之美；但是，若无法体会诗人描绘的意境，读诗便会流于机械背诵。',
        pinyin: 'Chéngrán, shújì gélǜ píngzè yǒuzhùyú lǐjiě yīnyùn zhī měi; dànshì, ruò wúfǎ tǐhuì shīrén miáohuì de yìjìng, dúshī biàn huì liúyú jīxiè bèisòng.',
        vi: 'Quả thật, thuộc lòng niêm luật bằng trắc giúp hiểu vẻ đẹp âm vận; tuy nhiên, nếu không cảm thụ được ý cảnh thi nhân khắc họa, việc đọc thơ sẽ rơi vào học thuộc máy móc.',
      },
      {
        speaker: '顾教授',
        zh: '说得好！唐宋名篇往往做到情景交融——外在山水景象与内在人生感悟相辅相成，方能百读不厌。',
        pinyin: 'Shuō de hǎo! Táng-Sòng míngpiān wǎngwǎng zuòdào qíngjǐng-jiāoróng — wàizài shānshuǐ jǐngxiàng yǔ nèizài rénshēng gǎnwù xiāngfǔ-xiāngchéng, fāngnéng bǎidú-búyàn.',
        vi: 'Nói hay lắm! Danh tác Đường Tống thường đạt tới cảnh giới tình cảnh giao hòa — cảnh sắc sơn thủy bên ngoài và chiêm nghiệm nhân sinh bên trong bổ trợ lẫn nhau mới có thể đọc trăm lần không chán.',
      },
      {
        speaker: '苏岚',
        zh: '这也和良好的家教熏陶有关。小时候长辈哪怕家境朴素，也会教我们鉴别诗词的高下雅俗。',
        pinyin: 'Zhè yě hé liánghǎo de jiājiào xūntáo yǒuguān. Xiǎoshíhou zhǎngbèi nǎpà jiājìng pǔsù, yě huì jiāo wǒmen jiànbié shīcí de gāoxià yǎsú.',
        vi: 'Điều này cũng liên quan tới nền nếp gia giáo hun đúc. Hồi nhỏ bề trên dù gia cảnh giản dị vẫn dạy chúng em phân biệt sự cao thấp thanh tục của thơ ca.',
      },
      {
        speaker: '顾教授',
        zh: '没错，古典美学离不开代代相传的文化土壤的支撑，它永远是滋养现代人心灵的源头活水。',
        pinyin: 'Méicuò, gǔdiǎn měixué líbukāi dàidài-xiāngchuán de wénhuà tǔrǎng de zhīchēng, tā yǒngyuǎn shì zīyǎng xiàndàirén xīnlíng de yuántóu-huóshuǐ.',
        vi: 'Đúng thế, mỹ học cổ điển không thể tách rời sự nâng đỡ của mảnh đất văn hóa truyền đời, nó mãi là nguồn nước sống nuôi dưỡng tâm hồn người hiện đại.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-04-1',
        promptVi: 'Điền cặp liên từ biện luận trang trọng:',
        sentenceZh: '______，白话新诗打破了格律束缚；______，古典诗词凝练含蓄的意境依然无可替代。',
        options: ['诚然……但是……', '假使……则……', '并非……而是……', '况且……更何况……'],
        correctIndex: 0,
        explanationVi: '诚然 thừa nhận ưu điểm của thơ mới, 但是 khẳng định giá trị không thể thay thế của thơ cổ.',
        grammarId: 'g-hsk8-01',
      },
      {
        id: 'q-hsk8-04-2',
        promptVi: 'Hoàn thành câu về mối liên kết giữa thơ và họa trong mỹ học phương Đông:',
        sentenceZh: '中国传统艺术讲究“诗中有画，画中有诗”，诗歌与绘画历来 ______。',
        options: ['密不可分', '殊不知', '岂料', '无非'],
        correctIndex: 0,
        explanationVi: '诗歌与绘画历来密不可分 (thơ và họa xưa nay gắn bó không thể tách rời).',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-04-3',
        promptVi: 'Điền thành ngữ phù hợp vào chỗ trống:',
        sentenceZh: '精准的意象描写与真挚的情感抒发 ______，共同成就了这首千古绝唱。',
        options: ['相辅相成', '殊不知', '并非', '倘若'],
        correctIndex: 0,
        explanationVi: '相辅相成 nhấn mạnh hai yếu tố hỗ trợ và nâng tầm cho nhau.',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-04-4',
        promptVi: 'Câu nào sử dụng đúng mẫu "离不开……的支撑"?',
        options: [
          '古典诗词的当代传承，离不开中小学美育课程的持续支撑。',
          '我每天离不开喝一杯咖啡的支撑。',
          '离不开天气的支撑，所以我们取消了讲学。',
          '他鉴赏诗词离不开诚然的支撑。',
        ],
        correctIndex: 0,
        explanationVi: '离不开 + nhân tố nền tảng + 的支撑 là cách diễn đạt học thuật rất tự nhiên và chuẩn mực.',
        grammarId: 'g-hsk8-06',
      },
    ],
  },
  {
    id: 'course-hsk8-05',
    level: 8,
    lessonNumber: 5,
    titleZh: '深空探索与科学前沿',
    titlePinyin: 'Shēnkōng tànsuǒ yǔ kēxué qiányán',
    titleVi: 'Khám phá không gian sâu và khoa học tiên phong',
    summaryVi:
      'Thảo luận về năng lượng mới, công nghệ sinh học và nghiên cứu tiên phong qua 殊不知 / 岂料 và 倘若 / 假使……则…….',
    vocabIds: [
      'hsk30-8-035', // 技艺
      'hsk30-8-117', // 简化
      'hsk30-8-1098', // 能源
      'hsk30-8-1366', // 前沿
      'hsk30-8-1756', // 生物
      'hsk30-8-001', // 极少数
      'hsk30-8-068', // 价值观
      'hsk30-8-073', // 架子
      'hsk30-8-081', // 坚实
      'hsk30-8-115', // 简称
    ],
    grammarIds: ['g-hsk8-02', 'g-hsk8-05'],
    dialogue: [
      {
        speaker: '谢院士',
        zh: '大众常以为深空探测与日常生活毫无关系，殊不知许多民用新能源和精密生物材料都源自航天前沿技术的转化。',
        pinyin: 'Dàzhòng cháng yǐwéi shēnkōng tàncè yǔ rìcháng shēnghuó háowú guānxi, shūbùzhī xǔduō mínyòng xīnnéngyuán hé jīngmì shēngwù cáiliào dōu yuánzì hángtiān qiányán jìshù de zhuǎnhuà.',
        vi: 'Công chúng thường tưởng thám hiểm không gian sâu chẳng liên quan gì đến đời sống hằng ngày, nào ngờ rất nhiều năng lượng mới dân dụng và vật liệu sinh học tinh vi đều xuất phát từ chuyển hóa công nghệ hàng không vũ trụ.',
      },
      {
        speaker: '孟研究员',
        zh: '确实如此。倘若一国只看重短期可见的商业回报而轻视基础科研，则在未来的科技竞争中必然失去先机。',
        pinyin: 'Quèshí rúcǐ. Tǎngruò yìguó zhǐ kànzhòng duǎnqī kějiàn de shāngyè huíbào ér qīngshì jīchǔ kēyán, zé zài wèilái de kējì jìngzhēng zhōng bìrán shīqù xiānjī.',
        vi: 'Đúng vậy. Giả sử một quốc gia chỉ coi trọng lợi nhuận thương mại trước mắt mà xem nhẹ nghiên cứu cơ bản, thì trong cuộc đua công nghệ tương lai tất yếu sẽ mất thế tiên phong.',
      },
      {
        speaker: '谢院士',
        zh: '我记得十年前立项时，极少数人看好这套低温推进方案，岂料经过反复简化结构与工艺革新，它竟成了国际标杆。',
        pinyin: 'Wǒ jìde shínián qián lìxiàng shí, jíshǎoshù rén kànhǎo zhè tào dīwēn tuījìn fāng’àn, qǐliào jīngguò fǎnfù jiǎnhuà jiégòu yǔ gōngyì géxīn, tā jìng chéngle guójì biāogān.',
        vi: 'Tôi nhớ mười năm trước khi lập dự án, rất ít người tin tưởng phương án đẩy nhiệt độ thấp này, nào ngờ sau khi liên tục tinh giản kết cấu và đổi mới công nghệ, nó lại trở thành chuẩn mực quốc tế.',
      },
      {
        speaker: '孟研究员',
        zh: '这背后离不开老一辈科学家毫无架子、脚踏实地的科研价值观，也离不开坚实的基础技艺积累。',
        pinyin: 'Zhè bèihòu líbukāi lǎoyíbèi kēxuéjiā háowú jiàzi, jiǎotà-shídì de kēyán jiàzhíguān, yě líbukāi jiānshí de jīchǔ jìyì jīlěi.',
        vi: 'Đằng sau đó không thể thiếu hệ giá trị nghiên cứu khiêm nhường, thiết thực của thế hệ nhà khoa học đi trước, cùng nền tảng kỹ nghệ cơ sở vững chắc.',
      },
      {
        speaker: '谢院士',
        zh: '假使青年一代能把这份好奇与定力传承下去，则人类迈向星辰大海的步伐必将更加稳健。',
        pinyin: 'Jiǎshǐ qīngnián yídài néng bǎ zhè fèn hàoqí yǔ dìnglì chuánchéng xiàqù, zé rénlèi màixiàng xīngchén-dàhǎi de bùfá bìjiāng gèngjiā wěnjiàn.',
        vi: 'Giả sử thế hệ trẻ có thể kế thừa lòng hiếu kỳ và bản lĩnh kiên định ấy, thì bước tiến của nhân loại hướng tới bầu trời sao rộng lớn chắc chắn sẽ càng vững vàng hơn.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-05-1',
        promptVi: 'Điền cặp từ giả thiết trang trọng phù hợp:',
        sentenceZh: '______ 在太空极端辐射环境下能够培育出耐逆作物，______ 人类长期驻留外星将成为可能。',
        options: ['假使……则……', '诚然……则……', '并非……则……', '况且……则……'],
        correctIndex: 0,
        explanationVi: '假使 + giả thiết khoa học，则 + hệ quả suy luận trang trọng.',
        grammarId: 'g-hsk8-05',
      },
      {
        id: 'q-hsk8-05-2',
        promptVi: 'Chọn từ thích hợp để lật ngược ngộ nhận phổ biến:',
        sentenceZh: '许多人以为科学突破全靠灵光一现，______ 每一次飞跃背后都是数年枯燥的重复实验。',
        options: ['殊不知', '倘若', '无非', '相辅相成'],
        correctIndex: 0,
        explanationVi: '殊不知 (nào có hay đâu) bác bỏ suy nghĩ phiến diện bằng sự thật phía sau.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-05-3',
        promptVi: 'Điền từ thích hợp diễn tả diễn biến bất ngờ ngoài dự liệu:',
        sentenceZh: '探测器着陆前通信一度中断，大家心急如焚，______ 三分钟后传回了清晰的全景影像。',
        options: ['岂料', '诚然', '况且', '并非'],
        correctIndex: 0,
        explanationVi: '岂料 (nào ngờ đâu) diễn tả tình huống đảo ngược đầy bất ngờ.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-05-4',
        promptVi: 'Vế sau của 倘若 / 假使 thường đi với từ nào trong văn viết HSK 8?',
        options: ['则 hoặc 便', '但是 hoặc 然而', '而是 hoặc 无非', '更何况 hoặc 况且'],
        correctIndex: 0,
        explanationVi: '倘若 / 假使……，则 / 便…… là khung câu điều kiện giả định chuẩn văn viết.',
        grammarId: 'g-hsk8-05',
      },
    ],
  },
  {
    id: 'course-hsk8-06',
    level: 8,
    lessonNumber: 6,
    titleZh: '制度创新与社会治理',
    titlePinyin: 'Zhìdù chuàngxīn yǔ shèhuì zhìlǐ',
    titleVi: 'Đổi mới thể chế và quản trị xã hội',
    summaryVi:
      'Phân tích cơ chế giám sát, hiệu lực chính sách và quản trị công qua 况且 / 更何况 và 并非 / 无非.',
    vocabIds: [
      'hsk30-8-022', // 计策
      'hsk30-8-101', // 监察
      'hsk30-8-102', // 监管
      'hsk30-8-104', // 监控
      'hsk30-8-128', // 见效
      'hsk30-8-023', // 计较
      'hsk30-8-024', // 计时
      'hsk30-8-059', // 家政
      'hsk30-8-103', // 监护
      'hsk30-8-105', // 监视
    ],
    grammarIds: ['g-hsk8-03', 'g-hsk8-04'],
    dialogue: [
      {
        speaker: '卢司长',
        zh: '完善社会监管体系并非为了层层设卡、束缚市场活力，而是为了划清规则底线，让守法者更安心。',
        pinyin: 'Wánshàn shèhuì jiānguǎn tǐxì bìngfēi wèile céngcéng shèkǎ, shùfù shìchǎng huólì, érshì wèile huàqīng guīzé dǐxiàn, ràng shǒufǎzhě gèng ānxīn.',
        vi: 'Hoàn thiện hệ thống giám sát xã hội không hề nhằm đặt thêm rào cản trói buộc sức sống thị trường, mà nhằm vạch rõ ranh giới quy tắc để người tuân thủ pháp luật an tâm hơn.',
      },
      {
        speaker: '蔡调研员',
        zh: '完全同意。况且现代城市治理点多面广，光靠传统人工监察很难及时发现隐患，必须借助智能监控与公开透明机制。',
        pinyin: 'Wánquán tóngyì. Kuàngqiě xiàndài chéngshì zhìlǐ diǎnduō-miànguǎng, guāng kào chuántǒng réngōng jiānchá hěn nán jíshí fāxiàn yǐnhuàn, bìxū jièzhù zhìnéng jiānkòng yǔ gōngkāi tòumíng jīzhì.',
        vi: 'Hoàn toàn đồng ý. Hơn nữa quản trị đô thị hiện đại trải rộng nhiều điểm, chỉ dựa vào thanh tra thủ công truyền thống rất khó phát hiện kịp thời rủi ro, bắt buộc phải nhờ giám sát thông minh và cơ chế công khai minh bạch.',
      },
      {
        speaker: '卢司长',
        zh: '比如家政服务和未成年人监护领域，以前投诉多、整改慢，无非是责任归属不够明晰。',
        pinyin: 'Bǐrú jiāzhèng fúwù hé wèichéngniánrén jiānhù lǐngyù, yǐqián tóusù duō, zhěnggǎi màn, wúfēi shì zérèn guīshǔ búgòu míngxī.',
        vi: 'Chẳng hạn lĩnh vực dịch vụ gia đình và giám hộ trẻ vị thành niên, trước đây khiếu nại nhiều, khắc phục chậm, chẳng qua là do phân định trách nhiệm chưa đủ rõ ràng.',
      },
      {
        speaker: '蔡调研员',
        zh: '确实。单个部门都尚且难以协调所有资源，更何况涉及跨区域联动的复杂民生难题呢？',
        pinyin: 'Quèshí. Dāngè bùmén dōu shàngqiě nányǐ xiétiáo suǒyǒu zīyuán, gèng hékuàng shèjí kuàqūyù liándòng de fùzá mínshēng nántí ne?',
        vi: 'Đúng thế. Một cơ quan đơn lẻ còn khó điều phối hết mọi nguồn lực, huống chi những bài toán dân sinh phức tạp liên quan phối hợp liên vùng?',
      },
      {
        speaker: '卢司长',
        zh: '所以这次制度创新不计较一时一地的短期政绩，而要看长效机制能不能真正见效于民。',
        pinyin: 'Suǒyǐ zhè cì zhìdù chuàngxīn bú jìjiào yìshí-yídì de duǎnqī zhèngjì, ér yào kàn chángxiào jīzhì néngbunéng zhēnzhèng jiànxiào yú mín.',
        vi: 'Vì thế đợt đổi mới thể chế này không so đo thành tích ngắn hạn nhất thời, mà phải xem cơ chế dài hạn có thực sự phát huy hiệu quả với người dân hay không.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-06-1',
        promptVi: 'Điền cặp từ phủ định biện chứng chuẩn xác:',
        sentenceZh: '政务公开 ______ 形式主义的表面文章，______ 倒逼行政效能提升的关键抓手。',
        options: ['并非……而是……', '况且……而是……', '倘若……而是……', '殊不知……而是……'],
        correctIndex: 0,
        explanationVi: '并非 A，而是 B bác bỏ cách hiểu sai và khẳng định bản chất thực sự.',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-06-2',
        promptVi: 'Hoàn thành câu rút gọn nguyên nhân cốt lõi bằng 无非:',
        sentenceZh: '部分基层政策难以落地见效，原因 ______ 是缺乏配套资金与有效监管。',
        options: ['无非', '岂料', '诚然', '假使'],
        correctIndex: 0,
        explanationVi: '原因无非是…… (nguyên nhân chẳng qua chỉ là...) chỉ thẳng thực chất đơn giản.',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-06-3',
        promptVi: 'Chọn từ bổ sung lý do tăng cường lập luận:',
        sentenceZh: '这项改革方案已经过三轮试点验证，______ 获得了超过八成居民的支持，完全可以稳步推广。',
        options: ['况且', '殊不知', '并非', '无非'],
        correctIndex: 0,
        explanationVi: '况且 đưa thêm lý do thứ hai thuyết phục mạnh hơn để khẳng định tính khả thi.',
        grammarId: 'g-hsk8-03',
      },
      {
        id: 'q-hsk8-06-4',
        promptVi: 'Điền từ đúng để tạo câu so sánh tăng tiến:',
        sentenceZh: '制定一部地方条例尚且需要广泛听证，______ 事关全国民众切身利益的基本法律呢？',
        options: ['更何况', '无非', '倘若', '诚然'],
        correctIndex: 0,
        explanationVi: '尚且……，更何况……呢？ nhấn mạnh mức độ quan trọng vượt trội của luật cơ bản.',
        grammarId: 'g-hsk8-03',
      },
    ],
  },
  {
    id: 'course-hsk8-07',
    level: 8,
    lessonNumber: 7,
    titleZh: '算法公平与数字伦理',
    titlePinyin: 'Suànfǎ gōngpíng yǔ shùzì lúnlǐ',
    titleVi: 'Công bằng thuật toán và đạo đức số',
    summaryVi:
      'Bàn về đạo đức nghề nghiệp, quyền lợi người dùng và điều chỉnh thiên kiến thuật toán qua 诚然……但是…… và 况且 / 更何况.',
    vocabIds: [
      'hsk30-8-184', // 矫正
      'hsk30-8-324', // 精益求精
      'hsk30-8-347', // 敬业
      'hsk30-8-853', // 伦理
      'hsk30-8-1503', // 权益
      'hsk30-8-1545', // 人文
      'hsk30-8-067', // 价位
      'hsk30-8-083', // 坚信
      'hsk30-8-098', // 兼任
      'hsk30-8-120', // 简体字
    ],
    grammarIds: ['g-hsk8-01', 'g-hsk8-03'],
    dialogue: [
      {
        speaker: '潘教授',
        zh: '诚然，大数据定价模型能够根据供需自动调节价位；但是，一旦出现“大数据杀熟”，便严重侵害了消费者的合法权益。',
        pinyin: 'Chéngrán, dàshùjù dìngjià móxíng nénggòu gēnjù gōngxū zìdòng tiáojié jiàwèi; dànshì, yídàn chūxiàn "dàshùjù shāshú", biàn yánzhòng qīnhàile xiāofèizhě de héfǎ quányì.',
        vi: 'Quả thật, mô hình định giá dữ liệu lớn có thể tự điều chỉnh mức giá theo cung cầu; nhưng một khi xảy ra tình trạng "ép giá khách quen", nó sẽ xâm hại nghiêm trọng quyền lợi hợp pháp của người tiêu dùng.',
      },
      {
        speaker: '许架构师',
        zh: '我深表认同。况且算法本身由人类训练而成，如果原始数据暗含偏见，模型就会不断放大这种不公。',
        pinyin: 'Wǒ shēnbiǎo rèntóng. Kuàngqiě suànfǎ běnshēn yóu rénlèi xùnliàn érchéng, rúguǒ yuánshǐ shùjù ànhán piānjiàn, móxíng jiù huì búduàn fàngdà zhè zhǒng bùgōng.',
        vi: 'Tôi hoàn toàn đồng tình. Huống hồ bản thân thuật toán do con người huấn luyện, nếu dữ liệu gốc ẩn chứa thiên kiến thì mô hình sẽ liên tục khuếch đại sự bất công đó.',
      },
      {
        speaker: '潘教授',
        zh: '所以我们在技术追求精益求精的同时，必须及时矫正算法偏差，不能把冰冷的效率凌驾于人文关怀之上。',
        pinyin: 'Suǒyǐ wǒmen zài jìshù zhuīqiú jīngyì-qiújīng de tóngshí, bìxū jíshí jiǎozhèng suànfǎ piānchā, bùnéng bǎ bīnglěng de xiàolǜ língjià yú rénwén guānhuái zhīshàng.',
        vi: 'Vì thế trong khi theo đuổi sự tinh xảo về kỹ thuật, chúng ta phải kịp thời hiệu chỉnh sai lệch thuật toán, không thể đặt hiệu suất lạnh lùng lên trên sự quan tâm nhân văn.',
      },
      {
        speaker: '许架构师',
        zh: '确实，普通商品交易尚且讲究童叟无欺，更何况深刻影响医疗、招聘与信贷决策的智能算法呢？',
        pinyin: 'Quèshí, pǔtōng shāngpǐn jiāoyì shàngqiě jiǎngjiu tóngsǒu-wúqī, gèng hékuàng shēnkè yǐngxiǎng yīliáo, zhāopìn yǔ xìndài juécè de zhìnéng suànfǎ ne?',
        vi: 'Đúng vậy, giao dịch hàng hóa bình thường còn đề cao sự trung thực không lừa dối, huống chi thuật toán thông minh ảnh hưởng sâu sắc tới quyết định y tế, tuyển dụng và tín dụng?',
      },
      {
        speaker: '潘教授',
        zh: '我坚信，只有敬业的工程师兼任起伦理守门人的角色，数字时代才能真正走向公平与善治。',
        pinyin: 'Wǒ jiānxìn, zhǐyǒu jìngyè de gōngchéngshī jiānrèn qǐ lúnlǐ shǒuménrén de juésè, shùzì shídài cáinéng zhēnzhèng zǒuxiàng gōngpíng yǔ shànzhì.',
        vi: 'Tôi tin chắc rằng chỉ khi những kỹ sư tận tâm đồng thời đảm nhận vai trò người gác cổng đạo đức, kỷ nguyên số mới thực sự tiến tới công bằng và thiện trị.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-07-1',
        promptVi: 'Điền cặp từ biện luận trang trọng:',
        sentenceZh: '______，自动化审核极大降低了人工成本；______，涉及个人重大权益的申诉仍需人工复核。',
        options: ['诚然……但是……', '并非……但是……', '假使……但是……', '殊不知……但是……'],
        correctIndex: 0,
        explanationVi: '诚然……；但是…… thừa nhận ưu điểm rồi đưa ra giới hạn đạo đức cần thiết.',
        grammarId: 'g-hsk8-01',
      },
      {
        id: 'q-hsk8-07-2',
        promptVi: 'Hoàn thành câu đẩy mạnh lập luận bằng 况且:',
        sentenceZh: '这项算法审计报告尚未公开关键参数，______ 第三方伦理委员会也未参与评估，难以令人信服。',
        options: ['况且', '岂料', '无非', '倘若'],
        correctIndex: 0,
        explanationVi: '况且 bổ sung lý do thứ hai khiến báo cáo càng khó thuyết phục.',
        grammarId: 'g-hsk8-03',
      },
      {
        id: 'q-hsk8-07-3',
        promptVi: 'Điền từ đúng để tạo câu hỏi tu từ tăng tiến:',
        sentenceZh: '技术专家尚且难以完全解释深度学习黑箱的内部逻辑，______ 毫不知情的普通用户呢？',
        options: ['更何况', '诚然', '无非', '殊不知'],
        correctIndex: 0,
        explanationVi: '尚且……，更何况……呢？ nhấn mạnh khoảng cách nhận thức giữa chuyên gia và người dùng.',
        grammarId: 'g-hsk8-03',
      },
      {
        id: 'q-hsk8-07-4',
        promptVi: 'Câu "诚然，代码本身没有情感；然而，编写代码的人必须怀有人文关怀" nhấn mạnh vế nào?',
        options: [
          'Nhấn mạnh vế sau: người viết mã bắt buộc phải có tinh thần nhân văn.',
          'Nhấn mạnh vế trước: mã nguồn không cần quan tâm đến đạo đức.',
          'Hai vế có trọng lượng hoàn toàn ngang nhau.',
          'Phủ định cả hai vế.',
        ],
        correctIndex: 0,
        explanationVi: 'Trong 诚然……然而……, trọng tâm lập luận luôn nằm ở vế chuyển ngoặt phía sau.',
        grammarId: 'g-hsk8-01',
      },
    ],
  },
  {
    id: 'course-hsk8-08',
    level: 8,
    lessonNumber: 8,
    titleZh: '丝路历史与中外交流',
    titlePinyin: 'Sīlù lìshǐ yǔ Zhōng-Wài jiāoliú',
    titleVi: 'Lịch sử Con đường Tơ lụa và giao lưu Đông - Tây',
    summaryVi:
      'Nhìn lại chặng đường lịch sử, dấu ấn giao thương và giao lưu văn hóa qua 并非 / 无非 và 相辅相成 / 密不可分.',
    vocabIds: [
      'hsk30-8-618', // 来历
      'hsk30-8-701', // 历来
      'hsk30-8-130', // 见证
      'hsk30-8-698', // 历程
      'hsk30-8-699', // 历届
      'hsk30-8-700', // 历经
      'hsk30-8-702', // 历时
      'hsk30-8-110', // 减弱
      'hsk30-8-113', // 检察
      'hsk30-8-123', // 见解
    ],
    grammarIds: ['g-hsk8-04', 'g-hsk8-06'],
    dialogue: [
      {
        speaker: '纪研究员',
        zh: '古代丝绸之路并非一条单一的商道，而是横跨欧亚大陆、连接多元文明的庞大交通网络。',
        pinyin: 'Gǔdài Sīchóu zhī Lù bìngfēi yì tiáo dānyī de shāngdào, érshì héngkuà Ōu-Yà dàlù, liánjiē duōyuán wénmíng de pángdà jiāotōng wǎngluò.',
        vi: 'Con đường Tơ lụa cổ đại không hề là một tuyến buôn bán đơn lẻ, mà là mạng lưới giao thông rộng lớn vắt ngang lục địa Á-Âu, kết nối nhiều nền văn minh.',
      },
      {
        speaker: '舒博士',
        zh: '没错，从敦煌壁画到海上沉船文物，它们历时千年，见证了商贸往来与文化交融密不可分的历史历程。',
        pinyin: 'Méicuò, cóng Dūnhuáng bìhuà dào hǎishàng chénchuán wénwù, tāmen lìshí qiānnián, jiànzhèngle shāngmào wǎnglái yǔ wénhuà jiāoróng mìbùkěfēn de lìshǐ lìchéng.',
        vi: 'Đúng thế, từ bích họa Đôn Hoàng đến cổ vật tàu đắm trên biển, chúng trải dài ngàn năm, chứng kiến hành trình lịch sử nơi giao thương và giao thoa văn hóa gắn bó không thể tách rời.',
      },
      {
        speaker: '纪研究员',
        zh: '陆上丝路与海上丝路在历史上相辅相成，每当某一段路线因战乱通商减弱，另一条通道便承接起交流重任。',
        pinyin: 'Lùshàng Sīlù yǔ hǎishàng Sīlù zài lìshǐ shàng xiāngfǔ-xiāngchéng, měidāng mǒu yíduàn lùxiàn yīn zhànluàn tōngshāng jiǎnruò, lìng yìtiáo tōngdào biàn chéngjiē qǐ jiāoliú zhòngrèn.',
        vi: 'Con đường Tơ lụa trên bộ và trên biển bổ trợ lẫn nhau trong lịch sử, hễ một chặng nào suy giảm vì chiến loạn thì tuyến còn lại đảm nhận trọng trách giao lưu.',
      },
      {
        speaker: '舒博士',
        zh: '如今历届丝路文化论坛上，学者们追溯香料、瓷器与造纸术的来历，无非是希望以史为鉴、启迪当代合作。',
        pinyin: 'Rújīn lìjiè Sīlù wénhuà lùntán shàng, xuézhěmen zhuīsù xiāngliào, cíqì yǔ zàozhǐshù de láilì, wúfēi shì xīwàng yǐshǐwéijiàn, qǐdí dāngdài hézuò.',
        vi: 'Ngày nay tại các kỳ diễn đàn văn hóa Con đường Tơ lụa, các học giả truy tìm nguồn gốc hương liệu, đồ sứ và nghề làm giấy, chẳng qua là mong lấy lịch sử làm gương, khơi mở hợp tác đương đại.',
      },
      {
        speaker: '纪研究员',
        zh: '说得好！你对中外文明历经沧桑依然互学互鉴的见解非常深刻，很有启发意义。',
        pinyin: 'Shuō de hǎo! Nǐ duì Zhōng-Wài wénmíng lìjīng cāngsāng yīrán hùxué-hùjiàn de jiànjiě fēicháng shēnkè, hěn yǒu qǐfā yìyì.',
        vi: 'Nói hay lắm! Nhận định của cô về việc văn minh Đông Tây trải qua bao thăng trầm vẫn học hỏi lẫn nhau rất sâu sắc, giàu ý nghĩa gợi mở.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-08-1',
        promptVi: 'Điền cặp từ phủ định biện chứng:',
        sentenceZh: '古代海上贸易的繁荣 ______ 偶然现象，______ 造船技术进步与开放政策共同作用的结果。',
        options: ['并非……而是……', '诚然……而是……', '倘若……而是……', '况且……而是……'],
        correctIndex: 0,
        explanationVi: '并非 A，而是 B bác bỏ tính ngẫu nhiên và khẳng định nguyên nhân thực chất.',
        grammarId: 'g-hsk8-04',
      },
      {
        id: 'q-hsk8-08-2',
        promptVi: 'Hoàn thành câu diễn tả mối quan hệ gắn bó khăng khít:',
        sentenceZh: '纵观丝路发展史，经济互利与文化互信历来 ______，缺一不可。',
        options: ['密不可分', '殊不知', '岂料', '无非'],
        correctIndex: 0,
        explanationVi: '密不可分 (không thể tách rời) kết hợp rất tự nhiên với 缺一不可.',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-08-3',
        promptVi: 'Điền thành ngữ chỉ sự hỗ trợ hai chiều:',
        sentenceZh: '官方使节往来与民间商队贸易 ______，共同维系了丝绸之路数百年的繁荣。',
        options: ['相辅相成', '见仁见智', '接二连三', '半途而废'],
        correctIndex: 0,
        explanationVi: '相辅相成 diễn tả hoạt động ngoại giao chính thức và thương nhân dân gian nâng đỡ lẫn nhau.',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-08-4',
        promptVi: 'Câu "考证这件出土文物的来历，无非是为了还原当时中外交流的真实图景" dùng 无非 với nghĩa gì?',
        options: [
          'Chẳng qua chỉ là (chốt lại mục đích thực chất, đơn giản nhất của việc khảo chứng)',
          'Hoàn toàn không thể khảo chứng được nguồn gốc cổ vật',
          'Nào ngờ đâu cổ vật này có nguồn gốc từ nước ngoài',
          'Giả sử cổ vật này được khai quật ở Con đường Tơ lụa',
        ],
        correctIndex: 0,
        explanationVi: '无非是为了…… (chẳng qua chỉ nhằm mục đích...).',
        grammarId: 'g-hsk8-04',
      },
    ],
  },
  {
    id: 'course-hsk8-09',
    level: 8,
    lessonNumber: 9,
    titleZh: '文化外交与国际传播',
    titlePinyin: 'Wénhuà wàijiāo yǔ guójì chuánbō',
    titleVi: 'Ngoại giao văn hóa và truyền thông quốc tế',
    summaryVi:
      'Bàn về thiết lập quan hệ ngoại giao, giao thoa tư tưởng và năng lực truyền thông xuyên quốc gia qua 殊不知 / 岂料 và 倘若 / 假使……则…….',
    vocabIds: [
      'hsk30-8-099', // 兼容
      'hsk30-8-126', // 见识
      'hsk30-8-131', // 建交
      'hsk30-8-155', // 交锋
      'hsk30-8-097', // 兼顾
      'hsk30-8-100', // 兼职
      'hsk30-8-127', // 见外
      'hsk30-8-132', // 建树
      'hsk30-8-133', // 建筑师
      'hsk30-8-134', // 建筑物
    ],
    grammarIds: ['g-hsk8-02', 'g-hsk8-05'],
    dialogue: [
      {
        speaker: '严参赞',
        zh: '今年是两国建交五十周年。很多人以为文化外交只是办几场演出，殊不知潜移默化的民间交流才最具穿透力。',
        pinyin: 'Jīnnián shì liǎngguó jiànjiāo wǔshí zhōunián. Hěnduō rén yǐwéi wénhuà wàijiāo zhǐshì bàn jǐ chǎng yǎnchū, shūbùzhī qiányí-mòhuà de mínjiān jiāoliú cái zuì jù chuāntòulì.',
        vi: 'Năm nay kỷ niệm 50 năm hai nước thiết lập quan hệ ngoại giao. Nhiều người tưởng ngoại giao văn hóa chỉ là tổ chức vài buổi biểu diễn, nào ngờ giao lưu nhân dân thấm dần theo năm tháng mới có sức lan tỏa mạnh nhất.',
      },
      {
        speaker: '康导演',
        zh: '深有同感！倘若国际传播只顾自说自话而不兼顾海外受众的审美习惯，则再宏大的题材也难以引发共鸣。',
        pinyin: 'Shēnyǒutónggǎn! Tǎngruò guójì chuánbō zhǐgù zìshuō-zìhuà ér bù jiāngù hǎiwài shòuzhòng de shěnměi xíguàn, zé zài hóngdà de tícái yě nányǐ yǐnfā gòngmíng.',
        vi: 'Rất đồng cảm! Giả sử truyền thông quốc tế chỉ mải tự nói tự nghe mà không tính đến thói quen thẩm mỹ của khán giả nước ngoài, thì đề tài hoành tráng đến đâu cũng khó tạo đồng cảm.',
      },
      {
        speaker: '严参赞',
        zh: '去年我们邀请两国年轻建筑师合作改造历史建筑物，原以为设计理念会激烈交锋，岂料双方碰撞出极其惊艳的兼容方案。',
        pinyin: 'Qùnián wǒmen yāoqǐng liǎngguó niánqīng jiànzhùshī hézuò gǎizào lìshǐ jiànzhùwù, yuán yǐwéi shèjì lǐniàn huì jīliè jiāofēng, qǐliào shuāngfāng pèngzhuàng chū jíqí jīngyàn de jiānróng fāng’àn.',
        vi: 'Năm ngoái chúng tôi mời kiến trúc sư trẻ hai nước hợp tác cải tạo công trình lịch sử, vốn tưởng tư duy thiết kế sẽ va chạm gay gắt, nào ngờ hai bên lại tạo ra phương án dung hòa vô cùng ấn tượng.',
      },
      {
        speaker: '康导演',
        zh: '这说明在真实合作中大家自然会拓宽见识，不再彼此见外。',
        pinyin: 'Zhè shuōmíng zài zhēnshí hézuò zhōng dàjiā zìrán huì tuòkuān jiànshì, búzài bǐcǐ jiànwài.',
        vi: 'Điều này chứng tỏ trong hợp tác thực chất mọi người tự nhiên sẽ mở rộng tầm nhìn, không còn xa cách khách sáo nữa.',
      },
      {
        speaker: '严参赞',
        zh: '没错，假使各国青年都能在艺术与科技领域携手共创，则人类文明对话必将取得更丰硕的建树。',
        pinyin: 'Méicuò, jiǎshǐ gèguó qīngnián dōu néng zài yìshù yǔ kējì lǐngyù xiéshǒu gòngchuàng, zé rénlèi wénmíng duìhuà bìjiāng qǔdé gèng fēngshuò de jiànshù.',
        vi: 'Đúng thế, giả sử thanh niên các nước đều có thể chung tay sáng tạo trong nghệ thuật và khoa học công nghệ, thì đối thoại văn minh nhân loại ắt sẽ gặt hái thành tựu rực rỡ hơn nữa.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-09-1',
        promptVi: 'Điền từ đảo ngược suy nghĩ chủ quan:',
        sentenceZh: '有人以为把本国宣传片直接翻译成外语就能打动世界，______ 文化语境差异往往让直译事倍功半。',
        options: ['殊不知', '诚然', '无非', '相辅相成'],
        correctIndex: 0,
        explanationVi: '殊不知 lật ngược nhận định đơn giản hóa ở vế trước bằng thực tế truyền thông liên văn hóa.',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-09-2',
        promptVi: 'Hoàn thành câu giả thiết trang trọng:',
        sentenceZh: '______ 两国媒体能够建立常态化联合采访机制，______ 双方民众的相互理解必将显著加深。',
        options: ['倘若……则……', '并非……则……', '况且……则……', '诚然……则……'],
        correctIndex: 0,
        explanationVi: '倘若 + điều kiện giả định，则 + hệ quả tích cực suy ra.',
        grammarId: 'g-hsk8-05',
      },
      {
        id: 'q-hsk8-09-3',
        promptVi: 'Chọn câu sử dụng đúng 岂料:',
        options: [
          '这部小成本纪录片原本只打算在高校放映，岂料在海外电影节一举斩获大奖。',
          '因为提前做了充分调研，岂料展览取得了圆满成功。',
          '岂料文化外交非常重要，我们应该积极参与。',
          '他岂料去参观了这座历史建筑物。',
        ],
        correctIndex: 0,
        explanationVi: '岂料 nhấn mạnh diễn biến ngoài sức tưởng tượng (vốn chỉ định chiếu ở trường đại học, nào ngờ đoạt giải lớn quốc tế).',
        grammarId: 'g-hsk8-02',
      },
      {
        id: 'q-hsk8-09-4',
        promptVi: 'Từ 假使 trong "假使失去包容与倾听，则所谓对话不过是各说各话" có thể thay bằng từ nào mà vẫn giữ nguyên sắc thái trang trọng?',
        options: ['倘若', '殊不知', '况且', '无非'],
        correctIndex: 0,
        explanationVi: '假使 và 倘若 đều là liên từ giả định văn viết trang trọng, kết hợp mượt mà với 则 / 便.',
        grammarId: 'g-hsk8-05',
      },
    ],
  },
  {
    id: 'course-hsk8-10',
    level: 8,
    lessonNumber: 10,
    titleZh: '辩证思维与生态平衡',
    titlePinyin: 'Biànzhèng sīwéi yǔ shēngtài pínghéng',
    titleVi: 'Tư duy biện chứng và cân bằng sinh thái',
    summaryVi:
      'Vận dụng tư duy biện chứng phân tích ranh giới phát triển và bảo tồn sinh thái qua 诚然……但是…… và 相辅相成 / 密不可分.',
    vocabIds: [
      'hsk30-8-252', // 界定
      'hsk30-8-253', // 界线
      'hsk30-8-254', // 界限
      'hsk30-8-350', // 境地
      'hsk30-8-351', // 境界
      'hsk30-8-354', // 境遇
      'hsk30-8-691', // 理性
      'hsk30-8-1200', // 批判
      'hsk30-8-493', // 可不是
      'hsk30-8-966', // 密不可分
    ],
    grammarIds: ['g-hsk8-01', 'g-hsk8-06'],
    dialogue: [
      {
        speaker: '穆教授',
        zh: '诚然，工业化进程极大改善了人类的物质境遇；但是，一旦突破自然承载的生态界限，人类自身也会陷入危急境地。',
        pinyin: 'Chéngrán, gōngyèhuà jìnchéng jídà gǎishànle rénlèi de wùzhì jìngyù; dànshì, yídàn tūpò zìrán chéngzài de shēngtài jièxiàn, rénlèi zìshēn yě huì xiànrù wēijí jìngdì.',
        vi: 'Quả thật, tiến trình công nghiệp hóa đã cải thiện vượt bậc điều kiện vật chất của nhân loại; nhưng một khi vượt qua giới hạn chịu tải sinh thái của tự nhiên, chính con người cũng rơi vào cảnh nguy cấp.',
      },
      {
        speaker: '叶研究员',
        zh: '可不是嘛！用辩证思维来看，经济发展与生态保护绝非对立关系，而是相辅相成、密不可分的整体。',
        pinyin: 'Kěbúshì ma! Yòng biànzhèng sīwéi lái kàn, jīngjì fāzhǎn yǔ shēngtài bǎohù juéfēi duìlì guānxi, érshì xiāngfǔ-xiāngchéng, mìbùkěfēn de zhěngtǐ.',
        vi: 'Còn gì nữa! Nhìn bằng tư duy biện chứng, phát triển kinh tế và bảo vệ sinh thái tuyệt đối không phải quan hệ đối lập, mà là chỉnh thể bổ trợ nhau và không thể tách rời.',
      },
      {
        speaker: '穆教授',
        zh: '我们在做环境规划时，必须以理性态度科学界定开发与禁采的红线界线，不能靠拍脑袋做决定。',
        pinyin: 'Wǒmen zài zuò huánjìng guīhuà shí, bìxū yǐ lǐxìng tàidù kēxué jièdìng kāifā yǔ jìncǎi de hóngxiàn jièxiàn, bùnéng kào pāinǎodai zuò juédìng.',
        vi: 'Khi lập quy hoạch môi trường, chúng ta phải dùng thái độ lý trí để xác định khoa học ranh giới đỏ giữa khai thác và cấm khai thác, không thể quyết định theo cảm tính.',
      },
      {
        speaker: '叶研究员',
        zh: '对破坏生态的短视行为展开理性批判固然必要，同时也要探索绿色产业，让保护环境本身创造持久价值。',
        pinyin: 'Duì pòhuài shēngtài de duǎnshì xíngwéi zhǎnkāi lǐxìng pīpàn gùrán bìyào, tóngshí yě yào tànsuǒ lǜsè chǎnyè, ràng bǎohù huánjìng běnshēn chuàngzào chíjiǔ jiàzhí.',
        vi: 'Phê phán lý trí các hành vi thiển cận phá hoại sinh thái tất nhiên cần thiết, đồng thời cũng phải tìm tòi ngành công nghiệp xanh để chính việc bảo vệ môi trường tạo ra giá trị bền lâu.',
      },
      {
        speaker: '穆教授',
        zh: '说得好，人与自然和谐共生，正是现代生态文明追求的最高境界。',
        pinyin: 'Shuō de hǎo, rén yǔ zìrán héxié gòngshēng, zhèngshì xiàndài shēngtài wénmíng zhuīqiú de zuìgāo jìngjiè.',
        vi: 'Nói hay lắm, con người và tự nhiên cộng sinh hài hòa chính là cảnh giới cao nhất mà văn minh sinh thái hiện đại hướng tới.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk8-10-1',
        promptVi: 'Điền cặp từ biện luận cân bằng:',
        sentenceZh: '______，生态修复工程前期投入巨大；______，从长远来看，其带来的气候与经济效益无可估量。',
        options: ['诚然……但是……', '假使……但是……', '并非……但是……', '殊不知……但是……'],
        correctIndex: 0,
        explanationVi: '诚然 thừa nhận chi phí ban đầu lớn, 但是 nhấn mạnh lợi ích dài hạn vô giá.',
        grammarId: 'g-hsk8-01',
      },
      {
        id: 'q-hsk8-10-2',
        promptVi: 'Hoàn thành câu nêu mối liên hệ hệ sinh thái:',
        sentenceZh: '湿地水源涵养与周边农业生产 ______，任何一方受损都会波及全局。',
        options: ['密不可分', '岂料', '无非', '殊不知'],
        correctIndex: 0,
        explanationVi: '密不可分 nhấn mạnh sự liên kết chặt chẽ không thể tách rời trong hệ sinh thái.',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-10-3',
        promptVi: 'Điền thành ngữ chỉ sự thúc đẩy hai chiều:',
        sentenceZh: '科技创新与生态治理 ______：前者提供清洁方案，后者开辟广阔市场。',
        options: ['相辅相成', '见仁见智', '坚持不懈', '家喻户晓'],
        correctIndex: 0,
        explanationVi: 'Hai vế giải thích rõ cách công nghệ và quản trị sinh thái hỗ trợ lẫn nhau -> 相辅相成.',
        grammarId: 'g-hsk8-06',
      },
      {
        id: 'q-hsk8-10-4',
        promptVi: 'Câu nào thể hiện đúng cấu trúc 诚然……然而……?',
        options: [
          '诚然，个人节能减排的力量有限；然而，亿万人的点滴行动汇聚起来便足以改变世界。',
          '诚然个人节能减排很重要，所以大家都应该做。',
          '他诚然去参加了生态保护论坛，而且发了言。',
          '生态保护诚然密不可分，但是相辅相成。',
        ],
        correctIndex: 0,
        explanationVi: '诚然，mệnh đề thừa nhận；然而，mệnh đề phản biện sắc nét.',
        grammarId: 'g-hsk8-01',
      },
    ],
  },
  // =========================================================================
  // HSK 9 — 10 Bài khóa (Bao phủ toàn bộ 6 điểm ngữ pháp HSK 9)
  // =========================================================================
  {
    id: 'course-hsk9-01',
    level: 9,
    lessonNumber: 1,
    titleZh: '跨学科研究与学术范式',
    titlePinyin: 'Kuàxuékē yánjiū yǔ xuéshù fànshì',
    titleVi: 'Nghiên cứu liên ngành và hệ hình học thuật',
    summaryVi:
      'Thảo luận về tổng quan tài liệu, suy luận học thuật và hệ thống tri thức liên ngành qua 岂非 / 岂能 và 势必 / 毋庸置疑.',
    vocabIds: [
      'hsk30-9-044', // 梳理
      'hsk30-9-112', // 顺理成章
      'hsk30-9-235', // 谈论
      'hsk30-9-298', // 体系
      'hsk30-9-422', // 推理
      'hsk30-9-562', // 文献
      'hsk30-9-997', // 严谨
      'hsk30-9-1814', // 综上所述
      'hsk30-9-009', // 手术室
      'hsk30-9-029', // 受理
    ],
    grammarIds: ['g-hsk9-01', 'g-hsk9-05'],
    dialogue: [
      {
        speaker: '钱院士',
        zh: '毋庸置疑，当代重大科学难题大多跨越单一学科边界，若仍固守旧有体系，势必难以取得原创突破。',
        pinyin: 'Wúyōng-zhìyí, dāngdài zhòngdà kēxué nántí dàduō kuàyuè dānyī xuékē biānjiè, ruò réng gùshǒu jiùyǒu tǐxì, shìbì nányǐ qǔdé yuánchuàng tūpò.',
        vi: 'Không còn nghi ngờ gì nữa, đa số bài toán khoa học lớn đương đại đều vượt qua ranh giới một ngành đơn lẻ; nếu cứ cố thủ hệ thống cũ thì tất yếu khó đạt đột phá nguyên bản.',
      },
      {
        speaker: '严教授',
        zh: '确实如此。我们在梳理近十年交叉学科文献时发现，人工智能与医学手术室精准导航结合后，临床创新变得顺理成章。',
        pinyin: 'Quèshí rúcǐ. Wǒmen zài shūlǐ jìn shínián jiāochā xuékē wénxiàn shí fāxiàn, réngōng zhìnéng yǔ yīxué shǒushùshì jīngzhǔn dǎoháng jiéhé hòu, línchuáng chuàngxīn biànde shùnlǐ-chéngzhāng.',
        vi: 'Đúng là như vậy. Khi hệ thống lại học liệu liên ngành mười năm qua, chúng tôi thấy sau khi AI kết hợp định vị chính xác trong phòng phẫu thuật, đổi mới lâm sàng trở nên thuận lý thành chương.',
      },
      {
        speaker: '钱院士',
        zh: '然而，若跨学科合作缺乏严谨的方法论与逻辑推理，岂非沦为概念拼凑，岂能经得起学界长期检验？',
        pinyin: 'Rán’ér, ruò kuàxuékē hézuò quēfá yánjǐn de fāngfǎlùn yǔ luójí tuīlǐ, qǐfēi lúnwéi gàiniàn pīncòu, qǐnéng jīngdeqǐ xuéjiè chángqī jiǎnyàn?',
        vi: 'Tuy nhiên, nếu hợp tác liên ngành thiếu phương pháp luận nghiêm cẩn và suy luận logic, há chẳng biến thành chắp vá khái niệm sao, làm sao chịu nổi sự kiểm nghiệm lâu dài của giới học thuật?',
      },
      {
        speaker: '严教授',
        zh: '您说得极是。如今学术基金在受理跨界课题时，也越发重视不同领域专家的深度协同。',
        pinyin: 'Nín shuō de jíshì. Rújīn xuéshù jījīn zài shòulǐ kuàjiè kètí shí, yě yuèfā zhòngshì bùtóng lǐngyù zhuānjiā de shēndù xiétóng.',
        vi: 'Ngài nói chí phải. Hiện nay các quỹ học thuật khi tiếp nhận đề tài liên ngành cũng ngày càng coi trọng sự phối hợp chiều sâu giữa chuyên gia các lĩnh vực.',
      },
      {
        speaker: '钱院士',
        zh: '综上所述，既要打破学科壁垒，又要坚守学术规范，二者兼得方能推动范式跃升。',
        pinyin: 'Zōngshàng-suǒshù, jì yào dǎpò xuékē bìlěi, yòu yào jiānshǒu xuéshù guīfàn, èrzhě jiāndé fāngnéng tuīdòng fànshì yuèshēng.',
        vi: 'Tóm lại những điều trên, vừa phải phá bỏ rào cản ngành học vừa phải giữ vững chuẩn mực học thuật, vẹn cả đôi đường mới thúc đẩy được bước nhảy vọt hệ hình.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-01-1',
        promptVi: 'Điền từ câu hỏi tu từ văn ngôn phù hợp nhất:',
        sentenceZh: '若不系统梳理前人文献便贸然下结论，______ 违背了治学最基本的严谨精神？',
        options: ['岂非', '纵然', '抑或', '势必'],
        correctIndex: 0,
        explanationVi: '岂非 (há chẳng phải là... sao?) tạo câu hỏi tu từ trang trọng nhằm khẳng định mạnh mẽ.',
        grammarId: 'g-hsk9-01',
      },
      {
        id: 'q-hsk9-01-2',
        promptVi: 'Hoàn thành câu nhấn mạnh hệ quả tất yếu:',
        sentenceZh: '学科壁垒长期得不到打通，______ 制约前沿交叉领域的原创能力。',
        options: ['势必', '岂能', '抑或', '纵使'],
        correctIndex: 0,
        explanationVi: '势必 + động từ (tất yếu sẽ dẫn đến hệ quả gì theo xu thế khách quan).',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-01-3',
        promptVi: 'Thành ngữ 毋庸置疑 mang nghĩa và sắc thái nào?',
        options: [
          'Không cần phải bàn cãi / điều hiển nhiên chắc chắn, dùng trong văn nghị luận trang trọng.',
          'Đáng nghi ngờ cần kiểm chứng thêm.',
          'Hoàn toàn phủ định sự tồn tại của sự vật.',
          'Dùng để hỏi ý kiến người nghe.',
        ],
        correctIndex: 0,
        explanationVi: '毋庸置疑 (wúyōng-zhìyí = không cần nghi ngờ) khẳng định tính chân lý hiển nhiên của mệnh đề.',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-01-4',
        promptVi: 'Câu "缺乏严密推理的论文，岂能获得同行认可？" biểu thị ý gì?',
        options: [
          'Luận văn thiếu suy luận chặt chẽ tuyệt đối không thể được đồng nghiệp công nhận.',
          'Luận văn thiếu suy luận chặt chẽ vẫn có thể được công nhận.',
          'Hỏi xem liệu luận văn có cần suy luận chặt chẽ không.',
          'Khuyên tác giả nên bỏ qua phần suy luận.',
        ],
        correctIndex: 0,
        explanationVi: '岂能 + động từ？ là câu hỏi tu từ phủ định mạnh mẽ ("làm sao có thể... được?").',
        grammarId: 'g-hsk9-01',
      },
    ],
  },
  {
    id: 'course-hsk9-02',
    level: 9,
    lessonNumber: 2,
    titleZh: '文言精粹与典籍传承',
    titlePinyin: 'Wényán jīngcuì yǔ diǎnjí chuánchéng',
    titleVi: 'Tinh hoa văn ngôn và kế thừa cổ điển',
    summaryVi:
      'Cảm thụ thành ngữ cổ, kết cấu bị động trang trọng 为……所…… và hư từ văn ngôn 之 / 乃.',
    vocabIds: [
      'hsk30-9-016', // 守株待兔
      'hsk30-9-097', // 水落石出
      'hsk30-9-103', // 水涨船高
      'hsk30-9-114', // 顺其自然
      'hsk30-9-125', // 说干就干
      'hsk30-9-127', // 说老实话
      'hsk30-9-137', // 司空见惯
      'hsk30-9-149', // 思前想后
      'hsk30-9-153', // 死心塌地
      'hsk30-9-156', // 四面八方
    ],
    grammarIds: ['g-hsk9-04', 'g-hsk9-06'],
    dialogue: [
      {
        speaker: '沈教授',
        zh: '先秦诸子散文之所以历久弥新，盖因其言简意赅，如“守株待兔”之寓言，至今仍为世人所称道。',
        pinyin: 'Xiān-Qín zhūzǐ sǎnwén zhīsuǒyǐ lìjiǔ-míxīn, gàiyīn qí yánjiǎn-yìgāi, rú "shǒuzhū-dàitù" zhī yùyán, zhìjīn réng wéi shìrén suǒ chēngdào.',
        vi: 'Tản văn chư tử Tiên Tần sở dĩ càng lâu càng mới là bởi lời gọn ý sâu, như ngụ ngôn "ôm cây đợi thỏ" đến nay vẫn được người đời ca tụng.',
      },
      {
        speaker: '温博士',
        zh: '说老实话，以前我觉得文言句式晦涩难懂，思前想后才明白，典籍乃中华文化之根脉，绝非司空见惯的陈旧文字。',
        pinyin: 'Shuō lǎoshíhuà, yǐqián wǒ juéde wényán jùshì huìsè-nándǒng, sīqián-xiǎnghòu cái míngbai, diǎnjí nǎi Zhōnghuá wénhuà zhī gēnmài, juéfēi sīkōng-jiànguàn de chénjiù wénzì.',
        vi: 'Nói thật lòng, trước đây em thấy câu cú văn ngôn khó hiểu, suy đi tính lại mới thấu rằng cổ điển chính là cội rễ văn hóa Trung Hoa, tuyệt không phải chữ nghĩa cũ kỹ tầm thường.',
      },
      {
        speaker: '沈教授',
        zh: '许多古籍善本曾散落四面八方，幸而为历代藏书家所悉心珍藏，方使后人得以窥见历史原貌。',
        pinyin: 'Xǔduō gǔjí shànběn céng sànluò sìmiàn-bāfāng, xìng’ér wéi lìdài cángshūjiā suǒ xīxīn zhēncáng, fāng shǐ hòurén déyǐ kuījiàn lìshǐ yuánmào.',
        vi: 'Nhiều bản cổ thư quý từng tản mát bốn phương, may nhờ được các nhà tàng thư qua các triều đại nâng niu gìn giữ, người đời sau mới có thể thấy diện mạo lịch sử.',
      },
      {
        speaker: '温博士',
        zh: '如今随着古籍数字化工程推进，许多尘封多年的考证难题终于水落石出，大众对传统文化的兴趣也水涨船高。',
        pinyin: 'Rújīn suízhe gǔjí shùzìhuà gōngchéng tuījìn, xǔduō chénfēng duōnián de kǎozhèng nántí zhōngyú shuǐluò-shíchū, dàzhòng duì chuántǒng wénhuà de xìngqù yě shuǐzhǎng-chuángāo.',
        vi: 'Ngày nay cùng với tiến trình số hóa cổ thư, nhiều bài toán khảo chứng phủ bụi nhiều năm cuối cùng đã sáng tỏ, sự quan tâm của công chúng với văn hóa truyền thống cũng theo đó tăng cao.',
      },
      {
        speaker: '沈教授',
        zh: '典籍整理不能顺其自然地等待，而要有说干就干的担当，让古老智慧真正活在当下。',
        pinyin: 'Diǎnjí zhěnglǐ bùnéng shùnqí-zìrán de děngdài, ér yào yǒu shuōgàn-jiùgàn de dāndāng, ràng gǔlǎo zhìhuì zhēnzhèng huó zài dāngxià.',
        vi: 'Chỉnh lý cổ điển không thể mặc nhiên chờ đợi, mà cần tinh thần nói là làm để trí tuệ cổ xưa thực sự sống động trong hiện tại.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-02-1',
        promptVi: 'Điền cặp từ cấu trúc bị động văn viết trang trọng:',
        sentenceZh: '这部先秦典籍的哲理光芒穿越两千余年，至今仍 ______ 全球汉学界 ______ 推崇。',
        options: ['为……所……', '之……乃……', '纵然……亦……', '岂非……岂能……'],
        correctIndex: 0,
        explanationVi: 'Chủ ngữ + 为 + tác nhân + 所 + động từ 2 âm tiết (được giới Hán học toàn cầu tôn sùng).',
        grammarId: 'g-hsk9-04',
      },
      {
        id: 'q-hsk9-02-2',
        promptVi: 'Điền hư từ văn ngôn phù hợp để định nghĩa trang trọng:',
        sentenceZh: '尊重史料、考据精审，______ 历代史家治学之根本准则。',
        options: ['乃', '所', '岂', '抑'],
        correctIndex: 0,
        explanationVi: 'A 乃 B (A chính là B) dùng trong văn viết học thuật và văn ngôn hiện đại.',
        grammarId: 'g-hsk9-06',
      },
      {
        id: 'q-hsk9-02-3',
        promptVi: 'Trong cụm "中华文化之根脉", trợ từ 之 tương đương với từ nào trong tiếng Trung hiện đại?',
        options: ['的', '把', '被', '了'],
        correctIndex: 0,
        explanationVi: 'Định ngữ + 之 + trung tâm ngữ là cấu trúc sở hữu/định ngữ văn ngôn tương ứng 的.',
        grammarId: 'g-hsk9-06',
      },
      {
        id: 'q-hsk9-02-4',
        promptVi: 'Chọn câu dùng đúng cấu trúc 为……所……:',
        options: [
          '这位学者的严谨考证为国内外同行所普遍认可。',
          '这位学者为国内外同行所写了一本书。',
          '这本书为图书馆所放着。',
          '他为老师所很高兴。',
        ],
        correctIndex: 0,
        explanationVi: '为 + tác nhân + 所 + động từ ngoại động hai âm tiết (认可/接受/熟知/称道) mang nghĩa bị động trang trọng.',
        grammarId: 'g-hsk9-04',
      },
    ],
  },
  {
    id: 'course-hsk9-03',
    level: 9,
    lessonNumber: 3,
    titleZh: '全球经济格局与战略转型',
    titlePinyin: 'Quánqiú jīngjì géjú yǔ zhànlüè zhuǎnxíng',
    titleVi: 'Cục diện kinh tế toàn cầu và chuyển đổi chiến lược',
    summaryVi:
      'Phân tích thu chi ngân sách, nợ công, thuế khóa và chu kỳ suy thoái qua 抑或 / 反之 và 势必 / 毋庸置疑.',
    vocabIds: [
      'hsk30-9-001', // 收支
      'hsk30-9-075', // 衰退
      'hsk30-9-092', // 水货
      'hsk30-9-105', // 税收
      'hsk30-9-106', // 税务
      'hsk30-9-118', // 顺应
      'hsk30-9-274', // 特产
      'hsk30-9-1247', // 盈利
      'hsk30-9-1458', // 债务
      'hsk30-9-1775', // 资本主义
    ],
    grammarIds: ['g-hsk9-02', 'g-hsk9-05'],
    dialogue: [
      {
        speaker: '冯首席',
        zh: '当前全球经济面临深度调整，各国究竟应选择扩大财政支出以刺激增长，抑或收紧预算以化解债务风险，引发了激烈辩论。',
        pinyin: 'Dāngqián quánqiú jīngjì miànlín shēndù tiáozhěng, gèguó jiūjìng yīng xuǎnzé kuòdà cáizhèng zhīchū yǐ cìjī zēngzhǎng, yìhuò shōujǐn yùsuàn yǐ huàjiě zhàiwù fēngxiǎn, yǐnfāle jīliè biànlùn.',
        vi: 'Kinh tế toàn cầu hiện nay đối mặt điều chỉnh sâu rộng; các nước rốt cuộc nên mở rộng chi tiêu tài khóa để kích thích tăng trưởng, hay thắt chặt ngân sách để hóa giải rủi ro nợ công, đang gây tranh luận gay gắt.',
      },
      {
        speaker: '韩教授',
        zh: '毋庸置疑，若一国长期收支失衡且税收增长乏力，势必在外部冲击来临时陷入滞胀与衰退。',
        pinyin: 'Wúyōng-zhìyí, ruò yìguó chángqī shōuzhī shīhéng qiě shuìshōu zēngzhǎng fálì, shìbì zài wàibù chōngjī láilín shí xiànrù zhìzhàng yǔ shuāituì.',
        vi: 'Không còn nghi ngờ gì nữa, nếu một quốc gia mất cân đối thu chi kéo dài và tăng trưởng thuế yếu ớt, tất yếu sẽ rơi vào đình lạm và suy thoái khi cú sốc bên ngoài ập đến.',
      },
      {
        speaker: '冯首席',
        zh: '从产业角度看，顺应绿色低碳与数字化浪潮的企业能够开辟新盈利空间；反之，固守高耗能模式的厂商将被加速边缘化。',
        pinyin: 'Cóng chǎnyè jiǎodù kàn, shùnyìng lǜsè dītàn yǔ shùzìhuà làngcháo de qǐyè nénggòu kāipì xīn yínglì kōngjiān; fǎnzhī, gùshǒu gāohàonéng móshì de chǎngshāng jiāng bèi jiāsù biānyuánhuà.',
        vi: 'Xét từ góc độ ngành, doanh nghiệp thuận theo làn sóng xanh ít carbon và số hóa sẽ mở ra không gian lợi nhuận mới; ngược lại, nhà sản xuất cố thủ mô hình tiêu hao năng lượng cao sẽ nhanh chóng bị đẩy ra bên lề.',
      },
      {
        speaker: '韩教授',
        zh: '而且在跨境贸易中，必须完善税务协定并严厉打击水货走私，才能保护地方特色产业与合法品牌。',
        pinyin: 'Érqiě zài kuàjìng màoyì zhōng, bìxū wánshàn shuìwù xiédìng bìng yánlì dǎjī shuǐhuò zǒusī, cáinéng bǎohù dìfāng tèsè chǎnyè yǔ héfǎ pǐnpái.',
        vi: 'Hơn nữa trong thương mại xuyên biên giới, cần hoàn thiện hiệp định thuế và mạnh tay trấn áp hàng lậu mới bảo vệ được sản phẩm đặc sản địa phương và thương hiệu hợp pháp.',
      },
      {
        speaker: '冯首席',
        zh: '没错，无论是传统资本主义市场还是新兴经济体，战略转型的核心都在于提升全要素生产率。',
        pinyin: 'Méicuò, wúlùn shì chuántǒng zīběnzhǔyì shìchǎng háishì xīnxīng jīngjìtǐ, zhànlüè zhuǎnxíng de héxīn dōu zàiyú tíshēng quányàosù shēngchǎnlǜ.',
        vi: 'Đúng thế, bất kể thị trường tư bản truyền thống hay nền kinh tế mới nổi, cốt lõi của chuyển đổi chiến lược đều nằm ở việc nâng cao năng suất nhân tố tổng hợp.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-03-1',
        promptVi: 'Điền liên từ lựa chọn văn viết trang trọng thay cho 还是:',
        sentenceZh: '面对区域产业链重构，企业究竟应深耕本土市场，______ 加速全球化布局？',
        options: ['抑或', '反之', '势必', '岂非'],
        correctIndex: 0,
        explanationVi: '抑或 (yìhuò = hay là / hoặc là) là liên từ lựa chọn trang trọng đặc trưng của HSK 9.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-03-2',
        promptVi: 'Hoàn thành câu đối chiếu hai mặt bằng 反之:',
        sentenceZh: '货币政策松紧适度有助于稳定市场预期；______，大水漫灌则极易引发严重通胀。',
        options: ['反之', '抑或', '毋庸置疑', '纵然'],
        correctIndex: 0,
        explanationVi: 'A……；反之，B…… đối lập sắc nét hai kịch bản chính sách trái ngược.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-03-3',
        promptVi: 'Điền từ thích hợp diễn tả xu thế tất yếu:',
        sentenceZh: '贸易保护主义抬头，______ 推高全球供应链成本并拖累世界经济复苏。',
        options: ['势必', '抑或', '岂能', '乃'],
        correctIndex: 0,
        explanationVi: '势必 + 推高…… (tất yếu sẽ đẩy cao chi phí chuỗi cung ứng toàn cầu).',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-03-4',
        promptVi: 'Câu nào sử dụng đúng 毋庸置疑?',
        options: [
          '毋庸置疑，高水平对外开放是中国经济长期向好的重要引擎。',
          '这件事还有很多疑点，毋庸置疑我们需要继续调查。',
          '他毋庸置疑不知道明天的会议时间。',
          '毋庸置疑你去不去参加论坛？',
        ],
        correctIndex: 0,
        explanationVi: '毋庸置疑 khẳng định một sự thật chắc chắn không còn gì bàn cãi.',
        grammarId: 'g-hsk9-05',
      },
    ],
  },
  {
    id: 'course-hsk9-04',
    level: 9,
    lessonNumber: 4,
    titleZh: '比较文学与人文视野',
    titlePinyin: 'Bǐjiào wénxué yǔ rénwén shìyě',
    titleVi: 'Văn học so sánh và tầm nhìn nhân văn',
    summaryVi:
      'Khám phá nghệ thuật trữ tình, dẫn kinh cứ điển và tinh thần nhân văn xuyên biên giới qua 纵然 / 纵使……亦/也 và 之 / 乃.',
    vocabIds: [
      'hsk30-9-017', // 首创
      'hsk30-9-041', // 抒情
      'hsk30-9-123', // 说到底
      'hsk30-9-1214', // 引经据典
      'hsk30-9-018', // 首府
      'hsk30-9-019', // 首批
      'hsk30-9-020', // 首饰
      'hsk30-9-021', // 首要
      'hsk30-9-048', // 疏散
      'hsk30-9-051', // 输家
    ],
    grammarIds: ['g-hsk9-03', 'g-hsk9-06'],
    dialogue: [
      {
        speaker: '柏教授',
        zh: '比较文学之魅力，乃在于超越单一语种局限，在东西方叙事与抒情传统的对照中发现人类心灵的共鸣。',
        pinyin: 'Bǐjiào wénxué zhī mèilì, nǎi zàiyú chāoyuè dānyī yǔzhǒng júxiàn, zài Dōng-Xīfāng xùshì yǔ shūqíng chuántǒng de duìzhào zhōng fāxiàn rénlèi xīnlíng de gòngmíng.',
        vi: 'Sức hấp dẫn của văn học so sánh chính là ở chỗ vượt lên giới hạn một ngôn ngữ đơn lẻ, tìm thấy sự đồng điệu của tâm hồn nhân loại trong đối chiếu truyền thống tự sự và trữ tình Đông Tây.',
      },
      {
        speaker: '黎博士',
        zh: '纵然不同文明的文学体裁与修辞习惯迥异，亦能从经典名著中读出对生命尊严与爱恨悲欢的共通追问。',
        pinyin: 'Zòngrán bùtóng wénmíng de wénxué tǐcái yǔ xiūcí xíguàn jiǒngyì, yì néng cóng jīngdiǎn míngzhù zhōng dúchū duì shēngmìng zūnyán yǔ àihèn-bēihuān de gòngtōng zhuīwèn.',
        vi: 'Dẫu thể loại văn học và thói quen tu từ của các nền văn minh khác biệt lớn, vẫn có thể đọc thấy trong danh tác kinh điển những truy vấn chung về phẩm giá sự sống và yêu ghét buồn vui.',
      },
      {
        speaker: '柏教授',
        zh: '有些学者写评论喜欢频繁引经据典，可说到底，文学批评的首要任务是贴近文本的温度，而非炫耀博学。',
        pinyin: 'Yǒuxiē xuézhě xiě pínglùn xǐhuan pínfán yǐnjīng-jùdiǎn, kě shuōdàodǐ, wénxué pīpíng de shǒuyào rènwu shì tiējìn wénběn de wēndù, érfēi xuànyào bóxué.',
        vi: 'Một số học giả viết bình luận thích trích dẫn kinh điển liên tục, nhưng suy cho cùng nhiệm vụ hàng đầu của phê bình văn học là chạm tới hơi ấm văn bản, chứ không phải phô trương uyên bác.',
      },
      {
        speaker: '黎博士',
        zh: '没错。纵使身处算法盛行的快餐阅读时代，经典文学亦不会沦为输家，它始终守护着人类的精神家园。',
        pinyin: 'Méicuò. Zòngshǐ shēnchǔ suànfǎ shèngxíng de kuàicān yuèdú shídài, jīngdiǎn wénxué yì búhuì lúnwéi shūjiā, tā shǐzhōng shǒuhùzhe rénlèi de jīngshén jiāyuán.',
        vi: 'Đúng vậy. Dù đang ở thời đại đọc nhanh chuộng thuật toán, văn học kinh điển cũng sẽ không trở thành kẻ thua cuộc, nó luôn canh giữ mái nhà tinh thần của nhân loại.',
      },
      {
        speaker: '柏教授',
        zh: '今年我们院首创的中外经典共读沙龙已经迎来首批国际学生，这正是人文交流最动人的风景。',
        pinyin: 'Jīnnián wǒmen yuàn shǒuchuàng de Zhōng-Wài jīngdiǎn gòngdú shālóng yǐjīng yínglái shǒupī guójì xuésheng, zhè zhèngshì rénwén jiāoliú zuì dòngrén de fēngjǐng.',
        vi: 'Năm nay câu lạc bộ cùng đọc kinh điển Trung - Ngoại do viện ta khởi xướng đã đón lứa sinh viên quốc tế đầu tiên, đó chính là khung cảnh lay động nhất của giao lưu nhân văn.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-04-1',
        promptVi: 'Điền cặp từ giả thiết nhượng bộ văn viết trang trọng:',
        sentenceZh: '______ 历经数百年翻译流转，真正伟大的诗篇 ______ 能保有直击灵魂的抒情力量。',
        options: ['纵然……亦……', '为……所……', '抑或……反之……', '岂非……岂能……'],
        correctIndex: 0,
        explanationVi: '纵然 / 纵使 + tình huống cực đoan，亦 / 仍 / 也 + kết quả bất biến.',
        grammarId: 'g-hsk9-03',
      },
      {
        id: 'q-hsk9-04-2',
        promptVi: 'Hoàn thành câu định nghĩa trang trọng bằng 之 và 乃:',
        sentenceZh: '人文精神 ______ 大学教育 ______ 灵魂，绝不可被功利主义所取代。',
        options: ['乃……之……', '之……乃……', '所……为……', '亦……纵……'],
        correctIndex: 0,
        explanationVi: '人文精神乃大学教育之灵魂 (tinh thần nhân văn chính là linh hồn của giáo dục đại học).',
        grammarId: 'g-hsk9-06',
      },
      {
        id: 'q-hsk9-04-3',
        promptVi: 'Phó từ 亦 trong "纵使时代变迁，经典亦永不褪色" tương đương với từ nào trong tiếng Trung hiện đại?',
        options: ['也', '却', '才', '被'],
        correctIndex: 0,
        explanationVi: '亦 (yì) là phó từ văn ngôn tương đương 也, kết hợp cực kỳ chuẩn mực với 纵然 / 纵使.',
        grammarId: 'g-hsk9-03',
      },
      {
        id: 'q-hsk9-04-4',
        promptVi: 'Chọn câu dùng đúng 纵使……仍……:',
        options: [
          '纵使身处异国他乡，他仍坚持每日诵读古典诗词。',
          '纵使今天天气很好，我仍去公园散步了。',
          '因为纵使文化不同，所以我们要互相尊重。',
          '纵使他引经据典，乃写得非常深刻。',
        ],
        correctIndex: 0,
        explanationVi: '纵使 nêu hoàn cảnh bất lợi/cực đoan giả định hoặc thực tế, vế sau nêu ý chí kiên định không thay đổi.',
        grammarId: 'g-hsk9-03',
      },
    ],
  },
  {
    id: 'course-hsk9-05',
    level: 9,
    lessonNumber: 5,
    titleZh: '科学革命与人类未来',
    titlePinyin: 'Kēxué gémìng yǔ rénlèi wèilái',
    titleVi: 'Cách mạng khoa học và tương lai nhân loại',
    summaryVi:
      'Suy ngẫm về thám hiểm vũ trụ, đột phá khoa học và đạo đức tương lai qua 岂非 / 岂能 và 为……所…….',
    vocabIds: [
      'hsk30-9-246', // 探测
      'hsk30-9-1336', // 宇宙
      'hsk30-9-067', // 数据库
      'hsk30-9-401', // 突破口
      'hsk30-9-012', // 手艺
      'hsk30-9-045', // 梳子
      'hsk30-9-066', // 数额
      'hsk30-9-068', // 刷新
      'hsk30-9-102', // 水源
      'hsk30-9-136', // 司法
    ],
    grammarIds: ['g-hsk9-01', 'g-hsk9-04'],
    dialogue: [
      {
        speaker: '卓院士',
        zh: '纵观近代几次科学革命，每一次宇宙探测与基础物理的重大发现，都最终为全人类所共享，并深刻重塑文明形态。',
        pinyin: 'Zòngguān jìndài jǐcì kēxué gémìng, měi yícì yǔzhòu tàncè yǔ jīchǔ wùlǐ de zhòngdà fāxiàn, dōu zuìzhōng wéi quánrénlèi suǒ gòngxiǎng, bìng shēnkè chóngsù wénmíng xíngtài.',
        vi: 'Nhìn suốt các cuộc cách mạng khoa học cận đại, mỗi phát hiện lớn về thám hiểm vũ trụ và vật lý cơ bản rốt cuộc đều được toàn nhân loại chia sẻ, và tái định hình sâu sắc diện mạo văn minh.',
      },
      {
        speaker: '齐博士',
        zh: '如今科研团队依托海量天文数据库，不断刷新人类对深空的认知边界，找到了多学科协同的新突破口。',
        pinyin: 'Rújīn kēyán tuánduì yītuō hǎiliàng tiānwén shùjùkù, búduàn shuāxīn rénlèi duì shēnkōng de rènzhī biānjiè, zhǎodàole duōxuékē xiétóng de xīn tūpòkǒu.',
        vi: 'Ngày nay các nhóm nghiên cứu dựa vào kho dữ liệu thiên văn khổng lồ, liên tục phá vỡ giới hạn nhận thức về không gian sâu, tìm ra đột phá khẩu mới cho hợp tác đa ngành.',
      },
      {
        speaker: '卓院士',
        zh: '不过，如果前沿科技成果只为少数垄断巨头所掌控，而忽视地球水源保护与普通民众福祉，岂非背离了科学造福人类的初心？',
        pinyin: 'Búguò, rúguǒ qiányán kējì chéngguǒ zhǐ wéi shǎoshù lǒngduàn jùtóu suǒ zhǎngkòng, ér hūshì dìqiú shuǐyuán bǎohù yǔ pǔtōng mínzhòng fúzhǐ, qǐfēi bèilíle kēxué zàofú rénlèi de chūxīn?',
        vi: 'Tuy nhiên, nếu thành quả công nghệ tiên phong chỉ bị số ít tập đoàn độc quyền nắm giữ, mà phớt lờ bảo vệ nguồn nước Trái Đất và phúc lợi người dân thường, há chẳng đi ngược sơ tâm khoa học phụng sự nhân loại sao?',
      },
      {
        speaker: '齐博士',
        zh: '所言极是！面对人工智能与基因工程带来的挑战，国际司法与科技伦理治理岂能缺席？',
        pinyin: 'Suǒyán-jíshì! Miànduì réngōng zhìnéng yǔ jīyīn gōngchéng dàilái de tiǎozhàn, guójì sīfǎ yǔ kējì lúnlǐ zhìlǐ qǐnéng quēxí?',
        vi: 'Ngài nói chí phải! Trước thách thức từ AI và kỹ thuật gen, quản trị tư pháp quốc tế và đạo đức khoa học làm sao có thể vắng mặt?',
      },
      {
        speaker: '卓院士',
        zh: '唯有将理性探索与人文温度相结合，科技进步才不会被狭隘利益所裹挟，真正引领人类走向光明未来。',
        pinyin: 'Wéiyǒu jiāng lǐxìng tànsuǒ yǔ rénwén wēndù xiāngjiéhé, kējì jìnbù cái búhuì bèi xiá’ài lìyì suǒ guǒxié, zhēnzhèng yǐnlǐng rénlèi zǒuxiàng guāngmíng wèilái.',
        vi: 'Chỉ khi kết hợp khám phá lý trí với hơi ấm nhân văn, tiến bộ khoa học mới không bị lợi ích hẹp hòi chi phối, thực sự dẫn dắt nhân loại tới tương lai tươi sáng.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-05-1',
        promptVi: 'Điền cấu trúc bị động văn viết trang trọng:',
        sentenceZh: '随着开源数据库的普及，曾被垄断的前沿算力工具正逐渐 ______ 广大科研人员 ______ 掌握。',
        options: ['为……所……', '纵然……亦……', '抑或……反之……', '乃……之……'],
        correctIndex: 0,
        explanationVi: '为广大科研人员所掌握 (được đông đảo nhà nghiên cứu nắm vững).',
        grammarId: 'g-hsk9-04',
      },
      {
        id: 'q-hsk9-05-2',
        promptVi: 'Hoàn thành câu hỏi tu từ văn ngôn:',
        sentenceZh: '技术本为服务人类而生，若反过来支配人类意志，______ 本末倒置？',
        options: ['岂非', '纵使', '势必', '反之'],
        correctIndex: 0,
        explanationVi: '岂非本末倒置？ (há chẳng phải là đảo lộn gốc ngọn sao?) khẳng định sắc bén.',
        grammarId: 'g-hsk9-01',
      },
      {
        id: 'q-hsk9-05-3',
        promptVi: 'Điền từ đúng để diễn đạt câu hỏi tu từ "làm sao có thể...":',
        sentenceZh: '面对关乎全人类命运的气候与核安全议题，任何大国 ______ 置身事外？',
        options: ['岂能', '势必', '抑或', '乃'],
        correctIndex: 0,
        explanationVi: '岂能 + 置身事外？ (làm sao có thể đứng ngoài cuộc được?).',
        grammarId: 'g-hsk9-01',
      },
      {
        id: 'q-hsk9-05-4',
        promptVi: 'Trong cấu trúc "为……所……", động từ đứng sau 所 thường có đặc điểm gì?',
        options: [
          'Thường là động từ hai âm tiết mang tính văn viết (如 认可、理解、接受、取代、裹挟).',
          'Bắt buộc phải có trợ từ 了 hoặc 过 đi kèm.',
          'Chỉ dùng tính từ miêu tả màu sắc.',
          'Không bao giờ có tác nhân đứng giữa 为 và 所.',
        ],
        correctIndex: 0,
        explanationVi: '为 + tác nhân + 所 + động từ 2 âm tiết văn viết là quy tắc chuẩn của cấu trúc này.',
        grammarId: 'g-hsk9-04',
      },
    ],
  },
  {
    id: 'course-hsk9-06',
    level: 9,
    lessonNumber: 6,
    titleZh: '全球治理与多边共识',
    titlePinyin: 'Quánqiú zhìlǐ yǔ duōbiān gòngshí',
    titleVi: 'Quản trị toàn cầu và đồng thuận đa phương',
    summaryVi:
      'Bàn về thể chế hành chính, trật tự quốc tế và tinh thần đồng cam cộng khổ qua 抑或 / 反之 và 纵然 / 纵使……亦/也.',
    vocabIds: [
      'hsk30-9-034', // 授权
      'hsk30-9-276', // 特权
      'hsk30-9-299', // 体制
      'hsk30-9-356', // 通行证
      'hsk30-9-367', // 同舟共济
      'hsk30-9-371', // 统治
      'hsk30-9-868', // 行政
      'hsk30-9-1633', // 秩序
      'hsk30-9-035', // 授予
      'hsk30-9-049', // 疏通
    ],
    grammarIds: ['g-hsk9-02', 'g-hsk9-03'],
    dialogue: [
      {
        speaker: '司大使',
        zh: '面对百年变局，世界究竟要走向共商共建共享的多边秩序，抑或重回少数国家谋求特权的零和博弈，考验着各国政治家的远见。',
        pinyin: 'Miànduì bǎinián biànjú, shìjiè jiūjìng yào zǒuxiàng gòngshāng-gòngjiàn-gòngxiǎng de duōbiān zhìxù, yìhuò chónghuí shǎoshù guójiā móuqiú tèquán de línghé bóyì, kǎoyànzhe gèguó zhèngzhìjiā de yuǎnjiàn.',
        vi: 'Trước biến cục trăm năm, thế giới rốt cuộc sẽ tiến tới trật tự đa phương cùng bàn cùng xây cùng hưởng, hay quay lại trò chơi tổng bằng không nơi số ít nước mưu cầu đặc quyền, đang thử thách tầm nhìn các chính khách.',
      },
      {
        speaker: '岳学者',
        zh: '纵然全球治理体制改革面临重重阻力，国际社会亦不能放弃通过联合国框架疏通分歧、寻求共识的努力。',
        pinyin: 'Zòngrán quánqiú zhìlǐ tǐzhì gǎigé miànlín chóngchóng zǔlì, guójì shèhuì yì bùnéng fàngqì tōngguò Liánhéguó kuàngjià shūtōng fēnqí, xúnqiú gòngshí de nǔlì.',
        vi: 'Dẫu cải cách thể chế quản trị toàn cầu đối mặt muôn vàn lực cản, cộng đồng quốc tế cũng không thể từ bỏ nỗ lực khơi thông bất đồng và tìm đồng thuận qua khuôn khổ Liên Hợp Quốc.',
      },
      {
        speaker: '司大使',
        zh: '确实如此。各方唯有同舟共济、尊重国际法授权机制，才能维护和平稳定；反之，单边主义只会加剧动荡。',
        pinyin: 'Quèshí rúcǐ. Gèfāng wéiyǒu tóngzhōu-gòngjì, zūnzhòng guójìfǎ shòuquán jīzhì, cáinéng wéihù hépíng wěndìng; fǎnzhī, dānbiānzhǔyì zhǐhuì jiājù dòngdàng.',
        vi: 'Đúng vậy. Các bên chỉ khi đồng cam cộng khổ, tôn trọng cơ chế ủy quyền của luật pháp quốc tế mới giữ được hòa bình ổn định; ngược lại, chủ nghĩa đơn phương chỉ làm trầm trọng thêm bất ổn.',
      },
      {
        speaker: '岳学者',
        zh: '而且发展中国家的代表性与行政参与权必须得到切实提升，不能让国际规则成为少数人的专属通行证。',
        pinyin: 'Érqiě fāzhǎnzhōng guójiā de dàibiǎoxìng yǔ xíngzhèng cānyùquán bìxū dédào qièshí tíshēng, bùnéng ràng guójì guīzé chéngwéi shǎoshùrén de zhuānshǔ tōngxíngzhèng.',
        vi: 'Hơn nữa tính đại diện và quyền tham gia điều hành của các nước đang phát triển cần được nâng cao thực chất, không thể để luật lệ quốc tế thành tấm giấy thông hành riêng của số ít nước.',
      },
      {
        speaker: '司大使',
        zh: '纵使前路充满博弈与不确定性，多边主义的潮流亦终将浩荡前行。',
        pinyin: 'Zòngshǐ qiánlù chōngmǎn bóyì yǔ búquèdìngxìng, duōbiānzhǔyì de cháoliú yì zhōngjiāng hàodàng qiánxíng.',
        vi: 'Dẫu chặng đường phía trước đầy cạnh tranh và bất định, dòng chảy đa phương cuối cùng vẫn sẽ cuồn cuộn tiến lên.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-06-1',
        promptVi: 'Điền liên từ lựa chọn trang trọng trong văn bản ngoại giao:',
        sentenceZh: '在跨国气候治理议题上，各国是选择携手履行减排承诺，______ 各自为政、互相推诿？',
        options: ['抑或', '反之', '纵然', '势必'],
        correctIndex: 0,
        explanationVi: '是 A，抑或 B？ là câu lựa chọn văn viết trang trọng chuẩn HSK 9.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-06-2',
        promptVi: 'Hoàn thành câu đối lập hai hướng đi quản trị:',
        sentenceZh: '尊重多边规则能够降低国际合作成本；______，肆意破坏契约则会动摇全球互信根基。',
        options: ['反之', '抑或', '纵使', '岂非'],
        correctIndex: 0,
        explanationVi: '反之 (ngược lại) tạo sự tương phản rõ ràng giữa tuân thủ và phá vỡ quy tắc.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-06-3',
        promptVi: 'Điền cặp từ nhượng bộ trang trọng:',
        sentenceZh: '______ 谈判进程一波三折，与会代表 ______ 坚持留在谈判桌前寻找最大公约数。',
        options: ['纵使……亦……', '为……所……', '岂非……岂能……', '乃……之……'],
        correctIndex: 0,
        explanationVi: '纵使……亦…… biểu thị ý chí kiên trì bất chấp trở ngại lớn.',
        grammarId: 'g-hsk9-03',
      },
      {
        id: 'q-hsk9-06-4',
        promptVi: 'Câu "纵然各国国情各异，亦可在共同利益基础上实现同舟共济" diễn đạt ý gì?',
        options: [
          'Dẫu hoàn cảnh mỗi nước khác nhau, vẫn có thể đồng cam cộng khổ trên nền tảng lợi ích chung.',
          'Vì hoàn cảnh khác nhau nên không thể hợp tác được.',
          'Chỉ khi hoàn cảnh giống hệt nhau mới nên hợp tác.',
          'Các nước nên từ bỏ bản sắc riêng để hợp tác.',
        ],
        correctIndex: 0,
        explanationVi: '纵然 A，亦 B khẳng định khả năng hợp tác vượt lên khác biệt.',
        grammarId: 'g-hsk9-03',
      },
    ],
  },
  {
    id: 'course-hsk9-07',
    level: 9,
    lessonNumber: 7,
    titleZh: '道德哲学与文明伦理',
    titlePinyin: 'Dàodé zhéxué yǔ wénmíng lúnlǐ',
    titleVi: 'Triết học đạo đức và luân lý văn minh',
    summaryVi:
      'Suy tư về phẩm giá, tinh thần trách nhiệm, lòng cảm thông và chuẩn mực đạo đức qua 岂非 / 岂能 và 之 / 乃.',
    vocabIds: [
      'hsk30-9-024', // 受害
      'hsk30-9-031', // 受益
      'hsk30-9-059', // 束缚
      'hsk30-9-293', // 体谅
      'hsk30-9-294', // 体面
      'hsk30-9-296', // 体贴
      'hsk30-9-1853', // 尊严
      'hsk30-9-025', // 受害人
      'hsk30-9-1447', // 责任感
      'hsk30-9-560', // 文人
    ],
    grammarIds: ['g-hsk9-01', 'g-hsk9-06'],
    dialogue: [
      {
        speaker: '邹教授',
        zh: '捍卫人的尊严，乃一切道德哲学之起点。如果制度只顾效率而漠视弱势受害人的处境，岂非丧失了文明的底色？',
        pinyin: 'Hànwèi rén de zūnyán, nǎi yíqiè dàodé zhéxué zhī qǐdiǎn. Rúguǒ zhìdù zhǐgù xiàolǜ ér mòshì ruòshì shòuhàirén de chǔjìng, qǐfēi sàngshīle wénmíng de dǐsè?',
        vi: 'Bảo vệ phẩm giá con người chính là khởi điểm của mọi triết học đạo đức. Nếu thể chế chỉ màng hiệu suất mà thờ ơ với hoàn cảnh người bị hại yếu thế, há chẳng đánh mất bản sắc văn minh sao?',
      },
      {
        speaker: '余研究员',
        zh: '深以为然。有人把伦理规范视为对自由的束缚，其实真正的自由离不开社会责任感与对他人的体谅体贴。',
        pinyin: 'Shēnyǐwéirán. Yǒurén bǎ lúnlǐ guīfàn shìwéi duì zìyóu de shùfù, qíshí zhēnzhèng de zìyóu líbukāi shèhuì zérèngǎn yǔ duì tārén de tǐliàng tǐtiē.',
        vi: 'Vô cùng đồng tình. Có người coi chuẩn mực đạo đức là sự trói buộc tự do, kỳ thực tự do đích thực không thể tách rời tinh thần trách nhiệm xã hội và sự cảm thông chu đáo với người khác.',
      },
      {
        speaker: '邹教授',
        zh: '中国古代文人讲究“己所不欲，勿施于人”，此言虽简，却蕴含着跨越时空之普世伦理智慧。',
        pinyin: 'Zhōngguó gǔdài wénrén jiǎngjiu "jǐsuǒ-búyù, wùshī-yúrén", cǐyán suī jiǎn, què yùnhánzhe kuàyuè shíkōng zhī pǔshì lúnlǐ zhìhuì.',
        vi: 'Văn nhân cổ đại Trung Hoa đề cao "điều mình không muốn, chớ làm cho người", lời này tuy ngắn gọn nhưng hàm chứa trí tuệ luân lý phổ quát vượt thời gian không gian.',
      },
      {
        speaker: '余研究员',
        zh: '没错，在商业社会中若人人都只图一己受益而放任他人受害，社会信任崩塌之后，谁又岂能独善其身？',
        pinyin: 'Méicuò, zài shāngyè shèhuì zhōng ruò rénrén dōu zhǐtú yìjǐ shòuyì ér fàngrèn tārén shòuhài, shèhuì xìnrèn bēngtā zhīhòu, shéi yòu qǐnéng dúshàn-qíshēn?',
        vi: 'Đúng thế, trong xã hội thương mại nếu ai cũng chỉ mưu lợi cho riêng mình mà mặc kệ người khác chịu thiệt, khi niềm tin xã hội sụp đổ thì ai làm sao có thể giữ mình yên ổn được?',
      },
      {
        speaker: '邹教授',
        zh: '所以追求有尊严、有体面的共同生活，不仅是个体修养，更是整个社会共同的伦理使命。',
        pinyin: 'Suǒyǐ zhuīqiú yǒu zūnyán, yǒu tǐmiàn de gòngtóng shēnghuó, bùjǐn shì gètǐ xiūyǎng, gèngshì zhěnggè shèhuì gòngtóng de lúnlǐ shǐmìng.',
        vi: 'Vì thế theo đuổi đời sống chung có phẩm giá và đàng hoàng không chỉ là tu dưỡng cá nhân, mà còn là sứ mệnh đạo đức chung của toàn xã hội.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-07-1',
        promptVi: 'Điền cặp hư từ văn ngôn chuẩn xác:',
        sentenceZh: '诚信互助 ______ 现代契约社会 ______ 基石，失信则寸步难行。',
        options: ['乃……之……', '为……所……', '纵然……亦……', '抑或……反之……'],
        correctIndex: 0,
        explanationVi: '诚信互助乃现代契约社会之基石 (trung thực tương trợ chính là nền đá tảng của xã hội khế ước hiện đại).',
        grammarId: 'g-hsk9-06',
      },
      {
        id: 'q-hsk9-07-2',
        promptVi: 'Hoàn thành câu hỏi tu từ văn ngôn nhấn mạnh đạo đức công cộng:',
        sentenceZh: '若对身边的弱者漠然视之，我们 ______ 奢谈文明与正义？',
        options: ['岂能', '势必', '纵使', '抑或'],
        correctIndex: 0,
        explanationVi: '岂能奢谈……？ (làm sao có thể bàn chuyện cao xa về văn minh và công lý?).',
        grammarId: 'g-hsk9-01',
      },
      {
        id: 'q-hsk9-07-3',
        promptVi: 'Điền từ đúng để tạo câu khẳng định qua hình thức nghi vấn tu từ:',
        sentenceZh: '以牺牲他人合法权益换取短期利益，______ 饮鸩止渴、自毁长城？',
        options: ['岂非', '反之', '乃', '纵然'],
        correctIndex: 0,
        explanationVi: '岂非……？ (há chẳng phải là uống thuốc độc giải khát sao?).',
        grammarId: 'g-hsk9-01',
      },
      {
        id: 'q-hsk9-07-4',
        promptVi: 'Trong câu "道德律令之尊严，在于其发自内心之自觉", chữ 之 được dùng với chức năng gì?',
        options: [
          'Kết nối định ngữ với trung tâm ngữ (tương đương 的 trong văn viết trang trọng)',
          'Làm động từ mang nghĩa "đi đến"',
          'Làm phó từ phủ định',
          'Làm liên từ giả thiết',
        ],
        correctIndex: 0,
        explanationVi: '道德律令之尊严 = phẩm giá của chuẩn mực đạo đức; 内心之自觉 = sự tự giác từ nội tâm.',
        grammarId: 'g-hsk9-06',
      },
    ],
  },
  {
    id: 'course-hsk9-08',
    level: 9,
    lessonNumber: 8,
    titleZh: '史学思辨与以古鉴今',
    titlePinyin: 'Shǐxué sībiàn yǔ yǐgǔ-jiànjīn',
    titleVi: 'Tư biện sử học và lấy xưa soi nay',
    summaryVi:
      'Phân tích diễn biến lịch sử, di tích khảo cổ và quy luật hưng suy qua 为……所…… và 势必 / 毋庸置疑.',
    vocabIds: [
      'hsk30-9-037', // 书籍
      'hsk30-9-074', // 衰弱
      'hsk30-9-134', // 丝绸
      'hsk30-9-1021', // 演变
      'hsk30-9-1169', // 遗址
      'hsk30-9-036', // 书橱
      'hsk30-9-038', // 书记
      'hsk30-9-039', // 书面
      'hsk30-9-040', // 书写
      'hsk30-9-071', // 衰减
    ],
    grammarIds: ['g-hsk9-04', 'g-hsk9-05'],
    dialogue: [
      {
        speaker: '魏史学家',
        zh: '毋庸置疑，文字书籍与考古遗址互相印证，才能还原文明演变的全貌，避免历史书写为单一视角所垄断。',
        pinyin: 'Wúyōng-zhìyí, wénzì shūjí yǔ kǎogǔ yízhǐ hùxiāng yìnzhèng, cáinéng huányuán wénmíng yǎnbiàn de quánmào, bìmiǎn lìshǐ shūxiě wéi dānyī shìjiǎo suǒ lǒngduàn.',
        vi: 'Không còn nghi ngờ gì nữa, thư tịch văn tự và di chỉ khảo cổ phải kiểm chứng lẫn nhau mới khôi phục được toàn cảnh tiến hóa văn minh, tránh để việc viết sử bị độc quyền bởi một góc nhìn đơn lẻ.',
      },
      {
        speaker: '程研究员',
        zh: '您说得太对了。前不久在西域古道遗址出土的丝绸残片与书面契约，正是当年商贸繁荣最直接的物证。',
        pinyin: 'Nín shuō de tài duìle. Qiánbùjiǔ zài Xīyù gǔdào yízhǐ chūtǔ de sīchóu cánpiàn yǔ shūmiàn qìyuē, zhèngshì dāngnián shāngmào fánróng zuì zhíjiē de wùzhèng.',
        vi: 'Ngài nói quá chuẩn. Mảnh tơ lụa và khế ước văn bản vừa khai quật ở di chỉ cổ đạo Tây Vực chính là vật chứng trực tiếp nhất cho sự phồn vinh thương mại thuở ấy.',
      },
      {
        speaker: '魏史学家',
        zh: '历史反复证明，一个帝国若因傲慢自满而走向封闭僵化，国力势必由盛转衰、逐渐衰弱。',
        pinyin: 'Lìshǐ fǎnfù zhèngmíng, yígè dìguó ruò yīn àomàn-zìmǎn ér zǒuxiàng fēngbì jiānghuà, guólì shìbì yóushèng-zhuǎnshuāi, zhújiàn shuāiruò.',
        vi: 'Lịch sử đã nhiều lần chứng minh, một đế chế nếu vì ngạo mạn tự mãn mà đi vào khép kín xơ cứng, quốc lực tất yếu sẽ từ thịnh chuyển suy, dần suy yếu.',
      },
      {
        speaker: '程研究员',
        zh: '那些珍贵的历史教训若不为后人所铭记，相似的悲剧便可能在不同时代重演。',
        pinyin: 'Nàxiē zhēnguì de lìshǐ jiàoxùn ruò bùwéi hòurén suǒ míngjì, xiāngsì de bēijù biàn kěnéng zài bùtóng shídài chóngyǎn.',
        vi: 'Những bài học lịch sử quý giá đó nếu không được hậu thế khắc ghi, bi kịch tương tự có thể tái diễn ở các thời đại khác nhau.',
      },
      {
        speaker: '魏史学家',
        zh: '所以史学绝不是摆在书橱里的陈年旧账，而是照亮当代决策的明镜。',
        pinyin: 'Suǒyǐ shǐxué jué búshì bǎi zài shūchú lǐ de chénnián jiùzhàng, érshì zhàoliàng dāngdài juécè de míngjìng.',
        vi: 'Vì thế sử học tuyệt đối không phải sổ sách cũ đặt trong tủ sách, mà là tấm gương sáng soi rọi quyết sách đương đại.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-08-1',
        promptVi: 'Điền cấu trúc bị động trang trọng vào chỗ trống:',
        sentenceZh: '随着新一批简牍史料问世，过去长期 ______ 学界 ______ 争议的断代难题迎刃而解。',
        options: ['为……所……', '乃……之……', '纵使……亦……', '抑或……反之……'],
        correctIndex: 0,
        explanationVi: '为学界所争议 (bị/được giới học thuật tranh luận).',
        grammarId: 'g-hsk9-04',
      },
      {
        id: 'q-hsk9-08-2',
        promptVi: 'Hoàn thành câu nhấn mạnh quy luật lịch sử tất yếu:',
        sentenceZh: '脱离民众疾苦、忽视制度革新的王朝，______ 难以逃脱走向衰落的命运。',
        options: ['势必', '岂非', '抑或', '乃'],
        correctIndex: 0,
        explanationVi: '势必 + 难以逃脱…… (tất yếu khó tránh khỏi kết cục suy vong).',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-08-3',
        promptVi: 'Chọn từ mở đầu mệnh đề khẳng định chắc chắn:',
        sentenceZh: '______，考古发掘与文献考证的深度融合，极大拓展了现代史学的研究疆域。',
        options: ['毋庸置疑', '岂能', '反之', '纵然'],
        correctIndex: 0,
        explanationVi: '毋庸置疑 đứng đầu câu khẳng định một nhận định hiển nhiên trong học thuật.',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-08-4',
        promptVi: 'Câu "历史事实不容为偏见所扭曲" mang ý nghĩa gì?',
        options: [
          'Sự thật lịch sử không cho phép bị định kiến bóp méo.',
          'Sự thật lịch sử luôn chứa đựng định kiến.',
          'Định kiến giúp làm rõ sự thật lịch sử.',
          'Không cần nghiên cứu sự thật lịch sử.',
        ],
        correctIndex: 0,
        explanationVi: '不容 + 为偏见所扭曲 (không dung thứ việc bị định kiến xuyên tạc).',
        grammarId: 'g-hsk9-04',
      },
    ],
  },
  {
    id: 'course-hsk9-09',
    level: 9,
    lessonNumber: 9,
    titleZh: '文明对话与命运共同体',
    titlePinyin: 'Wénmíng duìhuà yǔ mìngyùn gòngtóngtǐ',
    titleVi: 'Đối thoại văn minh và cộng đồng chung vận mệnh',
    summaryVi:
      'Thảo luận về giao lưu dân gian, xóa bỏ định kiến và xây dựng tương lai chung qua 抑或 / 反之 và 纵然 / 纵使……亦/也.',
    vocabIds: [
      'hsk30-9-173', // 俗话说
      'hsk30-9-172', // 俗话
      'hsk30-9-154', // 四合院
      'hsk30-9-460', // 外籍
      'hsk30-9-121', // 说白了
      'hsk30-9-122', // 说不上
      'hsk30-9-124', // 说道
      'hsk30-9-126', // 说谎
      'hsk30-9-128', // 说起来
      'hsk30-9-129', // 说情
    ],
    grammarIds: ['g-hsk9-02', 'g-hsk9-03'],
    dialogue: [
      {
        speaker: '安教授',
        zh: '面对多元世界，我们是选择以傲慢心态挑起文明冲突，抑或以谦逊姿态开展平等对话，答案其实不言自明。',
        pinyin: 'Miànduì duōyuán shìjiè, wǒmen shì xuǎnzé yǐ àomàn xīntài tiǎoqǐ wénmíng chōngtū, yìhuò yǐ qiānxùn zītài kāizhǎn píngděng duìhuà, dá’àn qíshí bùyán-zìmíng.',
        vi: 'Trước thế giới đa nguyên, chúng ta chọn dùng tâm thế ngạo mạn khơi mào xung đột văn minh, hay dùng thái độ khiêm nhường mở ra đối thoại bình đẳng — câu trả lời vốn đã quá rõ ràng.',
      },
      {
        speaker: '马可',
        zh: '俗话说“百闻不如一见”。我作为外籍学者住在北京四合院里做研究，亲身感受到中国社区邻里互助的温暖。',
        pinyin: 'Súhuàshuō "bǎiwén bùrú yíjiàn". Wǒ zuòwéi wàijí xuézhě zhù zài Běijīng sìhéyuàn lǐ zuò yánjiū, qīnshēn gǎnshòudào Zhōngguó shèqū línlǐ hùzhù de wēnnuǎn.',
        vi: 'Tục ngữ nói "trăm nghe không bằng một thấy". Là học giả nước ngoài sống nghiên cứu trong tứ hợp viện Bắc Kinh, tôi cảm nhận tận mắt hơi ấm láng giềng tương trợ ở cộng đồng Trung Quốc.',
      },
      {
        speaker: '安教授',
        zh: '说白了，许多隔阂都源于缺乏真实接触。增进人文交流能不断消弭误解；反之，信息壁垒只会让刻板印象愈演愈烈。',
        pinyin: 'Shuōbáile, xǔduō géhé dōu yuányú quēfá zhēnshí jiēchù. Zēngjìn rénwén jiāoliú néng búduàn xiāomǐ wùjiě; fǎnzhī, xìnxī bìlěi zhǐhuì ràng kèbǎn yìnxiàng yùyǎn-yùliè.',
        vi: 'Nói trắng ra, nhiều ngăn cách đều bắt nguồn từ thiếu tiếp xúc thực tế. Tăng cường giao lưu nhân văn giúp xóa dần hiểu lầm; ngược lại, bức tường thông tin chỉ khiến định kiến ngày một nặng nề.',
      },
      {
        speaker: '马可',
        zh: '纵然不同民族的语言、信仰与风俗千差万别，人类对和平安宁与美好生活的向往亦是高度一致的。',
        pinyin: 'Zòngrán bùtóng mínzú de yǔyán, xìnyǎng yǔ fēngsú qiānchā-wànbié, rénlèi duì hépíng ānníng yǔ měihǎo shēnghuó de xiàngwǎng yì shì gāodù yízhì de.',
        vi: 'Dẫu ngôn ngữ, tín ngưỡng và phong tục của các dân tộc khác nhau muôn hình vạn trạng, khát vọng của nhân loại về hòa bình an yên và cuộc sống tốt đẹp vẫn hoàn toàn thống nhất.',
      },
      {
        speaker: '安教授',
        zh: '纵使国际风云变幻，只要各国人民心手相连，构建人类命运共同体的愿景亦终将化为现实。',
        pinyin: 'Zòngshǐ guójì fēngyún biànhuàn, zhǐyào gèguó rénmín xīnshǒu-xiānglián, gòujiàn rénlèi mìngyùn gòngtóngtǐ de yuànjǐng yì zhōngjiāng huàwéi xiànshí.',
        vi: 'Dẫu thời cuộc quốc tế biến động khôn lường, chỉ cần nhân dân các nước chung lòng gắn kết, tầm nhìn xây dựng cộng đồng chung vận mệnh nhân loại rồi sẽ thành hiện thực.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-09-1',
        promptVi: 'Điền liên từ lựa chọn trang trọng:',
        sentenceZh: '不同文明之间的差异，应当成为相互欣赏的灵感源泉，______ 成为彼此排斥的借口？',
        options: ['抑或', '反之', '纵然', '势必'],
        correctIndex: 0,
        explanationVi: '应当成为 A，抑或成为 B？ đặt câu hỏi lựa chọn sắc nét trong văn phong diễn thuyết.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-09-2',
        promptVi: 'Hoàn thành câu nhượng bộ khẳng định giá trị chung:',
        sentenceZh: '______ 相隔万里、语言不通，真诚的善意与艺术之美 ______ 能瞬间拉近心灵距离。',
        options: ['纵然……亦……', '为……所……', '岂非……岂能……', '乃……之……'],
        correctIndex: 0,
        explanationVi: '纵然……亦…… nhấn mạnh sức mạnh kết nối vượt qua khoảng cách địa lý và ngôn ngữ.',
        grammarId: 'g-hsk9-03',
      },
      {
        id: 'q-hsk9-09-3',
        promptVi: 'Điền từ đối lập thích hợp:',
        sentenceZh: '开放包容能让一种文明在交流中永葆活力；______，故步自封则会令其逐渐失去生机。',
        options: ['反之', '抑或', '纵使', '岂能'],
        correctIndex: 0,
        explanationVi: '反之 đặt giữa hai vế đối nghịch giữa cởi mở và khép kín.',
        grammarId: 'g-hsk9-02',
      },
      {
        id: 'q-hsk9-09-4',
        promptVi: 'Từ 纵使 trong "纵使分歧暂时难以消除，对话的渠道亦不可关闭" mang sắc thái nào?',
        options: [
          'Nhượng bộ cực đoan trang trọng ("cho dù / dẫu cho...") để nhấn mạnh nguyên tắc bất di bất dịch ở vế sau.',
          'Chỉ nguyên nhân trực tiếp.',
          'Đưa ra hai phương án để lựa chọn.',
          'Phủ định hoàn toàn khả năng đối thoại.',
        ],
        correctIndex: 0,
        explanationVi: '纵使 + tình huống khó khăn nhất，亦 + lập trường kiên định.',
        grammarId: 'g-hsk9-03',
      },
    ],
  },
  {
    id: 'course-hsk9-10',
    level: 9,
    lessonNumber: 10,
    titleZh: '哲思融通与汉语大成',
    titlePinyin: 'Zhésī róngtōng yǔ Hànyǔ dàchéng',
    titleVi: 'Dung thông triết tư và đỉnh cao tiếng Trung',
    summaryVi:
      'Tổng kết hành trình chinh phục HSK 3.0 từ bậc 1 đến bậc 9, hòa quyện tư duy triết học và ngôn từ bác học qua 势必 / 毋庸置疑 và 之 / 乃.',
    vocabIds: [
      'hsk30-9-150', // 思索
      'hsk30-9-280', // 特质
      'hsk30-9-309', // 天平
      'hsk30-9-346', // 通畅
      'hsk30-9-1801', // 自相矛盾
      'hsk30-9-015', // 守护
      'hsk30-9-050', // 舒畅
      'hsk30-9-056', // 属性
      'hsk30-9-110', // 顺畅
      'hsk30-9-147', // 思路
    ],
    grammarIds: ['g-hsk9-05', 'g-hsk9-06'],
    dialogue: [
      {
        speaker: '总导师',
        zh: '恭喜你走到高等九级这一步！毋庸置疑，语言之最高境界，乃思想、文化与表达的深度融通。',
        pinyin: 'Gōngxǐ nǐ zǒudào gāoděng jiǔjí zhè yíbù! Wúyōng-zhìyí, yǔyán zhī zuìgāo jìngjiè, nǎi sīxiǎng, wénhuà yǔ biǎodá de shēndù róngtōng.',
        vi: 'Chúc mừng bạn đã đi tới bậc 9 cao cấp này! Không còn nghi ngờ gì nữa, cảnh giới cao nhất của ngôn ngữ chính là sự dung thông sâu sắc giữa tư tưởng, văn hóa và diễn đạt.',
      },
      {
        speaker: '学员',
        zh: '回望一路走来的思索与积累，起初总觉得文言与白话各自独立，如今思路通畅后，才发现二者在内在特质上早已浑然一体。',
        pinyin: 'Huíwàng yílù zǒulái de sīsuǒ yǔ jīlěi, qǐchū zǒng juéde wényán yǔ báihuà gèzì dúlì, rújīn sīlù tōngchàng hòu, cái fāxiàn èrzhě zài nèizài tèzhì shàng zǎoyǐ húnrán-yìtǐ.',
        vi: 'Nhìn lại chặng đường suy ngẫm và tích lũy, ban đầu em cứ nghĩ văn ngôn và bạch thoại tách rời nhau, nay mạch tư duy thông suốt rồi mới thấy hai bên vốn đã hòa quyện làm một ở phẩm chất nội tại.',
      },
      {
        speaker: '总导师',
        zh: '说得好！掌握一门语言的深层逻辑，不仅能避免表达自相矛盾，势必还将为你打开观察世界的全新维度。',
        pinyin: 'Shuō de hǎo! Zhǎngwò yìmén yǔyán de shēncéng luójí, bùjǐn néng bìmiǎn biǎodá zìxiāng-máodùn, shìbì hái jiāng wèi nǐ dǎkāi guānchá shìjiè de quánxīn wéidù.',
        vi: 'Nói hay lắm! Nắm vững logic tầng sâu của một ngôn ngữ không chỉ giúp tránh diễn đạt tự mâu thuẫn, mà tất yếu còn mở ra cho bạn chiều kích hoàn toàn mới để quan sát thế giới.',
      },
      {
        speaker: '学员',
        zh: '每当用顺畅典雅的汉语与不同背景的朋友畅谈人生与学问时，内心总会感到一种格外的舒畅。',
        pinyin: 'Měidāng yòng shùnchàng diǎnyǎ de Hànyǔ yǔ bùtóng bèijǐng de péngyou chàngtán rénshēng yǔ xuéwèn shí, nèixīn zǒnghuì gǎndào yìzhǒng géwài de shūchàng.',
        vi: 'Mỗi khi dùng tiếng Trung trôi chảy tao nhã trò chuyện về nhân sinh và học thuật cùng bạn bè nhiều nền tảng khác nhau, lòng em luôn cảm thấy một niềm thư thái đặc biệt.',
      },
      {
        speaker: '总导师',
        zh: '学海无涯，愿你始终守护心中理性与审美之天平，在更广阔的人生舞台上续写属于自己的精彩篇章！',
        pinyin: 'Xuéhǎi wúyá, yuàn nǐ shǐzhōng shǒuhù xīnzhōng lǐxìng yǔ shěnměi zhī tiānpíng, zài gèng guǎngkuò de rénshēng wǔtái shàng xùxiě shǔyú zìjǐ de jīngcǎi piānzhāng!',
        vi: 'Biển học vô bờ, chúc bạn luôn gìn giữ cán cân lý trí và thẩm mỹ trong tim, viết tiếp những chương rực rỡ của riêng mình trên sân khấu cuộc đời rộng lớn hơn nữa!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk9-10-1',
        promptVi: 'Điền cặp hư từ văn ngôn tổng kết tinh hoa ngôn ngữ học:',
        sentenceZh: '持之以恒 ______ 攀登语言高峰 ______ 不二法门。',
        options: ['乃……之……', '为……所……', '纵使……亦……', '抑或……反之……'],
        correctIndex: 0,
        explanationVi: '持之以恒乃攀登语言高峰之不二法门 (kiên trì bền bỉ chính là bí quyết duy nhất để chinh phục đỉnh cao ngôn ngữ).',
        grammarId: 'g-hsk9-06',
      },
      {
        id: 'q-hsk9-10-2',
        promptVi: 'Hoàn thành câu khẳng định kết quả tất yếu của việc học sâu:',
        sentenceZh: '将大量精读与深度思考相结合，______ 令学习者的汉语表达迈上全新台阶。',
        options: ['势必', '岂非', '抑或', '反之'],
        correctIndex: 0,
        explanationVi: '势必 + 令…… (tất yếu sẽ đưa khả năng diễn đạt lên tầm cao mới).',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-10-3',
        promptVi: 'Chọn câu sử dụng đúng 毋庸置疑:',
        options: [
          '毋庸置疑，跨语言思维能力是全球化时代极具价值的软实力。',
          '他对这个语法点毋庸置疑不太清楚。',
          '毋庸置疑你为什么选择学习中文？',
          '这篇论文逻辑自相矛盾，毋庸置疑非常严谨。',
        ],
        correctIndex: 0,
        explanationVi: '毋庸置疑 mở đầu nhận định chắc chắn, không cần nghi ngờ.',
        grammarId: 'g-hsk9-05',
      },
      {
        id: 'q-hsk9-10-4',
        promptVi: 'Câu "语言乃思想之外衣，亦乃文明之载体" kết hợp các yếu tố văn ngôn nào?',
        options: [
          '乃 (chính là), 之 (của), và 亦 (cũng) để tạo câu văn đối xứng trang trọng bậc cao.',
          'Cấu trúc bị động 为……所…….',
          'Câu hỏi tu từ 岂非…….',
          'Liên từ lựa chọn 抑或…….',
        ],
        correctIndex: 0,
        explanationVi: 'Sự kết hợp nhuần nhuyễn giữa 乃, 之 và 亦 tạo nên phong thái văn ngôn hiện đại đặc trưng của HSK 9.',
        grammarId: 'g-hsk9-06',
      },
    ],
  },
];
