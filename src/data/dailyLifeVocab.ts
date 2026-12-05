import type { DailyLifeThemeId, DailyLifeThemeMeta, DailyLifeWord } from '../types';

export const DAILY_LIFE_THEMES: DailyLifeThemeMeta[] = [
  {
    "id": "food-drink",
    "nameVi": "Ẩm thực & Trà sữa",
    "iconName": "Utensils",
    "descriptionVi": "Gọi món, đặt trà sữa, ăn lẩu, chia tiền và văn hóa ẩm thực đường phố Trung Quốc."
  },
  {
    "id": "shopping-pay",
    "nameVi": "Mua sắm & Thanh toán",
    "iconName": "ShoppingBag",
    "descriptionVi": "Quét mã WeChat/Alipay, săn sale, chuyển phát nhanh, mặc cả và mua sắm trực tuyến."
  },
  {
    "id": "daily-chat",
    "nameVi": "Khẩu ngữ & Giao tiếp",
    "iconName": "MessageCircle",
    "descriptionVi": "Những câu cửa miệng tự nhiên người bản xứ nói hàng ngày thay cho văn phong sách giáo khoa."
  },
  {
    "id": "work-study",
    "nameVi": "Công sở & Học tập",
    "iconName": "Briefcase",
    "descriptionVi": "Chấm công, tăng ca, thực tập, phỏng vấn, ôn thi và văn hóa văn phòng hiện đại."
  },
  {
    "id": "travel-commute",
    "nameVi": "Di chuyển & Du lịch",
    "iconName": "Train",
    "descriptionVi": "Gọi xe công nghệ, chuyển tuyến tàu điện ngầm, đi tàu cao tốc, đặt homestay và cẩm nang du lịch."
  },
  {
    "id": "tech-social",
    "nameVi": "Công nghệ & Mạng xã hội",
    "iconName": "Smartphone",
    "descriptionVi": "Kết bạn WeChat, lướt Khoảnh khắc, gọi video, livestream, thả like và văn hóa mạng."
  },
  {
    "id": "emotions-slang",
    "nameVi": "Cảm xúc & Từ thịnh hành",
    "iconName": "Sparkles",
    "descriptionVi": "Phản xạ cảm xúc đời thật và các từ khóa hot của giới trẻ Trung Quốc (内卷, 躺平, 种草, 社恐...)."
  },
  {
    "id": "health-home",
    "nameVi": "Sinh hoạt & Sức khỏe",
    "iconName": "Home",
    "descriptionVi": "Thuê nhà, tiền điện nước, phân loại rác, chăm sóc sức khỏe và lối sống dưỡng sinh."
  }
];

export const DAILY_LIFE_WORDS: DailyLifeWord[] = [
  {
    "id": "life-001",
    "hanzi": "奶茶",
    "pinyin": "nǎichá",
    "meaningVi": "trà sữa",
    "pos": "Danh từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Đồ uống quốc dân của giới trẻ Trung Quốc; thường gọi kèm độ đường (微糖/半糖) và đá (少冰/去冰).",
    "example": {
      "hanzi": "下午我们一起去买杯奶茶吧！",
      "pinyin": "Xiàwǔ wǒmen yìqǐ qù mǎi bēi nǎichá ba!",
      "meaningVi": "Chiều nay chúng mình cùng đi mua ly trà sữa đi!"
    }
  },
  {
    "id": "life-002",
    "hanzi": "买单",
    "pinyin": "mǎidān",
    "meaningVi": "tính tiền, thanh toán bữa ăn",
    "pos": "Động từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Cách nói phổ biến nhất khi gọi phục vụ tính tiền ở nhà hàng, quán ăn (thường kêu 服务员，买单！).",
    "example": {
      "hanzi": "服务员，麻烦买单，我们微信支付。",
      "pinyin": "Fúwùyuán, máfan mǎidān, wǒmen Wēixìn zhīfù.",
      "meaningVi": "Phục vụ ơi, làm phiền tính tiền giúp, chúng tôi trả bằng WeChat."
    }
  },
  {
    "id": "life-003",
    "hanzi": "打包",
    "pinyin": "dǎbāo",
    "meaningVi": "gói mang về",
    "pos": "Động từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi ăn không hết muốn gói thức ăn mang về hoặc khi mua đồ ăn mang đi thay vì ăn tại quán.",
    "example": {
      "hanzi": "这些菜还没吃完，帮我打包吧。",
      "pinyin": "Zhèxiē cài hái méi chīwán, bāng wǒ dǎbāo ba.",
      "meaningVi": "Mấy món này vẫn chưa ăn hết, gói mang về giúp tôi nhé."
    }
  },
  {
    "id": "life-004",
    "hanzi": "外卖",
    "pinyin": "wàimài",
    "meaningVi": "đồ ăn giao tận nơi",
    "pos": "Danh từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Đặt đồ ăn qua ứng dụng giao hàng (như Meituan, Ele.me) rất phổ biến ở Trung Quốc; thường đi với động từ 点 (点外卖).",
    "example": {
      "hanzi": "今晚太累了，不想做饭，点个外卖吧。",
      "pinyin": "Jīnwǎn tài lèi le, bù xiǎng zuòfàn, diǎn ge wàimài ba.",
      "meaningVi": "Tối nay mệt quá, không muốn nấu cơm, đặt đồ ăn giao tới đi."
    }
  },
  {
    "id": "life-005",
    "hanzi": "微糖",
    "pinyin": "wēitáng",
    "meaningVi": "ít đường (khoảng ba mươi phần trăm đường)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Mức đường nhẹ rất hay dùng khi gọi trà sữa hoặc cà phê; nhẹ hơn 半糖 (nửa đường) và ngọt hơn 无糖 (không đường).",
    "example": {
      "hanzi": "我要一杯珍珠奶茶，微糖少冰。",
      "pinyin": "Wǒ yào yì bēi zhēnzhū nǎichá, wēitáng shǎobīng.",
      "meaningVi": "Cho tôi một ly trà sữa trân châu, ít đường ít đá."
    }
  },
  {
    "id": "life-006",
    "hanzi": "少冰",
    "pinyin": "shǎobīng",
    "meaningVi": "ít đá",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi gọi đồ uống lạnh nhưng không muốn quá nhiều đá; nếu không lấy đá thì nói 去冰.",
    "example": {
      "hanzi": "这杯冰美式请帮我做成少冰。",
      "pinyin": "Zhè bēi bīng Měishì qǐng bāng wǒ zuòchéng shǎobīng.",
      "meaningVi": "Ly cà phê đen đá này làm ít đá giúp tôi nhé."
    }
  },
  {
    "id": "life-007",
    "hanzi": "菜单",
    "pinyin": "càidān",
    "meaningVi": "thực đơn",
    "pos": "Danh từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi muốn xem danh sách món ăn tại quán, dù ngày nay nhiều nơi đã chuyển sang xem thực đơn điện tử.",
    "example": {
      "hanzi": "你好，请给我看一下菜单。",
      "pinyin": "Nǐ hǎo, qǐng gěi wǒ kàn yíxià càidān.",
      "meaningVi": "Chào bạn, làm ơn cho tôi xem thực đơn một chút."
    }
  },
  {
    "id": "life-008",
    "hanzi": "招牌菜",
    "pinyin": "zhāopáicài",
    "meaningVi": "món tủ, món đặc trưng của quán",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Lần đầu đến một quán ăn mới, người bản xứ rất hay hỏi phục vụ xem món đặc trưng ngon nhất của quán là gì.",
    "example": {
      "hanzi": "请问你们店里的招牌菜是什么？",
      "pinyin": "Qǐngwèn nǐmen diànlǐ de zhāopáicài shì shénme?",
      "meaningVi": "Xin hỏi món đặc trưng của quán các bạn là gì vậy?"
    }
  },
  {
    "id": "life-009",
    "hanzi": "AA制",
    "pinyin": "AA zhì",
    "meaningVi": "chia đều tiền (mỗi người tự trả phần mình)",
    "pos": "Danh từ",
    "level": 4,
    "theme": "food-drink",
    "usageNoteVi": "Rất phổ biến khi bạn bè hoặc đồng nghiệp trẻ đi ăn uống, đi chơi chung để tránh ngại chuyện ai trả tiền.",
    "example": {
      "hanzi": "我们大家一起聚餐，还是AA制比较轻松。",
      "pinyin": "Wǒmen dàjiā yìqǐ jùcān, háishi AA zhì bǐjiào qīngsōng.",
      "meaningVi": "Mọi người tụ tập ăn uống cùng nhau thì vẫn nên chia đều tiền cho thoải mái."
    }
  },
  {
    "id": "life-010",
    "hanzi": "拼单",
    "pinyin": "pīndān",
    "meaningVi": "gom đơn, đặt chung đơn",
    "pos": "Động từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Dân văn phòng và sinh viên hay rủ nhau đặt chung đồ ăn hoặc trà sữa để đủ mức giảm giá hay miễn phí giao hàng.",
    "example": {
      "hanzi": "中午有人要一起拼单点咖啡吗？",
      "pinyin": "Zhōngwǔ yǒu rén yào yìqǐ pīndān diǎn kāfēi ma?",
      "meaningVi": "Trưa nay có ai muốn gom đơn đặt cà phê chung không?"
    }
  },
  {
    "id": "life-011",
    "hanzi": "扫码点餐",
    "pinyin": "sǎomǎ diǎncān",
    "meaningVi": "quét mã gọi món",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Hầu hết nhà hàng tại Trung Quốc đều dán mã QR trên bàn để khách tự quét bằng WeChat hoặc Alipay để gọi món.",
    "example": {
      "hanzi": "桌上有二维码，直接扫码点餐就行了。",
      "pinyin": "Zhuōshàng yǒu èrwéimǎ, zhíjiē sǎomǎ diǎncān jiù xíng le.",
      "meaningVi": "Trên bàn có mã vuông đấy, cứ quét mã gọi món trực tiếp là được."
    }
  },
  {
    "id": "life-012",
    "hanzi": "吃货",
    "pinyin": "chīhuò",
    "meaningVi": "tâm hồn ăn uống, người mê ăn ngon",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Cách gọi vui vẻ, thân mật dành cho người cực kỳ thích khám phá món ngon chứ không mang nghĩa chê bai.",
    "example": {
      "hanzi": "她是个十足的吃货，哪家店好吃她都知道。",
      "pinyin": "Tā shì ge shízú de chīhuò, nǎ jiā diàn hǎochī tā dōu zhīdào.",
      "meaningVi": "Cô ấy đúng chuẩn người mê ăn ngon, quán nào ngon cô ấy đều biết hết."
    }
  },
  {
    "id": "life-013",
    "hanzi": "宵夜",
    "pinyin": "xiāoyè",
    "meaningVi": "bữa ăn đêm, ăn khuya",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Chỉ đồ ăn khuya như đồ nướng, tôm hùm đất, mì; ở miền Bắc cũng hay nói 夜宵 với nghĩa tương đương.",
    "example": {
      "hanzi": "加班到现在好饿，走，去吃顿宵夜！",
      "pinyin": "Jiābān dào xiànzài hǎo è, zǒu, qù chī dùn xiāoyè!",
      "meaningVi": "Tăng ca đến giờ đói quá, đi thôi, đi làm bữa ăn đêm nào!"
    }
  },
  {
    "id": "life-014",
    "hanzi": "火锅",
    "pinyin": "huǒguō",
    "meaningVi": "lẩu",
    "pos": "Danh từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Món tụ tập được yêu thích hàng đầu ở Trung Quốc, đặc biệt vào mùa lạnh hoặc khi đi ăn nhóm đông người.",
    "example": {
      "hanzi": "天气变冷了，周末去吃顿麻辣火锅吧。",
      "pinyin": "Tiānqì biàn lěng le, zhōumò qù chī dùn málà huǒguō ba.",
      "meaningVi": "Trời trở lạnh rồi, cuối tuần đi ăn một bữa lẩu cay tê đi."
    }
  },
  {
    "id": "life-015",
    "hanzi": "口味",
    "pinyin": "kǒuwèi",
    "meaningVi": "khẩu vị, hương vị",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Dùng để nói về sở thích ăn cay, mặn, nhạt của ai đó hoặc các vị khác nhau của đồ ăn thức uống.",
    "example": {
      "hanzi": "这家店的菜偏辣，不知道合不合你的口味。",
      "pinyin": "Zhè jiā diàn de cài piān là, bù zhīdào hé bu hé nǐ de kǒuwèi.",
      "meaningVi": "Món ăn ở quán này hơi cay, không biết có hợp khẩu vị của bạn không."
    }
  },
  {
    "id": "life-016",
    "hanzi": "微信",
    "pinyin": "Wēixìn",
    "meaningVi": "ứng dụng nhắn tin và thanh toán WeChat",
    "pos": "Danh từ",
    "level": 1,
    "theme": "shopping-pay",
    "usageNoteVi": "Ứng dụng thiết yếu nhất tại Trung Quốc để nhắn tin, kết bạn, làm việc và trả tiền mua sắm hằng ngày.",
    "example": {
      "hanzi": "老板，这瓶水多少钱？我用微信扫你。",
      "pinyin": "Lǎobǎn, zhè píng shuǐ duōshao qián? Wǒ yòng Wēixìn sǎo nǐ.",
      "meaningVi": "Chủ quán ơi, chai nước này bao nhiêu tiền? Tôi quét WeChat trả bạn nhé."
    }
  },
  {
    "id": "life-017",
    "hanzi": "支付宝",
    "pinyin": "Zhīfùbǎo",
    "meaningVi": "ví điện tử Alipay",
    "pos": "Danh từ",
    "level": 1,
    "theme": "shopping-pay",
    "usageNoteVi": "Cùng với WeChat, đây là phương thức thanh toán không tiền mặt phổ biến khắp mọi cửa hàng và sàn thương mại điện tử.",
    "example": {
      "hanzi": "请问这里支持支付宝付款吗？",
      "pinyin": "Qǐngwèn zhèlǐ zhīchí Zhīfùbǎo fùkuǎn ma?",
      "meaningVi": "Xin hỏi ở đây có hỗ trợ thanh toán bằng Alipay không?"
    }
  },
  {
    "id": "life-018",
    "hanzi": "扫码",
    "pinyin": "sǎomǎ",
    "meaningVi": "quét mã",
    "pos": "Động từ",
    "level": 1,
    "theme": "shopping-pay",
    "usageNoteVi": "Hành động dùng điện thoại quét mã QR để trả tiền, thuê xe đạp, lấy hóa đơn hay thêm bạn bè.",
    "example": {
      "hanzi": "结账的时候直接扫码就行，不用带现金。",
      "pinyin": "Jiézhàng de shíhou zhíjiē sǎomǎ jiù xíng, búyòng dài xiànjīn.",
      "meaningVi": "Lúc thanh toán cứ quét mã trực tiếp là được, không cần mang tiền mặt."
    }
  },
  {
    "id": "life-019",
    "hanzi": "付款",
    "pinyin": "fùkuǎn",
    "meaningVi": "thanh toán, trả tiền",
    "pos": "Động từ",
    "level": 1,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng cả khi mua hàng trực tiếp tại quầy lẫn khi bấm nút thanh toán đơn hàng trên mạng.",
    "example": {
      "hanzi": "我已经付款成功了，请查收一下。",
      "pinyin": "Wǒ yǐjīng fùkuǎn chénggōng le, qǐng cháshōu yíxià.",
      "meaningVi": "Tôi đã thanh toán thành công rồi, vui lòng kiểm tra lại giúp nhé."
    }
  },
  {
    "id": "life-020",
    "hanzi": "快递",
    "pinyin": "kuàidì",
    "meaningVi": "chuyển phát nhanh, bưu kiện giao hàng",
    "pos": "Danh từ",
    "level": 1,
    "theme": "shopping-pay",
    "usageNoteVi": "Thường dùng để chỉ cả dịch vụ giao hàng lẫn kiện hàng mình đặt mua trên mạng (ví dụ 取快递 là đi lấy hàng).",
    "example": {
      "hanzi": "我的快递到驿站了，下班顺路去取一下。",
      "pinyin": "Wǒ de kuàidì dào yìzhàn le, xiàbān shùnlù qù qǔ yíxià.",
      "meaningVi": "Bưu kiện của tôi tới trạm nhận hàng rồi, tan làm tiện đường ghé lấy luôn."
    }
  },
  {
    "id": "life-021",
    "hanzi": "包邮",
    "pinyin": "bāoyóu",
    "meaningVi": "miễn phí vận chuyển",
    "pos": "Động từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Từ xuất hiện dày đặc trên Taobao, JD, Pinduoduo; người mua thường lọc sản phẩm có miễn phí giao hàng trước khi đặt.",
    "example": {
      "hanzi": "这件衣服虽然便宜，但居然还全国包邮。",
      "pinyin": "Zhè jiàn yīfu suīrán piányi, dàn jūrán hái quánguó bāoyóu.",
      "meaningVi": "Cái áo này tuy rẻ nhưng bất ngờ là còn miễn phí giao hàng toàn quốc nữa."
    }
  },
  {
    "id": "life-022",
    "hanzi": "退货",
    "pinyin": "tuìhuò",
    "meaningVi": "trả hàng",
    "pos": "Động từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng khi đồ mua online không vừa cỡ hoặc bị lỗi và muốn gửi trả lại người bán để lấy lại tiền.",
    "example": {
      "hanzi": "这双鞋尺码偏小，我打算申请退货。",
      "pinyin": "Zhè shuāng xié chǐmǎ piān xiǎo, wǒ dǎsuàn shēnqǐng tuìhuò.",
      "meaningVi": "Đôi giày này cỡ hơi nhỏ, tôi định gửi yêu cầu trả hàng."
    }
  },
  {
    "id": "life-023",
    "hanzi": "优惠券",
    "pinyin": "yōuhuìquàn",
    "meaningVi": "phiếu giảm giá",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Trước khi bấm thanh toán mua sắm hay đặt đồ ăn, người dùng luôn kiểm tra xem có phiếu giảm giá nào dùng được không.",
    "example": {
      "hanzi": "领完这张优惠券，又能省二十块钱。",
      "pinyin": "Lǐngwán zhè zhāng yōuhuìquàn, yòu néng shěng èrshí kuài qián.",
      "meaningVi": "Lấy xong phiếu giảm giá này lại tiết kiệm được thêm hai mươi tệ nữa."
    }
  },
  {
    "id": "life-024",
    "hanzi": "砍价",
    "pinyin": "kǎnjià",
    "meaningVi": "mặc cả, trả giá",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng khi đi chợ, mua đồ ở quầy nhỏ hoặc khi mua bán đồ cũ trực tuyến muốn thương lượng giá thấp hơn.",
    "example": {
      "hanzi": "在夜市买东西一定要会砍价，不然很容易买贵。",
      "pinyin": "Zài yèshì mǎi dōngxi yídìng yào huì kǎnjià, bùrán hěn róngyì mǎi guì.",
      "meaningVi": "Mua đồ ở chợ đêm nhất định phải biết mặc cả, không thì rất dễ bị mua đắt."
    }
  },
  {
    "id": "life-025",
    "hanzi": "网购",
    "pinyin": "wǎnggòu",
    "meaningVi": "mua sắm trực tuyến",
    "pos": "Động từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Thói quen mua sắm hằng ngày của hầu hết người dân ở Trung Quốc, từ đồ dùng gia đình cho tới rau củ quả.",
    "example": {
      "hanzi": "现在网购太方便了，很多日用品都直接网上买。",
      "pinyin": "Xiànzài wǎnggòu tài fāngbiàn le, hěnduō rìyòngpǐn dōu zhíjiē wǎngshàng mǎi.",
      "meaningVi": "Bây giờ mua sắm trực tuyến tiện quá, nhiều đồ dùng hằng ngày đều mua thẳng trên mạng."
    }
  },
  {
    "id": "life-026",
    "hanzi": "购物车",
    "pinyin": "gòuwùchē",
    "meaningVi": "giỏ hàng",
    "pos": "Danh từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Chỉ cả xe đẩy hàng trong siêu thị lẫn mục giỏ hàng trên ứng dụng mua sắm nơi người dùng lưu đồ chờ săn khuyến mãi.",
    "example": {
      "hanzi": "我的购物车都塞满了，就等打折再买。",
      "pinyin": "Wǒ de gòuwùchē dōu sāimǎn le, jiù děng dǎzhé zài mǎi.",
      "meaningVi": "Giỏ hàng của tôi nhét đầy ắp rồi, chỉ đợi giảm giá nữa là mua thôi."
    }
  },
  {
    "id": "life-027",
    "hanzi": "发票",
    "pinyin": "fāpiào",
    "meaningVi": "hóa đơn thuế, hóa đơn đỏ",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Rất quan trọng khi đi công tác hoặc chi tiêu cho công ty để làm thủ tục thanh toán lại (报销); thường nói 开发票.",
    "example": {
      "hanzi": "您好，请帮我开一张电子发票。",
      "pinyin": "Nínhǎo, qǐng bāng wǒ kāi yì zhāng diànzǐ fāpiào.",
      "meaningVi": "Chào bạn, vui lòng xuất giúp tôi một tờ hóa đơn điện tử."
    }
  },
  {
    "id": "life-028",
    "hanzi": "会员卡",
    "pinyin": "huìyuánkǎ",
    "meaningVi": "thẻ thành viên",
    "pos": "Danh từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Nhân viên thu ngân ở siêu thị, tiệm cắt tóc hay quán cà phê rất hay hỏi khách có thẻ thành viên để tích điểm giảm giá không.",
    "example": {
      "hanzi": "请问您有我们店的会员卡吗？可以积分。",
      "pinyin": "Qǐngwèn nín yǒu wǒmen diàn de huìyuánkǎ ma? Kěyǐ jīfēn.",
      "meaningVi": "Xin hỏi quý khách có thẻ thành viên của tiệm chúng tôi không? Có thể tích điểm đấy ạ."
    }
  },
  {
    "id": "life-029",
    "hanzi": "二维码",
    "pinyin": "èrwéimǎ",
    "meaningVi": "mã hai chiều, mã vuông quét điện thoại",
    "pos": "Danh từ",
    "level": 1,
    "theme": "shopping-pay",
    "usageNoteVi": "Xuất hiện ở khắp nơi từ quầy thanh toán, xe buýt, nhà hàng cho đến danh thiếp cá nhân trên WeChat.",
    "example": {
      "hanzi": "你把收款二维码发给我，我马上转给你。",
      "pinyin": "Nǐ bǎ shōukuǎn èrwéimǎ fā gěi wǒ, wǒ mǎshàng zhuǎn gěi nǐ.",
      "meaningVi": "Bạn gửi mã nhận tiền cho tôi đi, tôi chuyển khoản cho bạn ngay."
    }
  },
  {
    "id": "life-030",
    "hanzi": "满减",
    "pinyin": "mǎnjiǎn",
    "meaningVi": "giảm giá khi đạt mức chi tiêu tối thiểu",
    "pos": "Danh từ",
    "level": 4,
    "theme": "shopping-pay",
    "usageNoteVi": "Hình thức khuyến mãi quen thuộc kiểu mua đủ mức nhất định sẽ được trừ thẳng tiền, rất hay thấy ở ứng dụng giao đồ ăn và các đợt khuyến mãi lớn.",
    "example": {
      "hanzi": "再凑十块钱就能参加满减活动了。",
      "pinyin": "Zài còu shí kuài qián jiù néng cānjiā mǎnjiǎn huódòng le.",
      "meaningVi": "Gom thêm mười tệ nữa là đủ điều kiện hưởng ưu đãi giảm theo hóa đơn rồi."
    }
  },
  {
    "id": "life-031",
    "hanzi": "没事儿",
    "pinyin": "méishìr",
    "meaningVi": "không sao đâu, không có gì",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Câu đáp cực kỳ tự nhiên và thân thiện khi ai đó xin lỗi hoặc cảm ơn, mang sắc thái nhẹ nhàng hơn 没关系.",
    "example": {
      "hanzi": "没事儿，迟到几分钟而已，我也刚到。",
      "pinyin": "Méishìr, chídào jǐ fēnzhōng éryǐ, wǒ yě gāng dào.",
      "meaningVi": "Không sao đâu, trễ có mấy phút thôi mà, tôi cũng mới tới."
    }
  },
  {
    "id": "life-032",
    "hanzi": "随便",
    "pinyin": "suíbiàn",
    "meaningVi": "tùy thôi, sao cũng được",
    "pos": "Tính từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Thường dùng khi không kén chọn món ăn hay địa điểm, nhưng cần nói giọng thoải mái để tránh nghe như thờ ơ.",
    "example": {
      "hanzi": "中午吃什么我都随便，你决定吧。",
      "pinyin": "Zhōngwǔ chī shénme wǒ dōu suíbiàn, nǐ juédìng ba.",
      "meaningVi": "Trưa nay ăn gì tôi cũng tùy thôi, bạn quyết định đi."
    }
  },
  {
    "id": "life-033",
    "hanzi": "算了",
    "pinyin": "suànle",
    "meaningVi": "thôi bỏ đi, thôi khỏi",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Dùng khi quyết định bỏ qua một việc gì đó vì thấy phiền, không đáng hoặc đổi ý vào phút chót.",
    "example": {
      "hanzi": "外面雨下太大了，算了，今天不出门了。",
      "pinyin": "Wàimiàn yǔ xià tài dà le, suànle, jīntiān bù chūmén le.",
      "meaningVi": "Ngoài trời mưa to quá, thôi bỏ đi, hôm nay không ra ngoài nữa."
    }
  },
  {
    "id": "life-034",
    "hanzi": "没问题",
    "pinyin": "méi wèntí",
    "meaningVi": "không thành vấn đề, được ngay",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Câu trả lời dứt khoát và tích cực để nhận lời giúp ai đó hoặc xác nhận mọi chuyện ổn thỏa.",
    "example": {
      "hanzi": "这事交给我吧，包在我身上，没问题！",
      "pinyin": "Zhè shì jiāo gěi wǒ ba, bāo zài wǒ shēnshàng, méi wèntí!",
      "meaningVi": "Việc này cứ giao cho tôi, tôi lo hết cho, không thành vấn đề!"
    }
  },
  {
    "id": "life-035",
    "hanzi": "辛苦了",
    "pinyin": "xīnkǔ le",
    "meaningVi": "vất vả cho bạn rồi",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Câu xã giao ấm áp rất hay dùng với đồng nghiệp, nhân viên giao hàng hoặc người vừa bỏ công giúp mình.",
    "example": {
      "hanzi": "这么晚还帮我改方案，真是辛苦了！",
      "pinyin": "Zhème wǎn hái bāng wǒ gǎi fāng'àn, zhēnshi xīnkǔ le!",
      "meaningVi": "Muộn thế này rồi mà còn giúp tôi sửa phương án, thật sự vất vả cho bạn quá!"
    }
  },
  {
    "id": "life-036",
    "hanzi": "麻烦你了",
    "pinyin": "máfan nǐ le",
    "meaningVi": "làm phiền bạn rồi",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Cách nhờ vả hoặc cảm ơn lịch sự, gần gũi khi nhờ người khác làm hộ một việc nhỏ.",
    "example": {
      "hanzi": "顺便帮我拿一下快递，麻烦你了！",
      "pinyin": "Shùnbiàn bāng wǒ ná yíxià kuàidì, máfan nǐ le!",
      "meaningVi": "Tiện đường lấy hộ tôi gói hàng với nhé, làm phiền bạn rồi!"
    }
  },
  {
    "id": "life-037",
    "hanzi": "拜托",
    "pinyin": "bàituō",
    "meaningVi": "làm ơn đi, nhờ bạn đấy",
    "pos": "Động từ",
    "level": 2,
    "theme": "daily-chat",
    "usageNoteVi": "Vừa dùng để khẩn khoản nhờ cậy bạn thân, vừa dùng làm tiếng cảm thán kiểu 'trời ơi làm ơn đi' khi thấy ai nói điều vô lý.",
    "example": {
      "hanzi": "拜托，这件事你千万别告诉别人。",
      "pinyin": "Bàituō, zhè jiàn shì nǐ qiānwàn bié gàosu biérén.",
      "meaningVi": "Làm ơn đấy, chuyện này cậu tuyệt đối đừng nói cho ai biết nhé."
    }
  },
  {
    "id": "life-038",
    "hanzi": "干嘛",
    "pinyin": "gànmá",
    "meaningVi": "làm gì thế, để làm gì",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "daily-chat",
    "usageNoteVi": "Khẩu ngữ cực kỳ quen thuộc giữa bạn bè, người nhà để hỏi đối phương đang làm gì hoặc sao lại làm vậy.",
    "example": {
      "hanzi": "你大晚上不睡觉，坐在这儿干嘛呢？",
      "pinyin": "Nǐ dà wǎnshang bú shuìjiào, zuò zài zhèr gànmá ne?",
      "meaningVi": "Đêm hôm khuya khoắt không đi ngủ, cậu ngồi ở đây làm gì thế?"
    }
  },
  {
    "id": "life-039",
    "hanzi": "怎么了",
    "pinyin": "zěnme le",
    "meaningVi": "sao thế, có chuyện gì vậy",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Câu hỏi quan tâm tức thì khi thấy ai đó có vẻ buồn, mệt hoặc vừa xảy ra tình huống bất thường.",
    "example": {
      "hanzi": "你看起来不太开心，发生什么事，怎么了？",
      "pinyin": "Nǐ kàn qǐlái bú tài kāixīn, fāshēng shénme shì, zěnme le?",
      "meaningVi": "Cậu trông có vẻ không vui lắm, xảy ra chuyện gì rồi, sao thế?"
    }
  },
  {
    "id": "life-040",
    "hanzi": "说不定",
    "pinyin": "shuōbudìng",
    "meaningVi": "biết đâu đấy, không chừng",
    "pos": "Phó từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Dùng trong hội thoại để đưa ra phỏng đoán hoặc khả năng có thể xảy ra nhưng chưa chắc chắn.",
    "example": {
      "hanzi": "多投几份简历，说不定下周就有面试机会。",
      "pinyin": "Duō tóu jǐ fèn jiǎnlì, shuōbudìng xiàzhōu jiù yǒu miànshì jīhuì.",
      "meaningVi": "Nộp thêm vài bộ hồ sơ đi, biết đâu tuần sau lại có cơ hội phỏng vấn."
    }
  },
  {
    "id": "life-041",
    "hanzi": "真的假的",
    "pinyin": "zhēnde jiǎde",
    "meaningVi": "thật hay đùa đấy",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Phản ứng cửa miệng khi nghe một tin gây bất ngờ hoặc khó tin từ bạn bè.",
    "example": {
      "hanzi": "真的假的？你居然抽中了一等奖！",
      "pinyin": "Zhēnde jiǎde? Nǐ jūrán chōuzhòng le yīděngjiǎng!",
      "meaningVi": "Thật hay đùa đấy? Cậu lại rút thăm trúng giải nhất luôn sao!"
    }
  },
  {
    "id": "life-042",
    "hanzi": "不好意思",
    "pinyin": "bù hǎoyìsi",
    "meaningVi": "ngại quá, xin lỗi cho hỏi",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Cụm từ đa năng nhất trong giao tiếp hằng ngày: dùng để xin lỗi nhẹ, mở lời nhờ giúp đỡ hoặc bày tỏ sự ngại ngùng.",
    "example": {
      "hanzi": "不好意思，请问洗手间在哪个方向？",
      "pinyin": "Bù hǎoyìsi, qǐngwèn xǐshǒujiān zài nǎge fāngxiàng?",
      "meaningVi": "Xin lỗi làm phiền chút, cho hỏi nhà vệ sinh ở hướng nào ạ?"
    }
  },
  {
    "id": "life-043",
    "hanzi": "慢走",
    "pinyin": "mànzǒu",
    "meaningVi": "đi cẩn thận nhé, tạm biệt (chủ tiễn khách)",
    "pos": "Động từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Chủ nhà hoặc nhân viên cửa hàng thường nói câu này khi tiễn khách ra về để thể hiện sự chu đáo, lịch sự.",
    "example": {
      "hanzi": "感谢光临，外面路滑，您慢走啊！",
      "pinyin": "Gǎnxiè guānglín, wàimiàn lù huá, nín mànzǒu a!",
      "meaningVi": "Cảm ơn quý khách đã ghé thăm, ngoài đường trơn đấy, anh chị đi cẩn thận nhé!"
    }
  },
  {
    "id": "life-044",
    "hanzi": "一会儿见",
    "pinyin": "yíhuìr jiàn",
    "meaningVi": "lát nữa gặp nhé",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Rất hay dùng để kết thúc tin nhắn hay cuộc gọi khi hai người sắp gặp nhau trong ít phút hoặc vài tiếng tới.",
    "example": {
      "hanzi": "我已经出门了，大概二十分钟到，一会儿见！",
      "pinyin": "Wǒ yǐjīng chūmén le, dàgài èrshí fēnzhōng dào, yíhuìr jiàn!",
      "meaningVi": "Mình ra khỏi nhà rồi, khoảng hai mươi phút nữa tới, lát nữa gặp nhé!"
    }
  },
  {
    "id": "life-045",
    "hanzi": "回头聊",
    "pinyin": "huítóu liáo",
    "meaningVi": "để lúc khác nói tiếp nhé",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Cách kết thúc cuộc trò chuyện tự nhiên khi đang bận đột xuất và hẹn sẽ trò chuyện lại sau.",
    "example": {
      "hanzi": "我这边马上要开会了，先忙，回头聊！",
      "pinyin": "Wǒ zhèbiān mǎshàng yào kāihuì le, xiān máng, huítóu liáo!",
      "meaningVi": "Bên mình sắp vào họp ngay rồi, bận trước nhé, để lúc khác nói tiếp!"
    }
  },
  {
    "id": "life-046",
    "hanzi": "打卡",
    "pinyin": "dǎkǎ",
    "meaningVi": "chấm công; điểm danh, ghé chụp ảnh lưu niệm",
    "pos": "Động từ",
    "level": 2,
    "theme": "work-study",
    "usageNoteVi": "Nghĩa gốc là chấm công đi làm, nhưng giới trẻ còn dùng để chỉ việc duy trì thói quen học tập hay ghé chụp ảnh ở quán nổi tiếng.",
    "example": {
      "hanzi": "今天差点迟到，幸好赶在最后一分钟打卡成功。",
      "pinyin": "Jīntiān chàdiǎn chídào, xìnghǎo gǎn zài zuìhòu yì fēnzhōng dǎkǎ chénggōng.",
      "meaningVi": "Hôm nay suýt nữa đi muộn, may mà kịp chấm công vào phút cuối cùng."
    }
  },
  {
    "id": "life-047",
    "hanzi": "请假",
    "pinyin": "qǐngjià",
    "meaningVi": "xin nghỉ phép",
    "pos": "Động từ",
    "level": 1,
    "theme": "work-study",
    "usageNoteVi": "Dùng ở cả trường học lẫn công sở khi cần xin nghỉ ốm (请病假) hoặc nghỉ việc riêng (请事假).",
    "example": {
      "hanzi": "我明天家里有点事，想跟经理请假半天。",
      "pinyin": "Wǒ míngtiān jiālǐ yǒudiǎn shì, xiǎng gēn jīnglǐ qǐngjià bàntiān.",
      "meaningVi": "Ngày mai nhà tôi có chút việc, tôi muốn xin quản lý nghỉ nửa ngày."
    }
  },
  {
    "id": "life-048",
    "hanzi": "老板",
    "pinyin": "lǎobǎn",
    "meaningVi": "sếp, ông chủ, bà chủ",
    "pos": "Danh từ",
    "level": 1,
    "theme": "work-study",
    "usageNoteVi": "Không chỉ gọi sếp ở công ty mà còn là cách xưng hô cực phổ biến với chủ quán ăn, cửa hàng tạp hóa hay khách mua hàng.",
    "example": {
      "hanzi": "我们老板人挺好的，平时不太催大家加班。",
      "pinyin": "Wǒmen lǎobǎn rén tǐng hǎo de, píngshí bú tài cuī dàjiā jiābān.",
      "meaningVi": "Sếp của chúng tôi tính tốt lắm, bình thường ít khi giục mọi người tăng ca."
    }
  },
  {
    "id": "life-049",
    "hanzi": "实习",
    "pinyin": "shíxí",
    "meaningVi": "thực tập",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Sinh viên đại học năm ba, năm tư thường đi thực tập tại công ty để tích lũy kinh nghiệm trước khi tốt nghiệp.",
    "example": {
      "hanzi": "他暑假在一家互联网公司实习了两个月。",
      "pinyin": "Tā shǔjià zài yì jiā hùliánwǎng gōngsī shíxí le liǎng ge yuè.",
      "meaningVi": "Kỳ nghỉ hè cậu ấy đã thực tập hai tháng ở một công ty công nghệ."
    }
  },
  {
    "id": "life-050",
    "hanzi": "简历",
    "pinyin": "jiǎnlì",
    "meaningVi": "sơ yếu lý lịch xin việc, hồ sơ ứng tuyển",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Thường kết hợp với động từ 投 (nộp hồ sơ: 投简历) hoặc 改 (chỉnh sửa hồ sơ: 改简历) khi tìm việc.",
    "example": {
      "hanzi": "找工作前记得把简历上的项目经历写清楚。",
      "pinyin": "Zhǎo gōngzuò qián jìde bǎ jiǎnlì shàng de xiàngmù jīnglì xiě qīngchu.",
      "meaningVi": "Trước khi tìm việc nhớ viết rõ kinh nghiệm dự án trong hồ sơ ứng tuyển nhé."
    }
  },
  {
    "id": "life-051",
    "hanzi": "效率",
    "pinyin": "xiàolǜ",
    "meaningVi": "hiệu suất, hiệu quả làm việc",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Từ quen thuộc nơi công sở và học tập, thường đi với 高 (hiệu suất cao) hoặc 低 (hiệu suất thấp).",
    "example": {
      "hanzi": "早上头脑最清醒，学习效率特别高。",
      "pinyin": "Zǎoshang tóunǎo zuì qīngxǐng, xuéxí xiàolǜ tèbié gāo.",
      "meaningVi": "Buổi sáng đầu óc tỉnh táo nhất, hiệu suất học tập cao hẳn."
    }
  },
  {
    "id": "life-052",
    "hanzi": "熬夜",
    "pinyin": "áoyè",
    "meaningVi": "thức khuya",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Dùng hằng ngày khi thức muộn làm bài, chạy kịp hạn chót hoặc lướt điện thoại; thường đi kèm lời khuyên 别熬夜.",
    "example": {
      "hanzi": "最近天天熬夜赶报告，黑眼圈都出来了。",
      "pinyin": "Zuìjìn tiāntiān áoyè gǎn bàogào, hēiyǎnquān dōu chūlái le.",
      "meaningVi": "Dạo này ngày nào cũng thức khuya chạy báo cáo, quầng thâm mắt hiện rõ cả rồi."
    }
  },
  {
    "id": "life-053",
    "hanzi": "挂科",
    "pinyin": "guàkē",
    "meaningVi": "rớt môn, thi trượt môn học",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Khẩu ngữ quen thuộc nhất của sinh viên đại học khi nói về việc thi cuối kỳ không đạt điểm qua môn.",
    "example": {
      "hanzi": "这门高数太难了，我好怕期末会挂科。",
      "pinyin": "Zhè mén gāoshù tài nán le, wǒ hǎo pà qīmò huì guàkē.",
      "meaningVi": "Môn toán cao cấp này khó quá, mình sợ cuối kỳ bị rớt môn mất."
    }
  },
  {
    "id": "life-054",
    "hanzi": "拖延症",
    "pinyin": "tuōyánzhèng",
    "meaningVi": "bệnh trì hoãn, thói quen hay nước đến chân mới nhảy",
    "pos": "Danh từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Cách nói vui tự trêu bản thân khi cứ lần lữa chưa chịu bắt tay vào làm việc dù đã gần hạn chót.",
    "example": {
      "hanzi": "我的拖延症又犯了，作业拖到周日晚上才写。",
      "pinyin": "Wǒ de tuōyánzhèng yòu fàn le, zuòyè tuō dào zhōurì wǎnshang cái xiě.",
      "meaningVi": "Bệnh trì hoãn của tôi lại tái phát rồi, bài tập cứ để tới tối chủ nhật mới chịu làm."
    }
  },
  {
    "id": "life-055",
    "hanzi": "摸鱼",
    "pinyin": "mōyú",
    "meaningVi": "làm việc riêng, lười biếng trong giờ làm",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Từ lóng công sở cực kỳ phổ biến, chỉ việc tranh thủ lướt mạng, nhắn tin hay nghỉ xả hơi khi đang trong giờ làm việc.",
    "example": {
      "hanzi": "下午活儿都干完了，我在工位上稍微摸鱼一会儿。",
      "pinyin": "Xiàwǔ huór dōu gànwán le, wǒ zài gōngwèi shàng shāowēi mōyú yíhuìr.",
      "meaningVi": "Chiều nay làm xong hết việc rồi, tôi ngồi tại bàn tranh thủ lười một lát."
    }
  },
  {
    "id": "life-056",
    "hanzi": "出差",
    "pinyin": "chūchāi",
    "meaningVi": "đi công tác",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Chú ý phát âm 差 là chāi (không phải chà); dùng khi công ty cử đi tỉnh hoặc nước khác xử lý công việc.",
    "example": {
      "hanzi": "下周我要去上海出差三天，顺便见几个客户。",
      "pinyin": "Xiàzhōu wǒ yào qù Shànghǎi chūchāi sāntiān, shùnbiàn jiàn jǐ ge kèhù.",
      "meaningVi": "Tuần sau tôi phải đi Thượng Hải công tác ba ngày, tiện thể gặp vài khách hàng."
    }
  },
  {
    "id": "life-057",
    "hanzi": "调休",
    "pinyin": "tiáoxiū",
    "meaningVi": "nghỉ bù, đổi ngày nghỉ",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Rất quen thuộc ở Trung Quốc khi tăng ca cuối tuần được đổi sang nghỉ bù ngày thường, hoặc lịch nghỉ lễ dồn ngày rồi làm bù vào cuối tuần.",
    "example": {
      "hanzi": "周末加了两天班，下个月可以申请调休。",
      "pinyin": "Zhōumò jiā le liǎngtiān bān, xià ge yuè kěyǐ shēnqǐng tiáoxiū.",
      "meaningVi": "Cuối tuần tăng ca hai ngày rồi, tháng sau có thể xin nghỉ bù."
    }
  },
  {
    "id": "life-058",
    "hanzi": "跳槽",
    "pinyin": "tiàocáo",
    "meaningVi": "nhảy việc, đổi công ty",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Khẩu ngữ thông dụng khi nói về việc rời công ty hiện tại để chuyển sang nơi làm việc khác có đãi ngộ tốt hơn.",
    "example": {
      "hanzi": "他在原公司干了三年，今年打算跳槽换个环境。",
      "pinyin": "Tā zài yuán gōngsī gàn le sānnián, jīnnián dǎsuàn tiàocáo huàn ge huánjìng.",
      "meaningVi": "Anh ấy làm ở công ty cũ ba năm rồi, năm nay định nhảy việc đổi môi trường."
    }
  },
  {
    "id": "life-059",
    "hanzi": "加薪",
    "pinyin": "jiāxīn",
    "meaningVi": "tăng lương",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Thường đi cùng 升职 thành cụm 升职加薪 (thăng chức tăng lương), là lời chúc công việc rất được lòng dân công sở.",
    "example": {
      "hanzi": "你今年业绩这么好，年底肯定能加薪。",
      "pinyin": "Nǐ jīnnián yèjì zhème hǎo, niándǐ kěndìng néng jiāxīn.",
      "meaningVi": "Thành tích năm nay của cậu tốt thế này, cuối năm chắc chắn được tăng lương."
    }
  },
  {
    "id": "life-060",
    "hanzi": "通宵",
    "pinyin": "tōngxiāo",
    "meaningVi": "thức trắng đêm, xuyên đêm",
    "pos": "Phó từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Mức độ nặng hơn 熬夜, chỉ việc thức suốt từ tối cho đến sáng hôm sau không ngủ để học bài, làm dự án hay chơi trò chơi.",
    "example": {
      "hanzi": "为了准备明天的答辩，他直接通宵改完了论文。",
      "pinyin": "Wèile zhǔnbèi míngtiān de dábiàn, tā zhíjiē tōngxiāo gǎiwán le lùnwén.",
      "meaningVi": "Để chuẩn bị cho buổi bảo vệ ngày mai, cậu ấy thức trắng đêm sửa xong luôn luận văn."
    }
  },
  {
    "id": "life-061",
    "hanzi": "打车",
    "pinyin": "dǎchē",
    "meaningVi": "bắt taxi, gọi xe công nghệ",
    "pos": "Động từ",
    "level": 1,
    "theme": "travel-commute",
    "usageNoteVi": "Bao gồm cả vẫy xe ngoài đường lẫn đặt xe qua ứng dụng như Didi hay Gaode.",
    "example": {
      "hanzi": "天太晚了，公交车停运了，我们打车回去吧。",
      "pinyin": "Tiān tài wǎn le, gōngjiāochē tíngyùn le, wǒmen dǎchē huíqù ba.",
      "meaningVi": "Trời muộn quá rồi, xe buýt ngừng chạy rồi, tụi mình gọi xe về đi."
    }
  },
  {
    "id": "life-062",
    "hanzi": "拼车",
    "pinyin": "pīnchē",
    "meaningVi": "đi chung xe",
    "pos": "Động từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Tùy chọn phổ biến trên ứng dụng gọi xe để ghép chuyến với người cùng tuyến đường nhằm tiết kiệm chi phí.",
    "example": {
      "hanzi": "如果不赶时间的话，选拼车会便宜不少。",
      "pinyin": "Rúguǒ bù gǎn shíjiān de huà, xuǎn pīnchē huì piányi bùshǎo.",
      "meaningVi": "Nếu không vội thời gian thì chọn đi chung xe sẽ rẻ hơn kha khá đấy."
    }
  },
  {
    "id": "life-063",
    "hanzi": "导航",
    "pinyin": "dǎoháng",
    "meaningVi": "dẫn đường, bản đồ chỉ đường",
    "pos": "Danh từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Dùng như danh từ hoặc động từ khi bật ứng dụng bản đồ trên điện thoại để dò đường đi bộ hay lái xe.",
    "example": {
      "hanzi": "我不认识这边的路，还是跟着导航走吧。",
      "pinyin": "Wǒ bú rènshi zhèbiān de lù, háishi gēnzhe dǎoháng zǒu ba.",
      "meaningVi": "Tôi không rành đường bên này, cứ đi theo chỉ dẫn bản đồ vậy."
    }
  },
  {
    "id": "life-064",
    "hanzi": "堵车",
    "pinyin": "dǔchē",
    "meaningVi": "tắc đường, kẹt xe",
    "pos": "Động từ",
    "level": 1,
    "theme": "travel-commute",
    "usageNoteVi": "Câu giải thích quen thuộc nhất vào giờ cao điểm sáng và tối ở các thành phố lớn.",
    "example": {
      "hanzi": "早高峰路上太堵车了，坐地铁反而更快。",
      "pinyin": "Zǎo gāofēng lùshàng tài dǔchē le, zuò dìtiě fǎn'ér gèng kuài.",
      "meaningVi": "Giờ cao điểm buổi sáng đường tắc quá, đi tàu điện ngầm ngược lại còn nhanh hơn."
    }
  },
  {
    "id": "life-065",
    "hanzi": "地铁站",
    "pinyin": "dìtiězhàn",
    "meaningVi": "ga tàu điện ngầm",
    "pos": "Danh từ",
    "level": 1,
    "theme": "travel-commute",
    "usageNoteVi": "Mốc chỉ đường và điểm hẹn quen thuộc nhất khi sống hoặc du lịch ở các đô thị Trung Quốc.",
    "example": {
      "hanzi": "从这里走到最近的地铁站大概只要五分钟。",
      "pinyin": "Cóng zhèlǐ zǒudào zuìjìn de dìtiězhàn dàgài zhǐyào wǔ fēnzhōng.",
      "meaningVi": "Từ đây đi bộ tới ga tàu điện ngầm gần nhất chỉ mất khoảng năm phút thôi."
    }
  },
  {
    "id": "life-066",
    "hanzi": "换乘",
    "pinyin": "huànchéng",
    "meaningVi": "chuyển tuyến, đổi chuyến",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Nghe thấy liên tục trên loa phát thanh tàu điện ngầm hoặc bảng chỉ dẫn khi cần chuyển từ tuyến này sang tuyến khác.",
    "example": {
      "hanzi": "坐到人民广场站下车，再换乘二号线。",
      "pinyin": "Zuòdào Rénmín Guǎngchǎng zhàn xiàchē, zài huànchéng èrhàoxiàn.",
      "meaningVi": "Đi tới ga Quảng trường Nhân dân thì xuống, rồi chuyển sang tuyến số hai."
    }
  },
  {
    "id": "life-067",
    "hanzi": "高铁",
    "pinyin": "gāotiě",
    "meaningVi": "tàu cao tốc",
    "pos": "Danh từ",
    "level": 1,
    "theme": "travel-commute",
    "usageNoteVi": "Phương tiện di chuyển liên tỉnh được ưa chuộng nhất tại Trung Quốc vì nhanh, đúng giờ và tiện lợi.",
    "example": {
      "hanzi": "坐高铁去杭州非常方便，不到一小时就到了。",
      "pinyin": "Zuò gāotiě qù Hángzhōu fēicháng fāngbiàn, búdào yì xiǎoshí jiù dào le.",
      "meaningVi": "Đi tàu cao tốc tới Hàng Châu tiện lắm, chưa đầy một tiếng là tới nơi."
    }
  },
  {
    "id": "life-068",
    "hanzi": "刷卡",
    "pinyin": "shuākǎ",
    "meaningVi": "quẹt thẻ",
    "pos": "Động từ",
    "level": 1,
    "theme": "travel-commute",
    "usageNoteVi": "Dùng khi quẹt thẻ giao thông đi tàu xe, quẹt thẻ vào cửa công ty hay quẹt thẻ ngân hàng thanh toán.",
    "example": {
      "hanzi": "上公交车的时候可以直接刷卡，也可以刷手机。",
      "pinyin": "Shàng gōngjiāochē de shíhou kěyǐ zhíjiē shuākǎ, yě kěyǐ shuā shǒujī.",
      "meaningVi": "Lúc lên xe buýt có thể quẹt thẻ trực tiếp hoặc quẹt bằng điện thoại đều được."
    }
  },
  {
    "id": "life-069",
    "hanzi": "充电宝",
    "pinyin": "chōngdiànbǎo",
    "meaningVi": "sạc dự phòng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Vật bất ly thân khi ra đường; ở quán ăn, trung tâm thương mại Trung Quốc còn có rất nhiều trạm cho thuê sạc dự phòng (共享充电宝).",
    "example": {
      "hanzi": "手机快没电了，赶紧找个地方租个充电宝吧。",
      "pinyin": "Shǒujī kuài méidiàn le, gǎnjǐn zhǎo ge dìfang zū ge chōngdiànbǎo ba.",
      "meaningVi": "Điện thoại sắp hết pin rồi, mau tìm chỗ thuê cục sạc dự phòng đi."
    }
  },
  {
    "id": "life-070",
    "hanzi": "民宿",
    "pinyin": "mínsù",
    "meaningVi": "nhà nghỉ địa phương, nhà dân cho khách du lịch thuê",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Rất được du khách trẻ ưa chuộng khi đi du lịch ở các thị trấn cổ hoặc vùng ngoại ô nhờ phong cách ấm cúng, chụp ảnh đẹp.",
    "example": {
      "hanzi": "我们这次去大理订了一家能看到洱海的民宿。",
      "pinyin": "Wǒmen zhècì qù Dàlǐ dìng le yì jiā néng kàndào Ěrhǎi de mínsù.",
      "meaningVi": "Chuyến này đi Đại Lý tụi mình đặt một căn nhà nghỉ địa phương nhìn thẳng ra hồ Nhĩ Hải."
    }
  },
  {
    "id": "life-071",
    "hanzi": "攻略",
    "pinyin": "gōnglüè",
    "meaningVi": "cẩm nang hướng dẫn, kinh nghiệm du lịch",
    "pos": "Danh từ",
    "level": 4,
    "theme": "travel-commute",
    "usageNoteVi": "Trước mỗi chuyến đi, người Trung Quốc rất hay lên Xiaohongshu tìm 旅游攻略 (lịch trình, quán ăn, mẹo đi lại).",
    "example": {
      "hanzi": "出发前我提前做了一份详细的美食攻略。",
      "pinyin": "Chūfā qián wǒ tíqián zuò le yí fèn xiángxì de měishí gōnglüè.",
      "meaningVi": "Trước khi khởi hành tôi đã chuẩn bị sẵn một bản cẩm nang ẩm thực chi tiết."
    }
  },
  {
    "id": "life-072",
    "hanzi": "打卡地",
    "pinyin": "dǎkǎdì",
    "meaningVi": "địa điểm chụp ảnh nổi tiếng, điểm phải ghé",
    "pos": "Danh từ",
    "level": 4,
    "theme": "travel-commute",
    "usageNoteVi": "Chỉ những góc phố, quán cà phê hay danh thắng đang gây sốt trên mạng mà khách du lịch thường tìm đến chụp ảnh.",
    "example": {
      "hanzi": "这条老街最近成了热门的网红打卡地。",
      "pinyin": "Zhè tiáo lǎojiē zuìjìn chéng le rèmén de wǎnghóng dǎkǎdì.",
      "meaningVi": "Con phố cổ này dạo gần đây trở thành điểm chụp ảnh cực kỳ nổi tiếng trên mạng."
    }
  },
  {
    "id": "life-073",
    "hanzi": "赶时间",
    "pinyin": "gǎn shíjiān",
    "meaningVi": "vội vàng, gấp gáp thời gian",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Thường dùng để giải thích với tài xế, nhân viên quán hoặc bạn bè khi mình đang rất gấp sợ trễ giờ.",
    "example": {
      "hanzi": "师傅，我有点赶时间，麻烦稍微开快一点。",
      "pinyin": "Shīfu, wǒ yǒudiǎn gǎn shíjiān, máfan shāowēi kāi kuài yìdiǎn.",
      "meaningVi": "Bác tài ơi, tôi hơi gấp thời gian chút, phiền bác chạy nhanh hơn xíu nhé."
    }
  },
  {
    "id": "life-074",
    "hanzi": "晚点",
    "pinyin": "wǎndiǎn",
    "meaningVi": "trễ chuyến, chậm giờ (tàu, máy bay)",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Thuật ngữ chuyên dùng cho tàu hỏa, tàu cao tốc hoặc chuyến bay bị lùi giờ so với lịch trình ban đầu.",
    "example": {
      "hanzi": "因为天气原因，这趟航班晚点了半个小时。",
      "pinyin": "Yīnwèi tiānqì yuányīn, zhè tàng hángbān wǎndiǎn le bàn ge xiǎoshí.",
      "meaningVi": "Do thời tiết nên chuyến bay này bị trễ nửa tiếng đồng hồ."
    }
  },
  {
    "id": "life-075",
    "hanzi": "检票",
    "pinyin": "jiǎnpiào",
    "meaningVi": "soát vé",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Cụm từ quen thuộc ở ga tàu cao tốc, rạp chiếu phim hay khu du lịch; thường nghe thông báo 开始检票 (bắt đầu soát vé).",
    "example": {
      "hanzi": "快去排队吧，二号检票口已经开始检票了。",
      "pinyin": "Kuài qù páiduì ba, èrhào jiǎnpiàokǒu yǐjīng kāishǐ jiǎnpiào le.",
      "meaningVi": "Mau đi xếp hàng đi, cổng soát vé số hai đã bắt đầu soát vé rồi đấy."
    }
  },
  {
    "id": "life-076",
    "hanzi": "加微信",
    "pinyin": "jiā Wēixìn",
    "meaningVi": "kết bạn WeChat",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "tech-social",
    "usageNoteVi": "Cách trao đổi thông tin liên lạc phổ biến nhất khi mới quen bạn mới, đối tác hay nhân viên bán hàng thay cho xin số điện thoại.",
    "example": {
      "hanzi": "我们加微信吧，有事随时联系。",
      "pinyin": "Wǒmen jiā Wēixìn ba, yǒushì suíshí liánxì.",
      "meaningVi": "Chúng mình kết bạn WeChat đi, có việc gì cứ liên lạc bất cứ lúc nào."
    }
  },
  {
    "id": "life-077",
    "hanzi": "朋友圈",
    "pinyin": "péngyouquān",
    "meaningVi": "nhật ký bạn bè trên WeChat",
    "pos": "Danh từ",
    "level": 1,
    "theme": "tech-social",
    "usageNoteVi": "Nơi đăng ảnh và cập nhật cuộc sống trên WeChat; thường đi với 发 (đăng bài) hoặc 刷 (lướt xem).",
    "example": {
      "hanzi": "我刚才刷朋友圈，看到你去海边旅游了！",
      "pinyin": "Wǒ gāngcái shuā péngyouquān, kàndào nǐ qù hǎibiān lǚyóu le!",
      "meaningVi": "Nãy mình lướt nhật ký WeChat, thấy cậu đi du lịch biển đấy!"
    }
  },
  {
    "id": "life-078",
    "hanzi": "发消息",
    "pinyin": "fā xiāoxi",
    "meaningVi": "nhắn tin, gửi tin nhắn",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "tech-social",
    "usageNoteVi": "Cụm từ tự nhiên nhất khi nói về nhắn tin qua ứng dụng mạng, thay thế gần như hoàn toàn cho 发短信 (gửi tin nhắn điện thoại).",
    "example": {
      "hanzi": "到了酒店记得给我发消息报个平安。",
      "pinyin": "Dào le jiǔdiàn jìde gěi wǒ fā xiāoxi bào ge píng'ān.",
      "meaningVi": "Tới khách sạn nhớ nhắn tin cho mình biết đã đến nơi an toàn nhé."
    }
  },
  {
    "id": "life-079",
    "hanzi": "语音",
    "pinyin": "yǔyīn",
    "meaningVi": "tin nhắn thoại, giọng nói",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Người Trung Quốc rất hay gửi tin nhắn thoại trên WeChat (发语音), nhưng trong công việc đôi khi nên ưu tiên nhắn chữ cho tiện đọc.",
    "example": {
      "hanzi": "我现在在开会，不太方便听语音，发文字吧。",
      "pinyin": "Wǒ xiànzài zài kāihuì, bú tài fāngbiàn tīng yǔyīn, fā wénzì ba.",
      "meaningVi": "Bây giờ tôi đang họp, không tiện nghe tin nhắn thoại, nhắn chữ đi nhé."
    }
  },
  {
    "id": "life-080",
    "hanzi": "视频通话",
    "pinyin": "shìpín tōnghuà",
    "meaningVi": "gọi hình ảnh trực tuyến",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Rất hay dùng khi gọi về cho gia đình, người yêu ở xa hoặc trao đổi công việc cần nhìn mặt nhau.",
    "example": {
      "hanzi": "我每周都会跟爸妈打一次视频通话。",
      "pinyin": "Wǒ měizhōu dōu huì gēn bàmā dǎ yí cì shìpín tōnghuà.",
      "meaningVi": "Tuần nào tôi cũng gọi hình ảnh trò chuyện với bố mẹ một lần."
    }
  },
  {
    "id": "life-081",
    "hanzi": "流量",
    "pinyin": "liúliàng",
    "meaningVi": "dung lượng mạng di động; lưu lượng truy cập",
    "pos": "Danh từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Trong đời sống hằng ngày thường chỉ dữ liệu mạng di động trên điện thoại, ngoài ra còn dùng để chỉ độ thu hút lượt xem trên mạng.",
    "example": {
      "hanzi": "我这个月手机流量快用完了，得连一下无线网。",
      "pinyin": "Wǒ zhège yuè shǒujī liúliàng kuài yòngwán le, děi lián yíxià wúxiànwǎng.",
      "meaningVi": "Tháng này dung lượng mạng di động của tôi sắp hết rồi, phải kết nối mạng không dây thôi."
    }
  },
  {
    "id": "life-082",
    "hanzi": "无线网",
    "pinyin": "wúxiànwǎng",
    "meaningVi": "mạng không dây",
    "pos": "Danh từ",
    "level": 1,
    "theme": "tech-social",
    "usageNoteVi": "Khi vào quán cà phê hay khách sạn, bạn có thể hỏi mật khẩu mạng không dây bằng cụm 无线网密码是多少.",
    "example": {
      "hanzi": "你好，请问你们店里的无线网密码是多少？",
      "pinyin": "Nǐ hǎo, qǐngwèn nǐmen diànlǐ de wúxiànwǎng mìmǎ shì duōshao?",
      "meaningVi": "Chào bạn, cho hỏi mật khẩu mạng không dây của quán là gì vậy?"
    }
  },
  {
    "id": "life-083",
    "hanzi": "截图",
    "pinyin": "jiétú",
    "meaningVi": "chụp ảnh màn hình",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Dùng như cả động từ lẫn danh từ khi muốn lưu lại thông tin vé, đơn hàng, tin nhắn hoặc lỗi phần mềm để gửi người khác xem.",
    "example": {
      "hanzi": "你把订单页面截图发给我，我帮你核对一下。",
      "pinyin": "Nǐ bǎ dìngdān yèmiàn jiétú fā gěi wǒ, wǒ bāng nǐ héduì yíxià.",
      "meaningVi": "Bạn chụp ảnh màn hình trang đơn hàng gửi tôi, tôi đối chiếu giúp bạn."
    }
  },
  {
    "id": "life-084",
    "hanzi": "点赞",
    "pinyin": "diǎnzàn",
    "meaningVi": "thả thích, bấm thích",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Hành động tương tác cơ bản trên mọi mạng xã hội Trung Quốc, cũng hay dùng trong văn nói để khen ngợi ai đó rất giỏi.",
    "example": {
      "hanzi": "她发的那组旅行照片特别好看，我马上给她点赞了。",
      "pinyin": "Tā fā de nà zǔ lǚxíng zhàopiàn tèbié hǎokàn, wǒ mǎshàng gěi tā diǎnzàn le.",
      "meaningVi": "Bộ ảnh du lịch cô ấy đăng đẹp quá trời, mình bấm thích ngay lập tức."
    }
  },
  {
    "id": "life-085",
    "hanzi": "评论",
    "pinyin": "pínglùn",
    "meaningVi": "bình luận",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Vừa chỉ hành động để lại nhận xét dưới bài đăng, vừa chỉ phần nội dung bình luận (评论区 là khu vực bình luận).",
    "example": {
      "hanzi": "这条视频下面的评论区比视频本身还搞笑。",
      "pinyin": "Zhè tiáo shìpín xiàmiàn de pínglùnqū bǐ shìpín běnshēn hái gǎoxiào.",
      "meaningVi": "Phần bình luận dưới đoạn phim này còn hài hước hơn cả nội dung chính nữa."
    }
  },
  {
    "id": "life-086",
    "hanzi": "转发",
    "pinyin": "zhuǎnfā",
    "meaningVi": "chuyển tiếp, chia sẻ lại bài đăng",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Dùng khi gửi tiếp tin nhắn, tài liệu cho đồng nghiệp trên WeChat hoặc chia sẻ lại bài viết hay lên trang cá nhân.",
    "example": {
      "hanzi": "这个通知很重要，麻烦大家转发到部门群里。",
      "pinyin": "Zhège tōngzhī hěn zhòngyào, máfan dàjiā zhuǎnfā dào bùmén qún lǐ.",
      "meaningVi": "Thông báo này rất quan trọng, nhờ mọi người chuyển tiếp vào nhóm phòng ban nhé."
    }
  },
  {
    "id": "life-087",
    "hanzi": "网红",
    "pinyin": "wǎnghóng",
    "meaningVi": "người nổi tiếng trên mạng, điểm gây sốt trên mạng",
    "pos": "Danh từ",
    "level": 4,
    "theme": "tech-social",
    "usageNoteVi": "Viết tắt của 网络红人; ngoài chỉ người nổi tiếng trên mạng còn dùng làm định ngữ cho quán ăn hay món đồ đang thịnh hành (网红店).",
    "example": {
      "hanzi": "那家网红奶茶店门口每天都排着长队。",
      "pinyin": "Nà jiā wǎnghóng nǎichádiàn ménkǒu měitiān dōu páizhe chángduì.",
      "meaningVi": "Trước cửa tiệm trà sữa nổi tiếng trên mạng đó ngày nào cũng xếp hàng dài."
    }
  },
  {
    "id": "life-088",
    "hanzi": "直播",
    "pinyin": "zhíbō",
    "meaningVi": "phát sóng trực tiếp",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Cực kỳ thịnh hành tại Trung Quốc không chỉ để xem bóng đá hay trò chuyện mà đặc biệt là phát trực tiếp bán hàng (直播带货).",
    "example": {
      "hanzi": "她最近喜欢在晚上看直播顺便买点零食。",
      "pinyin": "Tā zuìjìn xǐhuan zài wǎnshang kàn zhíbō shùnbiàn mǎi diǎn língshí.",
      "meaningVi": "Dạo này tối nào cô ấy cũng thích xem phát trực tiếp rồi tiện tay mua ít đồ ăn vặt."
    }
  },
  {
    "id": "life-089",
    "hanzi": "表情包",
    "pinyin": "biǎoqíngbāo",
    "meaningVi": "bộ ảnh chế, nhãn dán biểu cảm",
    "pos": "Danh từ",
    "level": 4,
    "theme": "tech-social",
    "usageNoteVi": "Linh hồn của các cuộc tán gẫu trên WeChat; người Trung Quốc rất thích sưu tầm ảnh chế hài hước để gửi thay lời nói.",
    "example": {
      "hanzi": "你收藏的这些表情包也太可爱了，发我几个！",
      "pinyin": "Nǐ shōucáng de zhèxiē biǎoqíngbāo yě tài kě'ài le, fā wǒ jǐ ge!",
      "meaningVi": "Mấy cái nhãn dán biểu cảm cậu lưu dễ thương quá đi, gửi cho mình vài cái với!"
    }
  },
  {
    "id": "life-090",
    "hanzi": "群聊",
    "pinyin": "qúnliáo",
    "meaningVi": "nhóm trò chuyện",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Dùng để chỉ các nhóm nhắn tin gia đình, bạn bè, lớp học hay công việc trên WeChat.",
    "example": {
      "hanzi": "我拉个群聊，大家直接在里面商量聚会时间吧。",
      "pinyin": "Wǒ lā ge qúnliáo, dàjiā zhíjiē zài lǐmiàn shāngliang jùhuì shíjiān ba.",
      "meaningVi": "Để mình lập một nhóm trò chuyện, mọi người bàn luôn giờ tụ tập trong đó nhé."
    }
  },
  {
    "id": "life-091",
    "hanzi": "加油",
    "pinyin": "jiāyóu",
    "meaningVi": "cố lên",
    "pos": "Thán từ",
    "level": 1,
    "theme": "emotions-slang",
    "usageNoteVi": "Câu cổ vũ tinh thần phổ biến nhất khi bạn bè chuẩn bị thi cử, phỏng vấn, thi đấu hoặc đang trải qua giai đoạn vất vả.",
    "example": {
      "hanzi": "明天就要面试了，放轻松，祝你顺利，加油！",
      "pinyin": "Míngtiān jiù yào miànshì le, fàng qīngsōng, zhù nǐ shùnlì, jiāyóu!",
      "meaningVi": "Ngày mai phỏng vấn rồi, cứ thoải mái lên nhé, chúc cậu thuận lợi, cố lên!"
    }
  },
  {
    "id": "life-092",
    "hanzi": "太棒了",
    "pinyin": "tài bàng le",
    "meaningVi": "tuyệt vời quá, quá đỉnh",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "emotions-slang",
    "usageNoteVi": "Lời khen giàu năng lượng tích cực khi nghe tin vui, nhìn thấy thành quả tốt hoặc thưởng thức điều gì đó ưng ý.",
    "example": {
      "hanzi": "听说你拿到心仪公司的录用通知了，太棒了！",
      "pinyin": "Tīngshuō nǐ nádào xīnyí gōngsī de lùyòng tōngzhī le, tài bàng le!",
      "meaningVi": "Nghe nói cậu nhận được thư mời làm việc của công ty mơ ước rồi, tuyệt vời quá!"
    }
  },
  {
    "id": "life-093",
    "hanzi": "靠谱",
    "pinyin": "kàopǔ",
    "meaningVi": "đáng tin cậy, chắc chắn, có trách nhiệm",
    "pos": "Tính từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Lời khen rất cao trong đời sống và công việc dành cho người làm việc chu toàn hoặc một kế hoạch khả thi.",
    "example": {
      "hanzi": "小王办事特别靠谱，交给他你就放心吧。",
      "pinyin": "Xiǎo Wáng bànshì tèbié kàopǔ, jiāo gěi tā nǐ jiù fàngxīn ba.",
      "meaningVi": "Tiểu Vương làm việc cực kỳ đáng tin cậy, giao cho cậu ấy bạn cứ yên tâm đi."
    }
  },
  {
    "id": "life-094",
    "hanzi": "尴尬",
    "pinyin": "gāngà",
    "meaningVi": "ngượng ngùng, khó xử",
    "pos": "Tính từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Dùng khi rơi vào tình huống lúng túng như nhận nhầm người, quên tên ai đó hoặc bầu không khí bỗng im bặt.",
    "example": {
      "hanzi": "刚才把别人认成我同事打招呼，真是太尴尬了。",
      "pinyin": "Gāngcái bǎ biérén rènchéng wǒ tóngshì dǎ zhāohu, zhēnshi tài gāngà le.",
      "meaningVi": "Vừa nãy nhận nhầm người lạ thành đồng nghiệp rồi vẫy chào, đúng là ngượng chín mặt."
    }
  },
  {
    "id": "life-095",
    "hanzi": "崩溃",
    "pinyin": "bēngkuì",
    "meaningVi": "suy sụp, phát điên vì áp lực",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Trong khẩu ngữ thường dùng kiểu nói quá khi gặp chuyện quá ức chế như máy tính sập nguồn mất hết bài chưa lưu.",
    "example": {
      "hanzi": "写了三小时的文档忘了保存，我整个人都要崩溃了。",
      "pinyin": "Xiě le sān xiǎoshí de wéndàng wàng le bǎocún, wǒ zhěnggè rén dōu yào bēngkuì le.",
      "meaningVi": "Tài liệu viết ba tiếng đồng hồ quên lưu mất rồi, tôi muốn suy sụp luôn đây."
    }
  },
  {
    "id": "life-096",
    "hanzi": "纠结",
    "pinyin": "jiūjié",
    "meaningVi": "lăn tăn, phân vân khó chọn",
    "pos": "Tính từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Rất hay dùng khi đứng giữa hai lựa chọn ngang tài ngang sức mà mãi không quyết định nổi.",
    "example": {
      "hanzi": "这两件外套我都喜欢，好纠结到底买哪一件。",
      "pinyin": "Zhè liǎng jiàn wàitào wǒ dōu xǐhuan, hǎo jiūjié dàodǐ mǎi nǎ yí jiàn.",
      "meaningVi": "Cả hai chiếc áo khoác này mình đều thích, phân vân quá chẳng biết nên mua cái nào."
    }
  },
  {
    "id": "life-097",
    "hanzi": "无语",
    "pinyin": "wúyǔ",
    "meaningVi": "cạn lời, bó tay",
    "pos": "Tính từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Cảm giác bất lực không biết nói gì trước một tình huống trớ trêu hoặc cách cư xử khó hiểu của ai đó.",
    "example": {
      "hanzi": "等了半天他居然忘了带钥匙，真是让人无语。",
      "pinyin": "Děng le bàntiān tā jūrán wàng le dài yàoshi, zhēnshi ràng rén wúyǔ.",
      "meaningVi": "Đợi cả buổi trời mà cậu ấy lại quên mang chìa khóa, đúng là cạn lời thật sự."
    }
  },
  {
    "id": "life-098",
    "hanzi": "社恐",
    "pinyin": "shèkǒng",
    "meaningVi": "ngại giao tiếp xã hội, hướng nội sợ chỗ đông người",
    "pos": "Danh từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Viết tắt của 社交恐惧症; giới trẻ thường tự nhận vui như vậy khi không thích bắt chuyện với người lạ hay ngại tụ tập đông đúc.",
    "example": {
      "hanzi": "我是个社恐，一到人多的聚会就紧张。",
      "pinyin": "Wǒ shì ge shèkǒng, yí dào rénduō de jùhuì jiù jǐnzhāng.",
      "meaningVi": "Mình là kiểu người ngại giao tiếp, cứ tới buổi tụ tập đông người là căng thẳng."
    }
  },
  {
    "id": "life-099",
    "hanzi": "躺平",
    "pinyin": "tǎngpíng",
    "meaningVi": "nằm thẳng, buông bỏ chạy đua áp lực",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Từ thịnh hành nổi tiếng của giới trẻ Trung Quốc, chỉ thái độ sống tối giản, tạm gác áp lực cạnh tranh để nghỉ ngơi.",
    "example": {
      "hanzi": "忙了一整周，这个周末我只想在家躺平休息。",
      "pinyin": "Máng le yì zhěng zhōu, zhège zhōumò wǒ zhǐ xiǎng zài jiā tǎngpíng xiūxi.",
      "meaningVi": "Bận rộn cả tuần rồi, cuối tuần này tôi chỉ muốn ở nhà nằm thẳng nghỉ ngơi thôi."
    }
  },
  {
    "id": "life-100",
    "hanzi": "内卷",
    "pinyin": "nèijuǎn",
    "meaningVi": "cạnh tranh khốc liệt quá mức, tự làm khó nhau",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Trái ngược với 躺平, dùng để mô tả tình trạng mọi người trong học tập hay công việc phải cố gắng quá mức chỉ để giữ vị trí hiện tại.",
    "example": {
      "hanzi": "这个行业现在内卷得太厉害了，大家都很有压力。",
      "pinyin": "Zhège hángyè xiànzài nèijuǎn de tài lìhai le, dàjiā dōu hěn yǒu yālì.",
      "meaningVi": "Ngành này hiện tại cạnh tranh khốc liệt quá mức rồi, ai cũng áp lực nặng nề."
    }
  },
  {
    "id": "life-101",
    "hanzi": "种草",
    "pinyin": "zhòngcǎo",
    "meaningVi": "bị kích thích muốn mua, được giới thiệu món đồ hấp dẫn",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Rất hay gặp trên Xiaohongshu và trong hội thoại mua sắm khi xem đánh giá hay nghe bạn kể mà sinh lòng thèm muốn mua món gì đó.",
    "example": {
      "hanzi": "看你背这个包这么好看，我也被种草了！",
      "pinyin": "Kàn nǐ bēi zhège bāo zhème hǎokàn, wǒ yě bèi zhòngcǎo le!",
      "meaningVi": "Thấy cậu đeo chiếc túi này đẹp quá, mình cũng bị mê muốn mua theo luôn rồi!"
    }
  },
  {
    "id": "life-102",
    "hanzi": "拔草",
    "pinyin": "bácǎo",
    "meaningVi": "mua thỏa lòng mong ước; hết muốn mua nữa",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Cặp từ đối ứng với 种草: dùng khi đã đi ăn hoặc mua được thứ từng ao ước, hoặc khi xem kỹ lại thấy không ưng nên bỏ ý định mua.",
    "example": {
      "hanzi": "惦记了好久的甜品店，今天终于过来拔草了。",
      "pinyin": "Diànjì le hǎojiǔ de tiánpǐndiàn, jīntiān zhōngyú guòlái bácǎo le.",
      "meaningVi": "Quán bánh ngọt mong ngóng bấy lâu, hôm nay cuối cùng cũng ghé thưởng thức cho thỏa lòng rồi."
    }
  },
  {
    "id": "life-103",
    "hanzi": "绝了",
    "pinyin": "jué le",
    "meaningVi": "đỉnh quá, hết nước chấm",
    "pos": "Cụm từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Từ cảm thán cực ngắn gọn của giới trẻ để khen món ăn ngon xuất sắc, cảnh quá đẹp hoặc đôi khi dùng châm biếm chuyện quá khó đỡ.",
    "example": {
      "hanzi": "这家店的烤鸭外酥里嫩，味道简直绝了！",
      "pinyin": "Zhè jiā diàn de kǎoyā wàisū lǐnèn, wèidào jiǎnzhí jué le!",
      "meaningVi": "Vịt quay ở quán này ngoài giòn trong mềm, hương vị đúng là đỉnh thật sự!"
    }
  },
  {
    "id": "life-104",
    "hanzi": "上头",
    "pinyin": "shàngtóu",
    "meaningVi": "cuốn quá, mê mẩn khó dứt",
    "pos": "Tính từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Nghĩa gốc là say rượu bốc lên đầu, nay rất hay dùng khi cày phim, nghe nhạc hay chơi trò gì đó cuốn đến mức không dừng được.",
    "example": {
      "hanzi": "这部悬疑剧剧情太紧凑了，越看越上头。",
      "pinyin": "Zhè bù xuányíjù jùqíng tài jǐncòu le, yuè kàn yuè shàngtóu.",
      "meaningVi": "Bộ phim trinh thám này tình tiết dồn dập quá, càng xem càng cuốn không dứt ra được."
    }
  },
  {
    "id": "life-105",
    "hanzi": "破防",
    "pinyin": "pòfáng",
    "meaningVi": "chạm đúng tim đen, xúc động rưng rưng hoặc mất bình tĩnh",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Xuất phát từ thuật ngữ trò chơi phá vỡ phòng thủ, nay dùng rộng rãi khi một câu nói hay cảnh phim khiến lòng mình rưng rưng xúc động hoặc nhói lòng.",
    "example": {
      "hanzi": "看到电影结尾父女重逢那一幕，我瞬间破防了。",
      "pinyin": "Kàndào diànyǐng jiéwěi fùnǚ chóngféng nà yímù, wǒ shùnjiān pòfáng le.",
      "meaningVi": "Nhìn thấy cảnh hai cha con đoàn tụ ở cuối phim, tôi lập tức xúc động không kìm được nước mắt."
    }
  },
  {
    "id": "life-106",
    "hanzi": "租房",
    "pinyin": "zūfáng",
    "meaningVi": "thuê nhà, thuê phòng",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Chủ đề quen thuộc nhất của người đi làm và du học sinh khi mới chuyển tới một thành phố mới.",
    "example": {
      "hanzi": "在公司附近租房虽然贵一点，但每天能多睡半小时。",
      "pinyin": "Zài gōngsī fùjìn zūfáng suīrán guì yìdiǎn, dàn měitiān néng duō shuì bàn xiǎoshí.",
      "meaningVi": "Thuê nhà gần công ty tuy đắt hơn chút nhưng mỗi ngày ngủ thêm được nửa tiếng."
    }
  },
  {
    "id": "life-107",
    "hanzi": "房租",
    "pinyin": "fángzū",
    "meaningVi": "tiền thuê nhà",
    "pos": "Danh từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Thường đi với động từ 交 (đóng tiền nhà: 交房租) hoặc 涨 (tăng giá thuê nhà: 涨房租).",
    "example": {
      "hanzi": "月底又要交房租了，得提前把钱留出来。",
      "pinyin": "Yuèdǐ yòu yào jiāo fángzū le, děi tíqián bǎ qián liú chūlái.",
      "meaningVi": "Cuối tháng lại đến kỳ đóng tiền nhà rồi, phải chừa sẵn tiền ra thôi."
    }
  },
  {
    "id": "life-108",
    "hanzi": "水电费",
    "pinyin": "shuǐdiànfèi",
    "meaningVi": "tiền điện nước",
    "pos": "Danh từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Chi phí sinh hoạt cố định hằng tháng; khi hỏi thuê nhà nên hỏi rõ giá điện nước tính theo mức dân dụng hay thương mại.",
    "example": {
      "hanzi": "这个月水电费直接在手机上就能缴，很省事。",
      "pinyin": "Zhège yuè shuǐdiànfèi zhíjiē zài shǒujī shàng jiù néng jiǎo, hěn shěngshì.",
      "meaningVi": "Tiền điện nước tháng này đóng thẳng trên điện thoại là được, tiện lắm."
    }
  },
  {
    "id": "life-109",
    "hanzi": "物业",
    "pinyin": "wùyè",
    "meaningVi": "ban quản lý tòa nhà, chung cư",
    "pos": "Danh từ",
    "level": 4,
    "theme": "health-home",
    "usageNoteVi": "Ở chung cư tại Trung Quốc, khi nhà hỏng đường nước, mất thẻ từ hay cần đăng ký chuyển đồ đều liên hệ với bộ phận này.",
    "example": {
      "hanzi": "楼道里的灯坏了，我刚给物业打了电话报修。",
      "pinyin": "Lóudào lǐ de dēng huài le, wǒ gāng gěi wùyè dǎ le diànhuà bàoxiū.",
      "meaningVi": "Đèn ngoài hành lang hỏng rồi, tôi vừa gọi báo ban quản lý tòa nhà tới sửa."
    }
  },
  {
    "id": "life-110",
    "hanzi": "垃圾分类",
    "pinyin": "lājī fēnlèi",
    "meaningVi": "phân loại rác",
    "pos": "Danh từ",
    "level": 4,
    "theme": "health-home",
    "usageNoteVi": "Quy định sinh hoạt quen thuộc ở nhiều thành phố lớn như Thượng Hải, Bắc Kinh; cần phân rõ rác tái chế, rác hữu cơ và rác còn lại.",
    "example": {
      "hanzi": "现在小区里扔垃圾都要做好垃圾分类。",
      "pinyin": "Xiànzài xiǎoqū lǐ rēng lājī dōu yào zuòhǎo lājī fēnlèi.",
      "meaningVi": "Bây giờ đổ rác trong khu chung cư đều phải thực hiện phân loại rác đàng hoàng."
    }
  },
  {
    "id": "life-111",
    "hanzi": "过敏",
    "pinyin": "guòmǐn",
    "meaningVi": "dị ứng",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Từ quan trọng khi đi ăn uống hoặc mua mỹ phẩm; dùng cấu trúc 对...过敏 (dị ứng với cái gì đó).",
    "example": {
      "hanzi": "不好意思，我对海鲜过敏，这道菜请不要放虾。",
      "pinyin": "Bù hǎoyìsi, wǒ duì hǎixiān guòmǐn, zhè dào cài qǐng búyào fàng xiā.",
      "meaningVi": "Xin lỗi, tôi bị dị ứng hải sản, món này vui lòng đừng cho tôm nhé."
    }
  },
  {
    "id": "life-112",
    "hanzi": "失眠",
    "pinyin": "shīmián",
    "meaningVi": "mất ngủ",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Rất hay dùng để than phiền khi uống trà đậm muộn hoặc căng thẳng công việc dẫn đến trằn trọc không ngủ được.",
    "example": {
      "hanzi": "下午喝了一杯浓咖啡，结果昨晚严重失眠。",
      "pinyin": "Xiàwǔ hē le yì bēi nóng kāfēi, jiéguǒ zuówǎn yánzhòng shīmián.",
      "meaningVi": "Chiều uống một ly cà phê đậm, kết quả tối qua mất ngủ nặng luôn."
    }
  },
  {
    "id": "life-113",
    "hanzi": "多喝热水",
    "pinyin": "duō hē rèshuǐ",
    "meaningVi": "uống nhiều nước ấm vào",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Câu quan tâm 'vạn năng' nổi tiếng của người Trung Quốc khi ai đó bị cảm, đau bụng hay mệt mỏi, đôi khi cũng bị trêu là quá sáo rỗng.",
    "example": {
      "hanzi": "你嗓子有点哑，这几天记得多喝热水。",
      "pinyin": "Nǐ sǎngzi yǒudiǎn yǎ, zhè jǐtiān jìde duō hē rèshuǐ.",
      "meaningVi": "Giọng cậu hơi khàn rồi đấy, mấy hôm nay nhớ uống nhiều nước ấm vào."
    }
  },
  {
    "id": "life-114",
    "hanzi": "养生",
    "pinyin": "yǎngshēng",
    "meaningVi": "dưỡng sinh, chăm sóc giữ gìn sức khỏe",
    "pos": "Động từ",
    "level": 4,
    "theme": "health-home",
    "usageNoteVi": "Không chỉ người lớn tuổi mà giới trẻ Trung Quốc nay cũng rất thích nói về dưỡng sinh như ngâm chân, pha trà kỷ tử và ngủ sớm.",
    "example": {
      "hanzi": "过了二十五岁以后，我开始认真研究养生了。",
      "pinyin": "Guò le èrshíwǔ suì yǐhòu, wǒ kāishǐ rènzhēn yánjiū yǎngshēng le.",
      "meaningVi": "Sau khi qua tuổi hai mươi lăm, tôi bắt đầu nghiêm túc tìm hiểu chuyện dưỡng sinh rồi."
    }
  },
  {
    "id": "life-115",
    "hanzi": "按摩",
    "pinyin": "ànmó",
    "meaningVi": "xoa bóp, bấm huyệt thư giãn",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Hoạt động thư giãn rất được dân văn phòng ưa chuộng vào cuối tuần để giảm đau mỏi vai gáy do ngồi máy tính nhiều.",
    "example": {
      "hanzi": "最近肩膀酸得厉害，下班想去附近的店按摩放松一下。",
      "pinyin": "Zuìjìn jiānbǎng suān de lìhai, xiàbān xiǎng qù fùjìn de diàn ànmó fàngsōng yíxià.",
      "meaningVi": "Dạo này vai mỏi nhừ, tan làm muốn ghé tiệm gần đây xoa bóp thư giãn một chút."
    }
  },
  {
    "id": "life-116",
    "hanzi": "理发",
    "pinyin": "lǐfà",
    "meaningVi": "cắt tóc",
    "pos": "Động từ",
    "level": 1,
    "theme": "health-home",
    "usageNoteVi": "Cách nói chuẩn xác và lịch sự hơn 剪头发; tiệm cắt tóc gọi là 理发店.",
    "example": {
      "hanzi": "头发长太长了，周末打算去楼下理发店理发。",
      "pinyin": "Tóufa zhǎng tài cháng le, zhōumò dǎsuàn qù lóuxià lǐfàdiàn lǐfà.",
      "meaningVi": "Tóc mọc dài quá rồi, cuối tuần định xuống tiệm dưới nhà cắt tóc."
    }
  },
  {
    "id": "life-117",
    "hanzi": "体检",
    "pinyin": "tǐjiǎn",
    "meaningVi": "khám sức khỏe định kỳ",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Nhiều công ty ở Trung Quốc tổ chức khám sức khỏe miễn phí mỗi năm một lần cho nhân viên; thường nhớ nhịn ăn sáng trước khi đi.",
    "example": {
      "hanzi": "公司每年都会安排一次全面体检，明天早上要空腹。",
      "pinyin": "Gōngsī měinián dōu huì ānpái yí cì quánmiàn tǐjiǎn, míngtiān zǎoshang yào kōngfù.",
      "meaningVi": "Công ty năm nào cũng sắp xếp khám sức khỏe tổng quát một lần, sáng mai phải nhịn ăn sáng đấy."
    }
  },
  {
    "id": "life-118",
    "hanzi": "晒太阳",
    "pinyin": "shài tàiyáng",
    "meaningVi": "tắm nắng, phơi nắng",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Thói quen thư giãn rất phổ biến vào những ngày trời trong mát, đặc biệt là ngồi công viên hay ban công phơi nắng ấm.",
    "example": {
      "hanzi": "今天出太阳了，去公园草坪上晒太阳太舒服了。",
      "pinyin": "Jīntiān chū tàiyáng le, qù gōngyuán cǎopíng shàng shài tàiyáng tài shūfu le.",
      "meaningVi": "Hôm nay trời có nắng rồi, ra bãi cỏ công viên tắm nắng dễ chịu quá đi."
    }
  },
  {
    "id": "life-119",
    "hanzi": "外卖小哥",
    "pinyin": "wàimài xiǎogē",
    "meaningVi": "anh giao đồ ăn",
    "pos": "Danh từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Cách gọi thân mật, lịch sự dành cho nhân viên giao đồ ăn tận nhà; khi nhận đồ người bản xứ thường nói thêm 辛苦了.",
    "example": {
      "hanzi": "外面下着大雨，外卖小哥还准时送到，真不容易。",
      "pinyin": "Wàimiàn xiàzhe dàyǔ, wàimài xiǎogē hái zhǔnshí sòngdào, zhēn bù róngyì.",
      "meaningVi": "Ngoài trời mưa tầm tã mà anh giao đồ ăn vẫn mang tới đúng giờ, thật chẳng dễ dàng chút nào."
    }
  },
  {
    "id": "life-120",
    "hanzi": "居家",
    "pinyin": "jūjiā",
    "meaningVi": "ở nhà, sinh hoạt tại nhà",
    "pos": "Tính từ",
    "level": 4,
    "theme": "health-home",
    "usageNoteVi": "Thường gặp trong các cụm rất đời sống như 居家办公 (làm việc tại nhà), 居家服 (đồ mặc ở nhà) hay 居家好物 (đồ tiện ích gia đình).",
    "example": {
      "hanzi": "我们公司每周五可以居家办公，不用早起挤地铁。",
      "pinyin": "Wǒmen gōngsī měizhōu wǔ kěyǐ jūjiā bàngōng, búyòng zǎoqǐ jǐ dìtiě.",
      "meaningVi": "Công ty tôi thứ Sáu hằng tuần được làm việc tại nhà, không cần dậy sớm chen chúc tàu điện ngầm."
    }
  }
];

export function getDailyLifeByTheme(theme: DailyLifeThemeId): DailyLifeWord[] {
  return DAILY_LIFE_WORDS.filter((w) => w.theme === theme);
}
