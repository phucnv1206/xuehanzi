import type { CourseLesson } from '../types';

export const COURSE_LESSONS_3: CourseLesson[] = [
  // =========================================================================
  // HSK 3.0 Cấp 3 — 18 Bài khóa chuẩn 《新HSK教程3》
  // =========================================================================
  {
    id: 'course-hsk3-01',
    level: 3,
    lessonNumber: 1,
    titleZh: '我们去机场接你们',
    titlePinyin: 'Wǒmen qù jīchǎng jiē nǐmen',
    titleVi: 'Chúng tôi ra sân bay đón các bạn',
    summaryVi:
      'Học cách hẹn đón ở sân bay, sắp xếp lịch trình và sử dụng bổ ngữ xu hướng đơn/kép (V + 来/去, 出来, 回来) cùng cấu trúc trình tự thời gian.',
    vocabIds: [
      'hsk30-3-002', // 安排
      'hsk30-3-135', // 到达
      'hsk30-3-209', // 赶
      'hsk30-3-210', // 赶到
      'hsk30-3-219', // 高速公路
      'hsk30-3-351', // 接待
      'hsk30-3-445', // 联系
      'hsk30-3-456', // 路线
      'hsk30-3-685', // 提前
      'hsk30-3-782', // 行李
      'hsk30-3-828', // 迎接
    ],
    grammarIds: ['g-hsk3-01'],
    dialogue: [
      {
        speaker: '李明',
        zh: '王芳，大卫和安娜的飞机几点到达？我们得提前出发。',
        pinyin: 'Wáng Fāng, Dàwèi hé Ānnà de fēijī jǐ diǎn dàodá? Wǒmen děi tíqián chūfā.',
        vi: 'Vương Phương, máy bay của David và Anna mấy giờ hạ cánh? Chúng ta phải xuất phát sớm đấy.',
      },
      {
        speaker: '王芳',
        zh: '下午三点到达。我已经查好了路线，走高速公路半个小时就能赶到。',
        pinyin: 'Xiàwǔ sān diǎn dàodá. Wǒ yǐjīng chá hǎo le lùxiàn, zǒu gāosù gōnglù bàn ge xiǎoshí jiù néng gǎndào.',
        vi: 'Ba giờ chiều hạ cánh. Mình đã tra sẵn tuyến đường rồi, đi đường cao tốc nửa tiếng là có thể tới kịp.',
      },
      {
        speaker: '李明',
        zh: '太好了！他们这次带了不少行李，等他们走出来，我们赶紧上去帮忙拿。',
        pinyin: 'Tài hǎo le! Tāmen zhè cì dài le bù shǎo xíngli, děng tāmen zǒu chūlái, wǒmen gǎnjǐn shàngqù bāngmáng ná.',
        vi: 'Tuyệt quá! Lần này họ mang khá nhiều hành lý, đợi họ đi ra, chúng ta mau chạy tới giúp xách nhé.',
      },
      {
        speaker: '王芳',
        zh: '没问题，我已经联系了酒店，也安排好了晚上的接待。',
        pinyin: 'Méi wèntí, wǒ yǐjīng liánxì le jiǔdiàn, yě ānpái hǎo le wǎnshang de jiēdài.',
        vi: 'Không thành vấn đề, mình đã liên hệ khách sạn và sắp xếp xong buổi tiếp đón tối nay rồi.',
      },
      {
        speaker: '李明',
        zh: '那我们现在就下楼开车去机场迎接他们吧！',
        pinyin: 'Nà wǒmen xiànzài jiù xiàlóu kāichē qù jīchǎng yíngjiē tāmen ba!',
        vi: 'Vậy bây giờ chúng ta xuống lầu lái xe ra sân bay đón họ thôi!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-01-1',
        promptVi: 'Chọn bổ ngữ xu hướng đúng khi người nói đang ở BÊN NGOÀI cổng sân bay đợi bạn:',
        sentenceZh: '大卫拿完行李，马上就要走 ______ 了。',
        options: ['出来', '出去', '进来', '进去'],
        correctIndex: 0,
        explanationVi: 'Người nói ở bên ngoài, hành động hướng về phía người nói nên dùng 出来 (đi ra đây).',
        grammarId: 'g-hsk3-01',
      },
      {
        id: 'q-hsk3-01-2',
        promptVi: 'Chọn câu có vị trí tân ngữ địa điểm ĐÚNG với bổ ngữ xu hướng kép:',
        options: [
          '他们走出来机场了。',
          '他们走出机场来了。',
          '他们走机场出来了。',
          '他们出来走机场了。',
        ],
        correctIndex: 1,
        explanationVi: 'Tân ngữ chỉ nơi chốn (机场) bắt buộc đặt giữa bổ ngữ xu hướng kép: V + 出 + 地方 + 来.',
        grammarId: 'g-hsk3-01',
      },
      {
        id: 'q-hsk3-01-3',
        promptVi: 'Điền bổ ngữ xu hướng phù hợp để diễn tả "mang hành lý lên xe" (người nói đang ở dưới đất):',
        sentenceZh: '请帮我把行李搬 ______ 吧。',
        options: ['上去', '上来', '下来', '进来'],
        correctIndex: 0,
        explanationVi: 'Hành động đi từ dưới lên và rời xa người nói nên dùng 上去.',
        grammarId: 'g-hsk3-01',
      },
      {
        id: 'q-hsk3-01-4',
        promptVi: 'Hoàn thành câu "Đợi họ về đến nhà thì trời đã tối rồi":',
        sentenceZh: '等他们回 ______ 家 ______ 的时候，天已经黑了。',
        options: ['到 / 来', '去 / 来', '来 / 到', '上 / 去'],
        correctIndex: 0,
        explanationVi: '回到家来 diễn tả hành động quay về tới nhà hướng về phía người nói.',
        grammarId: 'g-hsk3-01',
      },
    ],
  },
  {
    id: 'course-hsk3-02',
    level: 3,
    lessonNumber: 2,
    titleZh: '你们想吃什么就点什么',
    titlePinyin: 'Nǐmen xiǎng chī shénme jiù diǎn shénme',
    titleVi: 'Các bạn muốn ăn gì thì cứ gọi món đó',
    summaryVi:
      'Học cách gọi món, miêu tả hương vị đồ ăn và dùng cấu trúc câu điều kiện linh hoạt cùng bổ ngữ mức độ.',
    vocabIds: [
      'hsk30-3-008', // 白菜
      'hsk30-3-163', // 顿
      'hsk30-3-196', // 服务员
      'hsk30-3-271', // 果汁
      'hsk30-3-284', // 红茶
      'hsk30-3-473', // 美食
      'hsk30-3-682', // 汤
      'hsk30-3-684', // 特色
      'hsk30-3-692', // 甜
      'hsk30-3-772', // 香
      'hsk30-3-829', // 营养
    ],
    grammarIds: ['g-hsk3-10', 'g-hsk3-03'],
    dialogue: [
      {
        speaker: '李明',
        zh: '欢迎来北京！今天这顿饭我请客，你们想吃什么就点什么，千万别客气。',
        pinyin: 'Huānyíng lái Běijīng! Jīntiān zhè dùn fàn wǒ qǐngkè, nǐmen xiǎng chī shénme jiù diǎn shénme, qiānwàn bié kèqi.',
        vi: 'Chào mừng tới Bắc Kinh! Bữa cơm hôm nay mình mời, các bạn muốn ăn gì thì cứ gọi, đừng khách sáo nhé.',
      },
      {
        speaker: '安娜',
        zh: '服务员，请问你们这里有什么特色菜？我特别喜欢吃当地的美食。',
        pinyin: 'Fúwùyuán, qǐngwèn nǐmen zhèlǐ yǒu shénme tèsècài? Wǒ tèbié xǐhuan chī dāngdì de měishí.',
        vi: 'Phục vụ ơi, xin hỏi ở đây có món đặc sản nào? Tôi đặc biệt thích ăn ẩm thực địa phương.',
      },
      {
        speaker: '服务员',
        zh: '我们的烤鸭很香，还有白菜豆腐汤，味道清淡又有营养，很多客人都点。',
        pinyin: 'Wǒmen de kǎoyā hěn xiāng, hái yǒu báicài dòufu tāng, wèidào qīngdàn yòu yǒu yíngyǎng, hěn duō kèrén dōu diǎn.',
        vi: 'Vịt quay của chúng tôi rất thơm, còn có canh cải thảo đậu phụ, vị thanh đạm lại bổ dưỡng, rất nhiều khách gọi.',
      },
      {
        speaker: '大卫',
        zh: '听起来真不错！我只要有肉和汤就满足了，再来一杯不加糖的红茶吧。',
        pinyin: 'Tīng qǐlái zhēn búcuò! Wǒ zhǐyào yǒu ròu hé tāng jiù mǎnzú le, zài lái yì bēi bù jiā táng de hóngchá ba.',
        vi: 'Nghe hấp dẫn thật! Mình chỉ cần có thịt và canh là mãn nguyện rồi, cho thêm một ly hồng trà không đường nhé.',
      },
      {
        speaker: '安娜',
        zh: '我不太爱喝太甜的饮料，给我来一杯新鲜果汁。我们一边吃一边聊吧！',
        pinyin: 'Wǒ bú tài ài hē tài tián de yǐnliào, gěi wǒ lái yì bēi xīnxiān guǒzhī. Wǒmen yìbiān chī yìbiān liáo ba!',
        vi: 'Mình không thích uống đồ quá ngọt lắm, cho mình một ly nước ép tươi. Chúng ta vừa ăn vừa trò chuyện nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-02-1',
        promptVi: 'Chọn cặp liên từ đúng cho câu "Chỉ cần món ăn tươi ngon thì tôi thích hết":',
        sentenceZh: '______ 菜新鲜好吃，我 ______ 喜欢。',
        options: ['只要……就……', '因为……但是……', '虽然……就……', '除了……才……'],
        correctIndex: 0,
        explanationVi: '只要……就…… diễn tả điều kiện đủ ("chỉ cần... thì...").',
        grammarId: 'g-hsk3-10',
      },
      {
        id: 'q-hsk3-02-2',
        promptVi: 'Chọn câu dùng ĐÚNG cấu trúc 一边……一边……:',
        options: [
          '我们一边吃烤鸭，一边聊天儿。',
          '我一边吃完饭，一边去睡觉。',
          '他一边很开心，一边很高兴。',
          '我们一边点菜，一边菜来了。',
        ],
        correctIndex: 0,
        explanationVi: '一边……一边…… nối hai hành động động tác có thể xảy ra đồng thời bởi cùng một chủ ngữ.',
        grammarId: 'g-hsk3-03',
      },
      {
        id: 'q-hsk3-02-3',
        promptVi: 'Hoàn thành câu điều kiện "Nếu bạn không ăn cay thì nói trước với phục vụ":',
        sentenceZh: '______ 你不吃辣，______ 提前告诉服务员。',
        options: ['如果 / 就', '只要 / 也', '虽然 / 就', '一边 / 一边'],
        correctIndex: 0,
        explanationVi: '如果……就…… dùng để đặt giả thiết và nêu kết quả/đề nghị tương ứng.',
        grammarId: 'g-hsk3-10',
      },
      {
        id: 'q-hsk3-02-4',
        promptVi: 'Trong câu "她一边喝红茶，一边看菜单", ý nghĩa chính xác là gì?',
        options: [
          'Cô ấy uống xong trà rồi mới xem thực đơn.',
          'Cô ấy vừa uống hồng trà vừa xem thực đơn.',
          'Cô ấy chỉ uống hồng trà chứ không xem thực đơn.',
          'Cô ấy muốn uống trà nhưng không có thực đơn.',
        ],
        correctIndex: 1,
        explanationVi: '一边 A 一边 B biểu thị hai hành động diễn ra song song cùng lúc.',
        grammarId: 'g-hsk3-03',
      },
    ],
  },
  {
    id: 'course-hsk3-03',
    level: 3,
    lessonNumber: 3,
    titleZh: '这个小区挺好的',
    titlePinyin: 'Zhège xiǎoqū tǐng hǎo de',
    titleVi: 'Khu dân cư này khá tốt đấy',
    summaryVi:
      'Miêu tả môi trường sống, tiện ích quanh khu dân cư và luyện tập cấu trúc biến đổi tăng tiến 越来越…… cùng 越 A 越 B.',
    vocabIds: [
      'hsk30-3-015', // 保安
      'hsk30-3-016', // 保持
      'hsk30-3-128', // 单元
      'hsk30-3-137', // 地区
      'hsk30-3-181', // 房东
      'hsk30-3-182', // 房屋
      'hsk30-3-183', // 房租
      'hsk30-3-297', // 环保
      'hsk30-3-298', // 环境
      'hsk30-3-478', // 面积
      'hsk30-3-593', // 散步
    ],
    grammarIds: ['g-hsk3-02'],
    dialogue: [
      {
        speaker: '张华',
        zh: '小美，听说你最近搬到新小区了？那儿的环境怎么样？',
        pinyin: 'Xiǎoměi, tīngshuō nǐ zuìjìn bān dào xīn xiǎoqū le? Nàr de huánjìng zěnmeyàng?',
        vi: 'Tiểu Mỹ, nghe nói dạo này cậu chuyển tới khu dân cư mới à? Môi trường ở đó thế nào?',
      },
      {
        speaker: '小美',
        zh: '这个小区挺好的！虽然离市中心有点儿远，但房屋面积大，房租也比较合理。',
        pinyin: 'Zhège xiǎoqū tǐng hǎo de! Suīrán lí shìzhōngxīn yǒudiǎnr yuǎn, dàn fángwū miànjī dà, fángzū yě bǐjiào hélǐ.',
        vi: 'Khu dân cư này khá tốt đấy! Tuy hơi xa trung tâm thành phố một chút, nhưng diện tích nhà rộng, tiền thuê cũng khá hợp lý.',
      },
      {
        speaker: '张华',
        zh: '安全方面呢？晚上回去方不方便？',
        pinyin: 'Ānquán fāngmiàn ne? Wǎnshang huíqù fāng bu fāngbiàn?',
        vi: 'Về mặt an ninh thì sao? Buổi tối đi về có tiện không?',
      },
      {
        speaker: '小美',
        zh: '每个单元楼下都有保安值班，而且周围的交通越来越方便了，出门走五分钟就是地铁站。',
        pinyin: 'Měi gè dānyuán lóuxià dōu yǒu bǎo’ān zhíbān, érqiě zhōuwéi de jiāotōng yuèláiyuè fāngbiàn le, chūmén zǒu wǔ fēnzhōng jiù shì dìtiězhàn.',
        vi: 'Dưới mỗi tòa nhà đều có bảo vệ trực, hơn nữa giao thông xung quanh ngày càng thuận tiện, ra khỏi cửa đi bộ năm phút là tới ga tàu điện ngầm.',
      },
      {
        speaker: '张华',
        zh: '真让人羡慕！晚上还可以在小区里散步，保持好心情。',
        pinyin: 'Zhēn ràng rén xiànmù! Wǎnshang hái kěyǐ zài xiǎoqū lǐ sàn bù, bǎochí hǎo xīnqíng.',
        vi: 'Thật đáng ghen tị! Buổi tối còn có thể đi dạo trong khu dân cư để giữ tâm trạng tốt nữa.',
      },
      {
        speaker: '小美',
        zh: '是啊，房东人也很热情，我住得越久越喜欢这个地区。',
        pinyin: 'Shì a, fángdōng rén yě hěn rèqíng, wǒ zhù de yuè jiǔ yuè xǐhuan zhège dìqū.',
        vi: 'Đúng thế, chủ nhà cũng rất nhiệt tình, mình sống càng lâu càng thích khu vực này.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-03-1',
        promptVi: 'Chọn câu ĐÚNG khi dùng cấu trúc 越来越……:',
        options: [
          '这个小区的环境越来越很干净了。',
          '这个小区的环境越来越干净了。',
          '这个小区的环境越来越非常好了。',
          '这个小区越来越的漂亮。',
        ],
        correctIndex: 1,
        explanationVi: 'Sau 越来越 KHÔNG dùng thêm phó từ mức độ như 很, 非常. Câu đúng là 越来越干净了.',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-03-2',
        promptVi: 'Hoàn thành câu "Tôi ở đây càng lâu càng thấy thoải mái":',
        sentenceZh: '我在这儿住得 ______ 久，______ 觉得舒服。',
        options: ['越 / 越', '越来越 / 越', '越 / 越来越', '更 / 更'],
        correctIndex: 0,
        explanationVi: 'Cấu trúc 越 A 越 B diễn tả mức độ B thay đổi tỷ lệ thuận theo A.',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-03-3',
        promptVi: 'Câu nào diễn tả "Giao thông gần đây ngày càng đông đúc"?',
        options: [
          '附近的交通越来越挤了。',
          '附近的交通越挤越了。',
          '附近的交通很越来越挤。',
          '附近的交通越来越更挤。',
        ],
        correctIndex: 0,
        explanationVi: '越来越 + tính từ + 了 diễn tả sự thay đổi tăng dần theo thời gian.',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-03-4',
        promptVi: 'Điền vào chỗ trống: "Khu dân cư này càng nhìn càng thích":',
        sentenceZh: '这个小区我 ______ 看 ______ 喜欢。',
        options: ['越 / 越', '一边 / 一边', '只要 / 就', '除了 / 还'],
        correctIndex: 0,
        explanationVi: '越看越喜欢 nghĩa là "càng nhìn càng thích".',
        grammarId: 'g-hsk3-02',
      },
    ],
  },
  {
    id: 'course-hsk3-04',
    level: 3,
    lessonNumber: 4,
    titleZh: '这家宾馆跟别的都不一样',
    titlePinyin: 'Zhè jiā bīnguǎn gēn biéde dōu bù yíyàng',
    titleVi: 'Khách sạn này khác hẳn với những nơi khác',
    summaryVi:
      'Học cách đặt phòng, nhận xét tiện nghi khách sạn và nắm vững câu so sánh ngang bằng 跟 / 和……一样 và phủ định 不一样.',
    vocabIds: [
      'hsk30-3-003', // 安装
      'hsk30-3-021', // 保证
      'hsk30-3-041', // 标准
      'hsk30-3-148', // 订
      'hsk30-3-267', // 规范
      'hsk30-3-280', // 合格
      'hsk30-3-311', // 极了
      'hsk30-3-398', // 开放
      'hsk30-3-400', // 开业
      'hsk30-3-412', // 空调
      'hsk30-3-684', // 特色
    ],
    grammarIds: ['g-hsk3-06'],
    dialogue: [
      {
        speaker: '安娜',
        zh: '大卫，你订的这家宾馆真特别，跟别的宾馆都不一样！',
        pinyin: 'Dàwèi, nǐ dìng de zhè jiā bīnguǎn zhēn tèbié, gēn biéde bīnguǎn dōu bù yíyàng!',
        vi: 'David, khách sạn cậu đặt đặc biệt thật đấy, khác hẳn với những khách sạn khác!',
      },
      {
        speaker: '大卫',
        zh: '是啊，这是今年刚开业的新宾馆，外面看起来像传统四合院，里面却安装了现代化的空调和设备。',
        pinyin: 'Shì a, zhè shì jīnnián gāng kāiyè de xīn bīnguǎn, wàimiàn kàn qǐlái xiàng chuántǒng sìhéyuàn, lǐmiàn què ānzhuāng le xiàndàihuà de kōngtiáo hé shèbèi.',
        vi: 'Đúng vậy, đây là khách sạn mới khai trương năm nay, bên ngoài trông như tứ hợp viện truyền thống, nhưng bên trong lại lắp điều hòa và thiết bị hiện đại.',
      },
      {
        speaker: '安娜',
        zh: '而且服务非常规范，房间卫生标准跟五星级酒店一样高。',
        pinyin: 'Érqiě fúwù fēicháng guīfàn, fángjiān wèishēng biāozhǔn gēn wǔxīngjí jiǔdiàn yíyàng gāo.',
        vi: 'Hơn nữa dịch vụ vô cùng quy chuẩn, tiêu chuẩn vệ sinh phòng cao ngang với khách sạn năm sao.',
      },
      {
        speaker: '大卫',
        zh: '楼顶的茶室还是免费开放的，晚上可以在那儿喝茶看夜景，舒服极了。',
        pinyin: 'Lóudǐng de cháshì háishì miǎnfèi kāifàng de, wǎnshang kěyǐ zài nàr hē chá kàn yèjǐng, shūfu jíle.',
        vi: 'Phòng trà trên sân thượng còn mở cửa miễn phí nữa, tối có thể lên đó uống trà ngắm cảnh đêm, thoải mái cực kỳ.',
      },
      {
        speaker: '安娜',
        zh: '价格呢？跟市中心的普通宾馆一样吗？',
        pinyin: 'Jiàgé ne? Gēn shìzhōngxīn de pǔtōng bīnguǎn yíyàng ma?',
        vi: 'Còn giá cả thì sao? Có giống các khách sạn bình thường ở trung tâm không?',
      },
      {
        speaker: '大卫',
        zh: '差不多，性价比很有保证，下次朋友来我也推荐这里。',
        pinyin: 'Chàbuduō, xìngjiàbǐ hěn yǒu bǎozhèng, xià cì péngyou lái wǒ yě tuījiàn zhèlǐ.',
        vi: 'Gần như tương đương, chất lượng so với giá rất đảm bảo, lần sau bạn bè tới mình cũng sẽ giới thiệu chỗ này.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-04-1',
        promptVi: 'Chọn câu so sánh ngang bằng ĐÚNG ngữ pháp:',
        options: [
          '这家宾馆跟那家酒店一样干净。',
          '这家宾馆跟那家酒店干净一样。',
          '这家宾馆一样跟那家酒店干净。',
          '这家宾馆跟一样那家酒店干净。',
        ],
        correctIndex: 0,
        explanationVi: 'Cấu trúc chuẩn: A + 跟 / 和 + B + 一样 + Tính từ.',
        grammarId: 'g-hsk3-06',
      },
      {
        id: 'q-hsk3-04-2',
        promptVi: 'Dạng phủ định của "这里的价格跟那儿一样贵" là:',
        options: [
          '这里的价格跟那儿没有一样贵。',
          '这里的价格跟那儿不一样贵。',
          '这里的价格不跟那儿一样很贵。',
          '这里的价格跟那儿一样不贵。',
        ],
        correctIndex: 1,
        explanationVi: 'Phủ định của 跟……一样 là 跟……不一样 (+ Tính từ).',
        grammarId: 'g-hsk3-06',
      },
      {
        id: 'q-hsk3-04-3',
        promptVi: 'Hoàn thành câu "Phòng này to bằng phòng của anh ấy":',
        sentenceZh: '这间房间 ______ 他的房间 ______ 大。',
        options: ['跟 / 一样', '比 / 一样', '跟 / 越', '和 / 更'],
        correctIndex: 0,
        explanationVi: 'Dùng 跟……一样 + tính từ để so sánh ngang bằng.',
        grammarId: 'g-hsk3-06',
      },
      {
        id: 'q-hsk3-04-4',
        promptVi: 'Câu "这家宾馆的风格跟别的地方完全不一样" có nghĩa là:',
        options: [
          'Phong cách khách sạn này giống hệt nơi khác.',
          'Phong cách khách sạn này hoàn toàn khác với nơi khác.',
          'Khách sạn này đắt hơn nhiều so với nơi khác.',
          'Khách sạn này nhỏ hơn một chút so với nơi khác.',
        ],
        correctIndex: 1,
        explanationVi: '完全不一样 nhấn mạnh sự khác biệt hoàn toàn.',
        grammarId: 'g-hsk3-06',
      },
    ],
  },
  {
    id: 'course-hsk3-05',
    level: 3,
    lessonNumber: 5,
    titleZh: '这样的照片才好看',
    titlePinyin: 'Zhèyàng de zhàopiàn cái hǎokàn',
    titleVi: 'Ảnh chụp như vậy mới đẹp',
    summaryVi:
      'Trao đổi về kỹ thuật chụp ảnh, phong cảnh và luyện bổ ngữ mức độ (V/Adj + 得 + Mệnh đề) kết hợp bổ ngữ khả năng.',
    vocabIds: [
      'hsk30-3-069', // 彩色
      'hsk30-3-315', // 记录
      'hsk30-3-318', // 纪念
      'hsk30-3-379', // 景色
      'hsk30-3-472', // 美丽
      'hsk30-3-510', // 拍
      'hsk30-3-777', // 效果
      'hsk30-3-812', // 阳光
      'hsk30-3-819', // 艺术
      'hsk30-3-940', // 自然
    ],
    grammarIds: ['g-hsk3-11', 'g-hsk3-04'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '天哪，今天公园里的景色美丽极了！你快帮我拍几张照片留作纪念吧。',
        pinyin: 'Tiān na, jīntiān gōngyuán lǐ de jǐngsè měilì jíle! Nǐ kuài bāng wǒ pāi jǐ zhāng zhàopiàn liú zuò jìniàn ba.',
        vi: 'Trời ơi, phong cảnh trong công viên hôm nay đẹp cực kỳ! Cậu mau giúp mình chụp vài tấm ảnh làm kỷ niệm đi.',
      },
      {
        speaker: '陈浩',
        zh: '好，你往左边站一点儿，让阳光照在脸上，这样拍出来的效果才自然。',
        pinyin: 'Hǎo, nǐ wǎng zuǒbiān zhàn yìdiǎnr, ràng yángguāng zhào zài liǎnshang, zhèyàng pāi chūlái de xiàoguǒ cái zìrán.',
        vi: 'Được, cậu đứng sang bên trái một chút, để ánh nắng chiếu lên mặt, chụp ra như vậy hiệu ứng mới tự nhiên.',
      },
      {
        speaker: '小兰',
        zh: '哎呀，阳光太刺眼了，我眼睛都睁不开了！',
        pinyin: 'Āiyā, yángguāng tài cìyǎn le, wǒ yǎnjing dōu zhēng bù kāi le!',
        vi: 'Ái chà, nắng chói mắt quá, mắt mình không mở nổi ra luôn!',
      },
      {
        speaker: '陈浩',
        zh: '那你别看镜头，看着远处的花微笑。对，就这样！这张拍得像艺术画一样好看！',
        pinyin: 'Nà nǐ bié kàn jìngtóu, kànzhe yuǎnchù de huā wēixiào. Duì, jiù zhèyàng! Zhè zhāng pāi de xiàng yìshùhuà yíyàng hǎokàn!',
        vi: 'Thế thì đừng nhìn ống kính, cứ nhìn bông hoa phía xa rồi mỉm cười. Đúng, cứ như thế! Tấm này chụp đẹp như tranh nghệ thuật luôn!',
      },
      {
        speaker: '小兰',
        zh: '我看看！哇，彩色的花和蓝天配在一起，真是美得让人说不出话来！',
        pinyin: 'Wǒ kànkan! Wā, cǎisè de huā hé lántiān pèi zài yìqǐ, zhēn shì měi de ràng rén shuō bù chū huà lái!',
        vi: 'Để mình xem! Oa, hoa đầy màu sắc phối cùng trời xanh, đẹp đến mức khiến người ta không thốt nên lời!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-05-1',
        promptVi: 'Chọn trợ từ kết cấu ĐÚNG cho bổ ngữ mức độ "đẹp đến mức ai cũng khen":',
        sentenceZh: '这张照片拍 ______ 大家都夸好看。',
        options: ['的', '得', '地', '了'],
        correctIndex: 1,
        explanationVi: 'Bổ ngữ mức độ đứng sau động từ/tính từ bắt buộc dùng trợ từ 得.',
        grammarId: 'g-hsk3-11',
      },
      {
        id: 'q-hsk3-05-2',
        promptVi: 'Trong câu "我眼睛都睁不开了", cụm "睁不开" là loại bổ ngữ nào?',
        options: [
          'Bổ ngữ thời lượng',
          'Bổ ngữ khả năng (dạng phủ định)',
          'Bổ ngữ mức độ',
          'Câu bị động',
        ],
        correctIndex: 1,
        explanationVi: 'V + 不 + Bổ ngữ (睁不开) là bổ ngữ khả năng dạng phủ định, nghĩa là "không thể mở ra được".',
        grammarId: 'g-hsk3-04',
      },
      {
        id: 'q-hsk3-05-3',
        promptVi: 'Chọn câu diễn tả "Nắng chói đến mức không nhìn rõ màn hình":',
        options: [
          '阳光刺眼得看不清屏幕。',
          '阳光刺眼的看不清屏幕。',
          '阳光得刺眼看不清屏幕。',
          '阳光刺眼地看不清屏幕。',
        ],
        correctIndex: 0,
        explanationVi: 'Tính từ + 得 + Mệnh đề (刺眼得看不清屏幕) diễn tả mức độ cao.',
        grammarId: 'g-hsk3-11',
      },
      {
        id: 'q-hsk3-05-4',
        promptVi: 'Dạng khẳng định của bổ ngữ khả năng "拍不好" (chụp không đẹp) là:',
        options: ['拍得好', '拍很好', '好拍得', '得拍好'],
        correctIndex: 0,
        explanationVi: 'Bổ ngữ khả năng: Khẳng định là V + 得 + Bổ ngữ (拍得好), phủ định là V + 不 + Bổ ngữ (拍不好).',
        grammarId: 'g-hsk3-04',
      },
    ],
  },
  {
    id: 'course-hsk3-06',
    level: 3,
    lessonNumber: 6,
    titleZh: '高铁上还可以点外卖',
    titlePinyin: 'Gāotiě shàng hái kěyǐ diǎn wàimài',
    titleVi: 'Trên tàu cao tốc còn có thể đặt đồ ăn giao tận nơi',
    summaryVi:
      'Khám phá sự tiện lợi của tàu cao tốc và thanh toán di động tại Trung Quốc, luyện tập cấu trúc 除了……以外，还 / 都…….',
    vocabIds: [
      'hsk30-3-148', // 订
      'hsk30-3-170', // 发送
      'hsk30-3-201', // 付
      'hsk30-3-218', // 高速
      'hsk30-3-289', // 互联网
      'hsk30-3-322', // 加快
      'hsk30-3-674', // 速度
      'hsk30-3-761', // 现代
      'hsk30-3-762', // 现代化
      'hsk30-3-885', // 支付
    ],
    grammarIds: ['g-hsk3-09'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '中国的高铁速度真快啊！而且坐起来特别稳，跟坐飞机差不多舒服。',
        pinyin: 'Zhōngguó de gāotiě sùdù zhēn kuài a! Érqiě zuò qǐlái tèbié wěn, gēn zuò fēijī chàbuduō shūfu.',
        vi: 'Tàu cao tốc Trung Quốc tốc độ nhanh thật đấy! Hơn nữa ngồi cực kỳ êm, thoải mái gần như đi máy bay.',
      },
      {
        speaker: '李明',
        zh: '更方便的是，高铁上除了可以买车厢里的盒饭以外，还可以用手机点外卖呢！',
        pinyin: 'Gèng fāngbiàn de shì, gāotiě shàng chúle kěyǐ mǎi chēxiāng lǐ de héfàn yǐwài, hái kěyǐ yòng shǒujī diǎn wàimài ne!',
        vi: 'Tiện hơn nữa là trên tàu cao tốc ngoài việc mua cơm hộp trong toa ra, còn có thể dùng điện thoại đặt đồ ăn giao tới tận chỗ nữa đấy!',
      },
      {
        speaker: '大卫',
        zh: '真的吗？高速运行的列车怎么送外卖呀？',
        pinyin: 'Zhēn de ma? Gāosù yùnxíng de lièchē zěnme sòng wàimài ya?',
        vi: 'Thật sao? Tàu chạy tốc độ cao thế thì giao đồ ăn kiểu gì được?',
      },
      {
        speaker: '李明',
        zh: '只要提前在软件里订好餐，用移动支付付完钱，下一站工作人员就会把热饭送到座位上。',
        pinyin: 'Zhǐyào tíqián zài ruǎnjiàn lǐ dìng hǎo cān, yòng yídòng zhīfù fù wán qián, xià yí zhàn gōngzuò rényuán jiù huì bǎ rè fàn sòng dào zuòwèi shàng.',
        vi: 'Chỉ cần đặt trước trên ứng dụng, trả tiền bằng thanh toán di động, tới ga kế tiếp nhân viên sẽ mang cơm nóng tới tận ghế ngồi.',
      },
      {
        speaker: '大卫',
        zh: '互联网和现代化服务真是大大加快了我们的生活节奏，太神奇了！',
        pinyin: 'Hùliánwǎng hé xiàndàihuà fúwù zhēn shì dàdà jiākuài le wǒmen de shēnghuó jiézòu, tài shénqí le!',
        vi: 'Internet và dịch vụ hiện đại hóa thực sự làm tăng tốc nhịp sống của chúng ta lên rất nhiều, kỳ diệu quá!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-06-1',
        promptVi: 'Chọn câu diễn tả ý BỔ SUNG ("Ngoài cơm hộp ra, còn có thể đặt đồ ăn ngoài"):',
        options: [
          '除了盒饭以外，还可以点外卖。',
          '除了盒饭以外，都不可以点外卖。',
          '除了点外卖以外，盒饭也没买。',
          '除了以外盒饭，还可以点外卖。',
        ],
        correctIndex: 0,
        explanationVi: '除了……以外，还 / 也…… dùng để bổ sung thêm hạng mục ngoài cái đã nêu.',
        grammarId: 'g-hsk3-09',
      },
      {
        id: 'q-hsk3-06-2',
        promptVi: 'Hoàn thành câu LOẠI TRỪ ("Ngoài trà ra, đồ uống nào tôi cũng thích"):',
        sentenceZh: '除了茶 ______ ，别的饮料我 ______ 喜欢。',
        options: ['以外 / 都', '以外 / 还', '以来 / 也', '之后 / 才'],
        correctIndex: 0,
        explanationVi: '除了 A 以外，……都…… biểu thị loại trừ A khỏi phạm vi tổng thể.',
        grammarId: 'g-hsk3-09',
      },
      {
        id: 'q-hsk3-06-3',
        promptVi: 'Phân biệt nghĩa của "除了大卫以外，大家都买高铁票了":',
        options: [
          'David và mọi người đều đã mua vé.',
          'Trừ David ra, mọi người đều đã mua vé tàu cao tốc rồi.',
          'Chỉ có mỗi David mua vé tàu cao tốc.',
          'Không ai mua vé tàu cao tốc cả.',
        ],
        correctIndex: 1,
        explanationVi: 'Dùng 都 ở vế sau thể hiện nghĩa loại trừ: David chưa mua, còn mọi người đều mua rồi.',
        grammarId: 'g-hsk3-09',
      },
      {
        id: 'q-hsk3-06-4',
        promptVi: 'Chọn phó từ thích hợp để câu mang nghĩa bổ sung: "Ngoài dùng tiền mặt, bạn còn có thể quét mã thanh toán":',
        sentenceZh: '除了用现金以外，你 ______ 可以扫码支付。',
        options: ['还', '都', '就', '才'],
        correctIndex: 0,
        explanationVi: 'Phó từ 还 diễn tả ý bổ sung thêm một lựa chọn khác.',
        grammarId: 'g-hsk3-09',
      },
    ],
  },
  {
    id: 'course-hsk3-07',
    level: 3,
    lessonNumber: 7,
    titleZh: '办个信用卡',
    titlePinyin: 'Bàn gè xìnyòngkǎ',
    titleVi: 'Làm một chiếc thẻ tín dụng',
    summaryVi:
      'Giao tiếp tại ngân hàng khi làm thẻ, xuất trình giấy tờ và luyện câu chữ 把 cơ bản cùng bổ ngữ trình tự 先……再……然后…….',
    vocabIds: [
      'hsk30-3-013', // 办理
      'hsk30-3-113', // 存
      'hsk30-3-188', // 费用
      'hsk30-3-343', // 交费
      'hsk30-3-559', // 取消
      'hsk30-3-609', // 身份证
      'hsk30-3-656', // 手续
      'hsk30-3-763', // 现金
      'hsk30-3-774', // 消费
      'hsk30-3-880', // 证件
    ],
    grammarIds: ['g-hsk3-07', 'g-hsk3-05'],
    dialogue: [
      {
        speaker: '陈浩',
        zh: '您好，我想办理一张信用卡，平时消费和出国交费都方便一些。',
        pinyin: 'Nínhǎo, wǒ xiǎng bànlǐ yì zhāng xìnyòngkǎ, píngshí xiāofèi hé chūguó jiāofèi dōu fāngbiàn yìxiē.',
        vi: 'Xin chào, tôi muốn làm một chiếc thẻ tín dụng, bình thường chi tiêu và thanh toán khi ra nước ngoài sẽ tiện hơn một chút.',
      },
      {
        speaker: '职员',
        zh: '好的，请先您把身份证或者其他有效证件拿出来，我帮您核对一下。',
        pinyin: 'Hǎo de, qǐng xiān bǎ nín de shēnfènzhèng huòzhě qítā yǒuxiào zhèngjiàn ná chūlái, wǒ bāng nín héduì yíxià.',
        vi: 'Vâng, xin anh trước tiên lấy căn cước công dân hoặc giấy tờ hợp lệ khác ra để tôi đối chiếu giúp anh.',
      },
      {
        speaker: '陈浩',
        zh: '给您。请问办理手续复杂吗？有没有年费或其他费用？',
        pinyin: 'Gěi nín. Qǐngwèn bànlǐ shǒuxù fùzá ma? Yǒu méiyǒu niánfèi huò qítā fèiyòng?',
        vi: 'Gửi chị. Xin hỏi thủ tục làm thẻ có phức tạp không? Có phí thường niên hay chi phí nào khác không?',
      },
      {
        speaker: '职员',
        zh: '不复杂。您先填好申请表，再设置密码，然后签个字就行了。一年消费满六次就免年费。',
        pinyin: 'Bù fùzá. Nín xiān tián hǎo shēnqǐngbiǎo, zài shèzhì mìmǎ, ránhòu qiān ge zì jiù xíng le. Yì nián xiāofèi mǎn liù cì jiù miǎn niánfèi.',
        vi: 'Không phức tạp đâu. Anh điền đơn đăng ký trước, sau đó cài mật khẩu, rồi ký tên là xong. Một năm chi tiêu đủ sáu lần sẽ được miễn phí thường niên.',
      },
      {
        speaker: '陈浩',
        zh: '太好了！那以后出门就不用带那么多现金了。',
        pinyin: 'Tài hǎo le! Nà yǐhòu chūmén jiù búyòng dài nàme duō xiànjīn le.',
        vi: 'Tuyệt quá! Vậy sau này ra ngoài không cần mang theo nhiều tiền mặt nữa rồi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-07-1',
        promptVi: 'Chọn câu chữ 把 viết ĐÚNG ngữ pháp ("Đưa căn cước công dân cho nhân viên"):',
        options: [
          '他把身份证给了职员。',
          '他给把身份证了职员。',
          '他把身份证给。',
          '把身份证他给了职员。',
        ],
        correctIndex: 0,
        explanationVi: 'Cấu trúc câu chữ 把: Chủ ngữ + 把 + Tân ngữ xác định + Động từ + Thành phần khác (给 + 了 + 职员).',
        grammarId: 'g-hsk3-07',
      },
      {
        id: 'q-hsk3-07-2',
        promptVi: 'Đặt từ phủ định 别 đúng vị trí trong câu chữ 把 ("Đừng làm mất thẻ tín dụng"):',
        options: [
          '你把信用卡别弄丢了。',
          '你别把信用卡弄丢了。',
          '你把别信用卡弄丢了。',
          '别把你信用卡弄丢了。',
        ],
        correctIndex: 1,
        explanationVi: 'Phó từ phủ định (不, 没, 别) và động từ năng nguyện (想, 要) phải đứng TRƯỚC chữ 把.',
        grammarId: 'g-hsk3-07',
      },
      {
        id: 'q-hsk3-07-3',
        promptVi: 'Hoàn thành câu chỉ trình tự "Điền đơn trước, sau đó ký tên, rồi nộp cho ngân hàng":',
        sentenceZh: '请 ______ 填表，______ 签字，______ 交给银行。',
        options: ['先 / 再 / 然后', '再 / 先 / 然后', '然后 / 先 / 再', '先 / 然后 / 刚'],
        correctIndex: 0,
        explanationVi: 'Trình tự chuẩn gồm 3 bước là 先……再……然后…….',
        grammarId: 'g-hsk3-05',
      },
      {
        id: 'q-hsk3-07-4',
        promptVi: 'Vì sao câu "我把现金存。" là SAI ngữ pháp?',
        options: [
          'Vì 现金 không thể làm tân ngữ.',
          'Vì động từ 存 đứng trơ một mình, thiếu bổ ngữ hoặc thành phần phụ phía sau.',
          'Vì thiếu chữ 的 trước 现金.',
          'Vì phải đổi 把 thành 被.',
        ],
        correctIndex: 1,
        explanationVi: 'Trong câu chữ 把, động từ không được đứng trơ một mình mà phải có kết quả/bổ ngữ (ví dụ: 存进银行了).',
        grammarId: 'g-hsk3-07',
      },
    ],
  },
  {
    id: 'course-hsk3-08',
    level: 3,
    lessonNumber: 8,
    titleZh: '搬家要收拾的东西真多',
    titlePinyin: 'Bānjiā yào shōushi de dōngxi zhēn duō',
    titleVi: 'Chuyển nhà có thật nhiều đồ cần thu dọn',
    summaryVi:
      'Nói về việc thu dọn, sắp xếp đồ đạc khi chuyển nhà và thành thạo câu chữ 把 với bổ ngữ kết quả vị trí (在 / 到 / 给 / 成).',
    vocabIds: [
      'hsk30-3-010', // 搬
      'hsk30-3-011', // 搬家
      'hsk30-3-029', // 被子
      'hsk30-3-185', // 放到
      'hsk30-3-324', // 家具
      'hsk30-3-460', // 乱
      'hsk30-3-746', // 屋子
      'hsk30-3-873', // 整理
      'hsk30-3-913', // 重大
      'hsk30-3-147', // 调整
    ],
    grammarIds: ['g-hsk3-08'],
    dialogue: [
      {
        speaker: '张华',
        zh: '哇，屋子里怎么这么乱？搬家要收拾的东西真多啊！',
        pinyin: 'Wā, wūzi lǐ zěnme zhème luàn? Bānjiā yào shōushi de dōngxi zhēn duō a!',
        vi: 'Oa, sao trong phòng bừa bộn thế này? Chuyển nhà có thật nhiều đồ phải thu dọn quá!',
      },
      {
        speaker: '小美',
        zh: '可不是嘛！我整理了一上午还没完。你帮我把这些书放到大箱子里好吗？',
        pinyin: 'Kě búshì ma! Wǒ zhěnglǐ le yí shàngwǔ hái méi wán. Nǐ bāng wǒ bǎ zhèxiē shū fàng dào dà xiāngzi lǐ hǎo ma?',
        vi: 'Chứ còn gì nữa! Mình dọn cả buổi sáng vẫn chưa xong. Cậu giúp mình bỏ mấy cuốn sách này vào thùng lớn được không?',
      },
      {
        speaker: '张华',
        zh: '没问题！那这两条被子放在哪儿？',
        pinyin: 'Méi wèntí! Nà zhè liǎng tiáo bèizi fàng zài nǎr?',
        vi: 'Không thành vấn đề! Thế hai chiếc chăn này đặt ở đâu?',
      },
      {
        speaker: '小美',
        zh: '你把被子装进压缩袋里，然后放到沙发旁边。大件家具下午搬家公司会来搬。',
        pinyin: 'Nǐ bǎ bèizi zhuāng jìn yāsuōdài lǐ, ránhòu fàng dào shāfā pángbiān. Dàjiàn jiājù xiàwǔ bānjiā gōngsī huì lái bān.',
        vi: 'Cậu nhét chăn vào túi hút chân không, rồi đặt bên cạnh ghế sofa. Đồ nội thất cỡ lớn chiều công ty chuyển nhà sẽ tới khuân.',
      },
      {
        speaker: '张华',
        zh: '好，我们把箱子分成“厨房”、“卧室”和“书房”三类，到了新家整理起来就轻松多了！',
        pinyin: 'Hǎo, wǒmen bǎ xiāngzi fēn chéng “chúfáng”, “wòshì” hé “shūfáng” sān lèi, dào le xīn jiā zhěnglǐ qǐlái jiù qīngsōng duō le!',
        vi: 'Được, chúng ta chia thùng thành ba loại "nhà bếp", "phòng ngủ" và "phòng đọc sách", tới nhà mới sắp xếp sẽ nhẹ nhàng hơn nhiều!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-08-1',
        promptVi: 'Hoàn thành câu chữ 把 chỉ vị trí đặt đồ ("Đặt chiếc hộp lên bàn"):',
        sentenceZh: '请把箱子放 ______ 桌子上。',
        options: ['在', '给', '成', '了'],
        correctIndex: 0,
        explanationVi: '把 + O + V + 在 + Vị trí diễn tả kết quả vật nằm ở vị trí nào đó.',
        grammarId: 'g-hsk3-08',
      },
      {
        id: 'q-hsk3-08-2',
        promptVi: 'Chọn giới từ kết quả đúng cho câu "Chuyển bàn ghế sang phòng khách":',
        sentenceZh: '他们把家具搬 ______ 客厅去了。',
        options: ['到', '给', '成', '着'],
        correctIndex: 0,
        explanationVi: 'V + 到 + Điểm đến (搬到客厅) diễn tả sự dịch chuyển tới vị trí mới.',
        grammarId: 'g-hsk3-08',
      },
      {
        id: 'q-hsk3-08-3',
        promptVi: 'Chọn bổ ngữ kết quả đúng cho câu "Chia đồ đạc thành ba loại":',
        sentenceZh: '我们把东西分 ______ 三类。',
        options: ['在', '成', '给', '到'],
        correctIndex: 1,
        explanationVi: '把 + O + V + 成 + Kết quả (分成三类) diễn tả sự biến đổi hoặc phân chia thành dạng mới.',
        grammarId: 'g-hsk3-08',
      },
      {
        id: 'q-hsk3-08-4',
        promptVi: 'Sắp xếp thành câu chữ 把 đúng: 钥匙 / 请 / 房东 / 还给 / 把:',
        options: [
          '请把钥匙还给房东。',
          '请把房东还给钥匙。',
          '请还给把钥匙房东。',
          '把钥匙请还给房东。',
        ],
        correctIndex: 0,
        explanationVi: '把 + O + V + 给 + Người nhận: 请把钥匙还给房东 (Xin hãy trả chìa khóa lại cho chủ nhà).',
        grammarId: 'g-hsk3-08',
      },
    ],
  },
  {
    id: 'course-hsk3-09',
    level: 3,
    lessonNumber: 9,
    titleZh: '我们等了很长时间',
    titlePinyin: 'Wǒmen děng le hěn cháng shíjiān',
    titleVi: 'Chúng tôi đã đợi rất lâu rồi',
    summaryVi:
      'Diễn tả thời gian chờ đợi, trễ hẹn, xử lý tình huống gấp và nắm vững cách đặt bổ ngữ thời lượng trong tiếng Trung.',
    vocabIds: [
      'hsk30-3-122', // 大约
      'hsk30-3-136', // 到底
      'hsk30-3-139', // 等待
      'hsk30-3-211', // 赶紧
      'hsk30-3-212', // 赶快
      'hsk30-3-235', // 工夫
      'hsk30-3-272', // 过程
      'hsk30-3-366', // 紧急
      'hsk30-3-382', // 久
      'hsk30-3-437', // 立刻
      'hsk30-3-909', // 终于
    ],
    grammarIds: ['g-hsk3-05'],
    dialogue: [
      {
        speaker: '王芳',
        zh: '都六点半了，陈浩到底去哪儿了？我们在这儿等了很长时间了！',
        pinyin: 'Dōu liù diǎn bàn le, Chén Hào dàodǐ qù nǎr le? Wǒmen zài zhèr děng le hěn cháng shíjiān le!',
        vi: 'Sáu rưỡi rồi, rốt cuộc Trần Hạo đi đâu thế? Chúng ta đợi ở đây lâu lắm rồi!',
      },
      {
        speaker: '李明',
        zh: '我刚刚给他发了消息，他说公司突然有紧急情况，大约还要十分钟才能赶到。',
        pinyin: 'Wǒ gānggāng gěi tā fā le xiāoxi, tā shuō gōngsī tūrán yǒu jǐnjí qíngkuàng, dàyuē hái yào shí fēnzhōng cái néng gǎndào.',
        vi: 'Mình vừa nhắn tin cho cậu ấy, cậu ấy bảo công ty đột ngột có việc khẩn cấp, khoảng mười phút nữa mới tới kịp.',
      },
      {
        speaker: '王芳',
        zh: '原来是这样，那我们别干等着了，先点几个凉菜，再慢慢等他。',
        pinyin: 'Yuánlái shì zhèyàng, nà wǒmen bié gān děngzhe le, xiān diǎn jǐ gè liángcài, zài mànmàn děng tā.',
        vi: 'Hóa ra là thế, vậy chúng ta đừng ngồi đợi suông nữa, gọi vài món khai vị trước rồi từ từ đợi cậu ấy.',
      },
      {
        speaker: '陈浩',
        zh: '（跑进门）不好意思，让你们久等了！路上堵车堵了半个小时，我一处理完就立刻赶过来了。',
        pinyin: 'Bù hǎoyìsi, ràng nǐmen jiǔ děng le! Lùshang dǔchē dǔ le bàn ge xiǎoshí, wǒ yì chǔlǐ wán jiù lìkè gǎn guòlái le.',
        vi: '(Chạy vào cửa) Ngại quá, để các cậu đợi lâu rồi! Trên đường kẹt xe mất nửa tiếng, mình xử lý xong là chạy tới ngay.',
      },
      {
        speaker: '李明',
        zh: '没关系，你终于来了！快坐下喝口水，菜马上就上来了。',
        pinyin: 'Méi guānxi, nǐ zhōngyú lái le! Kuài zuòxià hē kǒu shuǐ, cài mǎshàng jiù shànglái le.',
        vi: 'Không sao đâu, cuối cùng cậu cũng tới rồi! Mau ngồi xuống uống ngụm nước đi, món ăn sắp lên rồi.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-09-1',
        promptVi: 'Chọn câu đặt bổ ngữ thời lượng ĐÚNG khi động từ có tân ngữ là ĐẠI TỪ (他):',
        options: [
          '我们等了半个小时他。',
          '我们等了他半个小时。',
          '我们半个小时等了他。',
          '我们他等了半个小时。',
        ],
        correctIndex: 1,
        explanationVi: 'Khi tân ngữ là đại từ nhân xưng (他), bổ ngữ thời lượng phải đứng SAU tân ngữ: V + 了 + Đại từ + Thời lượng.',
        grammarId: 'g-hsk3-05',
      },
      {
        id: 'q-hsk3-09-2',
        promptVi: 'Chọn câu diễn tả "Trên đường tắc xe mất nửa tiếng" (dùng động từ ly hợp 堵车):',
        options: [
          '路上堵车了半个小时。',
          '路上堵了半个小时车。',
          '路上半个小时堵车了。',
          '路上车堵了半个小时。',
        ],
        correctIndex: 1,
        explanationVi: 'Với động từ ly hợp (堵车, 见面, 唱歌), bổ ngữ thời lượng đặt xen giữa: 堵了半个小时车 (hoặc lặp động từ 堵车堵了半个小时).',
        grammarId: 'g-hsk3-05',
      },
      {
        id: 'q-hsk3-09-3',
        promptVi: 'Sự khác nhau giữa "我等了二十分钟" và "我等了二十分钟了" là gì?',
        options: [
          'Không có gì khác nhau.',
          'Câu có 了 ở cuối nhấn mạnh đến hiện tại vẫn đang tiếp tục đợi.',
          'Câu có 了 ở cuối nghĩa là đã ngừng đợi.',
          'Câu thứ hai sai ngữ pháp.',
        ],
        correctIndex: 1,
        explanationVi: 'Hai chữ 了 (V + 了 + Thời lượng + 了) nhấn mạnh hành động đã kéo dài bấy nhiêu thời gian và hiện vẫn tiếp diễn.',
        grammarId: 'g-hsk3-05',
      },
      {
        id: 'q-hsk3-09-4',
        promptVi: 'Chọn câu diễn tả đúng: "Anh ấy ngủ suốt tám tiếng đồng hồ":',
        options: [
          '他睡了八个小时觉。',
          '他睡觉了八个小时。',
          '他八个小时睡觉了。',
          '他睡八个小时了觉。',
        ],
        correctIndex: 0,
        explanationVi: '睡觉 là động từ ly hợp nên tách ra thành 睡了八个小时觉.',
        grammarId: 'g-hsk3-05',
      },
    ],
  },
  {
    id: 'course-hsk3-10',
    level: 3,
    lessonNumber: 10,
    titleZh: '这次比赛的成绩很不理想',
    titlePinyin: 'Zhè cì bǐsài de chéngjì hěn bù lǐxiǎng',
    titleVi: 'Thành tích cuộc thi lần này không lý tưởng lắm',
    summaryVi:
      'Động viên nhau sau kết quả thi đấu chưa như ý, rút kinh nghiệm và luyện câu điều kiện cùng bổ ngữ khả năng.',
    vocabIds: [
      'hsk30-3-035', // 比赛
      'hsk30-3-046', // 表现
      'hsk30-3-082', // 成功
      'hsk30-3-138', // 得分
      'hsk30-3-206', // 改进
      'hsk30-3-331', // 坚持
      'hsk30-3-369', // 进步
      'hsk30-3-375', // 经验
      'hsk30-3-663', // 输
      'hsk30-3-830', // 赢
    ],
    grammarIds: ['g-hsk3-10', 'g-hsk3-04'],
    dialogue: [
      {
        speaker: '张华',
        zh: '唉，这次篮球比赛的成绩很不理想，我们队最后还是输了。',
        pinyin: 'Ài, zhè cì lánqiú bǐsài de chéngjì hěn bù lǐxiǎng, wǒmen duì zuìhòu háishì shū le.',
        vi: 'Haizz, thành tích trận bóng rổ lần này không lý tưởng chút nào, đội mình cuối cùng vẫn thua.',
      },
      {
        speaker: '教练',
        zh: '别灰心！虽然没有赢，但你们下半场的表现比以前进步了很多，得分也很接近对手。',
        pinyin: 'Bié huīxīn! Suīrán méiyǒu yíng, dàn nǐmen xiàbànchǎng de biǎoxiàn bǐ yǐqián jìnbù le hěn duō, défēn yě hěn jiējìn duìshǒu.',
        vi: 'Đừng nản lòng! Tuy không thắng nhưng màn thể hiện hiệp hai của các em tiến bộ hơn trước rất nhiều, điểm số cũng rất sát đối thủ.',
      },
      {
        speaker: '张华',
        zh: '可是关键时刻我太紧张了，好几个球都没投进去，真是遗憾。',
        pinyin: 'Kěshì guānjiàn shíkè wǒ tài jǐnzhāng le, hǎo jǐ gè qiú dōu méi tóu jìnqù, zhēn shì yíhàn.',
        vi: 'Nhưng vào thời khắc quan trọng em căng thẳng quá, mấy quả liền đều ném không vào rổ, tiếc thật.',
      },
      {
        speaker: '教练',
        zh: '谁都不可能第一次就成功。重要的是总结经验，看看哪些地方需要改进。',
        pinyin: 'Shéi dōu bù kěnéng dì-yī cì jiù chénggōng. Zhòngyào de shì zǒngjié jīngyàn, kànkan nǎxiē dìfang xūyào gǎijìn.',
        vi: 'Không ai có thể thành công ngay từ lần đầu tiên. Quan trọng là rút kinh nghiệm, xem những chỗ nào cần cải thiện.',
      },
      {
        speaker: '张华',
        zh: '我明白了！只要我们每天坚持训练，下次一定能赢得比赛！',
        pinyin: 'Wǒ míngbai le! Zhǐyào wǒmen měitiān jiānchí xùnliàn, xià cì yídìng néng yíngdé bǐsài!',
        vi: 'Em hiểu rồi! Chỉ cần tụi em kiên trì tập luyện mỗi ngày, lần sau nhất định sẽ thắng cuộc thi!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-10-1',
        promptVi: 'Điền cặp từ thích hợp: "Chỉ cần kiên trì luyện tập, thành tích nhất định sẽ tiến bộ":',
        sentenceZh: '______ 坚持练习，成绩 ______ 一定会进步。',
        options: ['只要 / 就', '如果 / 才', '虽然 / 就', '除了 / 还'],
        correctIndex: 0,
        explanationVi: '只要……就…… nêu điều kiện đủ để đạt được kết quả.',
        grammarId: 'g-hsk3-10',
      },
      {
        id: 'q-hsk3-10-2',
        promptVi: 'Chọn bổ ngữ khả năng đúng cho câu "Đối thủ quá mạnh, chúng tôi thắng không nổi":',
        sentenceZh: '对手太强了，我们恐怕 ______ 。',
        options: ['赢不了', '不赢了', '赢不完', '没赢好'],
        correctIndex: 0,
        explanationVi: 'V + 不了 (bùliǎo) là bổ ngữ khả năng diễn tả "không thể thực hiện nổi".',
        grammarId: 'g-hsk3-04',
      },
      {
        id: 'q-hsk3-10-3',
        promptVi: 'Chọn câu diễn tả "Nếu không rút kinh nghiệm thì lần sau vẫn sẽ phạm lỗi tương tự":',
        options: [
          '如果不总结经验，下次还会犯同样的错。',
          '只要不总结经验，下次就会犯错。',
          '虽然不总结经验，下次就犯错。',
          '除了不总结经验，下次还犯错。',
        ],
        correctIndex: 0,
        explanationVi: '如果……就 / 还…… diễn tả giả thiết và hệ quả.',
        grammarId: 'g-hsk3-10',
      },
      {
        id: 'q-hsk3-10-4',
        promptVi: 'Hỏi bằng bổ ngữ khả năng "Bạn có坚持 (kiên trì) nổi không?":',
        options: [
          '你坚持得住坚持不住？',
          '你坚持住不住？',
          '你坚持得不住？',
          '你得坚持住吗？',
        ],
        correctIndex: 0,
        explanationVi: 'Câu hỏi chính phản của bổ ngữ khả năng: V得C + V不C (坚持得住坚持不住).',
        grammarId: 'g-hsk3-04',
      },
    ],
  },
  {
    id: 'course-hsk3-11',
    level: 3,
    lessonNumber: 11,
    titleZh: '下次遇到这种情况，该怎么办',
    titlePinyin: 'Xià cì yùdào zhè zhǒng qíngkuàng, gāi zěnme bàn',
    titleVi: 'Lần sau gặp tình huống này thì nên làm thế nào',
    summaryVi:
      'Thảo luận cách xử lý sự cố bất ngờ, phòng tránh rắc rối và luyện câu bị động với chữ 被 (Bèi).',
    vocabIds: [
      'hsk30-3-100', // 处理
      'hsk30-3-169', // 发生
      'hsk30-3-255', // 关注
      'hsk30-3-310', // 及时
      'hsk30-3-340', // 建议
      'hsk30-3-358', // 解决
      'hsk30-3-392', // 决定
      'hsk30-3-418', // 困难
      'hsk30-3-462', // 麻烦
      'hsk30-3-553', // 情况
      'hsk30-3-846', // 预防
    ],
    grammarIds: ['g-hsk3-12'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '糟了！我的钱包在地铁站被人拿走了，里面还有身份证和银行卡！',
        pinyin: 'Zāo le! Wǒ de qiánbāo zài dìtiězhàn bèi rén ná zǒu le, lǐmiàn hái yǒu shēnfènzhèng hé yínhángkǎ!',
        vi: 'Nguy rồi! Ví của mình bị người ta lấy mất ở ga tàu điện ngầm rồi, bên trong còn có căn cước và thẻ ngân hàng nữa!',
      },
      {
        speaker: '王芳',
        zh: '你先别慌！我建议你立刻给银行打电话挂失，再去地铁站服务台报告情况。',
        pinyin: 'Nǐ xiān bié huāng! Wǒ jiànyì nǐ lìkè gěi yínháng dǎ diànhuà guàshī, zài qù dìtiězhàn fúwùtái bàogào qíngkuàng.',
        vi: 'Cậu đừng hoảng vội! Mình khuyên cậu gọi ngay cho ngân hàng báo khóa thẻ, rồi ra quầy dịch vụ ga tàu trình báo tình hình.',
      },
      {
        speaker: '小兰',
        zh: '好，多亏你提醒，银行卡已经及时锁住了。要是没锁，真不知道会惹出多大麻烦。',
        pinyin: 'Hǎo, duōkuī nǐ tíxǐng, yínhángkǎ yǐjīng jíshí suǒzhù le. Yàoshi méi suǒ, zhēn bù zhīdào huì rě chū duō dà máfan.',
        vi: 'May mà cậu nhắc, thẻ ngân hàng đã khóa kịp thời rồi. Nếu không khóa thì thật không biết sẽ rước thêm bao nhiêu rắc rối.',
      },
      {
        speaker: '王芳',
        zh: '以后在人多的地方，一定要把包背在前面，提前做好预防，才能避免发生这种困难。',
        pinyin: 'Yǐhòu zài rén duō de dìfang, yídìng yào bǎ bāo bēi zài qiánmiàn, tíqián zuò hǎo yùfáng, cái néng bìmiǎn fāshēng zhè zhǒng kùnnan.',
        vi: 'Sau này ở chỗ đông người, nhất định phải đeo túi ra phía trước, phòng ngừa từ sớm mới tránh xảy ra sự cố kiểu này.',
      },
      {
        speaker: '小兰',
        zh: '记住了！下次再遇到这种情况，我就知道该怎么冷静处理和解决了。',
        pinyin: 'Jìzhù le! Xià cì zài yùdào zhè zhǒng qíngkuàng, wǒ jiù zhīdào gāi zěnme lěngjìng chǔlǐ hé jiějué le.',
        vi: 'Nhớ rồi! Lần sau nếu gặp tình huống thế này, mình sẽ biết cách bình tĩnh xử lý và giải quyết.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-11-1',
        promptVi: 'Chọn câu bị động chữ 被 viết ĐÚNG ngữ pháp ("Ví của tôi bị lấy mất rồi"):',
        options: [
          '我的钱包被偷走了。',
          '我的钱包被偷。',
          '被我的钱包偷走了。',
          '我的钱包偷被走了。',
        ],
        correctIndex: 0,
        explanationVi: 'Câu chữ 被: Đối tượng chịu tác động + 被 (+ Tác nhân) + Động từ + Kết quả (偷走了). Có thể lược tác nhân khi không rõ ai làm.',
        grammarId: 'g-hsk3-12',
      },
      {
        id: 'q-hsk3-11-2',
        promptVi: 'Đặt từ phủ định 没 đúng vị trí trong câu chữ 被 ("Điện thoại không bị hỏng"):',
        options: [
          '手机被没摔坏。',
          '手机没被摔坏。',
          '没手机被摔坏。',
          '手机被摔没坏。',
        ],
        correctIndex: 1,
        explanationVi: 'Phó từ phủ định (没, 不) và động từ năng nguyện phải đứng TRƯỚC chữ 被.',
        grammarId: 'g-hsk3-12',
      },
      {
        id: 'q-hsk3-11-3',
        promptVi: 'Chuyển câu chủ động "小偷拿走了他的包" sang câu bị động chữ 被:',
        options: [
          '小偷被他的包拿走了。',
          '他的包被小偷拿走了。',
          '他的包把小偷拿走了。',
          '小偷把他的包被拿走了。',
        ],
        correctIndex: 1,
        explanationVi: 'Đưa đối tượng chịu tác động (他的包) lên làm chủ ngữ, tác nhân (小偷) đặt sau 被.',
        grammarId: 'g-hsk3-12',
      },
      {
        id: 'q-hsk3-11-4',
        promptVi: 'Hoàn thành câu "Sự việc này cuối cùng đã được cảnh sát giải quyết xong":',
        sentenceZh: '这件事终于 ______ 警察解决了。',
        options: ['把', '被', '跟', '比'],
        correctIndex: 1,
        explanationVi: 'Chủ ngữ 这件事 chịu tác động "được giải quyết" bởi cảnh sát nên dùng câu bị động 被.',
        grammarId: 'g-hsk3-12',
      },
    ],
  },
  {
    id: 'course-hsk3-12',
    level: 3,
    lessonNumber: 12,
    titleZh: '变天了，你多穿点儿衣服',
    titlePinyin: 'Biàntiān le, nǐ duō chuān diǎnr yīfu',
    titleVi: 'Trở trời rồi, bạn mặc thêm chút quần áo đi',
    summaryVi:
      'Trao đổi về dự báo thời tiết, giữ ấm phòng cảm lạnh và luyện cấu trúc tăng tiến 越来越…… kết hợp 变 / 变化.',
    vocabIds: [
      'hsk30-3-038', // 变化
      'hsk30-3-079', // 衬衫
      'hsk30-3-197', // 服装
      'hsk30-3-214', // 感冒
      'hsk30-3-509', // 暖和
      'hsk30-3-536', // 气候
      'hsk30-3-709', // 突然
      'hsk30-3-845', // 预报
      'hsk30-3-846', // 预防
      'hsk30-3-921', // 注意
    ],
    grammarIds: ['g-hsk3-02', 'g-hsk3-10'],
    dialogue: [
      {
        speaker: '妈妈',
        zh: '天气预报说今天下午会突然降温，外面风越来越大了，你多穿点儿衣服再出门！',
        pinyin: 'Tiānqì yùbào shuō jīntiān xiàwǔ huì tūrán jiàngwēn, wàimiàn fēng yuèláiyuè dà le, nǐ duō chuān diǎnr yīfu zài chūmén!',
        vi: 'Dự báo thời tiết nói chiều nay sẽ đột ngột giảm nhiệt độ, bên ngoài gió ngày càng lớn rồi, con mặc thêm áo rồi hãy ra ngoài!',
      },
      {
        speaker: '李明',
        zh: '哎呀，上午还挺暖和的，我就穿了一件衬衫，没想到气候变化这么快。',
        pinyin: 'Āiyā, shàngwǔ hái tǐng nuǎnhuo de, wǒ jiù chuān le yí jiàn chènshān, méi xiǎngdào qìhòu biànhuà zhème kuài.',
        vi: 'Ái chà, buổi sáng còn khá ấm áp, con chỉ mặc mỗi chiếc áo sơ mi, không ngờ khí hậu thay đổi nhanh thế.',
      },
      {
        speaker: '妈妈',
        zh: '春秋天早晚温差大，如果不注意保暖，很容易感冒。快把那件厚外套穿上！',
        pinyin: 'Chūnqiūtiān zǎowǎn wēnchā dà, rúguǒ bú zhùyì bǎonuǎn, hěn róngyì gǎnmào. Kuài bǎ nà jiàn hòu wàitào chuānshàng!',
        vi: 'Mùa xuân thu chênh lệch nhiệt độ sáng tối lớn, nếu không chú ý giữ ấm thì rất dễ bị cảm. Mau khoác chiếc áo dày kia vào đi!',
      },
      {
        speaker: '李明',
        zh: '好的妈，我听您的。晚上我还得坐地铁回来，穿暖和点儿确实更放心。',
        pinyin: 'Hǎo de mā, wǒ tīng nín de. Wǎnshang wǒ hái děi zuò dìtiě huílái, chuān nuǎnhuo diǎnr quèshí gèng fàngxīn.',
        vi: 'Vâng mẹ, con nghe lời mẹ. Tối con còn phải đi tàu điện ngầm về, mặc ấm một chút quả thật yên tâm hơn.',
      },
      {
        speaker: '妈妈',
        zh: '记得顺便带把伞，预防半路下雨。',
        pinyin: 'Jìde shùnbiàn dài bǎ sǎn, yùfáng bànlù xiàyǔ.',
        vi: 'Nhớ tiện thể mang theo chiếc ô, phòng khi giữa đường trời mưa nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-12-1',
        promptVi: 'Chọn câu diễn tả "Trời ngày càng lạnh, bạn nhớ mặc thêm áo":',
        options: [
          '天气越来越冷了，你记得多穿衣服。',
          '天气越来越很冷了，你记得多穿衣服。',
          '天气越冷越了，你记得多穿衣服。',
          '天气冷越来越了，你记得多穿衣服。',
        ],
        correctIndex: 0,
        explanationVi: '越来越 + tính từ (冷) + 了 biểu thị trạng thái tăng dần theo thời gian.',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-12-2',
        promptVi: 'Hoàn thành câu "Gió càng thổi càng lớn":',
        sentenceZh: '外面的风 ______ 刮 ______ 大。',
        options: ['越 / 越', '越来越 / 越', '如果 / 就', '只要 / 就'],
        correctIndex: 0,
        explanationVi: '越 + Động từ + 越 + Tính từ (越刮越大) nghĩa là "càng thổi càng lớn".',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-12-3',
        promptVi: 'Điền liên từ điều kiện phù hợp: "Nếu bị cảm cúm thì phải nghỉ ngơi và uống nhiều nước ấm":',
        sentenceZh: '______ 感冒了，______ 要多休息、多喝热水。',
        options: ['如果 / 就', '除了 / 还', '一边 / 一边', '虽然 / 可是'],
        correctIndex: 0,
        explanationVi: '如果……就…… diễn tả giả thiết và lời khuyên/hệ quả.',
        grammarId: 'g-hsk3-10',
      },
      {
        id: 'q-hsk3-12-4',
        promptVi: 'Câu "雨越下越大，我们只好在地铁站等一会儿" nghĩa là gì?',
        options: [
          'Mưa sắp tạnh rồi nên chúng tôi đợi một lát.',
          'Mưa càng rơi càng to, chúng tôi đành đợi một lát ở ga tàu điện ngầm.',
          'Trời không mưa nên chúng tôi đi bộ về.',
          'Mưa nhỏ dần rồi, chúng tôi ra ngoài ngay.',
        ],
        correctIndex: 1,
        explanationVi: '越下越大 nghĩa là "càng rơi càng to".',
        grammarId: 'g-hsk3-02',
      },
    ],
  },
  {
    id: 'course-hsk3-13',
    level: 3,
    lessonNumber: 13,
    titleZh: '欢迎你来我家做客',
    titlePinyin: 'Huānyíng nǐ lái wǒ jiā zuòkè',
    titleVi: 'Hoan nghênh bạn đến nhà tôi chơi',
    summaryVi:
      'Học nghi thức xã giao khi đến thăm nhà bạn bè Trung Quốc, tặng quà, mời trà và luyện bổ ngữ xu hướng cùng 一边……一边…….',
    vocabIds: [
      'hsk30-3-093', // 充满
      'hsk30-3-284', // 红茶
      'hsk30-3-299', // 欢乐
      'hsk30-3-325', // 家属
      'hsk30-3-326', // 家乡
      'hsk30-3-459', // 绿茶
      'hsk30-3-489', // 奶茶
      'hsk30-3-526', // 苹果
      'hsk30-3-773', // 香蕉
      'hsk30-3-953', // 做客
    ],
    grammarIds: ['g-hsk3-01', 'g-hsk3-03'],
    dialogue: [
      {
        speaker: '王芳',
        zh: '安娜，快请进来！欢迎你来我家做客！',
        pinyin: 'Ānnà, kuài qǐng jìnlái! Huānyíng nǐ lái wǒ jiā zuòkè!',
        vi: 'Anna, mau mời vào! Hoan nghênh cậu đến nhà mình chơi!',
      },
      {
        speaker: '安娜',
        zh: '打扰啦！这是我从家乡带回来的一点儿茶叶和水果，送给叔叔阿姨。',
        pinyin: 'Dǎrǎo la! Zhè shì wǒ cóng jiāxiāng dài huílái de yìdiǎnr cháyè hé shuǐguǒ, sòng gěi shūshu āyí.',
        vi: 'Làm phiền rồi! Đây là chút trà và trái cây mình mang từ quê về, biếu cô chú.',
      },
      {
        speaker: '王芳',
        zh: '来就来嘛，还带这么多东西，太客气了！快坐下，你想喝绿茶还是红茶？',
        pinyin: 'Lái jiù lái ma, hái dài zhème duō dōngxi, tài kèqi le! Kuài zuòxià, nǐ xiǎng hē lǜchá háishì hóngchá?',
        vi: 'Đến chơi là quý rồi, còn mang nhiều đồ thế, khách sáo quá! Mau ngồi đi, cậu muốn uống trà xanh hay hồng trà?',
      },
      {
        speaker: '安娜',
        zh: '绿茶吧，谢谢！你们家布置得真温馨，一进来就觉得充满了欢乐。',
        pinyin: 'Lǜchá ba, xièxie! Nǐmen jiā bùzhì de zhēn wēnxīn, yí jìnlái jiù juéde chōngmǎn le huānlè.',
        vi: 'Trà xanh nhé, cảm ơn cậu! Nhà cậu bài trí ấm cúng thật đấy, vừa bước vào đã thấy tràn ngập niềm vui.',
      },
      {
        speaker: '王芳',
        zh: '我妈正在厨房做拿手菜呢，我们先一边喝茶吃苹果，一边聊聊天儿！',
        pinyin: 'Wǒ mā zhèngzài chúfáng zuò náshǒucài ne, wǒmen xiān yìbiān hē chá chī píngguǒ, yìbiān liáoliao tiānr!',
        vi: 'Mẹ mình đang nấu món tủ trong bếp đấy, chúng ta cứ vừa uống trà ăn táo vừa trò chuyện trước nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-13-1',
        promptVi: 'Chủ nhà đang ở trong phòng khách mời khách bước vào, nên nói:',
        options: ['请进去！', '请进来！', '请出来！', '请上去！'],
        correctIndex: 1,
        explanationVi: 'Hành động hướng vào trong và tiến về phía người nói nên dùng 进来.',
        grammarId: 'g-hsk3-01',
      },
      {
        id: 'q-hsk3-13-2',
        promptVi: 'Chọn câu diễn tả "Món quà tôi mang từ quê về":',
        sentenceZh: '这是我从家乡带 ______ 的礼物。',
        options: ['回来', '回去', '下来', '出去'],
        correctIndex: 0,
        explanationVi: '带回来 (mang về đây) hướng về nơi người nói đang đứng.',
        grammarId: 'g-hsk3-01',
      },
      {
        id: 'q-hsk3-13-3',
        promptVi: 'Hoàn thành câu "Mọi người vừa uống trà vừa trò chuyện rất vui vẻ":',
        sentenceZh: '大家 ______ 喝茶，______ 聊天儿，非常开心。',
        options: ['一边 / 一边', '越来越 / 越', '除了 / 还', '先 / 再'],
        correctIndex: 0,
        explanationVi: '一边……一边…… diễn tả hai hành động diễn ra cùng lúc.',
        grammarId: 'g-hsk3-03',
      },
      {
        id: 'q-hsk3-13-4',
        promptVi: 'Khi tiễn khách ra cổng và quay trở vào nhà, người khách nói với bạn mình:',
        sentenceZh: '外面冷，你快回 ______ 吧！',
        options: ['来', '去', '进', '出'],
        correctIndex: 1,
        explanationVi: 'Khách đang rời đi, bảo chủ nhà quay vào trong (rời xa phía người nói) nên dùng 回去.',
        grammarId: 'g-hsk3-01',
      },
    ],
  },
  {
    id: 'course-hsk3-14',
    level: 3,
    lessonNumber: 14,
    titleZh: '汉语我学了半年了',
    titlePinyin: 'Hànyǔ wǒ xué le bànnián le',
    titleVi: 'Tiếng Trung tôi học được nửa năm rồi',
    summaryVi:
      'Chia sẻ kinh nghiệm học tiếng Trung, phương pháp luyện nghe nói đọc viết và luyện bổ ngữ thời lượng kết hợp cấu trúc mức độ.',
    vocabIds: [
      'hsk30-3-009', // 班级
      'hsk30-3-042', // 表达
      'hsk30-3-245', // 功课
      'hsk30-3-345', // 交流
      'hsk30-3-410', // 课程
      'hsk30-3-452', // 留学
      'hsk30-3-503', // 念
      'hsk30-3-654', // 收听
      'hsk30-3-699', // 听力
      'hsk30-3-739', // 文化
      'hsk30-3-778', // 写作
    ],
    grammarIds: ['g-hsk3-05', 'g-hsk3-11'],
    dialogue: [
      {
        speaker: '陈浩',
        zh: '安娜，你的中文说得这么流利，你学汉语学了多长时间了？',
        pinyin: 'Ānnà, nǐ de Zhōngwén shuō de zhème liúlì, nǐ xué Hànyǔ xué le duō cháng shíjiān le?',
        vi: 'Anna, tiếng Trung của cậu nói trôi chảy thế, cậu học tiếng Trung được bao lâu rồi?',
      },
      {
        speaker: '安娜',
        zh: '汉语我学了半年了。刚来留学的时候，我听得不太懂，也不太敢跟中国朋友交流。',
        pinyin: 'Hànyǔ wǒ xué le bànnián le. Gāng lái liúxué de shíhou, wǒ tīng de bú tài dǒng, yě bú tài gǎn gēn Zhōngguó péngyou jiāoliú.',
        vi: 'Tiếng Trung mình học được nửa năm rồi. Lúc mới sang du học, mình nghe chưa hiểu lắm, cũng chưa dám giao tiếp với bạn Trung Quốc.',
      },
      {
        speaker: '陈浩',
        zh: '半年就能表达得这么自然，太厉害了！你平时是怎么练习听力和口语的？',
        pinyin: 'Bànnián jiù néng biǎodá de zhème zìrán, tài lìhai le! Nǐ píngshí shì zěnme liànxí tīnglì hé kǒuyǔ de?',
        vi: 'Nửa năm mà đã diễn đạt tự nhiên thế này, giỏi quá! Bình thường cậu luyện nghe và nói thế nào vậy?',
      },
      {
        speaker: '安娜',
        zh: '我每天早上先大声念半个小时课文，再收听中文播客，然后把新词用在日记写作里。',
        pinyin: 'Wǒ měitiān zǎoshang xiān dàshēng niàn bàn ge xiǎoshí kèwén, zài shōutīng Zhōngwén bōkè, ránhòu bǎ xīncí yòng zài rìjì xiězuò lǐ.',
        vi: 'Mỗi sáng mình đọc to bài khóa nửa tiếng trước, sau đó nghe podcast tiếng Trung, rồi dùng từ mới vào việc viết nhật ký.',
      },
      {
        speaker: '陈浩',
        zh: '怪不得你进步得这么快！多了解中国文化，对学好这门课程也特别有帮助。',
        pinyin: 'Guàibude nǐ jìnbù de zhème kuài! Duō liǎojiě Zhōngguó wénhuà, duì xuéhǎo zhè mén kèchéng yě tèbié yǒu bāngzhù.',
        vi: 'Thảo nào cậu tiến bộ nhanh đến thế! Tìm hiểu thêm văn hóa Trung Quốc cũng rất có ích cho việc học tốt môn này.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-14-1',
        promptVi: 'Chọn câu ĐÚNG khi nói "Tôi đã học tiếng Trung được nửa năm rồi (và vẫn đang học)":',
        options: [
          '我学了半年汉语了。',
          '我学汉语了半年。',
          '我半年学了汉语。',
          '我学了汉语半年了。',
        ],
        correctIndex: 0,
        explanationVi: 'Khi có tân ngữ danh từ (汉语), bổ ngữ thời lượng đặt giữa động từ và tân ngữ: V + 了 + Thời lượng + (的) + O + 了.',
        grammarId: 'g-hsk3-05',
      },
      {
        id: 'q-hsk3-14-2',
        promptVi: 'Câu "她的中文说得非常流利" dùng cấu trúc bổ ngữ nào?',
        options: [
          'Bổ ngữ mức độ / trạng thái (V + 得 + Adj)',
          'Bổ ngữ xu hướng',
          'Câu bị động',
          'Câu so sánh',
        ],
        correctIndex: 0,
        explanationVi: '说得非常流利 dùng trợ từ 得 để đánh giá mức độ/trạng thái của động tác nói.',
        grammarId: 'g-hsk3-11',
      },
      {
        id: 'q-hsk3-14-3',
        promptVi: 'Sắp xếp câu "Cô ấy viết chữ Hán rất đẹp" (cần lặp động từ hoặc đảo tân ngữ):',
        options: [
          '她写汉字得很好看。',
          '她写汉字写得很好看。',
          '她得写汉字很好看。',
          '她写得汉字很好看。',
        ],
        correctIndex: 1,
        explanationVi: 'Khi động từ có tân ngữ (写汉字) đi với bổ ngữ trạng thái 得, phải lặp lại động từ: 写汉字写得很好看 (hoặc 汉字她写得很好看).',
        grammarId: 'g-hsk3-11',
      },
      {
        id: 'q-hsk3-14-4',
        promptVi: 'Hoàn thành câu: "Mỗi tối tôi đều ôn bài khoảng một tiếng đồng hồ":',
        sentenceZh: '每天晚上我都复习 ______ 功课。',
        options: ['一个小时', '了', '得一个小时', '一个小时了'],
        correctIndex: 0,
        explanationVi: 'Hành động thói quen không cần 了, đặt thời lượng trực tiếp trước tân ngữ: 复习一个小时功课.',
        grammarId: 'g-hsk3-05',
      },
    ],
  },
  {
    id: 'course-hsk3-15',
    level: 3,
    lessonNumber: 15,
    titleZh: '别担心，检查过了',
    titlePinyin: 'Bié dānxīn, jiǎnchá guò le',
    titleVi: 'Đừng lo lắng, đã kiểm tra rồi',
    summaryVi:
      'Trao đổi về khám sức khỏe, phòng bệnh, giữ gìn thể chất và ôn luyện câu chữ 把 cùng bổ ngữ khả năng.',
    vocabIds: [
      'hsk30-3-054', // 不安
      'hsk30-3-119', // 大夫
      'hsk30-3-417', // 困
      'hsk30-3-466', // 毛病
      'hsk30-3-596', // 伤
      'hsk30-3-634', // 食品
      'hsk30-3-661', // 受伤
      'hsk30-3-705', // 痛
      'hsk30-3-706', // 痛苦
      'hsk30-3-801', // 训练
      'hsk30-3-829', // 营养
    ],
    grammarIds: ['g-hsk3-07', 'g-hsk3-04'],
    dialogue: [
      {
        speaker: '小美',
        zh: '大卫，听说你昨天踢球不小心受伤了，现在腿还痛不痛？我很不安。',
        pinyin: 'Dàwèi, tīngshuō nǐ zuótiān tīqiú bù xiǎoxīn shòushāng le, xiànzài tuǐ hái tòng bu tòng? Wǒ hěn bù’ān.',
        vi: 'David, nghe nói hôm qua cậu đá bóng không cẩn thận bị thương, giờ chân còn đau không? Mình lo lắm.',
      },
      {
        speaker: '大卫',
        zh: '别担心，早上大夫已经帮我检查过了，骨头没毛病，只是轻微扭伤。',
        pinyin: 'Bié dānxīn, zǎoshang dàifu yǐjīng bāng wǒ jiǎnchá guò le, gǔtou méi máobìng, zhǐshì qīngwēi niǔshāng.',
        vi: 'Đừng lo, sáng nay bác sĩ đã khám cho mình rồi, xương không có vấn đề gì, chỉ bị bong gân nhẹ thôi.',
      },
      {
        speaker: '小美',
        zh: '那就好！不过这几天你千万别去训练了，得好好把伤养好。',
        pinyin: 'Nà jiù hǎo! Búguò zhè jǐ tiān nǐ qiānwàn bié qù xùnliàn le, děi hǎohǎo bǎ shāng yǎnghǎo.',
        vi: 'Thế thì tốt rồi! Nhưng mấy ngày này cậu tuyệt đối đừng đi tập nữa, phải dưỡng thương cho thật tốt.',
      },
      {
        speaker: '大卫',
        zh: '大夫也这么说，让我按时把药吃了，多吃有营养的食品，别熬夜。',
        pinyin: 'Dàifu yě zhème shuō, ràng wǒ ànshí bǎ yào chī le, duō chī yǒu yíngyǎng de shípǐn, bié áoyè.',
        vi: 'Bác sĩ cũng nói thế, bảo mình uống thuốc đúng giờ, ăn nhiều thực phẩm bổ dưỡng, đừng thức khuya.',
      },
      {
        speaker: '小美',
        zh: '对了，这几天上下楼梯方不方便？如果走不动，一定要叫朋友帮忙啊！',
        pinyin: 'Duìle, zhè jǐ tiān shàngxià lóutī fāng bu fāngbiàn? Rúguǒ zǒu bú dòng, yídìng yào jiào péngyou bāngmáng a!',
        vi: 'À này, mấy hôm nay lên xuống cầu thang có tiện không? Nếu đi không nổi thì nhất định phải gọi bạn bè giúp đấy!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-15-1',
        promptVi: 'Trong câu "如果走不动，就叫朋友帮忙", cụm "走不动" có nghĩa là:',
        options: [
          'Không muốn đi',
          'Đi không nổi (không đủ sức để đi tiếp)',
          'Chưa từng đi',
          'Đang đi rất nhanh',
        ],
        correctIndex: 1,
        explanationVi: 'V + 不动 là bổ ngữ khả năng diễn tả không đủ sức lực để thực hiện hành động (走不动 = đi không nổi).',
        grammarId: 'g-hsk3-04',
      },
      {
        id: 'q-hsk3-15-2',
        promptVi: 'Chọn câu chữ 把 ĐÚNG để khuyên "Hãy uống hết thuốc đúng giờ":',
        options: [
          '请按时把药喝完。',
          '请把药按时喝。',
          '请按时喝把药完。',
          '把药请按时喝完。',
        ],
        correctIndex: 0,
        explanationVi: 'Trạng ngữ 按时 đặt trước 把, động từ có bổ ngữ kết quả 喝完.',
        grammarId: 'g-hsk3-07',
      },
      {
        id: 'q-hsk3-15-3',
        promptVi: 'Dạng phủ định của "把伤养好" (chưa dưỡng khỏi vết thương) là:',
        options: [
          '还没把伤养好',
          '把伤还没养好',
          '把伤养没好',
          '没养好把伤',
        ],
        correctIndex: 0,
        explanationVi: 'Phó từ phủ định 还没 bắt buộc đặt TRƯỚC chữ 把.',
        grammarId: 'g-hsk3-07',
      },
      {
        id: 'q-hsk3-15-4',
        promptVi: 'Điền bổ ngữ khả năng phù hợp: "Mắt tôi mỏi đến mức mở không lên nữa":',
        sentenceZh: '我太困了，眼睛都睁 ______ 了。',
        options: ['不开', '得开', '没开', '不完'],
        correctIndex: 0,
        explanationVi: '睁不开 nghĩa là "không mở ra nổi".',
        grammarId: 'g-hsk3-04',
      },
    ],
  },
  {
    id: 'course-hsk3-16',
    level: 3,
    lessonNumber: 16,
    titleZh: '生活可以更美好',
    titlePinyin: 'Shēnghuó kěyǐ gèng měihǎo',
    titleVi: 'Cuộc sống có thể trở nên tốt đẹp hơn',
    summaryVi:
      'Bàn về thái độ sống tích cực, mục tiêu cá nhân và luyện cấu trúc 除了……以外 cùng 越来越…….',
    vocabIds: [
      'hsk30-3-198', // 福
      'hsk30-3-305', // 积极
      'hsk30-3-306', // 积极性
      'hsk30-3-424', // 乐
      'hsk30-3-426', // 乐观
      'hsk30-3-464', // 满足
      'hsk30-3-471', // 美好
      'hsk30-3-487', // 目标
      'hsk30-3-750', // 希望
      'hsk30-3-787', // 幸福
      'hsk30-3-851', // 愿望
    ],
    grammarIds: ['g-hsk3-09', 'g-hsk3-02'],
    dialogue: [
      {
        speaker: '李明',
        zh: '小美，感觉你最近状态特别好，每天都充满积极性，有什么秘诀吗？',
        pinyin: 'Xiǎoměi, gǎnjué nǐ zuìjìn zhuàngtài tèbié hǎo, měitiān dōu chōngmǎn jījíxìng, yǒu shénme mìjué ma?',
        vi: 'Tiểu Mỹ, cảm giác dạo này tinh thần cậu cực kỳ tốt, ngày nào cũng tràn đầy năng lượng tích cực, có bí quyết gì không?',
      },
      {
        speaker: '小美',
        zh: '其实很简单！我给自己定了一些小目标，除了工作以外，每周还抽出时间运动和看书。',
        pinyin: 'Qíshí hěn jiǎndān! Wǒ gěi zìjǐ dìng le yìxiē xiǎo mùbiāo, chúle gōngzuò yǐwài, měi zhōu hái chōuchū shíjiān yùndòng hé kànshū.',
        vi: 'Thật ra rất đơn giản! Mình đặt cho bản thân vài mục tiêu nhỏ, ngoài công việc ra, mỗi tuần còn dành thời gian tập thể dục và đọc sách.',
      },
      {
        speaker: '李明',
        zh: '难怪！我以前每天下班就刷手机，反而越来越累。',
        pinyin: 'Nánguài! Wǒ yǐqián měitiān xiàbān jiù shuā shǒujī, fǎn’ér yuèláiyuè lèi.',
        vi: 'Thảo nào! Trước đây mình cứ tan làm là lướt điện thoại, ngược lại càng ngày càng mệt.',
      },
      {
        speaker: '小美',
        zh: '只要保持乐观的心态，多去发现身边的美好，你会觉得生活越来越幸福、越来越满足。',
        pinyin: 'Zhǐyào bǎochí lèguān de xīntài, duō qù fāxiàn shēnbiān de měihǎo, nǐ huì juéde shēnghuó yuèláiyuè xìngfú, yuèláiyuè mǎnzú.',
        vi: 'Chỉ cần giữ tâm thái lạc quan, chịu khó khám phá những điều tốt đẹp xung quanh, cậu sẽ thấy cuộc sống ngày càng hạnh phúc, ngày càng viên mãn.',
      },
      {
        speaker: '李明',
        zh: '你说得太对了！我希望从今天开始改变习惯，让生活变得更美好！',
        pinyin: 'Nǐ shuō de tài duì le! Wǒ xīwàng cóng jīntiān kāishǐ gǎibiàn xíguàn, ràng shēnghuó biàn de gèng měihǎo!',
        vi: 'Cậu nói chí phải! Mình hy vọng từ hôm nay sẽ bắt đầu thay đổi thói quen, khiến cuộc sống trở nên tốt đẹp hơn!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-16-1',
        promptVi: 'Hoàn thành câu: "Ngoài tập thể dục ra, tôi còn thích đọc sách và nấu ăn":',
        sentenceZh: '______ 运动以外，我 ______ 喜欢看书和做饭。',
        options: ['除了 / 还', '除了 / 都', '如果 / 就', '只要 / 也'],
        correctIndex: 0,
        explanationVi: '除了……以外，还…… dùng để liệt kê bổ sung thêm sở thích.',
        grammarId: 'g-hsk3-09',
      },
      {
        id: 'q-hsk3-16-2',
        promptVi: 'Chọn câu diễn tả "Cuộc sống ngày càng tốt đẹp hơn":',
        options: [
          '生活越来越美好了。',
          '生活越来越很美好了。',
          '生活越美好越了。',
          '生活更越来越美好。',
        ],
        correctIndex: 0,
        explanationVi: '越来越 + tính từ + 了 không đi kèm 很 hay 更.',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-16-3',
        promptVi: 'Chọn câu dùng ĐÚNG cấu trúc 越 A 越 B:',
        options: [
          '心态越乐观，生活越幸福。',
          '心态越来越乐观，生活越来越越幸福。',
          '越心态乐观，越生活幸福。',
          '心态乐观越，生活幸福越。',
        ],
        correctIndex: 0,
        explanationVi: 'Chủ ngữ đặt trước 越: 心态越乐观，生活越幸福 (Tâm thái càng lạc quan, cuộc sống càng hạnh phúc).',
        grammarId: 'g-hsk3-02',
      },
      {
        id: 'q-hsk3-16-4',
        promptVi: 'Câu "除了工作，他什么爱好都没有" mang ý nghĩa gì?',
        options: [
          'Ngoài công việc, anh ấy còn có rất nhiều sở thích.',
          'Ngoài công việc ra, anh ấy không có sở thích nào khác.',
          'Anh ấy không thích công việc của mình.',
          'Anh ấy có tất cả mọi sở thích trừ việc làm.',
        ],
        correctIndex: 1,
        explanationVi: '除了 A，……都 + phủ định nhấn mạnh sự loại trừ hoàn toàn.',
        grammarId: 'g-hsk3-09',
      },
    ],
  },
  {
    id: 'course-hsk3-17',
    level: 3,
    lessonNumber: 17,
    titleZh: '人与自然',
    titlePinyin: 'Rén yǔ zìrán',
    titleVi: 'Con người và thiên nhiên',
    summaryVi:
      'Thảo luận về bảo vệ môi trường, tiết kiệm tài nguyên và luyện câu bị động 被 kết hợp câu chữ 把.',
    vocabIds: [
      'hsk30-3-018', // 保护
      'hsk30-3-130', // 当地
      'hsk30-3-193', // 风险
      'hsk30-3-297', // 环保
      'hsk30-3-298', // 环境
      'hsk30-3-353', // 节约
      'hsk30-3-397', // 开发
      'hsk30-3-536', // 气候
      'hsk30-3-563', // 全球
      'hsk30-3-940', // 自然
    ],
    grammarIds: ['g-hsk3-12', 'g-hsk3-08'],
    dialogue: [
      {
        speaker: '陈浩',
        zh: '你看这篇报道了吗？全球气候变化越来越明显，很多地区的自然环境都被破坏了。',
        pinyin: 'Nǐ kàn zhè piān bàodào le ma? Quánqiú qìhòu biànhuà yuèláiyuè míngxiǎn, hěn duō dìqū de zìrán huánjìng dōu bèi pòhuài le.',
        vi: 'Cậu đọc bài báo này chưa? Biến đổi khí hậu toàn cầu ngày càng rõ rệt, môi trường tự nhiên ở nhiều khu vực đều bị phá hủy rồi.',
      },
      {
        speaker: '王芳',
        zh: '是啊，如果人类只顾着开发资源而不注意保护，最终会给自己带来很大的风险。',
        pinyin: 'Shì a, rúguǒ rénlèi zhǐ gùzhe kāifā zīyuán ér bú zhùyì bǎohù, zuìzhōng huì gěi zìjǐ dàilái hěn dà de fēngxiǎn.',
        vi: 'Đúng thế, nếu con người chỉ mải khai thác tài nguyên mà không chú ý bảo vệ, cuối cùng sẽ tự mang lại rủi ro rất lớn cho chính mình.',
      },
      {
        speaker: '陈浩',
        zh: '其实环保可以从身边小事做起，比如节约用水用电，出门少用一次性塑料袋。',
        pinyin: 'Qíshí huánbǎo kěyǐ cóng shēnbiān xiǎoshì zuòqǐ, bǐrú jiéyuē yòngshuǐ yòngdiàn, chūmén shǎo yòng yícìxìng sùliàodài.',
        vi: 'Thật ra bảo vệ môi trường có thể bắt đầu từ những việc nhỏ xung quanh, ví dụ tiết kiệm điện nước, ra ngoài hạn chế dùng túi nilon một lần.',
      },
      {
        speaker: '王芳',
        zh: '没错！我们小区现在提倡垃圾分类，大家都会把可回收的东西放到指定垃圾桶里。',
        pinyin: 'Méicuò! Wǒmen xiǎoqū xiànzài tíchàng lājī fēnlèi, dàjiā dōu huì bǎ kě huíshōu de dōngxi fàng dào zhǐdìng lājītǒng lǐ.',
        vi: 'Chuẩn luôn! Khu dân cư mình giờ đang khuyến khích phân loại rác, mọi người đều bỏ đồ tái chế vào đúng thùng rác quy định.',
      },
      {
        speaker: '陈浩',
        zh: '只要每个人都行动起来，人与自然一定能和谐相处！',
        pinyin: 'Zhǐyào měi gè rén dōu xíngdòng qǐlái, rén yǔ zìrán yídìng néng héxié xiāngchǔ!',
        vi: 'Chỉ cần mỗi người đều bắt tay hành động, con người và thiên nhiên nhất định sẽ chung sống hài hòa!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-17-1',
        promptVi: 'Hoàn thành câu bị động: "Rất nhiều dòng sông đã bị ô nhiễm rồi":',
        sentenceZh: '很多河流都 ______ 污染了。',
        options: ['把', '被', '跟', '对'],
        correctIndex: 1,
        explanationVi: '河流 (dòng sông) là đối tượng chịu tác động nên dùng câu bị động 被.',
        grammarId: 'g-hsk3-12',
      },
      {
        id: 'q-hsk3-17-2',
        promptVi: 'Chọn câu chữ 把 đúng khi nói "Hãy bỏ chai nhựa vào thùng rác tái chế":',
        options: [
          '请把塑料瓶放到可回收垃圾桶里。',
          '请把可回收垃圾桶放到塑料瓶里。',
          '请放到把塑料瓶可回收垃圾桶里。',
          '请把塑料瓶放在可回收。',
        ],
        correctIndex: 0,
        explanationVi: '把 + Vật (塑料瓶) + 放到 + Vị trí (可回收垃圾桶里).',
        grammarId: 'g-hsk3-08',
      },
      {
        id: 'q-hsk3-17-3',
        promptVi: 'Chọn câu bị động phủ định ĐÚNG ("Khu rừng này chưa bị phá hoại"):',
        options: [
          '这片森林没有被破坏。',
          '这片森林被没有破坏。',
          '没有这片森林被破坏。',
          '这片森林被破坏没有。',
        ],
        correctIndex: 0,
        explanationVi: 'Phủ định 没有 đặt trước 被: 没有被破坏.',
        grammarId: 'g-hsk3-12',
      },
      {
        id: 'q-hsk3-17-4',
        promptVi: 'Hoàn thành câu "Chúng ta biến mảnh đất trống này thành một công viên nhỏ":',
        sentenceZh: '我们把这块空地变 ______ 了一个小公园。',
        options: ['成', '在', '给', '到'],
        correctIndex: 0,
        explanationVi: '把 A 变成 B nghĩa là "biến A thành B".',
        grammarId: 'g-hsk3-08',
      },
    ],
  },
  {
    id: 'course-hsk3-18',
    level: 3,
    lessonNumber: 18,
    titleZh: '科技与世界',
    titlePinyin: 'Kējì yǔ shìjiè',
    titleVi: 'Khoa học công nghệ và thế giới',
    summaryVi:
      'Bàn về tác động của công nghệ, sáng tạo và tự động hóa tới đời sống hiện đại; tổng ôn câu so sánh 跟……一样 và bổ ngữ mức độ.',
    vocabIds: [
      'hsk30-3-068', // 采用
      'hsk30-3-105', // 创新
      'hsk30-3-107', // 创造
      'hsk30-3-144', // 电子邮件
      'hsk30-3-166', // 发达
      'hsk30-3-168', // 发明
      'hsk30-3-172', // 发展
      'hsk30-3-236', // 工具
      'hsk30-3-304', // 机器
      'hsk30-3-319', // 技术
      'hsk30-3-405', // 科技
      'hsk30-3-938', // 自动
    ],
    grammarIds: ['g-hsk3-06', 'g-hsk3-11'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '现在的科技发展得真快！以前写信要等好几天，现在发电子邮件一秒就能收到。',
        pinyin: 'Xiànzài de kējì fāzhǎn de zhēn kuài! Yǐqián xiěxìn yào děng hǎo jǐ tiān, xiànzài fā diànzǐ yóujiàn yì miǎo jiù néng shōudào.',
        vi: 'Khoa học công nghệ bây giờ phát triển nhanh thật đấy! Trước kia viết thư phải đợi mấy ngày, nay gửi email một giây là nhận được.',
      },
      {
        speaker: '李明',
        zh: '是啊，互联网和智能手机已经成了我们生活和工作中最重要的工具。',
        pinyin: 'Shì a, hùliánwǎng hé zhìnéng shǒujī yǐjīng chéng le wǒmen shēnghuó hé gōngzuò zhōng zuì zhòngyào de gōngjù.',
        vi: 'Đúng vậy, internet và điện thoại thông minh đã trở thành công cụ quan trọng nhất trong cuộc sống và công việc của chúng ta.',
      },
      {
        speaker: '大卫',
        zh: '很多工厂还采用了自动机器和新技术，效率提高得让人吃惊！',
        pinyin: 'Hěn duō gōngchǎng hái cǎiyòng le zìdòng jīqì hé xīn jìshù, xiàolǜ tígāo de ràng rén chījīng!',
        vi: 'Rất nhiều nhà máy còn áp dụng máy móc tự động và công nghệ mới, hiệu suất tăng lên khiến người ta kinh ngạc!',
      },
      {
        speaker: '李明',
        zh: '现在的世界跟二十年前完全不一样了。不断发明和创新，让我们能创造更多可能。',
        pinyin: 'Xiànzài de shìjiè gēn èrshí nián qián wánquán bù yíyàng le. Búduàn fāmíng hé chuàngxīn, ràng wǒmen néng chuàngzào gèng duō kěnéng.',
        vi: 'Thế giới hiện nay hoàn toàn khác so với hai mươi năm trước. Không ngừng phát minh và đổi mới giúp chúng ta tạo ra nhiều khả năng hơn nữa.',
      },
      {
        speaker: '大卫',
        zh: '没错，不过技术再发达，我们也要合理使用，不能过度依赖手机啊！',
        pinyin: 'Méicuò, búguò jìshù zài fādá, wǒmen yě yào hélǐ shǐyòng, bù néng guòdù yīlài shǒujī a!',
        vi: 'Chuẩn rồi, nhưng công nghệ có phát triển đến đâu, chúng ta cũng phải sử dụng hợp lý, không thể quá phụ thuộc vào điện thoại được!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk3-18-1',
        promptVi: 'Hoàn thành câu bổ ngữ mức độ: "Công nghệ phát triển nhanh đến mức ai cũng bất ngờ":',
        sentenceZh: '科技发展 ______ 大家都感到很吃惊。',
        options: ['得', '的', '地', '了'],
        correctIndex: 0,
        explanationVi: 'Dùng trợ từ 得 nối động từ 发展 với mệnh đề miêu tả mức độ.',
        grammarId: 'g-hsk3-11',
      },
      {
        id: 'q-hsk3-18-2',
        promptVi: 'Chọn câu so sánh ĐÚNG ("Thế giới hôm nay khác hẳn với quá khứ"):',
        options: [
          '今天的世界跟过去完全不一样。',
          '今天的世界一样跟过去完全不。',
          '今天的世界比过去不一样。',
          '今天的世界跟过去不完全一样吗。',
        ],
        correctIndex: 0,
        explanationVi: 'A 跟 B (完全) 不一样 diễn tả A hoàn toàn khác B.',
        grammarId: 'g-hsk3-06',
      },
      {
        id: 'q-hsk3-18-3',
        promptVi: 'Trong câu "这台机器操作起来跟手机一样简单", câu này có nghĩa là:',
        options: [
          'Chiếc máy này khó thao tác hơn điện thoại.',
          'Chiếc máy này thao tác đơn giản như điện thoại vậy.',
          'Chiếc máy này giống hệt một chiếc điện thoại.',
          'Chiếc máy này đơn giản hơn điện thoại nhiều.',
        ],
        correctIndex: 1,
        explanationVi: '跟手机一样简单 nghĩa là "đơn giản ngang với điện thoại".',
        grammarId: 'g-hsk3-06',
      },
      {
        id: 'q-hsk3-18-4',
        promptVi: 'Chọn câu diễn tả "Tốc độ mạng nhanh đến mức tải phim chỉ mất vài giây":',
        options: [
          '网速快得下载电影只要几秒钟。',
          '网速快的下载电影只要几秒钟。',
          '网速快地下载电影只要几秒钟。',
          '网速得快下载电影只要几秒钟。',
        ],
        correctIndex: 0,
        explanationVi: 'Tính từ (快) + 得 + Mệnh đề kết quả/mức độ.',
        grammarId: 'g-hsk3-11',
      },
    ],
  },
];
