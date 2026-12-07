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
  },
  {
    "id": "love-dating",
    "nameVi": "Tình cảm & Hẹn hò",
    "iconName": "Heart",
    "descriptionVi": "Tỏ tình, hẹn hò, kết hôn, tâm lý tình cảm và các cụm từ thân mật trong đời sống giới trẻ."
  },
  {
    "id": "beauty-fashion",
    "nameVi": "Làm đẹp & Thời trang",
    "iconName": "Shirt",
    "descriptionVi": "Phối đồ, trang điểm, skincare, làm tóc, chọn size và phong cách ăn mặc hiện đại."
  },
  {
    "id": "entertainment",
    "nameVi": "Giải trí & Phim ảnh",
    "iconName": "Film",
    "descriptionVi": "Cày phim, đu idol, săn vé concert, chơi game, boardgame và văn hóa giải trí đương đại."
  },
  {
    "id": "finance-docs",
    "nameVi": "Ngân hàng & Thủ tục",
    "iconName": "Landmark",
    "descriptionVi": "Thẻ ngân hàng, chuyển khoản, bảo hiểm, giấy tờ tùy thân, visa, hợp đồng và thủ tục hành chính."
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
      "hanzi": "桌角贴着二维码，客人用微信扫码点餐非常方便。",
      "meaningVi": "Góc bàn có dán mã QR, khách dùng WeChat quét mã gọi món rất tiện lợi.",
      "pinyin": "Zhuōjiǎo tiēzhe èrwéimǎ, kèrén yòng Wēixìn sǎomǎ diǎncān fēicháng fāngbiàn."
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
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Mức độ nặng hơn 熬夜, chỉ việc thức suốt từ tối đến sáng hôm sau không ngủ để học bài, làm dự án hay chơi trò chơi; cũng thường dùng làm trạng ngữ với nghĩa 'xuyên đêm'.",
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
    "meaningVi": "giới thiệu khiến người khác muốn mua; đem lòng mê muốn mua",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Rất hay gặp trên Xiaohongshu và trong hội thoại mua sắm: giới thiệu món đồ hay khiến người khác thích dùng 种草, còn người bị kích thích muốn mua theo dùng dạng bị động 被种草.",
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
    "meaningVi": "bị chạm đúng tim đen, vỡ òa xúc động hoặc mất bình tĩnh",
    "pos": "Động từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Xuất phát từ thuật ngữ trò chơi phá vỡ phòng thủ, nay dùng rộng rãi khi một câu nói hay cảnh phim khiến lòng mình rưng rưng xúc động hoặc nhói lòng.",
    "example": {
      "hanzi": "看到那张老照片，他瞬间破防，眼眶红了起来。",
      "meaningVi": "Nhìn thấy tấm ảnh cũ đó, anh ấy lập tức vỡ òa xúc động, khóe mắt đỏ hoe.",
      "pinyin": "Kàndào nà zhāng lǎo zhàopiàn, tā shùnjiān pòfáng, yǎnkuàng hóng le qǐlái."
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
  },
  {
    "id": "life-121",
    "hanzi": "去冰",
    "pinyin": "qùbīng",
    "meaningVi": "không đá",
    "pos": "Động từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi gọi trà sữa, cà phê hoặc đồ uống lạnh nhưng không muốn bỏ đá.",
    "example": {
      "hanzi": "你好，我要一杯珍珠奶茶，半糖去冰。",
      "pinyin": "Nǐhǎo, wǒ yào yì bēi zhēnzhū nǎichá, bàntáng qùbīng.",
      "meaningVi": "Chào bạn, cho tôi một ly trà sữa trân châu, nửa đường không đá."
    }
  },
  {
    "id": "life-122",
    "hanzi": "半糖",
    "pinyin": "bàntáng",
    "meaningVi": "nửa đường (50% đường)",
    "pos": "Danh từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Mức ngọt phổ biến khi gọi đồ uống pha chế, tương đương 50% lượng đường chuẩn.",
    "example": {
      "hanzi": "这杯乌龙茶做半糖就好，太甜了腻。",
      "pinyin": "Zhè bēi wūlóngchá zuò bàntáng jiù hǎo, tài tián le nì.",
      "meaningVi": "Ly trà ô long này làm nửa đường thôi là được, ngọt quá sẽ ngấy."
    }
  },
  {
    "id": "life-123",
    "hanzi": "少糖",
    "pinyin": "shǎotáng",
    "meaningVi": "ít đường (khoảng 70% đường)",
    "pos": "Danh từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Mức đường khoảng 70% tại các tiệm trà sữa Trung Quốc, ngọt hơn nửa đường (半糖) và nhiều đường hơn ít ngọt (微糖).",
    "example": {
      "hanzi": "麻烦给我来一杯少糖的柠檬水，谢谢。",
      "pinyin": "Máfan gěi wǒ lái yì bēi shǎotáng de níngméngshuǐ, xièxie.",
      "meaningVi": "Phiền bạn cho tôi một ly nước chanh ít đường, cảm ơn."
    }
  },
  {
    "id": "life-124",
    "hanzi": "加料",
    "pinyin": "jiāliào",
    "meaningVi": "thêm topping / thêm nhân",
    "pos": "Động từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi gọi thêm trân châu, thạch, phô mai vào trà sữa hoặc thêm thịt, rau vào mì, lẩu.",
    "example": {
      "hanzi": "这碗米粉本来料就很足，不用再加料了。",
      "pinyin": "Zhè wǎn mǐfěn běnlái liào jiù hěn zú, búyòng zài jiāliào le.",
      "meaningVi": "Tô bún này vốn đã nhiều nhân lắm rồi, không cần thêm topping nữa đâu."
    }
  },
  {
    "id": "life-125",
    "hanzi": "珍珠",
    "pinyin": "zhēnzhū",
    "meaningVi": "trân châu",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Nghĩa gốc là ngọc trai, trong đồ uống chỉ hạt trân châu làm từ bột năng.",
    "example": {
      "hanzi": "他们家的黑糖珍珠特别软糯好吃。",
      "pinyin": "Tāmen jiā de hēitáng zhēnzhū tèbié ruǎnnuò hǎochī.",
      "meaningVi": "Trân châu đường đen nhà họ đặc biệt mềm dẻo và ngon."
    }
  },
  {
    "id": "life-126",
    "hanzi": "烤串",
    "pinyin": "kǎochuàn",
    "meaningVi": "xiên nướng",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Món ăn vặt và nhậu đêm cực kỳ phổ biến ở Trung Quốc, thường ăn kèm bia lạnh.",
    "example": {
      "hanzi": "夏天晚上跟朋友去吃烤串喝冰啤酒最爽了。",
      "pinyin": "Xiàtiān wǎnshang gēn péngyou qù chī kǎochuàn hē bīng píjiǔ zuì shuǎng le.",
      "meaningVi": "Tối mùa hè đi ăn xiên nướng uống bia lạnh với bạn bè là sướng nhất."
    }
  },
  {
    "id": "life-127",
    "hanzi": "麻辣烫",
    "pinyin": "málàtàng",
    "meaningVi": "lẩu xiên cay tê (malatang)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Món ăn đường phố nổi tiếng kiểu tự chọn nguyên liệu nấu chung trong nước dùng cay tê hoặc nước xương.",
    "example": {
      "hanzi": "中午不知道吃什么，咱们去吃麻辣烫吧。",
      "pinyin": "Zhōngwǔ bù zhīdào chī shénme, zánmen qù chī málàtàng ba.",
      "meaningVi": "Trưa nay không biết ăn gì, tụi mình đi ăn malatang đi."
    }
  },
  {
    "id": "life-128",
    "hanzi": "串串香",
    "pinyin": "chuànchuànxiāng",
    "meaningVi": "lẩu xiên que Tứ Xuyên",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Đặc sản Thành Đô/Tứ Xuyên, xiên nguyên liệu vào que tre nhúng nồi lẩu rồi tính tiền theo số que.",
    "example": {
      "hanzi": "这家串串香的锅底很香，数签子结账也很划算。",
      "pinyin": "Zhè jiā chuànchuànxiāng de guōdǐ hěn xiāng, shǔ qiānzi jiézhàng yě hěn huásuàn.",
      "meaningVi": "Nước lẩu của quán xiên que này rất thơm, đếm que tính tiền cũng rất hời."
    }
  },
  {
    "id": "life-129",
    "hanzi": "小龙虾",
    "pinyin": "xiǎolóngxiā",
    "meaningVi": "tôm hùm đất",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Món ăn đêm khoái khẩu vào mùa hè ở Trung Quốc, thường chế biến vị cay tê (麻辣) hoặc sốt tỏi (蒜蓉).",
    "example": {
      "hanzi": "蒜蓉小龙虾配面条简直绝配。",
      "pinyin": "Suànróng xiǎolóngxiā pèi miàntiáo jiǎnzhí juépèi.",
      "meaningVi": "Tôm hùm đất sốt tỏi ăn cùng mì sợi đúng là sự kết hợp hoàn hảo."
    }
  },
  {
    "id": "life-130",
    "hanzi": "煎饼果子",
    "pinyin": "jiānbǐng guǒzi",
    "meaningVi": "bánh kếp giòn (kiểu Thiên Tân)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Món ăn sáng kinh điển miền Bắc Trung Quốc, gồm vỏ bánh tráng mỏng, trứng, quẩy hoặc hoành thánh chiên giòn.",
    "example": {
      "hanzi": "早上一边走一边吃个煎饼果子特别方便。",
      "pinyin": "Zǎoshang yìbiān zǒu yìbiān chī ge jiānbǐng guǒzi tèbié fāngbiàn.",
      "meaningVi": "Buổi sáng vừa đi vừa ăn một cái bánh kếp giòn rất tiện."
    }
  },
  {
    "id": "life-131",
    "hanzi": "豆浆",
    "pinyin": "dòujiāng",
    "meaningVi": "sữa đậu nành",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Thức uống bữa sáng truyền thống, có loại ngọt, không đường hoặc mặn kiểu miền Nam.",
    "example": {
      "hanzi": "我每天早上都要喝一杯热豆浆。",
      "pinyin": "Wǒ měitiān zǎoshang dōu yào hē yì bēi rè dòujiāng.",
      "meaningVi": "Sáng nào tôi cũng phải uống một ly sữa đậu nành nóng."
    }
  },
  {
    "id": "life-132",
    "hanzi": "油条",
    "pinyin": "yóutiáo",
    "meaningVi": "quẩy (bánh cháo quẩy)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Món ăn sáng quen thuộc thường chấm cùng sữa đậu nành nóng hoặc ăn với cháo.",
    "example": {
      "hanzi": "现炸出来的油条又酥又脆。",
      "meaningVi": "Quẩy mới chiên xong vừa xốp vừa giòn.",
      "pinyin": "Xiàn zhá chūlái de yóutiáo yòu sū yòu cuì."
    }
  },
  {
    "id": "life-133",
    "hanzi": "涮羊肉",
    "pinyin": "shuànyángròu",
    "meaningVi": "lẩu nhúng thịt cừu",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Món lẩu truyền thống Bắc Kinh dùng nồi đồng, nhúng lát thịt cừu mỏng và chấm sốt mè.",
    "example": {
      "hanzi": "冬天最适合吃一顿热乎乎的铜锅涮羊肉。",
      "pinyin": "Dōngtiān zuì shìhé chī yí dùn rèhūhū de tóngguō shuànyángròu.",
      "meaningVi": "Mùa đông hợp nhất là ăn một bữa lẩu đồng nhúng thịt cừu nóng hổi."
    }
  },
  {
    "id": "life-134",
    "hanzi": "蘸料",
    "pinyin": "zhànliào",
    "meaningVi": "nước chấm / sốt chấm",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Dùng ở quán lẩu, đồ nướng để chỉ chén gia vị tự pha như dầu mè, tỏi băm, rau mùi, sa tế.",
    "example": {
      "hanzi": "吃火锅的灵魂就在于自己调的那碗蘸料。",
      "pinyin": "Chī huǒguō de línghún jiù zàiyú zìjǐ tiáo de nà wǎn zhànliào.",
      "meaningVi": "Linh hồn của việc ăn lẩu nằm ở chén nước chấm do tự tay mình pha."
    }
  },
  {
    "id": "life-135",
    "hanzi": "忌口",
    "pinyin": "jìkǒu",
    "meaningVi": "kiêng ăn (món nào đó)",
    "pos": "Động từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Rất hay dùng trước khi gọi món chung để hỏi xem mọi người có kiêng cay, hải sản, rau mùi hay không.",
    "example": {
      "hanzi": "大家点菜前先说一下自己有没有什么忌口。",
      "pinyin": "Dàjiā diǎncài qián xiān shuō yíxià zìjǐ yǒu méiyǒu shénme jìkǒu.",
      "meaningVi": "Trước khi gọi món mọi người nói qua xem mình có kiêng ăn gì không nhé."
    }
  },
  {
    "id": "life-136",
    "hanzi": "不辣",
    "pinyin": "búlà",
    "meaningVi": "không cay",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "food-drink",
    "usageNoteVi": "Câu cần nhớ khi gọi món ở Trung Quốc nếu bạn không ăn được ớt.",
    "example": {
      "hanzi": "老板，这碗面请帮我做成不辣的。",
      "pinyin": "Lǎobǎn, zhè wǎn miàn qǐng bāng wǒ zuòchéng búlà de.",
      "meaningVi": "Ông chủ ơi, tô mì này làm giúp tôi loại không cay nhé."
    }
  },
  {
    "id": "life-137",
    "hanzi": "微辣",
    "pinyin": "wēilà",
    "meaningVi": "cay nhẹ / cay ít",
    "pos": "Tính từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Mức cay thấp nhất ở quán ăn; lưu ý ở Tứ Xuyên hay Trùng Khánh thì '微辣' vẫn có thể khá cay.",
    "example": {
      "hanzi": "我不太能吃辣，要点微辣的锅底。",
      "pinyin": "Wǒ bú tài néng chī là, yào diǎn wēilà de guōdǐ.",
      "meaningVi": "Tôi không ăn cay giỏi lắm, phải gọi nước lẩu cay nhẹ."
    }
  },
  {
    "id": "life-138",
    "hanzi": "变态辣",
    "pinyin": "biàntàilà",
    "meaningVi": "siêu cay / cay cấp độ khủng khiếp",
    "pos": "Tính từ",
    "level": 4,
    "theme": "food-drink",
    "usageNoteVi": "Cách gọi hài hước nhưng phổ biến trên thực đơn đồ nướng, gà rán để chỉ mức cay cực đại.",
    "example": {
      "hanzi": "上次挑战了一次变态辣鸡翅，辣得我直喝水。",
      "pinyin": "Shàngcì tiǎozhàn le yícì biàntàilà jīchì, là de wǒ zhí hē shuǐ.",
      "meaningVi": "Lần trước thử thách cánh gà siêu cay một lần, cay đến mức tôi uống nước liên tục."
    }
  },
  {
    "id": "life-139",
    "hanzi": "光盘",
    "pinyin": "guāngpán",
    "meaningVi": "ăn sạch sẽ không bỏ thừa",
    "pos": "Động từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Xuất phát từ phong trào '光盘行动' (ăn hết đĩa, chống lãng phí đồ ăn).",
    "example": {
      "hanzi": "今天的菜太下饭了，我们全都光盘了。",
      "pinyin": "Jīntiān de cài tài xiàfàn le, wǒmen quándōu guāngpán le.",
      "meaningVi": "Món hôm nay đưa cơm quá, tụi mình ăn sạch trơn hết cả đĩa."
    }
  },
  {
    "id": "life-140",
    "hanzi": "拼桌",
    "pinyin": "pīnzhuō",
    "meaningVi": "ngồi ghép bàn",
    "pos": "Động từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi quán ăn đông khách và bạn chia sẻ bàn trống với người lạ.",
    "example": {
      "hanzi": "不好意思，现在人太多了，请问能跟您拼桌吗？",
      "pinyin": "Bùhǎoyìsi, xiànzài rén tài duō le, qǐngwèn néng gēn nín pīnzhuō ma?",
      "meaningVi": "Xin lỗi, giờ đông khách quá, xin hỏi tôi có thể ngồi ghép bàn với anh/chị được không?"
    }
  },
  {
    "id": "life-141",
    "hanzi": "排号",
    "pinyin": "páihào",
    "meaningVi": "lấy số xếp hàng",
    "pos": "Động từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Thao tác lấy phiếu thứ tự (hoặc lấy số qua app/WeChat) trước khi vào ăn ở nhà hàng đông khách.",
    "example": {
      "hanzi": "我提前在手机上排号了，前面还有五桌。",
      "pinyin": "Wǒ tíqián zài shǒujī shàng páihào le, qiánmiàn hái yǒu wǔ zhuō.",
      "meaningVi": "Tôi lấy số xếp hàng trước trên điện thoại rồi, phía trước còn năm bàn nữa."
    }
  },
  {
    "id": "life-142",
    "hanzi": "等位",
    "pinyin": "děngwèi",
    "meaningVi": "đợi bàn / chờ chỗ",
    "pos": "Động từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Chỉ việc ngồi chờ ở khu vực đợi của nhà hàng cho đến khi có bàn trống.",
    "example": {
      "hanzi": "周末来这家店吃饭，至少要等位一个小时。",
      "pinyin": "Zhōumò lái zhè jiā diàn chīfàn, zhìshǎo yào děngwèi yí ge xiǎoshí.",
      "meaningVi": "Cuối tuần đến quán này ăn cơm, ít nhất phải đợi bàn một tiếng."
    }
  },
  {
    "id": "life-143",
    "hanzi": "试吃",
    "pinyin": "shìchī",
    "meaningVi": "ăn thử",
    "pos": "Động từ",
    "level": 2,
    "theme": "food-drink",
    "usageNoteVi": "Dùng khi thử đồ ăn mẫu miễn phí ở siêu thị, tiệm bánh hoặc nhận suất review món mới.",
    "example": {
      "hanzi": "超市新上架的蛋糕可以免费试吃，觉得好吃再买。",
      "pinyin": "Chāoshì xīn shàngjià de dàngāo kěyǐ miǎnfèi shìchī, juéde hǎochī zài mǎi.",
      "meaningVi": "Bánh ngọt mới lên kệ ở siêu thị có thể ăn thử miễn phí, thấy ngon rồi hãy mua."
    }
  },
  {
    "id": "life-144",
    "hanzi": "网红店",
    "pinyin": "wǎnghóngdiàn",
    "meaningVi": "quán hot trên mạng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "food-drink",
    "usageNoteVi": "Chỉ quán ăn hoặc tiệm cà phê nổi tiếng nhờ mạng xã hội, trang trí đẹp nhưng đôi khi phải xếp hàng lâu.",
    "example": {
      "hanzi": "很多网红店拍照很好看，但味道其实很一般。",
      "pinyin": "Hěn duō wǎnghóngdiàn pāizhào hěn hǎokàn, dàn wèidào qíshí hěn yībān.",
      "meaningVi": "Nhiều quán hot trên mạng chụp ảnh rất đẹp, nhưng hương vị thật ra rất bình thường."
    }
  },
  {
    "id": "life-145",
    "hanzi": "苍蝇馆子",
    "pinyin": "cāngying guǎnzi",
    "meaningVi": "quán bình dân nhỏ nhưng cực ngon",
    "pos": "Danh từ",
    "level": 4,
    "theme": "food-drink",
    "usageNoteVi": "Từ lóng thân mật (không mang nghĩa chê) chỉ những quán ăn lâu đời, mặt bằng nhỏ cũ kỹ nhưng đồ ăn siêu ngon và rẻ.",
    "example": {
      "hanzi": "胡同里藏着一家苍蝇馆子，老顾客天天去吃。",
      "pinyin": "Hútòng lǐ cángzhe yì jiā cāngying guǎnzi, lǎo gùkè tiāntiān qù chī.",
      "meaningVi": "Trong ngõ giấu một quán bình dân nhỏ xíu, khách quen ngày nào cũng tới ăn."
    }
  },
  {
    "id": "life-146",
    "hanzi": "秒杀",
    "pinyin": "miǎoshā",
    "meaningVi": "săn sale chớp nhoáng (hết trong vài giây)",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng khi săn hàng giảm giá số lượng có hạn vào khung giờ vàng trên sàn thương mại điện tử.",
    "example": {
      "hanzi": "今晚八点有原价一半的耳机秒杀活动，记得定闹钟。",
      "pinyin": "Jīnwǎn bā diǎn yǒu yuánjià yíbàn de ěrjī miǎoshā huódòng, jìde dìng nàozhōng.",
      "meaningVi": "Tối nay tám giờ có chương trình săn sale tai nghe nửa giá gốc, nhớ đặt báo thức nhé."
    }
  },
  {
    "id": "life-147",
    "hanzi": "预售",
    "pinyin": "yùshòu",
    "meaningVi": "bán đặt trước (pre-order)",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Hình thức phổ biến dịp sale lớn hoặc ra mắt sản phẩm mới: đặt tiền trước rồi mới giao hàng sau.",
    "example": {
      "hanzi": "这件外套是预售款，下单后半个月才能发货。",
      "pinyin": "Zhè jiàn wàitào shì yùshòu kuǎn, xiàdān hòu bàn ge yuè cáinéng fāhuò.",
      "meaningVi": "Chiếc áo khoác này là hàng đặt trước, đặt đơn xong nửa tháng sau mới giao được."
    }
  },
  {
    "id": "life-148",
    "hanzi": "定金",
    "pinyin": "dìngjīn",
    "meaningVi": "tiền đặt cọc",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Khoản tiền trả trước để giữ suất mua khi đặt hàng pre-sale; thường không hoàn lại nếu tự ý hủy.",
    "example": {
      "hanzi": "付了定金之后别忘了在规定时间内交尾款。",
      "pinyin": "Fù le dìngjīn zhīhòu bié wàng le zài guīdìng shíjiān nèi jiāo wěikuǎn.",
      "meaningVi": "Sau khi trả tiền đặt cọc đừng quên thanh toán nốt phần còn lại trong thời gian quy định."
    }
  },
  {
    "id": "life-149",
    "hanzi": "尾款",
    "pinyin": "wěikuǎn",
    "meaningVi": "tiền thanh toán phần còn lại",
    "pos": "Danh từ",
    "level": 4,
    "theme": "shopping-pay",
    "usageNoteVi": "Số tiền còn thiếu phải trả sau khi đã đặt cọc (定金) trong các đợt pre-sale.",
    "example": {
      "hanzi": "双十一零点一到，大家都在抢着付尾款。",
      "pinyin": "Shuāngshíyī língdiǎn yí dào, dàjiā dōu zài qiǎngzhe fù wěikuǎn.",
      "meaningVi": "Vừa đúng không giờ ngày Song Thập Nhất, ai nấy đều tranh nhau trả phần tiền còn lại."
    }
  },
  {
    "id": "life-150",
    "hanzi": "凑单",
    "pinyin": "còudān",
    "meaningVi": "gom đơn / mua thêm cho đủ mức giảm giá",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Mua thêm món nhỏ để đơn hàng đạt ngưỡng miễn ship hoặc mã giảm giá (满减).",
    "example": {
      "hanzi": "还差二十块钱就能满减了，我随便买双袜子凑单吧。",
      "pinyin": "Hái chà èrshí kuài qián jiù néng mǎnjiǎn le, wǒ suíbiàn mǎi shuāng wàzi còudān ba.",
      "meaningVi": "Còn thiếu hai mươi tệ nữa là được giảm giá theo mức rồi, tôi mua đại đôi tất gom đơn vậy."
    }
  },
  {
    "id": "life-151",
    "hanzi": "拼团",
    "pinyin": "pīntuán",
    "meaningVi": "mua nhóm (gom nhiều người để được giá rẻ)",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Hình thức rất phổ biến trên Pinduoduo hoặc WeChat Mini Program: rủ đủ người cùng mua để giảm giá.",
    "example": {
      "hanzi": "这箱水果拼团买只要三十块，单买要五十呢。",
      "pinyin": "Zhè xiāng shuǐguǒ pīntuán mǎi zhǐyào sānshí kuài, dānmǎi yào wǔshí ne.",
      "meaningVi": "Thùng trái cây này mua nhóm chỉ tốn ba mươi tệ, mua lẻ tận năm mươi tệ đấy."
    }
  },
  {
    "id": "life-152",
    "hanzi": "直播间",
    "pinyin": "zhíbōjiān",
    "meaningVi": "phòng livestream (bán hàng)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Chỉ kênh phát trực tiếp nơi người bán giới thiệu sản phẩm và tung mã giảm giá trực tiếp.",
    "example": {
      "hanzi": "我在那个主播的直播间抢到了两瓶护肤品。",
      "pinyin": "Wǒ zài nàge zhǔbō de zhíbōjiān qiǎngdào le liǎng píng hùfūpǐn.",
      "meaningVi": "Tôi săn được hai chai dưỡng da trong phòng livestream của bạn streamer đó."
    }
  },
  {
    "id": "life-153",
    "hanzi": "旗舰店",
    "pinyin": "qíjiàndiàn",
    "meaningVi": "cửa hàng chính hãng (flagship store)",
    "pos": "Danh từ",
    "level": 4,
    "theme": "shopping-pay",
    "usageNoteVi": "Gian hàng chính thức do thương hiệu trực tiếp vận hành trên sàn thương mại điện tử hoặc trung tâm thương mại.",
    "example": {
      "hanzi": "买贵重物品最好去官方旗舰店，比较放心。",
      "pinyin": "Mǎi guìzhòng wùpǐn zuìhǎo qù guānfāng qíjiàndiàn, bǐjiào fàngxīn.",
      "meaningVi": "Mua đồ giá trị cao tốt nhất nên vào cửa hàng chính hãng của hãng, yên tâm hơn."
    }
  },
  {
    "id": "life-154",
    "hanzi": "代购",
    "pinyin": "dàigòu",
    "meaningVi": "mua hộ / hàng xách tay",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Chỉ cả hành động nhờ người ở nước ngoài mua hàng giùm lẫn người làm nghề mua hộ hàng.",
    "example": {
      "hanzi": "找代购买国外化妆品一定要擦亮眼睛。",
      "pinyin": "Zhǎo dàigòu mǎi guówài huàzhuāngpǐn yídìng yào cāliàng yǎnjing.",
      "meaningVi": "Nhờ mua hộ mỹ phẩm nước ngoài nhất định phải tinh mắt kiểm tra kỹ."
    }
  },
  {
    "id": "life-155",
    "hanzi": "假货",
    "pinyin": "jiǎhuò",
    "meaningVi": "hàng giả / hàng nhái",
    "pos": "Danh từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Từ thông dụng khi bàn về chất lượng hàng hóa hoặc cảnh giác khi mua giá quá rẻ.",
    "example": {
      "hanzi": "价格低得离谱的东西千万别买，八成是假货。",
      "pinyin": "Jiàgé dī de lípǔ de dōngxi qiānwàn bié mǎi, bāchéng shì jiǎhuò.",
      "meaningVi": "Đồ có giá rẻ một cách vô lý tuyệt đối đừng mua, tám phần là hàng giả."
    }
  },
  {
    "id": "life-156",
    "hanzi": "现货",
    "pinyin": "xiànhuò",
    "meaningVi": "hàng có sẵn",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Trái nghĩa với hàng đặt trước (预售), nghĩa là đặt xong có thể giao ngay.",
    "example": {
      "hanzi": "请问这款白色的鞋现在有现货吗？",
      "pinyin": "Qǐngwèn zhè kuǎn báisè de xié xiànzài yǒu xiànhuò ma?",
      "meaningVi": "Xin hỏi đôi giày màu trắng mẫu này hiện có hàng sẵn không ạ?"
    }
  },
  {
    "id": "life-157",
    "hanzi": "断货",
    "pinyin": "duànhuò",
    "meaningVi": "hết hàng / đứt hàng",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng khi một món đồ bán chạy tới mức kho hết sạch, tạm thời chưa có để bán.",
    "example": {
      "hanzi": "这个色号的口红太火了，全网都断货了。",
      "pinyin": "Zhège sèhào de kǒuhóng tài huǒ le, quánwǎng dōu duànhuò le.",
      "meaningVi": "Màu son này hot quá, cả mạng đều hết hàng sạch rồi."
    }
  },
  {
    "id": "life-158",
    "hanzi": "补货",
    "pinyin": "bǔhuò",
    "meaningVi": "nhập thêm hàng / bổ sung hàng",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Thường dùng để hỏi shop xem khi nào hàng hết sẽ có lại.",
    "example": {
      "hanzi": "客服说这个尺码下周三会重新补货。",
      "pinyin": "Kèfú shuō zhège chǐmǎ xià zhōusān huì chóngxīn bǔhuò.",
      "meaningVi": "Chăm sóc khách hàng nói cỡ này thứ Tư tuần sau sẽ nhập thêm hàng lại."
    }
  },
  {
    "id": "life-159",
    "hanzi": "退换货",
    "pinyin": "tuìhuànhuò",
    "meaningVi": "trả hàng và đổi hàng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Thuật ngữ chung cho dịch vụ hậu mãi đổi size/mẫu hoặc trả lại hàng khi mua sắm.",
    "example": {
      "hanzi": "吊牌别剪掉，方便以后需要时退换货。",
      "pinyin": "Diàopái bié jiǎndiào, fāngbiàn yǐhòu xūyào shí tuìhuànhuò.",
      "meaningVi": "Đừng cắt mác áo nhé, để sau này cần thì dễ đổi trả hàng."
    }
  },
  {
    "id": "life-160",
    "hanzi": "七天无理由",
    "pinyin": "qī tiān wú lǐyóu",
    "meaningVi": "đổi trả trong 7 ngày không cần lý do",
    "pos": "Cụm từ",
    "level": 4,
    "theme": "shopping-pay",
    "usageNoteVi": "Chính sách bảo vệ người mua tiêu chuẩn trên các sàn thương mại điện tử Trung Quốc (viết tắt của 七天无理由退货).",
    "example": {
      "hanzi": "这家店铺支持七天无理由退货，不合适可以退。",
      "pinyin": "Zhè jiā diànpù zhīchí qī tiān wú lǐyóu tuìhuò, bù héshì kěyǐ tuì.",
      "meaningVi": "Cửa hàng này hỗ trợ đổi trả 7 ngày không cần lý do, không vừa thì trả lại được."
    }
  },
  {
    "id": "life-161",
    "hanzi": "运费险",
    "pinyin": "yùnfèixiǎn",
    "meaningVi": "bảo hiểm phí vận chuyển",
    "pos": "Danh từ",
    "level": 4,
    "theme": "shopping-pay",
    "usageNoteVi": "Gói bảo hiểm nhỏ khi mua online giúp bù tiền ship chiều trả hàng nếu khách muốn hoàn đơn.",
    "example": {
      "hanzi": "下单时最好看看有没有送运费险，退货不花冤枉钱。",
      "pinyin": "Xiàdān shí zuìhǎo kànkan yǒu méiyǒu sòng yùnfèixiǎn, tuìhuò bù huā yuānwangqián.",
      "meaningVi": "Lúc đặt đơn tốt nhất xem có tặng bảo hiểm phí ship không, trả hàng đỡ tốn tiền oan."
    }
  },
  {
    "id": "life-162",
    "hanzi": "签收",
    "pinyin": "qiānshōu",
    "meaningVi": "ký nhận (bưu phẩm)",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng khi nhận hàng từ shipper hoặc xác nhận đã nhận bưu kiện trên app giao hàng.",
    "example": {
      "hanzi": "你的快递已经签收了，放门口了。",
      "pinyin": "Nǐ de kuàidì yǐjīng qiānshōu le, fàng ménkǒu le.",
      "meaningVi": "Đơn hàng của bạn đã được ký nhận rồi, để ở trước cửa ấy."
    }
  },
  {
    "id": "life-163",
    "hanzi": "拒收",
    "pinyin": "jùshōu",
    "meaningVi": "từ chối nhận hàng",
    "pos": "Động từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng khi kiểm tra thấy hàng bị hỏng, sai mẫu hoặc không muốn mua nữa nên từ chối nhận từ shipper.",
    "example": {
      "hanzi": "箱子都压变形了，我当场就选择了拒收。",
      "pinyin": "Xiāngzi dōu yā biànxíng le, wǒ dāngchǎng jiù xuǎnzé le jùshōu.",
      "meaningVi": "Thùng hàng bị đè móp méo hết rồi, tôi chọn từ chối nhận ngay tại chỗ luôn."
    }
  },
  {
    "id": "life-164",
    "hanzi": "菜鸟驿站",
    "pinyin": "Càiniǎo Yìzhàn",
    "meaningVi": "trạm nhận gửi hàng Cainiao",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Mạng lưới điểm giữ và nhận bưu kiện rất phổ biến ở các khu chung cư, trường đại học Trung Quốc.",
    "example": {
      "hanzi": "下班后我得顺路去菜鸟驿站拿一下包裹。",
      "pinyin": "Xiàbān hòu wǒ děi shùnlù qù Càiniǎo Yìzhàn ná yíxià bāoguǒ.",
      "meaningVi": "Tan làm xong tôi phải tiện đường ghé trạm Cainiao lấy kiện hàng."
    }
  },
  {
    "id": "life-165",
    "hanzi": "快递柜",
    "pinyin": "kuàidìguì",
    "meaningVi": "tủ nhận hàng tự động",
    "pos": "Danh từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Hệ thống tủ khóa thông minh đặt dưới sảnh chung cư/công ty; người nhận nhập mã hoặc quét QR để mở tủ lấy hàng.",
    "example": {
      "hanzi": "我不在家，麻烦把快递放进楼下的快递柜里。",
      "pinyin": "Wǒ bú zàijiā, máfan bǎ kuàidì fàngjìn lóuxià de kuàidìguì lǐ.",
      "meaningVi": "Tôi không có ở nhà, phiền anh bỏ hàng vào tủ nhận hàng dưới tầng giúp nhé."
    }
  },
  {
    "id": "life-166",
    "hanzi": "刷脸支付",
    "pinyin": "shuāliǎn zhīfù",
    "meaningVi": "thanh toán bằng nhận diện khuôn mặt",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Phương thức trả tiền nhanh tại siêu thị, cửa hàng tiện lợi không cần rút điện thoại.",
    "example": {
      "hanzi": "忘带手机也没关系，现在很多超市都支持刷脸支付。",
      "pinyin": "Wàng dài shǒujī yě méi guānxi, xiànzài hěn duō chāoshì dōu zhīchí shuāliǎn zhīfù.",
      "meaningVi": "Quên mang điện thoại cũng không sao, giờ nhiều siêu thị hỗ trợ thanh toán quét mặt rồi."
    }
  },
  {
    "id": "life-167",
    "hanzi": "零钱",
    "pinyin": "língqián",
    "meaningVi": "tiền lẻ / ví tiền nhỏ (trên WeChat)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Ngoài nghĩa tiền mặt mệnh giá nhỏ, trong WeChat Pay '零钱' là tên số dư ví điện tử.",
    "example": {
      "hanzi": "我微信零钱里只剩下十几块钱了。",
      "pinyin": "Wǒ Wēixìn língqián lǐ zhǐ shèngxià shí jǐ kuài qián le.",
      "meaningVi": "Trong ví WeChat của tôi chỉ còn lại hơn chục tệ thôi."
    }
  },
  {
    "id": "life-168",
    "hanzi": "账单",
    "pinyin": "zhàngdān",
    "meaningVi": "hóa đơn / sao kê chi tiêu",
    "pos": "Danh từ",
    "level": 3,
    "theme": "shopping-pay",
    "usageNoteVi": "Dùng cho cả hóa đơn thanh toán ở quán lẫn lịch sử chi tiêu hàng tháng trên app ngân hàng, ví điện tử.",
    "example": {
      "hanzi": "每月看一眼手机账单，才知道钱都花哪儿去了。",
      "pinyin": "Měiyuè kàn yì yǎn shǒujī zhàngdān, cái zhīdào qián dōu huā nǎr qù le.",
      "meaningVi": "Mỗi tháng liếc qua sao kê trên điện thoại mới biết tiền tiêu đi đâu hết."
    }
  },
  {
    "id": "life-169",
    "hanzi": "优惠价",
    "pinyin": "yōuhuìjià",
    "meaningVi": "giá ưu đãi",
    "pos": "Danh từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Mức giá đã giảm dành cho khuyến mãi, khách quen hoặc hội viên.",
    "example": {
      "hanzi": "老顾客今天下单可以享受八折优惠价。",
      "pinyin": "Lǎo gùkè jīntiān xiàdān kěyǐ xiǎngshòu bā zhé yōuhuìjià.",
      "meaningVi": "Khách quen đặt đơn hôm nay được hưởng giá ưu đãi giảm hai mươi phần trăm."
    }
  },
  {
    "id": "life-170",
    "hanzi": "买一送一",
    "pinyin": "mǎi yī sòng yī",
    "meaningVi": "mua một tặng một",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "shopping-pay",
    "usageNoteVi": "Khẩu hiệu khuyến mãi quen thuộc ở siêu thị, quán trà sữa hoặc cửa hàng thời trang.",
    "example": {
      "hanzi": "那家奶茶店新开业，今天全场买一送一。",
      "pinyin": "Nà jiā nǎichádiàn xīn kāiyè, jīntiān quánchǎng mǎi yī sòng yī.",
      "meaningVi": "Quán trà sữa kia mới khai trương, hôm nay toàn bộ menu mua một tặng một."
    }
  },
  {
    "id": "life-171",
    "hanzi": "搞定",
    "pinyin": "gǎodìng",
    "meaningVi": "giải quyết xong / lo liệu ổn thỏa",
    "pos": "Động từ",
    "level": 2,
    "theme": "daily-chat",
    "usageNoteVi": "Khẩu ngữ cực kỳ thông dụng khi bạn đã hoàn thành xong một việc khó hoặc thu xếp xong xuôi.",
    "example": {
      "hanzi": "别担心，这件事包在我身上，保证给你搞定。",
      "pinyin": "Bié dānxīn, zhè jiàn shì bāo zài wǒ shēnshang, bǎozhèng gěi nǐ gǎodìng.",
      "meaningVi": "Đừng lo, việc này cứ để tôi lo, bảo đảm giải quyết xong xuôi cho bạn."
    }
  },
  {
    "id": "life-172",
    "hanzi": "没门儿",
    "pinyin": "méiménr",
    "meaningVi": "đừng hòng / không đời nào",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Từ chối thẳng thừng hoặc trêu đùa thân mật khi đối phương đòi hỏi điều vô lý.",
    "example": {
      "hanzi": "想让我帮你抄作业？没门儿！",
      "meaningVi": "Muốn tôi chép bài tập hộ cậu á? Đừng hòng!",
      "pinyin": "Xiǎng ràng wǒ bāng nǐ chāo zuòyè? Méiménr!"
    }
  },
  {
    "id": "life-173",
    "hanzi": "拉倒吧",
    "pinyin": "lādǎo ba",
    "meaningVi": "thôi bỏ đi / dẹp đi",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Thường dùng với giọng điệu hơi chán nản hoặc không đồng tình để dừng một chuyện hoặc bỏ qua ý kiến của ai đó.",
    "example": {
      "hanzi": "就凭你那点技术还想赢他？拉倒吧！",
      "pinyin": "Jiù píng nǐ nà diǎn jìshù hái xiǎng yíng tā? Lādǎo ba!",
      "meaningVi": "Với chút trình độ đó của cậu mà đòi thắng anh ta á? Thôi dẹp đi!"
    }
  },
  {
    "id": "life-174",
    "hanzi": "得了吧",
    "pinyin": "déle ba",
    "meaningVi": "thôi đi / bớt giỡn đi",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Biểu thị sự không tin, không đồng ý hoặc muốn đối phương ngừng khoe khoang, phàn nàn.",
    "example": {
      "hanzi": "得了吧，你每次都说要减肥，结果天天吃夜宵。",
      "pinyin": "Déle ba, nǐ měicì dōu shuō yào jiǎnféi, jiéguǒ tiāntiān chī yèxiāo.",
      "meaningVi": "Thôi đi, lần nào cậu cũng bảo giảm cân mà kết quả ngày nào cũng ăn đêm."
    }
  },
  {
    "id": "life-175",
    "hanzi": "怪不得",
    "pinyin": "guàibude",
    "meaningVi": "thảo nào / hèn chi",
    "pos": "Liên từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Dùng khi vừa hiểu ra nguyên nhân của một sự việc khiến mình thắc mắc trước đó.",
    "example": {
      "hanzi": "怪不得他今天这么高兴，原来升职了。",
      "pinyin": "Guàibude tā jīntiān zhème gāoxìng, yuánlái shēngzhí le.",
      "meaningVi": "Thảo nào hôm nay anh ấy vui thế, hóa ra là được thăng chức."
    }
  },
  {
    "id": "life-176",
    "hanzi": "难怪",
    "pinyin": "nánguài",
    "meaningVi": "hèn gì / bảo sao",
    "pos": "Phó từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Tương tự '怪不得', có thể dùng khi mới nhận ra lý do hoặc đồng cảm rằng điều đó dễ hiểu.",
    "example": {
      "hanzi": "外头下这么大雨，难怪街上没几个人。",
      "pinyin": "Wàitou xià zhème dà yǔ, nánguài jiēshàng méi jǐ ge rén.",
      "meaningVi": "Ngoài trời mưa to thế này, bảo sao ngoài phố chẳng có mấy người."
    }
  },
  {
    "id": "life-177",
    "hanzi": "差点儿",
    "pinyin": "chàdiǎnr",
    "meaningVi": "suýt nữa / suýt chút nữa",
    "pos": "Phó từ",
    "level": 2,
    "theme": "daily-chat",
    "usageNoteVi": "Chỉ việc gì đó rất gần với việc xảy ra (thường là việc ngoài ý muốn hoặc nguy hiểm nhưng may chưa xảy ra).",
    "example": {
      "hanzi": "我早上睡过头，差点儿没赶上这趟地铁。",
      "pinyin": "Wǒ zǎoshang shuì guòtóu, chàdiǎnr méi gǎnshàng zhè tàng dìtiě.",
      "meaningVi": "Sáng nay tôi ngủ quên, suýt nữa thì lỡ chuyến tàu điện ngầm này."
    }
  },
  {
    "id": "life-178",
    "hanzi": "压根儿",
    "pinyin": "yàgēnr",
    "meaningVi": "vốn dĩ / ngay từ đầu đã",
    "pos": "Phó từ",
    "level": 4,
    "theme": "daily-chat",
    "usageNoteVi": "Thường đi kèm câu phủ định (压根儿没/压根儿不) để nhấn mạnh hoàn toàn không có chuyện đó.",
    "example": {
      "hanzi": "他压根儿就没打算参加今天的聚会。",
      "meaningVi": "Ngay từ đầu anh ta vốn đã chẳng định tham gia buổi tụ tập hôm nay.",
      "pinyin": "Tā yàgēnr jiù méi dǎsuàn cānjiā jīntiān de jùhuì."
    }
  },
  {
    "id": "life-179",
    "hanzi": "顺便",
    "pinyin": "shùnbiàn",
    "meaningVi": "tiện thể / nhân tiện",
    "pos": "Phó từ",
    "level": 2,
    "theme": "daily-chat",
    "usageNoteVi": "Làm thêm một việc nhỏ nhân lúc đang làm việc chính.",
    "example": {
      "hanzi": "你去楼下取快递的时候，顺便帮我买瓶水吧。",
      "pinyin": "Nǐ qù lóuxià qǔ kuàidì de shíhou, shùnbiàn bāng wǒ mǎi píng shuǐ ba.",
      "meaningVi": "Lúc xuống tầng lấy hàng, tiện thể mua giúp tôi chai nước nhé."
    }
  },
  {
    "id": "life-180",
    "hanzi": "顺路",
    "pinyin": "shùnlù",
    "meaningVi": "tiện đường",
    "pos": "Động từ",
    "level": 2,
    "theme": "daily-chat",
    "usageNoteVi": "Chỉ hai địa điểm nằm trên cùng một tuyến đường đi, không phải đi vòng.",
    "example": {
      "hanzi": "我回家刚好经过你家门口，很顺路，一起走吧。",
      "pinyin": "Wǒ huíjiā gānghǎo jīngguò nǐ jiā ménkǒu, hěn shùnlù, yìqǐ zǒu ba.",
      "meaningVi": "Tôi về nhà đúng lúc đi ngang qua cửa nhà bạn, rất tiện đường, đi cùng nhé."
    }
  },
  {
    "id": "life-181",
    "hanzi": "讲究",
    "pinyin": "jiǎngjiu",
    "meaningVi": "cầu kỳ / kỹ tính / chú trọng",
    "pos": "Tính từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Khi khen: tinh tế, có gu; khi nhận xét thói quen: rất chú trọng chi tiết, không xuề xòa.",
    "example": {
      "hanzi": "我爷爷喝茶特别讲究，水温差一点都不行。",
      "pinyin": "Wǒ yéye hē chá tèbié jiǎngjiu, shuǐwēn chà yìdiǎn dōu bù xíng.",
      "meaningVi": "Ông nội tôi uống trà đặc biệt cầu kỳ, nhiệt độ nước lệch một chút cũng không chịu."
    }
  },
  {
    "id": "life-182",
    "hanzi": "将就",
    "pinyin": "jiāngjiu",
    "meaningVi": "tạm bợ / xuề xòa cho qua",
    "pos": "Động từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Trái nghĩa với '讲究', dùng khi chấp nhận dùng tạm dù chưa hoàn toàn ưng ý.",
    "example": {
      "hanzi": "时间来不及了，中午就先吃点面包将就一下吧。",
      "pinyin": "Shíjiān láibují le, zhōngwǔ jiù xiān chī diǎn miànbāo jiāngjiu yíxià ba.",
      "meaningVi": "Không kịp giờ rồi, trưa nay ăn tạm chút bánh mì cho qua bữa đi."
    }
  },
  {
    "id": "life-183",
    "hanzi": "客气",
    "pinyin": "kèqi",
    "meaningVi": "khách sáo / lịch sự",
    "pos": "Tính từ",
    "level": 1,
    "theme": "daily-chat",
    "usageNoteVi": "Dùng trong câu '别客气' (đừng khách sáo) hoặc khen ai đó nhã nhặn, lễ phép.",
    "example": {
      "hanzi": "大家都是好朋友，千万别这么客气。",
      "pinyin": "Dàjiā dōu shì hǎo péngyou, qiānwàn bié zhème kèqi.",
      "meaningVi": "Mọi người đều là bạn tốt, tuyệt đối đừng khách sáo như thế."
    }
  },
  {
    "id": "life-184",
    "hanzi": "见外",
    "pinyin": "jiànwài",
    "meaningVi": "khách sáo như người ngoài / giữ kẽ",
    "pos": "Động từ",
    "level": 4,
    "theme": "daily-chat",
    "usageNoteVi": "Thân mật hơn '客气'; dùng khi bạn thân đối xử quá khách sáo khiến mình cảm thấy xa cách.",
    "example": {
      "hanzi": "这点小忙还要送礼，你也太见外了吧。",
      "pinyin": "Zhè diǎn xiǎo máng hái yào sònglǐ, nǐ yě tài jiànwài le ba.",
      "meaningVi": "Chút việc nhỏ này mà còn tặng quà nữa, cậu khách sáo như người ngoài quá rồi đấy."
    }
  },
  {
    "id": "life-185",
    "hanzi": "够意思",
    "pinyin": "gòu yìsi",
    "meaningVi": "chơi đẹp / hết lòng vì bạn bè",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Khen ai đó hào phóng, nghĩa khí, sẵn sàng giúp đỡ bạn bè hết mình.",
    "example": {
      "hanzi": "他大老远跑来帮我搬家，真够意思！",
      "pinyin": "Tā dà lǎoyuǎn pǎo lái bāng wǒ bānjiā, zhēn gòu yìsi!",
      "meaningVi": "Cậu ấy chạy từ tít xa tới giúp tôi chuyển nhà, đúng là chơi quá đẹp!"
    }
  },
  {
    "id": "life-186",
    "hanzi": "给力",
    "pinyin": "gěilì",
    "meaningVi": "đỉnh / xuất sắc / hỗ trợ cực tốt",
    "pos": "Tính từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Khẩu ngữ trẻ trung để khen người, thiết bị hay chính sách làm việc cực kỳ hiệu quả, ưng ý.",
    "example": {
      "hanzi": "新买的电脑运行速度太给力了，一点都不卡。",
      "pinyin": "Xīn mǎi de diànnǎo yùnxíng sùdù tài gěilì le, yìdiǎn dōu bù kǎ.",
      "meaningVi": "Máy tính mới mua chạy mượt đỉnh thật, chẳng bị giật lag chút nào."
    }
  },
  {
    "id": "life-187",
    "hanzi": "没辙",
    "pinyin": "méizhé",
    "meaningVi": "hết cách / bó tay",
    "pos": "Động từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Khẩu ngữ miền Bắc rất phổ biến, nghĩa tương đương '没办法' nhưng tự nhiên và sinh động hơn.",
    "example": {
      "hanzi": "孩子一哭闹起来，我真是拿他一点没辙。",
      "pinyin": "Háizi yì kūnào qǐlái, wǒ zhēn shì ná tā yìdiǎn méizhé.",
      "meaningVi": "Đứa nhỏ hễ khóc quấy lên là tôi thật sự bó tay với nó luôn."
    }
  },
  {
    "id": "life-188",
    "hanzi": "瞎说",
    "pinyin": "xiāshuō",
    "meaningVi": "nói bừa / nói linh tinh",
    "pos": "Động từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Dùng khi phủ nhận điều ai đó bịa đặt hoặc nói không có căn cứ ('别瞎说' = đừng nói bừa).",
    "example": {
      "hanzi": "没影儿的事你别瞎说，免得别人误会。",
      "pinyin": "Méiyǐngr de shì nǐ bié xiāshuō, miǎnde biérén wùhuì.",
      "meaningVi": "Chuyện không có thật cậu đừng nói bừa, kẻo người khác hiểu lầm."
    }
  },
  {
    "id": "life-189",
    "hanzi": "忽悠",
    "pinyin": "hūyou",
    "meaningVi": "chém gió dụ dỗ / lừa phỉnh",
    "pos": "Động từ",
    "level": 4,
    "theme": "daily-chat",
    "usageNoteVi": "Dùng khi ai đó dùng lời hoa mỹ để thuyết phục người khác tin hoặc mua thứ gì không đúng thực tế.",
    "example": {
      "hanzi": "他差点儿被那个推销员忽悠着办了年卡。",
      "pinyin": "Tā chàdiǎnr bèi nàge tuīxiāoyuán hūyouzhe bàn le niánkǎ.",
      "meaningVi": "Anh ấy suýt nữa bị nhân viên bán hàng kia dẻo miệng dụ làm thẻ năm."
    }
  },
  {
    "id": "life-190",
    "hanzi": "吹牛",
    "pinyin": "chuīniú",
    "meaningVi": "nổ / khoác lác",
    "pos": "Động từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Chỉ việc nói phóng đại, khoe khoang quá sự thật.",
    "example": {
      "hanzi": "少在这儿吹牛了，有本事你演示一遍看看。",
      "pinyin": "Shǎo zài zhèr chuīniú le, yǒu běnshi nǐ yǎnshì yíbiàn kànkan.",
      "meaningVi": "Bớt nổ ở đây đi, có giỏi thì làm thử một lượt xem nào."
    }
  },
  {
    "id": "life-191",
    "hanzi": "拍马屁",
    "pinyin": "pāi mǎpì",
    "meaningVi": "nịnh bợ / nịnh hót",
    "pos": "Động từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Thành ngữ khẩu ngữ mang sắc thái chê nhẹ hoặc trêu chọc người hay tâng bốc sếp hoặc người có quyền.",
    "example": {
      "hanzi": "我最讨厌那些只会拍马屁不干实事的人。",
      "pinyin": "Wǒ zuì tǎoyàn nàxiē zhǐ huì pāi mǎpì bú gàn shíshì de rén.",
      "meaningVi": "Tôi ghét nhất những người chỉ biết nịnh bợ mà không làm việc thực chất."
    }
  },
  {
    "id": "life-192",
    "hanzi": "装蒜",
    "pinyin": "zhuāngsuàn",
    "meaningVi": "giả ngây giả ngô / làm bộ không biết",
    "pos": "Động từ",
    "level": 4,
    "theme": "daily-chat",
    "usageNoteVi": "Khẩu ngữ chỉ người rõ ràng biết chuyện hoặc có liên quan nhưng cố tình giả vờ ngây thơ không hay biết.",
    "example": {
      "hanzi": "明明是你拿了我的笔，别在这儿装蒜了。",
      "pinyin": "Míngmíng shì nǐ ná le wǒ de bǐ, bié zài zhèr zhuāngsuàn le.",
      "meaningVi": "Rõ ràng là cậu lấy bút của tôi, đừng ở đây giả ngây giả ngô nữa."
    }
  },
  {
    "id": "life-193",
    "hanzi": "磨蹭",
    "pinyin": "móceng",
    "meaningVi": "lề mề / chậm chạp",
    "pos": "Động từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Hay dùng để giục ai đó làm nhanh lên vì họ cứ chần chừ mãi không xong.",
    "example": {
      "hanzi": "快点出门吧，别再磨蹭了，电影要开场了。",
      "pinyin": "Kuàidiǎn chūmén ba, bié zài móceng le, diànyǐng yào kāichǎng le.",
      "meaningVi": "Ra khỏi nhà nhanh lên, đừng lề mề nữa, phim sắp chiếu rồi."
    }
  },
  {
    "id": "life-194",
    "hanzi": "实在",
    "pinyin": "shízai",
    "meaningVi": "chân thành / thực thà / đầy đặn",
    "pos": "Tính từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Khi nói về người: thật thà, đáng tin; khi nói về đồ ăn/hàng hóa: đầy đặn, đáng đồng tiền.",
    "example": {
      "hanzi": "这家店给的菜量真实在，两个人根本吃不完。",
      "meaningVi": "Quán này cho phần ăn thật sự đầy đặn, hai người ăn không tài nào hết.",
      "pinyin": "Zhè jiā diàn gěi de càiliàng zhēn shízai, liǎng ge rén gēnběn chībuwán."
    }
  },
  {
    "id": "life-195",
    "hanzi": "痛快",
    "pinyin": "tòngkuai",
    "meaningVi": "sảng khoái / dứt khoát / thoải mái",
    "pos": "Tính từ",
    "level": 3,
    "theme": "daily-chat",
    "usageNoteVi": "Mô tả tính cách thẳng thắn, làm việc dứt khoát hoặc cảm giác cực kỳ sảng khoái.",
    "example": {
      "hanzi": "这人说话办事很痛快，从不拖泥带水。",
      "pinyin": "Zhè rén shuōhuà bànshì hěn tòngkuai, cóng bù tuōní-dàishuǐ.",
      "meaningVi": "Người này nói năng làm việc rất dứt khoát, chẳng bao giờ dây dưa."
    }
  },
  {
    "id": "life-196",
    "hanzi": "卷王",
    "pinyin": "juǎnwáng",
    "meaningVi": "trùm cày cuốc / vua cạnh tranh",
    "pos": "Danh từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Tiếng lóng chỉ đồng nghiệp hoặc bạn học cày ngày cày đêm khiến người xung quanh cũng bị áp lực theo.",
    "example": {
      "hanzi": "小李每天晚上十点才下班，简直是我们部门的卷王。",
      "pinyin": "Xiǎo Lǐ měitiān wǎnshang shí diǎn cái xiàbān, jiǎnzhí shì wǒmen bùmén de juǎnwáng.",
      "meaningVi": "Tiểu Lý tối nào cũng mười giờ mới tan làm, đúng là trùm cày cuốc của phòng tụi mình."
    }
  },
  {
    "id": "life-197",
    "hanzi": "摆烂",
    "pinyin": "bǎilàn",
    "meaningVi": "buông xuôi / mặc kệ đời",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Tiếng lóng chỉ thái độ thấy khó cứu vãn hoặc mệt mỏi quá nên chủ động buông bỏ, không cố gắng nữa.",
    "example": {
      "hanzi": "这次比赛肯定赢不了，大家干脆摆烂算了。",
      "pinyin": "Zhè cì bǐsài kěndìng yíngbùliǎo, dàjiā gàncuì bǎilàn suànle.",
      "meaningVi": "Cuộc thi lần này chắc chắn không thắng nổi, mọi người thôi buông xuôi luôn cho rồi."
    }
  },
  {
    "id": "life-198",
    "hanzi": "甩锅",
    "pinyin": "shuǎiguō",
    "meaningVi": "đổ trách nhiệm / đá bóng trách nhiệm",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Từ công sở quen thuộc chỉ hành vi đẩy lỗi của mình sang cho đồng nghiệp hoặc bộ phận khác.",
    "example": {
      "hanzi": "项目出了问题应该想办法解决，而不是互相甩锅。",
      "pinyin": "Xiàngmù chū le wèntí yīnggāi xiǎng bànfǎ jiějué, ér búshì hùxiāng shuǎiguō.",
      "meaningVi": "Dự án gặp sự cố thì nên tìm cách giải quyết, chứ không phải đổ lỗi qua lại cho nhau."
    }
  },
  {
    "id": "life-199",
    "hanzi": "背锅",
    "pinyin": "bēiguō",
    "meaningVi": "chịu trận thay / gánh lỗi oan",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Trái với '甩锅', chỉ việc phải đứng ra gánh trách nhiệm cho lỗi sai do người khác gây ra.",
    "example": {
      "hanzi": "明明不是我负责的部分，最后却让我来背锅。",
      "pinyin": "Míngmíng búshì wǒ fùzé de bùfen, zuìhòu què ràng wǒ lái bēiguō.",
      "meaningVi": "Rõ ràng không phải phần việc tôi phụ trách, cuối cùng lại bắt tôi đứng ra gánh lỗi."
    }
  },
  {
    "id": "life-200",
    "hanzi": "划水",
    "pinyin": "huáshuǐ",
    "meaningVi": "làm việc đối phó / ăn theo làm ít",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Chỉ việc làm việc nhóm hoặc đi làm nhưng chỉ làm cho có, không bỏ công sức thực sự.",
    "example": {
      "hanzi": "小组作业最怕遇到那种一直划水不干活的队友。",
      "pinyin": "Xiǎozǔ zuòyè zuì pà yùdào nàzhǒng yìzhí huáshuǐ bú gànhuó de duìyǒu.",
      "meaningVi": "Làm bài tập nhóm sợ nhất gặp kiểu đồng đội cứ lười biếng đối phó không chịu làm."
    }
  },
  {
    "id": "life-201",
    "hanzi": "复盘",
    "pinyin": "fùpán",
    "meaningVi": "tổng kết rút kinh nghiệm",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Gốc từ cờ vây (bày lại bàn cờ để xem lại nước đi), nay là thuật ngữ công sở để rà soát lại dự án đã làm.",
    "example": {
      "hanzi": "活动结束后，明天上午我们开个会复盘一下。",
      "pinyin": "Huódòng jiéshù hòu, míngtiān shàngwǔ wǒmen kāi ge huì fùpán yíxià.",
      "meaningVi": "Sau khi sự kiện kết thúc, sáng mai chúng ta họp tổng kết rút kinh nghiệm một chút nhé."
    }
  },
  {
    "id": "life-202",
    "hanzi": "落地",
    "pinyin": "luòdì",
    "meaningVi": "triển khai thực tế / đi vào thực thi",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Thuật ngữ công việc chỉ việc biến ý tưởng, kế hoạch trên giấy thành hành động cụ thể.",
    "example": {
      "hanzi": "这个方案听起来不错，但具体怎么落地还得讨论。",
      "pinyin": "Zhège fāng'àn tīng qǐlái búcuò, dàn jùtǐ zěnme luòdì hái děi tǎolùn.",
      "meaningVi": "Phương án này nghe có vẻ ổn, nhưng triển khai thực tế thế nào vẫn phải bàn thêm."
    }
  },
  {
    "id": "life-203",
    "hanzi": "对齐",
    "pinyin": "duìqí",
    "meaningVi": "đồng bộ thông tin / thống nhất",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Từ thông dụng trong công ty công nghệ khi hai bên trao đổi để thống nhất mục tiêu, tiến độ.",
    "example": {
      "hanzi": "下午两点咱们先跟设计团队对齐一下需求。",
      "pinyin": "Xiàwǔ liǎng diǎn zánmen xiān gēn shèjì tuánduì duìqí yíxià xūqiú.",
      "meaningVi": "Hai giờ chiều nay tụi mình thống nhất lại yêu cầu với đội thiết kế trước đã."
    }
  },
  {
    "id": "life-204",
    "hanzi": "赋能",
    "pinyin": "fùnéng",
    "meaningVi": "trao quyền / tăng cường năng lực",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Từ khóa quản trị và kinh doanh hiện đại, chỉ việc cung cấp công cụ hoặc kiến thức để đội ngũ làm tốt hơn.",
    "example": {
      "hanzi": "这套新工具主要是为了给一线员工赋能，提高效率。",
      "pinyin": "Zhè tào xīn gōngjù zhǔyào shì wèile gěi yīxiàn yuángōng fùnéng, tígāo xiàolǜ.",
      "meaningVi": "Bộ công cụ mới này chủ yếu để hỗ trợ tăng năng lực cho nhân viên tuyến đầu, nâng cao hiệu suất."
    }
  },
  {
    "id": "life-205",
    "hanzi": "抓手",
    "pinyin": "zhuāshǒu",
    "meaningVi": "điểm tựa / đòn bẩy then chốt",
    "pos": "Danh từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Thuật ngữ báo cáo công việc chỉ khâu mấu chốt để bám vào đó triển khai giải pháp.",
    "example": {
      "hanzi": "我们要以用户体验为抓手，全面优化产品细节。",
      "pinyin": "Wǒmen yào yǐ yònghù tǐyàn wéi zhuāshǒu, quánmiàn yōuhuà chǎnpǐn xìjié.",
      "meaningVi": "Chúng ta cần lấy trải nghiệm người dùng làm điểm tựa then chốt để tối ưu toàn diện chi tiết sản phẩm."
    }
  },
  {
    "id": "life-206",
    "hanzi": "汇报",
    "pinyin": "huìbào",
    "meaningVi": "báo cáo (với cấp trên)",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Dùng khi trình bày tiến độ công việc hoặc kết quả nghiên cứu trước sếp hoặc giảng viên.",
    "example": {
      "hanzi": "这个项目的最新进度，我待会儿向经理汇报。",
      "pinyin": "Zhège xiàngmù de zuìxīn jìndù, wǒ dāihuìr xiàng jīnglǐ huìbào.",
      "meaningVi": "Tiến độ mới nhất của dự án này lát nữa tôi sẽ báo cáo với quản lý."
    }
  },
  {
    "id": "life-207",
    "hanzi": "周报",
    "pinyin": "zhōubào",
    "meaningVi": "báo cáo tuần",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Bản tổng hợp công việc đã làm trong tuần và kế hoạch tuần tới mà nhân viên thường gửi vào thứ Sáu.",
    "example": {
      "hanzi": "周五下午最头疼的事就是写周报。",
      "pinyin": "Zhōuwǔ xiàwǔ zuì tóuténg de shì jiùshì xiě zhōubào.",
      "meaningVi": "Việc đau đầu nhất vào chiều thứ Sáu là viết báo cáo tuần."
    }
  },
  {
    "id": "life-208",
    "hanzi": "例会",
    "pinyin": "lìhuì",
    "meaningVi": "cuộc họp định kỳ",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Buổi họp cố định hàng tuần hoặc hàng tháng của nhóm/công ty.",
    "example": {
      "hanzi": "每周一早上九点我们部门都要开例会。",
      "pinyin": "Měi zhōuyī zǎoshang jiǔ diǎn wǒmen bùmén dōu yào kāi lìhuì.",
      "meaningVi": "Chín giờ sáng thứ Hai hàng tuần phòng chúng tôi đều phải họp định kỳ."
    }
  },
  {
    "id": "life-209",
    "hanzi": "团建",
    "pinyin": "tuánjiàn",
    "meaningVi": "team building (hoạt động gắn kết nhóm)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Viết tắt của '团队建设', chỉ các buổi ăn uống, du lịch hoặc trò chơi tập thể của công ty.",
    "example": {
      "hanzi": "公司下个月打算组织大家去郊区团建两天。",
      "pinyin": "Gōngsī xià ge yuè dǎsuàn zǔzhī dàjiā qù jiāoqū tuánjiàn liǎng tiān.",
      "meaningVi": "Tháng sau công ty định tổ chức cho mọi người đi ngoại ô team building hai ngày."
    }
  },
  {
    "id": "life-210",
    "hanzi": "裁员",
    "pinyin": "cáiyuán",
    "meaningVi": "cắt giảm nhân sự / sa thải",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Từ nhạy cảm ở công sở khi công ty thu hẹp quy mô để giảm chi phí.",
    "example": {
      "hanzi": "听说行业大环境不好，不少公司都在裁员。",
      "pinyin": "Tīngshuō hángyè dà huánjìng bù hǎo, bùshǎo gōngsī dōu zài cáiyuán.",
      "meaningVi": "Nghe nói tình hình chung của ngành không tốt, khá nhiều công ty đang cắt giảm nhân sự."
    }
  },
  {
    "id": "life-211",
    "hanzi": "裸辞",
    "pinyin": "luǒcí",
    "meaningVi": "nghỉ việc khi chưa có chỗ mới",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Ghép từ '裸' (trần/không ràng buộc) + '辞' (nghỉ việc), chỉ việc xin nghỉ ngay mà chưa tìm được việc kế tiếp.",
    "example": {
      "hanzi": "在没有找到下家之前，千万不要冲动裸辞。",
      "pinyin": "Zài méiyǒu zhǎodào xiàjiā zhīqián, qiānwàn búyào chōngdòng luǒcí.",
      "meaningVi": "Trước khi tìm được chỗ làm mới, tuyệt đối đừng bốc đồng nghỉ việc tay trắng."
    }
  },
  {
    "id": "life-212",
    "hanzi": "转正",
    "pinyin": "zhuǎnzhèng",
    "meaningVi": "chuyển thành nhân viên chính thức",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Dùng khi kết thúc thời gian thử việc hoặc thực tập và ký hợp đồng chính thức.",
    "example": {
      "hanzi": "恭喜你顺利通过考核，下个月正式转正了！",
      "pinyin": "Gōngxǐ nǐ shùnlì tōngguò kǎohé, xià ge yuè zhèngshì zhuǎnzhèng le!",
      "meaningVi": "Chúc mừng bạn đã vượt qua đánh giá suôn sẻ, tháng sau chính thức lên nhân viên chính thức rồi!"
    }
  },
  {
    "id": "life-213",
    "hanzi": "试用期",
    "pinyin": "shìyòngqī",
    "meaningVi": "thời gian thử việc",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Khoảng thời gian đánh giá nhân viên mới (thường kéo dài 1–6 tháng).",
    "example": {
      "hanzi": "我在新公司的试用期是三个月，工资打八折。",
      "pinyin": "Wǒ zài xīn gōngsī de shìyòngqī shì sān ge yuè, gōngzī dǎ bā zhé.",
      "meaningVi": "Thời gian thử việc của tôi ở công ty mới là ba tháng, lương hưởng tám mươi phần trăm."
    }
  },
  {
    "id": "life-214",
    "hanzi": "五险一金",
    "pinyin": "wǔxiǎn-yījīn",
    "meaningVi": "5 loại bảo hiểm và 1 quỹ nhà ở",
    "pos": "Danh từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Chế độ phúc lợi chuẩn ở Trung Quốc gồm bảo hiểm hưu trí, y tế, thất nghiệp, tai nạn, thai sản và quỹ tiết kiệm nhà ở.",
    "example": {
      "hanzi": "找工作时一定要问清楚入职后交不交五险一金。",
      "pinyin": "Zhǎo gōngzuò shí yídìng yào wèn qīngchu rùzhí hòu jiāo bu jiāo wǔxiǎn-yījīn.",
      "meaningVi": "Khi tìm việc nhất định phải hỏi rõ sau khi vào làm có đóng bảo hiểm và quỹ nhà ở đầy đủ không."
    }
  },
  {
    "id": "life-215",
    "hanzi": "年终奖",
    "pinyin": "niánzhōngjiǎng",
    "meaningVi": "thưởng cuối năm / thưởng Tết",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Khoản tiền thưởng tổng kết năm trước Tết Âm lịch, điều mà người đi làm mong chờ nhất.",
    "example": {
      "hanzi": "大家年底都在盼着公司多发点年终奖。",
      "pinyin": "Dàjiā niándǐ dōu zài pànzhe gōngsī duō fā diǎn niánzhōngjiǎng.",
      "meaningVi": "Cuối năm ai cũng mong công ty phát thêm chút tiền thưởng cuối năm."
    }
  },
  {
    "id": "life-216",
    "hanzi": "绩点",
    "pinyin": "jìdiǎn",
    "meaningVi": "điểm trung bình tích lũy (GPA)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Từ thông dụng ở bậc đại học để tính điểm xét học bổng, du học hoặc học tiếp lên thạc sĩ.",
    "example": {
      "hanzi": "想申请奖学金，这学期的绩点必须保持在前十名。",
      "pinyin": "Xiǎng shēnqǐng jiǎngxuéjīn, zhè xuéqī de jìdiǎn bìxū bǎochí zài qián shí míng.",
      "meaningVi": "Muốn xin học bổng thì điểm tích lũy học kỳ này phải giữ trong top mười."
    }
  },
  {
    "id": "life-217",
    "hanzi": "保研",
    "pinyin": "bǎoyán",
    "meaningVi": "được tuyển thẳng lên thạc sĩ",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Viết tắt của '免试推荐研究生': sinh viên xuất sắc được miễn thi đầu vào thạc sĩ.",
    "example": {
      "hanzi": "他大学四年成绩一直名列前茅，成功保研到北大。",
      "pinyin": "Tā dàxué sì nián chéngjì yìzhí míngliè-qiánmáo, chénggōng bǎoyán dào Běidà.",
      "meaningVi": "Thành tích bốn năm đại học của cậu ấy luôn đứng đầu, được tuyển thẳng thạc sĩ vào Đại học Bắc Kinh."
    }
  },
  {
    "id": "life-218",
    "hanzi": "考研",
    "pinyin": "kǎoyán",
    "meaningVi": "thi cao học (thi tuyển thạc sĩ)",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Kỳ thi tuyển sinh sau đại học toàn quốc rất cạnh tranh tại Trung Quốc.",
    "example": {
      "hanzi": "图书馆里坐满了正在努力复习考研的同学。",
      "pinyin": "Túshūguǎn lǐ zuòmǎn le zhèngzài nǔlì fùxí kǎoyán de tóngxué.",
      "meaningVi": "Trong thư viện ngồi kín các bạn sinh viên đang chăm chỉ ôn thi cao học."
    }
  },
  {
    "id": "life-219",
    "hanzi": "刷题",
    "pinyin": "shuātí",
    "meaningVi": "cày đề / làm thật nhiều bài tập",
    "pos": "Động từ",
    "level": 3,
    "theme": "work-study",
    "usageNoteVi": "Dùng khi ôn thi HSK, thi đại học hoặc luyện đề phỏng vấn lập trình với số lượng lớn.",
    "example": {
      "hanzi": "备考阶段光看书不够，还得每天坚持刷题。",
      "pinyin": "Bèikǎo jiēduàn guāng kànshū búgòu, hái děi měitiān jiānchí shuātí.",
      "meaningVi": "Giai đoạn ôn thi chỉ đọc sách thôi chưa đủ, còn phải kiên trì cày đề mỗi ngày."
    }
  },
  {
    "id": "life-220",
    "hanzi": "押题",
    "pinyin": "yātí",
    "meaningVi": "đoán đề / tủ đề thi",
    "pos": "Động từ",
    "level": 4,
    "theme": "work-study",
    "usageNoteVi": "Chỉ việc dự đoán những câu hỏi hoặc chủ đề có khả năng ra trong kỳ thi sắp tới.",
    "example": {
      "hanzi": "平时学扎实才最稳妥，不能全靠老师押题。",
      "pinyin": "Píngshí xué zhāshi cái zuì wěntuǒ, bù néng quán kào lǎoshī yātí.",
      "meaningVi": "Bình thường học chắc chắn mới yên tâm nhất, không thể trông chờ hoàn toàn vào thầy cô đoán đề."
    }
  },
  {
    "id": "life-221",
    "hanzi": "早高峰",
    "pinyin": "zǎogāofēng",
    "meaningVi": "giờ cao điểm buổi sáng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Khung giờ đi làm đi học buổi sáng (thường khoảng 7:30–9:00) khi đường và tàu điện đông nghịt.",
    "example": {
      "hanzi": "早上八点正是早高峰，地铁里挤得连站的地方都没有。",
      "pinyin": "Zǎoshang bā diǎn zhèngshì zǎogāofēng, dìtiě lǐ jǐ de lián zhàn de dìfang dōu méiyǒu.",
      "meaningVi": "Tám giờ sáng đúng vào giờ cao điểm sáng, trong tàu điện đông đến mức chỗ đứng cũng không có."
    }
  },
  {
    "id": "life-222",
    "hanzi": "晚高峰",
    "pinyin": "wǎngāofēng",
    "meaningVi": "giờ cao điểm buổi tối",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Khung giờ tan tầm buổi chiều tối (khoảng 17:30–19:30), xe cộ hay ùn tắc.",
    "example": {
      "hanzi": "咱们早点出发，避开晚高峰再走吧。",
      "pinyin": "Zánmen zǎodiǎn chūfā, bìkāi wǎngāofēng zài zǒu ba.",
      "meaningVi": "Tụi mình xuất phát sớm chút, tránh giờ cao điểm tối hãy đi nhé."
    }
  },
  {
    "id": "life-223",
    "hanzi": "蹭车",
    "pinyin": "cèngchē",
    "meaningVi": "đi ké xe / đi nhờ xe",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Khẩu ngữ thân mật khi xin đi nhờ xe của bạn bè hoặc đồng nghiệp cùng đường.",
    "example": {
      "hanzi": "我车送去修了，今天能蹭车跟你一起回去吗？",
      "pinyin": "Wǒ chē sòng qù xiū le, jīntiān néng cèngchē gēn nǐ yìqǐ huíqù ma?",
      "meaningVi": "Xe tôi đem đi sửa rồi, hôm nay cho tôi đi ké xe về cùng bạn được không?"
    }
  },
  {
    "id": "life-224",
    "hanzi": "顺风车",
    "pinyin": "shùnfēngchē",
    "meaningVi": "xe đi nhờ tiện chuyến (chia tiền xăng)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Dịch vụ đặt xe đi chung trên app với chủ xe chạy cùng tuyến đường, giá rẻ hơn taxi rất nhiều.",
    "example": {
      "hanzi": "回家过年买不到火车票，我约了一辆顺风车。",
      "pinyin": "Huíjiā guònián mǎibúdào huǒchēpiào, wǒ yuē le yí liàng shùnfēngchē.",
      "meaningVi": "Về quê ăn Tết không mua được vé tàu, tôi đặt một chuyến xe tiện chuyến rồi."
    }
  },
  {
    "id": "life-225",
    "hanzi": "专车",
    "pinyin": "zhuānchē",
    "meaningVi": "xe riêng cao cấp (trên app gọi xe)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Hạng xe dịch vụ chất lượng cao trên Didi/app gọi xe, tài xế mặc đồng phục và xe rộng rãi sạch sẽ.",
    "example": {
      "hanzi": "接重要客户的时候，公司都会提前叫好专车。",
      "pinyin": "Jiē zhòngyào kèhù de shíhou, gōngsī dōu huì tíqián jiàohǎo zhuānchē.",
      "meaningVi": "Lúc đón khách hàng quan trọng, công ty đều đặt trước xe riêng cao cấp."
    }
  },
  {
    "id": "life-226",
    "hanzi": "拼团游",
    "pinyin": "pīntuányóu",
    "meaningVi": "du lịch ghép tour",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Hình thức đăng ký tour ghép cùng nhiều du khách khác để tiết kiệm chi phí xe và hướng dẫn viên.",
    "example": {
      "hanzi": "爸妈年纪大了，报个拼团游省心又安全。",
      "pinyin": "Bàmā niánjì dà le, bào ge pīntuányóu shěngxīn yòu ānquán.",
      "meaningVi": "Bố mẹ lớn tuổi rồi, đăng ký tour ghép vừa nhàn đầu vừa an toàn."
    }
  },
  {
    "id": "life-227",
    "hanzi": "自由行",
    "pinyin": "zìyóuxíng",
    "meaningVi": "du lịch tự túc",
    "pos": "Danh từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Trái với đi tour theo đoàn, tự lên lịch trình, tự đặt vé và khách sạn theo sở thích.",
    "example": {
      "hanzi": "年轻人出去玩大多喜欢自由行，时间比较灵活。",
      "pinyin": "Niánqīngrén chūqù wán dàduō xǐhuan zìyóuxíng, shíjiān bǐjiào línghuó.",
      "meaningVi": "Giới trẻ đi chơi phần lớn thích du lịch tự túc, thời gian khá linh hoạt."
    }
  },
  {
    "id": "life-228",
    "hanzi": "穷游",
    "pinyin": "qióngyóu",
    "meaningVi": "du lịch bụi tiết kiệm",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Cách đi du lịch tối giản chi phí (ở hostel, đi tàu chậm, tự tìm quán bình dân) nhưng vẫn trải nghiệm sâu.",
    "example": {
      "hanzi": "上大学那会儿，我背着包穷游过好几个城市。",
      "pinyin": "Shàng dàxué nàhuìr, wǒ bēizhe bāo qióngyóu guò hǎo jǐ ge chéngshì.",
      "meaningVi": "Hồi học đại học, tôi đeo ba lô du lịch bụi tiết kiệm qua mấy thành phố liền."
    }
  },
  {
    "id": "life-229",
    "hanzi": "打卡点",
    "pinyin": "dǎkǎdiǎn",
    "meaningVi": "điểm check-in",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Địa điểm nổi tiếng hoặc góc chụp ảnh đẹp mà khách du lịch hay ghé chụp ảnh lưu niệm.",
    "example": {
      "hanzi": "这面涂鸦墙是最近年轻人最喜欢的拍照打卡点。",
      "pinyin": "Zhè miàn túyāqiáng shì zuìjìn niánqīngrén zuì xǐhuan de pāizhào dǎkǎdiǎn.",
      "meaningVi": "Bức tường vẽ graffiti này là điểm check-in chụp ảnh giới trẻ thích nhất gần đây."
    }
  },
  {
    "id": "life-230",
    "hanzi": "网红景点",
    "pinyin": "wǎnghóng jǐngdiǎn",
    "meaningVi": "điểm tham quan hot trên mạng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Danh lam hoặc khu vui chơi bỗng nổi rần rần nhờ video ngắn trên mạng xã hội.",
    "example": {
      "hanzi": "节假日的网红景点人山人海，拍照全靠抢位置。",
      "pinyin": "Jiéjiàrì de wǎnghóng jǐngdiǎn rénshān-rénhǎi, pāizhào quán kào qiǎng wèizhi.",
      "meaningVi": "Điểm du lịch hot trên mạng vào dịp lễ đông nghịt người, chụp ảnh toàn phải tranh chỗ."
    }
  },
  {
    "id": "life-231",
    "hanzi": "避雷",
    "pinyin": "bìléi",
    "meaningVi": "né chỗ dở / cảnh báo tránh xa",
    "pos": "Động từ",
    "level": 4,
    "theme": "travel-commute",
    "usageNoteVi": "Dùng nhiều trên Xiaohongshu để khuyên người khác né quán ăn dở, khách sạn tệ hoặc bẫy du lịch.",
    "example": {
      "hanzi": "出发前先看几篇避雷帖，能少走很多弯路。",
      "pinyin": "Chūfā qián xiān kàn jǐ piān bìléi tiě, néng shǎo zǒu hěn duō wānlù.",
      "meaningVi": "Trước khi đi xem vài bài cảnh báo né bẫy, sẽ đỡ đi lòng vòng mất tiền oan lắm."
    }
  },
  {
    "id": "life-232",
    "hanzi": "踩雷",
    "pinyin": "cǎiléi",
    "meaningVi": "dính bẫy / gặp phải đồ hoặc dịch vụ tệ",
    "pos": "Động từ",
    "level": 4,
    "theme": "travel-commute",
    "usageNoteVi": "Ngược với '避雷', nghĩa là lỡ chọn nhầm chỗ ăn ở hoặc sản phẩm cực kỳ thất vọng.",
    "example": {
      "hanzi": "没看评价就订了这家酒店，结果狠狠踩雷了。",
      "pinyin": "Méi kàn píngjià jiù dìng le zhè jiā jiǔdiàn, jiéguǒ hěnhěn cǎiléi le.",
      "meaningVi": "Chưa xem đánh giá đã đặt khách sạn này, kết quả dính phải chỗ tệ hết sức."
    }
  },
  {
    "id": "life-233",
    "hanzi": "淡季",
    "pinyin": "dànjì",
    "meaningVi": "mùa thấp điểm",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Thời điểm ít khách du lịch, giá vé máy bay và phòng khách sạn thường rẻ hơn hẳn.",
    "example": {
      "hanzi": "趁着旅游淡季去海边，不仅人少，机票还便宜。",
      "pinyin": "Chènzhe lǚyóu dànjì qù hǎibiān, bùjǐn rén shǎo, jīpiào hái piányi.",
      "meaningVi": "Tranh thủ mùa du lịch thấp điểm đi biển, không chỉ vắng người mà vé máy bay còn rẻ."
    }
  },
  {
    "id": "life-234",
    "hanzi": "旺季",
    "pinyin": "wàngjì",
    "meaningVi": "mùa cao điểm",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Mùa du lịch đông đúc nhất (như kỳ nghỉ hè, Quốc khánh), mọi chi phí đều tăng cao.",
    "example": {
      "hanzi": "旅游旺季酒店价格翻倍，最好提前一个月预订。",
      "pinyin": "Lǚyóu wàngjì jiǔdiàn jiàgé fānbèi, zuìhǎo tíqián yí ge yuè yùdìng.",
      "meaningVi": "Mùa du lịch cao điểm giá khách sạn tăng gấp đôi, tốt nhất đặt trước một tháng."
    }
  },
  {
    "id": "life-235",
    "hanzi": "退票",
    "pinyin": "tuìpiào",
    "meaningVi": "trả vé / hủy vé",
    "pos": "Động từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Dùng khi đổi kế hoạch nên hủy vé tàu, vé máy bay hoặc vé tham quan để lấy lại tiền.",
    "example": {
      "hanzi": "临时有事去不了了，我得赶紧在网上退票。",
      "meaningVi": "Đột xuất có việc không đi được rồi, tôi phải mau chóng hủy vé trên mạng.",
      "pinyin": "Línshí yǒushì qùbuliǎo le, wǒ děi gǎnjǐn zài wǎngshàng tuìpiào."
    }
  },
  {
    "id": "life-236",
    "hanzi": "改签",
    "pinyin": "gǎiqiān",
    "meaningVi": "đổi giờ / đổi chuyến (vé tàu, máy bay)",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Đổi sang chuyến khác hoặc ngày khác trên cùng một vé đã mua mà không cần hủy vé cũ.",
    "example": {
      "hanzi": "如果赶不上这班火车，可以在手机上免费改签下一班。",
      "pinyin": "Rúguǒ gǎnbushàng zhè bān huǒchē, kěyǐ zài shǒujī shàng miǎnfèi gǎiqiān xià yì bān.",
      "meaningVi": "Nếu không kịp chuyến tàu này, có thể đổi sang chuyến sau miễn phí ngay trên điện thoại."
    }
  },
  {
    "id": "life-237",
    "hanzi": "候补",
    "pinyin": "hòubǔ",
    "meaningVi": "xếp hàng chờ vé (danh sách chờ 12306)",
    "pos": "Động từ",
    "level": 4,
    "theme": "travel-commute",
    "usageNoteVi": "Tính năng cực kỳ quen thuộc khi đặt vé tàu cao tốc Trung Quốc hết vé: đăng ký chờ để hệ thống tự mua khi có người trả vé.",
    "example": {
      "hanzi": "春运车票卖光了，我只好先交钱提交候补订单。",
      "pinyin": "Chūnyùn chēpiào màiguāng le, wǒ zhǐhǎo xiān jiāo qián tíjiāo hòubǔ dìngdān.",
      "meaningVi": "Vé tàu dịp Tết bán hết sạch rồi, tôi đành nộp tiền đặt đơn chờ vé trước vậy."
    }
  },
  {
    "id": "life-238",
    "hanzi": "过安检",
    "pinyin": "guò ānjiǎn",
    "meaningVi": "qua cửa kiểm tra an ninh",
    "pos": "Động từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Bắt buộc khi đi máy bay, tàu cao tốc và cả tàu điện ngầm tại Trung Quốc.",
    "example": {
      "hanzi": "过安检时记得把水杯和电脑单独拿出来。",
      "pinyin": "Guò ānjiǎn shí jìde bǎ shuǐbēi hé diànnǎo dāndú ná chūlái.",
      "meaningVi": "Khi qua cửa kiểm tra an ninh nhớ lấy riêng bình nước và máy tính xách tay ra."
    }
  },
  {
    "id": "life-239",
    "hanzi": "登机口",
    "pinyin": "dēngjīkǒu",
    "meaningVi": "cổng lên máy bay",
    "pos": "Danh từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Từ cần biết khi di chuyển trong sân bay để tìm đúng cửa ra tàu bay.",
    "example": {
      "hanzi": "广播通知我们的登机口临时改到了十二号。",
      "pinyin": "Guǎngbō tōngzhī wǒmen de dēngjīkǒu línshí gǎidào le shí'èr hào.",
      "meaningVi": "Loa thông báo cổng lên máy bay của chúng ta tạm thời đổi sang cửa số mười hai."
    }
  },
  {
    "id": "life-240",
    "hanzi": "托运",
    "pinyin": "tuōyùn",
    "meaningVi": "ký gửi (hành lý)",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Dùng tại quầy làm thủ tục sân bay cho vali lớn hoặc chất lỏng vượt quá dung tích xách tay.",
    "example": {
      "hanzi": "超过一百毫升的液体必须办理行李托运。",
      "pinyin": "Chāoguò yìbǎi háoshēng de yètǐ bìxū bànlǐ xíngli tuōyùn.",
      "meaningVi": "Chất lỏng vượt quá một trăm mililít bắt buộc phải làm thủ tục ký gửi hành lý."
    }
  },
  {
    "id": "life-241",
    "hanzi": "行李箱",
    "pinyin": "xínglixiāng",
    "meaningVi": "va li kéo",
    "pos": "Danh từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Chỉ chiếc va li du lịch nói chung (tiếng nói còn hay gọi là '拉杆箱').",
    "example": {
      "hanzi": "这个二十寸的行李箱正好可以直接带上飞机。",
      "pinyin": "Zhège èrshí cùn de xínglixiāng zhènghǎo kěyǐ zhíjiē dài shàng fēijī.",
      "meaningVi": "Chiếc va li cỡ hai mươi inch này vừa khéo có thể xách thẳng lên máy bay."
    }
  },
  {
    "id": "life-242",
    "hanzi": "房卡",
    "pinyin": "fángkǎ",
    "meaningVi": "thẻ phòng khách sạn",
    "pos": "Danh từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Thẻ từ dùng để mở cửa phòng và cắm bật điện trong khách sạn.",
    "example": {
      "hanzi": "出门的时候别忘了带房卡，要不然回不来。",
      "pinyin": "Chūmén de shíhou bié wàng le dài fángkǎ, yàoburán huíbulái.",
      "meaningVi": "Lúc ra khỏi phòng đừng quên mang theo thẻ phòng nhé, không thì không vào lại được đâu."
    }
  },
  {
    "id": "life-243",
    "hanzi": "退房",
    "pinyin": "tuìfáng",
    "meaningVi": "trả phòng (check-out)",
    "pos": "Động từ",
    "level": 2,
    "theme": "travel-commute",
    "usageNoteVi": "Thủ tục bàn giao lại phòng và thẻ phòng tại quầy lễ tân khi kết thúc kỳ nghỉ.",
    "example": {
      "hanzi": "这家酒店规定中午十二点前必须办理退房。",
      "pinyin": "Zhè jiā jiǔdiàn guīdìng zhōngwǔ shí'èr diǎn qián bìxū bànlǐ tuìfáng.",
      "meaningVi": "Khách sạn này quy định trước mười hai giờ trưa phải làm thủ tục trả phòng."
    }
  },
  {
    "id": "life-244",
    "hanzi": "续住",
    "pinyin": "xùzhù",
    "meaningVi": "ở thêm / gia hạn phòng",
    "pos": "Động từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Dùng khi muốn ở lại khách sạn thêm một vài đêm so với lịch đặt ban đầu.",
    "example": {
      "hanzi": "我们太喜欢这里了，决定再续住两晚。",
      "pinyin": "Wǒmen tài xǐhuan zhèlǐ le, juédìng zài xùzhù liǎng wǎn.",
      "meaningVi": "Tụi mình thích chỗ này quá, quyết định gia hạn ở thêm hai đêm nữa."
    }
  },
  {
    "id": "life-245",
    "hanzi": "落地签",
    "pinyin": "luòdìqiān",
    "meaningVi": "thị thực cấp tại sân bay (visa on arrival)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "travel-commute",
    "usageNoteVi": "Loại visa xin trực tiếp tại cửa khẩu sân bay nước đến mà không cần xin trước ở đại sứ quán.",
    "example": {
      "hanzi": "去那个国家旅游非常方便，到了机场就能办落地签。",
      "pinyin": "Qù nàge guójiā lǚyóu fēicháng fāngbiàn, dào le jīchǎng jiù néng bàn luòdìqiān.",
      "meaningVi": "Đi du lịch nước đó rất tiện, tới sân bay là làm được thị thực tại chỗ ngay."
    }
  },
  {
    "id": "life-246",
    "hanzi": "置顶",
    "pinyin": "zhìdǐng",
    "meaningVi": "ghim lên đầu",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Dùng khi ghim cuộc trò chuyện quan trọng trên WeChat hoặc ghim bình luận/bài viết lên đầu trang cá nhân.",
    "example": {
      "hanzi": "我把家人的聊天窗口置顶了，怕错过消息。",
      "pinyin": "Wǒ bǎ jiārén de liáotiān chuāngkǒu zhìdǐng le, pà cuòguò xiāoxi.",
      "meaningVi": "Mình đã ghim khung chat của gia đình lên đầu rồi, sợ bị lỡ tin nhắn."
    }
  },
  {
    "id": "life-247",
    "hanzi": "拉黑",
    "pinyin": "lāhēi",
    "meaningVi": "chặn (đưa vào danh sách đen)",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Chặn tài khoản hoặc số điện thoại của ai đó trên WeChat/mạng xã hội để họ không thể nhắn tin hay gọi điện nữa.",
    "example": {
      "hanzi": "他天天发广告太烦人了，我直接把他拉黑了。",
      "pinyin": "Tā tiāntiān fā guǎnggào tài fánrén le, wǒ zhíjiē bǎ tā lāhēi le.",
      "meaningVi": "Anh ta ngày nào cũng gửi quảng cáo phiền quá, mình chặn thẳng tay luôn rồi."
    }
  },
  {
    "id": "life-248",
    "hanzi": "屏蔽",
    "pinyin": "píngbì",
    "meaningVi": "ẩn, chặn hiển thị",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Nhẹ hơn 拉黑: ẩn bài đăng của ai đó hoặc chặn không cho người khác xem Khoảnh khắc (朋友圈) của mình.",
    "example": {
      "hanzi": "发这条朋友圈的时候，记得把老板屏蔽掉。",
      "pinyin": "Fā zhè tiáo péngyouquān de shíhou, jìde bǎ lǎobǎn píngbì diào.",
      "meaningVi": "Lúc đăng bài Khoảnh khắc này, nhớ ẩn sếp đi nhé."
    }
  },
  {
    "id": "life-249",
    "hanzi": "互关",
    "pinyin": "hùguān",
    "meaningVi": "theo dõi chéo (follow qua lại)",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Viết tắt của 互相关注, rất hay dùng trên Douyin, Xiaohongshu và Weibo khi hai người bấm theo dõi nhau.",
    "example": {
      "hanzi": "我们都在学中文，不如互关一下吧！",
      "pinyin": "Wǒmen dōu zài xué Zhōngwén, bùrú hùguān yíxià ba!",
      "meaningVi": "Chúng mình đều đang học tiếng Trung, hay là follow qua lại đi!"
    }
  },
  {
    "id": "life-250",
    "hanzi": "取关",
    "pinyin": "qǔguān",
    "meaningVi": "hủy theo dõi (unfollow)",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Viết tắt của 取消关注, dùng khi không muốn theo dõi một blogger hay tài khoản mạng xã hội nào đó nữa.",
    "example": {
      "hanzi": "这个博主广告太多了，我决定取关她。",
      "pinyin": "Zhège bózhǔ guǎnggào tài duō le, wǒ juédìng qǔguān tā.",
      "meaningVi": "Blogger này quảng cáo nhiều quá, mình quyết định hủy theo dõi cô ấy."
    }
  },
  {
    "id": "life-251",
    "hanzi": "涨粉",
    "pinyin": "zhǎngfěn",
    "meaningVi": "tăng người theo dõi (tăng follow)",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Từ cửa miệng của các nhà sáng tạo nội dung; 粉 là viết tắt của 粉丝 (fan/người hâm mộ).",
    "example": {
      "hanzi": "她拍的那条美食视频火了，一天就涨粉好几万。",
      "pinyin": "Tā pāi de nà tiáo měishí shìpín huǒ le, yì tiān jiù zhǎngfěn hǎojǐ wàn.",
      "meaningVi": "Video ẩm thực cô ấy quay lên xu hướng rồi, một ngày mà tăng mấy chục nghìn người theo dõi."
    }
  },
  {
    "id": "life-252",
    "hanzi": "掉粉",
    "pinyin": "diàofěn",
    "meaningVi": "tụt người theo dõi (mất follow)",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Trái nghĩa với 涨粉, chỉ việc tài khoản mạng xã hội bị mất fan sau khi phát ngôn gây tranh cãi hoặc ngừng đăng bài lâu.",
    "example": {
      "hanzi": "好久没更新视频了，最近掉粉挺严重的。",
      "pinyin": "Hǎojiǔ méi gēngxīn shìpín le, zuìjìn diàofěn tǐng yánzhòng de.",
      "meaningVi": "Lâu lắm rồi không ra video mới, dạo này bị tụt follow khá nhiều."
    }
  },
  {
    "id": "life-253",
    "hanzi": "弹幕",
    "pinyin": "dànmù",
    "meaningVi": "bình luận chạy ngang màn hình",
    "pos": "Danh từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Đặc sản trên Bilibili và các trang xem phim Trung Quốc: bình luận của người xem bay ngang qua video theo thời gian thực.",
    "example": {
      "hanzi": "看搞笑视频一定要开弹幕，评论比正片还好笑。",
      "pinyin": "Kàn gǎoxiào shìpín yídìng yào kāi dànmù, pínglùn bǐ zhèngpiān hái hǎoxiào.",
      "meaningVi": "Xem video hài nhất định phải bật bình luận chạy màn hình, bình luận còn buồn cười hơn cả phim chính."
    }
  },
  {
    "id": "life-254",
    "hanzi": "刷屏",
    "pinyin": "shuāpíng",
    "meaningVi": "spam tin nhắn, phủ kín màn hình",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Dùng khi một chủ đề nóng xuất hiện liên tục trên bảng tin, hoặc ai đó gửi tin nhắn/sticker liên thanh trong nhóm chat.",
    "example": {
      "hanzi": "今天朋友圈全被下雪的照片刷屏了。",
      "pinyin": "Jīntiān péngyouquān quán bèi xiàxuě de zhàopiàn shuāpíng le.",
      "meaningVi": "Hôm nay Khoảnh khắc bị ảnh tuyết rơi phủ kín màn hình luôn rồi."
    }
  },
  {
    "id": "life-255",
    "hanzi": "潜水",
    "pinyin": "qiánshuǐ",
    "meaningVi": "tàu ngầm (chỉ xem không bình luận)",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Nghĩa bóng trong nhóm chat hoặc diễn đàn: chỉ đọc tin nhắn âm thầm chứ không lên tiếng trò chuyện.",
    "example": {
      "hanzi": "他在群里天天潜水，从来不说话。",
      "pinyin": "Tā zài qún lǐ tiāntiān qiánshuǐ, cónglái bù shuōhuà.",
      "meaningVi": "Cậu ấy ngày nào cũng tàu ngầm trong nhóm, chẳng bao giờ nói câu nào."
    }
  },
  {
    "id": "life-256",
    "hanzi": "冒泡",
    "pinyin": "màopào",
    "meaningVi": "trồi lên tương tác, lên tiếng trong nhóm",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Trái nghĩa với 潜水: sau một thời gian im ắng thì gửi tin nhắn chào hỏi hoặc góp chuyện trong nhóm chat.",
    "example": {
      "hanzi": "好久没在群里说话了，今天出来冒泡打个招呼。",
      "pinyin": "Hǎojiǔ méi zài qún lǐ shuōhuà le, jīntiān chūlái màopào dǎ ge zhāohu.",
      "meaningVi": "Lâu lắm rồi không nói chuyện trong nhóm, hôm nay ngoi lên chào mọi người một tiếng."
    }
  },
  {
    "id": "life-257",
    "hanzi": "吃瓜",
    "pinyin": "chīguā",
    "meaningVi": "hóng drama, hóng chuyện",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Xuất phát từ 吃瓜群众 (quần chúng ăn dưa hấu đứng xem); dùng khi hóng tin giải trí hoặc chuyện ồn ào trên mạng.",
    "example": {
      "hanzi": "网上又出大新闻了，快过来一起吃瓜！",
      "pinyin": "Wǎngshàng yòu chū dà xīnwén le, kuài guòlái yìqǐ chīguā!",
      "meaningVi": "Trên mạng lại có tin chấn động rồi kìa, mau qua đây hóng drama cùng đi!"
    }
  },
  {
    "id": "life-258",
    "hanzi": "冲浪",
    "pinyin": "chōnglàng",
    "meaningVi": "lướt mạng",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Nghĩa gốc là lướt sóng; trong khẩu ngữ giới trẻ dùng chỉ việc lướt mạng xã hội (网上冲浪) để bắt trend.",
    "example": {
      "hanzi": "这几天忙着加班，都没时间上网冲浪了。",
      "pinyin": "Zhè jǐ tiān mángzhe jiābān, dōu méi shíjiān shàngwǎng chōnglàng le.",
      "meaningVi": "Mấy hôm nay bận tăng ca, chẳng có thời gian lên mạng lướt web bắt trend nữa."
    }
  },
  {
    "id": "life-259",
    "hanzi": "热搜",
    "pinyin": "rèsōu",
    "meaningVi": "top tìm kiếm thịnh hành (hot search)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Chỉ bảng xếp hạng các từ khóa được tìm kiếm nhiều nhất trên Weibo, Douyin (thường nói 上热搜 - lên hot search).",
    "example": {
      "hanzi": "这部电影刚上映就上了微博热搜第一。",
      "pinyin": "Zhè bù diànyǐng gāng shàngyìng jiù shàng le Wēibó rèsōu dì-yī.",
      "meaningVi": "Bộ phim này vừa công chiếu đã lên hạng nhất top tìm kiếm Weibo."
    }
  },
  {
    "id": "life-260",
    "hanzi": "流量密码",
    "pinyin": "liúliàng mìmǎ",
    "meaningVi": "công thức hút view, bí quyết câu tương tác",
    "pos": "Cụm từ",
    "level": 4,
    "theme": "tech-social",
    "usageNoteVi": "Chỉ nội dung, chủ đề hoặc kiểu quay dựng dễ giúp video bùng nổ lượt xem trên mạng xã hội (ví dụ như mèo, ẩm thực, hoài niệm).",
    "example": {
      "hanzi": "可爱的小猫咪果然是短视频的流量密码。",
      "pinyin": "Kě'ài de xiǎo māomī guǒrán shì duǎnshìpín de liúliàng mìmǎ.",
      "meaningVi": "Mấy bé mèo đáng yêu quả nhiên là công thức hút view của video ngắn."
    }
  },
  {
    "id": "life-261",
    "hanzi": "滤镜",
    "pinyin": "lǜjìng",
    "meaningVi": "bộ lọc ảnh (filter)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Ngoài nghĩa bộ lọc chỉnh màu ảnh/video, giới trẻ còn dùng nghĩa bóng để chỉ 'lăng kính tô hồng' ai đó hoặc nơi nào đó.",
    "example": {
      "hanzi": "这张照片加了复古滤镜，看着特别有感觉。",
      "pinyin": "Zhè zhāng zhàopiàn jiā le fùgǔ lǜjìng, kànzhe tèbié yǒu gǎnjué.",
      "meaningVi": "Tấm ảnh này thêm bộ lọc cổ điển vào trông có chất lắm luôn."
    }
  },
  {
    "id": "life-262",
    "hanzi": "美颜",
    "pinyin": "měiyán",
    "meaningVi": "làm đẹp khuôn mặt (app chỉnh mặt)",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Tính năng làm mịn da, thon mặt trên camera hoặc livestream; hay đi cùng 开美颜 (bật làm đẹp) hoặc 关掉美颜 (tắt làm đẹp).",
    "example": {
      "hanzi": "她素颜也很好看，根本不需要开美颜。",
      "pinyin": "Tā sùyán yě hěn hǎokàn, gēnběn bù xūyào kāi měiyán.",
      "meaningVi": "Cô ấy để mặt mộc cũng rất xinh, căn bản không cần bật app làm đẹp."
    }
  },
  {
    "id": "life-263",
    "hanzi": "录屏",
    "pinyin": "lùpíng",
    "meaningVi": "quay màn hình",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Viết tắt của 录制屏幕, dùng khi quay lại thao tác trên điện thoại/máy tính hoặc lưu một đoạn video đang phát.",
    "example": {
      "hanzi": "我把操作步骤录屏发给你，你照着点就行。",
      "pinyin": "Wǒ bǎ cāozuò bùzhòu lùpíng fā gěi nǐ, nǐ zhàozhe diǎn jiù xíng.",
      "meaningVi": "Mình quay màn hình các bước thao tác gửi cho bạn rồi, bạn bấm theo là được."
    }
  },
  {
    "id": "life-264",
    "hanzi": "投屏",
    "pinyin": "tóupíng",
    "meaningVi": "chiếu màn hình (lên TV/máy chiếu)",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Phát nội dung từ điện thoại hoặc laptop lên màn hình lớn của TV hoặc máy chiếu qua Wi-Fi.",
    "example": {
      "hanzi": "用手机看太小了，我们投屏到电视上看吧。",
      "pinyin": "Yòng shǒujī kàn tài xiǎo le, wǒmen tóupíng dào diànshì shàng kàn ba.",
      "meaningVi": "Xem bằng điện thoại nhỏ quá, tụi mình chiếu lên TV xem đi."
    }
  },
  {
    "id": "life-265",
    "hanzi": "蓝牙",
    "pinyin": "lányá",
    "meaningVi": "Bluetooth",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Tên tiếng Trung tiêu chuẩn của kết nối không dây Bluetooth (ví dụ: 蓝牙耳机 - tai nghe Bluetooth, 连蓝牙 - kết nối Bluetooth).",
    "example": {
      "hanzi": "你把手机蓝牙打开，连一下车载音响。",
      "pinyin": "Nǐ bǎ shǒujī lányá dǎkāi, lián yíxià chēzài yīnxiǎng.",
      "meaningVi": "Bạn bật Bluetooth điện thoại lên, kết nối với loa trên xe đi."
    }
  },
  {
    "id": "life-266",
    "hanzi": "热点",
    "pinyin": "rèdiǎn",
    "meaningVi": "điểm phát Wi-Fi (hotspot); chủ đề nóng",
    "pos": "Danh từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Trong công nghệ, 开热点 nghĩa là bật điểm phát Wi-Fi di động chia sẻ 4G/5G cho máy khác; trên báo chí là tin tức nóng hổi.",
    "example": {
      "hanzi": "我电脑连不上网，能开个热点借我用一下吗？",
      "pinyin": "Wǒ diànnǎo liánbushàng wǎng, néng kāi ge rèdiǎn jiè wǒ yòng yíxià ma?",
      "meaningVi": "Máy tính mình không bắt được mạng, bạn bật hotspot cho mình dùng nhờ chút được không?"
    }
  },
  {
    "id": "life-267",
    "hanzi": "没信号",
    "pinyin": "méi xìnhào",
    "meaningVi": "mất sóng, không có sóng",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Dùng khi vào thang máy, tầng hầm hoặc vùng núi khiến điện thoại mất sóng gọi và mạng di động.",
    "example": {
      "hanzi": "电梯里没信号，我出去以后再给你回电话。",
      "pinyin": "Diàntī lǐ méi xìnhào, wǒ chūqù yǐhòu zài gěi nǐ huí diànhuà.",
      "meaningVi": "Trong thang máy không có sóng, lát ra ngoài mình gọi lại cho bạn nhé."
    }
  },
  {
    "id": "life-268",
    "hanzi": "死机",
    "pinyin": "sǐjī",
    "meaningVi": "đơ máy, treo máy",
    "pos": "Động từ",
    "level": 2,
    "theme": "tech-social",
    "usageNoteVi": "Chỉ điện thoại hoặc máy tính bị đứng hình hoàn toàn, bấm không phản hồi, thường phải khởi động lại (重启).",
    "example": {
      "hanzi": "文档还没保存，电脑突然死机了，急死我了！",
      "pinyin": "Wéndàng hái méi bǎocún, diànnǎo tūrán sǐjī le, jísǐ wǒ le!",
      "meaningVi": "Tài liệu còn chưa lưu mà máy tính tự dưng đơ luôn, sốt ruột chết mất!"
    }
  },
  {
    "id": "life-269",
    "hanzi": "卡顿",
    "pinyin": "kǎdùn",
    "meaningVi": "giật lag, khựng hình",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Chỉ tình trạng video, game hoặc điện thoại chạy không mượt mà, bị giật cục; khẩu ngữ hay rút gọn thành 卡.",
    "example": {
      "hanzi": "这台旧手机用久了，刷视频总是有点卡顿。",
      "pinyin": "Zhè tái jiù shǒujī yòng jiǔ le, shuā shìpín zǒngshì yǒudiǎn kǎdùn.",
      "meaningVi": "Cái điện thoại cũ này dùng lâu rồi, lướt video cứ hay bị hơi giật lag."
    }
  },
  {
    "id": "life-270",
    "hanzi": "备份",
    "pinyin": "bèifèn",
    "meaningVi": "sao lưu (dữ liệu)",
    "pos": "Động từ",
    "level": 3,
    "theme": "tech-social",
    "usageNoteVi": "Vừa là động từ (sao lưu ảnh, lịch sử chat trước khi đổi máy) vừa là danh từ (bản sao lưu).",
    "example": {
      "hanzi": "换新手机之前，别忘了先备份一下微信聊天记录。",
      "pinyin": "Huàn xīn shǒujī zhīqián, bié wàngle xiān bèifèn yíxià Wēixìn liáotiān jìlù.",
      "meaningVi": "Trước khi đổi điện thoại mới, đừng quên sao lưu lịch sử chat WeChat trước nhé."
    }
  },
  {
    "id": "life-271",
    "hanzi": "社牛",
    "pinyin": "shèniú",
    "meaningVi": "siêu hướng ngoại, giao tiếp đỉnh",
    "pos": "Tính từ",
    "level": 2,
    "theme": "emotions-slang",
    "usageNoteVi": "Trái nghĩa với 社恐 (sợ xã hội): viết tắt của 社交牛逼症, chỉ người gặp ai cũng bắt chuyện tự nhiên, không ngại ngùng.",
    "example": {
      "hanzi": "他真是个社牛，刚见面五分钟就跟大家打成一片了。",
      "pinyin": "Tā zhēn shì ge shèniú, gāng jiànmiàn wǔ fēnzhōng jiù gēn dàjiā dǎchéng yípiàn le.",
      "meaningVi": "Cậu ấy đúng là siêu hướng ngoại, mới gặp năm phút đã hòa đồng với mọi người rồi."
    }
  },
  {
    "id": "life-272",
    "hanzi": "佛系",
    "pinyin": "fóxì",
    "meaningVi": "tùy duyên, sống nhẹ nhàng không tranh đấu",
    "pos": "Tính từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Thái độ sống điềm nhiên của giới trẻ: được thì tốt, không được cũng chẳng sao, không quá đặt nặng thắng thua.",
    "example": {
      "hanzi": "他对比赛结果挺佛系的，重在参与嘛。",
      "pinyin": "Tā duì bǐsài jiéguǒ tǐng fóxì de, zhòng zài cānyù ma.",
      "meaningVi": "Cậu ấy khá tùy duyên với kết quả cuộc thi, tham gia là chính mà."
    }
  },
  {
    "id": "life-273",
    "hanzi": "真香",
    "pinyin": "zhēnxiāng",
    "meaningVi": "quay xe thích mê (trước chê sau khen)",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "emotions-slang",
    "usageNoteVi": "Meme nổi tiếng từ câu 'Ban đầu thề không làm/không ăn, sau đó lại thấy ngon quá trời' (真香警告).",
    "example": {
      "hanzi": "你之前不是说不喝奶茶吗？怎么现在喝得这么真香？",
      "pinyin": "Nǐ zhīqián búshì shuō bù hē nǎichá ma? Zěnme xiànzài hē de zhème zhēnxiāng?",
      "meaningVi": "Trước đây cậu chẳng phải bảo không uống trà sữa sao? Sao giờ uống ngon lành thế?"
    }
  },
  {
    "id": "life-274",
    "hanzi": "扎心",
    "pinyin": "zhāxīn",
    "meaningVi": "nhói lòng, trúng tim đen",
    "pos": "Tính từ",
    "level": 2,
    "theme": "emotions-slang",
    "usageNoteVi": "Dùng khi nghe một câu nói quá thật đến mức đau lòng (thường nói 扎心了, 老铁 - nhói tim quá bạn ơi).",
    "example": {
      "hanzi": "你问我今年存了多少钱，这个问题太扎心了。",
      "pinyin": "Nǐ wèn wǒ jīnnián cún le duōshao qián, zhège wèntí tài zhāxīn le.",
      "meaningVi": "Cậu hỏi mình năm nay để dành được bao nhiêu tiền, câu hỏi này nhói tim quá."
    }
  },
  {
    "id": "life-275",
    "hanzi": "泪目",
    "pinyin": "lèimù",
    "meaningVi": "rưng rưng nước mắt, xúc động phát khóc",
    "pos": "Động từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Hay gặp trong bình luận mạng khi xem một câu chuyện ấm áp, hoài niệm hoặc cảm động đến ứa nước mắt.",
    "example": {
      "hanzi": "看到老爷爷一直等着奶奶回家，我直接泪目了。",
      "pinyin": "Kàndào lǎoyéye yìzhí děngzhe nǎinai huíjiā, wǒ zhíjiē lèimù le.",
      "meaningVi": "Thấy ông cụ cứ đứng đợi bà cụ về nhà, mình xúc động rưng rưng luôn."
    }
  },
  {
    "id": "life-276",
    "hanzi": "笑死",
    "pinyin": "xiàosǐ",
    "meaningVi": "cười chết mất",
    "pos": "Cụm từ",
    "level": 1,
    "theme": "emotions-slang",
    "usageNoteVi": "Thán từ cực phổ biến trong tin nhắn giới trẻ khi gặp chuyện siêu hài hước (hay gõ 笑死我了 hoặc 哈哈笑死).",
    "example": {
      "hanzi": "哈哈，你发的那张猫咪表情包简直笑死我了！",
      "pinyin": "Hāhā, nǐ fā de nà zhāng māomī biǎoqíngbāo jiǎnzhí xiàosǐ wǒ le!",
      "meaningVi": "Haha, cái meme con mèo bạn gửi đúng là làm mình cười chết mất!"
    }
  },
  {
    "id": "life-277",
    "hanzi": "离谱",
    "pinyin": "lípǔ",
    "meaningVi": "vô lý quá sức, khó tin",
    "pos": "Tính từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Nghĩa gốc là lạc nhịp, nay dùng rất rộng cho mọi việc thái quá, phi lý hoặc vượt ngoài sức tưởng tượng.",
    "example": {
      "hanzi": "这家的价格涨得也太离谱了吧，比上个月贵了一倍。",
      "pinyin": "Zhè jiā de jiàgé zhǎng de yě tài lípǔ le ba, bǐ shàng ge yuè guì le yíbèi.",
      "meaningVi": "Giá quán này tăng vô lý quá thể rồi, đắt gấp đôi tháng trước luôn."
    }
  },
  {
    "id": "life-278",
    "hanzi": "下头",
    "pinyin": "xiàtóu",
    "meaningVi": "tụt mood, mất hứng",
    "pos": "Tính từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Trái nghĩa với 上头 (nghiện/mê): chỉ khoảnh khắc đang vui hoặc có cảm tình thì gặp hành động vô duyên làm tụt hết cảm xúc.",
    "example": {
      "hanzi": "他吃饭的时候一直抖腿，让人瞬间下头。",
      "pinyin": "Tā chīfàn de shíhou yìzhí dǒutuǐ, ràng rén shùnjiān xiàtóu.",
      "meaningVi": "Anh ta lúc ăn cơm cứ rung đùi suốt, làm người ta tụt mood ngay lập tức."
    }
  },
  {
    "id": "life-279",
    "hanzi": "显眼包",
    "pinyin": "xiǎnyǎnbāo",
    "meaningVi": "cây hài nổi bật, người thích gây chú ý",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Ban đầu hơi châm biếm nhưng nay thường dùng thân mật để gọi người có hành động hài hước, nổi bần bật giữa đám đông.",
    "example": {
      "hanzi": "全班合照的时候，就他一个人在比耶，真是个显眼包。",
      "pinyin": "Quánbān hézhào de shíhou, jiù tā yígè rén zài bǐ yē, zhēn shì ge xiǎnyǎnbāo.",
      "meaningVi": "Lúc chụp ảnh cả lớp, có mỗi mình cậu ta giơ tay chữ V, đúng là cây hài nổi bật."
    }
  },
  {
    "id": "life-280",
    "hanzi": "搭子",
    "pinyin": "dāzi",
    "meaningVi": "bạn đồng hành theo việc (cạ cứng)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Văn hóa kết bạn nhẹ nhàng của giới trẻ: chỉ ghép đôi theo từng nhu cầu cụ thể như 饭搭子 (bạn ăn), 旅游搭子 (bạn du lịch), 健身搭子 (bạn tập gym).",
    "example": {
      "hanzi": "周末我想去吃火锅，有人愿意当我的饭搭子吗？",
      "pinyin": "Zhōumò wǒ xiǎng qù chī huǒguō, yǒurén yuànyì dāng wǒ de fàndāzi ma?",
      "meaningVi": "Cuối tuần mình muốn đi ăn lẩu, có ai muốn làm bạn ăn chung với mình không?"
    }
  },
  {
    "id": "life-281",
    "hanzi": "脆皮",
    "pinyin": "cuìpí",
    "meaningVi": "yếu ớt, dễ đổ bệnh (giòn rụm)",
    "pos": "Tính từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Nổi lên từ cụm 脆皮大学生 (sinh viên vỏ giòn): trêu đùa thế hệ trẻ nhìn khỏe nhưng hay đau lưng, trật khớp vì những chuyện nhỏ nhặt.",
    "example": {
      "hanzi": "我真是脆皮打工人，吹了一下空调就感冒了。",
      "pinyin": "Wǒ zhēn shì cuìpí dǎgōngrén, chuī le yíxià kōngtiáo jiù gǎnmào le.",
      "meaningVi": "Mình đúng là dân công sở mình đồng da giấy, ngồi điều hòa chút xíu đã cảm lạnh rồi."
    }
  },
  {
    "id": "life-282",
    "hanzi": "精神内耗",
    "pinyin": "jīngshén nèihào",
    "meaningVi": "tự dằn vặt nội tâm, kiệt sức tinh thần",
    "pos": "Cụm từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Chỉ trạng thái suy nghĩ quá nhiều, lo âu và tự trách bản thân khiến tinh thần mệt mỏi dù chưa làm gì nặng nhọc.",
    "example": {
      "hanzi": "别总是精神内耗了，做完该做的事就好好休息吧。",
      "pinyin": "Bié zǒngshì jīngshén nèihào le, zuòwán gāi zuò de shì jiù hǎohāo xiūxi ba.",
      "meaningVi": "Đừng tự dằn vặt nội tâm mãi nữa, làm xong việc cần làm rồi thì nghỉ ngơi cho đàng hoàng đi."
    }
  },
  {
    "id": "life-283",
    "hanzi": "情绪价值",
    "pinyin": "qíngxù jiàzhí",
    "meaningVi": "giá trị cảm xúc",
    "pos": "Cụm từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Khả năng mang lại niềm vui, sự an ủi, thấu hiểu và năng lượng tích cực cho người khác trong giao tiếp và tình cảm.",
    "example": {
      "hanzi": "跟她聊天特别舒服，因为她很会提供情绪价值。",
      "pinyin": "Gēn tā liáotiān tèbié shūfu, yīnwèi tā hěn huì tígōng qíngxù jiàzhí.",
      "meaningVi": "Nói chuyện với cô ấy thoải mái cực kỳ, vì cô ấy rất biết mang lại giá trị cảm xúc."
    }
  },
  {
    "id": "life-284",
    "hanzi": "双向奔赴",
    "pinyin": "shuāngxiàng bēnfù",
    "meaningVi": "cùng hướng về nhau từ hai phía",
    "pos": "Thành ngữ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Chỉ tình yêu, tình bạn hoặc mối quan hệ idol-fan mà cả hai bên đều trân trọng và chủ động nỗ lực vì nhau.",
    "example": {
      "hanzi": "只有双向奔赴的感情，才能走得长久。",
      "pinyin": "Zhǐyǒu shuāngxiàng bēnfù de gǎnqíng, cáinéng zǒu de chángjiǔ.",
      "meaningVi": "Chỉ có tình cảm cùng hướng về nhau từ hai phía mới có thể đi đường dài."
    }
  },
  {
    "id": "life-285",
    "hanzi": "顶流",
    "pinyin": "dǐngliú",
    "meaningVi": "ngôi sao hạng A, người dẫn đầu lưu lượng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Viết tắt của 顶级流量: dùng cho nghệ sĩ nổi tiếng nhất hoặc nhân vật/địa điểm đang hot bậc nhất (ví dụ chú gấu trúc Hoa Hoa).",
    "example": {
      "hanzi": "这只大熊猫可是动物园里的超级顶流，每天都有很多人排队看它。",
      "pinyin": "Zhè zhī dà xióngmāo kěshì dòngwùyuán lǐ de chāojí dǐngliú, měitiān dōu yǒu hěn duō rén páiduì kàn tā.",
      "meaningVi": "Bé gấu trúc này đúng là siêu sao hạng nhất ở sở thú đấy, ngày nào cũng đông nghịt người xếp hàng xem."
    }
  },
  {
    "id": "life-286",
    "hanzi": "宝藏",
    "pinyin": "bǎozàng",
    "meaningVi": "kho báu, cực phẩm ẩn giấu",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Nghĩa gốc là kho báu; giới trẻ dùng làm định ngữ khen ngợi người tài năng kín tiếng hoặc quán ngon ít người biết (宝藏小店).",
    "example": {
      "hanzi": "巷子口那家面馆真是宝藏小店，便宜又好吃。",
      "pinyin": "Xiàngzikǒu nà jiā miànguǎn zhēn shì bǎozàng xiǎodiàn, piányi yòu hǎochī.",
      "meaningVi": "Quán mì đầu hẻm kia đúng là quán ngon ẩn giấu đấy, vừa rẻ vừa ngon."
    }
  },
  {
    "id": "life-287",
    "hanzi": "氛围感",
    "pinyin": "fēnwéigǎn",
    "meaningVi": "cảm giác có không khí/chất nghệ (vibe)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Từ hot trong nhiếp ảnh, thời trang và trang trí quán xá: ánh sáng, góc chụp hay phong cách tạo nên cảm xúc cuốn hút.",
    "example": {
      "hanzi": "这家咖啡店晚上开灯以后，氛围感直接拉满。",
      "pinyin": "Zhè jiā kāfēidiàn wǎnshang kāidēng yǐhòu, fēnwéigǎn zhíjiē lāmǎn.",
      "meaningVi": "Quán cà phê này buổi tối bật đèn lên rồi thì không khí cực kỳ có vibe luôn."
    }
  },
  {
    "id": "life-288",
    "hanzi": "松弛感",
    "pinyin": "sōngchígǎn",
    "meaningVi": "sự thư thái, phong thái thoải mái tự nhiên",
    "pos": "Danh từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Chỉ trạng thái tinh thần không gồng mình, không căng thẳng trước ánh nhìn của người khác.",
    "example": {
      "hanzi": "我好喜欢她身上那种不慌不忙的松弛感。",
      "pinyin": "Wǒ hǎo xǐhuan tā shēnshàng nà zhǒng bù huāng bù máng de sōngchígǎn.",
      "meaningVi": "Mình rất thích phong thái thong dong, thư thái toát ra từ cô ấy."
    }
  },
  {
    "id": "life-289",
    "hanzi": "仪式感",
    "pinyin": "yíshìgǎn",
    "meaningVi": "tính nghi thức, sự chăm chút tạo kỷ niệm",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Dùng khi nói về việc làm những điều nhỏ bé như tặng hoa, thắp nến sinh nhật để cuộc sống thêm ý nghĩa.",
    "example": {
      "hanzi": "生活还是需要一点仪式感的，过节买束花送给自己吧。",
      "pinyin": "Shēnghuó háishi xūyào yìdiǎn yíshìgǎn de, guòjié mǎi shù huā sònggěi zìjǐ ba.",
      "meaningVi": "Cuộc sống vẫn cần một chút nghi thức chứ, ngày lễ mua bó hoa tự tặng mình đi."
    }
  },
  {
    "id": "life-290",
    "hanzi": "格局",
    "pinyin": "géjú",
    "meaningVi": "tầm nhìn, độ lượng",
    "pos": "Danh từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Trong khẩu ngữ mạng hay nói 格局打开了 (mở rộng tầm nhìn/độ lượng hẳn ra) để khen ai đó suy nghĩ thoáng và rộng lượng.",
    "example": {
      "hanzi": "他从来不计较这些小事，格局真的很大。",
      "pinyin": "Tā cónglái bú jìjiào zhèxiē xiǎoshì, géjú zhēn de hěn dà.",
      "meaningVi": "Anh ấy chẳng bao giờ so đo mấy chuyện nhỏ nhặt này, tầm nhìn và độ lượng lớn thật sự."
    }
  },
  {
    "id": "life-291",
    "hanzi": "凡尔赛",
    "pinyin": "fán'ěrsài",
    "meaningVi": "khoe khéo, than vãn để khoe",
    "pos": "Tính từ",
    "level": 4,
    "theme": "emotions-slang",
    "usageNoteVi": "Phiên âm từ Versailles: chỉ kiểu nói chuyện giả vờ than phiền nhưng thực chất là đang khoe giàu, khoe giỏi hoặc khoe người yêu.",
    "example": {
      "hanzi": "天天说自己考得不好却拿了第一名，你也太凡尔赛了吧！",
      "pinyin": "Tiāntiān shuō zìjǐ kǎo de bù hǎo què ná le dì-yī míng, nǐ yě tài fán'ěrsài le ba!",
      "meaningVi": "Ngày nào cũng kêu mình thi không tốt mà lại đứng nhất, cậu khoe khéo quá rồi đấy!"
    }
  },
  {
    "id": "life-292",
    "hanzi": "柠檬精",
    "pinyin": "níngméngjīng",
    "meaningVi": "kẻ hay ghen tị (chua như chanh)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Chanh vị chua (酸 - ghen tị); hay dùng tự trào hài hước khi thấy người khác may mắn, giàu có hoặc hạnh phúc (我酸了 / 变身柠檬精).",
    "example": {
      "hanzi": "听说他又中奖了，我瞬间变成柠檬精。",
      "pinyin": "Tīngshuō tā yòu zhòngjiǎng le, wǒ shùnjiān biànchéng níngméngjīng.",
      "meaningVi": "Nghe nói cậu ấy lại trúng thưởng nữa rồi, mình tức tốc hóa thân thành thánh ghen tị luôn."
    }
  },
  {
    "id": "life-293",
    "hanzi": "吃醋",
    "pinyin": "chīcù",
    "meaningVi": "ghen tuông",
    "pos": "Động từ",
    "level": 2,
    "theme": "emotions-slang",
    "usageNoteVi": "Dùng rất phổ biến trong đời sống khi người yêu, bạn thân hoặc thậm chí thú cưng tỏ vẻ ghen tị vì đối phương quan tâm người khác.",
    "example": {
      "hanzi": "他看到你跟别的男生说话，肯定会吃醋的。",
      "pinyin": "Tā kàndào nǐ gēn biéde nánshēng shuōhuà, kěndìng huì chīcù de.",
      "meaningVi": "Anh ấy thấy bạn nói chuyện với con trai khác chắc chắn sẽ ghen đấy."
    }
  },
  {
    "id": "life-294",
    "hanzi": "委屈",
    "pinyin": "wěiqu",
    "meaningVi": "ấm ức, tủi thân",
    "pos": "Tính từ",
    "level": 3,
    "theme": "emotions-slang",
    "usageNoteVi": "Diễn tả cảm giác buồn bã, thiệt thòi khi bị hiểu lầm, bị mắng oan hoặc chịu nhịn điều không đáng.",
    "example": {
      "hanzi": "明明不是她的错，被批评了一顿后心里特别委屈。",
      "pinyin": "Míngmíng búshì tā de cuò, bèi pīpíng le yídùn hòu xīnlǐ tèbié wěiqu.",
      "meaningVi": "Rõ ràng không phải lỗi của cô ấy, bị phê bình một trận xong trong lòng tủi thân vô cùng."
    }
  },
  {
    "id": "life-295",
    "hanzi": "心累",
    "pinyin": "xīnlèi",
    "meaningVi": "mệt mỏi trong lòng, ngán ngẩm",
    "pos": "Tính từ",
    "level": 2,
    "theme": "emotions-slang",
    "usageNoteVi": "Chỉ sự mệt mỏi về tinh thần, cảm xúc khi gặp chuyện rắc rối lặp đi lặp lại hoặc giao tiếp không hiểu nhau.",
    "example": {
      "hanzi": "跟这种不讲道理的人沟通，真的让人很心累。",
      "pinyin": "Gēn zhè zhǒng bù jiǎng dàolǐ de rén gōutōng, zhēn de ràng rén hěn xīnlèi.",
      "meaningVi": "Nói chuyện với kiểu người không biết lý lẽ thế này, thật sự khiến người ta mệt mỏi trong lòng."
    }
  },
  {
    "id": "life-296",
    "hanzi": "押金",
    "pinyin": "yājīn",
    "meaningVi": "tiền cọc",
    "pos": "Danh từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Khoản tiền đặt cọc khi thuê nhà, thuê xe hoặc ở khách sạn; trong thuê nhà hay nói 押一付三 (cọc một tháng trả ba tháng).",
    "example": {
      "hanzi": "退房的时候，房东把押金全额退给我了。",
      "pinyin": "Tuìfáng de shíhou, fángdōng bǎ yājīn quán'é tuì gěi wǒ le.",
      "meaningVi": "Lúc trả phòng, chủ nhà đã hoàn trả đủ toàn bộ tiền cọc cho mình."
    }
  },
  {
    "id": "life-297",
    "hanzi": "中介",
    "pinyin": "zhōngjiè",
    "meaningVi": "môi giới, cò nhà đất",
    "pos": "Danh từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Chỉ công ty hoặc nhân viên môi giới thuê/mua nhà (房产中介), đi kèm phí môi giới gọi là 中介费.",
    "example": {
      "hanzi": "通过中介找房子比较省心，就是要交一笔中介费。",
      "pinyin": "Tōngguò zhōngjiè zhǎo fángzi bǐjiào shěngxīn, jiùshì yào jiāo yì bǐ zhōngjièfèi.",
      "meaningVi": "Tìm nhà qua môi giới đỡ tốn tâm sức hơn, chỉ là phải đóng một khoản phí môi giới."
    }
  },
  {
    "id": "life-298",
    "hanzi": "合租",
    "pinyin": "hézū",
    "meaningVi": "thuê ghép (ở chung căn hộ)",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Nhiều người cùng thuê chung một căn hộ, chia tiền phòng và dùng chung phòng khách, bếp, nhà vệ sinh để tiết kiệm chi phí.",
    "example": {
      "hanzi": "刚毕业预算有限，我和大学同学一起合租了两居室。",
      "pinyin": "Gāng bìyè yùsuàn yǒuxiàn, wǒ hé dàxué tóngxué yìqǐ hézū le liǎngjūshì.",
      "meaningVi": "Mới tốt nghiệp ngân sách có hạn, mình và bạn đại học thuê ghép chung một căn hai phòng ngủ."
    }
  },
  {
    "id": "life-299",
    "hanzi": "整租",
    "pinyin": "zhěngzū",
    "meaningVi": "thuê nguyên căn",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Trái nghĩa với 合租: thuê trọn một căn hộ cho riêng mình hoặc gia đình ở để có không gian riêng tư.",
    "example": {
      "hanzi": "等工资涨一点，我想搬出去整租一间一室一厅。",
      "pinyin": "Děng gōngzī zhǎng yìdiǎn, wǒ xiǎng bān chūqù zhěngzū yì jiān yíshì-yìtīng.",
      "meaningVi": "Đợi lương tăng thêm chút, mình muốn dọn ra ngoài thuê nguyên căn một phòng ngủ một phòng khách."
    }
  },
  {
    "id": "life-300",
    "hanzi": "续租",
    "pinyin": "xùzū",
    "meaningVi": "gia hạn hợp đồng thuê nhà",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Dùng khi sắp hết hạn hợp đồng thuê nhà và muốn ký tiếp để ở lại.",
    "example": {
      "hanzi": "这套房子住得很习惯，合同到期后我打算继续续租一年。",
      "pinyin": "Zhè tào fángzi zhù de hěn xíguàn, hétong dàoqī hòu wǒ dǎsuàn jìxù xùzū yì nián.",
      "meaningVi": "Căn nhà này ở quen rồi, hết hợp đồng mình dự định gia hạn thuê tiếp một năm."
    }
  },
  {
    "id": "life-301",
    "hanzi": "搬家",
    "pinyin": "bānjiā",
    "meaningVi": "chuyển nhà",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Động từ ly hợp (có thể nói 搬一次家), ở Trung Quốc mọi người thường gọi xe tải qua app 货拉拉 hoặc 搬家公司.",
    "example": {
      "hanzi": "周末我要搬家到公司附近，这样上班方便多了。",
      "pinyin": "Zhōumò wǒ yào bānjiā dào gōngsī fùjìn, zhèyàng shàngbān fāngbiàn duō le.",
      "meaningVi": "Cuối tuần mình phải chuyển nhà đến gần công ty, như vậy đi làm tiện hơn nhiều."
    }
  },
  {
    "id": "life-302",
    "hanzi": "断舍离",
    "pinyin": "duànshělí",
    "meaningVi": "lối sống tối giản, sự thanh lọc và dọn bỏ đồ thừa",
    "pos": "Danh từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Nghĩa là ngưng mua đồ không cần, vứt bỏ đồ đạc dư thừa và rời xa sự chấp niệm vật chất; dùng rất nhiều khi dọn nhà.",
    "example": {
      "hanzi": "坚持断舍离以后，家里的空间明显宽敞了很多。",
      "meaningVi": "Sau khi kiên trì lối sống tối giản, không gian trong nhà rõ ràng rộng rãi hơn hẳn.",
      "pinyin": "Jiānchí duànshělí yǐhòu, jiālǐ de kōngjiān míngxiǎn kuānchǎng le hěn duō."
    }
  },
  {
    "id": "life-303",
    "hanzi": "收纳",
    "pinyin": "shōunà",
    "meaningVi": "sắp xếp, cất gọn đồ đạc",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Cất xếp đồ đạc gọn gàng vào hộp, tủ; trên sàn thương mại điện tử hay có từ 收纳盒 (hộp đựng đồ), 收纳袋 (túi sắp xếp).",
    "example": {
      "hanzi": "买几个收纳盒放在衣柜里，房间立马整齐多了。",
      "pinyin": "Mǎi jǐ ge shōunàhé fàng zài yīguì lǐ, fángjiān lìmǎ zhěngqí duō le.",
      "meaningVi": "Mua vài cái hộp sắp xếp để trong tủ quần áo, căn phòng lập tức gọn gàng hơn hẳn."
    }
  },
  {
    "id": "life-304",
    "hanzi": "大扫除",
    "pinyin": "dàsǎochú",
    "meaningVi": "tổng vệ sinh",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Dọn dẹp nhà cửa quy mô lớn, thường làm vào cuối tuần hoặc dịp giáp Tết Nguyên đán.",
    "example": {
      "hanzi": "快过年了，周末全家一起搞一次大扫除吧。",
      "pinyin": "Kuài guònián le, zhōumò quánjiā yìqǐ gǎo yícì dàsǎochú ba.",
      "meaningVi": "Sắp Tết rồi, cuối tuần cả nhà cùng làm một đợt tổng vệ sinh đi."
    }
  },
  {
    "id": "life-305",
    "hanzi": "洗衣液",
    "pinyin": "xǐyīyè",
    "meaningVi": "nước giặt",
    "pos": "Danh từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Phân biệt với 洗衣粉 (bột giặt) và 洗衣凝珠 (viên giặt); nước giặt ngày nay phổ biến nhất trong siêu thị Trung Quốc.",
    "example": {
      "hanzi": "家里的洗衣液用完了，下班顺便去超市买一瓶。",
      "pinyin": "Jiālǐ de xǐyīyè yòngwán le, xiàbān shùnbiàn qù chāoshì mǎi yì píng.",
      "meaningVi": "Nước giặt ở nhà dùng hết rồi, tan làm tiện đường ghé siêu thị mua một chai."
    }
  },
  {
    "id": "life-306",
    "hanzi": "空调",
    "pinyin": "kōngtiáo",
    "meaningVi": "máy lạnh, điều hòa",
    "pos": "Danh từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Thiết bị không thể thiếu mùa hè; chú ý thanh điệu là kōngtiáo (thanh 1 + thanh 2), đừng đọc nhầm thành diào.",
    "example": {
      "hanzi": "外面太热了，快进屋吹空调吧！",
      "pinyin": "Wàimiàn tài rè le, kuài jìnwū chuī kōngtiáo ba!",
      "meaningVi": "Bên ngoài nóng quá, mau vào nhà bật điều hòa cho mát đi!"
    }
  },
  {
    "id": "life-307",
    "hanzi": "暖气",
    "pinyin": "nuǎnqì",
    "meaningVi": "hệ thống sưởi ấm",
    "pos": "Danh từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Đặc trưng mùa đông miền Bắc Trung Quốc (có hệ thống sưởi tập trung trong nhà nên mùa đông mặc áo ngắn tay ở nhà cũng ấm).",
    "example": {
      "hanzi": "北方冬天室内都有暖气，一点儿也不冷。",
      "pinyin": "Běifāng dōngtiān shìnèi dōu yǒu nuǎnqì, yìdiǎnr yě bù lěng.",
      "meaningVi": "Mùa đông miền Bắc trong nhà đều có hệ thống sưởi, chẳng lạnh chút nào."
    }
  },
  {
    "id": "life-308",
    "hanzi": "停电",
    "pinyin": "tíngdiàn",
    "meaningVi": "cúp điện, mất điện",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Dùng khi khu nhà bị mất điện đột xuất hoặc cắt điện sửa chữa.",
    "example": {
      "hanzi": "小区刚才突然停电了，幸好手机还有电。",
      "pinyin": "Xiǎoqū gāngcái tūrán tíngdiàn le, xìnghǎo shǒujī hái yǒudiàn.",
      "meaningVi": "Khu chung cư vừa nãy tự dưng mất điện, may mà điện thoại vẫn còn pin."
    }
  },
  {
    "id": "life-309",
    "hanzi": "停水",
    "pinyin": "tíngshuǐ",
    "meaningVi": "cúp nước, mất nước",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Thường gặp trong thông báo bảo trì đường ống của ban quản lý tòa nhà (物业).",
    "example": {
      "hanzi": "物业通知明天上午停水检修，记得提前接点水。",
      "pinyin": "Wùyè tōngzhī míngtiān shàngwǔ tíngshuǐ jiǎnxiū, jìde tíqián jiē diǎn shuǐ.",
      "meaningVi": "Ban quản lý thông báo sáng mai cắt nước sửa chữa, nhớ hứng sẵn ít nước nhé."
    }
  },
  {
    "id": "life-310",
    "hanzi": "漏水",
    "pinyin": "lòushuǐ",
    "meaningVi": "rò rỉ nước, dột nước",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Dùng khi ống nước dưới bồn rửa, máy lạnh hoặc trần nhà bị rỉ nước, cần gọi thợ sửa chữa.",
    "example": {
      "hanzi": "卫生间的水管好像漏水了，地上全是水。",
      "pinyin": "Wèishēngjiān de shuǐguǎn hǎoxiàng lòushuǐ le, dìshàng quán shì shuǐ.",
      "meaningVi": "Ống nước nhà vệ sinh hình như bị rò rồi, trên sàn toàn nước là nước."
    }
  },
  {
    "id": "life-311",
    "hanzi": "通马桶",
    "pinyin": "tōng mǎtǒng",
    "meaningVi": "thông bồn cầu",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Cụm từ sinh hoạt cực thực tế khi bồn cầu bị nghẹt (马桶堵了) và phải tự thông hoặc gọi thợ đến xử lý.",
    "example": {
      "hanzi": "家里的马桶堵了，只好找师傅上门通马桶。",
      "pinyin": "Jiālǐ de mǎtǒng dǔ le, zhǐhǎo zhǎo shīfu shàngmén tōng mǎtǒng.",
      "meaningVi": "Bồn cầu ở nhà bị tắc rồi, đành phải gọi thợ đến tận nhà thông bồn cầu."
    }
  },
  {
    "id": "life-312",
    "hanzi": "挂号",
    "pinyin": "guàhào",
    "meaningVi": "đăng ký khám bệnh, lấy số khám",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Bước đầu tiên khi đi bệnh viện ở Trung Quốc; hiện nay phần lớn đặt lịch qua Mini Program WeChat của bệnh viện (网上挂号).",
    "example": {
      "hanzi": "现在去医院看病，一般都要先在手机上预约挂号。",
      "pinyin": "Xiànzài qù yīyuàn kànbìng, yìbān dōu yào xiān zài shǒujī shàng yùyuē guàhào.",
      "meaningVi": "Bây giờ đi bệnh viện khám bệnh, thường đều phải đặt lịch lấy số trên điện thoại trước."
    }
  },
  {
    "id": "life-313",
    "hanzi": "医保",
    "pinyin": "yībǎo",
    "meaningVi": "bảo hiểm y tế",
    "pos": "Danh từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Viết tắt của 医疗保险; ở bệnh viện hoặc hiệu thuốc hay hỏi 能刷医保吗？ (Có quẹt được bảo hiểm y tế không?).",
    "example": {
      "hanzi": "买药的时候可以刷医保卡，能报销不少钱。",
      "pinyin": "Mǎiyào de shíhou kěyǐ shuā yībǎokǎ, néng bàoxiāo bùshǎo qián.",
      "meaningVi": "Lúc mua thuốc có thể quẹt thẻ bảo hiểm y tế, được thanh toán lại khá nhiều tiền đấy."
    }
  },
  {
    "id": "life-314",
    "hanzi": "开药",
    "pinyin": "kāiyào",
    "meaningVi": "kê đơn thuốc",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Dùng cho bác sĩ kê đơn hoặc bệnh nhân đi khám để xin bác sĩ kê thuốc.",
    "example": {
      "hanzi": "发烧得去医院让医生检查再开药，别乱吃药。",
      "pinyin": "Fāshāo děi qù yīyuàn ràng yīshēng jiǎnchá zài kāiyào, bié luàn chīyào.",
      "meaningVi": "Bị sốt thì phải đi bệnh viện để bác sĩ khám rồi kê đơn thuốc, đừng uống thuốc bừa bãi."
    }
  },
  {
    "id": "life-315",
    "hanzi": "输液",
    "pinyin": "shūyè",
    "meaningVi": "truyền nước, truyền dịch",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Cách nói trang trọng phổ biến ở bệnh viện; trong khẩu ngữ dân gian miền Bắc hay nói 打点滴 hoặc 吊水.",
    "example": {
      "hanzi": "发烧一直不退，医生建议去医院输液消炎。",
      "pinyin": "Fāshāo yìzhí bú tuì, yīshēng jiànyì qù yīyuàn shūyè xiāoyán.",
      "meaningVi": "Sốt mãi không hạ, bác sĩ khuyên đến bệnh viện truyền dịch kháng viêm."
    }
  },
  {
    "id": "life-316",
    "hanzi": "拔罐",
    "pinyin": "báguàn",
    "meaningVi": "giác hơi",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Phương pháp dưỡng sinh Đông y rất phổ biến để giải cảm, giảm đau mỏi vai gáy; sau khi giác hơi lưng sẽ có vết tròn đỏ.",
    "example": {
      "hanzi": "最近肩膀酸痛得厉害，周末想去中医院拔罐放松一下。",
      "pinyin": "Zuìjìn jiānbǎng suāntòng de lìhai, zhōumò xiǎng qù Zhōngyīyuàn báguàn fàngsōng yíxià.",
      "meaningVi": "Dạo này vai đau nhức dữ lắm, cuối tuần muốn đi bệnh viện Đông y giác hơi thư giãn một chút."
    }
  },
  {
    "id": "life-317",
    "hanzi": "刮痧",
    "pinyin": "guāshā",
    "meaningVi": "cạo gió",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Dùng miếng sừng trâu hoặc ngọc bích cạo dọc sống lưng/cổ để giải cảm, hoặc cạo nhẹ vùng mặt để nâng cơ dưỡng nhan.",
    "example": {
      "hanzi": "奶奶说中暑头晕的时候，刮痧特别管用。",
      "pinyin": "Nǎinai shuō zhòngshǔ tóuyūn de shíhou, guāshā tèbié guǎngyòng.",
      "meaningVi": "Bà nội bảo lúc say nắng chóng mặt, cạo gió cực kỳ hiệu nghiệm."
    }
  },
  {
    "id": "life-318",
    "hanzi": "泡脚",
    "pinyin": "pàojiǎo",
    "meaningVi": "ngâm chân",
    "pos": "Động từ",
    "level": 2,
    "theme": "health-home",
    "usageNoteVi": "Thói quen dưỡng sinh hàng đầu của người Trung Quốc trước khi ngủ, thường ngâm nước ấm với ngải cứu hoặc gừng giúp ngủ ngon.",
    "example": {
      "hanzi": "冬天睡前用热水泡脚二十分钟，晚上睡得特别香。",
      "pinyin": "Dōngtiān shuìqián yòng rèshuǐ pàojiǎo èrshí fēnzhōng, wǎnshang shuì de tèbié xiāng.",
      "meaningVi": "Mùa đông trước khi ngủ ngâm chân nước ấm hai mươi phút, tối ngủ ngon giấc cực kỳ."
    }
  },
  {
    "id": "life-319",
    "hanzi": "撸铁",
    "pinyin": "lūtiě",
    "meaningVi": "tập tạ, tập gym nâng tạ",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Tiếng lóng phòng gym: tạ làm bằng sắt (铁), nâng lên hạ xuống liên tục nên gọi vui là 撸铁.",
    "example": {
      "hanzi": "他每天下班后都要去健身房撸铁一个小时。",
      "pinyin": "Tā měitiān xiàbān hòu dōu yào qù jiànshēnfáng lūtiě yígè xiǎoshí.",
      "meaningVi": "Ngày nào tan làm xong anh ấy cũng phải ra phòng gym đẩy tạ một tiếng."
    }
  },
  {
    "id": "life-320",
    "hanzi": "减脂",
    "pinyin": "jiǎnzhī",
    "meaningVi": "giảm mỡ",
    "pos": "Động từ",
    "level": 3,
    "theme": "health-home",
    "usageNoteVi": "Cách nói khoa học hơn 减肥 (giảm cân): tập trung đốt mỡ thừa giữ cơ; hay gặp cụm 减脂餐 (bữa ăn giảm mỡ/eat clean).",
    "example": {
      "hanzi": "为了夏天穿裙子好看，她最近天天吃水煮菜减脂。",
      "pinyin": "Wèile xiàtiān chuān qúnzi hǎokàn, tā zuìjìn tiāntiān chī shuǐzhǔcài jiǎnzhī.",
      "meaningVi": "Để mùa hè mặc váy cho đẹp, dạo này cô ấy ngày nào cũng ăn rau luộc giảm mỡ."
    }
  },
  {
    "id": "life-321",
    "hanzi": "暗恋",
    "pinyin": "ànliàn",
    "meaningVi": "yêu thầm",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Thích thầm một người mà không dám nói ra, thường chỉ tình cảm tuổi học trò hoặc nơi công sở.",
    "example": {
      "hanzi": "她暗恋那个男生两年了，一直不敢开口。",
      "pinyin": "Tā ànliàn nàge nánshēng liǎng nián le, yìzhí bù gǎn kāikǒu.",
      "meaningVi": "Cô ấy yêu thầm cậu bạn đó hai năm rồi mà vẫn không dám mở lời."
    }
  },
  {
    "id": "life-322",
    "hanzi": "表白",
    "pinyin": "biǎobái",
    "meaningVi": "tỏ tình",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Bày tỏ tình cảm với người mình thích (向某人表白 - tỏ tình với ai đó).",
    "example": {
      "hanzi": "他准备在毕业那天鼓起勇气向她表白。",
      "pinyin": "Tā zhǔnbèi zài bìyè nà tiān gǔqǐ yǒngqì xiàng tā biǎobái.",
      "meaningVi": "Cậu ấy chuẩn bị lấy hết can đảm tỏ tình với cô ấy vào đúng ngày tốt nghiệp."
    }
  },
  {
    "id": "life-323",
    "hanzi": "脱单",
    "pinyin": "tuōdān",
    "meaningVi": "thoát ế, có người yêu",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Viết tắt của 脱离单身 (thoát khỏi cảnh độc thân); giới trẻ hay chúc nhau năm mới sớm 脱单.",
    "example": {
      "hanzi": "恭喜你终于脱单了，什么时候请大家吃饭啊？",
      "pinyin": "Gōngxǐ nǐ zhōngyú tuōdān le, shénme shíhou qǐng dàjiā chīfàn a?",
      "meaningVi": "Chúc mừng cậu cuối cùng cũng thoát ế rồi nhé, bao giờ mời mọi người ăn khao đây?"
    }
  },
  {
    "id": "life-324",
    "hanzi": "单身狗",
    "pinyin": "dānshēngǒu",
    "meaningVi": "FA, hội độc thân (tự trào)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Cách gọi đùa hài hước của giới trẻ về người độc thân, thường dùng để tự trêu mình vào ngày lễ Tình nhân.",
    "example": {
      "hanzi": "情人节晚上街上全是情侣，单身狗还是宅在家里吧。",
      "pinyin": "Qíngrénjié wǎnshang jiēshàng quán shì qínglǚ, dānshēngǒu háishi zhái zài jiālǐ ba.",
      "meaningVi": "Tối Valentine ngoài đường toàn các cặp đôi, hội FA vẫn nên ở nhà cho lành."
    }
  },
  {
    "id": "life-325",
    "hanzi": "相亲",
    "pinyin": "xiāngqīn",
    "meaningVi": "xem mắt",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Cuộc gặp gỡ do gia đình hoặc người thân giới thiệu để hai người độc thân tìm hiểu tiến tới hôn nhân.",
    "example": {
      "hanzi": "过年回家最怕被爸妈安排去相亲了。",
      "pinyin": "Guònián huíjiā zuì pà bèi bàmā ānpái qù xiāngqīn le.",
      "meaningVi": "Tết về quê sợ nhất là bị bố mẹ sắp xếp đi xem mắt."
    }
  },
  {
    "id": "life-326",
    "hanzi": "网恋",
    "pinyin": "wǎngliàn",
    "meaningVi": "yêu qua mạng",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Quen biết và nảy sinh tình cảm qua mạng xã hội hoặc game online trước khi gặp mặt ngoài đời (gặp ngoài đời gọi là 奔现).",
    "example": {
      "hanzi": "网恋有风险，见面之前一定要多视频聊一聊。",
      "pinyin": "Wǎngliàn yǒu fēngxiǎn, jiànmiàn zhīqián yídìng yào duō shìpín liáo yì liáo.",
      "meaningVi": "Yêu qua mạng có rủi ro đấy, trước khi gặp mặt nhất định phải gọi video nói chuyện nhiều vào."
    }
  },
  {
    "id": "life-327",
    "hanzi": "异地恋",
    "pinyin": "yìdìliàn",
    "meaningVi": "yêu xa",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Chỉ chuyện tình cảm giữa hai người sống ở hai thành phố hoặc hai quốc gia khác nhau.",
    "example": {
      "hanzi": "他们谈了四年异地恋，今年终于在同一个城市工作了。",
      "pinyin": "Tāmen tán le sì nián yìdìliàn, jīnnián zhōngyú zài tóng yígè chéngshì gōngzuò le.",
      "meaningVi": "Họ yêu xa bốn năm trời, năm nay cuối cùng cũng làm việc ở cùng một thành phố rồi."
    }
  },
  {
    "id": "life-328",
    "hanzi": "姐弟恋",
    "pinyin": "jiědìliàn",
    "meaningVi": "tình chị em (nữ lớn tuổi hơn nam)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Mối quan hệ yêu đương mà bạn gái lớn tuổi hơn bạn trai; ngày càng phổ biến trong xã hội hiện đại và phim truyền hình Trung Quốc.",
    "example": {
      "hanzi": "现在姐弟恋很常见，只要两个人合适就行。",
      "pinyin": "Xiànzài jiědìliàn hěn chángjiàn, zhǐyào liǎng gè rén héshì jiù xíng.",
      "meaningVi": "Giờ tình chị em phổ biến lắm, miễn hai người hợp nhau là được."
    }
  },
  {
    "id": "life-329",
    "hanzi": "官宣",
    "pinyin": "guānxuān",
    "meaningVi": "công khai chính thức (tình cảm)",
    "pos": "Động từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Nghĩa gốc là cơ quan chính thức tuyên bố; giới trẻ dùng rất nhiều khi cặp đôi đăng ảnh công khai hẹn hò hoặc kết hôn trên mạng.",
    "example": {
      "hanzi": "他们俩昨天在朋友圈发合照官宣恋情了！",
      "pinyin": "Tāmen liǎ zuótiān zài péngyouquān fā hézhào guānxuān liànqíng le!",
      "meaningVi": "Hai người họ hôm qua đăng ảnh chụp chung lên Khoảnh khắc công khai hẹn hò rồi đấy!"
    }
  },
  {
    "id": "life-330",
    "hanzi": "撒狗粮",
    "pinyin": "sǎ gǒuliáng",
    "meaningVi": "phát cẩu lương (tình tứ trước mặt người độc thân)",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Nghĩa hài hước: cặp đôi thể hiện tình cảm ngọt ngào khiến hội 单身狗 (FA) nhìn mà ngưỡng mộ hoặc gato.",
    "example": {
      "hanzi": "你们俩别在这里撒狗粮了，考虑一下单身朋友的感受！",
      "meaningVi": "Hai cậu đừng phát cẩu lương ở đây nữa, nghĩ cho cảm giác của bạn bè đang độc thân với!",
      "pinyin": "Nǐmen liǎ bié zài zhèlǐ sǎ gǒuliáng le, kǎolǜ yíxià dānshēn péngyou de gǎnshòu!"
    }
  },
  {
    "id": "life-331",
    "hanzi": "秀恩爱",
    "pinyin": "xiù ēn'ài",
    "meaningVi": "khoe tình cảm ngọt ngào",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Thường dùng khi cặp đôi đăng ảnh nắm tay, tặng quà hay viết lời yêu thương lên mạng xã hội.",
    "example": {
      "hanzi": "他们每次出去旅游都要发九宫格秀恩爱。",
      "pinyin": "Tāmen měicì chūqù lǚyóu dōu yào fā jiǔgōnggé xiù ēn'ài.",
      "meaningVi": "Mỗi lần đi du lịch họ đều phải đăng bộ chín tấm ảnh khoe tình cảm."
    }
  },
  {
    "id": "life-332",
    "hanzi": "约会",
    "pinyin": "yuēhuì",
    "meaningVi": "hẹn hò",
    "pos": "Động từ",
    "level": 1,
    "theme": "love-dating",
    "usageNoteVi": "Vừa là động từ vừa là danh từ, chỉ buổi gặp gỡ lãng mạn giữa hai người đang tìm hiểu hoặc yêu nhau.",
    "example": {
      "hanzi": "今晚是我们的第一次约会，我得好好打扮一下。",
      "pinyin": "Jīnwǎn shì wǒmen de dì-yī cì yuēhuì, wǒ děi hǎohāo dǎban yíxià.",
      "meaningVi": "Tối nay là buổi hẹn hò đầu tiên của tụi mình, mình phải ăn diện chỉn chu chút mới được."
    }
  },
  {
    "id": "life-333",
    "hanzi": "牵手",
    "pinyin": "qiānshǒu",
    "meaningVi": "nắm tay",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Cử chỉ thân mật của các cặp đôi; trong chương trình hẹn hò Trung Quốc cũng dùng chỉ việc ghép đôi thành công (牵手成功).",
    "example": {
      "hanzi": "看到老夫妻在公园里牵手散步，觉得好浪漫。",
      "pinyin": "Kàndào lǎo fūqī zài gōngyuán lǐ qiānshǒu sànbù, juéde hǎo làngmàn.",
      "meaningVi": "Thấy cặp vợ chồng già nắm tay nhau đi dạo trong công viên, cảm thấy thật lãng mạn."
    }
  },
  {
    "id": "life-334",
    "hanzi": "拥抱",
    "pinyin": "yōngbào",
    "meaningVi": "ôm, cái ôm",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Dùng cho cái ôm ấm áp giữa người yêu, người thân hoặc bạn bè khi gặp lại hay an ủi nhau.",
    "example": {
      "hanzi": "难过的时候，一个温暖的拥抱比什么都管用。",
      "pinyin": "Nánguò de shíhou, yígè wēnnuǎn de yōngbào bǐ shénme dōu guǎnyòng.",
      "meaningVi": "Những lúc buồn bã, một cái ôm ấm áp có tác dụng hơn bất cứ điều gì."
    }
  },
  {
    "id": "life-335",
    "hanzi": "纪念日",
    "pinyin": "jìniànrì",
    "meaningVi": "ngày kỷ niệm",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Chỉ ngày kỷ niệm yêu nhau (恋爱纪念日) hoặc kỷ niệm ngày cưới (结婚纪念日).",
    "example": {
      "hanzi": "明天是我们的恋爱一周年纪念日，别忘了哦。",
      "pinyin": "Míngtiān shì wǒmen de liàn'ài yì zhōunián jìniànrì, bié wàngle o.",
      "meaningVi": "Mai là ngày kỷ niệm tròn một năm yêu nhau của tụi mình đấy, đừng quên nhé."
    }
  },
  {
    "id": "life-336",
    "hanzi": "见家长",
    "pinyin": "jiàn jiāzhǎng",
    "meaningVi": "ra mắt bố mẹ, gặp phụ huynh",
    "pos": "Cụm từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Cột mốc quan trọng khi yêu nghiêm túc: đưa người yêu về nhà gặp gỡ bố mẹ hai bên.",
    "example": {
      "hanzi": "国庆节他要带我回家见家长，我现在紧张得不行。",
      "pinyin": "Guóqìngjié tā yào dài wǒ huíjiā jiàn jiāzhǎng, wǒ xiànzài jǐnzhāng de bùxíng.",
      "meaningVi": "Dịp Quốc khánh anh ấy định đưa mình về nhà ra mắt bố mẹ, giờ mình hồi hộp muốn xỉu."
    }
  },
  {
    "id": "life-337",
    "hanzi": "领证",
    "pinyin": "lǐngzhèng",
    "meaningVi": "đăng ký kết hôn (nhận giấy kết hôn)",
    "pos": "Động từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Viết tắt của 领取结婚证: cặp đôi ra cục dân chính làm thủ tục và chụp ảnh nền đỏ nhận sổ đỏ kết hôn.",
    "example": {
      "hanzi": "他们打算选五月二十号去民政局领证。",
      "pinyin": "Tāmen dǎsuàn xuǎn Wǔyuè èrshí hào qù Mínzhèngjú lǐngzhèng.",
      "meaningVi": "Họ định chọn ngày hai mươi tháng Năm đi Cục Dân chính đăng ký kết hôn."
    }
  },
  {
    "id": "life-338",
    "hanzi": "彩礼",
    "pinyin": "cǎilǐ",
    "meaningVi": "sính lễ, tiền thách cưới",
    "pos": "Danh từ",
    "level": 4,
    "theme": "love-dating",
    "usageNoteVi": "Phong tục cưới hỏi truyền thống của Trung Quốc khi nhà trai trao lễ vật/tiền sính lễ cho nhà gái trước đám cưới.",
    "example": {
      "hanzi": "两家人正在商量婚礼日期和彩礼的事情。",
      "pinyin": "Liǎng jiā rén zhèngzài shāngliang hūnlǐ rìqī hé cǎilǐ de shìqing.",
      "meaningVi": "Hai bên gia đình đang bàn bạc chuyện ngày cưới và sính lễ."
    }
  },
  {
    "id": "life-339",
    "hanzi": "伴郎",
    "pinyin": "bànláng",
    "meaningVi": "phù rể",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Bạn thân nam được mời đứng cạnh hỗ trợ chú rể trong lễ cưới.",
    "example": {
      "hanzi": "下个月兄弟结婚，我被邀请去当伴郎。",
      "pinyin": "Xià ge yuè xiōngdì jiéhūn, wǒ bèi yāoqǐng qù dāng bànláng.",
      "meaningVi": "Tháng sau anh em thân thiết cưới vợ, mình được mời đi làm phù rể."
    }
  },
  {
    "id": "life-340",
    "hanzi": "伴娘",
    "pinyin": "bànniáng",
    "meaningVi": "phù dâu",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Bạn thân nữ mặc váy phù dâu hỗ trợ cô dâu trong ngày cưới.",
    "example": {
      "hanzi": "最好的闺蜜出嫁了，我当然要给她当伴娘。",
      "pinyin": "Zuì hǎo de guīmì chūjià le, wǒ dāngrán yào gěi tā dāng bànniáng.",
      "meaningVi": "Cô bạn thân chí cốt đi lấy chồng rồi, tất nhiên mình phải làm phù dâu cho cậu ấy chứ."
    }
  },
  {
    "id": "life-341",
    "hanzi": "蜜月",
    "pinyin": "mìyuè",
    "meaningVi": "tuần trăng mật",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Thường đi với động từ 度 (度蜜月 - đi hưởng tuần trăng mật) ngay sau đám cưới.",
    "example": {
      "hanzi": "办完婚礼后，他们飞去海边度蜜月了。",
      "pinyin": "Bànwán hūnlǐ hòu, tāmen fēi qù hǎibiān dù mìyuè le.",
      "meaningVi": "Tổ chức đám cưới xong, họ bay ra biển hưởng tuần trăng mật rồi."
    }
  },
  {
    "id": "life-342",
    "hanzi": "备胎",
    "pinyin": "bèitāi",
    "meaningVi": "lốp dự phòng (người thay thế trong tình cảm)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Nghĩa gốc là lốp xe dự phòng; nghĩa bóng chỉ người bị đối phương giữ mối mập mờ để phòng khi không tìm được ai tốt hơn.",
    "example": {
      "hanzi": "她根本不喜欢你，只是把你当成备胎而已。",
      "meaningVi": "Cô ấy căn bản không thích cậu đâu, chỉ xem cậu như lốp dự phòng thôi.",
      "pinyin": "Tā gēnběn bù xǐhuan nǐ, zhǐshì bǎ nǐ dàngchéng bèitāi éryǐ."
    }
  },
  {
    "id": "life-343",
    "hanzi": "渣男",
    "pinyin": "zhānán",
    "meaningVi": "trai tồi, gã sở khanh",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Từ lóng cực phổ biến chỉ đàn ông lăng nhăng, ích kỷ, lừa dối tình cảm phụ nữ.",
    "example": {
      "hanzi": "这种脚踏两条船的渣男，千万别留恋，早分早好。",
      "pinyin": "Zhè zhǒng jiǎo tà liǎng tiáo chuán de zhānán, qiānwàn bié liúliàn, zǎo fēn zǎo hǎo.",
      "meaningVi": "Kiểu trai tồi bắt cá hai tay thế này tuyệt đối đừng luyến tiếc, chia tay sớm ngày nào tốt ngày đó."
    }
  },
  {
    "id": "life-344",
    "hanzi": "渣女",
    "pinyin": "zhānǚ",
    "meaningVi": "gái tồi, người phụ nữ bạc tình lừa dối",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Tương ứng với 渣男, chỉ phụ nữ đùa giỡn tình cảm, lợi dụng tiền bạc hoặc thả thính nhiều người cùng lúc.",
    "example": {
      "hanzi": "识别渣女要擦亮眼睛，别被甜言蜜语骗了。",
      "pinyin": "Shíbié zhānǚ yào cāliàng yǎnjing, bié bèi tiányán-mìyǔ piàn le.",
      "meaningVi": "Nhận diện gái tồi phải mở to mắt ra, đừng để lời ngon tiếng ngọt lừa gạt."
    }
  },
  {
    "id": "life-345",
    "hanzi": "绿茶",
    "pinyin": "lǜchá",
    "meaningVi": "trà xanh (giả ngây thơ để chen chân/thả thính)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Ngoài nghĩa trà xanh đồ uống, tiếng lóng chỉ người ngoài mặt hiền lành yếu đuối trước người khác giới nhưng sau lưng tính toán.",
    "example": {
      "hanzi": "她总是在男生面前装委屈，大家私下都说她有点绿茶。",
      "pinyin": "Tā zǒngshì zài nánshēng miànqián zhuāng wěiqu, dàjiā sīxià dōu shuō tā yǒudiǎn lǜchá.",
      "meaningVi": "Cô ta lúc nào cũng giả vờ yếu đuối trước mặt con trai, mọi người sau lưng đều bảo cô ta hơi trà xanh."
    }
  },
  {
    "id": "life-346",
    "hanzi": "暖男",
    "pinyin": "nuǎnnán",
    "meaningVi": "chàng trai ấm áp, tinh tế",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Chỉ người đàn ông dịu dàng, chu đáo, biết quan tâm chăm sóc cảm xúc của người khác.",
    "example": {
      "hanzi": "他下雨天会默默给你撑伞，真是个细心的暖男。",
      "pinyin": "Tā xiàyǔtiān huì mòmò gěi nǐ chēngsǎn, zhēn shì ge xìxīn de nuǎnnán.",
      "meaningVi": "Trời mưa anh ấy sẽ âm thầm che ô cho bạn, đúng là chàng trai ấm áp tinh tế."
    }
  },
  {
    "id": "life-347",
    "hanzi": "直男",
    "pinyin": "zhínán",
    "meaningVi": "trai thẳng (nghĩa lóng: thật thà khô khan, kém tinh tế)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Trong văn hóa mạng thường dùng nói vui những chàng trai suy nghĩ đơn giản, nói năng thẳng tuột không hiểu ẩn ý con gái (钢铁直男).",
    "example": {
      "hanzi": "我说心情不好，他居然让我早点睡觉，真是钢铁直男。",
      "pinyin": "Wǒ shuō xīnqíng bù hǎo, tā jūrán ràng wǒ zǎodiǎn shuìjiào, zhēn shì gāngtiě zhínán.",
      "meaningVi": "Mình bảo tâm trạng không vui, anh ấy thế mà lại bảo mình đi ngủ sớm, đúng là trai thẳng thép."
    }
  },
  {
    "id": "life-348",
    "hanzi": "恋爱脑",
    "pinyin": "liàn'àinǎo",
    "meaningVi": "não yêu đương (lụy tình, chỉ biết đến tình yêu)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Chỉ người một khi yêu vào là bỏ hết sự nghiệp, bạn bè và lý trí, đặt người yêu lên trên tất cả.",
    "example": {
      "hanzi": "姐妹们都劝她别太恋爱脑，还是要以事业为重。",
      "pinyin": "Jiěmèimen dōu quàn tā bié tài liàn'àinǎo, háishi yào yǐ shìyè wéi zhòng.",
      "meaningVi": "Hội chị em ai cũng khuyên cô ấy đừng lụy tình quá, vẫn phải đặt sự nghiệp lên hàng đầu."
    }
  },
  {
    "id": "life-349",
    "hanzi": "冷战",
    "pinyin": "lěngzhàn",
    "meaningVi": "chiến tranh lạnh, giận dỗi im lặng",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Khi giận nhau hai người không cãi vã mà im lặng không thèm nói chuyện hay nhắn tin với nhau.",
    "example": {
      "hanzi": "他们吵完架已经冷战三天了，谁也不肯先低头。",
      "pinyin": "Tāmen chǎowán jià yǐjīng lěngzhàn sān tiān le, shéi yě bù kěn xiān dītóu.",
      "meaningVi": "Họ cãi nhau xong đã chiến tranh lạnh ba ngày rồi, chẳng ai chịu nhún nhường trước."
    }
  },
  {
    "id": "life-350",
    "hanzi": "吵架",
    "pinyin": "chǎojià",
    "meaningVi": "cãi nhau",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Động từ ly hợp (hay dùng 吵一架, 吵完架, 跟某人吵架).",
    "example": {
      "hanzi": "小情侣偶尔吵架很正常，但不要说伤人的话。",
      "pinyin": "Xiǎo qínglǚ ǒu'ěr chǎojià hěn zhèngcháng, dàn búyào shuō shāngrén de huà.",
      "meaningVi": "Các cặp đôi trẻ thỉnh thoảng cãi nhau là bình thường, nhưng đừng nói lời làm tổn thương nhau."
    }
  },
  {
    "id": "life-351",
    "hanzi": "哄",
    "pinyin": "hǒng",
    "meaningVi": "dỗ dành, nịnh ngọt",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Chữ cực hay dùng trong tình yêu khi người yêu giận dỗi (哄女朋友, 哄开心 - dỗ cho vui).",
    "example": {
      "hanzi": "女朋友生气的时候，买杯奶茶过去哄一哄就好了。",
      "pinyin": "Nǚpéngyou shēngqì de shíhou, mǎi bēi nǎichá guòqù hǒng yi hǒng jiù hǎo le.",
      "meaningVi": "Lúc bạn gái giận dỗi, mua ly trà sữa qua dỗ dành một chút là hết giận ngay."
    }
  },
  {
    "id": "life-352",
    "hanzi": "撒娇",
    "pinyin": "sājiāo",
    "meaningVi": "làm nũng, nũng nịu",
    "pos": "Động từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Hành động nói giọng nhẹ nhàng, nũng nịu với người yêu hoặc bố mẹ để được chiều chuộng.",
    "example": {
      "hanzi": "她一撒娇，男朋友就什么都答应她了。",
      "pinyin": "Tā yì sājiāo, nánpéngyou jiù shénme dōu dāying tā le.",
      "meaningVi": "Cô ấy vừa làm nũng một cái là bạn trai cái gì cũng đồng ý hết."
    }
  },
  {
    "id": "life-353",
    "hanzi": "粘人",
    "pinyin": "niánrén",
    "meaningVi": "bám người, quấn quýt",
    "pos": "Tính từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Dùng cho người yêu thích dính lấy nhau không rời hoặc thú cưng như mèo con, cún con lúc nào cũng quấn chủ. Theo quy chuẩn 《现代汉语词典》, dạng viết chuẩn cho âm nián là 黏人 (niánrén), còn chữ 粘 đọc chuẩn là zhān (dán, dính); tuy nhiên cách viết thông tục 粘人 (niánrén) rất phổ biến trong đời sống.",
    "example": {
      "hanzi": "这只小猫特别粘人，走到哪儿它就跟到哪儿。",
      "pinyin": "Zhè zhī xiǎomāo tèbié niánrén, zǒu dào nǎr tā jiù gēn dào nǎr.",
      "meaningVi": "Bé mèo này quấn người cực kỳ, đi tới đâu nó cũng lẽo đẽo theo tới đó."
    }
  },
  {
    "id": "life-354",
    "hanzi": "分手",
    "pinyin": "fēnshǒu",
    "meaningVi": "chia tay",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Chấm dứt mối quan hệ yêu đương (提分手 - đòi chia tay, 和平分手 - chia tay trong êm đẹp).",
    "example": {
      "hanzi": "性格实在不合，与其互相折磨，不如早点分手。",
      "pinyin": "Xìnggé shízài bù hé, yǔqí hùxiāng zhémó, bùrú zǎodiǎn fēnshǒu.",
      "meaningVi": "Tính cách thực sự không hợp, thà chia tay sớm còn hơn hành hạ nhau."
    }
  },
  {
    "id": "life-355",
    "hanzi": "前任",
    "pinyin": "qiánrèn",
    "meaningVi": "người yêu cũ",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Từ phổ thông nhất chỉ bạn trai cũ / bạn gái cũ (前男友 / 前女友) hoặc vợ/chồng cũ.",
    "example": {
      "hanzi": "既然已经开始了新生活，就别再去打听前任的消息了。",
      "pinyin": "Jìrán yǐjīng kāishǐ le xīn shēnghuó, jiù bié zài qù dǎting qiánrèn de xiāoxi le.",
      "meaningVi": "Đã bắt đầu cuộc sống mới rồi thì đừng đi hỏi thăm tin tức người yêu cũ nữa."
    }
  },
  {
    "id": "life-356",
    "hanzi": "复合",
    "pinyin": "fùhé",
    "meaningVi": "quay lại với nhau, tái hợp",
    "pos": "Động từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Dùng khi hai người đã chia tay nhưng còn tình cảm nên quyết định yêu lại từ đầu.",
    "example": {
      "hanzi": "分手半年后，他们发现心里还是放不下对方，最后复合了。",
      "pinyin": "Fēnshǒu bànnián hòu, tāmen fāxiàn xīnlǐ háishi fàngbuxià duìfāng, zuìhòu fùhé le.",
      "meaningVi": "Sau nửa năm chia tay, họ nhận ra trong lòng vẫn không buông bỏ được nhau nên cuối cùng đã quay lại."
    }
  },
  {
    "id": "life-357",
    "hanzi": "放手",
    "pinyin": "fàngshǒu",
    "meaningVi": "buông tay",
    "pos": "Động từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Vừa có nghĩa đen (buông tay ra), vừa có nghĩa bóng là chấp nhận buông bỏ một mối tình không thuộc về mình.",
    "example": {
      "hanzi": "不合适的人，学会放手对两个人都是一种解脱。",
      "pinyin": "Bù héshì de rén, xuéhuì fàngshǒu duì liǎng gè rén dōu shì yì zhǒng jiětuō.",
      "meaningVi": "Với người không hợp, học cách buông tay đối với cả hai đều là một sự giải thoát."
    }
  },
  {
    "id": "life-358",
    "hanzi": "缘分",
    "pinyin": "yuánfèn",
    "meaningVi": "duyên phận, cái duyên",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Rất hay dùng khi cảm thán sự gặp gỡ tình cờ hoặc gắn bó kỳ diệu giữa hai người (很有缘分 - rất có duyên).",
    "example": {
      "hanzi": "这么大的城市我们都能偶遇，真是太有缘分了！",
      "pinyin": "Zhème dà de chéngshì wǒmen dōu néng ǒuyù, zhēn shì tài yǒu yuánfèn le!",
      "meaningVi": "Thành phố lớn thế này mà tụi mình vẫn tình cờ gặp được nhau, đúng là quá có duyên!"
    }
  },
  {
    "id": "life-359",
    "hanzi": "默契",
    "pinyin": "mòqì",
    "meaningVi": "ăn ý, tâm đầu ý hợp",
    "pos": "Tính từ",
    "level": 3,
    "theme": "love-dating",
    "usageNoteVi": "Vừa là danh từ (có sự ăn ý - 有默契) vừa là tính từ (配合得很默契 - phối hợp rất ăn ý), không cần nói cũng hiểu ý nhau.",
    "example": {
      "hanzi": "他们俩默契十足，经常同时说出一样的话。",
      "pinyin": "Tāmen liǎ mòqì shízú, jīngcháng tóngshí shuōchū yíyàng de huà.",
      "meaningVi": "Hai người họ ăn ý cực kỳ, hay nói ra cùng một câu vào đúng một lúc."
    }
  },
  {
    "id": "life-360",
    "hanzi": "安全感",
    "pinyin": "ānquángǎn",
    "meaningVi": "cảm giác an toàn",
    "pos": "Danh từ",
    "level": 2,
    "theme": "love-dating",
    "usageNoteVi": "Khái niệm được nhắc đến nhiều nhất trong tình yêu: sự chân thành, rõ ràng và đáng tin cậy khiến đối phương yên tâm.",
    "example": {
      "hanzi": "他做事很踏实，不管去哪儿都会提前报备，给了我满满的安全感。",
      "pinyin": "Tā zuòshì hěn tāshi, bùguǎn qù nǎr dōu huì tíqián bàobèi, gěi le wǒ mǎnmǎn de ānquángǎn.",
      "meaningVi": "Anh ấy làm việc rất chững chạc, đi đâu cũng báo trước một tiếng, mang lại cho mình cảm giác an toàn tuyệt đối."
    }
  },
  {
    "id": "life-361",
    "hanzi": "穿搭",
    "pinyin": "chuāndā",
    "meaningVi": "phối đồ, gu ăn mặc",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Từ phổ biến chỉ cách phối hợp quần áo, giày dép và phụ kiện; thường gặp trên Tiểu Hồng Thư (Xiaohongshu) như 日常穿搭 (phối đồ hàng ngày).",
    "example": {
      "hanzi": "她每天分享的秋季穿搭既简单又好看。",
      "pinyin": "Tā měitiān fēnxiǎng de qiūjì chuāndā jì jiǎndān yòu hǎokàn.",
      "meaningVi": "Những set phối đồ mùa thu mà cô ấy chia sẻ mỗi ngày vừa đơn giản lại vừa đẹp."
    }
  },
  {
    "id": "life-362",
    "hanzi": "百搭",
    "pinyin": "bǎidā",
    "meaningVi": "dễ phối đồ, hợp với mọi trang phục",
    "pos": "Tính từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Miêu tả món đồ (áo thun trắng, quần jeans, túi đen...) có thể kết hợp hài hòa với rất nhiều kiểu trang phục khác nhau.",
    "example": {
      "hanzi": "这双小白鞋特别百搭，穿裙子或牛仔裤都合适。",
      "pinyin": "Zhè shuāng xiǎobáixié tèbié bǎidā, chuān qúnzi huò niúzǎikù dōu héshì.",
      "meaningVi": "Đôi giày trắng này cực kỳ dễ phối đồ, mặc váy hay quần bò đều hợp."
    }
  },
  {
    "id": "life-363",
    "hanzi": "显瘦",
    "pinyin": "xiǎnshòu",
    "meaningVi": "trông gầy hơn, tôn dáng thon gọn",
    "pos": "Tính từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Chỉ kiểu dáng hoặc màu sắc trang phục tạo hiệu ứng thị giác giúp người mặc trông mảnh mai, gọn gàng hơn.",
    "example": {
      "hanzi": "这件黑色连衣裙剪裁很好，穿起来非常显瘦。",
      "pinyin": "Zhè jiàn hēisè liányīqún jiǎncái hěn hǎo, chuān qǐlái fēicháng xiǎnshòu.",
      "meaningVi": "Chiếc váy liền màu đen này cắt may rất đẹp, mặc lên trông cực kỳ thon gọn."
    }
  },
  {
    "id": "life-364",
    "hanzi": "显白",
    "pinyin": "xiǎnbái",
    "meaningVi": "tôn da sáng, làm da trông trắng hơn",
    "pos": "Tính từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Hay dùng khi nhận xét màu son, màu tóc nhuộm hoặc màu quần áo giúp làn da trông sáng và rạng rỡ hơn.",
    "example": {
      "hanzi": "这个豆沙色口红很显白，黄皮也能放心涂。",
      "pinyin": "Zhège dòushāsè kǒuhóng hěn xiǎnbái, huángpí yě néng fàngxīn tú.",
      "meaningVi": "Thỏi son màu hồng đất này rất tôn da, da vàng cũng có thể yên tâm đánh."
    }
  },
  {
    "id": "life-365",
    "hanzi": "素颜",
    "pinyin": "sùyán",
    "meaningVi": "mặt mộc (không trang điểm)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Chỉ trạng thái khuôn mặt tự nhiên chưa đánh phấn hay tô son; hay đi với động từ 涂/画 (trái nghĩa với 浓妆 trang điểm đậm).",
    "example": {
      "hanzi": "她皮肤底子好，平时素颜出门也显得很有精神。",
      "pinyin": "Tā pífū dǐzi hǎo, píngshí sùyán chūmén yě xiǎnde hěn yǒu jīngshén.",
      "meaningVi": "Nền da cô ấy đẹp sẵn nên bình thường để mặt mộc ra ngoài trông vẫn rất tươi tắn."
    }
  },
  {
    "id": "life-366",
    "hanzi": "化妆",
    "pinyin": "huàzhuāng",
    "meaningVi": "trang điểm, make-up",
    "pos": "Động từ",
    "level": 1,
    "theme": "beauty-fashion",
    "usageNoteVi": "Động từ ly hợp (có thể nói 化个淡妆 trang điểm nhẹ). Danh từ chỉ mỹ phẩm trang điểm là 化妆品.",
    "example": {
      "hanzi": "今天要参加婚礼，我提前一个小时起床化妆。",
      "pinyin": "Jīntiān yào cānjiā hūnlǐ, wǒ tíqián yí gè xiǎoshí qǐchuáng huàzhuāng.",
      "meaningVi": "Hôm nay phải đi dự đám cưới nên tôi dậy sớm một tiếng để trang điểm."
    }
  },
  {
    "id": "life-367",
    "hanzi": "卸妆",
    "pinyin": "xièzhuāng",
    "meaningVi": "tẩy trang",
    "pos": "Động từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Làm sạch lớp trang điểm và kem chống nắng vào cuối ngày bằng 卸妆水 (nước tẩy trang) hoặc 卸妆油 (dầu tẩy trang).",
    "example": {
      "hanzi": "回家再累也要先卸妆，不然很容易闷出痘痘。",
      "pinyin": "Huíjiā zài lèi yě yào xiān xièzhuāng, bùrán hěn róngyì mēn chū dòudou.",
      "meaningVi": "Về nhà có mệt đến mấy cũng phải tẩy trang trước, nếu không rất dễ bị bí da nổi mụn."
    }
  },
  {
    "id": "life-368",
    "hanzi": "补妆",
    "pinyin": "bǔzhuāng",
    "meaningVi": "dặm lại phấn, trang điểm lại",
    "pos": "Động từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Dùng khi lớp trang điểm bị trôi hoặc đổ dầu giữa ngày và cần dặm thêm phấn phủ, tô lại son.",
    "example": {
      "hanzi": "吃完午饭后我去洗手间补妆，顺便涂点口红。",
      "pinyin": "Chīwán wǔfàn hòu wǒ qù xǐshǒujiān bǔzhuāng, shùnbiàn tú diǎn kǒuhóng.",
      "meaningVi": "Ăn trưa xong tôi vào nhà vệ sinh dặm lại phấn, tiện thể tô thêm chút son."
    }
  },
  {
    "id": "life-369",
    "hanzi": "护肤",
    "pinyin": "hùfū",
    "meaningVi": "chăm sóc da, dưỡng da",
    "pos": "Động từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Nói chung về quy trình làm sạch, dưỡng ẩm, chống lão hóa da (skincare); sản phẩm dưỡng da gọi là 护肤品.",
    "example": {
      "hanzi": "换季的时候皮肤容易干燥，更要注意补水护肤。",
      "pinyin": "Huànjì de shíhou pífū róngyì gānzào, gèng yào zhùyì bǔshuǐ hùfū.",
      "meaningVi": "Lúc giao mùa da dễ bị khô, càng phải chú ý cấp ẩm và dưỡng da."
    }
  },
  {
    "id": "life-370",
    "hanzi": "防晒霜",
    "pinyin": "fángshàishuāng",
    "meaningVi": "kem chống nắng",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Động từ đi kèm thường là 涂 hoặc 抹 (bôi/thoa). Giao tiếp ngắn gọn đôi khi chỉ nói 涂防晒.",
    "example": {
      "hanzi": "哪怕是阴天，出门前也别忘了涂防晒霜。",
      "pinyin": "Nǎpà shì yīntiān, chūmén qián yě bié wàngle tú fángshàishuāng.",
      "meaningVi": "Kể cả là ngày trời râm thì trước khi ra ngoài cũng đừng quên bôi kem chống nắng."
    }
  },
  {
    "id": "life-371",
    "hanzi": "面膜",
    "pinyin": "miànmó",
    "meaningVi": "mặt nạ dưỡng da",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Động từ cố định đi kèm là 敷 (đắp): 敷面膜. Lượng từ dùng 片 (miếng) cho mặt nạ giấy hoặc 盒 (hộp).",
    "example": {
      "hanzi": "我习惯每周敷两到三次补水面膜来保持水润。",
      "pinyin": "Wǒ xíguàn měizhōu fū liǎng dào sān cì bǔshuǐ miànmó lái bǎochí shuǐrùn.",
      "meaningVi": "Tôi có thói quen đắp mặt nạ cấp ẩm hai đến ba lần mỗi tuần để giữ da căng mịn."
    }
  },
  {
    "id": "life-372",
    "hanzi": "口红",
    "pinyin": "kǒuhóng",
    "meaningVi": "son môi",
    "pos": "Danh từ",
    "level": 1,
    "theme": "beauty-fashion",
    "usageNoteVi": "Lượng từ phổ biến là 支 hoặc 根 (thỏi/cây). Động từ đánh son là 涂口红; màu son là 色号.",
    "example": {
      "hanzi": "这支口红的质地很滋润，涂上去一点也不拔干。",
      "pinyin": "Zhè zhī kǒuhóng de zhìdì hěn zīrùn, tú shàngqù yìdiǎn yě bù bágān.",
      "meaningVi": "Chất son của thỏi này rất mướt ẩm, đánh lên hoàn toàn không bị khô môi."
    }
  },
  {
    "id": "life-373",
    "hanzi": "粉底液",
    "pinyin": "fěndǐyè",
    "meaningVi": "kem nền dạng lỏng",
    "pos": "Danh từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Sản phẩm tạo lớp nền khi trang điểm; lượng từ là 瓶 (chai/lọ). Hay nói kèm 持妆 (bền màu) hoặc 卡粉 (mốc nền).",
    "example": {
      "hanzi": "选粉底液一定要先试色，免得买回来和脖子色差太大。",
      "pinyin": "Xuǎn fěndǐyè yídìng yào xiān shìsè, miǎnde mǎi huílái hé bózi sèchā tài dà.",
      "meaningVi": "Chọn kem nền nhất định phải thử màu trước, tránh mua về bị lệch tông quá nhiều so với cổ."
    }
  },
  {
    "id": "life-374",
    "hanzi": "眼影",
    "pinyin": "yǎnyǐng",
    "meaningVi": "phấn mắt",
    "pos": "Danh từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Bảng phấn mắt nhiều ô gọi là 眼影盘 (lượng từ 盘). Thường dùng với động từ 画 hoặc 扫 (đánh/tán phấn mắt).",
    "example": {
      "hanzi": "新手平时上班画大地色系眼影最不容易出错。",
      "pinyin": "Xīnshǒu píngshí shàngbān huà dàdìsèxì yǎnyǐng zuì bù róngyì chūcuò.",
      "meaningVi": "Người mới tập trang điểm đi làm hàng ngày đánh phấn mắt tông nâu đất là khó bị lỗi nhất."
    }
  },
  {
    "id": "life-375",
    "hanzi": "眉毛",
    "pinyin": "méimao",
    "meaningVi": "lông mày, chân mày",
    "pos": "Danh từ",
    "level": 1,
    "theme": "beauty-fashion",
    "usageNoteVi": "Kẻ chân mày là 画眉毛 (bằng 眉笔 chì kẻ mày), tỉa chân mày là 修眉毛.",
    "example": {
      "hanzi": "只要把眉毛画整齐了，整个人看起来就很有气色。",
      "pinyin": "Zhǐyào bǎ méimao huà zhěngqí le, zhěnggè rén kàn qǐlái jiù hěn yǒu qìsè.",
      "meaningVi": "Chỉ cần kẻ lông mày gọn gàng là trông cả gương mặt đã có thần sắc hơn hẳn."
    }
  },
  {
    "id": "life-376",
    "hanzi": "香水",
    "pinyin": "xiāngshuǐ",
    "meaningVi": "nước hoa",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Động từ xịt nước hoa là 喷香水; lượng từ là 瓶 (chai). Hương gỗ là 木质香, hương hoa quả là 花果香.",
    "example": {
      "hanzi": "她喜欢在手腕和耳后喷一点淡雅的木质调香水。",
      "pinyin": "Tā xǐhuan zài shǒuwàn hé ěrhòu pēn yìdiǎn dànyǎ de mùzhìdiào xiāngshuǐ.",
      "meaningVi": "Cô ấy thích xịt một chút nước hoa tông gỗ thanh nhã lên cổ tay và sau tai."
    }
  },
  {
    "id": "life-377",
    "hanzi": "美甲",
    "pinyin": "měijiǎ",
    "meaningVi": "làm móng, nail",
    "pos": "Động từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Vừa dùng như động từ (làm nail: 去美甲 / 做美甲), vừa làm danh từ chỉ bộ móng đã làm đẹp hoặc tiệm làm nail (美甲店).",
    "example": {
      "hanzi": "周末我想约闺蜜一起去做个温柔风格的法式美甲。",
      "pinyin": "Zhōumò wǒ xiǎng yuē guīmì yìqǐ qù zuò gè wēnróu fēnggé de Fǎshì měijiǎ.",
      "meaningVi": "Cuối tuần tôi muốn rủ bạn thân cùng đi làm bộ móng kiểu Pháp nhẹ nhàng."
    }
  },
  {
    "id": "life-378",
    "hanzi": "烫发",
    "pinyin": "tàngfà",
    "meaningVi": "uốn tóc",
    "pos": "Động từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Động từ ly hợp (có thể nói 烫个大波浪 uốn xoăn sóng lớn). Khi nói đi làm tóc ở salon hay ghép 烫染 (uốn nhuộm).",
    "example": {
      "hanzi": "频繁烫发容易让发质变毛躁，平时要多做发膜护理。",
      "pinyin": "Pínfán tàngfà róngyì ràng fàzhì biàn máozào, píngshí yào duō zuò fàmó hùlǐ.",
      "meaningVi": "Uốn tóc thường xuyên dễ làm chất tóc bị xơ rối, ngày thường nên ủ hấp tóc nhiều hơn."
    }
  },
  {
    "id": "life-379",
    "hanzi": "染发",
    "pinyin": "rǎnfà",
    "meaningVi": "nhuộm tóc",
    "pos": "Động từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Nhuộm tóc tại tiệm hoặc tự nhuộm tại nhà bằng thuốc nhuộm (染发剂 / 染发膏).",
    "example": {
      "hanzi": "我本来想染发换个浅亚麻色，但又怕漂完太伤发质。",
      "pinyin": "Wǒ běnlái xiǎng rǎnfà huàn gè qiǎn yàmásè, dàn yòu pà piǎowán tài shāng fàzhì.",
      "meaningVi": "Ban đầu tôi định nhuộm tóc đổi sang màu nâu lạnh sáng, nhưng lại sợ tẩy xong sẽ quá hại tóc."
    }
  },
  {
    "id": "life-380",
    "hanzi": "刘海",
    "pinyin": "liúhǎi",
    "meaningVi": "tóc mái",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Các kiểu mái phổ biến: 空气刘海 (mái thưa), 八字刘海 (mái bay chữ bát), 齐刘海 (mái bằng).",
    "example": {
      "hanzi": "剪了空气刘海之后，她的脸型看起来更小巧精致了。",
      "pinyin": "Jiǎnle kōngqì liúhǎi zhīhòu, tā de liǎnxíng kàn qǐlái gèng xiǎoqiǎo jīngzhì le.",
      "meaningVi": "Sau khi cắt mái thưa, khuôn mặt cô ấy trông nhỏ nhắn và thanh tú hơn hẳn."
    }
  },
  {
    "id": "life-381",
    "hanzi": "脱发",
    "pinyin": "tuōfà",
    "meaningVi": "rụng tóc",
    "pos": "Động từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Nỗi lo phổ biến của dân văn phòng và sinh viên hay thức khuya; hay đi kèm 防脱发 (chống rụng tóc), 掉头发.",
    "example": {
      "hanzi": "最近工作压力大又总熬夜，洗头时发现脱发越来越严重。",
      "pinyin": "Zuìjìn gōngzuò yālì dà yòu zǒng áoyè, xǐtóu shí fāxiàn tuōfà yuèláiyuè yánzhòng.",
      "meaningVi": "Dạo này áp lực công việc lớn lại hay thức khuya, lúc gội đầu thấy rụng tóc ngày càng nhiều."
    }
  },
  {
    "id": "life-382",
    "hanzi": "试衣间",
    "pinyin": "shìyījiān",
    "meaningVi": "phòng thử đồ",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Phòng thay/thử quần áo tại các cửa hàng thời trang và trung tâm thương mại.",
    "example": {
      "hanzi": "请问试衣间在哪个方向？我想试一下这几件外套。",
      "pinyin": "Qǐngwèn shìyījiān zài nǎge fāngxiàng? Wǒ xiǎng shì yíxià zhè jǐ jiàn wàitào.",
      "meaningVi": "Xin hỏi phòng thử đồ ở hướng nào ạ? Tôi muốn mặc thử mấy chiếc áo khoác này."
    }
  },
  {
    "id": "life-383",
    "hanzi": "尺码",
    "pinyin": "chǐmǎ",
    "meaningVi": "kích cỡ, size (quần áo, giày)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Dùng khi hỏi bảng size hoặc đổi size vừa người; nói ngắn gọn thường là 码数 (như 偏大 lệch to, 偏小 lệch nhỏ).",
    "example": {
      "hanzi": "买裤子前最好先量一下腰围，对照尺码表下单更准确。",
      "pinyin": "Mǎi kùzi qián zuìhǎo xiān liáng yíxià yāowéi, duìzhào chǐmǎbiǎo xiàdān gèng zhǔnquè.",
      "meaningVi": "Trước khi mua quần tốt nhất đo qua vòng eo rồi đối chiếu bảng size đặt hàng cho chuẩn."
    }
  },
  {
    "id": "life-384",
    "hanzi": "均码",
    "pinyin": "jūnmǎ",
    "meaningVi": "freesize (một cỡ chung)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Quần áo thiết kế chỉ sản xuất một kích cỡ chung, thường có độ co giãn hoặc phom rộng phù hợp đa số vóc dáng.",
    "example": {
      "hanzi": "这件针织开衫是均码的，弹性不错，大部分身材都能穿。",
      "pinyin": "Zhè jiàn zhēnzhī kāishān shì jūnmǎ de, tánxìng búcuò, dàbùfen shēncái dōu néng chuān.",
      "meaningVi": "Chiếc áo cardigan len này là freesize, độ co giãn tốt nên đa số dáng người đều mặc được."
    }
  },
  {
    "id": "life-385",
    "hanzi": "宽松",
    "pinyin": "kuānsōng",
    "meaningVi": "rộng rãi, phom rộng (quần áo)",
    "pos": "Tính từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Chỉ kiểu dáng quần áo may rộng thoải mái (oversize/relaxed fit), trái nghĩa với 修身 hoặc 紧身 (ôm sát).",
    "example": {
      "hanzi": "夏天我喜欢穿宽松透气的棉麻衬衫，活动起来很舒服。",
      "pinyin": "Xiàtiān wǒ xǐhuan chuān kuānsōng tòuqì de miánmá chènshān, huódòng qǐlái hěn shūfu.",
      "meaningVi": "Mùa hè tôi thích mặc áo sơ mi vải đũi rộng rãi thoáng khí, vận động rất thoải mái."
    }
  },
  {
    "id": "life-386",
    "hanzi": "修身",
    "pinyin": "xiūshēn",
    "meaningVi": "ôm dáng, tôn đường nét cơ thể",
    "pos": "Tính từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Trong thời trang chỉ phom dáng cắt ôm vừa vặn theo đường cong cơ thể (khác với 紧身 là bó sát).",
    "example": {
      "hanzi": "这件修身西装能很好地勾勒出腰线，显得干练又有型。",
      "pinyin": "Zhè jiàn xiūshēn xīzhuāng néng hěn hǎo de gōulè chū yāoxiàn, xiǎnde gànliàn yòu yǒuxíng.",
      "meaningVi": "Chiếc áo vest ôm dáng này tôn vòng eo rất khéo, trông vừa chuyên nghiệp lại phong cách."
    }
  },
  {
    "id": "life-387",
    "hanzi": "卫衣",
    "pinyin": "wèiyī",
    "meaningVi": "áo nỉ chui đầu, áo hoodie/sweatshirt",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Loại có mũ gọi là 连帽卫衣 (hoodie), không mũ là 圆领卫衣 (sweatshirt). Trang phục thu đông cực phổ biến.",
    "example": {
      "hanzi": "周末出门拿快递，随便套一件灰色连帽卫衣就很自在。",
      "pinyin": "Zhōumò chūmén ná kuàidì, suíbiàn tào yí jiàn huīsè liánmào wèiyī jiù hěn zìzài.",
      "meaningVi": "Cuối tuần ra ngoài lấy đồ giao hàng, khoác đại chiếc áo hoodie xám là thấy thoải mái ngay."
    }
  },
  {
    "id": "life-388",
    "hanzi": "羽绒服",
    "pinyin": "yǔróngfú",
    "meaningVi": "áo phao lông vũ",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Trang phục giữ ấm mùa đông thiết yếu ở miền Bắc Trung Quốc; loại dáng dài là 长款羽绒服.",
    "example": {
      "hanzi": "北京冬天刮风特别冷，没有一件厚羽绒服真的扛不住。",
      "pinyin": "Běijīng dōngtiān guāfēng tèbié lěng, méiyǒu yí jiàn hòu yǔróngfú zhēnde kángbúzhù.",
      "meaningVi": "Mùa đông Bắc Kinh gió thổi lạnh thấu xương, không có chiếc áo phao dày thì thực sự không chịu nổi."
    }
  },
  {
    "id": "life-389",
    "hanzi": "风衣",
    "pinyin": "fēngyī",
    "meaningVi": "áo khoác dáng dài, áo măng tô gió",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Kiểu áo khoác trench coat đặc trưng của mùa thu, màu kaki (卡其色) là màu kinh điển nhất.",
    "example": {
      "hanzi": "秋天穿卡其色风衣配牛仔裤，走在落叶街上特别有氛围感。",
      "pinyin": "Qiūtiān chuān kǎqísè fēngyī pèi niúzǎikù, zǒu zài luòyè jiē shàng tèbié yǒu fēnwéigǎn.",
      "meaningVi": "Mùa thu mặc áo măng tô màu kaki phối quần bò, đi trên con phố lá rụng trông cực kỳ có chất thơ."
    }
  },
  {
    "id": "life-390",
    "hanzi": "连衣裙",
    "pinyin": "liányīqún",
    "meaningVi": "váy liền thân, đầm liền",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Phân biệt với 半身裙 (chân váy rời). Lượng từ dùng 条 hoặc 件.",
    "example": {
      "hanzi": "这条碎花连衣裙特别适合去海边度假拍照。",
      "pinyin": "Zhè tiáo suìhuā liányīqún tèbié shìhé qù hǎibiān dùjià pāizhào.",
      "meaningVi": "Chiếc đầm hoa nhí này cực kỳ hợp để mặc đi nghỉ mát chụp ảnh ở biển."
    }
  },
  {
    "id": "life-391",
    "hanzi": "帆布鞋",
    "pinyin": "fānbùxié",
    "meaningVi": "giày vải canvas",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Giày vải đế bệt trẻ trung năng động, lượng từ là 双 (đôi) hoặc 只 (chiếc).",
    "example": {
      "hanzi": "大学生最常穿的就是卫衣配经典款黑白帆布鞋。",
      "pinyin": "Dàxuéshēng zuì cháng chuān de jiùshì wèiyī pèi jīngdiǎnkuǎn hēibái fānbùxié.",
      "meaningVi": "Kiểu sinh viên đại học hay mặc nhất là áo nỉ phối cùng giày vải đen trắng kinh điển."
    }
  },
  {
    "id": "life-392",
    "hanzi": "高跟鞋",
    "pinyin": "gāogēnxié",
    "meaningVi": "giày cao gót",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Giày gót nhọn là 细跟, gót vuông/đế thô là 粗跟; bị đau chân do giày mới gọi là 磨脚.",
    "example": {
      "hanzi": "穿着高跟鞋逛街一整天，脚后跟差点磨破了。",
      "pinyin": "Chuānzhe gāogēnxié guàngjiē yìzhěngtiān, jiǎohòugēn chàdiǎn mó pò le.",
      "meaningVi": "Mang giày cao gót đi dạo phố cả một ngày, gót chân suýt chút nữa bị cọ trầy da."
    }
  },
  {
    "id": "life-393",
    "hanzi": "墨镜",
    "pinyin": "mòjìng",
    "meaningVi": "kính râm, kính mát",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Cách gọi khẩu ngữ phổ biến hơn 太阳镜; động từ đeo kính là 戴 (lượng từ 副).",
    "example": {
      "hanzi": "夏天阳光太刺眼，开车和出门拍照都得戴副墨镜。",
      "pinyin": "Xiàtiān yángguāng tài cìyǎn, kāichē hé chūmén pāizhào dōu děi dài fù mòjìng.",
      "meaningVi": "Nắng mùa hè chói mắt quá, lái xe hay ra ngoài chụp ảnh đều phải đeo một chiếc kính râm."
    }
  },
  {
    "id": "life-394",
    "hanzi": "耳环",
    "pinyin": "ěrhuán",
    "meaningVi": "bông tai, khuyên tai",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Thường chỉ loại khuyên dáng tròn hoặc dáng rủ (lượng từ 对 đôi); loại nụ nhỏ sát tai gọi là 耳钉.",
    "example": {
      "hanzi": "戴上一对精致的珍珠耳环，整套穿搭立刻高级了不少。",
      "pinyin": "Dài shàng yí duì jīngzhì de zhēnzhū ěrhuán, zhěngtào chuāndā lìkè gāojí le bùshǎo.",
      "meaningVi": "Đeo thêm đôi khuyên tai ngọc trai tinh xảo vào, cả bộ đồ lập tức trông sang hơn hẳn."
    }
  },
  {
    "id": "life-395",
    "hanzi": "项链",
    "pinyin": "xiàngliàn",
    "meaningVi": "dây chuyền, vòng cổ",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Lượng từ là 条 (sợi/dây). Khi mặc áo cổ V hoặc cổ vuông hay phối thêm dây chuyền mảnh (锁骨链).",
    "example": {
      "hanzi": "穿低领上衣的时候，戴一条细银项链可以点缀锁骨。",
      "pinyin": "Chuān dīlǐng shàngyī de shíhou, dài yì tiáo xì yín xiàngliàn kěyǐ diǎnzhuì suǒgǔ.",
      "meaningVi": "Khi mặc áo cổ trễ, đeo một sợi dây chuyền bạc mảnh giúp tạo điểm nhấn ở xương quai xanh."
    }
  },
  {
    "id": "life-396",
    "hanzi": "潮牌",
    "pinyin": "cháopái",
    "meaningVi": "thương hiệu thời trang đường phố (streetwear)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Viết tắt của 潮流品牌, chỉ các thương hiệu cá tính, giới hạn số lượng được giới trẻ ưa chuộng.",
    "example": {
      "hanzi": "他非常关注国潮动态，经常排队抢购新款潮牌球鞋。",
      "pinyin": "Tā fēicháng guānzhù guócháo dòngtài, jīngcháng páiduì qiǎnggòu xīnkuǎn cháopái qiúxié.",
      "meaningVi": "Cậu ấy rất quan tâm xu hướng streetwear nội địa, hay xếp hàng săn giày sneaker mới của các hãng thời trang trẻ."
    }
  },
  {
    "id": "life-397",
    "hanzi": "撞衫",
    "pinyin": "zhuàngshān",
    "meaningVi": "đụng hàng (mặc trùng đồ với người khác)",
    "pos": "Động từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Tình huống hai người vô tình mặc cùng một mẫu quần áo giống hệt nhau; câu cửa miệng vui là 撞衫不可怕，谁丑谁尴尬.",
    "example": {
      "hanzi": "昨天刚买的爆款裙子，今天在地铁上就和别人撞衫了。",
      "pinyin": "Zuótiān gāng mǎi de bàokuǎn qúnzi, jīntiān zài dìtiě shàng jiù hé biérén zhuàngshān le.",
      "meaningVi": "Chiếc váy mẫu hot mới mua hôm qua mà hôm nay lên tàu điện ngầm đã đụng hàng với người khác rồi."
    }
  },
  {
    "id": "life-398",
    "hanzi": "复古",
    "pinyin": "fùgǔ",
    "meaningVi": "cổ điển, phong cách hoài cổ (vintage/retro)",
    "pos": "Tính từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Chỉ phong cách thời trang, trang điểm hoặc màu ảnh lấy cảm hứng từ thập niên cũ (như 港风复古 phong cách Hong Kong xưa).",
    "example": {
      "hanzi": "今年很流行复古港风穿搭，红色丝绒裙配大波浪卷发特别迷人。",
      "pinyin": "Jīnnián hěn liúxíng fùgǔ Gǎngfēng chuāndā, hóngsè sīróngqún pèi dàbōlàng juǎnfà tèbié mírén.",
      "meaningVi": "Năm nay rất thịnh hành phong cách Hong Kong hoài cổ, váy nhung đỏ phối tóc xoăn sóng lớn cực kỳ cuốn hút."
    }
  },
  {
    "id": "life-399",
    "hanzi": "极简",
    "pinyin": "jíjiǎn",
    "meaningVi": "tối giản (minimalism)",
    "pos": "Tính từ",
    "level": 3,
    "theme": "beauty-fashion",
    "usageNoteVi": "Thường dùng trong 极简风 (phong cách tối giản): ít họa tiết, màu sắc trung tính (đen, trắng, xám, be) nhưng chú trọng chất liệu.",
    "example": {
      "hanzi": "她衣柜里全是黑白灰的基础款，走的是高级极简路线。",
      "pinyin": "Tā yīguì lǐ quán shì hēi bái huī de jīchǔkuǎn, zǒu de shì gāojí jíjiǎn lùxiàn.",
      "meaningVi": "Trong tủ đồ cô ấy toàn các mẫu cơ bản trắng đen xám, theo đuổi phong cách tối giản sang trọng."
    }
  },
  {
    "id": "life-400",
    "hanzi": "气质",
    "pinyin": "qìzhì",
    "meaningVi": "khí chất, thần thái thanh lịch",
    "pos": "Danh từ",
    "level": 2,
    "theme": "beauty-fashion",
    "usageNoteVi": "Dùng làm danh từ (有气质 có khí chất) hoặc tính từ mô tả kiểu đồ mang lại vẻ thanh nhã, trang nhã (rất hay khen: 很显气质).",
    "example": {
      "hanzi": "米白色的羊绒大衣穿在她身上显得特别温柔有气质。",
      "pinyin": "Mǐbáisè de yángróng dàyī chuān zài tā shēnshàng xiǎnde tèbié wēnróu yǒu qìzhì.",
      "meaningVi": "Chiếc áo dạ lông cừu màu trắng kem khoác lên người cô ấy trông cực kỳ dịu dàng và có khí chất."
    }
  },
  {
    "id": "life-401",
    "hanzi": "追剧",
    "pinyin": "zhuījù",
    "meaningVi": "cày phim bộ, theo dõi phim từng tập",
    "pos": "Động từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Theo dõi một bộ phim dài tập đang phát sóng, hóng từng tập mới ra mắt.",
    "example": {
      "hanzi": "我最近在追剧，每天晚上都等着那部新出的悬疑剧更新。",
      "pinyin": "Wǒ zuìjìn zài zhuījù, měitiān wǎnshang dōu děngzhe nà bù xīn chū de xuányíjù gēngxīn.",
      "meaningVi": "Dạo này tôi đang cày phim, tối nào cũng ngồi hóng bộ phim trinh thám mới ra cập nhật tập mới."
    }
  },
  {
    "id": "life-402",
    "hanzi": "刷剧",
    "pinyin": "shuājù",
    "meaningVi": "cày phim liên tục (binge-watch)",
    "pos": "Động từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Khác nhẹ với 追剧 ở chỗ 刷剧 thường chỉ xem liền một mạch nhiều tập (hoặc xem lại phim cũ đã trọn bộ).",
    "example": {
      "hanzi": "五一假期我哪儿也没去，就宅在家里一口气刷剧刷完了两部。",
      "pinyin": "Wǔyī jiàqī wǒ nǎr yě méi qù, jiù zhái zài jiālǐ yìkǒuqì shuājù shuāwán le liǎng bù.",
      "meaningVi": "Kỳ nghỉ lễ Quốc tế Lao động tôi chẳng đi đâu, chỉ ở lì trong nhà cày một lèo hết hai bộ phim."
    }
  },
  {
    "id": "life-403",
    "hanzi": "烂尾",
    "pinyin": "lànwěi",
    "meaningVi": "kết thúc dở tệ, đầu voi đuôi chuột, bỏ dở dang",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Từ lóng mạng rất hay dùng cho phim truyền hình, truyện tiểu thuyết hoặc anime có phần đầu rất hay nhưng đoạn kết vội vàng, vô lý.",
    "example": {
      "hanzi": "大家追了半年的小说最后竟然烂尾了，真让人失望。",
      "meaningVi": "Bộ tiểu thuyết mọi người theo suốt nửa năm cuối cùng lại kết thúc dở tệ, thật đáng thất vọng.",
      "pinyin": "Dàjiā zhuī le bàn nián de xiǎoshuō zuìhòu jìngrán lànwěi le, zhēn ràng rén shīwàng."
    }
  },
  {
    "id": "life-404",
    "hanzi": "剧透",
    "pinyin": "jùtòu",
    "meaningVi": "tiết lộ nội dung phim (spoil)",
    "pos": "Động từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Viết tắt của 剧情透露. Khi không muốn người khác kể trước tình tiết phim hay nói 别剧透！ (Đừng spoil!).",
    "example": {
      "hanzi": "我还没来得及看最新一集，求求大家千万别剧透！",
      "pinyin": "Wǒ hái méi láidejí kàn zuìxīn yì jí, qiúqiu dàjiā qiānwàn bié jùtòu!",
      "meaningVi": "Tôi vẫn chưa kịp xem tập mới nhất đâu, xin mọi người tuyệt đối đừng tiết lộ nội dung nhé!"
    }
  },
  {
    "id": "life-405",
    "hanzi": "番剧",
    "pinyin": "fānjù",
    "meaningVi": "phim hoạt hình dài tập (anime)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Từ mượn giới ACG (trên Bilibili dùng rất nhiều), chỉ các series anime phát sóng theo mùa (新番 anime mới, 追番 cày anime).",
    "example": {
      "hanzi": "这个季度有好几部热门新番剧上线，周末终于不无聊了。",
      "pinyin": "Zhège jìdù yǒu hǎojǐ bù rèmén xīn fānjù shàngxiàn, zhōumò zhōngyú bù wúliáo le.",
      "meaningVi": "Mùa này có mấy bộ anime mới hot lên sóng, cuối tuần cuối cùng cũng hết buồn chán rồi."
    }
  },
  {
    "id": "life-406",
    "hanzi": "综艺",
    "pinyin": "zōngyì",
    "meaningVi": "chương trình giải trí thực tế (gameshow)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Viết tắt của 综艺节目. Loại ăn cơm hay mở xem kèm gọi là 下饭综艺 (show giải trí xem khi ăn cơm).",
    "example": {
      "hanzi": "吃饭的时候看一集搞笑综艺，一天的疲惫都消散了。",
      "pinyin": "Chīfàn de shíhou kàn yì jí gǎoxiào zōngyì, yìtiān de píbèi dōu xiāosàn le.",
      "meaningVi": "Lúc ăn cơm mở một tập gameshow hài hước lên xem, mệt mỏi cả ngày đều tan biến hết."
    }
  },
  {
    "id": "life-407",
    "hanzi": "纪录片",
    "pinyin": "jìlùpiàn",
    "meaningVi": "phim tài liệu",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Thể loại phim ghi lại sự thật về ẩm thực, thiên nhiên, lịch sử (như 美食纪录片 phim tài liệu ẩm thực).",
    "example": {
      "hanzi": "半夜千万别看美食纪录片，越看越饿得睡不着。",
      "pinyin": "Bànyè qiānwàn bié kàn měishí jìlùpiàn, yuè kàn yuè è de shuìbuzháo.",
      "meaningVi": "Nửa đêm tuyệt đối đừng xem phim tài liệu ẩm thực, càng xem càng đói đến mức mất ngủ."
    }
  },
  {
    "id": "life-408",
    "hanzi": "票房",
    "pinyin": "piàofáng",
    "meaningVi": "doanh thu phòng vé",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Chỉ tổng số tiền bán vé của phim chiếu rạp; hay đi với 破亿 (vượt trăm triệu tệ), 票房冠军 (quán quân phòng vé).",
    "example": {
      "hanzi": "这部春节档电影口碑炸裂，上映三天票房就突破了十亿。",
      "pinyin": "Zhè bù Chūnjiédàng diànyǐng kǒubēi zhàliè, shàngyìng sāntiān piàofáng jiù tūpò le shíyì.",
      "meaningVi": "Bộ phim chiếu dịp Tết này được khen nức nở, mới công chiếu ba ngày doanh thu phòng vé đã vượt một tỷ tệ."
    }
  },
  {
    "id": "life-409",
    "hanzi": "首映",
    "pinyin": "shǒuyìng",
    "meaningVi": "công chiếu lần đầu, buổi ra mắt phim",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Lần đầu tiên phim chính thức chiếu tại rạp hoặc lễ ra mắt thảm đỏ (首映礼).",
    "example": {
      "hanzi": "导演和主演都会出席今晚的首映礼，和影迷现场互动。",
      "pinyin": "Dǎoyǎn hé zhǔyǎn dōu huì chūxí jīnwǎn de shǒuyìnglǐ, hé yǐngmí xiànchǎng hùdòng.",
      "meaningVi": "Đạo diễn và diễn viên chính đều sẽ tham dự buổi công chiếu tối nay để giao lưu trực tiếp với người hâm mộ."
    }
  },
  {
    "id": "life-410",
    "hanzi": "彩蛋",
    "pinyin": "cǎidàn",
    "meaningVi": "cảnh kết ẩn (after-credit), chi tiết bất ngờ",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Nghĩa gốc là trứng phục sinh, trong phim/game chỉ đoạn phim ẩn sau phần giới thiệu cuối phim hoặc chi tiết cài cắm thú vị.",
    "example": {
      "hanzi": "电影片尾字幕放完后还有两个彩蛋，先别急着离开座位。",
      "pinyin": "Diànyǐng piànwěi zìmù fàngwán hòu hái yǒu liǎng gè cǎidàn, xiān bié jízhe líkāi zuòwèi.",
      "meaningVi": "Sau khi chạy hết chữ cuối phim vẫn còn hai đoạn after-credit nữa đấy, đừng vội rời khỏi chỗ ngồi nhé."
    }
  },
  {
    "id": "life-411",
    "hanzi": "催泪",
    "pinyin": "cuīlèi",
    "meaningVi": "lấy nước mắt, cảm động rơi lệ",
    "pos": "Tính từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Mô tả bộ phim, bài hát hoặc câu chuyện có tình tiết xúc động mạnh khiến khán giả dễ bật khóc.",
    "example": {
      "hanzi": "这部讲述亲情的电影实在太催泪了，我用光了一包纸巾。",
      "pinyin": "Zhè bù jiǎngshù qīnqíng de diànyǐng shízài tài cuīlèi le, wǒ yòngguāng le yì bāo zhǐjīn.",
      "meaningVi": "Bộ phim kể về tình cảm gia đình này thực sự quá lấy nước mắt, tôi dùng hết cả một gói khăn giấy luôn."
    }
  },
  {
    "id": "life-412",
    "hanzi": "搞笑",
    "pinyin": "gǎoxiào",
    "meaningVi": "hài hước, buồn cười",
    "pos": "Tính từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Dùng rất phổ biến cho phim hài, clip ngắn, câu nói dí dỏm hoặc tính cách hài hước của một người.",
    "example": {
      "hanzi": "他在综艺里的表现太搞笑了，承包了我一整周的笑点。",
      "pinyin": "Tā zài zōngyì lǐ de biǎoxiàn tài gǎoxiào le, chéngbāo le wǒ yì zhěng zhōu de xiàodiǎn.",
      "meaningVi": "Màn thể hiện của anh ấy trong gameshow hài hước quá đi, gánh hết tiếng cười cả tuần của tôi luôn."
    }
  },
  {
    "id": "life-413",
    "hanzi": "悬疑",
    "pinyin": "xuányí",
    "meaningVi": "trinh thám, hồi hộp bí ẩn",
    "pos": "Tính từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Thường dùng để gọi thể loại phim/truyện: 悬疑剧 (phim trinh thám bí ẩn), 悬疑小说 (tiểu thuyết trinh thám).",
    "example": {
      "hanzi": "我最喜欢看节奏紧凑、反转不断的悬疑推理剧。",
      "pinyin": "Wǒ zuì xǐhuan kàn jiézòu jǐncòu, fǎnzhuǎn búduàn de xuányí tuīlǐjù.",
      "meaningVi": "Tôi thích nhất là xem phim trinh thám suy luận nhịp điệu dồn dập và bẻ lái liên tục."
    }
  },
  {
    "id": "life-414",
    "hanzi": "甜宠",
    "pinyin": "tiánchǒng",
    "meaningVi": "ngọt ngào sủng ái (thể loại ngôn tình)",
    "pos": "Tính từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Thể loại phim/tiểu thuyết tình cảm nhẹ nhàng, nam nữ chính yêu chiều nhau ngọt ngào, ít drama ngược tâm (甜宠剧).",
    "example": {
      "hanzi": "工作太累的时候，看一部不用动脑的甜宠剧最解压了。",
      "pinyin": "Gōngzuò tài lèi de shíhou, kàn yí bù búyòng dòngnǎo de tiánchǒngjù zuì jiěyā le.",
      "meaningVi": "Lúc làm việc quá mệt mỏi, xem một bộ phim ngôn tình ngọt ngào không cần suy nghĩ nhiều là xả stress nhất."
    }
  },
  {
    "id": "life-415",
    "hanzi": "古装剧",
    "pinyin": "gǔzhuāngjù",
    "meaningVi": "phim cổ trang",
    "pos": "Danh từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Bao gồm phim cung đấu, tiên hiệp, võ hiệp, phá án thời cổ đại; đối lập với 现代剧 (phim hiện đại).",
    "example": {
      "hanzi": "很多海外观众是通过精美的古装剧爱上中国传统服饰的。",
      "pinyin": "Hěnduō hǎiwài guānzhòng shì tōngguò jīngměi de gǔzhuāngjù àishàng Zhōngguó chuántǒng fúshì de.",
      "meaningVi": "Nhiều khán giả nước ngoài bắt đầu yêu thích trang phục truyền thống Trung Quốc thông qua các bộ phim cổ trang tinh xảo."
    }
  },
  {
    "id": "life-416",
    "hanzi": "配音",
    "pinyin": "pèiyīn",
    "meaningVi": "lồng tiếng",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Vừa là động từ (lồng tiếng cho nhân vật), vừa là danh từ (bản lồng tiếng, diễn viên lồng tiếng là 配音演员).",
    "example": {
      "hanzi": "看外国电影时，我更喜欢听原声而不是中文配音。",
      "pinyin": "Kàn wàiguó diànyǐng shí, wǒ gèng xǐhuan tīng yuánshēng ér búshì Zhōngwén pèiyīn.",
      "meaningVi": "Khi xem phim nước ngoài, tôi thích nghe âm thanh gốc hơn là bản lồng tiếng Trung."
    }
  },
  {
    "id": "life-417",
    "hanzi": "字幕",
    "pinyin": "zìmù",
    "meaningVi": "phụ đề",
    "pos": "Danh từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Phụ đề song ngữ gọi là 双语字幕; nhóm dịch phụ đề fan-sub là 字幕组.",
    "example": {
      "hanzi": "打开中越双语字幕看视频，对提高听力非常有帮助。",
      "pinyin": "Dǎkāi Zhōng-Yuè shuāngyǔ zìmù kàn shìpín, duì tígāo tīnglì fēicháng yǒu bāngzhù.",
      "meaningVi": "Bật phụ đề song ngữ Trung-Việt khi xem video rất có ích cho việc nâng cao kỹ năng nghe."
    }
  },
  {
    "id": "life-418",
    "hanzi": "爱豆",
    "pinyin": "àidòu",
    "meaningVi": "thần tượng (idol)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Từ phiên âm tiếng Anh 'idol', dùng trong giới hâm mộ để chỉ ca sĩ, nhóm nhạc thần tượng trẻ (khác nhẹ với 偶像 mang nghĩa chung).",
    "example": {
      "hanzi": "她为了见自己的爱豆一面，特地飞去上海看现场演出。",
      "pinyin": "Tā wèile jiàn zìjǐ de àidòu yímiàn, tèdì fēiqù Shànghǎi kàn xiànchǎng yǎnchū.",
      "meaningVi": "Để được gặp thần tượng của mình một lần, cô ấy đã bay hẳn sang Thượng Hải xem biểu diễn trực tiếp."
    }
  },
  {
    "id": "life-419",
    "hanzi": "追星",
    "pinyin": "zhuīxīng",
    "meaningVi": "đu idol, hâm mộ ngôi sao",
    "pos": "Động từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Chỉ việc yêu thích và ủng hộ thần tượng (đi concert, mua album...); ủng hộ văn minh gọi là 理智追星.",
    "example": {
      "hanzi": "理智追星可以带来快乐，但千万不要影响正常的学习和生活。",
      "pinyin": "Lǐzhì zhuīxīng kěyǐ dàilái kuàilè, dàn qiānwàn búyào yǐngxiǎng zhèngcháng de xuéxí hé shēnghuó.",
      "meaningVi": "Đu idol một cách lý trí có thể mang lại niềm vui, nhưng tuyệt đối đừng để ảnh hưởng đến việc học và cuộc sống bình thường."
    }
  },
  {
    "id": "life-420",
    "hanzi": "应援",
    "pinyin": "yìngyuán",
    "meaningVi": "cổ vũ, tiếp ứng (cho thần tượng/đội tuyển)",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Văn hóa fan hâm mộ dùng lightstick (应援棒), biển tên (灯牌) hoặc dự án quảng bá để cổ vũ nghệ sĩ hoặc đội tuyển thể thao.",
    "example": {
      "hanzi": "演唱会现场一片灯海，粉丝们的应援声震耳欲聋。",
      "pinyin": "Yǎnchànghuì xiànchǎng yípiàn dēnghǎi, fěnsīmen de yìngyuánshēng zhèn'ěryùlóng.",
      "meaningVi": "Tại hiện trường concert rực rỡ cả một biển đèn, tiếng cổ vũ của người hâm mộ vang dội khắp khán đài."
    }
  },
  {
    "id": "life-421",
    "hanzi": "演唱会",
    "pinyin": "yǎnchànghuì",
    "meaningVi": "buổi hòa nhạc, concert",
    "pos": "Danh từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Chương trình biểu diễn âm nhạc quy mô lớn của ca sĩ/nhóm nhạc; lượng từ dùng 场 (buổi).",
    "example": {
      "hanzi": "我终于买到了偶像巡回演唱会的门票，激动得睡不着觉。",
      "pinyin": "Wǒ zhōngyú mǎidào le ǒuxiàng xúnhuí yǎnchànghuì de ménpiào, jīdòng de shuìbuzháo jiào.",
      "meaningVi": "Cuối cùng tôi cũng mua được vé concert lưu diễn của thần tượng, phấn khích đến mức không ngủ được."
    }
  },
  {
    "id": "life-422",
    "hanzi": "抢票",
    "pinyin": "qiǎngpiào",
    "meaningVi": "săn vé, tranh mua vé",
    "pos": "Động từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Dùng khi cạnh tranh mua vé concert, vé tàu Tết hoặc vé triển lãm mở bán số lượng có hạn.",
    "example": {
      "hanzi": "明天中午十二点准时开售，我得叫上朋友一起帮忙抢票。",
      "pinyin": "Míngtiān zhōngwǔ shí'èr diǎn zhǔnshí kāishòu, wǒ děi jiàoshàng péngyou yìqǐ bāngmáng qiǎngpiào.",
      "meaningVi": "Mười hai giờ trưa mai mở bán đúng giờ, tôi phải rủ thêm bạn bè cùng giúp săn vé mới được."
    }
  },
  {
    "id": "life-423",
    "hanzi": "黄牛",
    "pinyin": "huángniú",
    "meaningVi": "phe vé, cò vé chợ đen",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Chỉ những người đầu cơ mua gom vé concert, vé bệnh viện, hàng hiếm rồi bán lại với giá cắt cổ (黄牛票).",
    "example": {
      "hanzi": "官方渠道已经售罄了，千万别轻易从黄牛手里买高价票，小心受骗。",
      "pinyin": "Guānfāng qúdào yǐjīng shòuqìng le, qiānwàn bié qīngyì cóng huángniú shǒulǐ mǎi gāojiàpiào, xiǎoxīn shòupiàn.",
      "meaningVi": "Kênh chính thức đã bán hết rồi, tuyệt đối đừng dễ dàng mua vé giá cao từ phe vé kẻo bị lừa."
    }
  },
  {
    "id": "life-424",
    "hanzi": "歌单",
    "pinyin": "gēdān",
    "meaningVi": "danh sách phát nhạc (playlist)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Danh sách các bài hát được tổng hợp theo tâm trạng hoặc chủ đề trên app nghe nhạc (như NetEase Cloud Music, QQ Music).",
    "example": {
      "hanzi": "每次跑步的时候，我都会打开自己收藏的节奏感歌单。",
      "pinyin": "Měicì pǎobù de shíhou, wǒ dōu huì dǎkāi zìjǐ shōucáng de jiézòugǎn gēdān.",
      "meaningVi": "Mỗi lần chạy bộ, tôi đều mở playlist nhạc có tiết tấu mạnh mà mình đã lưu."
    }
  },
  {
    "id": "life-425",
    "hanzi": "单曲循环",
    "pinyin": "dānqǔ xúnhuán",
    "meaningVi": "nghe lặp lại một bài hát",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Chế độ phát lặp đi lặp lại đúng một bài hát duy nhất trên trình phát nhạc; ngược với 随机播放 (phát ngẫu nhiên).",
    "example": {
      "hanzi": "这首新歌旋律太洗脑了，我今天已经单曲循环一下午了。",
      "pinyin": "Zhè shǒu xīngē xuánlǜ tài xǐnǎo le, wǒ jīntiān yǐjīng dānqǔ xúnhuán yí xiàwǔ le.",
      "meaningVi": "Giai điệu bài hát mới này gây nghiện quá, hôm nay tôi đã nghe lặp lại đúng một bài suốt cả buổi chiều rồi."
    }
  },
  {
    "id": "life-426",
    "hanzi": "翻唱",
    "pinyin": "fānchàng",
    "meaningVi": "hát lại (cover)",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Thể hiện lại bài hát của ca sĩ khác (thường phối khí mới hoặc hát bằng ngôn ngữ khác); đối lập với 原唱 (bản gốc).",
    "example": {
      "hanzi": "这位博主翻唱的老歌很有个人特色，好听得不输原唱。",
      "pinyin": "Zhè wèi bózhǔ fānchàng de lǎogē hěn yǒu gèrén tèsè, hǎotīng de bù shū yuánchàng.",
      "meaningVi": "Bản cover ca khúc cũ của blogger này rất có dấu ấn cá nhân, hay không hề kém bản gốc."
    }
  },
  {
    "id": "life-427",
    "hanzi": "剧本杀",
    "pinyin": "jùběnshā",
    "meaningVi": "trò chơi nhập vai phá án theo kịch bản",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Hoạt động giải trí nhóm cực thịnh hành tại Trung Quốc: người chơi đọc kịch bản, nhập vai nhân vật, đối thoại và tìm hung thủ.",
    "example": {
      "hanzi": "周六下午我们六个人约好去玩一场烧脑的推理剧本杀。",
      "pinyin": "Zhōuliù xiàwǔ wǒmen liù gè rén yuēhǎo qù wán yì chǎng shāonǎo de tuīlǐ jùběnshā.",
      "meaningVi": "Chiều thứ Bảy sáu đứa chúng tôi hẹn nhau đi chơi một ván nhập vai phá án hại não."
    }
  },
  {
    "id": "life-428",
    "hanzi": "密室逃脱",
    "pinyin": "mìshì táotuō",
    "meaningVi": "trò chơi thoát khỏi phòng kín (escape room)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Trò chơi giải đố tìm manh mối để mở khóa thoát khỏi căn phòng chủ đề (thường có thể loại kinh dị hoặc giải mã cơ quan).",
    "example": {
      "hanzi": "胆小的人玩恐怖主题的密室逃脱，全程都只会躲在队友后面。",
      "pinyin": "Dǎnxiǎo de rén wán kǒngbù zhǔtí de mìshì táotuō, quánchéng dōu zhǐ huì duǒ zài duìyǒu hòumiàn.",
      "meaningVi": "Người nhát gan mà đi chơi phòng kín chủ đề kinh dị thì suốt chặng chỉ biết trốn sau lưng đồng đội thôi."
    }
  },
  {
    "id": "life-429",
    "hanzi": "桌游",
    "pinyin": "zhuōyóu",
    "meaningVi": "trò chơi cờ bàn (board game)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Viết tắt của 桌面游戏 (như Ma Sói 狼人杀, Uno, Catan...); quán cafe board game gọi là 桌游吧.",
    "example": {
      "hanzi": "朋友聚会不知道干嘛时，去桌游吧玩几局狼人杀最热闹。",
      "pinyin": "Péngyou jùhuì bù zhīdào gànmá shí, qù zhuōyóubā wán jǐ jú Lángrénshā zuì rènao.",
      "meaningVi": "Họp mặt bạn bè không biết làm gì thì ra quán board game làm vài ván Ma Sói là náo nhiệt nhất."
    }
  },
  {
    "id": "life-430",
    "hanzi": "盲盒",
    "pinyin": "mánghé",
    "meaningVi": "hộp mù (blind box)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Hộp đồ chơi sưu tầm đóng kín khiến người mua chỉ biết nhân vật bên trong sau khi mở; mẫu hiếm gọi là 隐藏款.",
    "example": {
      "hanzi": "她拆盲盒的手气真好，居然一下子就抽到了隐藏款！",
      "pinyin": "Tā chāi mánghé de shǒuqì zhēn hǎo, jūrán yíxiàzi jiù chōudào le yǐncángkuǎn!",
      "meaningVi": "Tay mở hộp mù của cô ấy hên thật sự, thế mà bốc một phát trúng ngay mẫu hiếm luôn!"
    }
  },
  {
    "id": "life-431",
    "hanzi": "手办",
    "pinyin": "shǒubàn",
    "meaningVi": "mô hình nhân vật sưu tầm (figure)",
    "pos": "Danh từ",
    "level": 4,
    "theme": "entertainment",
    "usageNoteVi": "Mô hình nhân vật anime, game tinh xảo thường bằng nhựa PVC/resin dùng để trưng bày; hàng chính hãng gọi là 正版手办.",
    "example": {
      "hanzi": "他书架上的玻璃柜里摆满了好几年前就开始收藏的动漫手办。",
      "pinyin": "Tā shūjià shàng de bōliguì lǐ bǎimǎn le hǎojǐ nián qián jiù kāishǐ shōucáng de dòngmàn shǒubàn.",
      "meaningVi": "Trong tủ kính trên giá sách của cậu ấy bày kín mô hình nhân vật anime sưu tầm từ mấy năm trước."
    }
  },
  {
    "id": "life-432",
    "hanzi": "漫展",
    "pinyin": "mànzhǎn",
    "meaningVi": "lễ hội truyện tranh và anime (comic-con)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Viết tắt của 动漫展览会, nơi giao lưu cosplay, bán đồ lưu niệm và gặp gỡ họa sĩ truyện tranh.",
    "example": {
      "hanzi": "这次漫展请来了很多知名画师签售，现场排队的人特别多。",
      "pinyin": "Zhè cì mànzhǎn qǐnglái le hěnduō zhīmíng huàshī qiānshòu, xiànchǎng páiduì de rén tèbié duō.",
      "meaningVi": "Kỳ lễ hội anime lần này mời rất nhiều họa sĩ nổi tiếng đến ký tặng, người xếp hàng tại chỗ đông nghịt."
    }
  },
  {
    "id": "life-433",
    "hanzi": "电竞",
    "pinyin": "diànjìng",
    "meaningVi": "thể thao điện tử (e-sports)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Viết tắt của 电子竞技; tuyển thủ chuyên nghiệp gọi là 电竞选手, khách sạn máy cấu hình cao là 电竞酒店.",
    "example": {
      "hanzi": "现在电竞比赛越来越正规，大型赛事的门票常常一抢而空。",
      "pinyin": "Xiànzài diànjìng bǐsài yuèláiyuè zhèngguī, dàxíng sàishì de ménpiào chángcháng yìqiǎng'érkōng.",
      "meaningVi": "Hiện nay các giải đấu thể thao điện tử ngày càng chuyên nghiệp, vé các giải lớn thường cháy sạch chỉ trong tích tắc."
    }
  },
  {
    "id": "life-434",
    "hanzi": "开黑",
    "pinyin": "kāihēi",
    "meaningVi": "lập đội chơi game cùng nhau (pt team)",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Từ lóng game thủ rất phổ biến: rủ bạn bè lập tổ đội nói chuyện qua voice chat để cùng đánh trận.",
    "example": {
      "hanzi": "今晚九点群里开黑五排，还差一个辅助，你来不来？",
      "pinyin": "Jīnwǎn jiǔ diǎn qúnlǐ kāihēi wǔpái, hái chà yí gè fǔzhù, nǐ lái bu lái?",
      "meaningVi": "Tối nay chín giờ trong nhóm lập team năm người chơi game, còn thiếu một hỗ trợ, cậu vào không?"
    }
  },
  {
    "id": "life-435",
    "hanzi": "氪金",
    "pinyin": "kèjīn",
    "meaningVi": "nạp tiền vào game",
    "pos": "Động từ",
    "level": 4,
    "theme": "entertainment",
    "usageNoteVi": "Bắt nguồn từ tiếng lóng ACG (đọc đồng âm với 课金), chỉ việc nạp tiền thật mua trang phục, nhân vật hoặc vật phẩm trong game; người chơi giàu gọi là 氪金大佬.",
    "example": {
      "hanzi": "玩游戏图个开心就好，没必要为了抽皮肤盲目氪金。",
      "pinyin": "Wán yóuxì tú gè kāixīn jiù hǎo, méi bìyào wèile chōu pífū mángmù kèjīn.",
      "meaningVi": "Chơi game cốt để vui vẻ thôi, không cần thiết phải nạp tiền mù quáng chỉ để quay trang phục."
    }
  },
  {
    "id": "life-436",
    "hanzi": "挂机",
    "pinyin": "guàjī",
    "meaningVi": "treo máy, bỏ trận giữa chừng (AFK)",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Trong game chỉ nhân vật đứng im không điều khiển để đồng đội đánh (hoặc tự đánh idle); cũng dùng nghĩa cúp máy điện thoại.",
    "example": {
      "hanzi": "排位赛最讨厌遇到动不动就挂机的队友，直接少打一个。",
      "pinyin": "Páiwèisài zuì tǎoyàn yùdào dòngbudòng jiù guàjī de duìyǒu, zhíjiē shǎo dǎ yí gè.",
      "meaningVi": "Đánh xếp hạng ghét nhất là gặp đồng đội hơi tí lại treo máy, tự nhiên thành chấp người luôn."
    }
  },
  {
    "id": "life-437",
    "hanzi": "团战",
    "pinyin": "tuánzhàn",
    "meaningVi": "giao tranh tổng, đánh phối hợp cả đội",
    "pos": "Danh từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Thuật ngữ game MOBA khi hai đội tập hợp đông đủ thành viên lao vào giao tranh cùng lúc (打团战 / 开团).",
    "example": {
      "hanzi": "刚才那波团战大家配合得太默契了，直接一波推掉水晶！",
      "pinyin": "Gāngcái nà bō tuánzhàn dàjiā pèihé de tài mòqì le, zhíjiē yìbō tuīdiào shuǐjīng!",
      "meaningVi": "Pha giao tranh tổng vừa nãy cả đội phối hợp ăn ý quá, đẩy thẳng một mạch phá nhà chính luôn!"
    }
  },
  {
    "id": "life-438",
    "hanzi": "队友",
    "pinyin": "duìyǒu",
    "meaningVi": "đồng đội",
    "pos": "Danh từ",
    "level": 2,
    "theme": "entertainment",
    "usageNoteVi": "Dùng cả trong thể thao, game và làm việc nhóm. Đùa vui đồng đội giỏi là 神队友, đồng đội bóp team là 猪队友.",
    "example": {
      "hanzi": "遇到会配合又脾气好的队友，就算输了比赛也不生气。",
      "pinyin": "Yùdào huì pèihé yòu píqi hǎo de duìyǒu, jiùsuàn shūle bǐsài yě bù shēngqì.",
      "meaningVi": "Gặp được đồng đội biết phối hợp lại tính tình dễ chịu thì dù có thua trận cũng chẳng thấy bực."
    }
  },
  {
    "id": "life-439",
    "hanzi": "上分",
    "pinyin": "shàngfēn",
    "meaningVi": "leo hạng, cày điểm xếp hạng (rank)",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Động từ ly hợp trong game (tăng điểm rank); trái nghĩa là 掉分 (tụt hạng). Cũng hay ví von ôn thi lấy điểm cao.",
    "example": {
      "hanzi": "赛季快结束了，大家都在抓紧最后几天熬夜冲刺上分。",
      "pinyin": "Sàijì kuài jiéshù le, dàjiā dōu zài zhuājǐn zuìhòu jǐ tiān áoyè chōngcì shàngfēn.",
      "meaningVi": "Mùa giải sắp kết thúc rồi, mọi người đều đang tranh thủ mấy ngày cuối thức đêm bứt tốc leo hạng."
    }
  },
  {
    "id": "life-440",
    "hanzi": "通关",
    "pinyin": "tōngguān",
    "meaningVi": "phá đảo, vượt qua màn chơi / thông quan",
    "pos": "Động từ",
    "level": 3,
    "theme": "entertainment",
    "usageNoteVi": "Trong giải trí chỉ vượt qua tất cả thử thách/màn chơi của game hoặc phòng kín (cũng có nghĩa qua cửa khẩu hải quan).",
    "example": {
      "hanzi": "这款动作游戏难度很高，我打了两个星期才终于成功通关。",
      "pinyin": "Zhè kuǎn dòngzuò yóuxì nándù hěn gāo, wǒ dǎle liǎng gè xīngqī cái zhōngyú chénggōng tōngguān.",
      "meaningVi": "Tựa game hành động này độ khó cao lắm, tôi chơi ròng rã hai tuần mới phá đảo thành công."
    }
  },
  {
    "id": "life-441",
    "hanzi": "银行卡",
    "pinyin": "yínhángkǎ",
    "meaningVi": "thẻ ngân hàng",
    "pos": "Danh từ",
    "level": 1,
    "theme": "finance-docs",
    "usageNoteVi": "Từ gọi chung cho thẻ ngân hàng (cả thẻ ghi nợ và thẻ tín dụng); lượng từ dùng 张 (tấm/chiếc).",
    "example": {
      "hanzi": "刚来中国留学时，记得先去银行办一张本地的银行卡。",
      "pinyin": "Gāng lái Zhōngguó liúxué shí, jìde xiān qù yínháng bàn yì zhāng běndì de yínhángkǎ.",
      "meaningVi": "Lúc mới sang Trung Quốc du học, nhớ đi ngân hàng làm trước một chiếc thẻ ngân hàng nội địa."
    }
  },
  {
    "id": "life-442",
    "hanzi": "信用卡",
    "pinyin": "xìnyòngkǎ",
    "meaningVi": "thẻ tín dụng",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Thẻ chi tiêu trước trả tiền sau; hạn mức là 额度, ngày sao kê/trả nợ là 还款日.",
    "example": {
      "hanzi": "使用信用卡一定要按时还款，千万别影响个人征信记录。",
      "pinyin": "Shǐyòng xìnyòngkǎ yídìng yào ànshí huánkuǎn, qiānwàn bié yǐngxiǎng gèrén zhēngxìn jìlù.",
      "meaningVi": "Dùng thẻ tín dụng nhất định phải trả nợ đúng hạn, tuyệt đối đừng để ảnh hưởng đến lịch sử tín dụng cá nhân."
    }
  },
  {
    "id": "life-443",
    "hanzi": "储蓄卡",
    "pinyin": "chǔxùkǎ",
    "meaningVi": "thẻ ghi nợ, thẻ tiết kiệm (debit card)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Còn gọi là 借记卡: phải nạp tiền sẵn trong tài khoản mới tiêu được, hay dùng để nhận lương (工资卡).",
    "example": {
      "hanzi": "绑定微信支付的时候，用普通储蓄卡或者信用卡都可以。",
      "pinyin": "Bǎngdìng Wēixìn zhīfù de shíhou, yòng pǔtōng chǔxùkǎ huòzhě xìnyòngkǎ dōu kěyǐ.",
      "meaningVi": "Khi liên kết thanh toán WeChat, dùng thẻ ghi nợ thông thường hay thẻ tín dụng đều được."
    }
  },
  {
    "id": "life-444",
    "hanzi": "转账",
    "pinyin": "zhuǎnzhàng",
    "meaningVi": "chuyển khoản",
    "pos": "Động từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Chuyển tiền giữa hai tài khoản ngân hàng hoặc qua WeChat/Alipay; trước khi bấm gửi cần kiểm tra kỹ tên người nhận.",
    "example": {
      "hanzi": "大额转账前一定要反复核对对方的账号和姓名。",
      "pinyin": "Dà'é zhuǎnzhàng qián yídìng yào fǎnfù héduì duìfāng de zhànghào hé xìngmíng.",
      "meaningVi": "Trước khi chuyển khoản số tiền lớn nhất định phải kiểm tra đi kiểm tra lại số tài khoản và họ tên đối phương."
    }
  },
  {
    "id": "life-445",
    "hanzi": "提现",
    "pinyin": "tíxiàn",
    "meaningVi": "rút tiền mặt (từ ví điện tử/tài khoản về thẻ)",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Rút tiền từ số dư WeChat/Alipay về thẻ ngân hàng (thường mất phí 0,1% sau hạn mức miễn phí) hoặc rút tiền mặt tại cây.",
    "example": {
      "hanzi": "把微信零钱里的余额提现到银行卡，超过免费额度要收手续费。",
      "pinyin": "Bǎ Wēixìn língqián lǐ de yú'é tíxiàn dào yínhángkǎ, chāoguò miǎnfèi édù yào shōu shǒuxùfèi.",
      "meaningVi": "Rút số dư từ ví tiền lẻ WeChat về thẻ ngân hàng nếu vượt hạn mức miễn phí sẽ bị thu phí dịch vụ."
    }
  },
  {
    "id": "life-446",
    "hanzi": "余额",
    "pinyin": "yú'é",
    "meaningVi": "số dư (tài khoản, thẻ)",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Số tiền còn lại trong tài khoản ngân hàng, thẻ giao thông hoặc ví điện tử; hay gặp thông báo 余额不足 (số dư không đủ).",
    "example": {
      "hanzi": "刚付完房租，看了一眼银行卡余额，瞬间又有了上班的动力。",
      "pinyin": "Gāng fùwán fángzū, kànle yìyǎn yínhángkǎ yú'é, shùnjiān yòu yǒule shàngbān de dònglì.",
      "meaningVi": "Vừa đóng tiền thuê nhà xong, liếc nhìn số dư thẻ ngân hàng một cái là lập tức có động lực đi làm lại ngay."
    }
  },
  {
    "id": "life-447",
    "hanzi": "透支",
    "pinyin": "tòuzhī",
    "meaningVi": "thấu chi, tiêu vượt hạn mức/tiền có sẵn",
    "pos": "Động từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Trong tài chính là tiêu quá số tiền trong tài khoản hoặc quá hạn mức tín dụng; cũng dùng nghĩa bóng cho sức khỏe (透支身体).",
    "example": {
      "hanzi": "消费要量力而行，不要每个月都靠花呗和信用卡透支生活。",
      "pinyin": "Xiāofèi yào liànglì'érxíng, búyào měi gè yuè dōu kào Huābei hé xìnyòngkǎ tòuzhī shēnghuó.",
      "meaningVi": "Chi tiêu phải tùy theo khả năng, đừng tháng nào cũng dựa vào Huabei và thẻ tín dụng để tiêu âm tương lai."
    }
  },
  {
    "id": "life-448",
    "hanzi": "分期付款",
    "pinyin": "fēnqī fùkuǎn",
    "meaningVi": "trả góp theo kỳ",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Chia tổng giá tiền thành nhiều tháng để trả dần; loại miễn lãi suất gọi là 免息分期.",
    "example": {
      "hanzi": "买新手机支持十二期免息分期付款，算下来每个月压力小很多。",
      "pinyin": "Mǎi xīn shǒujī zhīchí shí'èr qī miǎnxī fēnqī fùkuǎn, suàn xiàlái měi gè yuè yālì xiǎo hěnduō.",
      "meaningVi": "Mua điện thoại mới được hỗ trợ trả góp không lãi suất mười hai kỳ, tính ra mỗi tháng nhẹ gánh hơn nhiều."
    }
  },
  {
    "id": "life-449",
    "hanzi": "利率",
    "pinyin": "lìlǜ",
    "meaningVi": "lãi suất",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Tỷ lệ phần trăm tiền lãi tiền gửi (存款利率) hoặc tiền vay (贷款利率) hàng năm (年利率).",
    "example": {
      "hanzi": "最近银行定期存款利率下调了，大家开始寻找其他稳健理财方式。",
      "pinyin": "Zuìjìn yínháng dìngqī cúnkuǎn lìlǜ xiàtiáo le, dàjiā kāishǐ xúnzhǎo qítā wěnjiàn lǐcái fāngshì.",
      "meaningVi": "Gần đây lãi suất gửi tiết kiệm có kỳ hạn của ngân hàng giảm xuống nên mọi người bắt đầu tìm cách quản lý tài chính an toàn khác."
    }
  },
  {
    "id": "life-450",
    "hanzi": "汇率",
    "pinyin": "huìlǜ",
    "meaningVi": "tỷ giá hối đoái",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Tỷ lệ quy đổi giữa hai đồng tiền tệ, rất quan trọng khi đổi tiền đi du lịch hoặc chuyển tiền quốc tế.",
    "example": {
      "hanzi": "今天人民币对越南盾的汇率挺划算的，可以先换一点备用。",
      "pinyin": "Jīntiān Rénmínbì duì Yuènándùn de huìlǜ tǐng huásuàn de, kěyǐ xiān huàn yìdiǎn bèiyòng.",
      "meaningVi": "Hôm nay tỷ giá Nhân dân tệ sang tiền Việt khá hời, có thể đổi trước một ít để dùng dần."
    }
  },
  {
    "id": "life-451",
    "hanzi": "理财",
    "pinyin": "lǐcái",
    "meaningVi": "quản lý tài chính, đầu tư sinh lời",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Bao gồm lập kế hoạch chi tiêu, tiết kiệm và mua sản phẩm tài chính (理财产品).",
    "example": {
      "hanzi": "学会合理理财比单纯省钱更重要，要懂得让钱生钱。",
      "pinyin": "Xuéhuì hélǐ lǐcái bǐ dānchún shěngqián gèng zhòngyào, yào dǒngde ràng qián shēng qián.",
      "meaningVi": "Học cách quản lý tài chính hợp lý còn quan trọng hơn việc chỉ biết tiết kiệm, phải biết cách để tiền đẻ ra tiền."
    }
  },
  {
    "id": "life-452",
    "hanzi": "基金",
    "pinyin": "jījīn",
    "meaningVi": "quỹ đầu tư",
    "pos": "Danh từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Kênh đầu tư phổ biến ở Trung Quốc bên cạnh chứng khoán (như quỹ tiền tệ 货币基金, quỹ chỉ số 指数基金; đầu tư định kỳ là 定投).",
    "example": {
      "hanzi": "相比高风险的炒股，新手定投指数基金通常更省心一些。",
      "pinyin": "Xiāngbǐ gāo fēngxiǎn de chǎogǔ, xīnshǒu dìngtóu zhǐshù jījīn tōngcháng gèng shěngxīn yìxiē.",
      "meaningVi": "So với chơi chứng khoán rủi ro cao, người mới đầu tư định kỳ vào quỹ chỉ số thường nhàn đầu hơn một chút."
    }
  },
  {
    "id": "life-453",
    "hanzi": "股票",
    "pinyin": "gǔpiào",
    "meaningVi": "cổ phiếu, chứng khoán",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Chơi/đầu tư cổ phiếu khẩu ngữ hay nói 炒股; lưu ý tại sàn chứng khoán Trung Quốc màu đỏ là tăng giá, màu xanh lá là giảm giá.",
    "example": {
      "hanzi": "股票市场波动很大，千万不要借钱去买股票。",
      "pinyin": "Gǔpiào shìchǎng bōdòng hěn dà, qiānwàn búyào jièqián qù mǎi gǔpiào.",
      "meaningVi": "Thị trường cổ phiếu biến động rất lớn, tuyệt đối đừng vay tiền để đi mua cổ phiếu."
    }
  },
  {
    "id": "life-454",
    "hanzi": "保险",
    "pinyin": "bǎoxiǎn",
    "meaningVi": "bảo hiểm",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Các loại thường gặp: 医疗保险 (bảo hiểm y tế), 商业保险 (bảo hiểm thương mại), 旅游保险 (bảo hiểm du lịch). Lượng từ 份.",
    "example": {
      "hanzi": "出国旅行前买一份境外医疗保险，万一遇到突发状况也能安心。",
      "pinyin": "Chūguó lǚxíng qián mǎi yí fèn jìngwài yīliáo bǎoxiǎn, wànyī yùdào tūfā zhuàngkuàng yě néng ānxīn.",
      "meaningVi": "Trước khi đi du lịch nước ngoài mua một gói bảo hiểm y tế quốc tế, nhỡ gặp tình huống bất ngờ cũng yên tâm hơn."
    }
  },
  {
    "id": "life-455",
    "hanzi": "报销",
    "pinyin": "bàoxiāo",
    "meaningVi": "thanh toán lại (chi phí công tác/y tế)",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Nộp hóa đơn (发票) để công ty hoàn tiền công tác, tiếp khách hoặc bảo hiểm y tế thanh toán chi phí khám chữa bệnh.",
    "example": {
      "hanzi": "出差打车和住酒店的发票一定要留好，回公司才能报销。",
      "pinyin": "Chūchāi dǎchē hé zhù jiǔdiàn de fāpiào yídìng yào liúhǎo, huí gōngsī cái néng bàoxiāo.",
      "meaningVi": "Hóa đơn gọi xe và thuê khách sạn khi đi công tác nhất định phải giữ kỹ, về công ty mới làm thanh toán lại được."
    }
  },
  {
    "id": "life-456",
    "hanzi": "税率",
    "pinyin": "shuìlǜ",
    "meaningVi": "thuế suất",
    "pos": "Danh từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Tỷ lệ phần trăm thuế phải đóng (thuế thu nhập cá nhân là 个人所得税, thuế giá trị gia tăng là 增值税).",
    "example": {
      "hanzi": "不同收入档次对应的个人所得税税率是不一样的。",
      "pinyin": "Bùtóng shōurù dàngcì duìyìng de gèrén suǒdéshuì shuìlǜ shì bù yíyàng de.",
      "meaningVi": "Các mức thu nhập khác nhau thì thuế suất thuế thu nhập cá nhân tương ứng cũng không giống nhau."
    }
  },
  {
    "id": "life-457",
    "hanzi": "工资条",
    "pinyin": "gōngzītiáo",
    "meaningVi": "phiếu lương, bảng chi tiết lương",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Bảng kê chi tiết lương cơ bản, tiền thưởng, khấu trừ bảo hiểm và thuế hàng tháng công ty gửi cho nhân viên.",
    "example": {
      "hanzi": "每月十号发完工资后，人事会把电子工资条发到员工邮箱里。",
      "pinyin": "Měiyuè shí hào fāwán gōngzī hòu, rénshì huì bǎ diànzǐ gōngzītiáo fā dào yuángōng yóuxiāng lǐ.",
      "meaningVi": "Mỗi tháng sau khi phát lương ngày mùng mười, phòng nhân sự sẽ gửi phiếu lương điện tử vào hộp thư của nhân viên."
    }
  },
  {
    "id": "life-458",
    "hanzi": "社保",
    "pinyin": "shèbǎo",
    "meaningVi": "bảo hiểm xã hội",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Viết tắt của 社会保险 (gồm 5 loại bảo hiểm hưu trí, y tế, thất nghiệp, tai nạn lao động, thai sản ở Trung Quốc).",
    "example": {
      "hanzi": "找工作时要确认公司是否按规定给员工缴纳五险社保。",
      "pinyin": "Zhǎo gōngzuò shí yào quèrèn gōngsī shìfǒu àn guīdìng gěi yuángōng jiǎonà wǔxiǎn shèbǎo.",
      "meaningVi": "Khi tìm việc phải xác nhận xem công ty có đóng đủ năm loại bảo hiểm xã hội cho nhân viên theo quy định hay không."
    }
  },
  {
    "id": "life-459",
    "hanzi": "公积金",
    "pinyin": "gōngjījīn",
    "meaningVi": "quỹ dự phòng nhà ở (công tích kim)",
    "pos": "Danh từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Viết tắt của 住房公积金, khoản tiết kiệm bắt buộc do công ty và nhân viên cùng đóng để mua nhà, trả góp vay mua nhà hoặc thuê nhà.",
    "example": {
      "hanzi": "用住房公积金贷款买房，利息比商业贷款低了不少。",
      "pinyin": "Yòng zhùfáng gōngjījīn dàikuǎn mǎifáng, lìxī bǐ shāngyè dàikuǎn dīle bùshǎo.",
      "meaningVi": "Dùng quỹ dự phòng nhà ở để vay mua nhà thì tiền lãi thấp hơn hẳn so với vay thương mại."
    }
  },
  {
    "id": "life-460",
    "hanzi": "身份证",
    "pinyin": "shēnfènzhèng",
    "meaningVi": "thẻ căn cước công dân",
    "pos": "Danh từ",
    "level": 1,
    "theme": "finance-docs",
    "usageNoteVi": "Giấy tờ tùy thân quan trọng nhất của công dân Trung Quốc, dùng khi đi tàu, nhận phòng khách sạn, làm thủ tục ngân hàng (lượng từ 张).",
    "example": {
      "hanzi": "去银行办理业务或者住酒店时，都必须出示本人身份证。",
      "pinyin": "Qù yínháng bànlǐ yèwù huòzhě zhù jiǔdiàn shí, dōu bìxū chūshì běnrén shēnfènzhèng.",
      "meaningVi": "Khi đi ngân hàng làm thủ tục hoặc nhận phòng khách sạn đều bắt buộc phải xuất trình căn cước công dân chính chủ."
    }
  },
  {
    "id": "life-461",
    "hanzi": "护照",
    "pinyin": "hùzhào",
    "meaningVi": "hộ chiếu",
    "pos": "Danh từ",
    "level": 1,
    "theme": "finance-docs",
    "usageNoteVi": "Lượng từ dùng 本 (cuốn/quyển). Người nước ngoài ở Trung Quốc dùng hộ chiếu thay cho thẻ căn cước khi làm mọi thủ tục.",
    "example": {
      "hanzi": "出国前记得检查一下护照有效期，最好留出六个月以上。",
      "pinyin": "Chūguó qián jìde jiǎnchá yíxià hùzhào yǒuxiàoqī, zuìhǎo liúchū liù gè yuè yǐshàng.",
      "meaningVi": "Trước khi xuất ngoại nhớ kiểm tra thời hạn hiệu lực của hộ chiếu, tốt nhất nên còn trên sáu tháng."
    }
  },
  {
    "id": "life-462",
    "hanzi": "签证",
    "pinyin": "qiānzhèng",
    "meaningVi": "thị thực (visa)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Xin visa là 办签证 / 申请签证; các loại hay gặp: 旅游签证 (du lịch), 留学签证 (du học), 工作签证 (lao động).",
    "example": {
      "hanzi": "我的旅游签证刚批下来，下个月就能出发去北京玩了。",
      "pinyin": "Wǒ de lǚyóu qiānzhèng gāng pī xiàlái, xià gè yuè jiù néng chūfā qù Běijīng wán le.",
      "meaningVi": "Visa du lịch của tôi vừa mới được duyệt xong, tháng sau là có thể lên đường đi Bắc Kinh chơi rồi."
    }
  },
  {
    "id": "life-463",
    "hanzi": "续签",
    "pinyin": "xùqiān",
    "meaningVi": "gia hạn (visa hoặc hợp đồng)",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Dùng cho cả việc gia hạn thị thực cư trú tại Cục Xuất nhập cảnh lẫn gia hạn hợp đồng lao động, hợp đồng thuê nhà.",
    "example": {
      "hanzi": "工作签证还有一个月到期，我得提前准备材料去办续签。",
      "pinyin": "Gōngzuò qiānzhèng hái yǒu yí gè yuè dàoqī, wǒ děi tíqián zhǔnbèi cáiliào qù bàn xùqiān.",
      "meaningVi": "Visa lao động còn một tháng nữa là hết hạn, tôi phải chuẩn bị hồ sơ trước để đi làm thủ tục gia hạn."
    }
  },
  {
    "id": "life-464",
    "hanzi": "居住证",
    "pinyin": "jūzhùzhèng",
    "meaningVi": "thẻ tạm trú, giấy chứng nhận cư trú",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Giấy tờ cấp cho người ngoại tỉnh hoặc người nước ngoài sinh sống lâu dài (居留许可证) để hưởng các dịch vụ công địa phương.",
    "example": {
      "hanzi": "有了本地居住证，外地人也能方便地考驾照和给孩子办入学。",
      "pinyin": "Yǒule běndì jūzhùzhèng, wàidìrén yě néng fāngbiàn de kǎo jiàzhào hé gěi háizi bàn rùxué.",
      "meaningVi": "Có thẻ tạm trú địa phương rồi, người ngoại tỉnh cũng có thể dễ dàng thi bằng lái xe và làm thủ tục nhập học cho con."
    }
  },
  {
    "id": "life-465",
    "hanzi": "户口本",
    "pinyin": "hùkǒuběn",
    "meaningVi": "sổ hộ khẩu",
    "pos": "Danh từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Còn gọi là 居民户口簿; thường cần xuất trình khi đăng ký kết hôn, mua nhà hoặc làm hộ chiếu lần đầu.",
    "example": {
      "hanzi": "去民政局领结婚证的时候，双方都要带上身份证和户口本。",
      "pinyin": "Qù Mínzhèngjú lǐng jiéhūnzhèng de shíhou, shuāngfāng dōu yào dàishàng shēnfènzhèng hé hùkǒuběn.",
      "meaningVi": "Khi đến Cục Dân chính làm giấy đăng ký kết hôn, cả hai bên đều phải mang theo căn cước và sổ hộ khẩu."
    }
  },
  {
    "id": "life-466",
    "hanzi": "驾照",
    "pinyin": "jiàzhào",
    "meaningVi": "giấy phép lái xe, bằng lái xe",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Viết tắt của 驾驶证. Thi bằng lái xe gọi là 考驾照, đổi bằng quốc tế sang bằng Trung Quốc là 换驾照.",
    "example": {
      "hanzi": "他利用暑假报名驾校，两个月就顺利拿到了小车驾照。",
      "pinyin": "Tā lìyòng shǔjià bàomíng jiàxiào, liǎng gè yuè jiù shùnlì nádào le xiǎochē jiàzhào.",
      "meaningVi": "Cậu ấy tranh thủ kỳ nghỉ hè đăng ký học lái, hai tháng đã thuận lợi lấy được bằng lái ô tô con."
    }
  },
  {
    "id": "life-467",
    "hanzi": "营业执照",
    "pinyin": "yíngyè zhízhào",
    "meaningVi": "giấy phép kinh doanh",
    "pos": "Danh từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Giấy tờ pháp lý bắt buộc để mở cửa hàng, quán ăn hoặc công ty hoạt động hợp pháp; thường treo tại nơi dễ thấy trong quán.",
    "example": {
      "hanzi": "开餐厅除了要办营业执照，还得申请食品经营许可证。",
      "pinyin": "Kāi cāntīng chúle yào bàn yíngyè zhízhào, hái děi shēnqǐng shípǐn jīngyíng xǔkězhèng.",
      "meaningVi": "Mở nhà hàng ngoài việc phải làm giấy phép kinh doanh còn phải xin cả giấy phép kinh doanh thực phẩm."
    }
  },
  {
    "id": "life-468",
    "hanzi": "合同",
    "pinyin": "hétong",
    "meaningVi": "hợp đồng",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Ký hợp đồng là 签合同 (lượng từ 份). Các loại phổ biến: 劳动合同 (hợp đồng lao động), 租房合同 (hợp đồng thuê nhà).",
    "example": {
      "hanzi": "签租房合同之前，一定要把水电费和维修责任看清楚。",
      "pinyin": "Qiān zūfáng hétong zhīqián, yídìng yào bǎ shuǐdiànfèi hé wéixiū zérèn kàn qīngchu.",
      "meaningVi": "Trước khi ký hợp đồng thuê nhà, nhất định phải đọc kỹ điều khoản tiền điện nước và trách nhiệm sửa chữa."
    }
  },
  {
    "id": "life-469",
    "hanzi": "违约金",
    "pinyin": "wéiyuējīn",
    "meaningVi": "tiền phạt vi phạm hợp đồng",
    "pos": "Danh từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Khoản tiền phải bồi thường khi một bên tự ý chấm dứt hợp đồng trước hạn hoặc không thực hiện đúng cam kết.",
    "example": {
      "hanzi": "租期没满就提前退租，按照协议规定需要赔付一个月的违约金。",
      "pinyin": "Zūqī méi mǎn jiù tíqián tuìzū, ànzhào xiéyì guīdìng xūyào péifù yí gè yuè de wéiyuējīn.",
      "meaningVi": "Chưa hết hạn thuê mà trả phòng sớm thì theo quy định thỏa thuận sẽ phải bồi thường một tháng tiền phạt vi phạm hợp đồng."
    }
  },
  {
    "id": "life-470",
    "hanzi": "盖章",
    "pinyin": "gàizhāng",
    "meaningVi": "đóng dấu (con dấu)",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Động từ ly hợp. Ở Trung Quốc con dấu tròn màu đỏ (公章) của công ty hoặc cơ quan có giá trị pháp lý rất cao.",
    "example": {
      "hanzi": "这份证明文件必须拿到学院办公室盖章才有效。",
      "pinyin": "Zhè fèn zhèngmíng wénjiàn bìxū nádào xuéyuàn bàngōngshì gàizhāng cái yǒuxiào.",
      "meaningVi": "Giấy xác nhận này bắt buộc phải mang đến văn phòng khoa đóng dấu mới có hiệu lực."
    }
  },
  {
    "id": "life-471",
    "hanzi": "签字",
    "pinyin": "qiānzì",
    "meaningVi": "ký tên, ký xác nhận",
    "pos": "Động từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Động từ ly hợp (tương đương 签名), dùng khi ký giấy tờ ngân hàng, biên bản giao nhận, hợp đồng.",
    "example": {
      "hanzi": "麻烦您先核对一下转账金额，确认无误后在这里签字。",
      "pinyin": "Máfan nín xiān héduì yíxià zhuǎnzhàng jīn'é, quèrèn wúwù hòu zài zhèlǐ qiānzì.",
      "meaningVi": "Phiền ông kiểm tra lại số tiền chuyển khoản, xác nhận không sai sót thì ký tên vào đây ạ."
    }
  },
  {
    "id": "life-472",
    "hanzi": "公证",
    "pinyin": "gōngzhèng",
    "meaningVi": "công chứng",
    "pos": "Động từ",
    "level": 4,
    "theme": "finance-docs",
    "usageNoteVi": "Làm thủ tục xác nhận tính hợp pháp của bằng cấp, giấy khai sinh, bản dịch tại Phòng Công chứng (公证处).",
    "example": {
      "hanzi": "申请国外大学时需要把毕业证和成绩单拿去公证处公证。",
      "pinyin": "Shēnqǐng guówài dàxué shí xūyào bǎ bìyèzhèng hé chéngjìdān náqù gōngzhèngchù gōngzhèng.",
      "meaningVi": "Khi nộp hồ sơ đại học nước ngoài cần mang bằng tốt nghiệp và bảng điểm đến phòng công chứng để công chứng."
    }
  },
  {
    "id": "life-473",
    "hanzi": "挂失",
    "pinyin": "guàshī",
    "meaningVi": "báo mất (thẻ ngân hàng, giấy tờ)",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Thông báo mất thẻ ngân hàng, SIM điện thoại hoặc căn cước để khóa khẩn cấp, tránh bị kẻ gian rút tiền hoặc lợi dụng.",
    "example": {
      "hanzi": "发现银行卡丢了，第一件事就是赶紧打客服电话办理挂失。",
      "pinyin": "Fāxiàn yínhángkǎ diūle, dì-yī jiàn shì jiùshì gǎnjǐn dǎ kèfú diànhuà bànlǐ guàshī.",
      "meaningVi": "Phát hiện mất thẻ ngân hàng, việc đầu tiên là phải gọi ngay tổng đài chăm sóc khách hàng để làm thủ tục báo mất khóa thẻ."
    }
  },
  {
    "id": "life-474",
    "hanzi": "补办",
    "pinyin": "bǔbàn",
    "meaningVi": "làm lại, cấp lại (giấy tờ/thẻ bị mất)",
    "pos": "Động từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Làm thủ tục xin cấp lại giấy tờ, thẻ ngân hàng hoặc thẻ sinh viên sau khi bị mất hoặc hư hỏng.",
    "example": {
      "hanzi": "学生卡丢了的话，可以带着身份证去服务大厅申请补办一张。",
      "pinyin": "Xuéshēngkǎ diūle dehuà, kěyǐ dàizhe shēnfènzhèng qù fúwù dàtīng shēnqǐng bǔbàn yì zhāng.",
      "meaningVi": "Nếu làm mất thẻ sinh viên thì có thể mang theo căn cước đến sảnh dịch vụ xin cấp lại một chiếc mới."
    }
  },
  {
    "id": "life-475",
    "hanzi": "排队叫号",
    "pinyin": "páiduì jiàohào",
    "meaningVi": "lấy số thứ tự xếp hàng",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Quy trình tiêu chuẩn ở ngân hàng, bệnh viện, cơ quan hành chính Trung Quốc: bấm máy lấy phiếu số rồi ngồi chờ loa gọi số.",
    "example": {
      "hanzi": "进银行大厅先在机器上取号，现在都是排队叫号，不用站着等。",
      "pinyin": "Jìn yínháng dàtīng xiān zài jīqì shàng qǔhào, xiànzài dōu shì páiduì jiàohào, búyòng zhànzhe děng.",
      "meaningVi": "Vào sảnh ngân hàng lấy số ở máy trước đã, giờ toàn xếp hàng gọi số tự động nên không cần đứng chờ đâu."
    }
  },
  {
    "id": "life-476",
    "hanzi": "窗口",
    "pinyin": "chuāngkǒu",
    "meaningVi": "quầy giao dịch, ô cửa phục vụ",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Ngoài nghĩa cửa sổ, rất hay dùng cho quầy tiếp nhận hồ sơ hành chính, bán vé ga tàu, cửa sổ ngân hàng (như 三号窗口 quầy số 3).",
    "example": {
      "hanzi": "请持零零八号票的顾客到三号窗口办理转账业务。",
      "pinyin": "Qǐng chí línglíngbā hào piào de gùkè dào sān hào chuāngkǒu bànlǐ zhuǎnzhàng yèwù.",
      "meaningVi": "Xin mời quý khách giữ phiếu số không không tám đến quầy giao dịch số ba để làm thủ tục chuyển khoản."
    }
  },
  {
    "id": "life-477",
    "hanzi": "柜台",
    "pinyin": "guìtái",
    "meaningVi": "quầy giao dịch, quầy lễ tân/thu ngân",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Chỉ quầy phục vụ trực tiếp có nhân viên ngồi bên trong ở ngân hàng, khách sạn hoặc trung tâm thương mại.",
    "example": {
      "hanzi": "自助机办不了这项业务，您得去人工柜台找工作人员处理。",
      "pinyin": "Zìzhùjī bàn bùliǎo zhè xiàng yèwù, nín děi qù réngōng guìtái zhǎo gōngzuò rényuán chǔlǐ.",
      "meaningVi": "Máy tự phục vụ không làm được nghiệp vụ này đâu, anh phải ra quầy giao dịch trực tiếp gặp nhân viên xử lý ạ."
    }
  },
  {
    "id": "life-478",
    "hanzi": "自动取款机",
    "pinyin": "zìdòng qǔkuǎnjī",
    "meaningVi": "máy rút tiền tự động (cây ATM)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Tên tiếng Trung chuẩn của cây ATM; loại kiêm nộp và rút tiền gọi là 自动存取款机.",
    "example": {
      "hanzi": "门口就有二十四小时自动取款机，取一点现金带着很方便。",
      "pinyin": "Ménkǒu jiù yǒu èrshísì xiǎoshí zìdòng qǔkuǎnjī, qǔ yìdiǎn xiànjīn dàizhe hěn fāngbiàn.",
      "meaningVi": "Ngay ngoài cổng có máy rút tiền tự động hai bốn giờ luôn, rút ít tiền mặt mang theo người rất tiện."
    }
  },
  {
    "id": "life-479",
    "hanzi": "验证码",
    "pinyin": "yànzhèngmǎ",
    "meaningVi": "mã xác thực (OTP)",
    "pos": "Danh từ",
    "level": 2,
    "theme": "finance-docs",
    "usageNoteVi": "Dãy số gửi qua tin nhắn SMS hoặc hiện dạng hình ảnh để xác minh đăng nhập/thanh toán; cảnh báo phổ biến là tuyệt đối không đọc mã OTP cho người lạ.",
    "example": {
      "hanzi": "手机收到的短信验证码千万不要随便告诉陌生人。",
      "pinyin": "Shǒujī shōudào de duǎnxìn yànzhèngmǎ qiānwàn búyào suíbiàn gàosu mòshēngrén.",
      "meaningVi": "Mã xác thực tin nhắn nhận được trên điện thoại tuyệt đối không được tùy tiện nói cho người lạ biết."
    }
  },
  {
    "id": "life-480",
    "hanzi": "实名认证",
    "pinyin": "shímíng rènzhèng",
    "meaningVi": "xác thực danh tính thật",
    "pos": "Cụm từ",
    "level": 3,
    "theme": "finance-docs",
    "usageNoteVi": "Thủ tục bắt buộc khi đăng ký SIM, WeChat Pay, Alipay, đặt vé tàu hoặc mở tài khoản ngân hàng bằng giấy tờ tùy thân chính chủ.",
    "example": {
      "hanzi": "使用支付宝付款前，必须先用护照或身份证完成实名认证。",
      "pinyin": "Shǐyòng Zhīfùbǎo fùkuǎn qián, bìxū xiān yòng hùzhào huò shēnfènzhèng wánchéng shímíng rènzhèng.",
      "meaningVi": "Trước khi sử dụng Alipay để thanh toán, bắt buộc phải dùng hộ chiếu hoặc căn cước hoàn tất xác thực danh tính thật."
    }
  }
];

export function getDailyLifeByTheme(theme: DailyLifeThemeId): DailyLifeWord[] {
  return DAILY_LIFE_WORDS.filter((w) => w.theme === theme);
}
