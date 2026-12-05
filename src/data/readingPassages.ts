import type { HskLevel, ReadingPassage } from '../types';

export const READING_PASSAGES: ReadingPassage[] = [
  {
    "id": "read-hsk1-01",
    "level": 1,
    "category": "Hội thoại",
    "titleZh": "新同学",
    "titlePinyin": "Xīn tóngxué",
    "titleVi": "Người bạn cùng lớp mới",
    "summaryVi": "Minh Lan làm quen với Đại Vệ, một bạn học mới đến từ nước Mỹ trong buổi học tiếng Trung đầu tuần.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "今天是星期一，我来学校学汉语。",
        "pinyin": "Jīntiān shì xīngqīyī, wǒ lái xuéxiào xué Hànyǔ.",
        "vi": "Hôm nay là thứ Hai, tôi đến trường học tiếng Trung."
      },
      {
        "zh": "教室里来了一位新同学，他叫大卫。",
        "pinyin": "Jiàoshì lǐ lái le yí wèi xīn tóngxué, tā jiào Dàwèi.",
        "vi": "Trong lớp học có một bạn học mới đến, bạn ấy tên là Đại Vệ."
      },
      {
        "zh": "我笑着对他说：“你好！我叫明兰，很高兴认识你。”",
        "pinyin": "Wǒ xiàozhe duì tā shuō: \"Nǐ hǎo! Wǒ jiào Mínglán, hěn gāoxìng rènshi nǐ.\"",
        "vi": "Tôi mỉm cười nói với bạn ấy: \"Xin chào! Mình tên là Minh Lan, rất vui được làm quen với bạn.\""
      },
      {
        "zh": "大卫说：“你好！我是美国人，我非常喜欢学习汉语。”",
        "pinyin": "Dàwèi shuō: \"Nǐ hǎo! Wǒ shì Měiguórén, wǒ fēicháng xǐhuan xuéxí Hànyǔ.\"",
        "vi": "Đại Vệ nói: \"Xin chào! Mình là người Mỹ, mình rất thích học tiếng Trung.\""
      },
      {
        "zh": "下课以后，我们一起去喝茶聊天。",
        "pinyin": "Xiàkè yǐhòu, wǒmen yìqǐ qù hē chá liáotiān.",
        "vi": "Sau khi tan học, chúng tôi cùng nhau đi uống trà trò chuyện."
      },
      {
        "zh": "今天我交了一位好朋友，我很开心！",
        "pinyin": "Jīntiān wǒ jiāo le yí wèi hǎo péngyou, wǒ hěn kāixīn!",
        "vi": "Hôm nay tôi đã kết giao được một người bạn tốt, tôi rất vui!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "你好",
        "pinyin": "nǐ hǎo",
        "meaningVi": "xin chào",
        "isDailyLife": true
      },
      {
        "hanzi": "认识",
        "pinyin": "rènshi",
        "meaningVi": "quen biết, làm quen",
        "isDailyLife": false,
        "wordId": "hsk1-145"
      },
      {
        "hanzi": "同学",
        "pinyin": "tóngxué",
        "meaningVi": "bạn cùng lớp",
        "isDailyLife": false,
        "wordId": "hsk1-039"
      },
      {
        "hanzi": "朋友",
        "pinyin": "péngyou",
        "meaningVi": "bạn bè",
        "isDailyLife": false,
        "wordId": "hsk1-040"
      },
      {
        "hanzi": "汉语",
        "pinyin": "Hànyǔ",
        "meaningVi": "tiếng Trung, tiếng Hán",
        "isDailyLife": false,
        "wordId": "hsk1-036"
      },
      {
        "hanzi": "下课",
        "pinyin": "xiàkè",
        "meaningVi": "tan học",
        "isDailyLife": true
      },
      {
        "hanzi": "聊天",
        "pinyin": "liáotiān",
        "meaningVi": "trò chuyện, tán gẫu",
        "isDailyLife": true,
        "wordId": "hsk3-088"
      }
    ],
    "questions": [
      {
        "questionVi": "Bạn học mới Đại Vệ là người nước nào?",
        "options": [
          "Người Trung Quốc",
          "Người Mỹ",
          "Người Anh",
          "Người Việt Nam"
        ],
        "correctIndex": 1,
        "explanationVi": "Đại Vệ tự giới thiệu: \"我是美国人\" (Mình là người Mỹ)."
      },
      {
        "questionVi": "Sau khi tan học, Minh Lan và Đại Vệ cùng làm gì?",
        "options": [
          "Đi thư viện đọc sách",
          "Đi xem phim",
          "Đi uống trà trò chuyện",
          "Đi mua sắm"
        ],
        "correctIndex": 2,
        "explanationVi": "Trong bài viết: \"下课以后，我们一起去喝茶聊天\" (Sau khi tan học, chúng tôi cùng nhau đi uống trà trò chuyện)."
      },
      {
        "questionVi": "Buổi gặp mặt này diễn ra vào thứ mấy?",
        "options": [
          "Thứ Hai",
          "Thứ Tư",
          "Thứ Sáu",
          "Chủ nhật"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu đầu tiên cho biết: \"今天是星期一\" (Hôm nay là thứ Hai)."
      }
    ]
  },
  {
    "id": "read-hsk1-02",
    "level": 1,
    "category": "Ẩm thực",
    "titleZh": "点一杯奶茶",
    "titlePinyin": "Diǎn yì bēi nǎichá",
    "titleVi": "Gọi một ly trà sữa",
    "summaryVi": "Trời chiều nắng nóng, Tiểu Minh lần đầu tự gọi một ly trà sữa trân châu ít đường, ít đá bằng tiếng Trung.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "今天下午天气很热，小明很想喝冷饮。",
        "pinyin": "Jīntiān xiàwǔ tiānqì hěn rè, Xiǎomíng hěn xiǎng hē lěngyǐn.",
        "vi": "Chiều hôm nay thời tiết rất nóng, Tiểu Minh rất muốn uống đồ uống lạnh."
      },
      {
        "zh": "他走进一家奶茶店，看到很多人正在排队。",
        "pinyin": "Tā zǒujìn yì jiā nǎichádiàn, kàndào hěn duō rén zhèngzài páiduì.",
        "vi": "Cậu ấy bước vào một tiệm trà sữa, thấy rất nhiều người đang xếp hàng."
      },
      {
        "zh": "服务员问他：“你好，请问你想喝什么？”",
        "pinyin": "Fúwùyuán wèn tā: \"Nǐ hǎo, qǐngwèn nǐ xiǎng hē shénme?\"",
        "vi": "Nhân viên phục vụ hỏi cậu: \"Xin chào, xin hỏi bạn muốn uống gì?\""
      },
      {
        "zh": "小明说：“我要一杯珍珠奶茶，微糖，少冰。”",
        "pinyin": "Xiǎomíng shuō: \"Wǒ yào yì bēi zhēnzhū nǎichá, wēitáng, shǎobīng.\"",
        "vi": "Tiểu Minh nói: \"Tôi muốn một ly trà sữa trân châu, ít đường, ít đá.\""
      },
      {
        "zh": "服务员说：“好的，一共十八块钱。”",
        "pinyin": "Fúwùyuán shuō: \"Hǎo de, yígòng shíbā kuài qián.\"",
        "vi": "Nhân viên nói: \"Được ạ, tổng cộng mười tám tệ.\""
      },
      {
        "zh": "小明喝了一口奶茶，觉得又香又甜，非常好喝！",
        "pinyin": "Xiǎomíng hē le yì kǒu nǎichá, juéde yòu xiāng yòu tián, fēicháng hǎohē!",
        "vi": "Tiểu Minh uống một ngụm trà sữa, cảm thấy vừa thơm vừa ngọt, vô cùng ngon!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "奶茶",
        "pinyin": "nǎichá",
        "meaningVi": "trà sữa",
        "isDailyLife": true,
        "wordId": "life-001"
      },
      {
        "hanzi": "微糖",
        "pinyin": "wēitáng",
        "meaningVi": "ít đường (khoảng 30% đường)",
        "isDailyLife": true,
        "wordId": "life-005"
      },
      {
        "hanzi": "少冰",
        "pinyin": "shǎobīng",
        "meaningVi": "ít đá",
        "isDailyLife": true,
        "wordId": "life-006"
      },
      {
        "hanzi": "喝",
        "pinyin": "hē",
        "meaningVi": "uống",
        "isDailyLife": false,
        "wordId": "hsk1-074"
      },
      {
        "hanzi": "块钱",
        "pinyin": "kuài qián",
        "meaningVi": "tệ, đồng (đơn vị tiền trong văn nói)",
        "isDailyLife": true
      },
      {
        "hanzi": "服务员",
        "pinyin": "fúwùyuán",
        "meaningVi": "nhân viên phục vụ",
        "isDailyLife": true,
        "wordId": "hsk2-087"
      },
      {
        "hanzi": "排队",
        "pinyin": "páiduì",
        "meaningVi": "xếp hàng",
        "isDailyLife": true,
        "wordId": "hsk4-559"
      },
      {
        "hanzi": "好喝",
        "pinyin": "hǎohē",
        "meaningVi": "ngon (dùng cho đồ uống)",
        "isDailyLife": true
      }
    ],
    "questions": [
      {
        "questionVi": "Tiểu Minh đã gọi đồ uống theo yêu cầu nào?",
        "options": [
          "Trà xanh không đường, nhiều đá",
          "Trà sữa trân châu ít đường, ít đá",
          "Trà sữa nóng bình thường đường",
          "Cà phê sữa không đá"
        ],
        "correctIndex": 1,
        "explanationVi": "Tiểu Minh gọi: \"一杯珍珠奶茶，微糖，少冰\" (một ly trà sữa trân châu, ít đường, ít đá)."
      },
      {
        "questionVi": "Ly trà sữa của Tiểu Minh có giá bao nhiêu tiền?",
        "options": [
          "12 tệ",
          "15 tệ",
          "18 tệ",
          "20 tệ"
        ],
        "correctIndex": 2,
        "explanationVi": "Nhân viên báo giá: \"一共十八块钱\" (tổng cộng mười tám tệ)."
      },
      {
        "questionVi": "Vì sao Tiểu Minh muốn uống đồ uống lạnh?",
        "options": [
          "Vì chiều hôm nay thời tiết rất nóng",
          "Vì tiệm trà sữa đang giảm giá",
          "Vì bạn cậu ấy mời đi uống",
          "Vì cậu ấy vừa chạy bộ xong"
        ],
        "correctIndex": 0,
        "explanationVi": "Bài đọc mở đầu: \"今天下午天气很热，小明很想喝冷饮\" (Chiều nay trời rất nóng, Tiểu Minh rất muốn uống đồ lạnh)."
      }
    ]
  },
  {
    "id": "read-hsk1-03",
    "level": 1,
    "category": "Đời sống",
    "titleZh": "我在北京的一天",
    "titlePinyin": "Wǒ zài Běijīng de yì tiān",
    "titleVi": "Một ngày của tôi ở Bắc Kinh",
    "summaryVi": "Nhịp sống học tập đều đặn và đầy thú vị của du học sinh An Na tại Bắc Kinh từ sáng đến tối.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "我叫安娜，现在在北京的大学学习汉语。",
        "pinyin": "Wǒ jiào Ānnà, xiànzài zài Běijīng de dàxué xuéxí Hànyǔ.",
        "vi": "Tôi tên là An Na, hiện đang học tiếng Trung tại một trường đại học ở Bắc Kinh."
      },
      {
        "zh": "每天上午八点，我去教室上课，认真听老师讲课。",
        "pinyin": "Měitiān shàngwǔ bā diǎn, wǒ qù jiàoshì shàngkè, rènzhēn tīng lǎoshī jiǎngkè.",
        "vi": "Tám giờ sáng mỗi ngày, tôi đến lớp học, chăm chú nghe thầy cô giảng bài."
      },
      {
        "zh": "中午十二点，我和同学一起去学校食堂吃午饭。",
        "pinyin": "Zhōngwǔ shí'èr diǎn, wǒ hé tóngxué yìqǐ qù xuéxiào shítáng chī wǔfàn.",
        "vi": "Mười hai giờ trưa, tôi cùng bạn học đi ăn cơm trưa ở căng-tin trường."
      },
      {
        "zh": "下午我去图书馆看书、写汉字，有时也听中文歌。",
        "pinyin": "Xiàwǔ wǒ qù túshūguǎn kànshū, xiě Hànzì, yǒushí yě tīng Zhōngwén gē.",
        "vi": "Buổi chiều tôi đến thư viện đọc sách, viết chữ Hán, thỉnh thoảng cũng nghe nhạc Hoa."
      },
      {
        "zh": "晚上六点我回家，给妈妈打一个电话。",
        "pinyin": "Wǎnshang liù diǎn wǒ huíjiā, gěi māma dǎ yí gè diànhuà.",
        "vi": "Sáu giờ tối tôi về nhà, gọi một cuộc điện thoại cho mẹ."
      },
      {
        "zh": "十点半我就上床睡觉，北京的生活真充实！",
        "pinyin": "Shí diǎn bàn wǒ jiù shàngchuáng shuìjiào, Běijīng de shēnghuó zhēn chōngshí!",
        "vi": "Mười giờ rưỡi tôi lên giường đi ngủ, cuộc sống ở Bắc Kinh thật trọn vẹn!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "上午",
        "pinyin": "shàngwǔ",
        "meaningVi": "buổi sáng",
        "isDailyLife": false,
        "wordId": "hsk1-118"
      },
      {
        "hanzi": "中午",
        "pinyin": "zhōngwǔ",
        "meaningVi": "buổi trưa",
        "isDailyLife": false,
        "wordId": "hsk1-113"
      },
      {
        "hanzi": "下午",
        "pinyin": "xiàwǔ",
        "meaningVi": "buổi chiều",
        "isDailyLife": false,
        "wordId": "hsk1-078"
      },
      {
        "hanzi": "学习",
        "pinyin": "xuéxí",
        "meaningVi": "học tập",
        "isDailyLife": false,
        "wordId": "hsk1-131"
      },
      {
        "hanzi": "回家",
        "pinyin": "huíjiā",
        "meaningVi": "về nhà",
        "isDailyLife": false
      },
      {
        "hanzi": "睡觉",
        "pinyin": "shuìjiào",
        "meaningVi": "đi ngủ",
        "isDailyLife": false,
        "wordId": "hsk1-132"
      },
      {
        "hanzi": "食堂",
        "pinyin": "shítáng",
        "meaningVi": "căng-tin, nhà ăn tập thể",
        "isDailyLife": true
      },
      {
        "hanzi": "图书馆",
        "pinyin": "túshūguǎn",
        "meaningVi": "thư viện",
        "isDailyLife": true,
        "wordId": "hsk3-151"
      }
    ],
    "questions": [
      {
        "questionVi": "Buổi chiều An Na thường đi đâu để đọc sách và viết chữ Hán?",
        "options": [
          "Đi công viên",
          "Đi quán cà phê",
          "Đi thư viện",
          "Ở nhà tự học"
        ],
        "correctIndex": 2,
        "explanationVi": "Bài đọc nêu rõ: \"下午我去图书馆看书、写汉字\" (Buổi chiều tôi đến thư viện đọc sách, viết chữ Hán)."
      },
      {
        "questionVi": "An Na ăn cơm trưa ở đâu cùng bạn học?",
        "options": [
          "Ở căng-tin trường",
          "Ở nhà hàng gần trường",
          "Ở ký túc xá",
          "Ở siêu thị"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu số 3 viết: \"中午十二点，我和同学一起去学校食堂吃午饭\" (12 giờ trưa tôi cùng bạn đi ăn ở căng-tin trường)."
      },
      {
        "questionVi": "Buổi tối sau khi về nhà lúc 6 giờ, An Na làm gì?",
        "options": [
          "Đi xem phim",
          "Gọi điện thoại cho mẹ",
          "Nấu cơm cùng bạn",
          "Đi chạy bộ"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu số 5 ghi: \"晚上六点我回家，给妈妈打一个电话\" (6 giờ tối tôi về nhà, gọi một cuộc điện thoại cho mẹ)."
      }
    ]
  },
  {
    "id": "read-hsk1-04",
    "level": 1,
    "category": "Ẩm thực",
    "titleZh": "一起吃中国菜",
    "titlePinyin": "Yìqǐ chī Zhōngguócài",
    "titleVi": "Cùng nhau ăn món Trung Quốc",
    "summaryVi": "Tối thứ Sáu, nhân vật chính cùng hai người bạn thân đi nhà hàng Trung Quốc, thưởng thức những món ăn quen thuộc và gọi tính tiền.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "星期五晚上，我和两位好朋友去一家中国饭店吃饭。",
        "pinyin": "Xīngqīwǔ wǎnshang, wǒ hé liǎng wèi hǎo péngyou qù yì jiā Zhōngguó fàndiàn chīfàn.",
        "vi": "Tối thứ Sáu, tôi và hai người bạn thân đến một nhà hàng Trung Quốc dùng bữa."
      },
      {
        "zh": "我们坐下以后，服务员拿来了一份菜单。",
        "pinyin": "Wǒmen zuòxia yǐhòu, fúwùyuán nálái le yí fèn càidān.",
        "vi": "Sau khi chúng tôi ngồi xuống, nhân viên mang tới một quyển thực đơn."
      },
      {
        "zh": "这里有很多有名的中国菜，看起来都很不错。",
        "pinyin": "Zhèlǐ yǒu hěn duō yǒumíng de Zhōngguócài, kànqǐlái dōu hěn búcuò.",
        "vi": "Ở đây có rất nhiều món Trung Quốc nổi tiếng, nhìn món nào cũng rất hấp dẫn."
      },
      {
        "zh": "我们点了宫保鸡丁、西红柿炒鸡蛋和三碗米饭。",
        "pinyin": "Wǒmen diǎn le Gōngbǎo jīdīng, xīhóngshì chǎo jīdàn hé sān wǎn mǐfàn.",
        "vi": "Chúng tôi gọi gà xào cung bảo, trứng xào cà chua và ba bát cơm trắng."
      },
      {
        "zh": "菜很快就上来了，热乎乎的，非常好吃。",
        "pinyin": "Cài hěn kuài jiù shànglái le, rèhūhū de, fēicháng hǎochī.",
        "vi": "Món ăn nhanh chóng được mang lên, nóng hổi và vô cùng ngon miệng."
      },
      {
        "zh": "大家边吃边笑，把盘子里的菜都吃光了。",
        "pinyin": "Dàjiā biān chī biān xiào, bǎ pánzi lǐ de cài dōu chīguāng le.",
        "vi": "Mọi người vừa ăn vừa cười, ăn sạch hết thức ăn trong đĩa."
      },
      {
        "zh": "吃完饭以后，我对服务员说：“你好，买单！”",
        "pinyin": "Chīwán fàn yǐhòu, wǒ duì fúwùyuán shuō: \"Nǐ hǎo, mǎidān!\"",
        "vi": "Sau khi ăn xong, tôi nói với nhân viên phục vụ: \"Chào bạn, tính tiền giúp nhé!\""
      }
    ],
    "keyVocab": [
      {
        "hanzi": "饭店",
        "pinyin": "fàndiàn",
        "meaningVi": "nhà hàng, quán ăn",
        "isDailyLife": false,
        "wordId": "hsk1-146"
      },
      {
        "hanzi": "菜单",
        "pinyin": "càidān",
        "meaningVi": "thực đơn",
        "isDailyLife": true,
        "wordId": "life-007"
      },
      {
        "hanzi": "中国菜",
        "pinyin": "Zhōngguócài",
        "meaningVi": "món ăn Trung Quốc",
        "isDailyLife": false
      },
      {
        "hanzi": "米饭",
        "pinyin": "mǐfàn",
        "meaningVi": "cơm trắng",
        "isDailyLife": false,
        "wordId": "hsk1-077"
      },
      {
        "hanzi": "好吃",
        "pinyin": "hǎochī",
        "meaningVi": "ngon (dùng cho đồ ăn)",
        "isDailyLife": false
      },
      {
        "hanzi": "买单",
        "pinyin": "mǎidān",
        "meaningVi": "tính tiền, thanh toán",
        "isDailyLife": true,
        "wordId": "life-002"
      },
      {
        "hanzi": "服务员",
        "pinyin": "fúwùyuán",
        "meaningVi": "nhân viên phục vụ",
        "isDailyLife": true,
        "wordId": "hsk2-087"
      },
      {
        "hanzi": "盘子",
        "pinyin": "pánzi",
        "meaningVi": "cái đĩa",
        "isDailyLife": true,
        "wordId": "hsk3-146"
      }
    ],
    "questions": [
      {
        "questionVi": "Tổng cộng có bao nhiêu người cùng đi ăn tối tại nhà hàng?",
        "options": [
          "2 người",
          "3 người",
          "4 người",
          "5 người"
        ],
        "correctIndex": 1,
        "explanationVi": "\"我\" (tôi) cùng \"两位好朋友\" (hai người bạn thân) đi ăn và gọi \"三碗米饭\" (ba bát cơm), tức là 3 người."
      },
      {
        "questionVi": "Món nào KHÔNG có trong danh sách nhóm bạn đã gọi?",
        "options": [
          "Gà xào cung bảo",
          "Trứng xào cà chua",
          "Cơm trắng",
          "Sủi cảo hấp"
        ],
        "correctIndex": 3,
        "explanationVi": "Nhóm bạn gọi gà xào cung bảo (宫保鸡丁), trứng xào cà chua (西红柿炒鸡蛋) và cơm trắng (米饭), không gọi sủi cảo."
      },
      {
        "questionVi": "Câu \"买单\" dùng trong tình huống nào ở nhà hàng?",
        "options": [
          "Xin xem thực đơn",
          "Gọi thêm cơm",
          "Yêu cầu tính tiền",
          "Khen món ăn ngon"
        ],
        "correctIndex": 2,
        "explanationVi": "Sau khi ăn xong (吃完饭以后), nhân vật gọi \"买单\" nghĩa là thanh toán/tính tiền."
      }
    ]
  },
  {
    "id": "read-hsk1-05",
    "level": 1,
    "category": "Đời sống",
    "titleZh": "扫码买水果",
    "titlePinyin": "Sǎomǎ mǎi shuǐguǒ",
    "titleVi": "Quét mã mua hoa quả",
    "summaryVi": "Sau giờ tan làm, nhân vật ghé tiệm trái cây gần nhà mua táo và chuối rồi trải nghiệm thanh toán nhanh bằng quét mã điện thoại.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "今天下班以后，我走进家附近的一家水果商店。",
        "pinyin": "Jīntiān xiàbān yǐhòu, wǒ zǒujìn jiā fùjìn de yì jiā shuǐguǒ shāngdiàn.",
        "vi": "Hôm nay sau khi tan làm, tôi bước vào một cửa hàng hoa quả gần nhà."
      },
      {
        "zh": "店里的水果非常新鲜，有红苹果、香蕉和葡萄。",
        "pinyin": "Diàn lǐ de shuǐguǒ fēicháng xīnxiān, yǒu hóng píngguǒ, xiāngjiāo hé pútao.",
        "vi": "Hoa quả trong cửa hàng rất tươi, có táo đỏ, chuối và nho."
      },
      {
        "zh": "我问老板：“请问，这种苹果多少钱一斤？”",
        "pinyin": "Wǒ wèn lǎobǎn: \"Qǐngwèn, zhè zhǒng píngguǒ duōshao qián yì jīn?\"",
        "vi": "Tôi hỏi ông chủ: \"Xin hỏi, loại táo này bao nhiêu tiền một cân (500g) ạ?\""
      },
      {
        "zh": "老板笑着说：“六块钱一斤，很便宜，也很甜！”",
        "pinyin": "Lǎobǎn xiàozhe shuō: \"Liù kuài qián yì jīn, hěn piányi, yě hěn tián!\"",
        "vi": "Ông chủ mỉm cười đáp: \"Sáu tệ một cân, rất rẻ mà cũng rất ngọt!\""
      },
      {
        "zh": "我买了两斤苹果和一些香蕉，一共十五块钱。",
        "pinyin": "Wǒ mǎi le liǎng jīn píngguǒ hé yìxiē xiāngjiāo, yígòng shíwǔ kuài qián.",
        "vi": "Tôi mua hai cân táo và một ít chuối, tổng cộng mười lăm tệ."
      },
      {
        "zh": "我没带现金，就拿出手机扫码付款，真是太方便了！",
        "pinyin": "Wǒ méi dài xiànjīn, jiù náchū shǒujī sǎomǎ fùkuǎn, zhēn shì tài fāngbiàn le!",
        "vi": "Tôi không mang tiền mặt nên lấy điện thoại ra quét mã thanh toán, thật sự quá tiện lợi!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "商店",
        "pinyin": "shāngdiàn",
        "meaningVi": "cửa hàng",
        "isDailyLife": false,
        "wordId": "hsk1-079"
      },
      {
        "hanzi": "水果",
        "pinyin": "shuǐguǒ",
        "meaningVi": "hoa quả, trái cây",
        "isDailyLife": false,
        "wordId": "hsk1-128"
      },
      {
        "hanzi": "苹果",
        "pinyin": "píngguǒ",
        "meaningVi": "quả táo",
        "isDailyLife": false,
        "wordId": "hsk1-138"
      },
      {
        "hanzi": "扫码",
        "pinyin": "sǎomǎ",
        "meaningVi": "quét mã QR",
        "isDailyLife": true,
        "wordId": "life-018"
      },
      {
        "hanzi": "付款",
        "pinyin": "fùkuǎn",
        "meaningVi": "thanh toán, trả tiền",
        "isDailyLife": true,
        "wordId": "life-019"
      },
      {
        "hanzi": "便宜",
        "pinyin": "piányi",
        "meaningVi": "rẻ",
        "isDailyLife": false,
        "wordId": "hsk2-117"
      },
      {
        "hanzi": "现金",
        "pinyin": "xiànjīn",
        "meaningVi": "tiền mặt",
        "isDailyLife": true,
        "wordId": "hsk4-134"
      },
      {
        "hanzi": "新鲜",
        "pinyin": "xīnxiān",
        "meaningVi": "tươi mới",
        "isDailyLife": true,
        "wordId": "hsk3-039"
      }
    ],
    "questions": [
      {
        "questionVi": "Một cân (500g) táo trong cửa hàng có giá bao nhiêu?",
        "options": [
          "5 tệ",
          "6 tệ",
          "10 tệ",
          "15 tệ"
        ],
        "correctIndex": 1,
        "explanationVi": "Ông chủ trả lời: \"六块钱一斤\" (sáu tệ một cân)."
      },
      {
        "questionVi": "Người mua đã thanh toán tiền hoa quả bằng cách nào?",
        "options": [
          "Trả bằng tiền mặt",
          "Trả bằng thẻ ngân hàng",
          "Quét mã bằng điện thoại",
          "Nhờ bạn trả hộ"
        ],
        "correctIndex": 2,
        "explanationVi": "Vì không mang tiền mặt (没带现金), người mua đã lấy điện thoại quét mã thanh toán (拿出手机扫码付款)."
      },
      {
        "questionVi": "Người mua đã chọn mua những loại trái cây nào?",
        "options": [
          "Táo và chuối",
          "Táo và nho",
          "Chuối và nho",
          "Chỉ mua táo"
        ],
        "correctIndex": 0,
        "explanationVi": "Trong bài viết: \"我买了两斤苹果和一些香蕉\" (Tôi mua hai cân táo và một ít chuối)."
      }
    ]
  },
  {
    "id": "read-hsk1-06",
    "level": 1,
    "category": "Du lịch",
    "titleZh": "周末去公园",
    "titlePinyin": "Zhōumò qù gōngyuán",
    "titleVi": "Cuối tuần đi công viên",
    "summaryVi": "Vào một sáng Chủ nhật thời tiết đẹp, cả gia đình đi taxi ra công viên lớn dạo chơi và chụp ảnh cùng chú cún nhỏ.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "星期天上午，天气很好，不冷也不热。",
        "pinyin": "Xīngqītiān shàngwǔ, tiānqì hěn hǎo, bù lěng yě bú rè.",
        "vi": "Sáng Chủ nhật, thời tiết rất đẹp, không lạnh cũng không nóng."
      },
      {
        "zh": "爸爸和妈妈决定带我去大公园玩儿。",
        "pinyin": "Bàba hé māma juédìng dài wǒ qù dà gōngyuán wánr.",
        "vi": "Bố và mẹ quyết định đưa tôi đi công viên lớn chơi."
      },
      {
        "zh": "因为公园有点儿远，我们决定坐出租车去。",
        "pinyin": "Yīnwèi gōngyuán yǒudiǎnr yuǎn, wǒmen juédìng zuò chūzūchē qù.",
        "vi": "Vì công viên hơi xa nên chúng tôi quyết định đi taxi đến đó."
      },
      {
        "zh": "公园里有很多花和树，空气非常清新。",
        "pinyin": "Gōngyuán lǐ yǒu hěn duō huā hé shù, kōngqì fēicháng qīngxīn.",
        "vi": "Trong công viên có rất nhiều hoa và cây cối, không khí vô cùng trong lành."
      },
      {
        "zh": "我们还带了家里的小狗，它在草地上跑来跑去。",
        "pinyin": "Wǒmen hái dài le jiā lǐ de xiǎogǒu, tā zài cǎodì shàng pǎolái pǎoqù.",
        "vi": "Chúng tôi còn mang theo chú cún nhỏ ở nhà, nó chạy qua chạy lại trên bãi cỏ."
      },
      {
        "zh": "全家人一起散步拍照，大家都非常高兴！",
        "pinyin": "Quánjiārén yìqǐ sànbù pāizhào, dàjiā dōu fēicháng gāoxìng!",
        "vi": "Cả gia đình cùng nhau đi dạo chụp ảnh, ai nấy đều vô cùng vui vẻ!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "天气",
        "pinyin": "tiānqì",
        "meaningVi": "thời tiết",
        "isDailyLife": false,
        "wordId": "hsk1-119"
      },
      {
        "hanzi": "爸爸",
        "pinyin": "bàba",
        "meaningVi": "bố, ba",
        "isDailyLife": false,
        "wordId": "hsk1-013"
      },
      {
        "hanzi": "妈妈",
        "pinyin": "māma",
        "meaningVi": "mẹ, má",
        "isDailyLife": false,
        "wordId": "hsk1-014"
      },
      {
        "hanzi": "小狗",
        "pinyin": "xiǎogǒu",
        "meaningVi": "chú chó nhỏ, cún con",
        "isDailyLife": false
      },
      {
        "hanzi": "坐出租车",
        "pinyin": "zuò chūzūchē",
        "meaningVi": "đi xe taxi",
        "isDailyLife": true
      },
      {
        "hanzi": "高兴",
        "pinyin": "gāoxìng",
        "meaningVi": "vui vẻ, phấn khởi",
        "isDailyLife": false,
        "wordId": "hsk1-136"
      },
      {
        "hanzi": "公园",
        "pinyin": "gōngyuán",
        "meaningVi": "công viên",
        "isDailyLife": false,
        "wordId": "hsk3-087"
      },
      {
        "hanzi": "散步",
        "pinyin": "sànbù",
        "meaningVi": "đi dạo",
        "isDailyLife": true,
        "wordId": "hsk4-181"
      }
    ],
    "questions": [
      {
        "questionVi": "Vì sao gia đình quyết định đi taxi đến công viên?",
        "options": [
          "Vì trời đang mưa to",
          "Vì công viên hơi xa",
          "Vì đi bộ quá nóng",
          "Vì xe buýt bị hỏng"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu số 3 viết: \"因为公园有点儿远，我们决定坐出租车去\" (Vì công viên hơi xa nên chúng tôi quyết định đi taxi)."
      },
      {
        "questionVi": "Chú cún nhỏ đã làm gì khi đến công viên?",
        "options": [
          "Ngủ dưới gốc cây",
          "Bơi dưới hồ nước",
          "Chạy qua chạy lại trên bãi cỏ",
          "Ở lại trong xe"
        ],
        "correctIndex": 2,
        "explanationVi": "Bài đọc miêu tả: \"它在草地上跑来跑去\" (Nó chạy qua chạy lại trên bãi cỏ)."
      },
      {
        "questionVi": "Thời tiết sáng Chủ nhật hôm đó như thế nào?",
        "options": [
          "Rất nóng và oi bức",
          "Lạnh và có gió mạnh",
          "Có mưa rào nhẹ",
          "Rất đẹp, không lạnh cũng không nóng"
        ],
        "correctIndex": 3,
        "explanationVi": "Câu đầu tiên cho biết: \"天气很好，不冷也不热\" (Thời tiết rất đẹp, không lạnh cũng không nóng)."
      }
    ]
  },
  {
    "id": "read-hsk2-01",
    "level": 2,
    "category": "Ẩm thực",
    "titleZh": "下雨天点外卖",
    "titlePinyin": "Xiàyǔtiān diǎn wàimài",
    "titleVi": "Đặt đồ ăn giao tận nhà ngày mưa",
    "summaryVi": "Trời đột nhiên đổ mưa to vào buổi trưa, nhân vật dùng ứng dụng trên điện thoại đặt mì bò giao tận nơi và cảm kích trước sự tận tâm của anh shipper.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "今天中午外面突然下起大雨，风也很大，我不想出门吃饭。",
        "pinyin": "Jīntiān zhōngwǔ wàimiàn tūrán xiàqǐ dàyǔ, fēng yě hěn dà, wǒ bù xiǎng chūmén chīfàn.",
        "vi": "Trưa hôm nay bên ngoài đột nhiên đổ mưa to, gió cũng rất lớn, tôi không muốn ra ngoài ăn cơm."
      },
      {
        "zh": "虽然一直下雨，但现在用手机点外卖非常方便。",
        "pinyin": "Suīrán yìzhí xiàyǔ, dàn xiànzài yòng shǒujī diǎn wàimài fēicháng fāngbiàn.",
        "vi": "Tuy trời cứ mưa mãi, nhưng bây giờ dùng điện thoại đặt đồ ăn giao tận nhà vô cùng tiện lợi."
      },
      {
        "zh": "我打开外卖软件，选了一家评价很高的面馆开始点菜。",
        "pinyin": "Wǒ dǎkāi wàimài ruǎnjiàn, xuǎn le yì jiā píngjià hěn gāo de miànguǎn kāishǐ diǎncài.",
        "vi": "Tôi mở ứng dụng giao đồ ăn, chọn một quán mì được đánh giá rất cao rồi bắt đầu chọn món."
      },
      {
        "zh": "我点了一碗牛肉面、一份小菜，还备注了不要放香菜。",
        "pinyin": "Wǒ diǎn le yì wǎn niúròumiàn, yí fèn xiǎocài, hái bèizhù le búyào fàng xiāngcài.",
        "vi": "Tôi đặt một bát mì bò, một phần món ăn kèm và còn ghi chú không cho rau mùi."
      },
      {
        "zh": "不到三十分钟，外卖小哥就给我打电话说已经送到楼下了。",
        "pinyin": "Búdào sānshí fēnzhōng, wàimài xiǎogē jiù gěi wǒ dǎ diànhuà shuō yǐjīng sòngdào lóuxià le.",
        "vi": "Chưa đầy ba mươi phút, anh shipper giao đồ ăn đã gọi điện cho tôi báo đã giao tới dưới lầu."
      },
      {
        "zh": "他穿着雨衣，脸上都是雨水，可还是笑着对我说“请慢用”。",
        "pinyin": "Tā chuānzhe yǔyī, liǎn shàng dōu shì yǔshuǐ, kě háishì xiàozhe duì wǒ shuō \"qǐng mànyòng\".",
        "vi": "Anh ấy mặc áo mưa, trên mặt toàn là nước mưa nhưng vẫn mỉm cười nói với tôi \"chúc bạn ngon miệng\"."
      },
      {
        "zh": "我连忙向他说谢谢，还立刻在手机上给了他一个五星好评。",
        "pinyin": "Wǒ liánmáng xiàng tā shuō xièxie, hái lìkè zài shǒujī shàng gěi le tā yí gè wǔxīng hǎopíng.",
        "vi": "Tôi vội vàng cảm ơn anh ấy, và lập tức tặng cho anh một đánh giá năm sao trên điện thoại."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "外卖",
        "pinyin": "wàimài",
        "meaningVi": "đồ ăn đặt giao tận nơi",
        "isDailyLife": true,
        "wordId": "life-004"
      },
      {
        "hanzi": "下雨",
        "pinyin": "xiàyǔ",
        "meaningVi": "trời mưa",
        "isDailyLife": false,
        "wordId": "hsk1-124"
      },
      {
        "hanzi": "手机",
        "pinyin": "shǒujī",
        "meaningVi": "điện thoại di động",
        "isDailyLife": false,
        "wordId": "hsk2-109"
      },
      {
        "hanzi": "点菜",
        "pinyin": "diǎncài",
        "meaningVi": "gọi món, đặt món",
        "isDailyLife": true
      },
      {
        "hanzi": "外卖小哥",
        "pinyin": "wàimài xiǎogē",
        "meaningVi": "anh shipper giao đồ ăn",
        "isDailyLife": true,
        "wordId": "life-119"
      },
      {
        "hanzi": "方便",
        "pinyin": "fāngbiàn",
        "meaningVi": "tiện lợi",
        "isDailyLife": false,
        "wordId": "hsk3-090"
      },
      {
        "hanzi": "备注",
        "pinyin": "bèizhù",
        "meaningVi": "ghi chú (trong đơn hàng)",
        "isDailyLife": true
      },
      {
        "hanzi": "好评",
        "pinyin": "hǎopíng",
        "meaningVi": "đánh giá tốt",
        "isDailyLife": true
      }
    ],
    "questions": [
      {
        "questionVi": "Người đặt hàng đã ghi chú yêu cầu gì thêm cho quán mì?",
        "options": [
          "Cho thêm nhiều ớt",
          "Không cho rau mùi",
          "Để nước dùng riêng",
          "Giao sau 1 giờ chiều"
        ],
        "correctIndex": 1,
        "explanationVi": "Trong bài viết: \"还备注了不要放香菜\" (còn ghi chú không cho rau mùi)."
      },
      {
        "questionVi": "Anh giao đồ ăn mất bao lâu để giao đơn hàng tới nơi?",
        "options": [
          "Chưa đầy 30 phút",
          "Đúng 45 phút",
          "Hơn 1 tiếng",
          "Khoảng 10 phút"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu số 5 nêu rõ: \"不到三十分钟，外卖小哥就给我打电话说已经送到楼下了\" (Chưa đầy 30 phút đã giao tới dưới lầu)."
      },
      {
        "questionVi": "Nhân vật đã làm gì sau khi nhận đồ ăn từ anh giao hàng?",
        "options": [
          "Mời anh ấy vào nhà uống trà",
          "Đặt thêm một bát mì nữa",
          "Nói cảm ơn và tặng đánh giá 5 sao trên điện thoại",
          "Gọi điện phản ánh vì giao hơi ướt"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu cuối cùng viết: \"我连忙向他说谢谢，还立刻在手机上给了他一个五星好评\" (Tôi vội cảm ơn và lập tức cho anh ấy đánh giá 5 sao)."
      }
    ]
  },
  {
    "id": "read-hsk2-02",
    "level": 2,
    "category": "Du lịch",
    "titleZh": "第一次坐地铁上班",
    "titlePinyin": "Dì-yī cì zuò dìtiě shàngbān",
    "titleVi": "Lần đầu đi tàu điện ngầm đi làm",
    "summaryVi": "Sau khi chuyển đến nhà mới ở xa công ty, nhân vật quyết định thử đi tàu điện ngầm buổi sáng để tránh kẹt xe và rút ngắn đáng kể thời gian di chuyển.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "上个月我搬了新家，新家离公司比较远，开车要一个多小时。",
        "pinyin": "Shàng gè yuè wǒ bān le xīnjiā, xīnjiā lí gōngsī bǐjiào yuǎn, kāichē yào yí gè duō xiǎoshí.",
        "vi": "Tháng trước tôi chuyển sang nhà mới, nhà mới cách công ty khá xa, lái xe phải mất hơn một tiếng."
      },
      {
        "zh": "早上马路上经常堵车，所以我决定今天改坐地铁去上班。",
        "pinyin": "Zǎoshang mǎlù shàng jīngcháng dǔchē, suǒyǐ wǒ juédìng jīntiān gǎi zuò dìtiě qù shàngbān.",
        "vi": "Buổi sáng ngoài đường thường xuyên kẹt xe, vì thế hôm nay tôi quyết định chuyển sang đi tàu điện ngầm đi làm."
      },
      {
        "zh": "走出小区五分钟，我就到了最近的地铁站。",
        "pinyin": "Zǒuchū xiǎoqū wǔ fēnzhōng, wǒ jiù dào le zuìjìn de dìtiězhàn.",
        "vi": "Đi ra khỏi khu dân cư năm phút là tôi đã đến ga tàu điện ngầm gần nhất."
      },
      {
        "zh": "我用交通卡刷卡进站，看见站台上已经有好多上班族在等车。",
        "pinyin": "Wǒ yòng jiāotōngkǎ shuākǎ jìnzhàn, kànjiàn zhàntái shàng yǐjīng yǒu hǎoduō shàngbānzú zài děngchē.",
        "vi": "Tôi dùng thẻ giao thông quẹt thẻ vào ga, thấy trên sân ga đã có rất nhiều dân công sở đang chờ tàu."
      },
      {
        "zh": "我先坐二号线坐了四站，然后在人民广场站换乘一号线。",
        "pinyin": "Wǒ xiān zuò èrhàoxiàn zuò le sì zhàn, ránhòu zài Rénmín Guǎngchǎng zhàn huànchéng yīhàoxiàn.",
        "vi": "Đầu tiên tôi đi tuyến số 2 bốn bến, sau đó đổi sang tuyến số 1 tại ga Quảng trường Nhân dân."
      },
      {
        "zh": "车厢里虽然人有点儿多，但地铁开得又快又稳，一点儿也不堵车。",
        "pinyin": "Chēxiāng lǐ suīrán rén yǒudiǎnr duō, dàn dìtiě kāi de yòu kuài yòu wěn, yìdiǎnr yě bù dǔchē.",
        "vi": "Trong toa tàu tuy người hơi đông một chút, nhưng tàu chạy vừa nhanh vừa êm, chẳng hề kẹt xe chút nào."
      },
      {
        "zh": "结果我只用了三十五分钟就到了公司，以后我每天都要坐地铁！",
        "pinyin": "Jiéguǒ wǒ zhǐ yòng le sānshíwǔ fēnzhōng jiù dào le gōngsī, yǐhòu wǒ měitiān dōu yào zuò dìtiě!",
        "vi": "Kết quả tôi chỉ mất ba mươi lăm phút là tới công ty, từ nay về sau mỗi ngày tôi đều sẽ đi tàu điện ngầm!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "地铁站",
        "pinyin": "dìtiězhàn",
        "meaningVi": "ga tàu điện ngầm",
        "isDailyLife": true,
        "wordId": "life-065"
      },
      {
        "hanzi": "换乘",
        "pinyin": "huànchéng",
        "meaningVi": "đổi tuyến, chuyển tàu/xe",
        "isDailyLife": true,
        "wordId": "life-066"
      },
      {
        "hanzi": "刷卡",
        "pinyin": "shuākǎ",
        "meaningVi": "quẹt thẻ",
        "isDailyLife": true,
        "wordId": "life-068"
      },
      {
        "hanzi": "公司",
        "pinyin": "gōngsī",
        "meaningVi": "công ty",
        "isDailyLife": false,
        "wordId": "hsk2-073"
      },
      {
        "hanzi": "离",
        "pinyin": "lí",
        "meaningVi": "cách (chỉ khoảng cách)",
        "isDailyLife": false,
        "wordId": "hsk2-072"
      },
      {
        "hanzi": "堵车",
        "pinyin": "dǔchē",
        "meaningVi": "tắc đường, kẹt xe",
        "isDailyLife": true,
        "wordId": "life-064"
      },
      {
        "hanzi": "上班族",
        "pinyin": "shàngbānzú",
        "meaningVi": "dân công sở, người đi làm",
        "isDailyLife": true
      },
      {
        "hanzi": "进站",
        "pinyin": "jìnzhàn",
        "meaningVi": "vào ga",
        "isDailyLife": true
      }
    ],
    "questions": [
      {
        "questionVi": "Nhân vật đã đổi sang tuyến tàu nào tại ga Quảng trường Nhân dân?",
        "options": [
          "Tuyến số 1",
          "Tuyến số 2",
          "Tuyến số 4",
          "Không cần đổi tuyến"
        ],
        "correctIndex": 0,
        "explanationVi": "Bài đọc ghi: \"先坐二号线坐了四站，然后在人民广场站换乘一号线\" (Đi tuyến số 2 bốn bến rồi đổi sang tuyến số 1)."
      },
      {
        "questionVi": "So với lái xe mất hơn 1 tiếng, đi tàu điện ngầm mất bao lâu?",
        "options": [
          "15 phút",
          "25 phút",
          "35 phút",
          "50 phút"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu cuối cho biết: \"结果我只用了三十五分钟就到了公司\" (Kết quả chỉ mất 35 phút là tới công ty)."
      },
      {
        "questionVi": "Lý do chính khiến nhân vật chuyển sang đi tàu điện ngầm là gì?",
        "options": [
          "Xe ô tô bị hỏng",
          "Buổi sáng ngoài đường hay kẹt xe và nhà mới xa công ty",
          "Công ty tặng thẻ tàu miễn phí",
          "Muốn đi làm chung với bạn"
        ],
        "correctIndex": 1,
        "explanationVi": "Hai câu đầu giải thích nhà mới xa công ty (离公司比较远) và buổi sáng hay kẹt xe (早上马路上经常堵车)."
      }
    ]
  },
  {
    "id": "read-hsk2-03",
    "level": 2,
    "category": "Hội thoại",
    "titleZh": "和新同事加微信",
    "titlePinyin": "Hé xīn tóngshì jiā Wēixìn",
    "titleVi": "Kết bạn WeChat với đồng nghiệp mới",
    "summaryVi": "Lâm Phương làm quen với Trần Hạo — đồng nghiệp mới chuyển từ Thượng Hải đến — qua việc quét mã QR kết bạn WeChat và phát hiện chung sở thích.",
    "estimatedMin": 2,
    "sentences": [
      {
        "zh": "今天我们部门来了一位新同事，经理把他介绍给了大家。",
        "pinyin": "Jīntiān wǒmen bùmén lái le yí wèi xīn tóngshì, jīnglǐ bǎ tā jièshào gěi le dàjiā.",
        "vi": "Hôm nay phòng ban chúng tôi có một đồng nghiệp mới đến, quản lý đã giới thiệu anh ấy với mọi người."
      },
      {
        "zh": "他叫陈浩，性格很开朗，以前在上海工作过两年。",
        "pinyin": "Tā jiào Chén Hào, xìnggé hěn kāilǎng, yǐqián zài Shànghǎi gōngzuò guo liǎng nián.",
        "vi": "Anh ấy tên là Trần Hạo, tính cách rất cởi mở, trước đây từng làm việc ở Thượng Hải hai năm."
      },
      {
        "zh": "午休的时候，他走到我桌边问：“林芳，我们加微信吧，以后工作上方便联系。”",
        "pinyin": "Wǔxiū de shíhou, tā zǒudào wǒ zhuōbiān wèn: \"Lín Fāng, wǒmen jiā Wēixìn ba, yǐhòu gōngzuò shàng fāngbiàn liánxì.\"",
        "vi": "Lúc nghỉ trưa, anh ấy bước đến bên bàn tôi hỏi: \"Lâm Phương ơi, chúng ta kết bạn WeChat nhé, sau này tiện liên lạc trong công việc.\""
      },
      {
        "zh": "我立刻答应说：“好呀，我打开手机，你扫一下我的二维码吧。”",
        "pinyin": "Wǒ lìkè dāying shuō: \"Hǎo ya, wǒ dǎkāi shǒujī, nǐ sǎo yíxià wǒ de èrwéimǎ ba.\"",
        "vi": "Tôi lập tức đồng ý: \"Được chứ, tôi mở điện thoại rồi, anh quét mã QR của tôi đi.\""
      },
      {
        "zh": "他扫码加上以后，马上给我发了一个可爱的表情包。",
        "pinyin": "Tā sǎomǎ jiāshàng yǐhòu, mǎshàng gěi wǒ fā le yí gè kě'ài de biǎoqíngbāo.",
        "vi": "Sau khi quét mã kết bạn xong, anh ấy gửi ngay cho tôi một nhãn dán rất dễ thương."
      },
      {
        "zh": "晚上我刷朋友圈的时候，发现陈浩也特别喜欢摄影和爬山。",
        "pinyin": "Wǎnshang wǒ shuā Péngyouquān de shíhou, fāxiàn Chén Hào yě tèbié xǐhuan shèyǐng hé páshān.",
        "vi": "Buổi tối khi lướt bảng tin WeChat (Khoảnh khắc), tôi phát hiện Trần Hạo cũng cực kỳ thích chụp ảnh và leo núi."
      },
      {
        "zh": "我给他点了个赞，还留言说周末可以约着一起去郊游。",
        "pinyin": "Wǒ gěi tā diǎn le gè zàn, hái liúyán shuō zhōumò kěyǐ yuēzhe yìqǐ qù jiāoyóu.",
        "vi": "Tôi bấm thích cho anh ấy, còn bình luận rằng cuối tuần có thể hẹn nhau đi dã ngoại."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "加微信",
        "pinyin": "jiā Wēixìn",
        "meaningVi": "kết bạn WeChat",
        "isDailyLife": true,
        "wordId": "life-076"
      },
      {
        "hanzi": "扫码",
        "pinyin": "sǎomǎ",
        "meaningVi": "quét mã",
        "isDailyLife": true,
        "wordId": "life-018"
      },
      {
        "hanzi": "二维码",
        "pinyin": "èrwéimǎ",
        "meaningVi": "mã QR",
        "isDailyLife": true,
        "wordId": "life-029"
      },
      {
        "hanzi": "朋友圈",
        "pinyin": "Péngyouquān",
        "meaningVi": "Khoảnh khắc WeChat (bảng tin)",
        "isDailyLife": true,
        "wordId": "life-077"
      },
      {
        "hanzi": "同事",
        "pinyin": "tóngshì",
        "meaningVi": "đồng nghiệp",
        "isDailyLife": false,
        "wordId": "hsk3-091"
      },
      {
        "hanzi": "介绍",
        "pinyin": "jièshào",
        "meaningVi": "giới thiệu",
        "isDailyLife": false,
        "wordId": "hsk2-049"
      },
      {
        "hanzi": "联系",
        "pinyin": "liánxì",
        "meaningVi": "liên lạc, liên hệ",
        "isDailyLife": false,
        "wordId": "hsk4-038"
      },
      {
        "hanzi": "表情包",
        "pinyin": "biǎoqíngbāo",
        "meaningVi": "nhãn dán, sticker",
        "isDailyLife": true,
        "wordId": "life-089"
      }
    ],
    "questions": [
      {
        "questionVi": "Trước khi đến công ty hiện tại, Trần Hạo từng làm việc ở đâu?",
        "options": [
          "Bắc Kinh",
          "Thượng Hải",
          "Quảng Châu",
          "Thâm Quyến"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu số 2 nêu rõ: \"以前在上海工作过两年\" (Trước đây từng làm việc ở Thượng Hải hai năm)."
      },
      {
        "questionVi": "Lâm Phương phát hiện Trần Hạo có những sở thích nào qua bảng tin WeChat?",
        "options": [
          "Nấu ăn và nghe nhạc",
          "Bơi lội và đọc sách",
          "Chụp ảnh và leo núi",
          "Chơi game và xem phim"
        ],
        "correctIndex": 2,
        "explanationVi": "Trong bài viết: \"发现陈浩也特别喜欢摄影和爬山\" (Phát hiện Trần Hạo cũng đặc biệt thích nhiếp ảnh và leo núi)."
      },
      {
        "questionVi": "Ngay sau khi quét mã kết bạn WeChat, Trần Hạo đã làm gì?",
        "options": [
          "Gọi điện thoại cho Lâm Phương",
          "Gửi cho Lâm Phương một tài liệu công việc",
          "Mời Lâm Phương đi ăn tối ngay lập tức",
          "Gửi một nhãn dán dễ thương"
        ],
        "correctIndex": 3,
        "explanationVi": "Câu số 5 kể: \"马上给我发了一个可爱的表情包\" (Gửi ngay cho tôi một nhãn dán dễ thương)."
      }
    ]
  },
  {
    "id": "read-hsk2-04",
    "level": 2,
    "category": "Đời sống",
    "titleZh": "周末在家做大餐",
    "titlePinyin": "Zhōumò zài jiā zuò dàcān",
    "titleVi": "Cuối tuần nấu bữa thịnh soạn ở nhà",
    "summaryVi": "Thứ Bảy, nhân vật cùng bạn cùng phòng đi siêu thị mua thịt cừu, trứng gà và dưa hấu về tự tay nấu bữa tối ấm cúng mời bạn bè.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "这个星期六，我和室友准备在家做一顿丰盛的晚饭，请几个朋友来玩儿。",
        "pinyin": "Zhège xīngqīliù, wǒ hé shìyǒu zhǔnbèi zài jiā zuò yí dùn fēngshèng de wǎnfàn, qǐng jǐ gè péngyou lái wánr.",
        "vi": "Thứ Bảy tuần này, tôi và bạn cùng phòng chuẩn bị nấu một bữa tối thịnh soạn ở nhà để mời mấy người bạn sang chơi."
      },
      {
        "zh": "上午我们一起去大超市买菜，超市里的东西又全又新鲜。",
        "pinyin": "Shàngwǔ wǒmen yìqǐ qù dà chāoshì mǎicài, chāoshì lǐ de dōngxi yòu quán yòu xīnxiān.",
        "vi": "Buổi sáng chúng tôi cùng nhau đi siêu thị lớn mua đồ ăn, hàng hóa trong siêu thị vừa đầy đủ vừa tươi ngon."
      },
      {
        "zh": "我们先买了两斤羊肉和一盒鸡蛋，又挑了一个又大又圆的西瓜。",
        "pinyin": "Wǒmen xiān mǎi le liǎng jīn yángròu hé yì hé jīdàn, yòu tiāo le yí gè yòu dà yòu yuán de xīguā.",
        "vi": "Trước tiên chúng tôi mua hai cân thịt cừu và một hộp trứng gà, rồi chọn thêm một quả dưa hấu vừa to vừa tròn."
      },
      {
        "zh": "回到家以后，我们一边放音乐，一边在厨房里高高兴兴地做饭。",
        "pinyin": "Huídào jiā yǐhòu, wǒmen yìbiān fàng yīnyuè, yìbiān zài chúfáng lǐ gāogāoxìngxìng de zuòfàn.",
        "vi": "Sau khi về tới nhà, chúng tôi vừa bật nhạc vừa vui vẻ nấu cơm trong bếp."
      },
      {
        "zh": "不到两个小时，香喷喷的葱爆羊肉和番茄炒蛋就端上了桌子。",
        "pinyin": "Búdào liǎng gè xiǎoshí, xiāngpēnpēn de cōngbào yángròu hé fānqié chǎodàn jiù duānshàng le zhuōzi.",
        "vi": "Chưa đầy hai tiếng, món thịt cừu xào hành thơm phức và trứng xào cà chua đã được bưng lên bàn."
      },
      {
        "zh": "朋友们尝了以后都连连夸奖，说在家一起吃饭比去外面餐厅更温暖。",
        "pinyin": "Péngyoumen cháng le yǐhòu dōu liánlián kuājiǎng, shuō zài jiā yìqǐ chīfàn bǐ qù wàimiàn cāntīng gèng wēnnuǎn.",
        "vi": "Bạn bè nếm thử xong đều khen ngợi không ngớt, nói cùng nhau ăn cơm ở nhà ấm áp hơn ra ngoài nhà hàng nhiều."
      },
      {
        "zh": "临走前，我还把多做的一点儿菜帮他们打包带回去，一点儿也不浪费。",
        "pinyin": "Línzǒu qián, wǒ hái bǎ duō zuò de yìdiǎnr cài bāng tāmen dǎbāo dài huíqù, yìdiǎnr yě bú làngfèi.",
        "vi": "Trước lúc họ về, tôi còn đóng hộp phần thức ăn làm dư cho họ mang về, không lãng phí chút nào."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "准备",
        "pinyin": "zhǔnbèi",
        "meaningVi": "chuẩn bị",
        "isDailyLife": false,
        "wordId": "hsk2-050"
      },
      {
        "hanzi": "羊肉",
        "pinyin": "yángròu",
        "meaningVi": "thịt cừu",
        "isDailyLife": false,
        "wordId": "hsk2-062"
      },
      {
        "hanzi": "鸡蛋",
        "pinyin": "jīdàn",
        "meaningVi": "trứng gà",
        "isDailyLife": false,
        "wordId": "hsk2-106"
      },
      {
        "hanzi": "西瓜",
        "pinyin": "xīguā",
        "meaningVi": "dưa hấu",
        "isDailyLife": false,
        "wordId": "hsk2-107"
      },
      {
        "hanzi": "做饭",
        "pinyin": "zuòfàn",
        "meaningVi": "nấu cơm, nấu ăn",
        "isDailyLife": true
      },
      {
        "hanzi": "打包",
        "pinyin": "dǎbāo",
        "meaningVi": "đóng gói, gói mang về",
        "isDailyLife": true,
        "wordId": "life-003"
      },
      {
        "hanzi": "一起",
        "pinyin": "yìqǐ",
        "meaningVi": "cùng nhau",
        "isDailyLife": false,
        "wordId": "hsk2-008"
      },
      {
        "hanzi": "超市",
        "pinyin": "chāoshì",
        "meaningVi": "siêu thị",
        "isDailyLife": true,
        "wordId": "hsk3-060"
      }
    ],
    "questions": [
      {
        "questionVi": "Hai người bạn cùng phòng đã mua những nguyên liệu nào ở siêu thị?",
        "options": [
          "Thịt bò, cá và táo",
          "Thịt cừu, trứng gà và dưa hấu",
          "Thịt gà, đậu phụ và nho",
          "Tôm, rau xanh và chuối"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu số 3 viết: \"买了两斤羊肉和一盒鸡蛋，又挑了一个又大又圆的西瓜\" (mua 2 cân thịt cừu, 1 hộp trứng gà và 1 quả dưa hấu)."
      },
      {
        "questionVi": "Nhân vật đã xử lý phần thức ăn làm dư như thế nào?",
        "options": [
          "Đóng hộp cho bạn bè mang về",
          "Cất tủ lạnh để tuần sau ăn",
          "Đem tặng hàng xóm",
          "Bỏ đi vì đã nguội"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu cuối ghi: \"把多做的一点儿菜帮他们打包带回去\" (đóng gói phần thức ăn làm dư cho họ mang về)."
      },
      {
        "questionVi": "Bạn bè nhận xét thế nào về bữa cơm tối ở nhà?",
        "options": [
          "Nấu hơi lâu nhưng rẻ hơn nhà hàng",
          "Ít món hơn ở ngoài quán",
          "Rất ngon và ấm áp hơn ra nhà hàng bên ngoài",
          "Món ăn hơi mặn một chút"
        ],
        "correctIndex": 2,
        "explanationVi": "Bạn bè khen ngợi và nói: \"在家一起吃饭比去外面餐厅更温暖\" (cùng nhau ăn cơm ở nhà ấm áp hơn đi nhà hàng bên ngoài)."
      }
    ]
  },
  {
    "id": "read-hsk2-05",
    "level": 2,
    "category": "Văn hóa",
    "titleZh": "北京最美的秋天",
    "titlePinyin": "Běijīng zuì měi de qiūtiān",
    "titleVi": "Mùa thu đẹp nhất của Bắc Kinh",
    "summaryVi": "Giới thiệu vẻ đẹp mùa thu Bắc Kinh từ cuối tháng Chín với bầu trời xanh, lá đỏ Hương Sơn và lời nhắc giữ ấm khi đi du lịch.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "很多中国人都说，北京一年之中最舒服的季节就是秋天。",
        "pinyin": "Hěn duō Zhōngguórén dōu shuō, Běijīng yì nián zhīzhōng zuì shūfu de jìjié jiùshì qiūtiān.",
        "vi": "Rất nhiều người Trung Quốc đều nói rằng, mùa dễ chịu nhất trong năm ở Bắc Kinh chính là mùa thu."
      },
      {
        "zh": "从九月下旬开始，北京的天气变得不冷不热，天空总是蓝蓝的。",
        "pinyin": "Cóng jiǔyuè xiàxún kāishǐ, Běijīng de tiānqì biànde bù lěng bú rè, tiānkōng zǒngshì lánlán de.",
        "vi": "Bắt đầu từ cuối tháng Chín, thời tiết Bắc Kinh trở nên không lạnh không nóng, bầu trời lúc nào cũng xanh ngắt."
      },
      {
        "zh": "这个时候来北京旅游的人特别多，大家都很喜欢去香山看红叶。",
        "pinyin": "Zhège shíhou lái Běijīng lǚyóu de rén tèbié duō, dàjiā dōu hěn xǐhuan qù Xiāngshān kàn hóngyè.",
        "vi": "Vào thời điểm này có rất nhiều người đến Bắc Kinh du lịch, ai cũng thích lên Hương Sơn ngắm lá đỏ."
      },
      {
        "zh": "满山的树叶都变成了红色和金黄色，整片风景像一幅漂亮的油画。",
        "pinyin": "Mǎnshān de shùyè dōu biànchéng le hóngsè hé jīnhuángsè, zhěng piàn fēngjǐng xiàng yì fú piàoliang de yóuhuà.",
        "vi": "Lá cây khắp núi đều chuyển sang màu đỏ và vàng óng, cả vùng phong cảnh tựa như một bức tranh sơn dầu tuyệt đẹp."
      },
      {
        "zh": "游客们一边沿着山路慢慢散步，一边拿出相机不停地拍照留念。",
        "pinyin": "Yóukèmen yìbiān yánzhe shānlù mànmàn sànbù, yìbiān náchū xiàngjī bùtíng de pāizhào liúniàn.",
        "vi": "Du khách vừa thong thả đi dạo dọc đường núi, vừa lấy máy ảnh ra chụp ảnh lưu niệm không ngừng."
      },
      {
        "zh": "不过北京秋天早晚温差比较大，出门时记得多穿衣服，别着凉了。",
        "pinyin": "Búguò Běijīng qiūtiān zǎowǎn wēnchā bǐjiào dà, chūmén shí jìde duō chuān yīfu, bié zháoliáng le.",
        "vi": "Tuy nhiên mùa thu Bắc Kinh chênh lệch nhiệt độ sáng tối khá lớn, lúc ra ngoài nhớ mặc thêm áo, kẻo bị cảm lạnh."
      },
      {
        "zh": "如果你有机会在秋天去中国，一定不要错过这么迷人的北京秋景！",
        "pinyin": "Rúguǒ nǐ yǒu jīhuì zài qiūtiān qù Zhōngguó, yídìng búyào cuòguò zhème mírén de Běijīng qiūjǐng!",
        "vi": "Nếu bạn có cơ hội đến Trung Quốc vào mùa thu, nhất định đừng bỏ lỡ cảnh thu Bắc Kinh quyến rũ đến vậy nhé!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "九月",
        "pinyin": "jiǔyuè",
        "meaningVi": "tháng Chín",
        "isDailyLife": false
      },
      {
        "hanzi": "旅游",
        "pinyin": "lǚyóu",
        "meaningVi": "du lịch",
        "isDailyLife": false,
        "wordId": "hsk2-001"
      },
      {
        "hanzi": "天气",
        "pinyin": "tiānqì",
        "meaningVi": "thời tiết",
        "isDailyLife": false,
        "wordId": "hsk1-119"
      },
      {
        "hanzi": "红色",
        "pinyin": "hóngsè",
        "meaningVi": "màu đỏ",
        "isDailyLife": false,
        "wordId": "hsk2-027"
      },
      {
        "hanzi": "拍照",
        "pinyin": "pāizhào",
        "meaningVi": "chụp ảnh",
        "isDailyLife": true,
        "wordId": "hsk4-462"
      },
      {
        "hanzi": "穿衣服",
        "pinyin": "chuān yīfu",
        "meaningVi": "mặc quần áo",
        "isDailyLife": true
      },
      {
        "hanzi": "风景",
        "pinyin": "fēngjǐng",
        "meaningVi": "phong cảnh",
        "isDailyLife": false,
        "wordId": "hsk4-593"
      },
      {
        "hanzi": "红叶",
        "pinyin": "hóngyè",
        "meaningVi": "lá đỏ (mùa thu)",
        "isDailyLife": true
      }
    ],
    "questions": [
      {
        "questionVi": "Du khách đến Bắc Kinh vào mùa thu thường thích đi đâu ngắm lá đỏ?",
        "options": [
          "Hương Sơn",
          "Vạn Lý Trường Thành",
          "Thiên An Môn",
          "Hồ Tây"
        ],
        "correctIndex": 0,
        "explanationVi": "Bài đọc nêu rõ: \"大家都很喜欢去香山看红叶\" (Mọi người đều rất thích đến Hương Sơn ngắm lá đỏ)."
      },
      {
        "questionVi": "Cần lưu ý điều gì khi ra ngoài vào mùa thu ở Bắc Kinh?",
        "options": [
          "Nhớ mang ô vì ngày nào cũng mưa",
          "Nhớ mặc thêm áo vì chênh lệch nhiệt độ sáng tối lớn",
          "Nên đeo kính râm vì tuyết phản chiếu",
          "Tránh đi công viên vào buổi sáng"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu số 6 nhắc nhở: \"早晚温差比较大，出门时记得多穿衣服，别着凉了\" (Sáng tối chênh lệch nhiệt độ lớn, nhớ mặc thêm quần áo kẻo cảm lạnh)."
      },
      {
        "questionVi": "Thời tiết dễ chịu của mùa thu Bắc Kinh bắt đầu từ khoảng thời gian nào?",
        "options": [
          "Đầu tháng Bảy",
          "Giữa tháng Tám",
          "Cuối tháng Chín",
          "Cuối tháng Mười một"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu số 2 viết: \"从九月下旬开始，北京的天气变得不冷不热\" (Từ cuối tháng Chín, thời tiết Bắc Kinh trở nên không lạnh không nóng)."
      }
    ]
  },
  {
    "id": "read-hsk2-06",
    "level": 2,
    "category": "Công sở",
    "titleZh": "早起锻炼的好习惯",
    "titlePinyin": "Zǎoqǐ duànliàn de hǎo xíguàn",
    "titleVi": "Thói quen tốt dậy sớm rèn luyện",
    "summaryVi": "Tạm biệt thói quen thức khuya lướt điện thoại, nhân vật kiên trì dậy sớm chạy bộ và ăn sáng lành mạnh giúp hiệu suất công việc tăng rõ rệt.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "以前我每天晚上都熬夜玩手机，早上总是起不来，上班经常迟到。",
        "pinyin": "Yǐqián wǒ měitiān wǎnshang dōu áoyè wán shǒujī, zǎoshang zǒngshì qǐbulái, shàngbān jīngcháng chídào.",
        "vi": "Trước đây tối nào tôi cũng thức khuya nghịch điện thoại, buổi sáng lúc nào cũng không dậy nổi, đi làm thường xuyên bị muộn."
      },
      {
        "zh": "从今年春天开始，我决定改变生活习惯，每天早上六点半准时起床。",
        "pinyin": "Cóng jīnnián chūntiān kāishǐ, wǒ juédìng gǎibiàn shēnghuó xíguàn, měitiān zǎoshang liù diǎn bàn zhǔnshí qǐchuáng.",
        "vi": "Bắt đầu từ mùa xuân năm nay, tôi quyết định thay đổi thói quen sinh hoạt, sáu giờ rưỡi sáng mỗi ngày thức dậy đúng giờ."
      },
      {
        "zh": "洗完脸以后，我换上运动鞋，去家旁边的公园跑步半个小时。",
        "pinyin": "Xǐwán liǎn yǐhòu, wǒ huànshàng yùndòngxié, qù jiā pángbiān de gōngyuán pǎobù bàn gè xiǎoshí.",
        "vi": "Rửa mặt xong, tôi xỏ giày thể thao rồi ra công viên bên cạnh nhà chạy bộ nửa tiếng."
      },
      {
        "zh": "跑完步回家冲个澡，再喝一杯热牛奶、吃两片全麦面包当早餐。",
        "pinyin": "Pǎowán bù huíjiā chōng gè zǎo, zài hē yì bēi rè niúnǎi, chī liǎng piàn quánmài miànbāo dāng zǎocān.",
        "vi": "Chạy bộ xong về nhà tắm qua một cái, rồi uống một cốc sữa nóng và ăn hai lát bánh mì nguyên cám làm bữa sáng."
      },
      {
        "zh": "坚持了三个月以后，我发现自己的身体越来越健康，一整天都很有精神。",
        "pinyin": "Jiānchí le sān gè yuè yǐhòu, wǒ fāxiàn zìjǐ de shēntǐ yuèláiyuè jiànkāng, yì zhěng tiān dōu hěn yǒu jīngshen.",
        "vi": "Sau khi kiên trì được ba tháng, tôi nhận thấy cơ thể mình ngày càng khỏe mạnh, cả một ngày đều rất tràn đầy tinh thần."
      },
      {
        "zh": "到了公司上班时，我做事的效率变高了，连同事都说我看起来更有活力。",
        "pinyin": "Dào le gōngsī shàngbān shí, wǒ zuòshì de xiàolǜ biàngāo le, lián tóngshì dōu shuō wǒ kànqǐlái gèng yǒu huólì.",
        "vi": "Khi đến công ty làm việc, hiệu suất làm việc của tôi tăng lên, đến cả đồng nghiệp cũng bảo trông tôi đầy sức sống hơn."
      },
      {
        "zh": "现在我每天晚上十点半就放下手机好好休息，早睡早起真的太棒了！",
        "pinyin": "Xiànzài wǒ měitiān wǎnshang shí diǎn bàn jiù fàngxia shǒujī hǎohāo xiūxi, zǎoshuì zǎoqǐ zhēnde tài bàng le!",
        "vi": "Bây giờ mười giờ rưỡi tối mỗi ngày tôi đều đặt điện thoại xuống nghỉ ngơi thật tốt, ngủ sớm dậy sớm thật sự quá tuyệt vời!"
      }
    ],
    "keyVocab": [
      {
        "hanzi": "起床",
        "pinyin": "qǐchuáng",
        "meaningVi": "thức dậy, rời giường",
        "isDailyLife": false,
        "wordId": "hsk2-017"
      },
      {
        "hanzi": "跑步",
        "pinyin": "pǎobù",
        "meaningVi": "chạy bộ",
        "isDailyLife": false,
        "wordId": "hsk2-016"
      },
      {
        "hanzi": "牛奶",
        "pinyin": "niúnǎi",
        "meaningVi": "sữa bò",
        "isDailyLife": false,
        "wordId": "hsk2-034"
      },
      {
        "hanzi": "上班",
        "pinyin": "shàngbān",
        "meaningVi": "đi làm",
        "isDailyLife": false,
        "wordId": "hsk2-098"
      },
      {
        "hanzi": "身体",
        "pinyin": "shēntǐ",
        "meaningVi": "cơ thể, sức khỏe",
        "isDailyLife": false
      },
      {
        "hanzi": "精神",
        "pinyin": "jīngshen",
        "meaningVi": "tinh thần, tỉnh táo",
        "isDailyLife": true,
        "wordId": "hsk4-210"
      },
      {
        "hanzi": "休息",
        "pinyin": "xiūxi",
        "meaningVi": "nghỉ ngơi",
        "isDailyLife": false,
        "wordId": "hsk2-023"
      },
      {
        "hanzi": "熬夜",
        "pinyin": "áoyè",
        "meaningVi": "thức khuya",
        "isDailyLife": true,
        "wordId": "life-052"
      }
    ],
    "questions": [
      {
        "questionVi": "Trước đây vì sao nhân vật thường xuyên đi làm muộn?",
        "options": [
          "Vì nhà quá xa công ty",
          "Vì buổi sáng hay kẹt xe",
          "Vì tối nào cũng thức khuya nghịch điện thoại nên sáng không dậy nổi",
          "Vì đồng hồ báo thức bị hỏng"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu đầu tiên cho biết: \"每天晚上都熬夜玩手机，早上总是起不来，上班经常迟到\" (Tối nào cũng thức khuya chơi điện thoại, sáng không dậy nổi nên hay đi làm muộn)."
      },
      {
        "questionVi": "Sau khi chạy bộ buổi sáng về, nhân vật ăn gì làm bữa sáng?",
        "options": [
          "Một bát mì bò và trà nóng",
          "Một cốc sữa nóng và hai lát bánh mì nguyên cám",
          "Cháo trắng và trứng luộc",
          "Cà phê đá và bánh bao"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu số 4 viết: \"喝一杯热牛奶、吃两片全麦面包当早餐\" (uống một cốc sữa nóng và ăn hai lát bánh mì nguyên cám)."
      },
      {
        "questionVi": "Thói quen ngủ sớm dậy sớm mang lại thay đổi gì sau 3 tháng?",
        "options": [
          "Sức khỏe tốt hơn, cả ngày tỉnh táo và hiệu suất làm việc cao hơn",
          "Giảm cân nhưng cảm thấy hơi mệt",
          "Không còn thời gian trò chuyện với đồng nghiệp",
          "Phải đổi sang công việc mới nhẹ nhàng hơn"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu 5 và 6 cho biết cơ thể ngày càng khỏe (身体越来越健康), cả ngày tràn đầy tinh thần (很有精神) và hiệu suất công việc tăng cao (做事的效率变高了)."
      }
    ]
  },
  {
    "id": "read-hsk3-01",
    "level": 3,
    "category": "Đời sống",
    "titleZh": "忘带手机的一天",
    "titlePinyin": "Wàng dài shǒujī de yì tiān",
    "titleVi": "Một ngày quên mang điện thoại",
    "summaryVi": "Tiểu Lý vội đi làm mà để quên điện thoại ở nhà, từ đó mới nhận ra cuộc sống hiện đại phụ thuộc vào việc quét mã đến mức nào.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "今天早上我出门太着急，居然把手机忘在桌子上了。",
        "pinyin": "Jīntiān zǎoshang wǒ chūmén tài zháojí, jūrán bǎ shǒujī wàng zài zhuōzi shàng le.",
        "vi": "Sáng nay tôi ra khỏi nhà vội quá, không ngờ lại để quên điện thoại trên bàn."
      },
      {
        "zh": "走到地铁站门口，我摸了摸口袋，才发现里面空空的。",
        "pinyin": "Zǒu dào dìtiězhàn ménkǒu, wǒ mō le mō kǒudài, cái fāxiàn lǐmiàn kōngkōng de.",
        "vi": "Đi đến cửa ga tàu điện ngầm, tôi sờ túi mới phát hiện bên trong trống rỗng."
      },
      {
        "zh": "平时我都用手机扫码进站，今天没有手机，只好排队买单程票。",
        "pinyin": "Píngshí wǒ dōu yòng shǒujī sǎomǎ jìnzhàn, jīntiān méiyǒu shǒujī, zhǐhǎo páiduì mǎi dānchéngpiào.",
        "vi": "Bình thường tôi toàn dùng điện thoại quét mã vào ga, hôm nay không có điện thoại nên đành xếp hàng mua vé lượt."
      },
      {
        "zh": "幸好我的背包里还有二十块现金，不然连地铁都坐不了。",
        "pinyin": "Xìnghǎo wǒ de bēibāo lǐ hái yǒu èrshí kuài xiànjīn, bùrán lián dìtiě dōu zuò bù liǎo.",
        "vi": "May mà trong ba lô tôi vẫn còn hai mươi tệ tiền mặt, nếu không thì đến tàu điện ngầm cũng chẳng đi nổi."
      },
      {
        "zh": "中午和同事去吃饭，大家结账时都用微信或者支付宝，只有我数着零钱。",
        "pinyin": "Zhōngwǔ hé tóngshì qù chīfàn, dàjiā jiézhàng shí dōu yòng Wēixìn huòzhě Zhīfùbǎo, zhǐyǒu wǒ shǔ zhe língqián.",
        "vi": "Buổi trưa đi ăn cùng đồng nghiệp, lúc thanh toán ai cũng dùng WeChat hoặc Alipay, chỉ có mỗi tôi ngồi đếm tiền lẻ."
      },
      {
        "zh": "下午我想买一杯咖啡提神，可是店员说这家店只支持扫码点单。",
        "pinyin": "Xiàwǔ wǒ xiǎng mǎi yì bēi kāfēi tíshén, kěshì diànyuán shuō zhè jiā diàn zhǐ zhīchí sǎomǎ diǎndān.",
        "vi": "Buổi chiều tôi muốn mua một ly cà phê cho tỉnh táo, nhưng nhân viên bảo quán này chỉ hỗ trợ quét mã gọi món."
      },
      {
        "zh": "虽然一整天不太方便，但是没有消息打扰，我反而安静地看完了两份报告。",
        "pinyin": "Suīrán yì zhěng tiān bú tài fāngbiàn, dànshì méiyǒu xiāoxi dǎrǎo, wǒ fǎn'ér ānjìng de kànwán le liǎng fèn bàogào.",
        "vi": "Tuy cả ngày hôm đó khá bất tiện, nhưng không có tin nhắn làm phiền, tôi lại yên tĩnh đọc xong hai bản báo cáo."
      },
      {
        "zh": "晚上回到家拿起手机的那一刻，我决定以后出门前一定要先检查口袋。",
        "pinyin": "Wǎnshang huídào jiā náqǐ shǒujī de nà yí kè, wǒ juédìng yǐhòu chūmén qián yídìng yào xiān jiǎnchá kǒudài.",
        "vi": "Khoảnh khắc tối về nhà cầm lại chiếc điện thoại, tôi quyết định sau này trước khi ra khỏi cửa nhất định phải kiểm tra túi trước."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "手机",
        "pinyin": "shǒujī",
        "meaningVi": "điện thoại di động",
        "isDailyLife": true,
        "wordId": "hsk2-109"
      },
      {
        "hanzi": "扫码",
        "pinyin": "sǎomǎ",
        "meaningVi": "quét mã QR",
        "isDailyLife": true,
        "wordId": "life-018"
      },
      {
        "hanzi": "地铁",
        "pinyin": "dìtiě",
        "meaningVi": "tàu điện ngầm",
        "isDailyLife": true,
        "wordId": "hsk3-157"
      },
      {
        "hanzi": "现金",
        "pinyin": "xiànjīn",
        "meaningVi": "tiền mặt",
        "isDailyLife": true,
        "wordId": "hsk4-134"
      },
      {
        "hanzi": "微信",
        "pinyin": "Wēixìn",
        "meaningVi": "WeChat",
        "isDailyLife": true,
        "wordId": "life-016"
      },
      {
        "hanzi": "支付宝",
        "pinyin": "Zhīfùbǎo",
        "meaningVi": "Alipay",
        "isDailyLife": true,
        "wordId": "life-017"
      },
      {
        "hanzi": "方便",
        "pinyin": "fāngbiàn",
        "meaningVi": "thuận tiện, tiện lợi",
        "isDailyLife": false,
        "wordId": "hsk3-090"
      },
      {
        "hanzi": "着急",
        "pinyin": "zháojí",
        "meaningVi": "vội vàng, lo lắng",
        "isDailyLife": false,
        "wordId": "hsk3-008"
      }
    ],
    "questions": [
      {
        "questionVi": "Nhân vật \"tôi\" đã làm cách nào để đi tàu điện ngầm khi quên mang điện thoại?",
        "options": [
          "Quay về nhà lấy điện thoại",
          "Mượn điện thoại của đồng nghiệp",
          "Dùng hai mươi tệ tiền mặt trong ba lô để xếp hàng mua vé lượt",
          "Đi xe buýt thay vì tàu điện ngầm"
        ],
        "correctIndex": 2,
        "explanationVi": "Trong bài viết, nhân vật may mắn có 20 tệ tiền mặt (现金) trong ba lô nên xếp hàng mua vé lượt (排队买单程票)."
      },
      {
        "questionVi": "Vì sao buổi chiều nhân vật \"tôi\" không mua được cà phê?",
        "options": [
          "Quán cà phê đã bán hết",
          "Quán chỉ hỗ trợ quét mã gọi món (扫码点单)",
          "Nhân vật đã tiêu hết tiền mặt từ buổi trưa",
          "Đồng nghiệp rủ uống trà sữa"
        ],
        "correctIndex": 1,
        "explanationVi": "Nhân viên quán nói quán chỉ hỗ trợ quét mã gọi món (只支持扫码点单), mà nhân vật lại không có điện thoại."
      },
      {
        "questionVi": "Điều tích cực bất ngờ xảy ra trong ngày không có điện thoại là gì?",
        "options": [
          "Tiết kiệm được rất nhiều tiền",
          "Quen thêm nhiều bạn mới trên tàu điện ngầm",
          "Không bị tin nhắn làm phiền nên yên tĩnh đọc xong hai bản báo cáo",
          "Được tan làm sớm hơn bình thường"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 7 nêu rõ: không có tin nhắn làm phiền nên nhân vật đã yên tĩnh đọc xong hai bản báo cáo (安静地看完了两份报告)."
      }
    ]
  },
  {
    "id": "read-hsk3-02",
    "level": 3,
    "category": "Công sở",
    "titleZh": "实习的第一天",
    "titlePinyin": "Shíxí de dì yī tiān",
    "titleVi": "Ngày đầu tiên đi thực tập",
    "summaryVi": "Tiểu Trần hồi hộp bước vào công ty mới trong ngày đầu thực tập nhưng nhanh chóng hòa nhập nhờ sự nhiệt tình của đồng nghiệp.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "今天是我在这家互联网公司实习的第一天，我比平时早半个小时就到了。",
        "pinyin": "Jīntiān shì wǒ zài zhè jiā hùliánwǎng gōngsī shíxí de dì yī tiān, wǒ bǐ píngshí zǎo bàn ge xiǎoshí jiù dào le.",
        "vi": "Hôm nay là ngày đầu tiên tôi thực tập ở công ty internet này, tôi đã đến sớm hơn bình thường nửa tiếng."
      },
      {
        "zh": "刚进办公室，前台小姐姐就教我用手机软件打卡，还给了我一张门禁卡。",
        "pinyin": "Gāng jìn bàngōngshì, qiántái xiǎojiějie jiù jiāo wǒ yòng shǒujī ruǎnjiàn dǎkǎ, hái gěi le wǒ yì zhāng ménjìnkǎ.",
        "vi": "Vừa bước vào văn phòng, chị lễ tân đã dạy tôi dùng ứng dụng điện thoại để chấm công và còn đưa tôi một chiếc thẻ ra vào."
      },
      {
        "zh": "上午十点部门开会，我要向大家做自我介绍，心里其实非常紧张。",
        "pinyin": "Shàngwǔ shí diǎn bùmén kāihuì, wǒ yào xiàng dàjiā zuò zìwǒ jièshào, xīnlǐ qíshí fēicháng jǐnzhāng.",
        "vi": "Mười giờ sáng phòng ban họp, tôi phải tự giới thiệu bản thân trước mọi người, trong lòng thực ra vô cùng hồi hộp."
      },
      {
        "zh": "没想到同事们都很热情，我刚说完，大家就笑着鼓掌欢迎我。",
        "pinyin": "Méi xiǎngdào tóngshìmen dōu hěn rèqíng, wǒ gāng shuōwán, dàjiā jiù xiào zhe gǔzhǎng huānyíng wǒ.",
        "vi": "Không ngờ các đồng nghiệp đều rất nhiệt tình, tôi vừa nói xong thì mọi người đã cười và vỗ tay chào đón tôi."
      },
      {
        "zh": "下午整理数据时我遇到一个小问题，坐在旁边的王姐主动过来帮忙。",
        "pinyin": "Xiàwǔ zhěnglǐ shùjù shí wǒ yùdào yí ge xiǎo wèntí, zuò zài pángbiān de Wáng jiě zhǔdòng guòlái bāngmáng.",
        "vi": "Buổi chiều lúc sắp xếp số liệu tôi gặp một vấn đề nhỏ, chị Vương ngồi bên cạnh đã chủ động sang giúp đỡ."
      },
      {
        "zh": "她耐心地一步一步教我怎么用表格，还分享了很多实用的工作经验。",
        "pinyin": "Tā nàixīn de yí bù yí bù jiāo wǒ zěnme yòng biǎogé, hái fēnxiǎng le hěn duō shíyòng de gōngzuò jīngyàn.",
        "vi": "Chị ấy kiên nhẫn dạy tôi từng bước cách dùng bảng tính, lại còn chia sẻ rất nhiều kinh nghiệm làm việc hữu ích."
      },
      {
        "zh": "下班前，我仔细检查了一遍文件，确认没有错误才发给经理。",
        "pinyin": "Xiàbān qián, wǒ zǐxì jiǎnchá le yí biàn wénjiàn, quèrèn méiyǒu cuòwù cái fā gěi jīnglǐ.",
        "vi": "Trước khi tan làm, tôi kiểm tra kỹ lại tài liệu một lượt, xác nhận không có lỗi sai rồi mới gửi cho quản lý."
      },
      {
        "zh": "虽然第一天有点累，但我相信过不了多久就能习惯这里的新生活。",
        "pinyin": "Suīrán dì yī tiān yǒudiǎn lèi, dàn wǒ xiāngxìn guò bù liǎo duōjiǔ jiù néng xíguàn zhèlǐ de xīn shēnghuó.",
        "vi": "Dù ngày đầu hơi mệt một chút, nhưng tôi tin chẳng bao lâu nữa mình sẽ quen với cuộc sống mới ở đây."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "实习",
        "pinyin": "shíxí",
        "meaningVi": "thực tập",
        "isDailyLife": true,
        "wordId": "life-049"
      },
      {
        "hanzi": "打卡",
        "pinyin": "dǎkǎ",
        "meaningVi": "chấm công",
        "isDailyLife": true,
        "wordId": "life-046"
      },
      {
        "hanzi": "开会",
        "pinyin": "kāihuì",
        "meaningVi": "họp, mở cuộc họp",
        "isDailyLife": true
      },
      {
        "hanzi": "紧张",
        "pinyin": "jǐnzhāng",
        "meaningVi": "căng thẳng, hồi hộp",
        "isDailyLife": false,
        "wordId": "hsk4-062"
      },
      {
        "hanzi": "同事",
        "pinyin": "tóngshì",
        "meaningVi": "đồng nghiệp",
        "isDailyLife": true,
        "wordId": "hsk3-091"
      },
      {
        "hanzi": "帮忙",
        "pinyin": "bāngmáng",
        "meaningVi": "giúp đỡ",
        "isDailyLife": false,
        "wordId": "hsk3-081"
      },
      {
        "hanzi": "经验",
        "pinyin": "jīngyàn",
        "meaningVi": "kinh nghiệm",
        "isDailyLife": false,
        "wordId": "hsk4-102"
      },
      {
        "hanzi": "习惯",
        "pinyin": "xíguàn",
        "meaningVi": "quen với, thói quen",
        "isDailyLife": false,
        "wordId": "hsk3-194"
      }
    ],
    "questions": [
      {
        "questionVi": "Ai đã hướng dẫn nhân vật \"tôi\" cách chấm công khi mới vào công ty?",
        "options": [
          "Quản lý phòng ban",
          "Chị Vương ngồi bên cạnh",
          "Chị lễ tân (前台小姐姐)",
          "Một bạn thực tập sinh khác"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 2 kể rằng chị lễ tân (前台小姐姐) đã dạy nhân vật dùng app điện thoại để chấm công (打卡) và phát thẻ ra vào."
      },
      {
        "questionVi": "Nhân vật cảm thấy thế nào trong buổi họp phòng ban lúc 10 giờ sáng?",
        "options": [
          "Rất hồi hộp khi phải tự giới thiệu bản thân",
          "Rất buồn ngủ vì dậy quá sớm",
          "Rất thất vọng vì không ai chú ý",
          "Rất tự tin và nói suốt nửa tiếng"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu 3 viết: khi phải tự giới thiệu trong cuộc họp, trong lòng nhân vật rất hồi hộp (心里其实非常紧张)."
      },
      {
        "questionVi": "Chị Vương đã giúp nhân vật việc gì vào buổi chiều?",
        "options": [
          "Gửi tài liệu thay cho nhân vật",
          "Dạy cách dùng bảng tính và chia sẻ kinh nghiệm làm việc",
          "Mời nhân vật đi ăn tối sau giờ làm",
          "Sửa lại máy tính bị hỏng"
        ],
        "correctIndex": 1,
        "explanationVi": "Khi nhân vật gặp vấn đề lúc sắp xếp số liệu, chị Vương đã chủ động sang dạy cách dùng bảng tính (表格) và chia sẻ nhiều kinh nghiệm (工作经验)."
      }
    ]
  },
  {
    "id": "read-hsk3-03",
    "level": 3,
    "category": "Ẩm thực",
    "titleZh": "夜市里的火锅与宵夜",
    "titlePinyin": "Yèshì lǐ de huǒguō yǔ xiāoyè",
    "titleVi": "Lẩu và đồ ăn đêm ở chợ đêm",
    "summaryVi": "Tối thứ Sáu, nhóm bạn mê ăn uống rủ nhau tới phố ẩm thực náo nhiệt ăn lẩu Tứ Xuyên, thưởng thức món tủ và chia đều tiền ăn theo kiểu AA.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "周五晚上九点多，美食街依然灯火通明，到处都非常热闹。",
        "pinyin": "Zhōuwǔ wǎnshang jiǔ diǎn duō, měishíjiē yīrán dēnghuǒ tōngmíng, dàochù dōu fēicháng rènao.",
        "vi": "Hơn chín giờ tối thứ Sáu, phố ẩm thực vẫn sáng rực ánh đèn, khắp nơi đều vô cùng náo nhiệt."
      },
      {
        "zh": "我和三个爱美食的朋友都是出了名的吃货，今天特意约好来吃宵夜。",
        "pinyin": "Wǒ hé sān ge ài měishí de péngyou dōu shì chūlemíng de chīhuò, jīntiān tèyì yuēhǎo lái chī xiāoyè.",
        "vi": "Tôi và ba người bạn mê ẩm thực đều là những tín đồ ăn uống nổi tiếng, hôm nay hẹn nhau đặc biệt tới ăn đêm."
      },
      {
        "zh": "街角那家四川火锅店人气最高，门口坐着不少正在排队的客人。",
        "pinyin": "Jiējiǎo nà jiā Sìchuān huǒguōdiàn rénqì zuì gāo, ménkǒu zuò zhe bùshǎo zhèngzài páiduì de kèrén.",
        "vi": "Quán lẩu Tứ Xuyên ở góc phố đông khách nhất, trước cửa có khá nhiều thực khách đang ngồi xếp hàng."
      },
      {
        "zh": "等了二十分钟，我们终于进店点了一个鸳鸯锅，一边很辣，一边清淡。",
        "pinyin": "Děng le èrshí fēnzhōng, wǒmen zhōngyú jìndiàn diǎn le yí ge yuānyāngguō, yìbiān hěn là, yìbiān qīngdàn.",
        "vi": "Đợi hai mươi phút, chúng tôi cuối cùng cũng vào quán gọi một nồi lẩu uyên ương hai ngăn, một bên rất cay, một bên thanh đạm."
      },
      {
        "zh": "服务员还热情地推荐了店里的招牌菜，比如手工虾滑和鲜切牛肉。",
        "pinyin": "Fúwùyuán hái rèqíng de tuījiàn le diànlǐ de zhāopáicài, bǐrú shǒugōng xiāhuá hé xiānqiē niúròu.",
        "vi": "Nhân viên phục vụ còn nhiệt tình giới thiệu các món tủ của quán, chẳng hạn như chả tôm làm thủ công và thịt bò thái tươi."
      },
      {
        "zh": "大家一边涮肉一边聊最近发生的趣事，笑声一直没有停过。",
        "pinyin": "Dàjiā yìbiān shuànròu yìbiān liáo zuìjìn fāshēng de qùshì, xiàoshēng yìzhí méiyǒu tíng guo.",
        "vi": "Mọi người vừa nhúng thịt vừa kể những chuyện vui gần đây, tiếng cười cứ thế chẳng lúc nào ngớt."
      },
      {
        "zh": "吃完饭结账时，我们像往常一样实行AA制，每个人只花了不到八十块。",
        "pinyin": "Chīwán fàn jiézhàng shí, wǒmen xiàng wǎngcháng yíyàng shíxíng AA zhì, měi ge rén zhǐ huā le búdào bāshí kuài.",
        "vi": "Ăn xong lúc tính tiền, chúng tôi như thường lệ chia đều theo kiểu AA, mỗi người chỉ tốn chưa đến tám mươi tệ."
      },
      {
        "zh": "走在回家的夜风里，我觉得和好朋友一起吃火锅真是最幸福的小事。",
        "pinyin": "Zǒu zài huíjiā de yèfēng lǐ, wǒ juéde hé hǎo péngyou yìqǐ chī huǒguō zhēn shì zuì xìngfú de xiǎoshì.",
        "vi": "Bước đi trong làn gió đêm trên đường về nhà, tôi thấy được cùng bạn thân đi ăn lẩu quả thực là niềm hạnh phúc nhỏ bé tuyệt vời nhất."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "热闹",
        "pinyin": "rènao",
        "meaningVi": "náo nhiệt, đông vui",
        "isDailyLife": false,
        "wordId": "hsk4-268"
      },
      {
        "hanzi": "吃货",
        "pinyin": "chīhuò",
        "meaningVi": "tín đồ ẩm thực, người mê ăn uống",
        "isDailyLife": true,
        "wordId": "life-012"
      },
      {
        "hanzi": "宵夜",
        "pinyin": "xiāoyè",
        "meaningVi": "bữa ăn đêm, đồ ăn khuya",
        "isDailyLife": true,
        "wordId": "life-013"
      },
      {
        "hanzi": "火锅",
        "pinyin": "huǒguō",
        "meaningVi": "lẩu",
        "isDailyLife": true,
        "wordId": "life-014"
      },
      {
        "hanzi": "排队",
        "pinyin": "páiduì",
        "meaningVi": "xếp hàng",
        "isDailyLife": true,
        "wordId": "hsk4-559"
      },
      {
        "hanzi": "辣",
        "pinyin": "là",
        "meaningVi": "cay",
        "isDailyLife": false,
        "wordId": "hsk4-382"
      },
      {
        "hanzi": "招牌菜",
        "pinyin": "zhāopáicài",
        "meaningVi": "món tủ, món đặc trưng của quán",
        "isDailyLife": true,
        "wordId": "life-008"
      },
      {
        "hanzi": "AA制",
        "pinyin": "AA zhì",
        "meaningVi": "chia đều tiền (kiểu Campuchia)",
        "isDailyLife": true,
        "wordId": "life-009"
      }
    ],
    "questions": [
      {
        "questionVi": "Nhóm bạn đã gọi loại nồi lẩu nào?",
        "options": [
          "Lẩu cay hoàn toàn",
          "Lẩu uyên ương hai ngăn (một bên cay, một bên thanh đạm)",
          "Lẩu nấm chay",
          "Lẩu cá chua cay"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 4 nói rõ nhóm gọi một nồi lẩu uyên ương (鸳鸯锅), một bên rất cay (一边很辣), một bên thanh đạm (一边清淡)."
      },
      {
        "questionVi": "Món tủ (招牌菜) nào được nhân viên phục vụ giới thiệu?",
        "options": [
          "Đậu phụ thối và mì cay",
          "Thịt cừu nướng và bánh bao",
          "Chả tôm làm thủ công và thịt bò thái tươi",
          "Vịt quay và rau xào"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 5 liệt kê món tủ của quán gồm chả tôm thủ công (手工虾滑) và thịt bò thái tươi (鲜切牛肉)."
      },
      {
        "questionVi": "Nhóm bạn thanh toán bữa ăn đêm bằng cách nào?",
        "options": [
          "Nhân vật \"tôi\" trả hết cho cả nhóm",
          "Ai ăn nhiều hơn thì trả nhiều hơn",
          "Chia đều tiền theo kiểu AA, mỗi người chưa tới 80 tệ",
          "Dùng phiếu giảm giá nên được miễn phí"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 7 cho biết nhóm chia tiền kiểu AA (实行AA制), mỗi người chỉ tốn chưa đến 80 tệ."
      }
    ]
  },
  {
    "id": "read-hsk3-04",
    "level": 3,
    "category": "Đời sống",
    "titleZh": "网购省钱小妙招",
    "titlePinyin": "Wǎnggòu shěngqián xiǎo miàozhāo",
    "titleVi": "Mẹo nhỏ tiết kiệm khi mua sắm online",
    "summaryVi": "Tiểu Mẫn chia sẻ kinh nghiệm săn sale thông minh trên mạng: so sánh đánh giá, gom mã giảm giá miễn ship và tránh mua bốc đồng.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "现在的年轻人几乎人人都会网购，足不出户就能买到各种生活用品。",
        "pinyin": "Xiànzài de niánqīngrén jīhū rénrén dōu huì wǎnggòu, zúbùchūhù jiù néng mǎidào gèzhǒng shēnghuó yòngpǐn.",
        "vi": "Giới trẻ ngày nay hầu như ai cũng biết mua sắm online, không cần bước chân ra khỏi nhà vẫn mua được đủ loại đồ dùng sinh hoạt."
      },
      {
        "zh": "每次大促活动前，我都会提前把需要的东西放进购物车里。",
        "pinyin": "Měi cì dàcù huódòng qián, wǒ dōu huì tíqián bǎ xūyào de dōngxi fàngjìn gòuwùchē lǐ.",
        "vi": "Trước mỗi đợt khuyến mãi lớn, tôi đều bỏ sẵn những món cần thiết vào trong giỏ hàng."
      },
      {
        "zh": "下单之前，我习惯先领取店铺的优惠券，再看看能不能包邮。",
        "pinyin": "Xiàdān zhīqián, wǒ xíguàn xiān lǐngqǔ diànpù de yōuhuìquàn, zài kànkan néng bù néng bāoyóu.",
        "vi": "Trước khi đặt đơn, tôi có thói quen lấy mã giảm giá của cửa hàng trước, rồi xem có được miễn phí vận chuyển hay không."
      },
      {
        "zh": "有时候把几件日用品凑在一起买，算下来比去超市划算得多。",
        "pinyin": "Yǒushíhou bǎ jǐ jiàn rìyòngpǐn còu zài yìqǐ mǎi, suàn xiàlái bǐ qù chāoshì huásuàn de duō.",
        "vi": "Có lúc gom vài món đồ dùng hằng ngày mua chung, tính ra hời hơn đi siêu thị rất nhiều."
      },
      {
        "zh": "当然，我也不会只看低价，一定要仔细翻看买家的真实评价和晒图。",
        "pinyin": "Dāngrán, wǒ yě bú huì zhǐ kàn dījià, yídìng yào zǐxì fānkàn mǎijiā de zhēnshí píngjià hé shàitú.",
        "vi": "Tất nhiên, tôi cũng không chỉ nhìn vào giá rẻ, mà nhất định phải xem kỹ đánh giá thật và ảnh chụp của người mua."
      },
      {
        "zh": "现在国内的快递速度非常快，今天晚上下单，经常后天上午就能收到。",
        "pinyin": "Xiànzài guónèi de kuàidì sùdù fēicháng kuài, jīntiān wǎnshang xiàdān, jīngcháng hòutiān shàngwǔ jiù néng shōudào.",
        "vi": "Tốc độ chuyển phát nhanh trong nước hiện giờ rất nhanh, tối nay đặt hàng thì thường sáng ngày kia đã nhận được."
      },
      {
        "zh": "如果衣服穿起来不合身，只要不影响二次销售，联系客服就能方便退货。",
        "pinyin": "Rúguǒ yīfu chuān qǐlái bù héshēn, zhǐyào bù yǐngxiǎng èrcì xiāoshòu, liánxì kèfú jiù néng fāngbiàn tuìhuò.",
        "vi": "Nếu quần áo mặc lên không vừa vặn, chỉ cần không ảnh hưởng đến việc bán lại, liên hệ chăm sóc khách hàng là có thể trả hàng rất tiện."
      },
      {
        "zh": "不过朋友提醒我，再便宜也要按需购买，不然买回来不用反而浪费。",
        "pinyin": "Búguò péngyou tíxǐng wǒ, zài piányi yě yào ànxū gòumǎi, bùrán mǎi huílái bú yòng fǎn'ér làngfèi.",
        "vi": "Tuy nhiên bạn bè nhắc tôi, có rẻ đến mấy cũng phải mua theo nhu cầu, nếu không mua về bỏ xó thì ngược lại còn lãng phí."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "网购",
        "pinyin": "wǎnggòu",
        "meaningVi": "mua sắm trực tuyến",
        "isDailyLife": true,
        "wordId": "life-025"
      },
      {
        "hanzi": "购物车",
        "pinyin": "gòuwùchē",
        "meaningVi": "giỏ hàng",
        "isDailyLife": true,
        "wordId": "life-026"
      },
      {
        "hanzi": "优惠券",
        "pinyin": "yōuhuìquàn",
        "meaningVi": "mã giảm giá, phiếu ưu đãi",
        "isDailyLife": true,
        "wordId": "life-023"
      },
      {
        "hanzi": "包邮",
        "pinyin": "bāoyóu",
        "meaningVi": "miễn phí vận chuyển (freeship)",
        "isDailyLife": true,
        "wordId": "life-021"
      },
      {
        "hanzi": "划算",
        "pinyin": "huásuàn",
        "meaningVi": "hời, đáng tiền, có lợi",
        "isDailyLife": true
      },
      {
        "hanzi": "评价",
        "pinyin": "píngjià",
        "meaningVi": "đánh giá, nhận xét",
        "isDailyLife": false
      },
      {
        "hanzi": "快递",
        "pinyin": "kuàidì",
        "meaningVi": "chuyển phát nhanh, bưu kiện",
        "isDailyLife": true,
        "wordId": "life-020"
      },
      {
        "hanzi": "退货",
        "pinyin": "tuìhuò",
        "meaningVi": "trả hàng, hoàn hàng",
        "isDailyLife": true,
        "wordId": "life-022"
      }
    ],
    "questions": [
      {
        "questionVi": "Trước khi đặt đơn, nhân vật \"tôi\" có thói quen làm những việc gì?",
        "options": [
          "Gọi điện hỏi người thân xem có nên mua không",
          "Lấy mã giảm giá, kiểm tra xem có freeship không và đọc đánh giá người mua",
          "Chỉ chọn sản phẩm nào có giá rẻ nhất",
          "Ra siêu thị xem thử rồi mới lên mạng mua"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 3 và câu 5 nêu rõ: nhân vật lấy mã giảm giá (优惠券), xem có miễn ship (包邮) và đọc kỹ đánh giá thật cùng ảnh chụp (真实评价和晒图)."
      },
      {
        "questionVi": "Điều kiện để có thể trả lại quần áo không vừa là gì?",
        "options": [
          "Phải mua từ hai món trở lên",
          "Phải trả thêm phí phạt cao",
          "Không ảnh hưởng đến việc bán lại (不影响二次销售)",
          "Phải tự mang ra cửa hàng trả trực tiếp"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 7 cho biết chỉ cần không ảnh hưởng đến việc bán lại (不影响二次销售) thì liên hệ CSKH là có thể trả hàng (退货)."
      },
      {
        "questionVi": "Lời khuyên của người bạn ở cuối bài có ý nghĩa gì?",
        "options": [
          "Nên săn càng nhiều đồ giảm giá càng tốt",
          "Đừng bao giờ mua quần áo trên mạng",
          "Dù rẻ đến đâu cũng nên mua theo nhu cầu để tránh lãng phí",
          "Nên đợi giao hàng trong ngày mới đặt"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 8 nhấn mạnh dù rẻ đến mấy cũng phải mua theo nhu cầu (按需购买), kẻo mua về không dùng lại thành lãng phí."
      }
    ]
  },
  {
    "id": "read-hsk3-05",
    "level": 3,
    "category": "Du lịch",
    "titleZh": "坐高铁去杭州过周末",
    "titlePinyin": "Zuò gāotiě qù Hángzhōu guò zhōumò",
    "titleVi": "Đi tàu cao tốc tới Hàng Châu nghỉ cuối tuần",
    "summaryVi": "Nhờ tàu cao tốc đúng giờ và bản kế hoạch du lịch chuẩn bị sẵn, chuyến đi Hàng Châu cuối tuần trở nên nhẹ nhàng và đầy ắp trải nghiệm đẹp.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "这个周末我打算去杭州放松一下，提前一周就在网上做好了旅游攻略。",
        "pinyin": "Zhège zhōumò wǒ dǎsuàn qù Hángzhōu fàngsōng yíxià, tíqián yì zhōu jiù zài wǎngshàng zuòhǎo le lǚyóu gōnglüè.",
        "vi": "Cuối tuần này tôi dự định đi Hàng Châu thư giãn một chút, nên đã làm sẵn cẩm nang lịch trình du lịch trên mạng từ trước một tuần."
      },
      {
        "zh": "周六一早，我背着轻便的书包来到火车站，刷身份证就快速完成了检票。",
        "pinyin": "Zhōuliù yìzǎo, wǒ bēi zhe qīngbiàn de shūbāo láidào huǒchēzhàn, shuā shēnfènzhèng jiù kuàisù wánchéng le jiǎnpiào.",
        "vi": "Sáng sớm thứ Bảy, tôi đeo chiếc ba lô gọn nhẹ tới ga tàu, quẹt căn cước công dân là hoàn thành soát vé rất nhanh."
      },
      {
        "zh": "坐高铁真的又稳又准时，不到一个小时就从上海到了杭州东站。",
        "pinyin": "Zuò gāotiě zhēnde yòu wěn yòu zhǔnshí, búdào yí ge xiǎoshí jiù cóng Shànghǎi dào le Hángzhōu Dōngzhàn.",
        "vi": "Đi tàu cao tốc quả thực vừa êm vừa đúng giờ, chưa đầy một tiếng đã từ Thượng Hải tới ga Hàng Châu Đông."
      },
      {
        "zh": "车厢里很安静，座位旁边还能给手机充电，让我觉得旅途特别舒服。",
        "pinyin": "Chēxiāng lǐ hěn ānjìng, zuòwèi pángbiān hái néng gěi shǒujī chōngdiàn, ràng wǒ juéde lǚtú tèbié shūfu.",
        "vi": "Trong toa tàu rất yên tĩnh, bên cạnh chỗ ngồi còn có thể sạc điện thoại, khiến tôi thấy chuyến đi cực kỳ thoải mái."
      },
      {
        "zh": "下了车，我先去西湖附近的一家小民宿放好行李，房东还热情地泡了龙井茶。",
        "pinyin": "Xià le chē, wǒ xiān qù Xīhú fùjìn de yì jiā xiǎo mínsù fànghǎo xíngli, fángdōng hái rèqíng de pào le Lóngjǐngchá.",
        "vi": "Xuống tàu, tôi tới một homestay nhỏ gần Tây Hồ cất hành lý trước, chủ nhà còn nhiệt tình pha trà Long Tỉnh mời uống."
      },
      {
        "zh": "下午我沿着湖边散步拍照，秋天的风景美得像一幅水墨画。",
        "pinyin": "Xiàwǔ wǒ yánzhe húbiān sànbù pāizhào, qiūtiān de fēngjǐng měi de xiàng yì fú shuǐmòhuà.",
        "vi": "Buổi chiều tôi dạo bộ chụp ảnh ven hồ, phong cảnh mùa thu đẹp như một bức tranh thủy mặc."
      },
      {
        "zh": "因为一路上拍了太多照片，手机很快没电了，幸好我随身带了充电宝。",
        "pinyin": "Yīnwèi yílù shàng pāi le tài duō zhàopiàn, shǒujī hěn kuài méidiàn le, xìnghǎo wǒ suíshēn dài le chōngdiànbǎo.",
        "vi": "Vì dọc đường chụp nhiều ảnh quá nên điện thoại nhanh chóng hết pin, may mà tôi có mang theo sạc dự phòng bên người."
      },
      {
        "zh": "这次短途旅行花钱不多，却让我彻底忘记了工作中的疲惫。",
        "pinyin": "Zhè cì duǎntú lǚxíng huāqián bù duō, què ràng wǒ chèdǐ wàngjì le gōngzuò zhōng de píbèi.",
        "vi": "Chuyến du lịch ngắn ngày lần này tốn không nhiều tiền, nhưng lại giúp tôi quên sạch mọi mệt mỏi trong công việc."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "攻略",
        "pinyin": "gōnglüè",
        "meaningVi": "cẩm nang, kế hoạch du lịch chi tiết",
        "isDailyLife": true,
        "wordId": "life-071"
      },
      {
        "hanzi": "检票",
        "pinyin": "jiǎnpiào",
        "meaningVi": "soát vé, kiểm vé",
        "isDailyLife": true,
        "wordId": "life-075"
      },
      {
        "hanzi": "高铁",
        "pinyin": "gāotiě",
        "meaningVi": "tàu cao tốc",
        "isDailyLife": true,
        "wordId": "life-067"
      },
      {
        "hanzi": "准时",
        "pinyin": "zhǔnshí",
        "meaningVi": "đúng giờ",
        "isDailyLife": false,
        "wordId": "hsk4-088"
      },
      {
        "hanzi": "舒服",
        "pinyin": "shūfu",
        "meaningVi": "thoải mái, dễ chịu",
        "isDailyLife": false,
        "wordId": "hsk3-045"
      },
      {
        "hanzi": "民宿",
        "pinyin": "mínsù",
        "meaningVi": "homestay, nhà nghỉ kiểu dân dã",
        "isDailyLife": true,
        "wordId": "life-070"
      },
      {
        "hanzi": "风景",
        "pinyin": "fēngjǐng",
        "meaningVi": "phong cảnh",
        "isDailyLife": false,
        "wordId": "hsk4-593"
      },
      {
        "hanzi": "充电宝",
        "pinyin": "chōngdiànbǎo",
        "meaningVi": "sạc dự phòng",
        "isDailyLife": true,
        "wordId": "life-069"
      }
    ],
    "questions": [
      {
        "questionVi": "Nhân vật \"tôi\" đã soát vé lên tàu bằng cách nào?",
        "options": [
          "Đưa vé giấy cho nhân viên bấm lỗ",
          "Quẹt căn cước công dân (刷身份证)",
          "Đọc mã đặt chỗ cho nhân viên",
          "Nhận diện vân tay tại cửa soát vé"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 2 viết: quẹt căn cước công dân là nhanh chóng hoàn tất việc soát vé (刷身份证就快速完成了检票)."
      },
      {
        "questionVi": "Tại sao điện thoại của nhân vật lại nhanh hết pin vào buổi chiều?",
        "options": [
          "Vì quên sạc pin từ tối hôm trước",
          "Vì xem phim trên tàu cao tốc suốt chuyến đi",
          "Vì chụp quá nhiều ảnh dọc đường ven Tây Hồ",
          "Vì bật định vị tìm đường suốt cả ngày"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 7 nêu rõ: vì dọc đường chụp quá nhiều ảnh (一路上拍了太多照片) nên điện thoại nhanh hết pin, may có mang sạc dự phòng (充电宝)."
      },
      {
        "questionVi": "Chủ homestay gần Tây Hồ đã tiếp đón nhân vật như thế nào?",
        "options": [
          "Đưa đi tham quan quanh hồ miễn phí",
          "Nấu một bữa cơm trưa đặc sản",
          "Nhiệt tình pha trà Long Tỉnh mời uống",
          "Cho mượn xe đạp đi dạo"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 5 cho biết chủ nhà đã nhiệt tình pha trà Long Tỉnh (房东还热情地泡了龙井茶)."
      }
    ]
  },
  {
    "id": "read-hsk3-06",
    "level": 3,
    "category": "Hội thoại",
    "titleZh": "地铁站旁边的租房故事",
    "titlePinyin": "Dìtiězhàn pángbiān de zūfáng gùshi",
    "titleVi": "Chuyện thuê phòng gần ga tàu điện ngầm",
    "summaryVi": "Tiểu Lâm đi xem một căn phòng trọ gần ga tàu điện ngầm và trao đổi kỹ với chủ nhà về tiền thuê, điện nước cũng như môi trường xung quanh.",
    "estimatedMin": 3,
    "sentences": [
      {
        "zh": "为了上班更方便，小林这周一直忙着在地铁站附近租房。",
        "pinyin": "Wèile shàngbān gèng fāngbiàn, Xiǎo Lín zhè zhōu yìzhí mángzhe zài dìtiězhàn fùjìn zūfáng.",
        "vi": "Để đi làm thuận tiện hơn, tuần này Tiểu Lâm cứ bận rộn tìm thuê nhà gần ga tàu điện ngầm."
      },
      {
        "zh": "周日早上，他约了房东张阿姨去看一间朝南的一居室。",
        "pinyin": "Zhōurì zǎoshang, tā yuē le fángdōng Zhāng āyí qù kàn yì jiān cháonán de yìjūshì.",
        "vi": "Sáng Chủ nhật, cậu hẹn chủ nhà là cô Trương đi xem một căn phòng một ngủ hướng nam."
      },
      {
        "zh": "一进门，张阿姨就介绍说：“这里离地铁只有五分钟，交通特别方便。”",
        "pinyin": "Yí jìnmén, Zhāng āyí jiù jièshào shuō: \"Zhèlǐ lí dìtiě zhǐyǒu wǔ fēnzhōng, jiāotōng tèbié fāngbiàn.\"",
        "vi": "Vừa bước vào cửa, cô Trương đã giới thiệu: \"Chỗ này cách ga tàu điện ngầm chỉ năm phút thôi, giao thông cực kỳ thuận tiện.\""
      },
      {
        "zh": "小林仔细看了看房间，问道：“阿姨，这套房子每月房租多少钱？水电费怎么算？”",
        "pinyin": "Xiǎo Lín zǐxì kàn le kàn fángjiān, wèn dào: \"Āyí, zhè tào fángzi měi yuè fángzū duōshao qián? Shuǐdiànfèi zěnme suàn?\"",
        "vi": "Tiểu Lâm quan sát căn phòng một lượt rồi hỏi: \"Cô ơi, căn này tiền thuê mỗi tháng bao nhiêu ạ? Tiền điện nước tính thế nào ạ?\""
      },
      {
        "zh": "张阿姨笑着回答：“房租一个月两千八，押一付三，水电费按民用标准自己交。”",
        "pinyin": "Zhāng āyí xiào zhe huídá: \"Fángzū yí ge yuè liǎngqiān bā, yā yī fù sān, shuǐdiànfèi àn mínyòng biāozhǔn zìjǐ jiāo.\"",
        "vi": "Cô Trương cười đáp: \"Tiền thuê một tháng hai nghìn tám, cọc một đóng ba, điện nước tự đóng theo giá dân sinh.\""
      },
      {
        "zh": "小林又走到阳台往下看，发现小区环境很安静，周围还有超市、菜市场和公园。",
        "pinyin": "Xiǎo Lín yòu zǒudào yángtái wǎng xià kàn, fāxiàn xiǎoqū huánjìng hěn ānjìng, zhōuwéi hái yǒu chāoshì, càishìchǎng hé gōngyuán.",
        "vi": "Tiểu Lâm lại ra ban công nhìn xuống, thấy môi trường khu chung cư rất yên tĩnh, xung quanh còn có siêu thị, chợ thực phẩm và công viên."
      },
      {
        "zh": "“房间采光这么好，家具也很新，我非常满意，今天就决定签合同吧！”小林高兴地说。",
        "pinyin": "\"Fángjiān cǎiguāng zhème hǎo, jiājù yě hěn xīn, wǒ fēicháng mǎnyì, jīntiān jiù juédìng qiān hétong ba!\" Xiǎo Lín gāoxìng de shuō.",
        "vi": "\"Phòng đón sáng tốt thế này, nội thất cũng còn mới tinh, cháu rất hài lòng, hôm nay cháu quyết định ký hợp đồng luôn ạ!\" Tiểu Lâm vui vẻ nói."
      },
      {
        "zh": "签完合同后，张阿姨还贴心地提醒他，搬家那天有需要随时打电话。",
        "pinyin": "Qiānwán hétong hòu, Zhāng āyí hái tiēxīn de tíxǐng tā, bānjiā nà tiān yǒu xūyào suíshí dǎ diànhuà.",
        "vi": "Sau khi ký hợp đồng xong, cô Trương còn chu đáo dặn dò cậu hôm chuyển nhà nếu cần gì cứ gọi điện bất cứ lúc nào."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "租房",
        "pinyin": "zūfáng",
        "meaningVi": "thuê nhà, thuê phòng",
        "isDailyLife": true,
        "wordId": "life-106"
      },
      {
        "hanzi": "交通",
        "pinyin": "jiāotōng",
        "meaningVi": "giao thông",
        "isDailyLife": false,
        "wordId": "hsk4-595"
      },
      {
        "hanzi": "房租",
        "pinyin": "fángzū",
        "meaningVi": "tiền thuê nhà",
        "isDailyLife": true,
        "wordId": "life-107"
      },
      {
        "hanzi": "水电费",
        "pinyin": "shuǐdiànfèi",
        "meaningVi": "tiền điện nước",
        "isDailyLife": true,
        "wordId": "life-108"
      },
      {
        "hanzi": "环境",
        "pinyin": "huánjìng",
        "meaningVi": "môi trường, không gian xung quanh",
        "isDailyLife": false,
        "wordId": "hsk3-244"
      },
      {
        "hanzi": "周围",
        "pinyin": "zhōuwéi",
        "meaningVi": "xung quanh",
        "isDailyLife": false,
        "wordId": "hsk4-052"
      },
      {
        "hanzi": "满意",
        "pinyin": "mǎnyì",
        "meaningVi": "hài lòng",
        "isDailyLife": false,
        "wordId": "hsk3-106"
      },
      {
        "hanzi": "决定",
        "pinyin": "juédìng",
        "meaningVi": "quyết định",
        "isDailyLife": false,
        "wordId": "hsk3-226"
      }
    ],
    "questions": [
      {
        "questionVi": "Tiền thuê và điều kiện thanh toán của căn phòng cô Trương là gì?",
        "options": [
          "2.500 tệ/tháng, đóng từng tháng một",
          "2.800 tệ/tháng, đặt cọc một tháng và đóng ba tháng, điện nước tính giá dân sinh",
          "2.800 tệ/tháng đã bao gồm toàn bộ tiền điện nước",
          "3.000 tệ/tháng, không cần đặt cọc"
        ],
        "correctIndex": 1,
        "explanationVi": "Cô Trương nói rõ: tiền thuê 2.800 tệ/tháng (两千八), cọc 1 đóng 3 (押一付三), điện nước tự đóng theo chuẩn dân sinh (按民用标准自己交)."
      },
      {
        "questionVi": "Xung quanh khu chung cư có những tiện ích nào?",
        "options": [
          "Siêu thị, chợ thực phẩm và công viên",
          "Bệnh viện, trường đại học và rạp chiếu phim",
          "Trung tâm thương mại và sân bay",
          "Phòng tập gym và thư viện thành phố"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu 6 cho biết khu chung cư yên tĩnh, xung quanh có siêu thị (超市), chợ thực phẩm (菜市场) và công viên (公园)."
      },
      {
        "questionVi": "Vì sao Tiểu Lâm quyết định ký hợp đồng ngay trong ngày?",
        "options": [
          "Vì có rất nhiều người khác đang chờ đặt cọc",
          "Vì cô Trương giảm giá mạnh nếu ký ngay",
          "Vì giao thông tiện lợi, môi trường yên tĩnh, phòng sáng sủa và nội thất mới",
          "Vì ngày mai cậu phải chuyển khỏi phòng cũ ngay lập tức"
        ],
        "correctIndex": 2,
        "explanationVi": "Tiểu Lâm thấy phòng gần tàu điện, môi trường yên tĩnh, ánh sáng tốt (采光这么好) và nội thất mới (家具也很新) nên rất hài lòng và quyết định ký hợp đồng luôn."
      }
    ]
  },
  {
    "id": "read-hsk4-01",
    "level": 4,
    "category": "Công sở",
    "titleZh": "告别盲目加班，找回生活节奏",
    "titlePinyin": "Gàobié mángmù jiābān, zhǎohuí shēnghuó jiézòu",
    "titleVi": "Tạm biệt tăng ca mù quáng, tìm lại nhịp sống cân bằng",
    "summaryVi": "Giữa vòng xoáy \"nội quyển\" chốn công sở, Tiểu Chu nhận ra thức khuya tăng ca không đồng nghĩa với hiệu quả và học cách cân bằng lại công việc lẫn sức khỏe.",
    "estimatedMin": 4,
    "sentences": [
      {
        "zh": "前两年刚进入大城市工作时，小周总觉得只有不停加班才能证明自己的价值。",
        "pinyin": "Qián liǎng nián gāng jìnrù dà chéngshì gōngzuò shí, Xiǎo Zhōu zǒng juéde zhǐyǒu bùtíng jiābān cái néng zhèngmíng zìjǐ de jiàzhí.",
        "vi": "Hai năm trước mới vào thành phố lớn làm việc, Tiểu Chu luôn nghĩ rằng chỉ có tăng ca không ngừng mới chứng minh được giá trị của bản thân."
      },
      {
        "zh": "部门里的竞争十分激烈，同事们为了表现积极，常常把本来可以按时完成的事拖到晚上，陷入了严重的内卷。",
        "pinyin": "Bùmén lǐ de jìngzhēng shífēn jīliè, tóngshìmen wèile biǎoxiàn jījí, chángcháng bǎ běnlái kěyǐ ànshí wánchéng de shì tuō dào wǎnshang, xiànrù le yánzhòng de nèijuǎn.",
        "vi": "Sự cạnh tranh trong phòng ban vô cùng gay gắt, các đồng nghiệp vì muốn tỏ ra tích cực thường kéo dài những việc vốn có thể làm xong đúng giờ sang tận buổi tối, rơi vào tình trạng \"nội quyển\" nghiêm trọng."
      },
      {
        "zh": "连续几个月熬夜改方案后，小周不仅白天精神恍惚，工作效率也越来越低。",
        "pinyin": "Liánxù jǐ ge yuè áoyè gǎi fāng'àn hòu, Xiǎo Zhōu bùjǐn báitiān jīngshén huǎnghū, gōngzuò xiàolǜ yě yuèláiyuè dī.",
        "vi": "Sau mấy tháng liền thức khuya sửa phương án, Tiểu Chu không chỉ ban ngày tinh thần lờ đờ mà hiệu suất công việc cũng ngày càng giảm sút."
      },
      {
        "zh": "有时候他盯着电脑屏幕发呆，甚至忍不住刷手机摸鱼，可心里却背负着巨大的压力。",
        "pinyin": "Yǒushíhou tā dīng zhe diànnǎo píngmù fādāi, shènzhì rěnbuzhù shuā shǒujī mōyú, kě xīnlǐ què bēifù zhe jùdà de yālì.",
        "vi": "Có lúc cậu nhìn chằm chằm màn hình máy tính ngẩn người, thậm chí không kìm được lướt điện thoại \"lười biếng trốn việc\", nhưng trong lòng lại mang áp lực nặng nề."
      },
      {
        "zh": "一段时间里，他累得只想彻底躺平，辞职回老家过轻松的日子。",
        "pinyin": "Yí duàn shíjiān lǐ, tā lèi de zhǐ xiǎng chèdǐ tǎngpíng, cízhí huí lǎojiā guò qīngsōng de rìzi.",
        "vi": "Trong một khoảng thời gian, cậu mệt đến mức chỉ muốn \"nằm phẳng\" buông xuôi hoàn toàn, nghỉ việc về quê sống những ngày nhàn nhã."
      },
      {
        "zh": "后来一位前辈提醒他：“真正的成长不是拼谁下班更晚，而是学会把时间花在核心任务上。”",
        "pinyin": "Hòulái yí wèi qiánbèi tíxǐng tā: \"Zhēnzhèng de chéngzhǎng bú shì pīn shéi xiàbān gèng wǎn, ér shì xuéhuì bǎ shíjiān huā zài héxīn rènwu shàng.\"",
        "vi": "Sau đó một tiền bối nhắc nhở cậu: \"Sự trưởng thành thật sự không phải là thi xem ai tan làm muộn hơn, mà là học cách dành thời gian cho nhiệm vụ cốt lõi.\""
      },
      {
        "zh": "这句话点醒了小周，他开始每天早上列出清晰的工作清单，专注处理最重要的项目。",
        "pinyin": "Zhè jù huà diǎnxǐng le Xiǎo Zhōu, tā kāishǐ měitiān zǎoshang lièchū qīngxī de gōngzuò qīngdān, zhuānzhù chǔlǐ zuì zhòngyào de xiàngmù.",
        "vi": "Câu nói ấy đã thức tỉnh Tiểu Chu, cậu bắt đầu lập danh sách công việc rõ ràng mỗi sáng và tập trung xử lý những hạng mục quan trọng nhất."
      },
      {
        "zh": "下班后，他不再无意义地留在工位上，而是去公园慢跑或者做饭来缓解一天的疲劳。",
        "pinyin": "Xiàbān hòu, tā bú zài wú yìyì de liú zài gōngwèi shàng, ér shì qù gōngyuán mànpǎo huòzhě zuòfàn lái huǎnjiě yì tiān de píláo.",
        "vi": "Sau giờ làm, cậu không còn ngồi lì vô nghĩa ở bàn làm việc nữa, mà ra công viên chạy bộ hoặc nấu ăn để giải tỏa mệt mỏi cả ngày."
      },
      {
        "zh": "三个月过去，他不仅很少再加班，业绩反而因为状态变好而提升了一大截。",
        "pinyin": "Sān ge yuè guòqù, tā bùjǐn hěn shǎo zài jiābān, yèjì fǎn'ér yīnwèi zhuàngtài biànhǎo ér tíshēng le yí dà jié.",
        "vi": "Ba tháng trôi qua, cậu không những rất ít khi phải tăng ca nữa mà thành tích công việc ngược lại còn tăng vọt nhờ tinh thần và sức khỏe tốt hơn."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "加班",
        "pinyin": "jiābān",
        "meaningVi": "tăng ca, làm thêm giờ",
        "isDailyLife": true,
        "wordId": "hsk4-024"
      },
      {
        "hanzi": "内卷",
        "pinyin": "nèijuǎn",
        "meaningVi": "nội quyển (cạnh tranh khốc liệt, tiêu hao lẫn nhau)",
        "isDailyLife": true,
        "wordId": "life-100"
      },
      {
        "hanzi": "熬夜",
        "pinyin": "áoyè",
        "meaningVi": "thức khuya",
        "isDailyLife": true,
        "wordId": "life-052"
      },
      {
        "hanzi": "效率",
        "pinyin": "xiàolǜ",
        "meaningVi": "hiệu suất, hiệu quả",
        "isDailyLife": true,
        "wordId": "life-051"
      },
      {
        "hanzi": "摸鱼",
        "pinyin": "mōyú",
        "meaningVi": "lười biếng, làm việc riêng trong giờ làm",
        "isDailyLife": true,
        "wordId": "life-055"
      },
      {
        "hanzi": "压力",
        "pinyin": "yālì",
        "meaningVi": "áp lực",
        "isDailyLife": false,
        "wordId": "hsk4-204"
      },
      {
        "hanzi": "躺平",
        "pinyin": "tǎngpíng",
        "meaningVi": "nằm phẳng (buông xuôi, không bon chen)",
        "isDailyLife": true,
        "wordId": "life-099"
      },
      {
        "hanzi": "缓解",
        "pinyin": "huǎnjiě",
        "meaningVi": "giảm bớt, giải tỏa",
        "isDailyLife": false
      }
    ],
    "questions": [
      {
        "questionVi": "Nguyên nhân nào khiến phòng ban của Tiểu Chu rơi vào tình trạng \"nội quyển\" (内卷)?",
        "options": [
          "Sếp bắt buộc mọi người phải ở lại công ty đến nửa đêm",
          "Cạnh tranh gay gắt nên đồng nghiệp cố kéo dài việc sang buổi tối để tỏ ra tích cực",
          "Công ty cắt giảm một nửa nhân sự nên việc quá tải",
          "Mạng công ty quá chậm vào ban ngày"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 2 nêu rõ: vì cạnh tranh gay gắt và muốn tỏ ra tích cực, đồng nghiệp thường kéo những việc vốn làm xong đúng giờ sang buổi tối, gây ra tình trạng nội quyển."
      },
      {
        "questionVi": "Tiền bối đã khuyên Tiểu Chu điều gì?",
        "options": [
          "Nên sớm nghỉ việc về quê để giữ sức khỏe",
          "Cứ tăng ca thêm vài năm rồi sẽ được thăng chức",
          "Trưởng thành thật sự là tập trung thời gian vào nhiệm vụ cốt lõi, không phải thi xem ai về muộn hơn",
          "Nên chuyển sang bộ phận ít việc hơn"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 6 trích lời tiền bối: trưởng thành không phải thi xem ai tan làm muộn hơn, mà là học cách dành thời gian cho nhiệm vụ cốt lõi (核心任务)."
      },
      {
        "questionVi": "Kết quả sau ba tháng Tiểu Chu thay đổi cách làm việc và sinh hoạt là gì?",
        "options": [
          "Cậu bị nhắc nhở vì về sớm quá nhiều",
          "Ít tăng ca hơn nhưng thành tích công việc lại tăng lên rõ rệt",
          "Thu nhập giảm đi một nửa nhưng tinh thần thoải mái hơn",
          "Cậu quyết định khởi nghiệp riêng"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 9 cho biết sau ba tháng, cậu ít phải tăng ca hơn mà thành tích (业绩) lại tăng lên một bậc nhờ trạng thái tốt hơn."
      }
    ]
  },
  {
    "id": "read-hsk4-02",
    "level": 4,
    "category": "Văn hóa",
    "titleZh": "老茶馆里的京剧之夜",
    "titlePinyin": "Lǎo cháguǎn lǐ de Jīngjù zhī yè",
    "titleVi": "Đêm Kinh kịch trong quán trà cổ Bắc Kinh",
    "summaryVi": "Một buổi tối ghé quán trà cổ ở Bắc Kinh thưởng trà và xem Kinh kịch đã thay đổi hoàn toàn suy nghĩ của tác giả về nghệ thuật truyền thống.",
    "estimatedMin": 4,
    "sentences": [
      {
        "zh": "来到北京旅游，除了长城和故宫，最令我难忘的经历是在一家老茶馆里看京剧。",
        "pinyin": "Láidào Běijīng lǚyóu, chúle Chángchéng hé Gùgōng, zuì lìng wǒ nánwàng de jīnglì shì zài yì jiā lǎo cháguǎn lǐ kàn Jīngjù.",
        "vi": "Đến Bắc Kinh du lịch, ngoài Trường Thành và Cố Cung, trải nghiệm khó quên nhất với tôi là xem Kinh kịch trong một quán trà cổ."
      },
      {
        "zh": "推开木门，大厅里摆放着整齐的八仙桌和红灯笼，空气中弥漫着淡淡的茉莉花茶香。",
        "pinyin": "Tuīkāi mùmén, dàtīng lǐ bǎifàng zhe zhěngqí de bāxiānzhuō hé hóng dēnglong, kōngqì zhōng mímàn zhe dàndàn de mòlìhuā cháxiāng.",
        "vi": "Đẩy cánh cửa gỗ ra, trong đại sảnh bày ngay ngắn những chiếc bàn bát tiên và đèn lồng đỏ, không khí phảng phất hương trà hoa nhài dịu nhẹ."
      },
      {
        "zh": "以前我总觉得京剧节奏太慢，只有老年人才喜欢，没想到现场观看竟然这么震撼。",
        "pinyin": "Yǐqián wǒ zǒng juéde Jīngjù jiézòu tài màn, zhǐyǒu lǎoniánrén cái xǐhuan, méi xiǎngdào xiànchǎng guānkàn jìngrán zhème zhènhàn.",
        "vi": "Trước đây tôi cứ nghĩ Kinh kịch tiết tấu chậm quá, chỉ người lớn tuổi mới thích, không ngờ xem trực tiếp lại gây ấn tượng mạnh đến vậy."
      },
      {
        "zh": "随着锣鼓声响起，身穿华丽戏服的演员走上舞台，他们精致的脸谱立刻吸引了所有人的目光。",
        "pinyin": "Suízhe luógǔshēng xiǎngqǐ, shēnchuān huálì xìfú de yǎnyuán zǒushàng wǔtái, tāmen jīngzhì de liǎnpǔ lìkè xīyǐn le suǒyǒurén de mùguāng.",
        "vi": "Khi tiếng thanh la trống phách vang lên, các diễn viên mặc phục trang lộng lẫy bước lên sân khấu, gương mặt hóa trang tinh xảo của họ lập tức thu hút ánh nhìn của tất cả mọi người."
      },
      {
        "zh": "虽然有些唱词听不太懂，但靠着舞台两侧的字幕和演员生动的表情，我完全看懂了剧情。",
        "pinyin": "Suīrán yǒuxiē chàngcí tīng bú tài dǒng, dàn kàozhe wǔtái liǎngcè de zìmù hé yǎnyuán shēngdòng de biǎoqíng, wǒ wánquán kàndǒng le jùqíng.",
        "vi": "Tuy có vài câu hát nghe chưa thật rõ, nhưng nhờ phụ đề hai bên sân khấu cùng biểu cảm sinh động của diễn viên, tôi đã hiểu trọn vẹn nội dung vở diễn."
      },
      {
        "zh": "当武生在台上连续翻了好几个漂亮的跟头时，台下的观众齐声叫好，热烈地鼓掌。",
        "pinyin": "Dāng wǔshēng zài táishàng liánxù fān le hǎo jǐ ge piàoliang de gēntou shí, táixià de guānzhòng qíshēng jiàohǎo, rèliè de gǔzhǎng.",
        "vi": "Khi vai võ sinh trên sân khấu liên tiếp nhào lộn mấy vòng đẹp mắt, khán giả bên dưới đồng thanh hô \"hay quá\" và vỗ tay nhiệt liệt."
      },
      {
        "zh": "一边品尝清香的热茶和传统点心，一边欣赏国粹艺术，这种氛围显得格外独特。",
        "pinyin": "Yìbiān pǐncháng qīngxiāng de rèchá hé chuántǒng diǎnxin, yìbiān xīnshǎng guócuì yìshù, zhè zhǒng fēnwéi xiǎnde géwài dútè.",
        "vi": "Vừa nhâm nhi tách trà nóng thơm dịu cùng bánh ngọt truyền thống, vừa thưởng thức nghệ thuật quốc túy, bầu không khí ấy trở nên đặc biệt độc đáo."
      },
      {
        "zh": "令我惊喜的是，身边坐着不少年轻游客，甚至还有几个专程来体验中国文化的外国朋友。",
        "pinyin": "Lìng wǒ jīngxǐ de shì, shēnbiān zuò zhe bùshǎo niánqīng yóukè, shènzhì hái yǒu jǐ ge zhuānchéng lái tǐyàn Zhōngguó wénhuà de wàiguó péngyou.",
        "vi": "Điều khiến tôi bất ngờ thú vị là bên cạnh ngồi rất nhiều du khách trẻ, thậm chí còn có mấy người bạn nước ngoài cất công đến trải nghiệm văn hóa Trung Hoa."
      },
      {
        "zh": "走出茶馆时夜色已深，可那晚的唱腔与茶香却给我留下了极其深刻的印象。",
        "pinyin": "Zǒuchū cháguǎn shí yèsè yǐ shēn, kě nà wǎn de chàngqiāng yǔ cháxiāng què gěi wǒ liúxià le jíqí shēnkè de yìnxiàng.",
        "vi": "Bước ra khỏi quán trà khi màn đêm đã buông sâu, nhưng làn điệu hát và hương trà đêm hôm ấy đã để lại trong tôi ấn tượng vô cùng sâu sắc."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "茶馆",
        "pinyin": "cháguǎn",
        "meaningVi": "quán trà, trà quán",
        "isDailyLife": true
      },
      {
        "hanzi": "京剧",
        "pinyin": "Jīngjù",
        "meaningVi": "Kinh kịch",
        "isDailyLife": false,
        "wordId": "hsk4-361"
      },
      {
        "hanzi": "观众",
        "pinyin": "guānzhòng",
        "meaningVi": "khán giả",
        "isDailyLife": false,
        "wordId": "hsk4-365"
      },
      {
        "hanzi": "鼓掌",
        "pinyin": "gǔzhǎng",
        "meaningVi": "vỗ tay",
        "isDailyLife": false,
        "wordId": "hsk4-366"
      },
      {
        "hanzi": "传统",
        "pinyin": "chuántǒng",
        "meaningVi": "truyền thống",
        "isDailyLife": false,
        "wordId": "hsk4-369"
      },
      {
        "hanzi": "欣赏",
        "pinyin": "xīnshǎng",
        "meaningVi": "thưởng thức, chiêm ngưỡng",
        "isDailyLife": false,
        "wordId": "hsk4-367"
      },
      {
        "hanzi": "独特",
        "pinyin": "dútè",
        "meaningVi": "độc đáo",
        "isDailyLife": false,
        "wordId": "hsk4-357"
      },
      {
        "hanzi": "文化",
        "pinyin": "wénhuà",
        "meaningVi": "văn hóa",
        "isDailyLife": false,
        "wordId": "hsk3-213"
      },
      {
        "hanzi": "印象",
        "pinyin": "yìnxiàng",
        "meaningVi": "ấn tượng",
        "isDailyLife": false,
        "wordId": "hsk4-003"
      }
    ],
    "questions": [
      {
        "questionVi": "Trước chuyến đi này, tác giả từng có suy nghĩ như thế nào về Kinh kịch?",
        "options": [
          "Cho rằng Kinh kịch tiết tấu chậm và chỉ người lớn tuổi mới thích",
          "Đã mê Kinh kịch từ nhỏ và từng học hát",
          "Nghĩ rằng vé xem Kinh kịch quá đắt đỏ",
          "Cho rằng chỉ có thể xem Kinh kịch trên truyền hình"
        ],
        "correctIndex": 0,
        "explanationVi": "Câu 3 viết: trước đây tác giả luôn thấy Kinh kịch tiết tấu quá chậm, chỉ người già mới thích (只有老年人才喜欢)."
      },
      {
        "questionVi": "Tác giả đã hiểu được nội dung vở diễn bằng cách nào dù không nghe rõ hết lời hát?",
        "options": [
          "Nhờ nhân viên quán trà ngồi bên cạnh giải thích",
          "Đọc sách giới thiệu trước khi vào quán",
          "Nhờ phụ đề hai bên sân khấu và biểu cảm sinh động của diễn viên",
          "Dùng ứng dụng dịch tự động trên điện thoại"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 5 nêu rõ: dựa vào phụ đề hai bên sân khấu (舞台两侧的字幕) và biểu cảm sinh động của diễn viên (生动的表情), tác giả đã hiểu trọn cốt truyện."
      },
      {
        "questionVi": "Điều gì khiến tác giả cảm thấy bất ngờ thú vị về khán giả trong quán trà?",
        "options": [
          "Tất cả khán giả đều mặc trang phục cổ trang",
          "Có khá nhiều du khách trẻ và cả bạn bè nước ngoài đến trải nghiệm văn hóa Trung Quốc",
          "Khán giả được lên sân khấu hát cùng diễn viên",
          "Không một ai uống trà mà chỉ tập trung xem kịch"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 8 kể rằng bên cạnh tác giả ngồi nhiều du khách trẻ (年轻游客) và cả mấy người bạn nước ngoài (外国朋友) đến trải nghiệm văn hóa Trung Quốc."
      }
    ]
  },
  {
    "id": "read-hsk4-03",
    "level": 4,
    "category": "Đời sống",
    "titleZh": "从垃圾分类开始的绿色生活",
    "titlePinyin": "Cóng lājī fēnlèi kāishǐ de lǜsè shēnghuó",
    "titleVi": "Lối sống xanh bắt đầu từ việc phân loại rác",
    "summaryVi": "Từ những bỡ ngỡ ban đầu khi khu dân cư áp dụng quy định phân loại rác, cả gia đình tác giả dần hình thành thói quen sống xanh và tiết kiệm tài nguyên.",
    "estimatedMin": 4,
    "sentences": [
      {
        "zh": "刚开始在小区推行垃圾分类时，不少邻居都抱怨太麻烦，经常分不清干垃圾和湿垃圾。",
        "pinyin": "Gāng kāishǐ zài xiǎoqū tuīxíng lājī fēnlèi shí, bùshǎo línjū dōu bàoyuàn tài máfan, jīngcháng fēnbùqīng gān lājī hé shī lājī.",
        "vi": "Lúc khu dân cư mới bắt đầu triển khai phân loại rác, không ít hàng xóm than phiền quá phiền phức, thường xuyên không phân biệt nổi rác khô với rác ướt."
      },
      {
        "zh": "我家厨房里一开始只放一个垃圾桶，后来为了按规定投放，特地换成了带标签的分类桶。",
        "pinyin": "Wǒ jiā chúfáng lǐ yì kāishǐ zhǐ fàng yí ge lājītǒng, hòulái wèile àn guīdìng tóufàng, tèdì huànchéng le dài biāoqiān de fēnlèitǒng.",
        "vi": "Ban đầu bếp nhà tôi chỉ đặt một thùng rác, sau đó để bỏ rác đúng quy định nên đã đặc biệt đổi sang loại thùng phân loại có dán nhãn."
      },
      {
        "zh": "每天下楼倒垃圾，热心的社区志愿者都会耐心指导大家把纸箱、塑料瓶放进可回收箱。",
        "pinyin": "Měitiān xiàlóu dào lājī, rèxīn de shèqū zhìyuànzhě dōu huì nàixīn zhǐdǎo dàjiā bǎ zhǐxiāng, sùliàopíng fàngjìn kěhuíshōuxiāng.",
        "vi": "Mỗi ngày xuống nhà đổ rác, các tình nguyện viên nhiệt tình của khu phố đều kiên nhẫn hướng dẫn mọi người bỏ thùng giấy, chai nhựa vào thùng tái chế."
      },
      {
        "zh": "坚持几个月以后，原本觉得繁琐的事情居然变成了一种自然而然的习惯。",
        "pinyin": "Jiānchí jǐ ge yuè yǐhòu, yuánběn juéde fánsuǒ de shìqing jūrán biànchéng le yì zhǒng zìrán'érrán de xíguàn.",
        "vi": "Kiên trì vài tháng sau, việc vốn tưởng rườm rà ấy không ngờ lại trở thành một thói quen hết sức tự nhiên."
      },
      {
        "zh": "更明显的变化是，大家在日常生活中也越来越重视环保和节约。",
        "pinyin": "Gèng míngxiǎn de biànhuà shì, dàjiā zài rìcháng shēnghuó zhōng yě yuèláiyuè zhòngshì huánbǎo hé jiéyuē.",
        "vi": "Thay đổi rõ rệt hơn nữa là mọi người trong đời sống hằng ngày cũng ngày càng coi trọng việc bảo vệ môi trường và tiết kiệm."
      },
      {
        "zh": "现在妈妈去超市买菜时总会自带布袋，尽量减少使用一次性塑料袋。",
        "pinyin": "Xiànzài māma qù chāoshì mǎicài shí zǒng huì zìdài bùdài, jǐnliàng jiǎnshǎo shǐyòng yícìxìng sùliàodài.",
        "vi": "Bây giờ mẹ tôi mỗi lần đi siêu thị mua rau đều mang theo túi vải, cố gắng hạn chế tối đa việc dùng túi ni-lông dùng một lần."
      },
      {
        "zh": "我也改掉了点外卖总要一次性餐具的毛病，并养成了出门随手关灯的好习惯。",
        "pinyin": "Wǒ yě gǎidiào le diǎn wàimài zǒng yào yícìxìng cānjù de máobìng, bìng yǎngchéng le chūmén suíshǒu guāndēng de hǎo xíguàn.",
        "vi": "Tôi cũng bỏ được tật gọi đồ ăn ngoài luôn lấy bộ đũa muỗng dùng một lần, đồng thời rèn được thói quen tốt là tiện tay tắt đèn khi ra khỏi nhà."
      },
      {
        "zh": "仔细想想，减少资源浪费和环境污染，其实离不开每一个普通人的微小行动。",
        "pinyin": "Zǐxì xiǎngxiang, jiǎnshǎo zīyuán làngfèi hé huánjìng wūrǎn, qíshí líbùkāi měi yí ge pǔtōngrén de wēixiǎo xíngdòng.",
        "vi": "Ngẫm kỹ lại thì việc giảm lãng phí tài nguyên và ô nhiễm môi trường thực chất không thể tách rời khỏi những hành động nhỏ bé của mỗi người bình thường."
      },
      {
        "zh": "保护地球从来不是一句空洞的口号，而是我们每个公民应当承担的共同责任。",
        "pinyin": "Bǎohù dìqiú cónglái bú shì yí jù kōngdòng de kǒuhào, ér shì wǒmen měi ge gōngmín yīngdāng chéngdān de gòngtóng zérèn.",
        "vi": "Bảo vệ Trái Đất chưa bao giờ là một khẩu hiệu sáo rỗng, mà là trách nhiệm chung mà mỗi công dân chúng ta cần gánh vác."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "垃圾分类",
        "pinyin": "lājī fēnlèi",
        "meaningVi": "phân loại rác",
        "isDailyLife": true,
        "wordId": "life-110"
      },
      {
        "hanzi": "习惯",
        "pinyin": "xíguàn",
        "meaningVi": "thói quen",
        "isDailyLife": false,
        "wordId": "hsk3-194"
      },
      {
        "hanzi": "环保",
        "pinyin": "huánbǎo",
        "meaningVi": "bảo vệ môi trường",
        "isDailyLife": true,
        "wordId": "hsk4-420"
      },
      {
        "hanzi": "节约",
        "pinyin": "jiéyuē",
        "meaningVi": "tiết kiệm",
        "isDailyLife": false,
        "wordId": "hsk4-396"
      },
      {
        "hanzi": "塑料袋",
        "pinyin": "sùliàodài",
        "meaningVi": "túi ni-lông, túi nhựa",
        "isDailyLife": true,
        "wordId": "hsk4-395"
      },
      {
        "hanzi": "污染",
        "pinyin": "wūrǎn",
        "meaningVi": "ô nhiễm",
        "isDailyLife": false,
        "wordId": "hsk4-393"
      },
      {
        "hanzi": "保护",
        "pinyin": "bǎohù",
        "meaningVi": "bảo vệ",
        "isDailyLife": false,
        "wordId": "hsk4-392"
      },
      {
        "hanzi": "地球",
        "pinyin": "dìqiú",
        "meaningVi": "Trái Đất",
        "isDailyLife": false,
        "wordId": "hsk4-391"
      },
      {
        "hanzi": "责任",
        "pinyin": "zérèn",
        "meaningVi": "trách nhiệm",
        "isDailyLife": false,
        "wordId": "hsk4-116"
      }
    ],
    "questions": [
      {
        "questionVi": "Lúc khu dân cư mới triển khai phân loại rác, thái độ của nhiều hàng xóm ra sao?",
        "options": [
          "Rất hào hứng và làm đúng ngay từ ngày đầu",
          "Than phiền phiền phức và hay nhầm giữa rác khô với rác ướt",
          "Từ chối bỏ rác tại khu dân cư",
          "Đề nghị tăng thêm số lượng tình nguyện viên"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 1 viết: nhiều hàng xóm than phiền quá phiền (抱怨太麻烦) và thường không phân biệt được rác khô và rác ướt (分不清干垃圾和湿垃圾)."
      },
      {
        "questionVi": "Mẹ của tác giả đã thay đổi thói quen gì khi đi siêu thị?",
        "options": [
          "Chỉ mua thực phẩm hữu cơ đóng hộp",
          "Tự mang túi vải để giảm dùng túi ni-lông một lần",
          "Đi siêu thị bằng xe đạp thay vì xe buýt",
          "Không mua đồ uống đóng chai nhựa nữa"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 6 cho biết mẹ tác giả luôn tự mang túi vải (自带布袋) để hạn chế tối đa túi ni-lông dùng một lần (一次性塑料袋)."
      },
      {
        "questionVi": "Thông điệp chính ở cuối bài đọc là gì?",
        "options": [
          "Bảo vệ môi trường chỉ là việc của chính phủ và tình nguyện viên",
          "Phân loại rác giúp khu phố trông sạch đẹp hơn rất nhiều",
          "Bảo vệ Trái Đất là trách nhiệm chung của mỗi công dân thông qua những hành động nhỏ mỗi ngày",
          "Nên cấm hoàn toàn việc đặt đồ ăn ngoài để tránh lãng phí"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 8 và câu 9 nhấn mạnh giảm ô nhiễm cần hành động nhỏ của từng người, và bảo vệ Trái Đất là trách nhiệm chung của mỗi công dân (共同责任)."
      }
    ]
  },
  {
    "id": "read-hsk4-04",
    "level": 4,
    "category": "Hội thoại",
    "titleZh": "从“社恐”到勇敢开口",
    "titlePinyin": "Cóng \"shèkǒng\" dào yǒnggǎn kāikǒu",
    "titleVi": "Từ \"sợ giao tiếp\" đến dũng cảm mở lời",
    "summaryVi": "Trong cuộc trò chuyện cùng người bạn thân đáng tin cậy, A Kiệt chia sẻ hành trình vượt qua chứng ngại giao tiếp xã hội để tự tin hòa nhập hơn.",
    "estimatedMin": 4,
    "sentences": [
      {
        "zh": "周末的咖啡馆里，阿杰笑着对老同学小雨说：“你敢信吗？我昨晚居然主动参加了一场十几个人的聚会。”",
        "pinyin": "Zhōumò de kāfēiguǎn lǐ, Ā Jié xiào zhe duì lǎo tóngxué Xiǎo Yǔ shuō: \"Nǐ gǎn xìn ma? Wǒ zuówǎn jūrán zhǔdòng cānjiā le yì chǎng shí jǐ ge rén de jùhuì.\"",
        "vi": "Trong quán cà phê cuối tuần, A Kiệt cười nói với bạn học cũ Tiểu Vũ: \"Cậu có tin nổi không? Tối qua tớ lại chủ động tham gia một buổi tụ tập hơn chục người đấy.\""
      },
      {
        "zh": "小雨惊讶地放下杯子：“不会吧！大学那会儿你可是出了名的社恐，连点菜都不敢大声说话。”",
        "pinyin": "Xiǎo Yǔ jīngyà de fàngxià bēizi: \"Bú huì ba! Dàxué nà huìr nǐ kěshì chūlemíng de shèkǒng, lián diǎncài dōu bù gǎn dàshēng shuōhuà.\"",
        "vi": "Tiểu Vũ ngạc nhiên đặt ly xuống: \"Không thể nào! Hồi đại học cậu nổi tiếng là người sợ giao tiếp xã hội, đến gọi món còn chẳng dám nói to mà.\""
      },
      {
        "zh": "阿杰不好意思地笑了：“是啊，以前一到陌生场合我就手心出汗，生怕说错话让气氛变得尴尬。”",
        "pinyin": "Ā Jié bùhǎoyìsi de xiào le: \"Shì a, yǐqián yí dào mòshēng chǎnghé wǒ jiù shǒuxīn chūhàn, shēngpà shuōcuòhuà ràng qìfēn biànde gāngà.\"",
        "vi": "A Kiệt cười ngại ngùng: \"Đúng thế, trước kia cứ tới chỗ lạ là lòng bàn tay tớ lại toát mồ hôi, cứ nơm nớp sợ nói sai làm bầu không khí trở nên ngượng ngùng.\""
      },
      {
        "zh": "“那你是怎么迈出第一步的？”小雨好奇地追问。",
        "pinyin": "\"Nà nǐ shì zěnme màichū dì yī bù de?\" Xiǎo Yǔ hàoqí de zhuīwèn.",
        "vi": "\"Vậy cậu đã bước ra bước đầu tiên như thế nào thế?\" Tiểu Vũ tò mò hỏi tiếp."
      },
      {
        "zh": "“其实多亏了公司里一位特别靠谱的导师，”阿杰认真地回答，“他看出我性格比较内向，但从不强迫我硬聊。”",
        "pinyin": "\"Qíshí duōkuī le gōngsī lǐ yí wèi tèbié kàopǔ de dǎoshī,\" Ā Jié rènzhēn de huídá, \"tā kànchū wǒ xìnggé bǐjiào nèixiàng, dàn cóng bù qiǎngpò wǒ yìng liáo.\"",
        "vi": "\"Thật ra là nhờ một người hướng dẫn cực kỳ đáng tin cậy ở công ty,\" A Kiệt nghiêm túc đáp, \"anh ấy nhận ra tính tớ khá hướng nội, nhưng chưa bao giờ ép tớ phải gượng gạo bắt chuyện.\""
      },
      {
        "zh": "“他一直鼓励我从倾听别人开始，遇到感兴趣的话题再自然地交流几句。”",
        "pinyin": "\"Tā yìzhí gǔlì wǒ cóng qīngtīng biérén kāishǐ, yùdào gǎn xìngqù de huàtí zài zìrán de jiāoliú jǐ jù.\"",
        "vi": "\"Anh ấy luôn khích lệ tớ bắt đầu từ việc lắng nghe người khác, gặp chủ đề mình hứng thú rồi mới tự nhiên trò chuyện vài câu.\""
      },
      {
        "zh": "“慢慢地我发现，大多数人其实都很友善，并没有我想象中那么挑剔。”",
        "pinyin": "\"Mànmàn de wǒ fāxiàn, dàduōshù rén qíshí dōu hěn yǒushàn, bìng méiyǒu wǒ xiǎngxiàng zhōng nàme tiāoti.\"",
        "vi": "\"Dần dần tớ phát hiện ra phần lớn mọi người thực ra đều rất thân thiện, hoàn toàn không khắt khe như tớ từng tưởng tượng.\""
      },
      {
        "zh": "小雨点点头，欣慰地说：“看来勇敢走出舒适圈，真的能带来意想不到的改变。”",
        "pinyin": "Xiǎo Yǔ diǎndiantóu, xīnwèi de shuō: \"Kànlái yǒnggǎn zǒuchū shūshìquān, zhēnde néng dàilái yìxiǎngbúdào de gǎibiàn.\"",
        "vi": "Tiểu Vũ gật đầu, nói đầy mừng rỡ: \"Xem ra dũng cảm bước khỏi vùng an toàn quả thật có thể mang lại những thay đổi không ngờ tới.\""
      },
      {
        "zh": "阿杰举起咖啡杯回应道：“没错，内向并不是缺点，只要学会舒服地表达自己就足够了。”",
        "pinyin": "Ā Jié jǔqǐ kāfēibēi huíyìng dào: \"Méicuò, nèixiàng bìng bú shì quēdiǎn, zhǐyào xuéhuì shūfu de biǎodá zìjǐ jiù zúgòu le.\"",
        "vi": "A Kiệt nâng ly cà phê đáp lại: \"Chuẩn rồi, hướng nội chẳng phải khuyết điểm, chỉ cần học được cách diễn đạt bản thân một cách thoải mái là đủ.\""
      }
    ],
    "keyVocab": [
      {
        "hanzi": "聚会",
        "pinyin": "jùhuì",
        "meaningVi": "buổi tụ tập, tiệc gặp mặt",
        "isDailyLife": true,
        "wordId": "hsk4-037"
      },
      {
        "hanzi": "社恐",
        "pinyin": "shèkǒng",
        "meaningVi": "sợ giao tiếp xã hội (xã khủng)",
        "isDailyLife": true,
        "wordId": "life-098"
      },
      {
        "hanzi": "尴尬",
        "pinyin": "gāngà",
        "meaningVi": "ngượng ngùng, khó xử",
        "isDailyLife": true,
        "wordId": "life-094"
      },
      {
        "hanzi": "靠谱",
        "pinyin": "kàopǔ",
        "meaningVi": "đáng tin cậy, chắc chắn",
        "isDailyLife": true,
        "wordId": "life-093"
      },
      {
        "hanzi": "性格",
        "pinyin": "xìnggé",
        "meaningVi": "tính cách",
        "isDailyLife": false,
        "wordId": "hsk4-007"
      },
      {
        "hanzi": "鼓励",
        "pinyin": "gǔlì",
        "meaningVi": "khích lệ, động viên",
        "isDailyLife": false,
        "wordId": "hsk4-235"
      },
      {
        "hanzi": "交流",
        "pinyin": "jiāoliú",
        "meaningVi": "giao lưu, trò chuyện",
        "isDailyLife": false,
        "wordId": "hsk4-053"
      },
      {
        "hanzi": "改变",
        "pinyin": "gǎibiàn",
        "meaningVi": "thay đổi",
        "isDailyLife": false,
        "wordId": "hsk4-084"
      }
    ],
    "questions": [
      {
        "questionVi": "Vì sao Tiểu Vũ lại ngạc nhiên khi nghe A Kiệt đi tụ tập đông người?",
        "options": [
          "Vì A Kiệt vốn không thích uống rượu bia",
          "Vì hồi đại học A Kiệt nổi tiếng là người sợ giao tiếp, đến gọi món cũng ngại nói to",
          "Vì A Kiệt vừa mới bị ốm tuần trước",
          "Vì A Kiệt không quen ai trong buổi tụ tập đó"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 2 cho biết hồi đại học A Kiệt nổi tiếng sợ giao tiếp (出了名的社恐), đến gọi món cũng không dám nói to."
      },
      {
        "questionVi": "Người hướng dẫn ở công ty đã giúp A Kiệt bằng cách nào?",
        "options": [
          "Bắt buộc cậu phải thuyết trình trước cả công ty mỗi tuần",
          "Khích lệ cậu bắt đầu từ việc lắng nghe, gặp chủ đề hứng thú mới tự nhiên trò chuyện",
          "Đăng ký cho cậu một khóa học kỹ năng giao tiếp đắt tiền",
          "Luôn đi cùng cậu đến mọi buổi tiệc của công ty"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 5 và câu 6 nói rõ người hướng dẫn không ép cậu gượng nói, mà khích lệ bắt đầu từ việc lắng nghe (从倾听别人开始) rồi tự nhiên trò chuyện khi gặp chủ đề thích thú."
      },
      {
        "questionVi": "A Kiệt nhìn nhận thế nào về tính cách hướng nội ở cuối cuộc trò chuyện?",
        "options": [
          "Hướng nội là khuyết điểm lớn cần phải sửa bỏ hoàn toàn",
          "Người hướng nội nên tránh mọi cuộc gặp gỡ đông người",
          "Hướng nội không phải khuyết điểm, chỉ cần học cách diễn đạt bản thân thoải mái là đủ",
          "Chỉ người hướng ngoại mới dễ thành công ở nơi làm việc"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 9 ghi rõ quan điểm của A Kiệt: hướng nội không phải khuyết điểm (内向并不是缺点), chỉ cần học cách thể hiện mình một cách thoải mái là đủ."
      }
    ]
  },
  {
    "id": "read-hsk4-05",
    "level": 4,
    "category": "Du lịch",
    "titleZh": "网红打卡地：理性种草不踩坑",
    "titlePinyin": "Wǎnghóng dǎkǎdì: lǐxìng zhòngcǎo bù cǎikēng",
    "titleVi": "Điểm check-in nổi mạng: \"Trồng cỏ\" lý trí để không hụt hẫng",
    "summaryVi": "Sau vài lần thất vọng vì tin hoàn toàn vào video livestream và ảnh chỉnh màu quá đà, tác giả học cách xem bình luận tỉnh táo hơn khi đi du lịch.",
    "estimatedMin": 4,
    "sentences": [
      {
        "zh": "如今许多人计划旅行前，习惯先在短视频和直播里寻找热门景点。",
        "pinyin": "Rújīn xǔduō rén jìhuà lǚxíng qián, xíguàn xiān zài duǎnshìpín hé zhíbō lǐ xúnzhǎo rèmén jǐngdiǎn.",
        "vi": "Ngày nay nhiều người trước khi lên kế hoạch du lịch thường có thói quen tìm các điểm tham quan hot qua video ngắn và livestream."
      },
      {
        "zh": "上个月我刷到一位旅游博主推荐的海边咖啡屋，漂亮的滤镜瞬间让我被种草了。",
        "pinyin": "Shàng ge yuè wǒ shuādào yí wèi lǚyóu bózhǔ tuījiàn de hǎibiān kāfēiwū, piàoliang de lǜjìng shùnjiān ràng wǒ bèi zhòngcǎo le.",
        "vi": "Tháng trước tôi lướt thấy một quán cà phê ven biển do một blogger du lịch giới thiệu, bộ lọc màu lung linh lập tức khiến tôi mê mẩn muốn đi ngay."
      },
      {
        "zh": "趁着假期，我兴冲冲地坐车两小时，专程跑去这个网红打卡地拔草。",
        "pinyin": "Chènzhe jiàqī, wǒ xìngchōngchōng de zuòchē liǎng xiǎoshí, zhuānchéng pǎoqù zhège wǎnghóng dǎkǎdì bácǎo.",
        "vi": "Nhân dịp kỳ nghỉ, tôi hăm hở ngồi xe hai tiếng đồng hồ, cất công chạy tới điểm check-in nổi tiếng trên mạng này để trải nghiệm cho thỏa lòng."
      },
      {
        "zh": "然而到了现场我才大失所望：店面小得转不开身，想拍一张照片还得排队半小时。",
        "pinyin": "Rán'ér dào le xiànchǎng wǒ cái dàshīsuǒwàng: diànmiàn xiǎo de zhuànbùkāishēn, xiǎng pāi yì zhāng zhàopiàn hái děi páiduì bàn xiǎoshí.",
        "vi": "Thế nhưng đến tận nơi tôi mới thất vọng tràn trề: quán nhỏ đến mức không xoay người nổi, muốn chụp một tấm ảnh còn phải xếp hàng nửa tiếng."
      },
      {
        "zh": "更让人无奈的是，一杯普通拿铁卖到五十块，味道却非常一般，与宣传中的样子相差太远。",
        "pinyin": "Gèng ràng rén wúnài de shì, yì bēi pǔtōng nátiě mài dào wǔshí kuài, wèidào què fēicháng yìbān, yǔ xuānchuán zhōng de yàngzi xiāngchà tài yuǎn.",
        "vi": "Chán nản hơn nữa là một ly latte bình thường bán tới năm mươi tệ, hương vị lại vô cùng tầm thường, khác quá xa so với lời quảng cáo."
      },
      {
        "zh": "回程路上我仔细翻了翻网友的真实评论，才发现早就有人吐槽这里性价比不高。",
        "pinyin": "Huíchéng lùshàng wǒ zǐxì fān le fān wǎngyǒu de zhēnshí pínglùn, cái fāxiàn zǎo jiù yǒurén tǔcáo zhèlǐ xìngjiàbǐ bù gāo.",
        "vi": "Trên đường về tôi lật xem kỹ các bình luận thật của cư dân mạng mới phát hiện sớm đã có người chê nơi này không đáng tiền."
      },
      {
        "zh": "这次经历让我明白，网络上的精美画面往往经过精心包装，不一定反映实际体验。",
        "pinyin": "Zhè cì jīnglì ràng wǒ míngbai, wǎngluò shàng de jīngměi huàmiàn wǎngwǎng jīngguò jīngxīn bāozhuāng, bù yídìng fǎnyìng shíjì tǐyàn.",
        "vi": "Trải nghiệm lần này khiến tôi hiểu rằng những khung hình đẹp lung linh trên mạng thường được dàn dựng kỹ lưỡng, chưa chắc đã phản ánh trải nghiệm thực tế."
      },
      {
        "zh": "以后无论是购物还是出游，我们都应该保持理性，多看不同渠道的反馈再做决定。",
        "pinyin": "Yǐhòu wúlùn shì gòuwù háishì chūyóu, wǒmen dōu yīnggāi bǎochí lǐxìng, duō kàn bùtóng qúdào de fǎnkuì zài zuò juédìng.",
        "vi": "Sau này dù là mua sắm hay đi chơi, chúng ta đều nên giữ sự lý trí, tham khảo phản hồi từ nhiều nguồn khác nhau rồi hãy quyết định."
      },
      {
        "zh": "有时候避开拥挤的热门地，随心走进一条安静的小巷，反而能收获最纯粹的快乐。",
        "pinyin": "Yǒushíhou bìkāi yōngjǐ de rèméndì, suíxīn zǒujìn yì tiáo ānjìng de xiǎoxiàng, fǎn'ér néng shōuhuò zuì chúncuì de kuàilè.",
        "vi": "Đôi khi tránh xa những điểm hot đông đúc, tùy hứng bước vào một con hẻm nhỏ yên tĩnh, ngược lại có thể thu hoạch được niềm vui thuần khiết nhất."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "直播",
        "pinyin": "zhíbō",
        "meaningVi": "phát trực tiếp (livestream)",
        "isDailyLife": true,
        "wordId": "life-088"
      },
      {
        "hanzi": "种草",
        "pinyin": "zhòngcǎo",
        "meaningVi": "bị kích thích ham muốn mua/trải nghiệm (trồng cỏ)",
        "isDailyLife": true,
        "wordId": "life-101"
      },
      {
        "hanzi": "网红",
        "pinyin": "wǎnghóng",
        "meaningVi": "nổi tiếng trên mạng, hiện tượng mạng",
        "isDailyLife": true,
        "wordId": "life-087"
      },
      {
        "hanzi": "打卡地",
        "pinyin": "dǎkǎdì",
        "meaningVi": "địa điểm check-in",
        "isDailyLife": true,
        "wordId": "life-072"
      },
      {
        "hanzi": "拔草",
        "pinyin": "bácǎo",
        "meaningVi": "đi trải nghiệm/mua thứ đã mê từ lâu (nhổ cỏ)",
        "isDailyLife": true,
        "wordId": "life-102"
      },
      {
        "hanzi": "评论",
        "pinyin": "pínglùn",
        "meaningVi": "bình luận, nhận xét",
        "isDailyLife": true,
        "wordId": "life-085"
      },
      {
        "hanzi": "实际",
        "pinyin": "shíjì",
        "meaningVi": "thực tế",
        "isDailyLife": false,
        "wordId": "hsk4-141"
      },
      {
        "hanzi": "理性",
        "pinyin": "lǐxìng",
        "meaningVi": "lý trí, tỉnh táo",
        "isDailyLife": false
      }
    ],
    "questions": [
      {
        "questionVi": "Điều gì khiến tác giả thất vọng khi tới tận nơi quán cà phê ven biển?",
        "options": [
          "Quán tạm đóng cửa sửa chữa mà không báo trước",
          "Quán chật chội, chụp ảnh phải xếp hàng lâu, đồ uống đắt mà vị rất bình thường",
          "Thời tiết hôm đó mưa bão nên không ngắm biển được",
          "Đường đi quá xấu khiến xe bị hỏng giữa đường"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 4 và câu 5 nêu rõ: quán quá chật (小得转不开身), chụp ảnh phải xếp hàng nửa tiếng, latte 50 tệ mà vị rất bình thường."
      },
      {
        "questionVi": "Từ \"种草\" (zhòngcǎo) và \"拔草\" (bácǎo) trong bài được dùng với ý nghĩa gì?",
        "options": [
          "Trồng cây và nhổ cỏ trong vườn sinh thái",
          "Thích mê sau khi xem giới thiệu trên mạng và cất công tới tận nơi trải nghiệm",
          "Chụp ảnh ngoài trời và chỉnh sửa màu ảnh",
          "Viết bài khen ngợi rồi sau đó xóa bỏ bài viết"
        ],
        "correctIndex": 1,
        "explanationVi": "Trong văn hóa mạng Trung Quốc, 种草 là bị hấp dẫn muốn mua/đi thử, còn 拔草 ở đây là tự mình đi trải nghiệm nơi đã mong ước."
      },
      {
        "questionVi": "Bài học tác giả rút ra sau chuyến đi này là gì?",
        "options": [
          "Không bao giờ xem video du lịch trên mạng nữa",
          "Chỉ nên đi du lịch theo tour trọn gói",
          "Giữ sự lý trí, tham khảo phản hồi từ nhiều nguồn và đừng ngại khám phá nơi yên tĩnh ít người",
          "Nên đi vào ngày thường để không phải xếp hàng"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 8 và câu 9 khuyên nên giữ sự lý trí (保持理性), xem phản hồi nhiều kênh và đôi khi tránh chỗ đông đúc để tìm niềm vui nơi hẻm nhỏ yên tĩnh."
      }
    ]
  },
  {
    "id": "read-hsk4-06",
    "level": 4,
    "category": "Đời sống",
    "titleZh": "年轻人的“朋克养生”与真正健康",
    "titlePinyin": "Niánqīngrén de \"péngkè yǎngshēng\" yǔ zhēnzhèng jiànkāng",
    "titleVi": "\"Dưỡng sinh kiểu punk\" của giới trẻ và sức khỏe đích thực",
    "summaryVi": "Nhiều người trẻ vừa thức khuya vừa uống trà kỷ tử, nhưng chỉ sau lần khám sức khỏe tổng quát, Tiểu Mẫn mới nhận ra dưỡng sinh thật sự bắt đầu từ giấc ngủ và vận động.",
    "estimatedMin": 4,
    "sentences": [
      {
        "zh": "近年来，“养生”不再是中老年人的专利，越来越多二十多岁的年轻人也加入了养生大军。",
        "pinyin": "Jìnniánlái, \"yǎngshēng\" bú zài shì zhōnglǎoniánrén de zhuānlì, yuèláiyuè duō èrshí duō suì de niánqīngrén yě jiārù le yǎngshēng dàjūn.",
        "vi": "Những năm gần đây, \"dưỡng sinh\" không còn là đặc quyền của người trung niên và cao tuổi, ngày càng nhiều bạn trẻ ngoài hai mươi cũng gia nhập đội ngũ dưỡng sinh."
      },
      {
        "zh": "走进写字楼，随处可见工位上放着保温杯，里面泡着枸杞、红枣或者菊花茶。",
        "pinyin": "Zǒujìn xiězìlóu, suíchù kějiàn gōngwèi shàng fàng zhe bǎowēnbēi, lǐmiàn pào zhe gǒuqǐ, hóngzǎo huòzhě júhuāchá.",
        "vi": "Bước vào tòa nhà văn phòng, đâu đâu cũng thấy trên bàn làm việc đặt bình giữ nhiệt, bên trong pha kỷ tử, táo đỏ hoặc trà hoa cúc."
      },
      {
        "zh": "不过有趣的是，很多年轻人一边喝着养生茶，一边又忍不住熬夜刷手机，结果经常失眠。",
        "pinyin": "Búguò yǒuqù de shì, hěn duō niánqīngrén yìbiān hē zhe yǎngshēngchá, yìbiān yòu rěnbuzhù áoyè shuā shǒujī, jiéguǒ jīngcháng shīmián.",
        "vi": "Thế nhưng điều thú vị là nhiều bạn trẻ vừa uống trà dưỡng sinh, vừa không kìm được thức khuya lướt điện thoại, kết quả là thường xuyên mất ngủ."
      },
      {
        "zh": "小敏以前也是这样，肩颈酸痛时就去街边的理疗店做按摩，觉得这样就算照顾好身体了。",
        "pinyin": "Xiǎo Mǐn yǐqián yě shì zhèyàng, jiānjǐng suāntòng shí jiù qù jiēbiān de lǐliáodiàn zuò ànmó, juéde zhèyàng jiù suàn zhàogù hǎo shēntǐ le.",
        "vi": "Tiểu Mẫn trước kia cũng vậy, mỗi lúc đau mỏi vai gáy thì ra tiệm trị liệu ven đường đi mát-xa, cứ nghĩ như thế là đã chăm sóc tốt cơ thể rồi."
      },
      {
        "zh": "直到今年公司组织年度体检，医生指着报告提醒她，长期作息紊乱已经影响了肝功能和免疫力。",
        "pinyin": "Zhídào jīnnián gōngsī zǔzhī niándù tǐjiǎn, yīshēng zhǐ zhe bàogào tíxǐng tā, chángqī zuòxī wěnluàn yǐjīng yǐngxiǎng le gāngōngnéng hé miǎnyìlì.",
        "vi": "Cho đến năm nay công ty tổ chức khám sức khỏe định kỳ, bác sĩ chỉ vào bản kết quả nhắc nhở cô rằng giờ giấc sinh hoạt đảo lộn lâu ngày đã ảnh hưởng đến chức năng gan và sức đề kháng."
      },
      {
        "zh": "走出医院后，小敏下定决心告别这种矛盾的“假养生”，开始认真调整生活方式。",
        "pinyin": "Zǒuchū yīyuàn hòu, Xiǎo Mǐn xiàdìng juéxīn gàobié zhè zhǒng máodùn de \"jiǎ yǎngshēng\", kāishǐ rènzhēn tiáozhěng shēnghuó fāngshì.",
        "vi": "Bước ra khỏi bệnh viện, Tiểu Mẫn hạ quyết tâm từ bỏ kiểu \"dưỡng sinh giả\" mâu thuẫn này và bắt đầu điều chỉnh lối sống một cách nghiêm túc."
      },
      {
        "zh": "她给自己制定了规律的饮食计划，少吃高油高糖的外卖，每周还抽出三次时间去健身房锻炼。",
        "pinyin": "Tā gěi zìjǐ zhìdìng le guīlǜ de yǐnshí jìhuà, shǎo chī gāoyóu gāotáng de wàimài, měizhōu hái chōuchū sān cì shíjiān qù jiànshēnfáng duànliàn.",
        "vi": "Cô tự lập kế hoạch ăn uống điều độ, ăn ít đồ gọi ngoài nhiều dầu nhiều đường, mỗi tuần còn tranh thủ ba buổi tới phòng gym tập luyện."
      },
      {
        "zh": "更重要的是，每晚十一点她都会把手机放到客厅充电，让自己安安心心地入睡。",
        "pinyin": "Gèng zhòngyào de shì, měiwǎn shíyī diǎn tā dōu huì bǎ shǒujī fàngdào kètīng chōngdiàn, ràng zìjǐ ān'ānxīnxīn de rùshuì.",
        "vi": "Quan trọng hơn là mỗi tối mười một giờ cô đều để điện thoại ra phòng khách sạc pin, giúp bản thân yên tâm chìm vào giấc ngủ."
      },
      {
        "zh": "半年坚持下来，她的气色红润了许多，也真切地体会到：拥有健康的身体才是人生最大的幸福。",
        "pinyin": "Bànnián jiānchí xiàlái, tā de qìsè hóngrùn le xǔduō, yě zhēnqiè de tǐhuì dào: yōngyǒu jiànkāng de shēntǐ cái shì rénshēng zuìdà de xìngfú.",
        "vi": "Kiên trì suốt nửa năm, sắc mặt cô hồng hào lên trông thấy, và cô cũng cảm nhận sâu sắc rằng: sở hữu một cơ thể khỏe mạnh mới chính là hạnh phúc lớn nhất của đời người."
      }
    ],
    "keyVocab": [
      {
        "hanzi": "养生",
        "pinyin": "yǎngshēng",
        "meaningVi": "dưỡng sinh, chăm sóc sức khỏe",
        "isDailyLife": true,
        "wordId": "life-114"
      },
      {
        "hanzi": "保温杯",
        "pinyin": "bǎowēnbēi",
        "meaningVi": "bình giữ nhiệt",
        "isDailyLife": true
      },
      {
        "hanzi": "熬夜",
        "pinyin": "áoyè",
        "meaningVi": "thức khuya",
        "isDailyLife": true,
        "wordId": "life-052"
      },
      {
        "hanzi": "失眠",
        "pinyin": "shīmián",
        "meaningVi": "mất ngủ",
        "isDailyLife": true,
        "wordId": "life-112"
      },
      {
        "hanzi": "按摩",
        "pinyin": "ànmó",
        "meaningVi": "mát-xa, xoa bóp",
        "isDailyLife": true,
        "wordId": "life-115"
      },
      {
        "hanzi": "体检",
        "pinyin": "tǐjiǎn",
        "meaningVi": "khám sức khỏe tổng quát",
        "isDailyLife": true,
        "wordId": "life-117"
      },
      {
        "hanzi": "饮食",
        "pinyin": "yǐnshí",
        "meaningVi": "ăn uống, chế độ ăn",
        "isDailyLife": false
      },
      {
        "hanzi": "锻炼",
        "pinyin": "duànliàn",
        "meaningVi": "rèn luyện, tập thể dục",
        "isDailyLife": false,
        "wordId": "hsk3-085"
      },
      {
        "hanzi": "幸福",
        "pinyin": "xìngfú",
        "meaningVi": "hạnh phúc",
        "isDailyLife": false,
        "wordId": "hsk4-013"
      }
    ],
    "questions": [
      {
        "questionVi": "Kiểu \"dưỡng sinh giả\" đầy mâu thuẫn của nhiều bạn trẻ được miêu tả trong bài là gì?",
        "options": [
          "Chỉ ăn rau xanh mà không uống đủ nước",
          "Vừa uống trà dưỡng sinh nhưng vẫn thức khuya lướt điện thoại đến mất ngủ",
          "Tập thể dục quá nặng ngay trước khi đi ngủ",
          "Mua rất nhiều thuốc bổ nhưng quên không uống"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 3 nêu rõ sự mâu thuẫn: nhiều bạn trẻ vừa uống trà dưỡng sinh (喝着养生茶), vừa thức khuya lướt điện thoại (熬夜刷手机) dẫn đến mất ngủ (失眠)."
      },
      {
        "questionVi": "Sự việc nào đã khiến Tiểu Mẫn quyết tâm thay đổi lối sống?",
        "options": [
          "Chi phí đi mát-xa ngày càng đắt đỏ",
          "Bác sĩ cảnh báo qua kết quả khám sức khỏe định kỳ rằng sinh hoạt đảo lộn đã hại gan và giảm miễn dịch",
          "Đồng nghiệp rủ cô cùng tham gia giải chạy marathon",
          "Cô bị ốm nặng phải nhập viện một tuần"
        ],
        "correctIndex": 1,
        "explanationVi": "Câu 5 kể rằng khi công ty tổ chức khám sức khỏe (体检), bác sĩ chỉ vào kết quả nhắc nhở giờ giấc đảo lộn đã ảnh hưởng chức năng gan và sức đề kháng."
      },
      {
        "questionVi": "Tiểu Mẫn đã làm cách nào để đảm bảo đi ngủ đúng giờ mỗi tối?",
        "options": [
          "Uống trà hoa cúc nóng ngay trước khi lên giường",
          "Đặt chuông báo thức đi ngủ vào lúc 10 giờ tối",
          "Để điện thoại ra phòng khách sạc pin vào lúc 11 giờ tối mỗi ngày",
          "Đọc sách chuyên ngành cho đến khi buồn ngủ"
        ],
        "correctIndex": 2,
        "explanationVi": "Câu 8 cho biết mỗi tối 11 giờ, cô đều đặt điện thoại ra phòng khách sạc pin (把手机放到客厅充电) để yên tâm đi ngủ."
      }
    ]
  }
];

export function getReadingByLevel(level: HskLevel): ReadingPassage[] {
  return READING_PASSAGES.filter((p) => p.level === level);
}

export function getReadingById(id: string): ReadingPassage | undefined {
  return READING_PASSAGES.find((p) => p.id === id);
}
