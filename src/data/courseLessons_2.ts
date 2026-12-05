import type { CourseLesson } from '../types';

export const COURSE_LESSONS_2: CourseLesson[] = [
  // =========================================================================
  // HSK 3.0 Cấp 2 — 15 Bài khóa theo lộ trình 《新HSK教程2》
  // =========================================================================
  {
    id: 'course-hsk2-01',
    level: 2,
    lessonNumber: 1,
    titleZh: '她请我们吃了北京烤鸭',
    titlePinyin: 'Tā qǐng wǒmen chī le Běijīng kǎoyā',
    titleVi: 'Cô ấy mời chúng tôi ăn vịt quay Bắc Kinh',
    summaryVi:
      'Kể lại bữa tiệc ẩm thực ở nhà hàng, dùng phủ định 不 vs 没 cho hành động quá khứ và bổ ngữ kết quả cơ bản (吃饱, 吃完).',
    vocabIds: [
      'hsk30-2-424', // 请客
      'hsk30-2-148', // 饭馆
      'hsk30-2-047', // 菜单
      'hsk30-2-551', // 味道
      'hsk30-2-542', // 碗
      'hsk30-2-319', // 筷子
      'hsk30-2-013', // 饱
      'hsk30-2-665', // 鱼
      'hsk30-2-286', // 酒
      'hsk30-2-170', // 干杯
      'hsk30-2-468', // 食物
      'hsk30-2-108', // 道
    ],
    grammarIds: ['g-hsk2-02', 'g-hsk2-07'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '小雪，听说昨天林老师请客了，你们去了哪家饭馆？',
        pinyin: 'Xiǎoxuě, tīngshuō zuótiān Lín lǎoshī qǐngkè le, nǐmen qù le nǎ jiā fànguǎn?',
        vi: 'Tiểu Tuyết, nghe nói hôm qua cô Lâm mời khách à, các bạn đã đi nhà hàng nào thế?',
      },
      {
        speaker: '小雪',
        zh: '我们去了一家很有名的老饭馆，她请我们吃了北京烤鸭！',
        pinyin: 'Wǒmen qù le yì jiā hěn yǒumíng de lǎo fànguǎn, tā qǐng wǒmen chī le Běijīng kǎoyā!',
        vi: 'Chúng mình đến một nhà hàng lâu đời rất nổi tiếng, cô ấy mời chúng mình ăn vịt quay Bắc Kinh!',
      },
      {
        speaker: '大卫',
        zh: '真羡慕！菜单上还有什么好吃的菜？',
        pinyin: 'Zhēn xiànmù! Càidān shàng hái yǒu shénme hǎochī de cài?',
        vi: 'Ghen tị thật đấy! Trên thực đơn còn có món gì ngon nữa không?',
      },
      {
        speaker: '小雪',
        zh: '我们还点了一道鱼和两碗汤，味道好极了！可惜你昨天没去。',
        pinyin: 'Wǒmen hái diǎn le yí dào yú hé liǎng wǎn tāng, wèidao hǎo jí le! Kěxī nǐ zuótiān méi qù.',
        vi: 'Chúng mình còn gọi một món cá và hai bát canh, hương vị ngon tuyệt cú mèo! Tiếc là hôm qua bạn không đi.',
      },
      {
        speaker: '大卫',
        zh: '我昨天没空，晚上也没喝酒。你们都吃饱了吗？',
        pinyin: 'Wǒ zuótiān méi kòng, wǎnshang yě méi hējiǔ. Nǐmen dōu chībǎo le ma?',
        vi: 'Hôm qua mình không rảnh, buổi tối cũng không uống rượu. Mọi người đều ăn no rồi chứ?',
      },
      {
        speaker: '小雪',
        zh: '吃饱了！大家一边用筷子夹菜，一边举杯干杯，特别开心。',
        pinyin: 'Chībǎo le! Dàjiā yìbiān yòng kuàizi jiācài, yìbiān jǔbēi gānbēi, tèbié kāixīn.',
        vi: 'No căng luôn! Mọi người vừa dùng đũa gắp thức ăn, vừa nâng ly cạn chén, vui lắm luôn.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-01-1',
        promptVi: 'Phủ định hành động đã không xảy ra trong quá khứ ("Hôm qua anh ấy không ăn vịt quay"):',
        sentenceZh: '昨天他 ______ 吃北京烤鸭。',
        options: ['不', '没', '别', '比'],
        correctIndex: 1,
        explanationVi:
          'Phủ định hành động trong quá khứ dùng 没(有), không dùng 不.',
        grammarId: 'g-hsk2-02',
      },
      {
        id: 'q-hsk2-01-2',
        promptVi: 'Chọn bổ ngữ kết quả đúng cho câu "Món vịt quay này tôi đã ăn no rồi":',
        sentenceZh: '北京烤鸭味道很好，我已经吃 ______ 了。',
        options: ['懂', '见', '饱', '离'],
        correctIndex: 2,
        explanationVi:
          '吃饱 (chībǎo) là động từ + bổ ngữ kết quả 饱, nghĩa là "ăn no".',
        grammarId: 'g-hsk2-07',
      },
      {
        id: 'q-hsk2-01-3',
        promptVi: 'Câu nào dùng ĐÚNG từ phủ định 不 cho thói quen hiện tại?',
        options: [
          '我平时不喝酒。',
          '我昨天不喝酒。',
          '我刚才不吃鱼。',
          '她上个月不去饭馆。',
        ],
        correctIndex: 0,
        explanationVi:
          '不 dùng để phủ định thói quen, sở thích hoặc hiện tại/tương lai (我平时不喝酒).',
        grammarId: 'g-hsk2-02',
      },
      {
        id: 'q-hsk2-01-4',
        promptVi: 'Dạng phủ định đúng của "饭都吃完了" (Cơm đã ăn xong hết rồi) là:',
        options: [
          '饭还没吃完。',
          '饭还不吃完了。',
          '饭还没吃完了。',
          '饭不是吃完。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định bổ ngữ kết quả dùng 没(有) + V + Bổ ngữ kết quả và KHÔNG thêm 了 ở cuối.',
        grammarId: 'g-hsk2-07',
      },
    ],
  },
  {
    id: 'course-hsk2-02',
    level: 2,
    lessonNumber: 2,
    titleZh: '还是打车去北大吧',
    titlePinyin: 'Háishi dǎchē qù Běidà ba',
    titleVi: 'Hay là bắt taxi đến Đại học Bắc Kinh đi',
    summaryVi:
      'Thương lượng phương tiện đi lại (taxi, tàu điện ngầm, xe buýt, xe đạp) với 还是……吧 và giới từ chỉ khoảng cách 离.',
    vocabIds: [
      'hsk30-2-073', // 出租车
      'hsk30-2-179', // 公共汽车
      'hsk30-2-180', // 公交车
      'hsk30-2-112', // 地铁
      'hsk30-2-113', // 地铁站
      'hsk30-2-409', // 骑
      'hsk30-2-731', // 自行车
      'hsk30-2-149', // 方便
      'hsk30-2-328', // 离
      'hsk30-2-280', // 近
      'hsk30-2-158', // 分钟
      'hsk30-2-110', // 道路
    ],
    grammarIds: ['g-hsk2-01', 'g-hsk2-05'],
    dialogue: [
      {
        speaker: '李文',
        zh: '安娜，我们下午怎么去北大？骑自行车还是坐公交车？',
        pinyin: 'Ānnà, wǒmen xiàwǔ zěnme qù Běidà? Qí zìxíngchē háishi zuò gōngjiāochē?',
        vi: 'Anna, chiều nay chúng mình đi Đại học Bắc Kinh bằng gì? Đạp xe hay đi xe buýt?',
      },
      {
        speaker: '安娜',
        zh: '我们学校离北大有点儿远，骑自行车大概要四十分钟。',
        pinyin: 'Wǒmen xuéxiào lí Běidà yǒudiǎnr yuǎn, qí zìxíngchē dàgài yào sìshí fēnzhōng.',
        vi: 'Trường mình cách Đại học Bắc Kinh hơi xa, đạp xe chắc phải mất 40 phút.',
      },
      {
        speaker: '李文',
        zh: '那坐地铁怎么样？地铁站离这儿很近。',
        pinyin: 'Nà zuò dìtiě zěnmeyàng? Dìtiězhàn lí zhèr hěn jìn.',
        vi: 'Thế đi tàu điện ngầm thì sao? Ga tàu điện ngầm cách đây rất gần.',
      },
      {
        speaker: '安娜',
        zh: '但是现在快下雨了，而且我们要带很多书，还是打车去北大吧！',
        pinyin: 'Dànshì xiànzài kuài xiàyǔ le, érqiě wǒmen yào dài hěn duō shū, háishi dǎchē qù Běidà ba!',
        vi: 'Nhưng giờ sắp mưa rồi, với lại chúng mình phải mang nhiều sách, hay là bắt taxi đến Bắc Đại đi!',
      },
      {
        speaker: '李文',
        zh: '好主意！坐出租车只要十五分钟，最方便了。我们现在就出发吧！',
        pinyin: 'Hǎo zhǔyi! Zuò chūzūchē zhǐ yào shíwǔ fēnzhōng, zuì fāngbiàn le. Wǒmen xiànzài jiù chūfā ba!',
        vi: 'Ý hay đấy! Đi taxi chỉ mất 15 phút, tiện nhất luôn. Chúng mình xuất phát ngay bây giờ nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-02-1',
        promptVi: 'Hoàn thành câu chỉ khoảng cách "Ga tàu điện ngầm cách nhà tôi rất gần":',
        sentenceZh: '地铁站 ______ 我家很近。',
        options: ['在', '离', '比', '从'],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc A + 离 + B + 很近 / 很远 dùng để nói khoảng cách giữa hai địa điểm.',
        grammarId: 'g-hsk2-05',
      },
      {
        id: 'q-hsk2-02-2',
        promptVi: 'Cấu trúc "还是 + Hành động + 吧" trong "还是打车去北大吧" biểu thị điều gì?',
        options: [
          'Hỏi Có/Không',
          'Đưa ra đề nghị lựa chọn phương án tốt hơn',
          'Diễn tả hành động đã hoàn thành',
          'Phủ định trong quá khứ',
        ],
        correctIndex: 1,
        explanationVi:
          '还是……吧 dùng để đề xuất một lựa chọn hợp lý hơn sau khi cân nhắc ("hay là... đi/nhé").',
        grammarId: 'g-hsk2-01',
      },
      {
        id: 'q-hsk2-02-3',
        promptVi: 'Chọn câu hỏi khoảng cách ĐÚNG ngữ pháp:',
        options: [
          '北大离这儿远不远？',
          '北大在这儿远不远？',
          '离北大这儿远吗？',
          '北大离远这儿吗？',
        ],
        correctIndex: 0,
        explanationVi:
          'Trật tự chuẩn là: Điểm A + 离 + Điểm B + 远不远 / 多远？',
        grammarId: 'g-hsk2-05',
      },
      {
        id: 'q-hsk2-02-4',
        promptVi: 'Chọn trợ từ ngữ khí phù hợp cho lời đề nghị nhẹ nhàng:',
        sentenceZh: '外面下雨了，我们坐地铁回家 ______ 。',
        options: ['吗', '呢', '吧', '过'],
        correctIndex: 2,
        explanationVi:
          'Trợ từ ngữ khí 吧 đặt cuối câu để đưa ra đề nghị, thương lượng thân mật.',
        grammarId: 'g-hsk2-01',
      },
    ],
  },
  {
    id: 'course-hsk2-03',
    level: 2,
    lessonNumber: 3,
    titleZh: '我想去西安旅游',
    titlePinyin: "Wǒ xiǎng qù Xī'ān lǚyóu",
    titleVi: 'Tôi muốn đi du lịch Tây An',
    summaryVi:
      'Lên kế hoạch du lịch, nói lý do và kết quả với 因为……所以…… cùng trải nghiệm quá khứ với 过.',
    vocabIds: [
      'hsk30-2-352', // 旅游
      'hsk30-2-351', // 旅行
      'hsk30-2-287', // 酒店
      'hsk30-2-220', // 护照
      'hsk30-2-695', // 照相
      'hsk30-2-570', // 相机
      'hsk30-2-048', // 参观
      'hsk30-2-239', // 计划
      'hsk30-2-084', // 打算
      'hsk30-2-068', // 出门
      'hsk30-2-272', // 街
      'hsk30-2-195', // 广场
    ],
    grammarIds: ['g-hsk2-04', 'g-hsk2-12'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '大卫，下个月放假你有什么旅游计划？',
        pinyin: 'Dàwèi, xià gè yuè fàngjià nǐ yǒu shénme lǚyóu jìhuà?',
        vi: 'David, tháng sau được nghỉ bạn có kế hoạch du lịch gì không?',
      },
      {
        speaker: '大卫',
        zh: '因为我没去过西安，所以我打算去西安旅游。',
        pinyin: "Yīnwèi wǒ méi qùguo Xī'ān, suǒyǐ wǒ dǎsuàn qù Xī'ān lǚyóu.",
        vi: 'Vì mình chưa từng đến Tây An nên mình định đi du lịch Tây An.',
      },
      {
        speaker: '小兰',
        zh: '西安太棒了！我去年去过一次，还参观了兵马俑和古城墙。',
        pinyin: "Xī'ān tài bàng le! Wǒ qùnián qùguo yí cì, hái cānguān le Bīngmǎyǒng hé gǔchéngqiáng.",
        vi: 'Tây An tuyệt lắm! Năm ngoái mình đã đi một lần, còn tham quan Đội quân Đất nung và tường thành cổ nữa.',
      },
      {
        speaker: '大卫',
        zh: '真的吗？我已经订好酒店了，出门的时候还要记得带护照和相机！',
        pinyin: 'Zhēn de ma? Wǒ yǐjīng dìng hǎo jiǔdiàn le, chūmén de shíhou hái yào jìde dài hùzhào hé xiàngjī!',
        vi: 'Thật à? Mình đã đặt xong khách sạn rồi, lúc ra khỏi nhà còn phải nhớ mang hộ chiếu và máy ảnh nữa!',
      },
      {
        speaker: '小兰',
        zh: '对了，你一定要去大雁塔广场照相，晚上那条街特别美！',
        pinyin: 'Duìle, nǐ yídìng yào qù Dàyàntǎ guǎngchǎng zhàoxiàng, wǎnshang nà tiáo jiē tèbié měi!',
        vi: 'À đúng rồi, bạn nhất định phải đến quảng trường Đại Nhạn Tháp chụp ảnh nhé, buổi tối con phố đó đẹp mê ly luôn!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-03-1',
        promptVi: 'Chọn cặp liên từ nhân quả thích hợp:',
        sentenceZh: '______ 我很喜欢历史，______ 我想去西安旅游。',
        options: [
          '虽然……但是……',
          '因为……所以……',
          '不但……而且……',
          '如果……就……',
        ],
        correctIndex: 1,
        explanationVi:
          '因为 + nguyên nhân, 所以 + kết quả ("Bởi vì... cho nên...").',
        grammarId: 'g-hsk2-04',
      },
      {
        id: 'q-hsk2-03-2',
        promptVi: 'Để nói "Tôi đã từng đi Tây An", chọn câu đúng:',
        options: [
          '我去过西安。',
          '我过西安去。',
          '我在去西安过。',
          '我正去过西安。',
        ],
        correctIndex: 0,
        explanationVi:
          'Trợ từ động thái 过 đặt ngay sau động từ (V + 过) để diễn tả trải nghiệm trong quá khứ.',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-03-3',
        promptVi: 'Phủ định đúng cho câu "我去过西安" (Tôi chưa từng đi Tây An) là:',
        options: [
          '我不去过西安。',
          '我没去过西安。',
          '我没有去西安了。',
          '我没过西安。',
        ],
        correctIndex: 1,
        explanationVi:
          'Phủ định của V + 过 là 没(有) + V + 过 (vẫn giữ lại 过).',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-03-4',
        promptVi: 'Trong câu "因为酒店离广场很近，所以出门很方便", vế chỉ kết quả là:',
        options: [
          '酒店离广场很近',
          '出门很方便',
          '因为酒店',
          '离广场很近',
        ],
        correctIndex: 1,
        explanationVi:
          'Vế đứng sau 所以 biểu thị kết quả của nguyên nhân nêu sau 因为.',
        grammarId: 'g-hsk2-04',
      },
    ],
  },
  {
    id: 'course-hsk2-04',
    level: 2,
    lessonNumber: 4,
    titleZh: '你穿红色的很好看',
    titlePinyin: 'Nǐ chuān hóngsè de hěn hǎokàn',
    titleVi: 'Bạn mặc màu đỏ rất đẹp',
    summaryVi:
      'Mua sắm quần áo, chọn màu sắc, so sánh giá cả với 比 và miêu tả trạng thái đang mặc đồ với trợ từ 着.',
    vocabIds: [
      'hsk30-2-215', // 红
      'hsk30-2-216', // 红色
      'hsk30-2-609', // 颜色
      'hsk30-2-212', // 黑
      'hsk30-2-322', // 蓝
      'hsk30-2-353', // 绿
      'hsk30-2-229', // 黄
      'hsk30-2-096', // 大衣
      'hsk30-2-588', // 鞋
      'hsk30-2-210', // 合适
      'hsk30-2-027', // 便宜
      'hsk30-2-397', // 漂亮
    ],
    grammarIds: ['g-hsk2-11', 'g-hsk2-09'],
    dialogue: [
      {
        speaker: '小美',
        zh: '安娜，你看这件红色大衣怎么样？',
        pinyin: 'Ānnà, nǐ kàn zhè jiàn hóngsè dàyī zěnmeyàng?',
        vi: 'Anna, bạn xem chiếc áo khoác dài màu đỏ này thế nào?',
      },
      {
        speaker: '安娜',
        zh: '太漂亮了！你穿着这件红色大衣特别合适，比那件黑色的好看多了！',
        pinyin: 'Tài piàoliang le! Nǐ chuānzhe zhè jiàn hóngsè dàyī tèbié héshì, bǐ nà jiàn hēisè de hǎokàn duō le!',
        vi: 'Đẹp quá trời! Bạn mặc chiếc áo khoác đỏ này cực kỳ hợp, đẹp hơn chiếc màu đen kia nhiều!',
      },
      {
        speaker: '小美',
        zh: '真的吗？我平时常穿蓝色或者白色的衣服，很少穿红色。',
        pinyin: 'Zhēn de ma? Wǒ píngshí cháng chuān lánsè huòzhě báisè de yīfu, hěn shǎo chuān hóngsè.',
        vi: 'Thật à? Bình thường mình hay mặc đồ màu xanh dương hoặc màu trắng, ít khi mặc màu đỏ lắm.',
      },
      {
        speaker: '安娜',
        zh: '你穿红色的很好看！而且这双鞋配这套衣服也很漂亮。',
        pinyin: 'Nǐ chuān hóngsè de hěn hǎokàn! Érqiě zhè shuāng xié pèi zhè tào yīfu yě hěn piàoliang.',
        vi: 'Bạn mặc màu đỏ rất đẹp! Với lại đôi giày này phối với bộ đồ này cũng xinh lắm.',
      },
      {
        speaker: '小美',
        zh: '这件大衣多少钱？比网上贵吗？',
        pinyin: 'Zhè jiàn dàyī duōshao qián? Bǐ wǎngshàng guì ma?',
        vi: 'Chiếc áo khoác này bao nhiêu tiền thế? Có đắt hơn trên mạng không?',
      },
      {
        speaker: '安娜',
        zh: '今天商场打折，比网上还便宜一点儿呢！快买吧！',
        pinyin: 'Jīntiān shāngchǎng dǎzhé, bǐ wǎngshàng hái piányi yìdiǎnr ne! Kuài mǎi ba!',
        vi: 'Hôm nay trung tâm thương mại giảm giá, còn rẻ hơn trên mạng một chút đấy! Mua ngay đi!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-04-1',
        promptVi: 'Trợ từ 着 trong câu "她穿着一件红色大衣" diễn tả điều gì?',
        options: [
          'Hành động đã từng làm trong quá khứ',
          'Trạng thái đang mặc trên người duy trì liên tục',
          'Dự định sắp mua áo khoác',
          'Sự so sánh giữa hai màu sắc',
        ],
        correctIndex: 1,
        explanationVi:
          'V + 着 (穿着 = đang mặc) miêu tả trạng thái duy trì của hành động.',
        grammarId: 'g-hsk2-11',
      },
      {
        id: 'q-hsk2-04-2',
        promptVi: 'Câu so sánh hơn nào sau đây ĐÚNG ngữ pháp?',
        options: [
          '红色的比黑色的很好看。',
          '红色的比黑色的好看多了。',
          '红色的很好看比黑色的。',
          '红色的比黑色的非常好看。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trong câu chữ 比 không dùng 很/非常 trước tính từ; dùng 多了 / 一点儿 sau tính từ.',
        grammarId: 'g-hsk2-09',
      },
      {
        id: 'q-hsk2-04-3',
        promptVi: 'Hoàn thành câu "Đôi giày này rẻ hơn đôi kia một chút":',
        sentenceZh: '这双鞋比那双 ______ 。',
        options: ['很便宜', '便宜一点儿', '非常便宜', '太便宜了'],
        correctIndex: 1,
        explanationVi:
          'Sau tính từ trong câu chữ 比 có thể thêm 一点儿 để chỉ mức độ chênh lệch nhỏ.',
        grammarId: 'g-hsk2-09',
      },
      {
        id: 'q-hsk2-04-4',
        promptVi: 'Điền trợ từ thích hợp để nói trạng thái "Cửa đang mở":',
        sentenceZh: '商店的大门开 ______ 呢。',
        options: ['过', '着', '比', '离'],
        correctIndex: 1,
        explanationVi:
          '开着 (kāizhe) chỉ trạng thái cửa đang ở tình trạng mở.',
        grammarId: 'g-hsk2-11',
      },
    ],
  },
  {
    id: 'course-hsk2-05',
    level: 2,
    lessonNumber: 5,
    titleZh: '第一次去中国朋友家',
    titlePinyin: 'Dì-yī cì qù Zhōngguó péngyou jiā',
    titleVi: 'Lần đầu tiên đến nhà bạn Trung Quốc',
    summaryVi:
      'Học phép lịch sự khi đến chơi nhà bạn Trung Quốc (tặng quà, tiếp khách), dùng 别……了 và phó từ 就/才.',
    vocabIds: [
      'hsk30-2-330', // 礼物
      'hsk30-2-487', // 送给
      'hsk30-2-311', // 客人
      'hsk30-2-723', // 主人
      'hsk30-2-228', // 欢迎
      'hsk30-2-490', // 随便
      'hsk30-2-442', // 热情
      'hsk30-2-092', // 大门
      'hsk30-2-436', // 全家
      'hsk30-2-034', // 不好意思
      'hsk30-2-169', // 感谢
      'hsk30-2-099', // 带来
    ],
    grammarIds: ['g-hsk2-08', 'g-hsk2-03'],
    dialogue: [
      {
        speaker: '李文妈妈',
        zh: '欢迎，欢迎！快请进大门，我们全家都在等你呢！',
        pinyin: 'Huānyíng, huānyíng! Kuài qǐng jìn dàmén, wǒmen quánjiā dōu zài děng nǐ ne!',
        vi: 'Hoan nghênh, hoan nghênh! Mau mời cháu vào nhà, cả nhà bác đều đang đợi cháu đấy!',
      },
      {
        speaker: '大卫',
        zh: '叔叔阿姨好！第一次来您家，不好意思，我只带来了一点儿水果和茶，送给您！',
        pinyin: 'Shūshu āyí hǎo! Dì-yī cì lái nín jiā, bù hǎoyìsi, wǒ zhǐ dàilái le yìdiǎnr shuǐguǒ hé chá, sònggěi nín!',
        vi: 'Cháu chào hai bác ạ! Lần đầu đến nhà bác, ngại quá, cháu chỉ mang theo chút hoa quả và trà biếu hai bác thôi ạ!',
      },
      {
        speaker: '李文妈妈',
        zh: '你太客气了，以后来别买礼物了！快坐吧，随便一点儿，就像在自己家一样。',
        pinyin: 'Nǐ tài kèqi le, yǐhòu lái bié mǎi lǐwù le! Kuài zuò ba, suíbiàn yìdiǎnr, jiù xiàng zài zìjǐ jiā yíyàng.',
        vi: 'Cháu khách sáo quá, sau này đến đừng mua quà nữa nhé! Mau ngồi đi, cứ tự nhiên như ở nhà mình ấy.',
      },
      {
        speaker: '李文',
        zh: '大卫，你今天五点半就到了，比我预计的早多了！',
        pinyin: 'Dàwèi, nǐ jīntiān wǔ diǎn bàn jiù dào le, bǐ wǒ yùjì de zǎo duō le!',
        vi: 'David, hôm nay năm rưỡi cậu đã tới rồi, sớm hơn mình dự tính nhiều đấy!',
      },
      {
        speaker: '大卫',
        zh: '哈哈，我怕堵车，四点半就出门了。非常感谢阿姨这么热情地招待我！',
        pinyin: 'Hāhā, wǒ pà dǔchē, sì diǎn bàn jiù chūmén le. Fēicháng gǎnxiè āyí zhème rèqíng de zhāodài wǒ!',
        vi: 'Haha, mình sợ tắc đường nên bốn rưỡi đã ra khỏi nhà rồi. Cháu rất cảm ơn bác gái đã tiếp đón cháu nhiệt tình như vậy!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-05-1',
        promptVi: 'Câu khuyên nhủ lịch sự "Lần sau đến đừng khách sáo nữa!" viết đúng là:',
        options: [
          '下次来别客气了！',
          '下次来没客气了！',
          '下次来不是客气了！',
          '下次来比客气了！',
        ],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc 别 + Động từ/Tính từ + 了 dùng để khuyên nhủ ai đó đừng làm gì nữa.',
        grammarId: 'g-hsk2-08',
      },
      {
        id: 'q-hsk2-05-2',
        promptVi: 'Chọn phó từ nhấn mạnh đến SỚM hơn dự kiến:',
        sentenceZh: '六点吃晚饭，客人五点半 ______ 到了。',
        options: ['才', '就', '没', '别'],
        correctIndex: 1,
        explanationVi:
          '就 nhấn mạnh hành động diễn ra sớm, nhanh (thường kèm 了 ở cuối câu).',
        grammarId: 'g-hsk2-03',
      },
      {
        id: 'q-hsk2-05-3',
        promptVi: 'Chọn phó từ nhấn mạnh đến MUỘN hơn dự kiến:',
        sentenceZh: '六点吃晚饭，他七点 ______ 到。',
        options: ['就', '才', '吧', '着'],
        correctIndex: 1,
        explanationVi:
          '才 nhấn mạnh hành động xảy ra muộn hoặc mất nhiều thời gian (và không dùng 了 ở cuối).',
        grammarId: 'g-hsk2-03',
      },
      {
        id: 'q-hsk2-05-4',
        promptVi: 'Phủ định cầu khiến "Đừng đứng nữa, mau ngồi xuống đi!" dùng từ nào?',
        sentenceZh: '______ 站着了，快坐下吧！',
        options: ['没', '别', '才', '就'],
        correctIndex: 1,
        explanationVi:
          '别 (hoặc 不要) dùng trong câu cầu khiến phủ định ("đừng...").',
        grammarId: 'g-hsk2-08',
      },
    ],
  },
  {
    id: 'course-hsk2-06',
    level: 2,
    lessonNumber: 6,
    titleZh: '小雪，生日快乐！',
    titlePinyin: 'Xiǎoxuě, shēngrì kuàilè!',
    titleVi: 'Tiểu Tuyết, chúc mừng sinh nhật!',
    summaryVi:
      'Chúc mừng sinh nhật, mời bạn dự tiệc với 吧, diễn tả hành động đang diễn ra 正在 và sự lặp lại với 再/又.',
    vocabIds: [
      'hsk30-2-317', // 快乐
      'hsk30-2-296', // 开心
      'hsk30-2-541', // 晚会
      'hsk30-2-049', // 参加
      'hsk30-2-694', // 照片
      'hsk30-2-382', // 年轻
      'hsk30-2-330', // 礼物
      'hsk30-2-487', // 送给
      'hsk30-2-170', // 干杯
      'hsk30-2-586', // 笑话
      'hsk30-2-659', // 有空儿
      'hsk30-2-169', // 感谢
    ],
    grammarIds: ['g-hsk2-01', 'g-hsk2-06'],
    dialogue: [
      {
        speaker: '大家',
        zh: '小雪，生日快乐！祝你越来越年轻，天天开心！',
        pinyin: 'Xiǎoxuě, shēngrì kuàilè! Zhù nǐ yuèláiyuè niánqīng, tiāntiān kāixīn!',
        vi: 'Tiểu Tuyết, chúc mừng sinh nhật! Chúc bạn ngày càng trẻ trung, ngày nào cũng vui vẻ!',
      },
      {
        speaker: '小雪',
        zh: '谢谢大家来参加我的生日晚会！你们能抽空来，我太感动了！',
        pinyin: 'Xièxie dàjiā lái cānjiā wǒ de shēngrì wǎnhuì! Nǐmen néng chōukòng lái, wǒ tài gǎndòng le!',
        vi: 'Cảm ơn mọi người đã đến dự tiệc sinh nhật mình! Mọi người tranh thủ đến được, mình xúc động quá!',
      },
      {
        speaker: '李文',
        zh: '这是我们送给你的礼物，打开看看吧！',
        pinyin: 'Zhè shì wǒmen sònggěi nǐ de lǐwù, dǎkāi kànkan ba!',
        vi: 'Đây là món quà tụi mình tặng bạn, mở ra xem đi nhé!',
      },
      {
        speaker: '小雪',
        zh: '哇，是一本相册！里面有我们去年一起拍的照片！',
        pinyin: 'Wa, shì yì běn xiàngcè! Lǐmiàn yǒu wǒmen qùnián yìqǐ pāi de zhàopiàn!',
        vi: 'Oa, là một cuốn album ảnh! Bên trong có những bức ảnh năm ngoái tụi mình chụp cùng nhau!',
      },
      {
        speaker: '大卫',
        zh: '刚才我们拍了一张合照，一会儿切蛋糕的时候我们再拍几张吧！',
        pinyin: 'Gāngcái wǒmen pāi le yì zhāng hézhào, yíhuìr qiē dàngāo de shíhou wǒmen zài pāi jǐ zhāng ba!',
        vi: 'Vừa nãy tụi mình chụp một tấm ảnh tập thể rồi, lát nữa lúc cắt bánh kem tụi mình lại chụp thêm vài tấm nữa nhé!',
      },
      {
        speaker: '小雪',
        zh: '好啊！为了我们的友谊，大家一起干杯吧！',
        pinyin: 'Hǎo a! Wèile wǒmen de yǒuyì, dàjiā yìqǐ gānbēi ba!',
        vi: 'Được luôn! Vì tình bạn của chúng ta, mọi người cùng cạn ly nào!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-06-1',
        promptVi: 'Phân biệt 再 và 又: Chọn từ đúng cho hành động lặp lại trong TƯƠNG LAI:',
        sentenceZh: '这张照片拍得真好，我们一会儿 ______ 拍一张吧！',
        options: ['又', '再', '才', '没'],
        correctIndex: 1,
        explanationVi:
          '再 dùng cho hành động SẼ lặp lại trong tương lai ("lát nữa chụp thêm một tấm nữa nhé").',
        grammarId: 'g-hsk2-06',
      },
      {
        id: 'q-hsk2-06-2',
        promptVi: 'Chọn từ đúng cho sự lặp lại ĐÃ xảy ra trong quá khứ:',
        sentenceZh: '大卫刚才 ______ 讲了一个笑话，大家都笑了。',
        options: ['再', '又', '要', '离'],
        correctIndex: 1,
        explanationVi:
          '又 dùng cho hành động ĐÃ lặp lại trong quá khứ (thường đi kèm 了).',
        grammarId: 'g-hsk2-06',
      },
      {
        id: 'q-hsk2-06-3',
        promptVi: 'Câu "打开看看吧！" có trợ từ 吧 biểu thị sắc thái gì?',
        options: [
          'Ra lệnh gay gắt',
          'Gợi ý, thúc giục nhẹ nhàng thân mật',
          'Hỏi nghi vấn Có/Không',
          'So sánh hơn',
        ],
        correctIndex: 1,
        explanationVi:
          'Trợ từ ngữ khí 吧 làm câu cầu khiến/đề nghị trở nên mềm mại, thân thiện hơn ("xem đi nhé").',
        grammarId: 'g-hsk2-01',
      },
      {
        id: 'q-hsk2-06-4',
        promptVi: 'Điền động từ năng nguyện biểu thị dự định/ý muốn mạnh mẽ:',
        sentenceZh: '明天小雪过生日，我 ______ 参加她的晚会。',
        options: ['要', '离', '比', '着'],
        correctIndex: 0,
        explanationVi:
          '要 + Động từ biểu thị ý định, kế hoạch chắc chắn sẽ làm gì.',
        grammarId: 'g-hsk2-01',
      },
    ],
  },
  {
    id: 'course-hsk2-07',
    level: 2,
    lessonNumber: 7,
    titleZh: '他篮球打得很好',
    titlePinyin: 'Tā lánqiú dǎ de hěn hǎo',
    titleVi: 'Anh ấy chơi bóng rổ rất giỏi',
    summaryVi:
      'Đánh giá trình độ, kết quả của hành động thể thao bằng bổ ngữ trạng thái với trợ từ 得 và nói về rèn luyện sức khỏe.',
    vocabIds: [
      'hsk30-2-324', // 篮球
      'hsk30-2-545', // 网球
      'hsk30-2-391', // 排球
      'hsk30-2-678', // 运动
      'hsk30-2-387', // 爬山
      'hsk30-2-509', // 体育
      'hsk30-2-511', // 体育馆
      'hsk30-2-428', // 球场
      'hsk30-2-429', // 球队
      'hsk30-2-337', // 练习
      'hsk30-2-251', // 健康
      'hsk30-2-115', // 得
    ],
    grammarIds: ['g-hsk2-10', 'g-hsk2-09'],
    dialogue: [
      {
        speaker: '安娜',
        zh: '李文，体育馆球场上正在打篮球的那个人是谁？他篮球打得真好！',
        pinyin: 'Lǐ Wén, tǐyùguǎn qiúchǎng shàng zhèngzài dǎ lánqiú de nàge rén shì shéi? Tā lánqiú dǎ de zhēn hǎo!',
        vi: 'Lý Văn, người đang chơi bóng rổ trên sân nhà thi đấu kia là ai thế? Anh ấy đánh bóng rổ giỏi thật!',
      },
      {
        speaker: '李文',
        zh: '他是我哥哥，他是学校篮球队的队员，每天都来练习。',
        pinyin: 'Tā shì wǒ gēge, tā shì xuéxiào lánqiúduì de duìyuán, měitiān dōu lái liànxí.',
        vi: 'Đó là anh trai mình, anh ấy là thành viên đội bóng rổ trường, ngày nào cũng đến tập luyện.',
      },
      {
        speaker: '安娜',
        zh: '难怪他跑得那么快，跳得也那么高！你平时喜欢什么运动？',
        pinyin: 'Nánguài tā pǎo de nàme kuài, tiào de yě nàme gāo! Nǐ píngshí xǐhuan shénme yùndòng?',
        vi: 'Thảo nào anh ấy chạy nhanh thế, nhảy cũng cao nữa! Bình thường bạn thích môn thể thao nào?',
      },
      {
        speaker: '李文',
        zh: '我喜欢打网球和爬山。不过我打网球打得没有你打得好。',
        pinyin: 'Wǒ xǐhuan dǎ wǎngqiú hé páshān. Búguò wǒ dǎ wǎngqiú dǎ de méiyǒu nǐ dǎ de hǎo.',
        vi: 'Mình thích đánh quần vợt và leo núi. Nhưng mình đánh quần vợt không giỏi bằng bạn đâu.',
      },
      {
        speaker: '安娜',
        zh: '哈哈，多练习就会越来越好！坚持运动对身体健康很有帮助。',
        pinyin: 'Hāhā, duō liànxí jiù huì yuèláiyuè hǎo! Jiānchí yùndòng duì shēntǐ jiànkāng hěn yǒu bāngzhù.',
        vi: 'Haha, tập nhiều sẽ càng ngày càng giỏi thôi! Kiên trì vận động rất có ích cho sức khỏe.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-07-1',
        promptVi: 'Chọn câu có cấu trúc bổ ngữ trạng thái với 得 ĐÚNG ngữ pháp:',
        options: [
          '他打篮球得很好。',
          '他打篮球打得很好。',
          '他很好得打篮球。',
          '他得打篮球很好。',
        ],
        correctIndex: 1,
        explanationVi:
          'Khi động từ mang tân ngữ (打篮球), phải lặp lại động từ trước 得 (打篮球打得很好) hoặc đảo tân ngữ lên trước (他篮球打得很好).',
        grammarId: 'g-hsk2-10',
      },
      {
        id: 'q-hsk2-07-2',
        promptVi: 'Điền trợ từ kết cấu thích hợp vào chỗ trống:',
        sentenceZh: '她游泳游 ______ 非常快。',
        options: ['的', '地', '得', '了'],
        correctIndex: 2,
        explanationVi:
          'Trợ từ 得 (de) đứng ngay sau động từ để nối với bổ ngữ trạng thái đánh giá mức độ (游得非常快).',
        grammarId: 'g-hsk2-10',
      },
      {
        id: 'q-hsk2-07-3',
        promptVi: 'Phủ định đúng cho câu "他篮球打得很好" ("Anh ấy chơi bóng rổ không giỏi") là:',
        options: [
          '他篮球打得不好。',
          '他不篮球打得好。',
          '他篮球没打得好。',
          '他篮球打不好得。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định bổ ngữ trạng thái đặt 不 ở sau 得 (V + 得 + 不 + Tính từ): 打得不好.',
        grammarId: 'g-hsk2-10',
      },
      {
        id: 'q-hsk2-07-4',
        promptVi: 'Câu so sánh "Anh ấy chạy nhanh hơn tôi" viết đúng là:',
        options: [
          '他跑得比我快。',
          '他跑得比我很快。',
          '他比我很快跑得。',
          '他跑比我得快。',
        ],
        correctIndex: 0,
        explanationVi:
          'Kết hợp câu chữ 比 với bổ ngữ trạng thái 得: 他跑得比我快 (không dùng 很 trước 快).',
        grammarId: 'g-hsk2-09',
      },
    ],
  },
  {
    id: 'course-hsk2-08',
    level: 2,
    lessonNumber: 8,
    titleZh: '虽然你忘了，但是我记得',
    titlePinyin: 'Suīrán nǐ wàng le, dànshì wǒ jìde',
    titleVi: 'Tuy bạn đã quên, nhưng mình vẫn nhớ',
    summaryVi:
      'Diễn đạt quan hệ nhượng bộ - chuyển ngoặt với 虽然……但是…… và kể chuyện hiểu lầm, xin lỗi trong tình bạn.',
    vocabIds: [
      'hsk30-2-489', // 虽然
      'hsk30-2-102', // 但是
      'hsk30-2-576', // 想起
      'hsk30-2-421', // 清楚
      'hsk30-2-034', // 不好意思
      'hsk30-2-082', // 答应
      'hsk30-2-572', // 相信
      'hsk30-2-625', // 一定
      'hsk30-2-472', // 事情
      'hsk30-2-556', // 问题
      'hsk30-2-009', // 办法
      'hsk30-2-375', // 难过
    ],
    grammarIds: ['g-hsk2-12', 'g-hsk2-02'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '小雪，真不好意思！我刚才才想起来，我答应过今天帮你搬书的！',
        pinyin: 'Xiǎoxuě, zhēn bù hǎoyìsi! Wǒ gāngcái cái xiǎng qǐlái, wǒ dāyingguo jīntiān bāng nǐ bānshū de!',
        vi: 'Tiểu Tuyết ơi, thật ngại quá! Vừa nãy mình mới nhớ ra là mình đã hứa hôm nay giúp bạn chuyển sách!',
      },
      {
        speaker: '小雪',
        zh: '没关系，别难过了。虽然你忘了，但是我还记得，我自己已经找办法搬完了。',
        pinyin: 'Méi guānxi, bié nánguò le. Suīrán nǐ wàng le, dànshì wǒ hái jìde, wǒ zìjǐ yǐjīng zhǎo bànfǎ bānwán le.',
        vi: 'Không sao đâu, đừng buồn nữa. Tuy bạn quên nhưng mình vẫn nhớ, mình tự tìm cách chuyển xong hết rồi.',
      },
      {
        speaker: '大卫',
        zh: '你真的没生气吗？最近事情太多，我脑子都不清楚了。',
        pinyin: 'Nǐ zhēn de méi shēngqì ma? Zuìjìn shìqing tài duō, wǒ nǎozi dōu bù qīngchu le.',
        vi: 'Bạn thật sự không giận à? Dạo này nhiều việc quá nên đầu óc mình rối tung hết cả lên.',
      },
      {
        speaker: '小雪',
        zh: '我相信你不是故意的！朋友之间这点小问题不算什么。',
        pinyin: 'Wǒ xiāngxìn nǐ bú shì gùyì de! Péngyou zhījiān zhè diǎn xiǎo wèntí bú suàn shénme.',
        vi: 'Mình tin bạn không cố ý mà! Giữa bạn bè chút chuyện nhỏ này có đáng gì đâu.',
      },
      {
        speaker: '大卫',
        zh: '太感谢你了！下次答应你的事情，我一定记在手机里，绝对不再忘了！',
        pinyin: 'Tài gǎnxiè nǐ le! Xiàcì dāying nǐ de shìqing, wǒ yídìng jì zài shǒujī lǐ, juéduì bú zài wàng le!',
        vi: 'Cảm ơn bạn nhiều lắm! Lần sau chuyện gì đã hứa với bạn, mình nhất định sẽ ghi vào điện thoại, tuyệt đối không quên nữa!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-08-1',
        promptVi: 'Chọn cặp liên từ chuyển ngoặt đúng nghĩa "Tuy... nhưng...":',
        sentenceZh: '______ 最近很忙，______ 他还是来帮我了。',
        options: [
          '因为……所以……',
          '虽然……但是……',
          '不但……而且……',
          '如果……就……',
        ],
        correctIndex: 1,
        explanationVi:
          '虽然……但是…… (tuy... nhưng...) nối hai vế có ý nghĩa tương phản, nhượng bộ.',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-08-2',
        promptVi: 'Chọn từ phủ định đúng cho sự việc đã xảy ra trong quá khứ:',
        sentenceZh: '昨天太累了，我 ______ 想起这件事。',
        options: ['不', '没', '别', '比'],
        correctIndex: 1,
        explanationVi:
          'Sự việc đã không xảy ra trong quá khứ (hôm qua đã không nhớ ra) phải dùng 没.',
        grammarId: 'g-hsk2-02',
      },
      {
        id: 'q-hsk2-08-3',
        promptVi: 'Trong tiếng Trung, câu có 虽然 ở vế đầu thì vế sau thường kết hợp với từ nào?',
        options: ['所以', '但是 / 可是', '就', '离'],
        correctIndex: 1,
        explanationVi:
          '虽然 luôn đi cặp với 但是 hoặc 可是 để tạo câu phức chuyển ngoặt (không bao giờ ghép 虽然 với 所以).',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-08-4',
        promptVi: 'Phủ định ý định trong tương lai ("Lần sau tôi sẽ không quên nữa") dùng:',
        sentenceZh: '下次我一定 ______ 会再忘了。',
        options: ['没', '不', '别', '过'],
        correctIndex: 1,
        explanationVi:
          'Phủ định động từ năng nguyện 会 hoặc ý định tương lai dùng 不 (不会).',
        grammarId: 'g-hsk2-02',
      },
    ],
  },
  {
    id: 'course-hsk2-09',
    level: 2,
    lessonNumber: 9,
    titleZh: '我去买杯奶茶',
    titlePinyin: 'Wǒ qù mǎi bēi nǎichá',
    titleVi: 'Mình đi mua một ly trà sữa',
    summaryVi:
      'Gọi đồ uống, xếp hàng mua trà sữa hay đặt giao hàng (外卖), dùng 正在……呢 và 就/才 diễn đạt thời gian chờ đợi.',
    vocabIds: [
      'hsk30-2-122', // 店
      'hsk30-2-390', // 排队
      'hsk30-2-403', // 瓶
      'hsk30-2-404', // 瓶子
      'hsk30-2-118', // 等到
      'hsk30-2-140', // 对面
      'hsk30-2-349', // 路边
      'hsk30-2-316', // 快点儿
      'hsk30-2-534', // 外卖
      'hsk30-2-047', // 菜单
      'hsk30-2-551', // 味道
      'hsk30-2-149', // 方便
    ],
    grammarIds: ['g-hsk2-08', 'g-hsk2-03'],
    dialogue: [
      {
        speaker: '小兰',
        zh: '安娜，路边对面新开了一家奶茶店，我去买杯奶茶，你要不要？',
        pinyin: 'Ānnà, lùbiān duìmiàn xīn kāi le yì jiā nǎichádiàn, wǒ qù mǎi bēi nǎichá, nǐ yào bú yào?',
        vi: 'Anna, bên kia đường mới mở một tiệm trà sữa, mình đi mua một ly trà sữa, bạn có muốn uống không?',
      },
      {
        speaker: '安娜',
        zh: '太好了！我正在写作业呢，帮我买一杯少糖的吧！',
        pinyin: 'Tài hǎo le! Wǒ zhèngzài xiě zuòyè ne, bāng wǒ mǎi yì bēi shǎotáng de ba!',
        vi: 'Tuyệt quá! Mình đang làm bài tập, mua giúp mình một ly ít đường nhé!',
      },
      {
        speaker: '小兰',
        zh: '好的！不过那家店味道太好了，昨天我排队等了半个小时才买到。',
        pinyin: 'Hǎo de! Búguò nà jiā diàn wèidao tài hǎo le, zuótiān wǒ páiduì děng le bàn gè xiǎoshí cái mǎidào.',
        vi: 'Ok! Nhưng tiệm đó ngon quá nên hôm qua mình xếp hàng đợi nửa tiếng mới mua được.',
      },
      {
        speaker: '安娜',
        zh: '要排那么久啊？那别去排队了，我们点外卖吧，十分钟就送到了！',
        pinyin: 'Yào pái nàme jiǔ a? Nà bié qù páiduì le, wǒmen diǎn wàimài ba, shí fēnzhōng jiù sòngdào le!',
        vi: 'Phải xếp hàng lâu thế cơ à? Thế đừng đi xếp hàng nữa, tụi mình đặt giao hàng đi, mười phút là giao tới ngay!',
      },
      {
        speaker: '小兰',
        zh: '对呀！用手机看菜单点外卖真方便，顺便再买两瓶矿泉水吧。',
        pinyin: 'Duì ya! Yòng shǒujī kàn càidān diǎn wàimài zhēn fāngbiàn, shùnbiàn zài mǎi liǎng píng kuàngquánshuǐ ba.',
        vi: 'Đúng rồi! Dùng điện thoại xem thực đơn đặt giao hàng tiện thật, tiện thể mua thêm hai chai nước khoáng nhé.',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-09-1',
        promptVi: 'Câu nào diễn tả hành động ĐANG diễn ra tại thời điểm nói?',
        options: [
          '我正在排队买奶茶呢。',
          '我排队买奶茶过了。',
          '我排队买奶茶才。',
          '我比排队买奶茶。',
        ],
        correctIndex: 0,
        explanationVi:
          'Cấu trúc 正在 + Động từ + (Tân ngữ) + 呢 nhấn mạnh hành động đang tiến hành.',
        grammarId: 'g-hsk2-08',
      },
      {
        id: 'q-hsk2-09-2',
        promptVi: 'Điền phó từ nhấn mạnh phải chờ LÂU mới mua được:',
        sentenceZh: '人太多了，我等了四十分钟 ______ 买到奶茶。',
        options: ['就', '才', '别', '着'],
        correctIndex: 1,
        explanationVi:
          '才 nhấn mạnh thời gian chờ đợi lâu, sự việc diễn ra muộn hơn mong đợi.',
        grammarId: 'g-hsk2-03',
      },
      {
        id: 'q-hsk2-09-3',
        promptVi: 'Điền phó từ nhấn mạnh giao hàng NHANH:',
        sentenceZh: '点外卖很方便，十分钟 ______ 送到了。',
        options: ['才', '就', '没', '别'],
        correctIndex: 1,
        explanationVi:
          '就 nhấn mạnh tốc độ nhanh, thời gian ngắn (thường đi kèm 了 ở cuối câu).',
        grammarId: 'g-hsk2-03',
      },
      {
        id: 'q-hsk2-09-4',
        promptVi: 'Chọn câu khuyên nhủ "Đừng uống nhiều trà sữa quá nữa!" đúng ngữ pháp:',
        options: [
          '别喝太多奶茶了！',
          '没喝太多奶茶了！',
          '正在喝太多奶茶了！',
          '才喝太多奶茶了！',
        ],
        correctIndex: 0,
        explanationVi:
          '别 + Động từ + 了 dùng để khuyên ai đó dừng hoặc hạn chế một hành động.',
        grammarId: 'g-hsk2-08',
      },
    ],
  },
  {
    id: 'course-hsk2-10',
    level: 2,
    lessonNumber: 10,
    titleZh: '就要考试了',
    titlePinyin: 'Jiùyào kǎoshì le',
    titleVi: 'Sắp thi rồi',
    summaryVi:
      'Nói về việc sắp thi, ôn tập và làm bài tập với cấu trúc 快要/就要……了 và bổ ngữ kết quả (复习完, 做完, 写好).',
    vocabIds: [
      'hsk30-2-162', // 复习
      'hsk30-2-744', // 作业
      'hsk30-2-063', // 成绩
      'hsk30-2-157', // 分数
      'hsk30-2-385', // 努力
      'hsk30-2-288', // 就要
      'hsk30-2-318', // 快要
      'hsk30-2-508', // 题
      'hsk30-2-378', // 难题
      'hsk30-2-017', // 背
      'hsk30-2-743', // 作文
      'hsk30-2-535', // 完
    ],
    grammarIds: ['g-hsk2-12', 'g-hsk2-07'],
    dialogue: [
      {
        speaker: '李文',
        zh: '下个星期一就要考试了，你复习完了吗？',
        pinyin: 'Xià gè xīngqīyī jiùyào kǎoshì le, nǐ fùxí wán le ma?',
        vi: 'Thứ Hai tuần sau là sắp thi rồi, bạn đã ôn tập xong chưa?',
      },
      {
        speaker: '大卫',
        zh: '还没复习完呢！生词我都背好了，但是作文还没写完。',
        pinyin: 'Hái méi fùxí wán ne! Shēngcí wǒ dōu bèi hǎo le, dànshì zuòwén hái méi xiě wán.',
        vi: 'Vẫn chưa ôn xong nữa! Từ mới mình học thuộc xong hết rồi, nhưng bài văn vẫn chưa viết xong.',
      },
      {
        speaker: '李文',
        zh: '别紧张，这几道难题你都看懂了吗？',
        pinyin: 'Bié jǐnzhāng, zhè jǐ dào nántí nǐ dōu kàn dǒng le ma?',
        vi: 'Đừng căng thẳng quá, mấy câu khó này bạn đã đọc hiểu hết chưa?',
      },
      {
        speaker: '大卫',
        zh: '大部分听懂了，还有两道语法题不太清楚。你作业做完了吗？',
        pinyin: 'Dàbùfen tīng dǒng le, hái yǒu liǎng dào yǔfǎtí bú tài qīngchu. Nǐ zuòyè zuò wán le ma?',
        vi: 'Phần lớn mình nghe hiểu rồi, chỉ còn hai câu ngữ pháp chưa rõ lắm. Bạn làm xong bài tập chưa?',
      },
      {
        speaker: '李文',
        zh: '我已经做完了！走，去图书馆我帮你讲讲，你这么努力，这次一定能取得好成绩！',
        pinyin: 'Wǒ yǐjīng zuò wán le! Zǒu, qù túshūguǎn wǒ bāng nǐ jiǎngjiang, nǐ zhème nǔlì, zhè cì yídìng néng qǔdé hǎo chéngjì!',
        vi: 'Mình làm xong rồi! Đi thôi, ra thư viện mình giảng giúp bạn, bạn chăm chỉ thế này, lần này chắc chắn sẽ đạt thành tích tốt!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-10-1',
        promptVi: 'Khi có mốc thời gian cụ thể đứng trước ("Thứ Hai tuần sau sắp thi rồi"), dùng từ nào ĐÚNG?',
        sentenceZh: '下个星期一 ______ 考试了。',
        options: ['就要', '快要', '过', '着'],
        correctIndex: 0,
        explanationVi:
          'Khi có mốc thời gian cụ thể ở trước (下个星期一, 明天), phải dùng 就要……了 (không dùng 快要……了).',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-10-2',
        promptVi: 'Chọn bổ ngữ kết quả đúng cho câu "Bài tập hôm nay tôi đã làm xong hết rồi":',
        sentenceZh: '今天的作业我已经做 ______ 了。',
        options: ['完', '懂', '见', '离'],
        correctIndex: 0,
        explanationVi:
          'Động từ + 完 biểu thị sự hoàn thành toàn bộ hành động (做完 = làm xong).',
        grammarId: 'g-hsk2-07',
      },
      {
        id: 'q-hsk2-10-3',
        promptVi: 'Câu "这道难题我还没看懂" mang nghĩa gì?',
        options: [
          'Câu khó này tôi đã xem xong rồi',
          'Câu khó này tôi vẫn chưa đọc hiểu',
          'Câu khó này tôi không muốn làm',
          'Câu khó này tôi sắp thi rồi',
        ],
        correctIndex: 1,
        explanationVi:
          '没 + 看懂 = vẫn chưa đọc/xem hiểu (bổ ngữ kết quả 懂 chỉ kết quả "hiểu").',
        grammarId: 'g-hsk2-07',
      },
      {
        id: 'q-hsk2-10-4',
        promptVi: 'Hoàn thành câu không có mốc thời gian cụ thể: "Sắp thi rồi, mọi người cố lên!":',
        sentenceZh: '______ 考试 ______ ，大家加油！',
        options: ['快要……了', '正在……过', '虽然……但是', '因为……所以'],
        correctIndex: 0,
        explanationVi:
          '快要 + Động từ + 了 dùng để nói sự việc sắp xảy ra trong thời gian rất gần.',
        grammarId: 'g-hsk2-12',
      },
    ],
  },
  {
    id: 'course-hsk2-11',
    level: 2,
    lessonNumber: 11,
    titleZh: '我最喜欢吃中国菜',
    titlePinyin: 'Wǒ zuì xǐhuan chī Zhōngguó cài',
    titleVi: 'Tôi thích ăn món Trung Quốc nhất',
    summaryVi:
      'Chia sẻ khẩu vị, món ăn yêu thích (sủi cảo, gà, cá, nấu ăn) với phó từ bậc nhất 最, nhân quả 因为……所以…… và bổ ngữ trạng thái 得.',
    vocabIds: [
      'hsk30-2-750', // 做饭
      'hsk30-2-260', // 饺子
      'hsk30-2-551', // 味道
      'hsk30-2-559', // 习惯
      'hsk30-2-468', // 食物
      'hsk30-2-103', // 蛋
      'hsk30-2-236', // 鸡
      'hsk30-2-665', // 鱼
      'hsk30-2-542', // 碗
      'hsk30-2-319', // 筷子
      'hsk30-2-148', // 饭馆
      'hsk30-2-479', // 熟
    ],
    grammarIds: ['g-hsk2-04', 'g-hsk2-10'],
    dialogue: [
      {
        speaker: '小雪',
        zh: '大卫，你来中国半年了，习惯吃中国菜了吗？',
        pinyin: 'Dàwèi, nǐ lái Zhōngguó bànnián le, xíguàn chī Zhōngguó cài le ma?',
        vi: 'David, bạn đến Trung Quốc nửa năm rồi, đã quen ăn món Trung Quốc chưa?',
      },
      {
        speaker: '大卫',
        zh: '早就习惯了！因为中国菜种类多、味道好，所以我最喜欢吃中国菜！',
        pinyin: 'Zǎo jiù xíguàn le! Yīnwèi Zhōngguó cài zhǒnglèi duō, wèidao hǎo, suǒyǐ wǒ zuì xǐhuan chī Zhōngguó cài!',
        vi: 'Quen từ lâu rồi! Vì món Trung Quốc phong phú, hương vị ngon nên mình thích ăn món Trung Quốc nhất!',
      },
      {
        speaker: '小雪',
        zh: '你最喜欢哪一道菜？',
        pinyin: 'Nǐ zuì xǐhuan nǎ yí dào cài?',
        vi: 'Bạn thích món nào nhất?',
      },
      {
        speaker: '大卫',
        zh: '我最喜欢饺子和西红柿炒鸡蛋，我现在用筷子也用得很熟练！',
        pinyin: 'Wǒ zuì xǐhuan jiǎozi hé xīhóngshì chǎo jīdàn, wǒ xiànzài yòng kuàizi yě yòng de hěn shúliàn!',
        vi: 'Mình thích nhất là sủi cảo và trứng xào cà chua, bây giờ mình dùng đũa cũng rất thành thạo rồi!',
      },
      {
        speaker: '小雪',
        zh: '真厉害！你会自己做饭吗？',
        pinyin: 'Zhēn lìhai! Nǐ huì zìjǐ zuòfàn ma?',
        vi: 'Giỏi thật đấy! Bạn có biết tự nấu cơm không?',
      },
      {
        speaker: '大卫',
        zh: '会一点儿，不过我做菜做得没有饭馆厨师做得好，周末你教我包饺子吧！',
        pinyin: 'Huì yìdiǎnr, búguò wǒ zuòcài zuò de méiyǒu fànguǎn chúshī zuò de hǎo, zhōumò nǐ jiāo wǒ bāo jiǎozi ba!',
        vi: 'Biết một chút, nhưng mình nấu ăn không ngon bằng đầu bếp nhà hàng, cuối tuần bạn dạy mình gói sủi cảo nhé!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-11-1',
        promptVi: 'Hoàn thành câu đánh giá kỹ năng dùng đũa với bổ ngữ trạng thái 得:',
        sentenceZh: '大卫用筷子用 ______ 很好。',
        options: ['的', '地', '得', '过'],
        correctIndex: 2,
        explanationVi:
          'Dùng trợ từ 得 sau động từ lặp lại 用 để nối với bổ ngữ đánh giá 很好.',
        grammarId: 'g-hsk2-10',
      },
      {
        id: 'q-hsk2-11-2',
        promptVi: 'Chọn câu nhân quả ĐÚNG ngữ pháp:',
        options: [
          '因为饺子很好吃，所以我吃了一大碗。',
          '虽然饺子很好吃，所以我吃了一大碗。',
          '因为饺子很好吃，但是我吃了一大碗。',
          '所以饺子很好吃，因为我吃了一大碗。',
        ],
        correctIndex: 0,
        explanationVi:
          '因为 (nguyên nhân) phải đi cặp với 所以 (kết quả) và đứng trước 所以.',
        grammarId: 'g-hsk2-04',
      },
      {
        id: 'q-hsk2-11-3',
        promptVi: 'Chọn câu đúng nghĩa "Cô ấy nấu ăn ngon hơn tôi nhiều":',
        options: [
          '她做饭做得比我好吃多了。',
          '她做饭比我好吃得多做。',
          '她做饭得比我很好吃。',
          '她比我做饭很好吃得。',
        ],
        correctIndex: 0,
        explanationVi:
          'Lặp lại động từ 做 trước 得 rồi kết hợp cấu trúc 比: 她做饭做得比我好吃多了.',
        grammarId: 'g-hsk2-10',
      },
      {
        id: 'q-hsk2-11-4',
        promptVi: 'Trong câu "因为我不太会做饭，所以常去饭馆吃", vế chỉ nguyên nhân là:',
        options: [
          '常去饭馆吃',
          '我不太会做饭',
          '所以常去',
          '饭馆很好吃',
        ],
        correctIndex: 1,
        explanationVi:
          'Vế đứng ngay sau 因为 nêu nguyên nhân ("vì tôi không biết nấu ăn lắm").',
        grammarId: 'g-hsk2-04',
      },
    ],
  },
  {
    id: 'course-hsk2-12',
    level: 2,
    lessonNumber: 12,
    titleZh: '这里比北京冷多了',
    titlePinyin: 'Zhèlǐ bǐ Běijīng lěng duō le',
    titleVi: 'Ở đây lạnh hơn Bắc Kinh nhiều',
    summaryVi:
      'So sánh thời tiết, nhiệt độ và bốn mùa giữa các thành phố bằng câu chữ 比 (+ 更 / 多了 / số lượng cụ thể).',
    vocabIds: [
      'hsk30-2-178', // 更
      'hsk30-2-339', // 凉快
      'hsk30-2-567', // 下雪
      'hsk30-2-608', // 雪
      'hsk30-2-423', // 晴天
      'hsk30-2-644', // 阴天
      'hsk30-2-553', // 温度
      'hsk30-2-133', // 度
      'hsk30-2-077', // 春天
      'hsk30-2-569', // 夏天
      'hsk30-2-426', // 秋天
      'hsk30-2-127', // 冬天
    ],
    grammarIds: ['g-hsk2-09', 'g-hsk2-05'],
    dialogue: [
      {
        speaker: '安娜',
        zh: '李文，哈尔滨的冬天怎么样？今天温度是多少度？',
        pinyin: "Lǐ Wén, Hā'ěrbīn de dōngtiān zěnmeyàng? Jīntiān wēndù shì duōshao dù?",
        vi: 'Lý Văn, mùa đông ở Cáp Nhĩ Tân thế nào? Hôm nay nhiệt độ là bao nhiêu độ?',
      },
      {
        speaker: '李文',
        zh: '这里比北京冷多了！今天零下十五度，比北京低十度呢！',
        pinyin: 'Zhèlǐ bǐ Běijīng lěng duō le! Jīntiān língxià shíwǔ dù, bǐ Běijīng dī shí dù ne!',
        vi: 'Ở đây lạnh hơn Bắc Kinh nhiều lắm! Hôm nay âm 15 độ, thấp hơn Bắc Kinh tận 10 độ cơ!',
      },
      {
        speaker: '安娜',
        zh: '哇，太冷了！那儿经常下雪吗？',
        pinyin: 'Wa, tài lěng le! Nàr jīngcháng xiàxuě ma?',
        vi: 'Oa, lạnh quá! Ở đó có thường xuyên có tuyết rơi không?',
      },
      {
        speaker: '李文',
        zh: '是的，雪下得很大，不过晴天的时候雪景特别美！夏天这里却比南方凉快得多。',
        pinyin: 'Shì de, xuě xià de hěn dà, búguò qíngtiān de shíhou xuějǐng tèbié měi! Xiàtiān zhèlǐ què bǐ nánfāng liángkuai de duō.',
        vi: 'Có chứ, tuyết rơi rất dày, nhưng những ngày trời nắng cảnh tuyết đẹp mê hồn! Mùa hè ở đây lại mát hơn miền Nam nhiều.',
      },
      {
        speaker: '安娜',
        zh: '真好！我们离春天还有两个月，我最喜欢春天和秋天，温度最舒服！',
        pinyin: 'Zhēn hǎo! Wǒmen lí chūntiān hái yǒu liǎng gè yuè, wǒ zuì xǐhuan chūntiān hé qiūtiān, wēndù zuì shūfu!',
        vi: 'Thích thật! Chúng mình còn cách mùa xuân hai tháng nữa, mình thích mùa xuân và mùa thu nhất, nhiệt độ dễ chịu nhất!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-12-1',
        promptVi: 'Câu so sánh "Ở đây lạnh hơn Bắc Kinh nhiều" viết đúng là:',
        options: [
          '这里比北京很冷。',
          '这里比北京冷多了。',
          '这里很冷比北京。',
          '这里比北京非常冷。',
        ],
        correctIndex: 1,
        explanationVi:
          'Trong câu chữ 比 tuyệt đối không dùng 很/非常 trước tính từ; hãy dùng 多了 hoặc 得多 sau tính từ.',
        grammarId: 'g-hsk2-09',
      },
      {
        id: 'q-hsk2-12-2',
        promptVi: 'Để nói chênh lệch cụ thể "Hôm nay thấp hơn hôm qua 5 độ", chọn câu đúng:',
        options: [
          '今天比昨天低五度。',
          '今天比昨天五度低。',
          '今天低五度比昨天。',
          '今天比昨天很低五度。',
        ],
        correctIndex: 0,
        explanationVi:
          'Số lượng chênh lệch cụ thể (五度) đặt SAU tính từ: A + 比 + B + Tính từ + Số lượng.',
        grammarId: 'g-hsk2-09',
      },
      {
        id: 'q-hsk2-12-3',
        promptVi: 'Phủ định của câu so sánh "今天比昨天冷" ("Hôm nay không lạnh bằng hôm qua") là:',
        options: [
          '今天没有昨天冷。',
          '今天比昨天不冷。',
          '今天没比昨天冷。',
          '今天不是昨天冷。',
        ],
        correctIndex: 0,
        explanationVi:
          'Phủ định câu chữ 比 thường dùng A + 没有 + B + Tính từ (hoặc A + 不比 + B + Tính từ).',
        grammarId: 'g-hsk2-09',
      },
      {
        id: 'q-hsk2-12-4',
        promptVi: 'Hoàn thành câu chỉ khoảng cách THỜI GIAN ("Còn cách mùa hè một tháng nữa"):',
        sentenceZh: '现在 ______ 夏天还有一个月。',
        options: ['比', '离', '在', '着'],
        correctIndex: 1,
        explanationVi:
          'Giới từ 离 không chỉ dùng cho khoảng cách không gian mà còn dùng cho khoảng cách thời gian.',
        grammarId: 'g-hsk2-05',
      },
    ],
  },
  {
    id: 'course-hsk2-13',
    level: 2,
    lessonNumber: 13,
    titleZh: '我们爱上中文课',
    titlePinyin: 'Wǒmen àishàng Zhōngwén kè',
    titleVi: 'Chúng tôi yêu thích lớp tiếng Trung',
    summaryVi:
      'Kể về lớp học tiếng Trung sinh động, dùng bổ ngữ kết quả (听懂, 记住, 学会) và trợ từ động thái 着 miêu tả lớp học.',
    vocabIds: [
      'hsk30-2-264', // 教室
      'hsk30-2-312', // 课堂
      'hsk30-2-213', // 黑板
      'hsk30-2-079', // 词典
      'hsk30-2-459', // 生词
      'hsk30-2-080', // 词语
      'hsk30-2-293', // 句子
      'hsk30-2-337', // 练习
      'hsk30-2-662', // 有意思
      'hsk30-2-507', // 提高
      'hsk30-2-128', // 懂
      'hsk30-2-482', // 水平
    ],
    grammarIds: ['g-hsk2-07', 'g-hsk2-11'],
    dialogue: [
      {
        speaker: '大卫',
        zh: '安娜，你觉得我们班的中文课怎么样？',
        pinyin: 'Ānnà, nǐ juéde wǒmen bān de Zhōngwén kè zěnmeyàng?',
        vi: 'Anna, bạn thấy lớp tiếng Trung của lớp mình thế nào?',
      },
      {
        speaker: '安娜',
        zh: '太有意思了！黑板上写着很多生词和例句，老师讲得非常生动。',
        pinyin: 'Tài yǒuyìsi le! Hēibǎn shàng xiězhe hěn duō shēngcí hé lìjù, lǎoshī jiǎng de fēicháng shēngdòng.',
        vi: 'Thú vị cực kỳ! Trên bảng đen viết sẵn rất nhiều từ mới và câu ví dụ, cô giáo giảng cực kỳ sinh động.',
      },
      {
        speaker: '大卫',
        zh: '我也爱上中文课了！以前我不怎么查词典，现在课堂上老师讲的词语我基本都听懂了。',
        pinyin: 'Wǒ yě àishàng Zhōngwén kè le! Yǐqián wǒ bù zěnme chá cídiǎn, xiànzài kètáng shàng lǎoshī jiǎng de cíyǔ wǒ jīběn dōu tīng dǒng le.',
        vi: 'Mình cũng mê lớp tiếng Trung rồi! Trước đây mình ít tra từ điển, giờ các từ ngữ cô giảng trên lớp mình cơ bản đều nghe hiểu hết.',
      },
      {
        speaker: '安娜',
        zh: '你看教室墙上挂着同学们的书法作品，大家学习气氛真好！',
        pinyin: 'Nǐ kàn jiàoshì qiáng shàng guàzhe tóngxuémen de shūfǎ zuòpǐn, dàjiā xuéxí qìfēn zhēn hǎo!',
        vi: 'Bạn nhìn trên tường lớp học có treo các tác phẩm thư pháp của các bạn kìa, không khí học tập của mọi người tuyệt thật!',
      },
      {
        speaker: '大卫',
        zh: '是啊，只要每天坚持做练习，我们的汉语水平一定会很快提高！',
        pinyin: 'Shì a, zhǐyào měitiān jiānchí zuò liànxí, wǒmen de Hànyǔ shuǐpíng yídìng huì hěn kuài tígāo!',
        vi: 'Đúng vậy, chỉ cần mỗi ngày kiên trì làm bài tập luyện tập, trình độ tiếng Trung của tụi mình nhất định sẽ nâng cao rất nhanh!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-13-1',
        promptVi: 'Câu tồn hiện với 着 "Trên bảng đen có viết rất nhiều từ mới" là:',
        options: [
          '黑板上写着很多生词。',
          '黑板上写过很多生词。',
          '黑板上写完很多生词。',
          '黑板上写得很多生词。',
        ],
        correctIndex: 0,
        explanationVi:
          'Địa điểm + Động từ + 着 + Danh từ (黑板上写着……) dùng để miêu tả sự tồn tại tĩnh của sự vật.',
        grammarId: 'g-hsk2-11',
      },
      {
        id: 'q-hsk2-13-2',
        promptVi: 'Chọn bổ ngữ kết quả đúng cho câu "Câu này cô giáo giảng tôi đã nghe hiểu rồi":',
        sentenceZh: '老师讲的这个句子我听 ______ 了。',
        options: ['懂', '着', '过', '离'],
        correctIndex: 0,
        explanationVi:
          '听懂 (tīng dǒng) = nghe hiểu; 懂 làm bổ ngữ kết quả sau động từ 听.',
        grammarId: 'g-hsk2-07',
      },
      {
        id: 'q-hsk2-13-3',
        promptVi: 'Trong câu "教室里坐着二十个学生", trợ từ 着 có chức năng gì?',
        options: [
          'Chỉ hành động sắp xảy ra',
          'Miêu tả trạng thái đang ngồi tồn tại trong phòng học',
          'Chỉ kinh nghiệm từng trải',
          'Nhấn mạnh hành động đến muộn',
        ],
        correctIndex: 1,
        explanationVi:
          '坐着 (zuòzhe) diễn tả trạng thái duy trì "đang ngồi" trong câu tồn hiện.',
        grammarId: 'g-hsk2-11',
      },
      {
        id: 'q-hsk2-13-4',
        promptVi: 'Bổ ngữ kết quả "爱上" trong "我们爱上中文课" diễn tả ý nghĩa gì?',
        options: [
          'Đạt được kết quả bắt đầu yêu thích một điều gì đó',
          'Không còn thích nữa',
          'Đang ôn thi cuối kỳ',
          'Vừa mới học xong',
        ],
        correctIndex: 0,
        explanationVi:
          'Động từ + 上 (爱上 = đem lòng yêu thích) là bổ ngữ kết quả chỉ sự khởi đầu hoặc gắn kết thành công.',
        grammarId: 'g-hsk2-07',
      },
    ],
  },
  {
    id: 'course-hsk2-14',
    level: 2,
    lessonNumber: 14,
    titleZh: '一个人过年多没意思啊',
    titlePinyin: 'Yí gè rén guònián duō méi yìsi a',
    titleVi: 'Ăn Tết một mình chán biết bao',
    summaryVi:
      'Trò chuyện về kỳ nghỉ Tết Nguyên Đán, cảm xúc xa nhà và lời mời sum họp cùng gia đình với 快要……了 và 虽然……但是…….',
    vocabIds: [
      'hsk30-2-199', // 过年
      'hsk30-2-076', // 春节
      'hsk30-2-275', // 节日
      'hsk30-2-246', // 假期
      'hsk30-2-436', // 全家
      'hsk30-2-243', // 家庭
      'hsk30-2-260', // 饺子
      'hsk30-2-541', // 晚会
      'hsk30-2-084', // 打算
      'hsk30-2-375', // 难过
      'hsk30-2-329', // 离开
      'hsk30-2-347', // 留下
    ],
    grammarIds: ['g-hsk2-12', 'g-hsk2-01'],
    dialogue: [
      {
        speaker: '李文',
        zh: '春节快要到了，大卫，这个假期你打算回老家吗？',
        pinyin: 'Chūnjié kuàiyào dào le, Dàwèi, zhège jiàqī nǐ dǎsuàn huí lǎojiā ma?',
        vi: 'Tết Nguyên Đán sắp đến rồi, David, kỳ nghỉ này bạn định về quê không?',
      },
      {
        speaker: '大卫',
        zh: '因为机票太贵了，所以我打算留在北京过年。',
        pinyin: 'Yīnwèi jīpiào tài guì le, suǒyǐ wǒ dǎsuàn liú zài Běijīng guònián.',
        vi: 'Vì vé máy bay đắt quá nên mình định ở lại Bắc Kinh ăn Tết.',
      },
      {
        speaker: '李文',
        zh: '一个人过年多没意思啊！来我家跟我们全家一起过春节吧！',
        pinyin: 'Yí gè rén guònián duō méi yìsi a! Lái wǒ jiā gēn wǒmen quánjiā yìqǐ guò Chūnjié ba!',
        vi: 'Ăn Tết một mình chán biết bao nhiêu! Đến nhà mình đón Tết cùng cả gia đình mình đi!',
      },
      {
        speaker: '大卫',
        zh: '真的吗？不会太打扰你们家庭聚会吧？',
        pinyin: 'Zhēn de ma? Bú huì tài dǎrǎo nǐmen jiātíng jùhuì ba?',
        vi: 'Thật à? Không làm phiền buổi sum họp gia đình bạn chứ?',
      },
      {
        speaker: '李文',
        zh: '怎么会！我爸妈可欢迎你了！虽然不能回家，但是大家一起包饺子、看春节晚会，一定不会难过！',
        pinyin: 'Zěnme huì! Wǒ bàmā kě huānyíng nǐ le! Suīrán bù néng huíjiā, dànshì dàjiā yìqǐ bāo jiǎozi, kàn Chūnjié wǎnhuì, yídìng bú huì nánguò!',
        vi: 'Làm sao mà phiền được! Bố mẹ mình hoan nghênh bạn lắm! Tuy không về nhà được, nhưng mọi người cùng gói sủi cảo, xem gala Tết thì chắc chắn sẽ không thấy buồn đâu!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-14-1',
        promptVi: 'Hoàn thành câu "Tết Nguyên Đán sắp đến rồi":',
        sentenceZh: '春节 ______ 到了！',
        options: ['快要', '正在', '已经', '虽然'],
        correctIndex: 0,
        explanationVi:
          '快要 + V + 了 biểu thị một sự kiện/mùa lễ sắp sửa đến gần.',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-14-2',
        promptVi: 'Trợ từ ngữ khí 吧 trong "来我家一起过春节吧！" biểu thị ý gì?',
        options: [
          'Lời mời, đề nghị nhiệt tình và thân mật',
          'Sự phủ định trong quá khứ',
          'So sánh hơn giữa hai dịp lễ',
          'Hỏi khoảng cách địa lý',
        ],
        correctIndex: 0,
        explanationVi:
          '吧 đặt cuối câu cầu khiến tạo sắc thái mời mọc, gợi ý ấm áp, tự nhiên.',
        grammarId: 'g-hsk2-01',
      },
      {
        id: 'q-hsk2-14-3',
        promptVi: 'Chọn câu phức chuyển ngoặt ĐÚNG ngữ pháp:',
        options: [
          '虽然他一个人在北京，但是朋友们都来陪他过年。',
          '虽然他一个人在北京，所以朋友们都来陪他过年。',
          '因为他一个人在北京，但是朋友们都来陪他过年。',
          '快要他一个人在北京，但是朋友们都来陪他过年。',
        ],
        correctIndex: 0,
        explanationVi:
          '虽然 đi cặp với 但是 để nối hai vế tương phản.',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-14-4',
        promptVi: 'Cụm cảm thán "多 + Tính từ + 啊！" trong "多没意思啊" mang nghĩa:',
        options: [
          'Hỏi số lượng bao nhiêu',
          'Cảm thán mức độ cao ("chán biết bao!")',
          'Đề nghị làm lại một lần nữa',
          'Nhấn mạnh thời điểm quá khứ',
        ],
        correctIndex: 1,
        explanationVi:
          '多(么) + Tính từ + 啊 dùng để cảm thán mức độ rất cao trong khẩu ngữ.',
        grammarId: 'g-hsk2-01',
      },
    ],
  },
  {
    id: 'course-hsk2-15',
    level: 2,
    lessonNumber: 15,
    titleZh: '我想再去一次中国',
    titlePinyin: 'Wǒ xiǎng zài qù yí cì Zhōngguó',
    titleVi: 'Tôi muốn đi Trung Quốc thêm một lần nữa',
    summaryVi:
      'Tổng kết hành trình học tập và du lịch tại Trung Quốc, vận dụng nhuần nhuyễn sự lặp lại 再 vs 又 và trải nghiệm 过.',
    vocabIds: [
      'hsk30-2-663', // 又
      'hsk30-2-028', // 遍
      'hsk30-2-084', // 打算
      'hsk30-2-239', // 计划
      'hsk30-2-235', // 机会
      'hsk30-2-228', // 欢迎
      'hsk30-2-625', // 一定
      'hsk30-2-249', // 见过
      'hsk30-2-284', // 经过
      'hsk30-2-169', // 感谢
      'hsk30-2-165', // 改变
      'hsk30-2-348', // 留学生
    ],
    grammarIds: ['g-hsk2-06', 'g-hsk2-12'],
    dialogue: [
      {
        speaker: '安娜',
        zh: '时间过得真快，一年的留学生生活马上就要结束了。',
        pinyin: 'Shíjiān guò de zhēn kuài, yì nián de liúxuéshēng shēnghuó mǎshàng jiùyào jiéshù le.',
        vi: 'Thời gian trôi nhanh thật đấy, một năm cuộc sống du học sinh sắp sửa kết thúc rồi.',
      },
      {
        speaker: '李文',
        zh: '这一年你去过不少中国城市吧？对哪儿印象最深？',
        pinyin: 'Zhè yì nián nǐ qùguo bùshǎo Zhōngguó chéngshì ba? Duì nǎr yìnxiàng zuì shēn?',
        vi: 'Một năm qua bạn đã đi qua không ít thành phố Trung Quốc rồi nhỉ? Bạn ấn tượng sâu sắc nhất với nơi nào?',
      },
      {
        speaker: '安娜',
        zh: '我去过北京、上海和西安，上个月又去了一次成都，每个地方都有很大的改变和发展。',
        pinyin: "Wǒ qùguo Běijīng, Shànghǎi hé Xī'ān, shàng gè yuè yòu qù le yí cì Chéngdū, měi gè dìfang dōu yǒu hěn dà de gǎibiàn hé fāzhǎn.",
        vi: 'Mình đã đi Bắc Kinh, Thượng Hải và Tây An, tháng trước lại đi Thành Đô thêm một lần nữa, nơi nào cũng có sự thay đổi và phát triển rất lớn.',
      },
      {
        speaker: '李文',
        zh: '真棒！回国以后你有什么打算？',
        pinyin: 'Zhēn bàng! Huíguó yǐhòu nǐ yǒu shénme dǎsuàn?',
        vi: 'Tuyệt quá! Sau khi về nước bạn có dự định gì không?',
      },
      {
        speaker: '安娜',
        zh: '我打算继续学好汉语，以后有机会，我想再去一次中国，看望你们这些老朋友！',
        pinyin: 'Wǒ dǎsuàn jìxù xuéhǎo Hànyǔ, yǐhòu yǒu jīhuì, wǒ xiǎng zài qù yí cì Zhōngguó, kànwàng nǐmen zhèxiē lǎo péngyou!',
        vi: 'Mình định tiếp tục học giỏi tiếng Trung, sau này có cơ hội mình muốn đi Trung Quốc thêm một lần nữa để thăm những người bạn cũ như các bạn!',
      },
      {
        speaker: '李文',
        zh: '太好了！随时欢迎你再来，非常感谢这一年有你一起学习！',
        pinyin: 'Tài hǎo le! Suíshí huānyíng nǐ zài lái, fēicháng gǎnxiè zhè yì nián yǒu nǐ yìqǐ xuéxí!',
        vi: 'Tuyệt vời! Lúc nào cũng chào đón bạn quay lại, rất cảm ơn một năm qua đã có bạn đồng hành học tập!',
      },
    ],
    grammarQuestions: [
      {
        id: 'q-hsk2-15-1',
        promptVi: 'Phân biệt 再 và 又: Chọn từ đúng cho dự định tương lai ("Tôi muốn đi Trung Quốc thêm một lần nữa"):',
        sentenceZh: '以后有机会，我想 ______ 去一次中国。',
        options: ['又', '再', '过', '才'],
        correctIndex: 1,
        explanationVi:
          '再 dùng cho sự lặp lại CHƯA xảy ra (dự định trong tương lai): 我想再去一次中国.',
        grammarId: 'g-hsk2-06',
      },
      {
        id: 'q-hsk2-15-2',
        promptVi: 'Chọn từ đúng cho sự lặp lại ĐÃ xảy ra trong quá khứ:',
        sentenceZh: '她去年去过成都，上个月 ______ 去了一次。',
        options: ['再', '又', '要', '离'],
        correctIndex: 1,
        explanationVi:
          '又 dùng cho sự lặp lại ĐÃ xảy ra trong quá khứ (上个月又去了一次).',
        grammarId: 'g-hsk2-06',
      },
      {
        id: 'q-hsk2-15-3',
        promptVi: 'Câu nào diễn tả ĐÚNG trải nghiệm "Tôi đã từng gặp thầy Vương"?',
        options: [
          '我见过王老师。',
          '我过见王老师。',
          '我在见过王老师。',
          '我再见过王老师。',
        ],
        correctIndex: 0,
        explanationVi:
          'Động từ + 过 (见过 = đã từng gặp) diễn tả trải nghiệm đã có trong quá khứ.',
        grammarId: 'g-hsk2-12',
      },
      {
        id: 'q-hsk2-15-4',
        promptVi: 'Hoàn thành câu diễn tả sự việc sắp sửa xảy ra ngay trước mắt:',
        sentenceZh: '一年的学习生活马上 ______ 结束了。',
        options: ['就要', '虽然', '因为', '比'],
        correctIndex: 0,
        explanationVi:
          '马上就要 + Động từ + 了 diễn tả sự việc sắp sửa kết thúc/xảy ra ngay lập tức.',
        grammarId: 'g-hsk2-12',
      },
    ],
  },
];
