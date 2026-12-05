import type { GrammarPoint, HskLevel } from '../types';

export const GRAMMAR_POINTS: GrammarPoint[] = [
  // ==================== HSK 1 (12 điểm ngữ pháp) ====================
  {
    id: 'g-hsk1-01',
    level: 1,
    lesson: 3,
    title: 'Câu vị ngữ động từ 是 (Shì)',
    pattern: 'Chủ ngữ + 是 / 不是 + Danh từ (Tân ngữ)',
    explanationVi:
      'Dùng động từ 是 (là) để nối chủ ngữ với danh từ hoặc cụm danh từ chỉ nghề nghiệp, quốc tịch, danh tính. Dạng phủ định thêm 不 trước 是 thành 不是 (bú shì).',
    notesVi:
      'Lỗi hay gặp của người Việt: KHÔNG dùng 是 trước tính từ đơn thuần (Sai: 我是很高 → Đúng: 我很高). Chỉ dùng 是 để nối hai danh từ.',
    examples: [
      { hanzi: '我是越南学生。', pinyin: 'Wǒ shì Yuènán xuésheng.', meaningVi: 'Tôi là sinh viên Việt Nam.' },
      { hanzi: '她不是老师，她是医生。', pinyin: 'Tā bú shì lǎoshī, tā shì yīshēng.', meaningVi: 'Cô ấy không phải giáo viên, cô ấy là bác sĩ.' },
      { hanzi: '这是我的汉语书。', pinyin: 'Zhè shì wǒ de Hànyǔ shū.', meaningVi: 'Đây là sách tiếng Trung của tôi.' },
    ],
  },
  {
    id: 'g-hsk1-02',
    level: 1,
    lesson: 3,
    title: 'Câu hỏi nghi vấn với trợ từ 吗 (Ma)',
    pattern: 'Câu trần thuật + 吗？',
    explanationVi:
      'Thêm trợ từ nghi vấn 吗 (thanh nhẹ) vào cuối câu trần thuật để tạo thành câu hỏi Có/Không mà không cần đảo trật tự từ trong câu.',
    notesVi:
      'Không dùng 吗 trong câu đã có đại từ nghi vấn như 什么, 谁, 哪儿, 几 (Sai: 你叫什么名字吗？ → Đúng: 你叫什么名字？).',
    examples: [
      { hanzi: '你是中国老师吗？', pinyin: 'Nǐ shì Zhōngguó lǎoshī ma?', meaningVi: 'Bạn là giáo viên Trung Quốc phải không?' },
      { hanzi: '你明天去学校吗？', pinyin: 'Nǐ míngtiān qù xuéxiào ma?', meaningVi: 'Ngày mai bạn có đến trường không?' },
    ],
  },
  {
    id: 'g-hsk1-03',
    level: 1,
    lesson: 4,
    title: 'Trợ từ kết cấu 的 (De) — Sở hữu & Định ngữ',
    pattern: 'Định ngữ (Người sở hữu / Tính chất) + 的 + Danh từ trung tâm',
    explanationVi:
      'Trợ từ 的 dùng để biểu thị quan hệ sở hữu ("của") hoặc nối định ngữ miêu tả đứng TRƯỚC danh từ trung tâm.',
    notesVi:
      'Ngược thứ tự với tiếng Việt! Tiếng Việt nói "sách của tôi", "áo đẹp", tiếng Trung phải đưa thành phần bổ nghĩa lên trước: 我的书, 漂亮的衣服. Với người thân gần gũi có thể lược 的 (我妈妈, 我家).',
    examples: [
      { hanzi: '她是我的汉语老师。', pinyin: 'Tā shì wǒ de Hànyǔ lǎoshī.', meaningVi: 'Cô ấy là giáo viên tiếng Trung của tôi.' },
      { hanzi: '这是很漂亮的衣服。', pinyin: 'Zhè shì hěn piàoliang de yīfu.', meaningVi: 'Đây là bộ quần áo rất đẹp.' },
      { hanzi: '妈妈买的苹果很好吃。', pinyin: 'Māma mǎi de píngguǒ hěn hǎochī.', meaningVi: 'Táo mẹ mua rất ngon.' },
    ],
  },
  {
    id: 'g-hsk1-04',
    level: 1,
    lesson: 4,
    title: 'Câu hỏi tỉnh lược 呢 (Ne) & Đại từ nghi vấn',
    pattern: 'Chủ ngữ + 呢？ / Chủ ngữ + Động từ + 什么 / 谁 / 哪儿？',
    explanationVi:
      'Trợ từ 呢 đặt sau danh từ/đại từ để hỏi lại ("còn ... thì sao?") hoặc hỏi vị trí ("... đâu rồi?"). Khi dùng đại từ nghi vấn (什么, 谁, 哪, 哪儿), giữ nguyên trật tự câu như câu trả lời.',
    notesVi:
      'Trong tiếng Trung, đại từ nghi vấn đặt đúng vào vị trí của thông tin cần hỏi, không cần đảo lên đầu câu như tiếng Anh.',
    examples: [
      { hanzi: '我是学生，你呢？', pinyin: 'Wǒ shì xuésheng, nǐ ne?', meaningVi: 'Tôi là học sinh, còn bạn thì sao?' },
      { hanzi: '我的杯子呢？', pinyin: 'Wǒ de bēizi ne?', meaningVi: 'Chiếc cốc của tôi đâu rồi?' },
      { hanzi: '前面那个人是谁？', pinyin: 'Qiánmiàn nàge rén shì shéi?', meaningVi: 'Người ở phía trước kia là ai?' },
    ],
  },
  {
    id: 'g-hsk1-05',
    level: 1,
    lesson: 5,
    title: 'Câu vị ngữ tính từ với phó từ 很 (Hěn)',
    pattern: 'Chủ ngữ + 很 / 非常 / 不 + Tính từ',
    explanationVi:
      'Khi tính từ làm vị ngữ trong câu khẳng định, tiếng Trung thường thêm phó từ mức độ 很 (rất) đứng trước tính từ để câu tự nhiên, không mang nghĩa so sánh ngầm.',
    notesVi:
      'Nếu bỏ 很 (ví dụ nói 他高), người nghe sẽ hiểu là đang so sánh với người khác ("anh ấy cao, còn tôi thì không"). Khi phủ định dùng 不 + Tính từ (không dùng 不很 trừ khi muốn nói "không hẳn rất").',
    examples: [
      { hanzi: '今天天气很热。', pinyin: 'Jīntiān tiānqì hěn rè.', meaningVi: 'Thời tiết hôm nay nóng.' },
      { hanzi: '这个商店的水果不贵。', pinyin: 'Zhège shāngdiàn de shuǐguǒ bú guì.', meaningVi: 'Hoa quả của cửa hàng này không đắt.' },
      { hanzi: '我今天很高兴。', pinyin: 'Wǒ jīntiān hěn gāoxìng.', meaningVi: 'Hôm nay tôi rất vui.' },
    ],
  },
  {
    id: 'g-hsk1-06',
    level: 1,
    lesson: 5,
    title: 'Động từ 有 (Yǒu) & Phủ định 没有 (Méiyǒu)',
    pattern: 'Chủ ngữ / Nơi chốn + 有 / 没有 + Tân ngữ',
    explanationVi:
      '有 biểu thị sự sở hữu ("có") hoặc sự tồn tại ở một địa điểm ("ở ... có ..."). Phủ định của 有 BẮT BUỘC dùng 没(有), tuyệt đối không dùng 不有.',
    notesVi:
      'Lỗi rất hay gặp: KHÔNG BAO GIỜ nói 不有 (bù yǒu). Luôn nói 没有 (méiyǒu) hoặc 没 (méi).',
    examples: [
      { hanzi: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', meaningVi: 'Nhà tôi có ba người.' },
      { hanzi: '我今天没有时间。', pinyin: 'Wǒ jīntiān méiyǒu shíjiān.', meaningVi: 'Hôm nay tôi không có thời gian.' },
      { hanzi: '桌子上有一台电脑。', pinyin: 'Zhuōzi shàng yǒu yì tái diànnǎo.', meaningVi: 'Trên bàn có một chiếc máy tính.' },
    ],
  },
  {
    id: 'g-hsk1-07',
    level: 1,
    lesson: 6,
    title: 'Động từ năng nguyện 会 (Huì) — Kỹ năng & Dự đoán',
    pattern: 'Chủ ngữ + 会 / 不会 + Động từ',
    explanationVi:
      '会 dùng để chỉ kỹ năng có được nhờ học tập ("biết làm gì") hoặc dự đoán một việc sẽ xảy ra trong tương lai ("sẽ").',
    notesVi:
      'Phân biệt 会 (biết qua học tập, vd: 会说汉语, 会开车) với 能 (có điều kiện/khả năng thực hiện, vd: 我能坐这儿吗).',
    examples: [
      { hanzi: '我会说一点儿汉语。', pinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ.', meaningVi: 'Tôi biết nói một chút tiếng Trung.' },
      { hanzi: '这个汉字我会读，不会写。', pinyin: 'Zhège Hànzì wǒ huì dú, bú huì xiě.', meaningVi: 'Chữ Hán này tôi biết đọc, không biết viết.' },
      { hanzi: '明天不会下雨。', pinyin: 'Míngtiān bú huì xiàyǔ.', meaningVi: 'Ngày mai trời sẽ không mưa.' },
    ],
  },
  {
    id: 'g-hsk1-08',
    level: 1,
    lesson: 8,
    title: 'Số từ + Lượng từ + Danh từ & Động từ 想 (Xiǎng)',
    pattern: 'Số từ / 这 / 那 / 几 + Lượng từ (个, 本, 块...) + Danh từ',
    explanationVi:
      'Trong tiếng Trung, giữa số từ hoặc đại từ chỉ thị (这, 那, 哪) và danh từ BẮT BUỘC phải có lượng từ phù hợp. 想 + Động từ diễn đạt mong muốn ("muốn làm gì").',
    notesVi:
      'Người Việt hay quên lượng từ hoặc dùng 二 trước lượng từ. Lưu ý: số 2 trước lượng từ phải đọc là 两 (liǎng), ví dụ 两个苹果, 两本书 (không nói 二本书).',
    examples: [
      { hanzi: '我想买两本汉语书。', pinyin: 'Wǒ xiǎng mǎi liǎng běn Hànyǔ shū.', meaningVi: 'Tôi muốn mua hai quyển sách tiếng Trung.' },
      { hanzi: '请问，这个杯子多少钱？', pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?', meaningVi: 'Xin hỏi, chiếc cốc này bao nhiêu tiền?' },
      { hanzi: '我想喝一杯热茶。', pinyin: 'Wǒ xiǎng hē yì bēi rè chá.', meaningVi: 'Tôi muốn uống một tách trà nóng.' },
    ],
  },
  {
    id: 'g-hsk1-09',
    level: 1,
    lesson: 9,
    title: '在 (Zài) chỉ vị trí & Trạng ngữ địa điểm trước động từ',
    pattern: 'Chủ ngữ + 在 + Địa điểm (+ Động từ + Tân ngữ)',
    explanationVi:
      '在 làm động từ nghĩa là "ở tại". Khi làm giới từ chỉ nơi hành động diễn ra, cụm "在 + Địa điểm" PHẢI đứng TRƯỚC động từ chính.',
    notesVi:
      'Khác hoàn toàn tiếng Việt! Tiếng Việt nói "Anh ấy làm việc ở bệnh viện", tiếng Trung bắt buộc nói 他在医院工作 (Sai: 他工作在医院).',
    examples: [
      { hanzi: '小猫在椅子上面。', pinyin: 'Xiǎo māo zài yǐzi shàngmiàn.', meaningVi: 'Chú mèo nhỏ ở trên ghế.' },
      { hanzi: '他儿子在医院工作。', pinyin: 'Tā érzi zài yīyuàn gōngzuò.', meaningVi: 'Con trai ông ấy làm việc ở bệnh viện.' },
      { hanzi: '我喜欢在家看书。', pinyin: 'Wǒ xǐhuan zài jiā kànshū.', meaningVi: 'Tôi thích đọc sách ở nhà.' },
    ],
  },
  {
    id: 'g-hsk1-10',
    level: 1,
    lesson: 12,
    title: 'Cấu trúc cảm thán 太……了 (Tài... le)',
    pattern: 'Chủ ngữ + 太 + Tính từ / Động từ tâm lý + 了！',
    explanationVi:
      'Cấu trúc 太……了 diễn đạt mức độ rất cao, thường dùng để khen ngợi ("quá tuyệt!") hoặc phàn nàn ("nóng quá!", "đắt quá!"). Dạng phủ định 不太 + Tính từ (không lắm, không có 了).',
    notesVi:
      'Ở thể khẳng định luôn đi kèm 了 ở cuối (太好了, 太热了). Nhưng ở thể phủ định 不太 thì KHÔNG thêm 了 (不太热, 不太贵).',
    examples: [
      { hanzi: '今天的天气太热了！', pinyin: 'Jīntiān de tiānqì tài rè le!', meaningVi: 'Thời tiết hôm nay nóng quá đi!' },
      { hanzi: '你会做中国菜，太好了！', pinyin: 'Nǐ huì zuò Zhōngguó cài, tài hǎo le!', meaningVi: 'Bạn biết nấu món Trung Quốc, tuyệt quá!' },
      { hanzi: '今天不太冷。', pinyin: 'Jīntiān bú tài lěng.', meaningVi: 'Hôm nay không lạnh lắm.' },
    ],
  },
  {
    id: 'g-hsk1-11',
    level: 1,
    lesson: 13,
    title: 'Hành động đang diễn ra với 在……呢 (Zài... ne)',
    pattern: 'Chủ ngữ + 在 + Động từ (+ Tân ngữ) + 呢',
    explanationVi:
      'Đặt phó từ 在 trước động từ (có thể kết hợp trợ từ ngữ khí 呢 cuối câu) để biểu thị hành động đang tiếp diễn ngay tại thời điểm nói. Phủ định dùng 没(在) + Động từ (bỏ 呢).',
    notesVi:
      'Phủ định của hành động đang diễn ra dùng 没(在), KHÔNG dùng 不在 (Sai: 他不在看电视 → Đúng: 他没看电视).',
    examples: [
      { hanzi: '他在学做中国菜呢。', pinyin: 'Tā zài xué zuò Zhōngguó cài ne.', meaningVi: 'Anh ấy đang học nấu món Trung Quốc.' },
      { hanzi: '她没看书，她在睡觉呢。', pinyin: 'Tā méi kànshū, tā zài shuìjiào ne.', meaningVi: 'Cô ấy không đọc sách, cô ấy đang ngủ.' },
    ],
  },
  {
    id: 'g-hsk1-12',
    level: 1,
    lesson: 15,
    title: 'Cấu trúc nhấn mạnh 是……的 (Shì... de)',
    pattern: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Phương thức] + Động từ + 的',
    explanationVi:
      'Dùng để nhấn mạnh thời gian, địa điểm hoặc cách thức của một hành động ĐÃ XẢY RA trong quá khứ (ai cũng biết việc đó đã xảy ra, chỉ muốn hỏi/nhấn mạnh chi tiết).',
    notesVi:
      'Phủ định đặt 不 trước 是 (不是……的). Chỉ dùng 是……的 cho sự việc đã hoàn thành; không dùng để diễn tả kế hoạch tương lai.',
    examples: [
      { hanzi: '我是坐飞机来北京的。', pinyin: 'Wǒ shì zuò fēijī lái Běijīng de.', meaningVi: 'Tôi đến Bắc Kinh bằng máy bay đấy.' },
      { hanzi: '我们是在学校认识的。', pinyin: 'Wǒmen shì zài xuéxiào rènshi de.', meaningVi: 'Chúng tôi quen nhau ở trường học.' },
      { hanzi: '他不是昨天来的，是今天上午来的。', pinyin: 'Tā bú shì zuótiān lái de, shì jīntiān shàngwǔ lái de.', meaningVi: 'Anh ấy không phải đến hôm qua, mà là đến sáng hôm nay.' },
    ],
  },

  // ==================== HSK 2 (12 điểm ngữ pháp) ====================
  {
    id: 'g-hsk2-01',
    level: 2,
    lesson: 1,
    title: 'Động từ năng nguyện 要 (Yào) & Trợ từ ngữ khí 吧 (Ba)',
    pattern: 'Chủ ngữ + 要 / 不想 + Động từ | Câu đề nghị + 吧',
    explanationVi:
      '要 + Động từ biểu thị ý định, kế hoạch ("muốn, sẽ"). Trợ từ 吧 đặt cuối câu để đưa ra lời đề nghị nhẹ nhàng, thương lượng hoặc suy đoán.',
    notesVi:
      'Cẩn thận: Phủ định của 要 (muốn) là 不想 (bù xiǎng), còn 不要 (búyào) mang nghĩa cấm đoán ("đừng!").',
    examples: [
      { hanzi: '我明天要去北京旅游。', pinyin: 'Wǒ míngtiān yào qù Běijīng lǚyóu.', meaningVi: 'Ngày mai tôi sẽ đi du lịch Bắc Kinh.' },
      { hanzi: '这件衣服很好看，就买这件吧。', pinyin: 'Zhè jiàn yīfu hěn hǎokàn, jiù mǎi zhè jiàn ba.', meaningVi: 'Chiếc áo này đẹp lắm, cứ mua chiếc này đi.' },
      { hanzi: '你累了，休息一下吧。', pinyin: 'Nǐ lèi le, xiūxi yíxià ba.', meaningVi: 'Bạn mệt rồi, nghỉ một chút đi.' },
    ],
  },
  {
    id: 'g-hsk2-02',
    level: 2,
    lesson: 4,
    title: 'Phân biệt phủ định 不 (Bù) và 没 (Méi)',
    pattern: '不 + Động từ (hiện tại/tương lai/thói quen) | 没(有) + Động từ (quá khứ)',
    explanationVi:
      '不 phủ định thói quen, ý chí chủ quan, tính từ và hành động ở hiện tại/tương lai. 没(有) phủ định hành động đã hoàn thành trong quá khứ và phủ định động từ 有.',
    notesVi:
      'Khi dùng 没 phủ định hành động quá khứ, KHÔNG giữ lại trợ từ 了 sau động từ (Sai: 我昨天没买了书 → Đúng: 我昨天没买书).',
    examples: [
      { hanzi: '我平时不喝咖啡。', pinyin: 'Wǒ píngshí bù hē kāfēi.', meaningVi: 'Bình thường tôi không uống cà phê.' },
      { hanzi: '昨天他没去上班。', pinyin: 'Zuótiān tā méi qù shàngbān.', meaningVi: 'Hôm qua anh ấy đã không đi làm.' },
      { hanzi: '明天我不去打篮球了。', pinyin: 'Míngtiān wǒ bú qù dǎ lánqiú le.', meaningVi: 'Ngày mai tôi không đi chơi bóng rổ nữa.' },
    ],
  },
  {
    id: 'g-hsk2-03',
    level: 2,
    lesson: 5,
    title: 'Phó từ 就 (Jiù) và 才 (Cái) — Sớm/Nhanh vs Muộn/Chậm',
    pattern: 'Chủ ngữ + Thời gian + 就 + V (+ 了) | Chủ ngữ + Thời gian + 才 + V',
    explanationVi:
      '就 biểu thị người nói cảm thấy hành động diễn ra SỚM, NHANH hoặc DỄ DÀNG. 才 biểu thị hành động diễn ra MUỘN, CHẬM hoặc KHÓ KHĂN.',
    notesVi:
      'Câu dùng 就 thường có 了 ở cuối câu; còn câu dùng 才 thường KHÔNG có 了 biểu thị thay đổi ở cuối câu.',
    examples: [
      { hanzi: '我每天六点就起床了。', pinyin: 'Wǒ měitiān liù diǎn jiù qǐchuáng le.', meaningVi: 'Mỗi ngày mới 6 giờ tôi đã thức dậy rồi.' },
      { hanzi: '他上午十点才起床。', pinyin: 'Tā shàngwǔ shí diǎn cái qǐchuáng.', meaningVi: 'Đến tận 10 giờ sáng anh ấy mới thức dậy.' },
      { hanzi: '我学了十分钟就会了。', pinyin: 'Wǒ xuéle shí fēnzhōng jiù huì le.', meaningVi: 'Tôi học mới mười phút là đã biết làm rồi.' },
    ],
  },
  {
    id: 'g-hsk2-04',
    level: 2,
    lesson: 6,
    title: 'Câu nhân quả 因为……所以…… (Yīnwèi... suǒyǐ...)',
    pattern: '因为 + Nguyên nhân，所以 + Kết quả',
    explanationVi:
      'Cặp liên từ chỉ quan hệ nguyên nhân – kết quả ("bởi vì ... cho nên ..."). Có thể dùng đầy đủ cả cặp hoặc chỉ dùng một trong hai vế.',
    notesVi:
      'Khác tiếng Anh (không dùng both because & so), trong tiếng Trung dùng đồng thời cả 因为 và 所以 là hoàn toàn chuẩn mực và rất tự nhiên.',
    examples: [
      { hanzi: '因为昨天下雨，所以我们没去踢足球。', pinyin: 'Yīnwèi zuótiān xiàyǔ, suǒyǐ wǒmen méi qù tī zúqiú.', meaningVi: 'Vì hôm qua trời mưa nên chúng tôi không đi đá bóng.' },
      { hanzi: '因为天气很冷，所以我生病了。', pinyin: 'Yīnwèi tiānqì hěn lěng, suǒyǐ wǒ shēngbìng le.', meaningVi: 'Vì thời tiết rất lạnh nên tôi bị ốm rồi.' },
    ],
  },
  {
    id: 'g-hsk2-05',
    level: 2,
    lesson: 7,
    title: 'Giới từ 离 (Lí) — Khoảng cách không gian & thời gian',
    pattern: 'A + 离 + B + 很近 / 很远 / Khoảng cách / Thời gian',
    explanationVi:
      'Giới từ 离 biểu thị khoảng cách từ điểm A đến điểm B (cả về không gian lẫn khoảng thời gian còn lại tới một mốc sự kiện).',
    notesVi:
      'Cấu trúc chuẩn là "A 离 B + khoảng cách". Không đặt 很远 trước 离 (Sai: 我家很远离公司 → Đúng: 我家离公司很远).',
    examples: [
      { hanzi: '你家离公司远吗？', pinyin: 'Nǐ jiā lí gōngsī yuǎn ma?', meaningVi: 'Nhà bạn cách công ty có xa không?' },
      { hanzi: '学校离地铁站很近。', pinyin: 'Xuéxiào lí dìtiězhàn hěn jìn.', meaningVi: 'Trường học cách ga tàu điện ngầm rất gần.' },
      { hanzi: '离我的生日还有一个星期呢。', pinyin: 'Lí wǒ de shēngrì hái yǒu yí gè xīngqī ne.', meaningVi: 'Còn một tuần nữa mới đến sinh nhật tôi.' },
    ],
  },
  {
    id: 'g-hsk2-06',
    level: 2,
    lesson: 8,
    title: 'Phó từ 再 (Zài) và 又 (Yòu) — Sự lặp lại hành động',
    pattern: '再 + Động từ (sắp lặp lại ở tương lai) | 又 + Động từ + 了 (đã lặp lại ở quá khứ)',
    explanationVi:
      '再 biểu thị hành động CHƯA xảy ra, sẽ lặp lại trong tương lai ("lại, nữa") hoặc trình tự "làm A rồi mới làm B". 又 biểu thị hành động ĐÃ lặp lại trong quá khứ hoặc hiện tại.',
    notesVi:
      'Quy tắc nhớ nhanh cho người Việt: Tương lai dùng 再 (明天再来), Quá khứ dùng 又 (昨天又下雨了).',
    examples: [
      { hanzi: '让我想想再告诉你。', pinyin: 'Ràng wǒ xiǎngxiang zài gàosu nǐ.', meaningVi: 'Để tôi suy nghĩ thêm rồi mới nói cho bạn biết.' },
      { hanzi: '欢迎你下次再来玩儿。', pinyin: 'Huānyíng nǐ xià cì zài lái wánr.', meaningVi: 'Hoan nghênh bạn lần sau lại đến chơi.' },
      { hanzi: '今天又下雨了。', pinyin: 'Jīntiān yòu xiàyǔ le.', meaningVi: 'Hôm nay trời lại mưa rồi.' },
    ],
  },
  {
    id: 'g-hsk2-07',
    level: 2,
    lesson: 9,
    title: 'Bổ ngữ kết quả cơ bản (V + 完 / 懂 / 见 / 到 / 好)',
    pattern: 'Chủ ngữ + Động từ + Bổ ngữ kết quả (+ 了 + Tân ngữ)',
    explanationVi:
      'Đặt một động từ hoặc tính từ (完 xong, 懂 hiểu, 见 thấy, 到 được, 对 đúng, 错 sai, 好 xong xuôi) ngay sau động từ chính để diễn đạt kết quả của hành động. Phủ định dùng 没(有) trước động từ.',
    notesVi:
      'Động từ và bổ ngữ kết quả dính liền nhau, không chen tân ngữ vào giữa (Sai: 我做题完了 → Đúng: 我做完题了).',
    examples: [
      { hanzi: '题太多，我没做完。', pinyin: 'Tí tài duō, wǒ méi zuòwán.', meaningVi: 'Đề nhiều quá, tôi chưa làm xong.' },
      { hanzi: '今天的课我都听懂了。', pinyin: 'Jīntiān de kè wǒ dōu tīngdǒng le.', meaningVi: 'Bài học hôm nay tôi đều nghe hiểu rồi.' },
      { hanzi: '衣服你都洗干净了吗？', pinyin: 'Yīfu nǐ dōu xǐ gānjìng le ma?', meaningVi: 'Quần áo bạn đã giặt sạch hết chưa?' },
    ],
  },
  {
    id: 'g-hsk2-08',
    level: 2,
    lesson: 10,
    title: 'Câu cầu khiến phủ định 别……了 (Bié... le) & 正在 (Zhèngzài)',
    pattern: '别 / 不要 + Động từ (+ 了) | Chủ ngữ + 正在 + Động từ (+ 呢)',
    explanationVi:
      '别……了 dùng để khuyên nhủ hoặc ngăn cản ai đừng tiếp tục làm một việc gì ("đừng ... nữa"). 正在 nhấn mạnh hành động đang diễn ra ngay lúc này.',
    notesVi:
      '别 là cách nói gọn, tự nhiên trong khẩu ngữ thay cho 不要. Ví dụ: 别找了 (Đừng tìm nữa), 别玩儿手机了 (Đừng nghịch điện thoại nữa).',
    examples: [
      { hanzi: '别找了，手机在桌子上呢。', pinyin: 'Bié zhǎo le, shǒujī zài zhuōzi shàng ne.', meaningVi: 'Đừng tìm nữa, điện thoại ở trên bàn kìa.' },
      { hanzi: '孩子们正在看电视呢。', pinyin: 'Háizimen zhèngzài kàn diànshì ne.', meaningVi: 'Lũ trẻ đang xem ti vi kìa.' },
      { hanzi: '别说话了，老师来了。', pinyin: 'Bié shuōhuà le, lǎoshī lái le.', meaningVi: 'Đừng nói chuyện nữa, thầy giáo đến rồi.' },
    ],
  },
  {
    id: 'g-hsk2-09',
    level: 2,
    lesson: 11,
    title: 'Câu so sánh hơn với 比 (Bǐ)',
    pattern: 'A + 比 + B + Tính từ (+ 一点儿 / 多了 / Số lượng cụ thể)',
    explanationVi:
      'Dùng giới từ 比 để so sánh sự hơn kém giữa A và B. Phủ định dùng "A 没有 B + Tính từ" (A không ... bằng B).',
    notesVi:
      'Lỗi kinh điển của người Việt: TUYỆT ĐỐI KHÔNG dùng 很, 非常 trước tính từ trong câu chữ 比 (Sai: 他比我很高 → Đúng: 他比我高得多 / 他比我高十厘米).',
    examples: [
      { hanzi: '他比我大三岁。', pinyin: 'Tā bǐ wǒ dà sān suì.', meaningVi: 'Anh ấy lớn hơn tôi ba tuổi.' },
      { hanzi: '绿苹果比红苹果便宜一点儿。', pinyin: 'Lǜ píngguǒ bǐ hóng píngguǒ piányi yìdiǎnr.', meaningVi: 'Táo xanh rẻ hơn táo đỏ một chút.' },
      { hanzi: '今天没有昨天冷。', pinyin: 'Jīntiān méiyǒu zuótiān lěng.', meaningVi: 'Hôm nay không lạnh bằng hôm qua.' },
    ],
  },
  {
    id: 'g-hsk2-10',
    level: 2,
    lesson: 12,
    title: 'Bổ ngữ trạng thái với trợ từ 得 (De)',
    pattern: 'Chủ ngữ + (Động từ + Tân ngữ) + Động từ + 得 + Phó từ + Tính từ',
    explanationVi:
      'Dùng trợ từ 得 nối sau động từ để miêu tả, đánh giá trạng thái hoặc mức độ của hành động (nói hay, chạy nhanh, mặc ít...).',
    notesVi:
      'Nếu động từ có mang tân ngữ (như 说话, 做饭, 写汉字), phải lặp lại động từ trước 得 hoặc đưa tân ngữ lên trước (Đúng: 他说汉语说得很好 / 他的汉语说得很好; Sai: 他说汉语得很好).',
    examples: [
      { hanzi: '今天很冷，你穿得太少了。', pinyin: 'Jīntiān hěn lěng, nǐ chuān de tài shǎo le.', meaningVi: 'Hôm nay rất lạnh, bạn mặc ít quá rồi.' },
      { hanzi: '她唱歌唱得很好听。', pinyin: 'Tā chànggē chàng de hěn hǎotīng.', meaningVi: 'Cô ấy hát nghe rất hay.' },
      { hanzi: '爸爸开车开得很快。', pinyin: 'Bàba kāichē kāi de hěn kuài.', meaningVi: 'Bố lái xe rất nhanh.' },
    ],
  },
  {
    id: 'g-hsk2-11',
    level: 2,
    lesson: 13,
    title: 'Trợ từ động thái 着 (Zhe) — Trạng thái đang duy trì',
    pattern: 'Chủ ngữ + Động từ + 着 (+ Tân ngữ) | Địa điểm + V + 着 + Danh từ',
    explanationVi:
      'Đặt 着 ngay sau động từ để biểu thị trạng thái tĩnh đang duy trì (cửa đang mở, đang mặc áo đỏ, trên bàn đang đặt hoa quả). Phủ định dùng 没 + V + 着.',
    notesVi:
      'Phân biệt 在 (hành động động đang diễn ra: 正在穿衣服 - đang xỏ áo vào) với 着 (trạng thái tĩnh sau khi làm: 穿着红衣服 - đang mặc trên người chiếc áo đỏ).',
    examples: [
      { hanzi: '门开着呢，请进吧。', pinyin: 'Mén kāizhe ne, qǐng jìn ba.', meaningVi: 'Cửa đang mở kìa, mời vào đi.' },
      { hanzi: '他穿着一件黑色的衣服。', pinyin: 'Tā chuānzhe yí jiàn hēisè de yīfu.', meaningVi: 'Anh ấy đang mặc một chiếc áo màu đen.' },
      { hanzi: '她总是笑着跟客人说话。', pinyin: 'Tā zǒngshì xiàozhe gēn kèrén shuōhuà.', meaningVi: 'Cô ấy luôn mỉm cười nói chuyện với khách.' },
    ],
  },
  {
    id: 'g-hsk2-12',
    level: 2,
    lesson: 14,
    title: 'Trợ từ 过 (Guo), 虽然……但是…… & 快要……了',
    pattern: 'V + 过 (đã từng) | 虽然……但是…… (tuy... nhưng) | 快要 / 就要 + V + 了 (sắp)',
    explanationVi:
      '过 sau động từ biểu thị từng có trải nghiệm trong quá khứ (phủ định: 没 + V + 过). 虽然……但是…… nối hai vế tương phản. 快要……了 / 就要……了 diễn tả sự việc sắp sửa xảy ra.',
    notesVi:
      'Khi câu có mốc thời gian cụ thể phía trước (như 明天, 下个月), phải dùng 就要……了 chứ KHÔNG dùng 快要……了 (Đúng: 明天就要考试了).',
    examples: [
      { hanzi: '你看过那个中国电影吗？', pinyin: 'Nǐ kànguo nàge Zhōngguó diànyǐng ma?', meaningVi: 'Bạn đã từng xem bộ phim Trung Quốc đó chưa?' },
      { hanzi: '虽然天气很冷，但是他还要去游泳。', pinyin: 'Suīrán tiānqì hěn lěng, dànshì tā hái yào qù yóuyǒng.', meaningVi: 'Tuy thời tiết rất lạnh nhưng anh ấy vẫn muốn đi bơi.' },
      { hanzi: '新年就要到了，我们都很高兴。', pinyin: 'Xīnnián jiùyào dào le, wǒmen dōu hěn gāoxìng.', meaningVi: 'Năm mới sắp đến rồi, chúng tôi đều rất vui.' },
    ],
  },

  // ==================== HSK 3 (12 điểm ngữ pháp) ====================
  {
    id: 'g-hsk3-01',
    level: 3,
    lesson: 2,
    title: 'Bổ ngữ xu hướng đơn & kép (V + 来/去, 进来, 出去, 回来)',
    pattern: 'Động từ + (上/下/进/出/回/过/起) + 来 / 去',
    explanationVi:
      '来 biểu thị hướng chuyển động TIẾN VỀ phía người nói; 去 biểu thị hướng RỜI XA người nói. Có thể ghép thành bổ ngữ xu hướng kép như 走进去, 拿过来, 跑出来.',
    notesVi:
      'Nếu tân ngữ là ĐỊA ĐIỂM (như 教室, 楼上), bắt buộc đặt địa điểm TRƯỚC 来/去 (Đúng: 走进教室来; Sai: 走进来教室).',
    examples: [
      { hanzi: '他什么时候回来？', pinyin: 'Tā shénme shíhou huílai?', meaningVi: 'Khi nào anh ấy quay về?' },
      { hanzi: '老师走进教室来了。', pinyin: 'Lǎoshī zǒujìn jiàoshì lái le.', meaningVi: 'Thầy giáo đã bước vào trong lớp học rồi.' },
      { hanzi: '请把桌上的水果拿过来。', pinyin: 'Qǐng bǎ zhuō shàng de shuǐguǒ ná guòlai.', meaningVi: 'Làm ơn mang hoa quả trên bàn lại đây.' },
    ],
  },
  {
    id: 'g-hsk3-02',
    level: 3,
    lesson: 5,
    title: 'Biến đổi tăng tiến 越来越…… & 越 A 越 B',
    pattern: 'Chủ ngữ + 越来越 + Tính từ/Động từ tâm lý | 越 + A + 越 + B',
    explanationVi:
      '越来越…… diễn tả mức độ tăng dần theo thời gian ("càng ngày càng..."). 越 A 越 B diễn tả B thay đổi tỷ lệ thuận theo A ("càng A càng B").',
    notesVi:
      'KHÔNG thêm 很, 非常 sau 越来越 hoặc 越 (Sai: 天气越来越很冷 → Đúng: 天气越来越冷).',
    examples: [
      { hanzi: '我最近越来越胖了。', pinyin: 'Wǒ zuìjìn yuèláiyuè pàng le.', meaningVi: 'Gần đây tôi càng ngày càng béo lên.' },
      { hanzi: '雨越下越大了。', pinyin: 'Yǔ yuè xià yuè dà le.', meaningVi: 'Mưa càng rơi càng to.' },
      { hanzi: '汉语越学越有意思。', pinyin: 'Hànyǔ yuè xué yuè yǒuyìsi.', meaningVi: 'Tiếng Trung càng học càng thú vị.' },
    ],
  },
  {
    id: 'g-hsk3-03',
    level: 3,
    lesson: 4,
    title: 'Hai hành động diễn ra đồng thời 一边……一边……',
    pattern: 'Chủ ngữ + 一边 + Động từ 1，一边 + Động từ 2',
    explanationVi:
      'Diễn tả cùng một chủ ngữ thực hiện đồng thời hai hành động ("vừa ... vừa ..."). Trong khẩu ngữ có thể nói gọn thành 边……边…….',
    notesVi:
      'Hai hành động phải có thể làm cùng lúc được và cùng một chủ ngữ. Không dùng để nối hai tính từ (nếu nối hai tính từ song song hãy dùng 又……又……).',
    examples: [
      { hanzi: '她喜欢一边听音乐，一边做作业。', pinyin: 'Tā xǐhuan yìbiān tīng yīnyuè, yìbiān zuò zuòyè.', meaningVi: 'Cô ấy thích vừa nghe nhạc vừa làm bài tập.' },
      { hanzi: '我们一边喝茶，一边聊天儿吧。', pinyin: 'Wǒmen yìbiān hēchá, yìbiān liáotiānr ba.', meaningVi: 'Chúng ta vừa uống trà vừa trò chuyện nhé.' },
    ],
  },
  {
    id: 'g-hsk3-04',
    level: 3,
    lesson: 6,
    title: 'Bổ ngữ khả năng (V + 得 / 不 + Bổ ngữ)',
    pattern: 'Chủ ngữ + Động từ + 得 / 不 + Bổ ngữ (到 / 完 / 懂 / 清楚 / 起来...)',
    explanationVi:
      'Chèn 得 (có thể đạt được kết quả) hoặc 不 (không thể đạt được kết quả) vào giữa động từ và bổ ngữ kết quả/xu hướng để biểu thị khả năng khách quan.',
    notesVi:
      'Dạng phủ định (找不到, 听不懂, 吃不完) được dùng phổ biến hơn dạng khẳng định rất nhiều. Không dùng 能 kết hợp với dạng phủ định này (Sai: 我不能找不到).',
    examples: [
      { hanzi: '我的眼镜怎么突然找不到了？', pinyin: 'Wǒ de yǎnjìng zěnme tūrán zhǎo bù dào le?', meaningVi: 'Sao kính của tôi đột nhiên tìm không thấy nữa?' },
      { hanzi: '黑板上的字你看得清楚吗？', pinyin: 'Hēibǎn shàng de zì nǐ kàn de qīngchu ma?', meaningVi: 'Chữ trên bảng đen bạn có nhìn rõ không?' },
      { hanzi: '这么多菜，我们两个人吃不完。', pinyin: 'Zhème duō cài, wǒmen liǎng gè rén chī bù wán.', meaningVi: 'Nhiều món thế này, hai người chúng ta ăn không hết đâu.' },
    ],
  },
  {
    id: 'g-hsk3-05',
    level: 3,
    lesson: 7,
    title: 'Bổ ngữ thời lượng & Trình tự 先……再……然后……',
    pattern: 'V + 了 + Thời lượng (+ 的) + O | 先 + V1，再 + V2，然后 + V3',
    explanationVi:
      'Bổ ngữ thời lượng đặt SAU động từ để chỉ hành động kéo dài bao lâu. Nếu động từ có tân ngữ, lặp lại động từ hoặc đặt thời lượng trước tân ngữ có 的. 先……再……然后…… diễn tả trình tự các bước ("trước tiên... tiếp theo... sau đó...").',
    notesVi:
      'Với động từ ly hợp (như 睡觉, 游泳, 见面), thời lượng phải xen vào giữa: 睡了八个小时觉, 游了一个小时泳.',
    examples: [
      { hanzi: '我学了两年汉语了。', pinyin: 'Wǒ xuéle liǎng nián Hànyǔ le.', meaningVi: 'Tôi đã học tiếng Trung được hai năm rồi.' },
      { hanzi: '我昨天晚上睡了八个小时觉。', pinyin: 'Wǒ zuótiān wǎnshang shuìle bā gè xiǎoshí jiào.', meaningVi: 'Tối qua tôi đã ngủ tám tiếng đồng hồ.' },
      { hanzi: '我们先去吃饭，再看电影，然后回家。', pinyin: 'Wǒmen xiān qù chīfàn, zài kàn diànyǐng, ránhòu huíjiā.', meaningVi: 'Chúng ta ăn cơm trước, rồi đi xem phim, sau đó về nhà.' },
    ],
  },
  {
    id: 'g-hsk3-06',
    level: 3,
    lesson: 9,
    title: 'Câu so sánh ngang bằng 跟 / 和……一样',
    pattern: 'A + 跟 / 和 + B + 一样 (+ Tính từ)',
    explanationVi:
      'Diễn tả A và B giống nhau về đặc điểm hoặc mức độ nào đó ("A giống như B"). Phủ định là A 跟 B 不一样 (+ Tính từ).',
    notesVi:
      'Tính từ luôn đặt SAU 一样 (Đúng: 他跟我一样高; Sai: 他高跟我一样).',
    examples: [
      { hanzi: '她的汉语说得跟中国人一样好。', pinyin: 'Tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo.', meaningVi: 'Tiếng Trung của cô ấy nói tốt như người Trung Quốc vậy.' },
      { hanzi: '今天的天气跟昨天一样热。', pinyin: 'Jīntiān de tiānqì gēn zuótiān yíyàng rè.', meaningVi: 'Thời tiết hôm nay nóng y như hôm qua.' },
      { hanzi: '我和你的想法不太一样。', pinyin: 'Wǒ hé nǐ de xiǎngfǎ bú tài yíyàng.', meaningVi: 'Suy nghĩ của tôi và bạn không giống nhau lắm.' },
    ],
  },
  {
    id: 'g-hsk3-07',
    level: 3,
    lesson: 11,
    title: 'Câu chữ 把 (Bǎ) cơ bản — Xử lý & Tác động tân ngữ',
    pattern: 'Chủ ngữ + 把 + Tân ngữ xác định + Động từ + Thành phần khác (了/着/bổ ngữ)',
    explanationVi:
      'Câu chữ 把 nhấn mạnh hành động đã tác động, xử lý làm thay đổi trạng thái hoặc vị trí của một đối tượng xác định.',
    notesVi:
      '3 quy tắc vàng: (1) Tân ngữ sau 把 phải xác định; (2) Sau động từ KHÔNG được đứng trơ trọi một mình mà phải có 了, bổ ngữ hoặc lặp động từ (Sai: 把空调关 → Đúng: 把空调关了); (3) Phó từ phủ định 没/别/不要 và động từ năng nguyện đứng TRƯỚC 把.',
    examples: [
      { hanzi: '别忘了把空调关了。', pinyin: 'Bié wàngle bǎ kōngtiáo guān le.', meaningVi: 'Đừng quên tắt điều hòa nhé.' },
      { hanzi: '我已经把今天的作业做完了。', pinyin: 'Wǒ yǐjīng bǎ jīntiān de zuòyè zuòwán le.', meaningVi: 'Tôi đã làm xong bài tập hôm nay rồi.' },
      { hanzi: '请你把房间打扫干净。', pinyin: 'Qǐng nǐ bǎ fángjiān dǎsǎo gānjìng.', meaningVi: 'Bạn vui lòng dọn dẹp phòng cho sạch sẽ.' },
    ],
  },
  {
    id: 'g-hsk3-08',
    level: 3,
    lesson: 12,
    title: 'Câu chữ 把 với bổ ngữ kết quả vị trí (在 / 到 / 给 / 成)',
    pattern: 'Chủ ngữ + 把 + O + Động từ + 在/到/给/成 + Vị trí / Người nhận / Kết quả',
    explanationVi:
      'Dùng khi hành động làm thay đổi vị trí của vật (放在, 搬到), chuyển giao cho người khác (送给, 借给) hoặc biến đổi thành dạng khác (翻译成).',
    notesVi:
      'Khi muốn nói "để cái gì ở đâu", tiếng Trung ưu tiên dùng câu chữ 把: 把书放在桌子上 (tự nhiên hơn nhiều so với 放书在桌子上).',
    examples: [
      { hanzi: '把重要的东西放在我这儿吧。', pinyin: 'Bǎ zhòngyào de dōngxi fàng zài wǒ zhèr ba.', meaningVi: 'Hãy để đồ quan trọng ở chỗ tôi đi.' },
      { hanzi: '我已经把礼物寄给妈妈了。', pinyin: 'Wǒ yǐjīng bǎ lǐwù jì gěi māma le.', meaningVi: 'Tôi đã gửi quà cho mẹ rồi.' },
      { hanzi: '请把这句话翻译成越南语。', pinyin: 'Qǐng bǎ zhè jù huà fānyì chéng Yuènányǔ.', meaningVi: 'Hãy dịch câu này sang tiếng Việt.' },
    ],
  },
  {
    id: 'g-hsk3-09',
    level: 3,
    lesson: 15,
    title: 'Cấu trúc 除了……以外，都 / 还 / 也……',
    pattern: '除了 + A (+ 以外)，Chủ ngữ + 都 / 还 / 也 + ...',
    explanationVi:
      'Có 2 nghĩa tùy phó từ đi sau: đi với 都 nghĩa là LOẠI TRỪ ("ngoài A ra thì tất cả đều..."); đi với 还 / 也 nghĩa là BỔ SUNG ("không những A mà còn...").',
    notesVi:
      'Chú ý phân biệt kỹ 都 (loại trừ A) và 还/也 (bao gồm cả A). Ví dụ: 除了周日都上班 (Chủ nhật nghỉ) vs 除了英语还会汉语 (biết cả 2 thứ tiếng).',
    examples: [
      { hanzi: '除了小王以外，大家都来了。', pinyin: 'Chúle Xiǎo Wáng yǐwài, dàjiā dōu lái le.', meaningVi: 'Ngoài Tiểu Vương ra, mọi người đều đã đến.' },
      { hanzi: '他除了会说汉语以外，还会说英语。', pinyin: 'Tā chúle huì shuō Hànyǔ yǐwài, hái huì shuō Yīngyǔ.', meaningVi: 'Ngoài tiếng Trung ra, anh ấy còn biết nói tiếng Anh.' },
    ],
  },
  {
    id: 'g-hsk3-10',
    level: 3,
    lesson: 16,
    title: 'Câu điều kiện 如果……就…… & 只要……就……',
    pattern: '如果 + Giả thiết，(Chủ ngữ) + 就 + Kết quả | 只要 + Điều kiện đủ，就 + Kết quả',
    explanationVi:
      '如果……就…… diễn đạt câu điều kiện giả thiết ("nếu ... thì ..."). 只要……就…… diễn đạt điều kiện đủ ("chỉ cần ... là sẽ ...").',
    notesVi:
      'Phó từ 就 luôn đứng SAU chủ ngữ của vế thứ hai (Đúng: 如果下雨，我就不去了; Sai: 如果下雨，就我不去了).',
    examples: [
      { hanzi: '如果你有空，就来我家玩儿吧。', pinyin: 'Rúguǒ nǐ yǒukòng, jiù lái wǒ jiā wánr ba.', meaningVi: 'Nếu bạn có thời gian rảnh thì đến nhà tôi chơi nhé.' },
      { hanzi: '只要每天坚持练习，汉语就会越来越好。', pinyin: 'Zhǐyào měitiān jiānchí liànxí, Hànyǔ jiù huì yuèláiyuè hǎo.', meaningVi: 'Chỉ cần kiên trì luyện tập mỗi ngày, tiếng Trung sẽ càng ngày càng giỏi.' },
    ],
  },
  {
    id: 'g-hsk3-11',
    level: 3,
    lesson: 16,
    title: 'Bổ ngữ mức độ cao: Tính từ / Động từ + 得 + Mệnh đề',
    pattern: 'Chủ ngữ + Tính từ / Động từ tâm lý + 得 + Kết quả / Mức độ',
    explanationVi:
      'Dùng trợ từ 得 nối một tính từ hoặc động từ tâm lý với cả một cụm từ/mệnh đề để nhấn mạnh mức độ cao đến nỗi dẫn đến một kết quả cụ thể ("... đến mức mà ...").',
    notesVi:
      'Rất sinh động trong giao tiếp hàng ngày, tương đương cấu trúc "... đến nỗi ..." trong tiếng Việt.',
    examples: [
      { hanzi: '我现在累得下了班就想睡觉。', pinyin: 'Wǒ xiànzài lèi de xiàle bān jiù xiǎng shuìjiào.', meaningVi: 'Bây giờ tôi mệt đến mức tan làm là chỉ muốn ngủ ngay.' },
      { hanzi: '听到这个好消息，她高兴得跳了起来。', pinyin: 'Tīngdào zhège hǎo xiāoxi, tā gāoxìng de tiàole qǐlái.', meaningVi: 'Nghe được tin vui này, cô ấy mừng đến mức nhảy cẫng lên.' },
    ],
  },
  {
    id: 'g-hsk3-12',
    level: 3,
    lesson: 20,
    title: 'Câu bị động với chữ 被 (Bèi)',
    pattern: 'Đối tượng chịu tác động + 被 (+ Tác nhân) + Động từ + Thành phần khác',
    explanationVi:
      'Dùng giới từ 被 (hoặc 叫 / 让 trong khẩu ngữ) để diễn đạt câu bị động. Khác với tiếng Anh, có thể lược bỏ tác nhân ngay sau 被 (nhưng với 叫/让 thì bắt buộc phải nêu tác nhân).',
    notesVi:
      'Giống câu chữ 把: (1) Sau động từ phải có thành phần khác (了, bổ ngữ...); (2) Phó từ phủ định 没 và động từ năng nguyện đứng TRƯỚC 被 (Đúng: 手机没被偷走).',
    examples: [
      { hanzi: '我的决定被他影响了。', pinyin: 'Wǒ de juédìng bèi tā yǐngxiǎng le.', meaningVi: 'Quyết định của tôi đã bị anh ấy ảnh hưởng rồi.' },
      { hanzi: '桌上的蛋糕被弟弟吃完了。', pinyin: 'Zhuō shàng de dàngāo bèi dìdi chīwán le.', meaningVi: 'Bánh ngọt trên bàn đã bị em trai ăn hết rồi.' },
      { hanzi: '问题已经被解决了。', pinyin: 'Wèntí yǐjīng bèi jiějué le.', meaningVi: 'Vấn đề đã được giải quyết rồi.' },
    ],
  },

  // ==================== HSK 4 (12 điểm ngữ pháp) ====================
  {
    id: 'g-hsk4-01',
    level: 4,
    lesson: 1,
    title: 'Câu tăng tiến 不仅……而且…… (Bùjǐn... érqiě...)',
    pattern: 'Chủ ngữ + 不仅 + A，而且 + B (hoặc 不仅 + S1 + A，而且 + S2 + B)',
    explanationVi:
      'Biểu thị quan hệ tăng tiến ("không những ... mà còn ..."), tương đương với 不但……而且……. Vế sau có thể dùng kèm 还 / 也.',
    notesVi:
      'Vị trí của 不仅 rất quan trọng: nếu 2 vế CÙNG chủ ngữ thì đặt chủ ngữ TRƯỚC 不仅 (他不仅聪明，而且努力); nếu KHÁC chủ ngữ thì đặt 不仅 ĐẦU câu (不仅我喜欢，连我妈妈也很喜欢).',
    examples: [
      { hanzi: '他不仅性格好，而且工作很认真。', pinyin: 'Tā bùjǐn xìnggé hǎo, érqiě gōngzuò hěn rènzhēn.', meaningVi: 'Anh ấy không những tính cách tốt mà làm việc còn rất chăm chỉ.' },
      { hanzi: '这个地方不仅风景美，而且空气很新鲜。', pinyin: 'Zhège dìfang bùjǐn fēngjǐng měi, érqiě kōngqì hěn xīnxiān.', meaningVi: 'Nơi này không chỉ phong cảnh đẹp mà không khí còn rất trong lành.' },
    ],
  },
  {
    id: 'g-hsk4-02',
    level: 4,
    lesson: 1,
    title: 'Câu giả thiết nhượng bộ 即使……也…… (Jíshǐ... yě...)',
    pattern: '即使 + Tình huống giả thiết / cực đoan，(Chủ ngữ) + 也 + Kết quả không đổi',
    explanationVi:
      'Thừa nhận một tình huống giả định (có thể chưa xảy ra hoặc ở mức cực đoan) nhưng khẳng định kết quả vẫn không thay đổi ("cho dù ... cũng ...").',
    notesVi:
      'Phân biệt với 虽然……但是…… (nói sự việc có thật đã/đang xảy ra), còn 即使……也…… dùng cho giả thiết và vế sau LUÔN đi với 也 (không dùng 但是).',
    examples: [
      { hanzi: '即使工作再忙，也要注意身体。', pinyin: 'Jíshǐ gōngzuò zài máng, yě yào zhùyì shēntǐ.', meaningVi: 'Cho dù công việc bận rộn đến mấy cũng phải chú ý sức khỏe.' },
      { hanzi: '即使遇到困难，我们也不会放弃。', pinyin: 'Jíshǐ yùdào kùnnan, wǒmen yě bú huì fàngqì.', meaningVi: 'Cho dù gặp khó khăn, chúng tôi cũng sẽ không bỏ cuộc.' },
    ],
  },
  {
    id: 'g-hsk4-03',
    level: 4,
    lesson: 2,
    title: 'Câu nhượng bộ thực tế 尽管……还是 / 但是…… (Jǐnguǎn...)',
    pattern: '尽管 + Thực tế khách quan，但是 / 可是 / 还是 + Kết quả trái ngược',
    explanationVi:
      'Thừa nhận một thực tế hiển nhiên, sau đó chuyển ngoặt sang kết quả ngược lại ("mặc dù ... nhưng vẫn ..."). Sắc thái trang trọng hơn 虽然 một chút.',
    notesVi:
      'Đừng nhầm với phó từ 尽管 (cứ tự nhiên, vd: 有问题尽管问). Khi là liên từ ở đầu vế câu, 尽管 luôn đi cùng 但是/却/还是 ở vế sau.',
    examples: [
      { hanzi: '尽管已经很晚了，他还是在继续加班。', pinyin: 'Jǐnguǎn yǐjīng hěn wǎn le, tā háishi zài jìxù jiābān.', meaningVi: 'Mặc dù đã rất muộn rồi, anh ấy vẫn đang tiếp tục tăng ca.' },
      { hanzi: '尽管我们好几年没见了，但是友谊一点儿也没变。', pinyin: 'Jǐnguǎn wǒmen hǎo jǐ nián méi jiàn le, dànshì yǒuyì yìdiǎnr yě méi biàn.', meaningVi: 'Mặc dù chúng tôi đã mấy năm không gặp nhau nhưng tình bạn chẳng hề thay đổi chút nào.' },
    ],
  },
  {
    id: 'g-hsk4-04',
    level: 4,
    lesson: 4,
    title: 'Bắt buộc 不得不 (Bùdébù) & Không kịp 来不及 (Láibují)',
    pattern: 'Chủ ngữ + 不得不 + Động từ | 来得及 / 来不及 (+ Động từ)',
    explanationVi:
      '不得不 (không thể không, đành phải) biểu thị sự bắt buộc do hoàn cảnh khách quan dù không muốn. 来不及 biểu thị không còn đủ thời gian để làm việc gì (ngược nghĩa là 来得及 - kịp).',
    notesVi:
      '不得不 là dạng phủ định hai lần mang nghĩa khẳng định mạnh ("đành phải"), sắc thái bị động hơn 必须 (phải).',
    examples: [
      { hanzi: '因为突然下大雨，我们不得不推迟比赛。', pinyin: 'Yīnwèi tūrán xià dàyǔ, wǒmen bùdébù tuīchí bǐsài.', meaningVi: 'Vì trời đột nhiên mưa lớn, chúng tôi đành phải hoãn cuộc thi.' },
      { hanzi: '快八点了，再不走就来不及了！', pinyin: 'Kuài bā diǎn le, zài bù zǒu jiù láibují le!', meaningVi: 'Sắp 8 giờ rồi, không đi ngay là không kịp đâu!' },
      { hanzi: '别着急，还有半个小时，来得及。', pinyin: 'Bié zháojí, hái yǒu bàn gè xiǎoshí, láidejí.', meaningVi: 'Đừng vội, vẫn còn nửa tiếng nữa, kịp mà.' },
    ],
  },
  {
    id: 'g-hsk4-05',
    level: 4,
    lesson: 6,
    title: 'Câu suy luận tiền đề 既然……就…… (Jìrán... jiù...)',
    pattern: '既然 + Sự thật đã biết，(Chủ ngữ) + 就 + Kết luận / Đề nghị',
    explanationVi:
      'Đưa ra một sự việc đã xảy ra hoặc đã là sự thật hiển nhiên làm tiền đề, rồi rút ra kết luận hoặc lời khuyên hợp lý ("đã ... thì ...").',
    notesVi:
      'Phân biệt với 因为……所以…… (giải thích nguyên nhân thuần túy). 既然……就…… mang sắc thái thuyết phục, khuyên nhủ hoặc suy luận logic từ điều ai cũng đã biết.',
    examples: [
      { hanzi: '既然你已经答应了，就应该按时完成。', pinyin: 'Jìrán nǐ yǐjīng dāying le, jiù yīnggāi ànshí wánchéng.', meaningVi: 'Đã lỡ đồng ý rồi thì bạn nên hoàn thành đúng hạn.' },
      { hanzi: '既然天气这么好，我们就出去散散步吧。', pinyin: 'Jìrán tiānqì zhème hǎo, wǒmen jiù chūqù sànsanbù ba.', meaningVi: 'Thời tiết đã đẹp thế này rồi thì chúng ta ra ngoài đi dạo đi.' },
    ],
  },
  {
    id: 'g-hsk4-06',
    level: 4,
    lesson: 8,
    title: 'Cấu trúc nhấn mạnh cực độ 连……都 / 也…… (Lián... dōu/yě...)',
    pattern: '(Chủ ngữ) + 连 + Thành phần nhấn mạnh + 都 / 也 + Vị ngữ',
    explanationVi:
      'Đưa một ví dụ cực đoan lên trước để nhấn mạnh ("ngay cả ... cũng ..."), ngụ ý những trường hợp khác thì đương nhiên càng như vậy.',
    notesVi:
      'Rất hay kết hợp với "一 + Lượng từ + Danh từ" trong câu phủ định (连一句话也没说 - đến một câu cũng chẳng nói).',
    examples: [
      { hanzi: '他忙得连午饭都忘了吃。', pinyin: 'Tā máng de lián wǔfàn dōu wàngle chī.', meaningVi: 'Anh ấy bận đến nỗi ngay cả bữa trưa cũng quên ăn.' },
      { hanzi: '这个问题太简单了，连小孩子都知道。', pinyin: 'Zhège wèntí tài jiǎndān le, lián xiǎo háizi dōu zhīdào.', meaningVi: 'Câu hỏi này quá đơn giản, ngay cả trẻ con cũng biết.' },
      { hanzi: '他走的时候连再见也没说。', pinyin: 'Tā zǒu de shíhou lián zàijiàn yě méi shuō.', meaningVi: 'Lúc đi anh ấy đến một lời tạm biệt cũng không nói.' },
    ],
  },
  {
    id: 'g-hsk4-07',
    level: 4,
    lesson: 11,
    title: 'Điều kiện không hạn chế 无论 / 不管……都……',
    pattern: '无论 / 不管 + [A 还是 B / Đại từ nghi vấn]，(Chủ ngữ) + 都 / 也 + Kết quả',
    explanationVi:
      'Diễn tả kết quả không hề thay đổi trong mọi hoàn cảnh hay lựa chọn ("bất kể / dù ... thì đều ..."). 无论 mang tính trang trọng hơn 不管.',
    notesVi:
      'Sau 无论 / 不管 BẮT BUỘC phải có thành phần lựa chọn (还是, 多么, 什么, 怎么, 谁, 哪儿), KHÔNG đi với một câu khẳng định đơn lẻ (Sai: 无论下雨我都去 → Đúng: 无论下不下雨我都去).',
    examples: [
      { hanzi: '无论是工作还是学习，都不能马虎。', pinyin: 'Wúlùn shì gōngzuò háishi xuéxí, dōu bù néng mǎhu.', meaningVi: 'Bất kể là làm việc hay học tập đều không được cẩu thả.' },
      { hanzi: '不管遇到什么困难，我都会支持你。', pinyin: 'Bùguǎn yùdào shénme kùnnan, wǒ dōu huì zhīchí nǐ.', meaningVi: 'Bất kể gặp phải khó khăn gì, tôi cũng đều sẽ ủng hộ bạn.' },
    ],
  },
  {
    id: 'g-hsk4-08',
    level: 4,
    lesson: 12,
    title: 'Giới từ 关于 (Guānyú) vs 对于 (Duìyú) & Phó từ 居然',
    pattern: '关于 + Phạm vi chủ đề | 对于 + Đối tượng thái độ | 居然 + Sự việc bất ngờ',
    explanationVi:
      '关于 ("về") chỉ phạm vi, chủ đề thảo luận và có thể làm định ngữ (关于历史的书). 对于 ("đối với") chỉ đối tượng của thái độ, quan điểm. 居然 ("không ngờ lại") bày tỏ sự ngạc nhiên trước điều nằm ngoài dự đoán.',
    notesVi:
      '关于 đứng trước chủ ngữ (đầu câu) hoặc làm định ngữ trước 的; 对于 có thể đứng trước hoặc sau chủ ngữ. Không dùng 对于 làm tiêu đề sách/bài báo.',
    examples: [
      { hanzi: '关于这件事，大家有不同的看法。', pinyin: 'Guānyú zhè jiàn shì, dàjiā yǒu bùtóng de kànfǎ.', meaningVi: 'Về việc này, mọi người có những cách nhìn khác nhau.' },
      { hanzi: '现在人们对于环境保护越来越重视了。', pinyin: 'Xiànzài rénmen duìyú huánjìng bǎohù yuèláiyuè zhòngshì le.', meaningVi: 'Hiện nay con người đối với việc bảo vệ môi trường ngày càng coi trọng.' },
      { hanzi: '他学汉语才半年，居然能看懂中文报纸了！', pinyin: 'Tā xué Hànyǔ cái bàn nián, jūrán néng kàndǒng Zhōngwén bàozhǐ le!', meaningVi: 'Anh ấy mới học tiếng Trung nửa năm mà không ngờ đã đọc hiểu được báo tiếng Trung rồi!' },
    ],
  },
  {
    id: 'g-hsk4-09',
    level: 4,
    lesson: 14,
    title: 'Xu hướng biến đổi 随着 (Suízhe) & Lấy làm chuẩn 以……为……',
    pattern: '随着 + Danh từ/Cụm động từ (biến đổi)，Mệnh đề kết quả | 以 + A + 为 + B',
    explanationVi:
      '随着 ("cùng với, theo sự...") dẫn ra một quá trình thay đổi làm tiền đề cho sự thay đổi tương ứng ở vế sau. 以……为…… ("lấy A làm B") dùng rất phổ biến trong văn viết và khẩu ngữ trang trọng.',
    notesVi:
      'Sau 随着 thường là danh từ trừu tượng hoặc cụm "Danh từ + 的 + Danh động từ" như 随着科技的发展, 随着时间的推移.',
    examples: [
      { hanzi: '随着科技的发展，人们的生活越来越方便。', pinyin: 'Suízhe kējì de fāzhǎn, rénmen de shēnghuó yuèláiyuè fāngbiàn.', meaningVi: 'Cùng với sự phát triển của khoa học công nghệ, cuộc sống con người ngày càng tiện lợi.' },
      { hanzi: '我们要以他为榜样，努力学习。', pinyin: 'Wǒmen yào yǐ tā wéi bǎngyàng, nǔlì xuéxí.', meaningVi: 'Chúng ta cần lấy anh ấy làm tấm gương, chăm chỉ học tập.' },
    ],
  },
  {
    id: 'g-hsk4-10',
    level: 4,
    lesson: 16,
    title: 'Câu hỏi tu từ với 难道……吗？ (Nándào... ma?)',
    pattern: '难道 + Câu khẳng định / phủ định + 吗？',
    explanationVi:
      'Dùng phó từ 难道 kết hợp trợ từ 吗 cuối câu để đặt câu hỏi tu từ nhằm nhấn mạnh ý ngược lại ("lẽ nào ... sao?"). Thường dùng để biểu thị sự ngạc nhiên, trách móc nhẹ hoặc khẳng định chắc chắn.',
    notesVi:
      'Chú ý logic đảo ngược: "难道你不知道吗？" (Lẽ nào bạn không biết sao?) = khẳng định "Bạn phải biết chứ!". "难道他会骗我吗？" = khẳng định "Anh ấy sẽ không lừa tôi đâu!".',
    examples: [
      { hanzi: '今天是周末，难道你还要去加班吗？', pinyin: 'Jīntiān shì zhōumò, nándào nǐ hái yào qù jiābān ma?', meaningVi: 'Hôm nay là cuối tuần, lẽ nào bạn vẫn phải đi tăng ca sao?' },
      { hanzi: '这么简单的问题，难道你也不懂吗？', pinyin: 'Zhème jiǎndān de wèntí, nándào nǐ yě bù dǒng ma?', meaningVi: 'Câu hỏi đơn giản thế này, lẽ nào bạn cũng không hiểu sao?' },
    ],
  },
  {
    id: 'g-hsk4-11',
    level: 4,
    lesson: 18,
    title: 'Phân biệt 原来 (Yuánlái) và 怪不得 (Guàibude)',
    pattern: '原来 + Sự thật vừa vỡ lẽ | 怪不得 + Kết quả (thảo nào)',
    explanationVi:
      '原来 (hóa ra là; vốn dĩ ban đầu) diễn tả việc chợt nhận ra sự thật trước đó chưa biết. 怪不得 (thảo nào, chả trách) dùng khi vừa biết nguyên nhân nên không còn thấy lạ trước một hiện tượng nữa.',
    notesVi:
      '原来 có 2 nghĩa: (1) Tính từ "ban đầu, vốn dĩ" (原来的计划); (2) Phó từ "hóa ra là" (原来是你啊!). Thường kết hợp thành cặp: 原来……，怪不得…….',
    examples: [
      { hanzi: '原来你们俩早就认识了！', pinyin: 'Yuánlái nǐmen liǎ zǎo jiù rènshi le!', meaningVi: 'Hóa ra hai bạn đã quen nhau từ lâu rồi!' },
      { hanzi: '外面下雪了，怪不得今天这么冷。', pinyin: 'Wàimiàn xiàxuě le, guàibude jīntiān zhème lěng.', meaningVi: 'Ngoài trời có tuyết rơi rồi, thảo nào hôm nay lạnh đến thế.' },
      { hanzi: '原来的计划已经改变了。', pinyin: 'Yuánlái de jìhuà yǐjīng gǎibiàn le.', meaningVi: 'Kế hoạch ban đầu đã thay đổi rồi.' },
    ],
  },
  {
    id: 'g-hsk4-12',
    level: 4,
    lesson: 20,
    title: 'Truy vấn đến cùng: 究竟 (Jiūjìng) vs 到底 (Dàodǐ)',
    pattern: 'Chủ ngữ + 究竟 / 到底 + Đại từ nghi vấn (怎么 / 什么 / 哪儿 / 为什么)？',
    explanationVi:
      'Cả 究竟 và 到底 đều dùng trong câu hỏi để truy vấn tới cùng, muốn biết rõ ngọn ngành ("rốt cuộc là..."). 到底 còn có thể làm động từ/bổ ngữ mang nghĩa "đến cuối cùng" (坚持到底), còn 究竟 thì không.',
    notesVi:
      'Trong câu hỏi có từ nghi vấn (什么, 为什么, 怎么), cả hai thường thay thế được cho nhau (究竟/到底是怎么回事？). 究竟 có sắc thái văn viết hơn, còn 到底 thân mật và đa dụng hơn.',
    examples: [
      { hanzi: '这件事情究竟是怎么回事？', pinyin: 'Zhè jiàn shìqing jiūjìng shì zěnme huí shì?', meaningVi: 'Chuyện này rốt cuộc là thế nào vậy?' },
      { hanzi: '你到底去不去参加聚会？', pinyin: 'Nǐ dàodǐ qù bú qù cānjiā jùhuì?', meaningVi: 'Rốt cuộc bạn có đi dự tiệc hay không?' },
      { hanzi: '无论做什么，只有坚持到底才会成功。', pinyin: 'Wúlùn zuò shénme, zhǐyǒu jiānchí dàodǐ cái huì chénggōng.', meaningVi: 'Dù làm việc gì, chỉ có kiên trì đến cùng mới thành công được.' },
    ],
  },

  // ==================== HSK 5 (6 điểm ngữ pháp) ====================
  {
    id: 'g-hsk5-01',
    level: 5,
    lesson: 1,
    title: 'So sánh lựa chọn: 与其……不如…… (Yǔqí... bùrú...)',
    pattern: '与其 + A，不如 + B',
    explanationVi:
      'Diễn đạt sự lựa chọn sau khi cân nhắc thiệt hơn: bỏ phương án A để chọn phương án B tốt hơn ("thay vì A, chi bằng / thà B còn hơn").',
    notesVi:
      'Vế sau 不如 mới là phương án người nói khuyến nghị. Thường kết hợp phó từ 还 / 倒 trước 不如 (不如还 / 倒不如).',
    examples: [
      { hanzi: '与其在这里抱怨，不如马上想办法解决。', pinyin: 'Yǔqí zài zhèlǐ bàoyuàn, bùrú mǎshàng xiǎng bànfǎ jiějué.', meaningVi: 'Thay vì ngồi đây phàn nàn, chi bằng lập tức nghĩ cách giải quyết.' },
      { hanzi: '与其买很多便宜的衣服，不如买一件质量好的。', pinyin: 'Yǔqí mǎi hěn duō piányi de yīfu, bùrú mǎi yí jiàn zhìliàng hǎo de.', meaningVi: 'Thay vì mua nhiều quần áo rẻ tiền, thà mua một chiếc chất lượng tốt còn hơn.' },
    ],
  },
  {
    id: 'g-hsk5-02',
    level: 5,
    lesson: 2,
    title: 'Điều kiện duy nhất: 除非……才 / 否则…… (Chúfēi... cái/fǒuzé...)',
    pattern: '除非 + Điều kiện duy nhất，才 + Kết quả | 除非 + A，否则 / 不然 + B',
    explanationVi:
      '除非 nhấn mạnh điều kiện duy nhất không thể thiếu ("trừ phi ... mới ...", hoặc "trừ phi A, nếu không thì B").',
    notesVi:
      'Đừng nhầm với 除了 (ngoài ra). 除非 đi với 才 nhấn mạnh điều kiện bắt buộc; đi với 否则/不然 nhấn mạnh hệ quả nếu không đạt điều kiện đó.',
    examples: [
      { hanzi: '除非你亲自去解释，否则他不会原谅你。', pinyin: 'Chúfēi nǐ qīnzì qù jiěshì, fǒuzé tā bú huì yuánliàng nǐ.', meaningVi: 'Trừ phi bạn đích thân đi giải thích, nếu không anh ấy sẽ không tha thứ cho bạn.' },
      { hanzi: '除非下大雪，不然比赛照常进行。', pinyin: 'Chúfēi xià dàxuě, bùrán bǐsài zhàocháng jìnxíng.', meaningVi: 'Trừ phi tuyết rơi rất lớn, nếu không trận đấu vẫn diễn ra như thường.' },
    ],
  },
  {
    id: 'g-hsk5-03',
    level: 5,
    lesson: 3,
    title: 'Nhượng bộ chủ động: 宁可……也…… (Nìngkě... yě...)',
    pattern: 'Chủ ngữ + 宁可 + A，也 + (不) B',
    explanationVi:
      'Thể hiện quyết tâm chọn phương án A (dù chịu thiệt thòi) chứ nhất quyết không chấp nhận B ("thà ... chứ quyết không ...").',
    notesVi:
      'Khác với 与其……不如…… (so sánh khách quan), 宁可……也…… thể hiện ý chí chủ quan mạnh mẽ, thường đi với 也不 ở vế sau.',
    examples: [
      { hanzi: '他宁可自己吃亏，也不愿意占别人的便宜。', pinyin: 'Tā nìngkě zìjǐ chīkuī, yě bú yuànyì zhàn biérén de piányi.', meaningVi: 'Anh ấy thà tự mình chịu thiệt chứ không muốn lợi dụng người khác.' },
      { hanzi: '我宁可多花一点儿时间，也要把报告写完美。', pinyin: 'Wǒ nìngkě duō huā yìdiǎnr shíjiān, yě yào bǎ bàogào xiě wánměi.', meaningVi: 'Tôi thà tốn thêm chút thời gian cũng phải viết bản báo cáo thật hoàn hảo.' },
    ],
  },
  {
    id: 'g-hsk5-04',
    level: 5,
    lesson: 4,
    title: 'Tác nhân & Căn cứ: 由 (Yóu) và 凭 (Píng)',
    pattern: 'Sự việc + 由 + Người phụ trách + Động từ | 凭 + Căn cứ / Chứng từ + Động từ',
    explanationVi:
      '由 dùng để chỉ người/bộ phận chịu trách nhiệm đảm nhiệm một việc ("do ai phụ trách") hoặc cấu thành từ đâu (由……组成). 凭 biểu thị dựa vào căn cứ, giấy tờ, kinh nghiệm hoặc thực lực ("dựa vào...").',
    notesVi:
      'Trong môi trường công sở và văn bản HSK 5, 由 rất thường dùng để phân công nhiệm vụ (这件事由我负责).',
    examples: [
      { hanzi: '这次会议由王经理主持。', pinyin: 'Zhè cì huìyì yóu Wáng jīnglǐ zhǔchí.', meaningVi: 'Cuộc họp lần này do Giám đốc Vương chủ trì.' },
      { hanzi: '请大家凭门票有序进入展厅。', pinyin: 'Qǐng dàjiā píng ménpiào yǒuxù jìnrù zhǎntīng.', meaningVi: 'Mời mọi người xuất trình vé (dựa vào vé) lần lượt vào phòng triển lãm.' },
    ],
  },
  {
    id: 'g-hsk5-05',
    level: 5,
    lesson: 5,
    title: 'Phản bác nhẹ & Chuyển ngoặt: 反而 (Fǎn’ér) và 倒是 (Dàoshi)',
    pattern: 'Tình huống / Nỗ lực，反而 + Kết quả ngược lại | A 倒是 + Đánh giá，只是/不过 + B',
    explanationVi:
      '反而 ("trái lại, ngược lại") nhấn mạnh kết quả đi ngược hoàn toàn với dự đoán. 倒是 ("kể ra thì, trái lại") dùng để thừa nhận một điểm bất ngờ hoặc nhượng bộ trước khi chuyển ý.',
    notesVi:
      '反而 luôn là phó từ đứng trước vị ngữ (không đứng đầu câu trước chủ ngữ khi chỉ có 1 vế).',
    examples: [
      { hanzi: '吃了药以后，他的病不但没好，反而更严重了。', pinyin: 'Chīle yào yǐhòu, tā de bìng búdàn méi hǎo, fǎn’ér gèng yánzhòng le.', meaningVi: 'Sau khi uống thuốc, bệnh của anh ấy không những không khỏi mà trái lại còn nặng hơn.' },
      { hanzi: '这件衣服样子倒是挺好看，就是价格贵了点儿。', pinyin: 'Zhè jiàn yīfu yàngzi dàoshi tǐng hǎokàn, jiùshì jiàgé guì le diǎnr.', meaningVi: 'Chiếc áo này kiểu dáng kể ra cũng khá đẹp, chỉ có giá là hơi đắt chút.' },
    ],
  },
  {
    id: 'g-hsk5-06',
    level: 5,
    lesson: 6,
    title: 'Kéo theo & Chắc chắn: 一旦……就…… (Yídàn... jiù...) & 难免 (Nánmiǎn)',
    pattern: '一旦 + Tình huống xảy ra，就 + Hệ quả | 难免 (+ 会) + Động từ / Tính từ',
    explanationVi:
      '一旦 ("một khi đã...") giả định một mốc sự việc xảy ra sẽ lập tức kéo theo hậu quả khó đảo ngược. 难免 ("khó tránh khỏi") diễn đạt điều gần như tất yếu xảy ra trong thực tế.',
    notesVi:
      '一旦 thường dùng với sự việc chưa xảy ra hoặc mang tính cảnh báo/cam kết lâu dài.',
    examples: [
      { hanzi: '一旦养成好习惯，学习效率就会大大提高。', pinyin: 'Yídàn yǎngchéng hǎo xíguàn, xuéxí xiàolǜ jiù huì dàdà tígāo.', meaningVi: 'Một khi đã hình thành thói quen tốt, hiệu suất học tập sẽ tăng lên rõ rệt.' },
      { hanzi: '刚开始学习一门新语言，难免会犯一些错误。', pinyin: 'Gāng kāishǐ xuéxí yì mén xīn yǔyán, nánmiǎn huì fàn yìxiē cuòwù.', meaningVi: 'Mới bắt đầu học một ngôn ngữ mới, khó tránh khỏi việc mắc vài sai sót.' },
    ],
  },

  // ==================== HSK 6 (6 điểm ngữ pháp) ====================
  {
    id: 'g-hsk6-01',
    level: 6,
    lesson: 1,
    title: 'Đề cập chuyện khác: 至于 (Zhìyú) & Xét về mặt: 就……而言',
    pattern: '至于 + Chủ đề phụ，…… | 就 + Đối tượng + 而言 / 来说，……',
    explanationVi:
      '至于 ("còn về phần...") chuyển sang bàn một vấn đề phụ liên quan đã nhắc trước đó. 就……而言 ("xét về mặt / đối với...") thu hẹp phạm vi đánh giá một cách trang trọng.',
    notesVi:
      'Phân biệt 至于 (chuyển chủ đề ở câu sau) với 以至于 (đến mức dẫn tới hậu quả).',
    examples: [
      { hanzi: '我负责收集资料，至于怎么汇报，咱们明天再商量。', pinyin: 'Wǒ fùzé shōují zīliào, zhìyú zěnme huìbào, zánmen míngtiān zài shāngliang.', meaningVi: 'Tôi phụ trách thu thập tài liệu, còn về việc báo cáo thế nào, mai chúng ta bàn tiếp.' },
      { hanzi: '就目前的市场形势而言，盲目扩张风险太大。', pinyin: 'Jiù mùqián de shìchǎng xíngshì éryán, mángmù kuòzhāng fēngxiǎn tài dà.', meaningVi: 'Xét về tình hình thị trường hiện tại, mở rộng mù quáng có rủi ro quá lớn.' },
    ],
  },
  {
    id: 'g-hsk6-02',
    level: 6,
    lesson: 2,
    title: 'Mức độ dẫn tới hệ quả: 以至于 (Yǐzhìyú) & 甚至于',
    pattern: 'Nguyên nhân / Trạng thái cực độ，以至于 + Kết quả bất ngờ / tiêu cực',
    explanationVi:
      '以至于 (hoặc 以致) nối nguyên nhân với hệ quả xảy ra do mức độ quá cao ("đến nỗi mà..."). Thường dùng trong văn viết và bài đọc HSK 6.',
    notesVi:
      '以致 hầu như chỉ dẫn ra kết quả KHÔNG mong muốn; còn 以至于 có thể dẫn ra kết quả trung tính hoặc tiêu cực.',
    examples: [
      { hanzi: '他工作太投入，以至于忘了吃晚饭。', pinyin: 'Tā gōngzuò tài tóurù, yǐzhìyú wàngle chī wǎnfàn.', meaningVi: 'Anh ấy làm việc quá nhập tâm, đến nỗi quên cả ăn tối.' },
      { hanzi: '雨下得太大，以至于多条道路严重积水。', pinyin: 'Yǔ xià de tài dà, yǐzhìyú duō tiáo dàolù yánzhòng jīshuǐ.', meaningVi: 'Mưa lớn đến mức nhiều tuyến đường bị ngập úng nghiêm trọng.' },
    ],
  },
  {
    id: 'g-hsk6-03',
    level: 6,
    lesson: 3,
    title: 'Chủ động phòng tránh: 以免 (Yǐmiǎn) và 免得 (Miǎnde)',
    pattern: 'Hành động phòng ngừa，以免 / 免得 + Hậu quả không mong muốn',
    explanationVi:
      'Cả hai đều có nghĩa "để tránh / kẻo mà", nối hành động phòng bị phía trước với tình huống xấu muốn né tránh phía sau.',
    notesVi:
      '以免 thiên về văn viết, thông báo trang trọng; 免得 tự nhiên trong khẩu ngữ hàng ngày. Không thêm 不 thừa sau 以免 khi bản thân vế sau đã là hậu quả xấu.',
    examples: [
      { hanzi: '出门前请检查好证件，以免耽误登机。', pinyin: 'Chūmén qián qǐng jiǎnchá hǎo zhèngjiàn, yǐmiǎn dānwu dēngjī.', meaningVi: 'Trước khi ra ngoài vui lòng kiểm tra kỹ giấy tờ để tránh lỡ giờ lên máy bay.' },
      { hanzi: '你把雨伞带上吧，免得下午淋雨感冒。', pinyin: 'Nǐ bǎ yǔsǎn dàishàng ba, miǎnde xiàwǔ línyǔ gǎnmào.', meaningVi: 'Bạn mang theo ô đi, kẻo chiều nay dính mưa lại bị cảm.' },
    ],
  },
  {
    id: 'g-hsk6-04',
    level: 6,
    lesson: 4,
    title: 'Đừng nói là… ngay cả…: 尚且……何况…… (Shàngqiě... hékuàng...)',
    pattern: 'A + 尚且 + X，何况 + B (+ 呢)？',
    explanationVi:
      'Dùng phép suy luận tăng tiến mạnh ("ngay cả A còn như vậy, huống hồ là B?"), thường kết thúc bằng câu hỏi tu từ với 呢.',
    notesVi:
      'A phải là đối tượng có điều kiện tốt hơn/cao hơn B (ví dụ: chuyên gia còn khó, huống hồ người mới học).',
    examples: [
      { hanzi: '大人尚且觉得累，何况一个六岁的孩子呢？', pinyin: 'Dàren shàngqiě juéde lèi, hékuàng yí gè liù suì de háizi ne?', meaningVi: 'Người lớn còn thấy mệt, huống hồ là một đứa trẻ sáu tuổi?' },
      { hanzi: '经验丰富的专家尚且需要反复核对，何况我们这些新手。', pinyin: 'Jīngyàn fēngfù de zhuānjiā shàngqiě xūyào fǎnfù héduì, hékuàng wǒmen zhèxiē xīnshǒu.', meaningVi: 'Chuyên gia giàu kinh nghiệm còn phải đối chiếu nhiều lần, huống chi những người mới như chúng ta.' },
    ],
  },
  {
    id: 'g-hsk6-05',
    level: 6,
    lesson: 5,
    title: 'Bắt buộc phải làm: 非……不可 (Fēi... bùkě)',
    pattern: 'Chủ ngữ + 非 + Động từ / Cụm động từ + 不可',
    explanationVi:
      'Phủ định hai lần nhấn mạnh quyết tâm sắt đá hoặc sự tất yếu không thể tránh ("nhất định phải...", "không ... không được").',
    notesVi:
      'Rất hay gặp trong khẩu ngữ giàu cảm xúc lẫn văn viết HSK 6. Phía sau 非 có thể là mục tiêu tích cực hoặc hệ quả chắc chắn xảy ra.',
    examples: [
      { hanzi: '这个难题我今天非解决不可！', pinyin: 'Zhège nántí wǒ jīntiān fēi jiějué bùkě!', meaningVi: 'Bài toán khó này hôm nay tôi nhất định phải giải quyết bằng được!' },
      { hanzi: '你这样天天熬夜，身体非垮不可。', pinyin: 'Nǐ zhèyàng tiāntiān áoyè, shēntǐ fēi kuǎ bùkě.', meaningVi: 'Bạn cứ thức khuya triền miên thế này, sức khỏe chắc chắn sẽ suy sụp.' },
    ],
  },
  {
    id: 'g-hsk6-06',
    level: 6,
    lesson: 6,
    title: 'Phủ định tuyệt đối: 丝毫 (Sīháo) & 毫无 (Háowú)',
    pattern: '丝毫 + 不 / 没 + Động từ / Tính từ | 毫无 + Danh từ trừu tượng',
    explanationVi:
      '丝毫 ("chút xíu nào") dùng trong câu phủ định để nhấn mạnh hoàn toàn không có. 毫无 ("hoàn toàn không có") kết hợp trực tiếp với danh từ 2 âm tiết (毫无办法, 毫无意义, 毫不犹豫).',
    notesVi:
      '丝毫 bắt buộc đi với phó từ phủ định 不/没; còn 毫无 bản thân đã chứa 无 (không có) nên không thêm 不 trước nó.',
    examples: [
      { hanzi: '面对突如其来的挑战，他丝毫没有慌张。', pinyin: 'Miànduì tūrúqílái de tiǎozhàn, tā sīháo méiyǒu huāngzhāng.', meaningVi: 'Đối mặt với thử thách bất ngờ ập đến, anh ấy không hề hoảng loạn chút nào.' },
      { hanzi: '这种毫无根据的猜测只会引起误会。', pinyin: 'Zhè zhǒng háowú gēnjù de cāicè zhǐ huì yǐnqǐ wùhuì.', meaningVi: 'Kiểu suy đoán hoàn toàn vô căn cứ này chỉ gây ra hiểu lầm mà thôi.' },
    ],
  },

  // ==================== HSK 7 (6 điểm ngữ pháp) ====================
  {
    id: 'g-hsk7-01',
    level: 7,
    lesson: 1,
    title: 'Thừa nhận nhưng nhấn mạnh: 固然……但 / 然而…… (Gùrán... dàn...)',
    pattern: 'A + 固然 + Nhận định đúng，但 / 然而 / 不过 + B',
    explanationVi:
      'Cấu trúc nghị luận học thuật đặc trưng của HSK 7–9: thừa nhận vế A là đúng, không thể phủ nhận ("tuy rằng / cố nhiên là..."), rồi nhấn mạnh trọng tâm thực sự ở vế B.',
    notesVi:
      'Sắc thái trang trọng, logic chặt chẽ hơn hẳn 虽然……但是……; cực kỳ hữu ích trong bài viết luận và thuyết trình chuyên sâu.',
    examples: [
      { hanzi: '天赋固然重要，但后天的努力才是决定成败的关键。', pinyin: 'Tiānfù gùrán zhòngyào, dàn hòutiān de nǔlì cái shì juédìng chéngbài de guānjiàn.', meaningVi: 'Thiên phú cố nhiên quan trọng, nhưng nỗ lực rèn luyện mới là yếu tố then chốt quyết định thành bại.' },
      { hanzi: '线上办公固然节省了通勤时间，然而也模糊了工作与生活的界限。', pinyin: 'Xiànshàng bàngōng gùrán jiéshěngle tōngqín shíjiān, rán’ér yě móhule gōngzuò yǔ shēnghuó de jièxiàn.', meaningVi: 'Làm việc trực tuyến cố nhiên tiết kiệm thời gian đi lại, song cũng làm mờ ranh giới giữa công việc và đời sống.' },
    ],
  },
  {
    id: 'g-hsk7-02',
    level: 7,
    lesson: 2,
    title: 'Căn cứ phân tích: 鉴于 (Jiànyú) & 基于 (Jīyú)',
    pattern: '鉴于 + Thực trạng / Lý do khách quan，Chủ ngữ + Biện pháp | 基于 + Nền tảng / Dữ liệu',
    explanationVi:
      '鉴于 ("xét thấy, căn cứ vào tình hình...") thường đặt ở đầu câu văn bản chính thức để nêu bối cảnh dẫn tới quyết định. 基于 ("dựa trên cơ sở...") nhấn mạnh nền tảng lý luận, dữ liệu hoặc nguyên tắc.',
    notesVi:
      '鉴于 thiên về lý do thực tế thúc đẩy hành động; 基于 thiên về nền tảng/cơ sở để xây dựng quan điểm hoặc mô hình.',
    examples: [
      { hanzi: '鉴于近期极端天气频发，组委会决定将活动延期举行。', pinyin: 'Jiànyú jìnqī jíduān tiānqì pínfā, zǔwěihuì juédìng jiāng huódòng yánqī jǔxíng.', meaningVi: 'Xét thấy thời tiết cực đoan xảy ra liên tiếp gần đây, ban tổ chức quyết định hoãn sự kiện.' },
      { hanzi: '这项政策是基于大量实地调研数据制定的。', pinyin: 'Zhè xiàng zhèngcè shì jīyú dàliàng shídì diàoyán shùjù zhìdìng de.', meaningVi: 'Chính sách này được xây dựng dựa trên lượng lớn dữ liệu khảo sát thực địa.' },
    ],
  },
  {
    id: 'g-hsk7-03',
    level: 7,
    lesson: 3,
    title: 'Phủ định khéo léo: 未必 (Wèibì) & 未免 (Wèimiǎn)',
    pattern: 'Chủ ngữ + 未必 + Vị ngữ | Chủ ngữ + 未免 + (太/有点儿) + Tính từ tiêu cực',
    explanationVi:
      '未必 ("chưa chắc đã") phủ định một cách mềm mỏng, tránh võ đoán. 未免 ("khó tránh khỏi có phần hơi...") biểu thị thái độ không đồng tình nhẹ nhàng khi thấy mức độ hơi quá đáng.',
    notesVi:
      '未免 thường đi kèm 太, 过于, 有些 trước tính từ (未免太草率了 - e là hơi qua loa rồi).',
    examples: [
      { hanzi: '价格最高的方案未必是最适合我们团队的。', pinyin: 'Jiàgé zuì gāo de fāng’àn wèibì shì zuì shìhé wǒmen tuánduì de.', meaningVi: 'Phương án đắt nhất chưa chắc đã là phương án phù hợp nhất với nhóm chúng ta.' },
      { hanzi: '只看表面现象就下结论，未免有些武断了。', pinyin: 'Zhǐ kàn biǎomiàn xiànxiàng jiù xià jiélùn, wèimiǎn yǒuxiē wǔduàn le.', meaningVi: 'Chỉ nhìn hiện tượng bề ngoài mà đã kết luận thì e rằng hơi võ đoán rồi.' },
    ],
  },
  {
    id: 'g-hsk7-04',
    level: 7,
    lesson: 4,
    title: 'Điều chỉnh cách diễn đạt: 与其说……倒不如说……',
    pattern: '与其说 + A，(倒)不如说 + B',
    explanationVi:
      'Cấu trúc biện luận tinh tế dùng để chỉnh lại cách nhìn/cách định nghĩa chính xác hơn ("thay vì nói là A, đúng hơn phải nói là B").',
    notesVi:
      'Thường dùng trong bình luận văn học, xã hội học và bài viết lập luận HSK 7–9.',
    examples: [
      { hanzi: '与其说这是一次商业合作，倒不如说是一场文化交流。', pinyin: 'Yǔqí shuō zhè shì yí cì shāngyè hézuò, dàobùrú shuō shì yì chǎng wénhuà jiāoliú.', meaningVi: 'Thay vì nói đây là một lần hợp tác thương mại, đúng hơn phải gọi là một cuộc giao lưu văn hóa.' },
      { hanzi: '与其说他运气好，不如说他早已做好了充分准备。', pinyin: 'Yǔqí shuō tā yùnqi hǎo, bùrú shuō tā zǎoyǐ zuòhǎole chōngfèn zhǔnbèi.', meaningVi: 'Thay vì nói anh ấy may mắn, chi bằng nói anh ấy đã chuẩn bị kỹ lưỡng từ lâu.' },
    ],
  },
  {
    id: 'g-hsk7-05',
    level: 7,
    lesson: 5,
    title: 'Nguyên nhân sâu xa: 归根结底 (Guīgēn-jiédǐ) & 之所以……是因为……',
    pattern: '之所以 + Kết quả，是因为 / 在于 + Nguyên nhân | 归根结底，……',
    explanationVi:
      '之所以……是因为…… đảo kết quả lên trước để nhấn mạnh nguyên nhân cốt lõi. 归根结底 ("xét đến cùng / quy cho cùng") dùng để chốt lại bản chất vấn đề sau khi phân tích.',
    notesVi:
      'Vế sau 之所以 là KẾT QUẢ (không phải nguyên nhân!), và vế sau 是因为 / 在于 mới là NGUYÊN NHÂN.',
    examples: [
      { hanzi: '这个项目之所以能够提前交付，是因为团队协作非常高效。', pinyin: 'Zhège xiàngmù zhīsuǒyǐ nénggòu tíqián jiāofù, shì yīnwèi tuánduì xiézuò fēicháng gāoxiào.', meaningVi: 'Dự án này sở dĩ bàn giao được trước hạn là nhờ sự phối hợp cực kỳ hiệu quả của cả nhóm.' },
      { hanzi: '归根结底，语言学习离不开长期的积累和实践。', pinyin: 'Guīgēn-jiédǐ, yǔyán xuéxí líbukāi chángqī de jīlěi hé shíjiàn.', meaningVi: 'Xét đến cùng, việc học ngoại ngữ không thể tách rời sự tích lũy và thực hành lâu dài.' },
    ],
  },
  {
    id: 'g-hsk7-06',
    level: 7,
    lesson: 6,
    title: 'Giới hạn mục đích & Phạm vi: 以便 (Yǐbiàn) và 以……为…… (văn viết)',
    pattern: 'Hành động，以便 + Mục đích thuận tiện | 以 + Tiêu chuẩn/Trung tâm + 为 + Danh từ',
    explanationVi:
      '以便 ("để tiện cho việc...") nối hành động với mục đích thực tiễn ở văn viết, trang trọng hơn 为了. 以……为…… mở rộng thành nhiều khung cố định như 以人为本, 以……为基础, 以……为前提.',
    notesVi:
      '以便 chỉ đứng ở đầu vế thứ hai (không đặt ở đầu câu như 为了).',
    examples: [
      { hanzi: '请提前提交演讲提纲，以便主办方统一排版印刷。', pinyin: 'Qǐng tíqián tíjiāo yǎnjiǎng tígāng, yǐbiàn zhǔbànfāng tǒngyī páibǎn yìnshuā.', meaningVi: 'Vui lòng nộp đề cương bài phát biểu trước để ban tổ chức tiện dàn trang và in ấn thống nhất.' },
      { hanzi: '现代城市规划应当以居民的实际需求为核心。', pinyin: 'Xiàndài chéngshì guīhuà yīngdāng yǐ jūmín de shíjì xūqiú wéi héxīn.', meaningVi: 'Quy hoạch đô thị hiện đại cần lấy nhu cầu thực tế của cư dân làm cốt lõi.' },
    ],
  },

  // ==================== HSK 8 (6 điểm ngữ pháp) ====================
  {
    id: 'g-hsk8-01',
    level: 8,
    lesson: 1,
    title: 'Biện luận chặt chẽ: 诚然……但是…… (Chéngrán... dànshì...)',
    pattern: '诚然，Mệnh đề thừa nhận；但是 / 然而，Mệnh đề phản biện',
    explanationVi:
      '诚然 ("quả thực là, đúng là") dùng trong văn nghị luận cao cấp để thừa nhận một sự thật khách quan rồi lập tức đưa ra góc nhìn phản biện sâu sắc hơn.',
    notesVi:
      'Gần nghĩa với 固然 nhưng 诚然 thường đứng độc lập đầu câu kèm dấu phẩy (诚然，……), mang âm hưởng trang trọng, học thuật.',
    examples: [
      { hanzi: '诚然，人工智能大幅提升了生产力；然而，它也带来了新的伦理课题。', pinyin: 'Chéngrán, réngōng zhìnéng dàfú tíshēngle shēngchǎnlì; rán’ér, tā yě dàiláile xīn de lúnlǐ kètí.', meaningVi: 'Quả thực, trí tuệ nhân tạo đã nâng cao mạnh mẽ năng suất; song nó cũng đặt ra nhiều bài toán đạo đức mới.' },
      { hanzi: '诚然这项改革短期内面临阻力，但从长远来看势在必行。', pinyin: 'Chéngrán zhè xiàng gǎigé duǎnqī nèi miànlín zǔlì, dàn cóng chángyuǎn lái kàn shìzàibìxíng.', meaningVi: 'Đúng là cải cách này gặp lực cản trong ngắn hạn, nhưng xét về lâu dài lại là điều tất yếu.' },
    ],
  },
  {
    id: 'g-hsk8-02',
    level: 8,
    lesson: 2,
    title: 'Đảo ngược suy nghĩ: 殊不知 (Shūbùzhī) & 岂料 (Qǐliào)',
    pattern: 'Suy nghĩ/Hành động tưởng là đúng，殊不知 + Sự thật trái ngược hoàn toàn',
    explanationVi:
      '殊不知 ("nào ngờ đâu, nào có biết đâu") dùng để vạch ra sự thật đối lập mà chủ thể hoàn toàn không hay biết, tạo sắc thái bình luận sắc sảo.',
    notesVi:
      'Thường đi ngay sau vế miêu tả nhận thức chủ quan (人们总以为……，殊不知……).',
    examples: [
      { hanzi: '许多人以为熬夜赶工能提高效率，殊不知长期睡眠不足反而得不偿失。', pinyin: 'Xǔduō rén yǐwéi áoyè gǎngōng néng tígāo xiàolǜ, shūbùzhī chángqī shuìmián bùzú fǎn’ér débùchángshī.', meaningVi: 'Nhiều người tưởng thức đêm chạy việc sẽ tăng hiệu suất, nào ngờ thiếu ngủ kéo dài lại lợi bất cập hại.' },
      { hanzi: '他表面上显得漫不经心，殊不知私下里早已研究了无数遍。', pinyin: 'Tā biǎomiàn shàng xiǎnde mànbùjīngxīn, shūbùzhī sīxià lǐ zǎoyǐ yánjiūle wúshù biàn.', meaningVi: 'Bề ngoài anh ấy tỏ ra hờ hững, nào có ai biết phía sau anh đã nghiên cứu vô số lần.' },
    ],
  },
  {
    id: 'g-hsk8-03',
    level: 8,
    lesson: 3,
    title: 'Đẩy mạnh lập luận: 况且 (Kuàngqiě) & 更何况 (Gèng hékuàng)',
    pattern: 'Lý do 1，况且 + Lý do 2 bổ sung mạnh hơn | A còn..., 更何况 B',
    explanationVi:
      '况且 ("huống chi, vả lại") bổ sung thêm một lý do thuyết phục nữa cho kết luận trước đó. 更何况 đẩy lập luận lên mức cao hơn nữa bằng phép so sánh tăng bậc.',
    notesVi:
      'Khác với 而且 (chỉ liệt kê thêm tính chất), 况且 luôn dùng để củng cố LÝ DO cho một quyết định hoặc nhận định.',
    examples: [
      { hanzi: '今天天气这么恶劣，况且路途遥远，我们还是改期出发吧。', pinyin: 'Jīntiān tiānqì zhème èliè, kuàngqiě lùtú yáoyuǎn, wǒmen háishi gǎiqī chūfā ba.', meaningVi: 'Thời tiết hôm nay khắc nghiệt như vậy, vả lại đường sá xa xôi, chúng ta đổi ngày xuất phát thôi.' },
      { hanzi: '连本地人都容易在古城里迷路，更何况初次来访的游客呢。', pinyin: 'Lián běndìrén dōu róngyì zài gǔchéng lǐ mílù, gèng hékuàng chūcì láifǎng de yóukè ne.', meaningVi: 'Ngay cả người bản địa còn dễ lạc trong cổ thành, huống hồ du khách lần đầu ghé thăm.' },
    ],
  },
  {
    id: 'g-hsk8-04',
    level: 8,
    lesson: 4,
    title: 'Phủ định biện chứng: 并非 (Bìngfēi) & 无非 (Wúfēi)',
    pattern: 'Chủ ngữ + 并非 + A，而是 + B | Chủ ngữ + 无非(是) + Thực chất đơn giản',
    explanationVi:
      '并非 ("hoàn toàn không phải là") mang sắc thái trang trọng hơn 并不是, thường đi cùng 而是 để làm rõ bản chất. 无非 ("chẳng qua chỉ là") thu gọn vấn đề phức tạp về bản chất cốt lõi.',
    notesVi:
      'Trong văn nghị luận HSK 8–9, cặp "并非……而是……" giúp lập luận sắc nét và chuẩn văn phong học thuật.',
    examples: [
      { hanzi: '真正的优雅并非源于昂贵的服饰，而是来自内心的从容。', pinyin: 'Zhēnzhèng de yōuyǎ bìngfēi yuányú ángguì de fúshì, érshì láizì nèixīn de cóngróng.', meaningVi: 'Sự thanh lịch đích thực không hề bắt nguồn từ trang phục đắt đỏ, mà đến từ sự điềm tĩnh nội tâm.' },
      { hanzi: '他提出这些建议，无非是希望项目能够顺利落地。', pinyin: 'Tā tíchū zhèxiē jiànyì, wúfēi shì xīwàng xiàngmù nénggòu shùnlì luòdì.', meaningVi: 'Anh ấy đưa ra những kiến nghị này chẳng qua là mong dự án triển khai thuận lợi.' },
    ],
  },
  {
    id: 'g-hsk8-05',
    level: 8,
    lesson: 5,
    title: 'Điều kiện giả định trang trọng: 倘若 / 假使……则……',
    pattern: '倘若 / 假使 + Giả thiết，则 / 便 + Kết quả suy ra',
    explanationVi:
      'Cặp liên từ văn viết cổ điển pha hiện đại ("nếu như / giả sử ... thì sẽ ..."), dùng rất nhiều trong văn bản pháp lý, kinh tế, báo chí và đề đọc hiểu HSK 8–9.',
    notesVi:
      '则 (tắc - thì) đóng vai trò tương đương 就 nhưng có sắc thái khách quan, chuẩn mực học thuật.',
    examples: [
      { hanzi: '倘若缺乏有效的监管机制，市场秩序便难以维持。', pinyin: 'Tǎngruò quēfá yǒuxiào de jiānguǎn jīzhì, shìchǎng zhìxù biàn nányǐ wéichí.', meaningVi: 'Nếu thiếu cơ chế giám sát hữu hiệu thì trật tự thị trường sẽ khó lòng duy trì.' },
      { hanzi: '假使双方在关键条款上达成一致，协议则可于下周签署。', pinyin: 'Jiǎshǐ shuāngfāng zài guānjiàn tiáokuǎn shàng dáchéng yízhì, xiéyì zé kě yú xiàzhōu qiānshǔ.', meaningVi: 'Giả sử hai bên đạt đồng thuận về các điều khoản then chốt thì thỏa thuận có thể ký kết vào tuần tới.' },
    ],
  },
  {
    id: 'g-hsk8-06',
    level: 8,
    lesson: 6,
    title: 'Không thể tách rời & Tương hỗ: 相辅相成 & 密不可分',
    pattern: 'A 与 B + 密不可分 / 相辅相成 | 离不开……的支撑',
    explanationVi:
      'Các khung vị ngữ thành ngữ 4 chữ dùng để khái quát mối quan hệ tương hỗ hai chiều trong văn viết chuyên sâu: 相辅相成 (bổ trợ lẫn nhau cùng phát triển), 密不可分 (gắn bó mật thiết không thể tách rời).',
    notesVi:
      'Khi dùng 密不可分 hoặc 相辅相成, chủ ngữ thường là cặp hai khái niệm nối bằng 与 hoặc 和.',
    examples: [
      { hanzi: '经济发展与生态保护并非对立，而是相辅相成的。', pinyin: 'Jīngjì fāzhǎn yǔ shēngtài bǎohù bìngfēi duìlì, érshì xiāngfǔ-xiāngchéng de.', meaningVi: 'Phát triển kinh tế và bảo vệ sinh thái không hề đối lập, mà bổ trợ lẫn nhau cùng phát triển.' },
      { hanzi: '语言与文化历来密不可分，学好外语必须理解其文化底蕴。', pinyin: 'Yǔyán yǔ wénhuà lìlái mìbùkěfēn, xuéhǎo wàiyǔ bìxū lǐjiě qí wénhuà dǐyùn.', meaningVi: 'Ngôn ngữ và văn hóa xưa nay gắn bó mật thiết, muốn giỏi ngoại ngữ tất yếu phải hiểu chiều sâu văn hóa.' },
    ],
  },

  // ==================== HSK 9 (6 điểm ngữ pháp) ====================
  {
    id: 'g-hsk9-01',
    level: 9,
    lesson: 1,
    title: 'Câu hỏi tu từ văn ngôn hiện đại: 岂非 / 岂不……乎 / 吗？',
    pattern: '岂非 / 岂不是 + Nhận định hiển nhiên (+ 吗)？ | 岂能 + Động từ？',
    explanationVi:
      'Cấu trúc tu từ cao cấp mang âm hưởng văn ngôn tinh luyện ("há chẳng phải là ... sao?", "lẽ nào có thể ... sao?"), mạnh và cô đọng hơn 难道.',
    notesVi:
      'Thường xuất hiện trong xã luận, phê bình văn hóa, diễn văn và đề thi đọc–viết HSK 9.',
    examples: [
      { hanzi: '若因一时挫折便放弃理想，岂非前功尽弃？', pinyin: 'Ruò yīn yìshí cuòzhé biàn fàngqì lǐxiǎng, qǐfēi qiángōng-jìnqì?', meaningVi: 'Nếu vì một chút trắc trở nhất thời mà từ bỏ lý tưởng, há chẳng phải công sức trước nay đổ sông đổ biển sao?' },
      { hanzi: '如此珍贵的文化遗产，我们岂能袖手旁观？', pinyin: 'Rúcǐ zhēnguì de wénhuà yíchǎn, wǒmen qǐnéng xiùshǒu-pángguān?', meaningVi: 'Di sản văn hóa quý giá nhường ấy, chúng ta lẽ nào có thể khoanh tay đứng nhìn?' },
    ],
  },
  {
    id: 'g-hsk9-02',
    level: 9,
    lesson: 2,
    title: 'Tương phản hai mặt: 抑或 (Yìhuò) & 抑扬转折 (然则 / 反之)',
    pattern: '是 A，抑或 B？ | A……；反之，B……',
    explanationVi:
      '抑或 ("hay là, hoặc giả là") dùng trong câu hỏi lựa chọn học thuật/triết luận thay cho 还是. 反之 ("ngược lại") chuyển nhanh sang kịch bản đối lập trong lập luận hai chiều.',
    notesVi:
      '抑或 mang sắc thái trang trọng cao, không dùng trong hội thoại mua bán đời thường.',
    examples: [
      { hanzi: '技术进步究竟解放了人类，抑或制造了新的焦虑？', pinyin: 'Jìshù jìnbù jiūjìng jiěfàngle rénlèi, yìhuò zhìzàole xīn de jiāolǜ?', meaningVi: 'Tiến bộ công nghệ rốt cuộc đã giải phóng con người, hay là tạo ra những nỗi lo âu mới?' },
      { hanzi: '若制度透明公正，公众信任便会增强；反之，则易滋生质疑。', pinyin: 'Ruò zhìdù tòumíng gōngzhèng, gōngzhòng xìnrèn biàn huì zēngqiáng; fǎnzhī, zé yì zīshēng zhìyí.', meaningVi: 'Nếu thể chế minh bạch công bằng, niềm tin công chúng sẽ tăng cao; ngược lại sẽ dễ nảy sinh hoài nghi.' },
    ],
  },
  {
    id: 'g-hsk9-03',
    level: 9,
    lesson: 3,
    title: 'Giả thiết nhượng bộ văn viết: 纵然 / 纵使……亦 / 也……',
    pattern: '纵然 / 纵使 + Tình huống cực đoan，亦 / 仍 / 也 + Ý chí / Kết quả',
    explanationVi:
      'Bậc văn viết trang trọng nhất của 即使……也…… ("dẫu cho ... cũng vẫn..."), thường kết hợp 亦 (cũng) hoặc 仍 (vẫn) trong văn chính luận và văn chương.',
    notesVi:
      'Chú ý sự đồng bộ văn phong: khi đã dùng 纵然/纵使 thì vế sau nên dùng từ trang trọng (亦, 仍, 毫不动摇) thay vì khẩu ngữ.',
    examples: [
      { hanzi: '纵然前路荆棘密布，探索者亦未曾停下脚步。', pinyin: 'Zòngrán qiánlù jīngjí mìbù, tànsuǒzhě yì wèicéng tíngxià jiǎobù.', meaningVi: 'Dẫu cho con đường phía trước đầy chông gai, người khai phá cũng chưa từng dừng bước.' },
      { hanzi: '纵使时代变迁，诚信依然是立身处世之本。', pinyin: 'Zòngshǐ shídài biànqiān, chéngxìn yīrán shì lìshēn-chǔshì zhī běn.', meaningVi: 'Dẫu cho thời đại đổi thay, chữ tín vẫn luôn là gốc rễ để lập thân xử thế.' },
    ],
  },
  {
    id: 'g-hsk9-04',
    level: 9,
    lesson: 4,
    title: 'Cấu trúc bị động văn viết: 为……所…… (Wéi... suǒ...)',
    pattern: 'Chủ ngữ + 为 + Tác nhân + 所 + Động từ (2 âm tiết)',
    explanationVi:
      'Khung bị động trang trọng kế thừa từ văn ngôn ("bị / được ... bởi ..."), rất phổ biến trong báo chí, luận văn và sách chuyên khảo HSK 9.',
    notesVi:
      'Trong cấu trúc này 为 đọc thanh 2 (wéi), KHÔNG đọc wèi. Sau 所 thường là động từ song âm tiết trang trọng (理解, 接受, 取代, 铭记).',
    examples: [
      { hanzi: '他的学术见解逐渐为国际同行所认可。', pinyin: 'Tā de xuéshù jiànjiě zhújiàn wéi guójì tóngháng suǒ rènkě.', meaningVi: 'Những kiến giải học thuật của ông dần được giới đồng nghiệp quốc tế công nhận.' },
      { hanzi: '真正经典的艺术作品不会被时间所淹没，反而历久弥新。', pinyin: 'Zhēnzhèng jīngdiǎn de yìshù zuòpǐn bú huì bèi shíjiān suǒ yānmò, fǎn’ér lìjiǔ-míxīn.', meaningVi: 'Những tác phẩm nghệ thuật kinh điển đích thực sẽ không bị thời gian vùi lấp, mà càng lâu càng mới mẻ.' },
    ],
  },
  {
    id: 'g-hsk9-05',
    level: 9,
    lesson: 5,
    title: 'Mối quan hệ tất yếu: 势必 (Shìbì) & 毋庸置疑 (Wúyōng-zhìyí)',
    pattern: 'Nguyên nhân / Xu thế，势必 + Hệ quả tất yếu | 毋庸置疑，Mệnh đề khẳng định',
    explanationVi:
      '势必 ("tất yếu sẽ, chắc chắn sẽ") dự báo kết quả theo quy luật khách quan. 毋庸置疑 ("không còn nghi ngờ gì nữa") khẳng định luận điểm chắc chắn trong bài bình luận chuyên sâu.',
    notesVi:
      '势必 luôn đứng trước động từ/cụm động từ dự báo xu hướng tương lai (势必引发, 势必推动).',
    examples: [
      { hanzi: '新能源技术的突破势必深刻重塑全球产业格局。', pinyin: 'Xīn néngyuán jìshù de tūpò shìbì shēnkè chóngsù quánqiú chǎnyè géjú.', meaningVi: 'Đột phá về công nghệ năng lượng mới tất yếu sẽ tái định hình sâu sắc cục diện công nghiệp toàn cầu.' },
      { hanzi: '毋庸置疑，跨学科融合已成为当代科研的重要趋势。', pinyin: 'Wúyōng-zhìyí, kuà xuékē rónghé yǐ chéngwéi dāngdài kēyán de zhòngyào qūshì.', meaningVi: 'Không còn nghi ngờ gì nữa, sự giao thoa liên ngành đã trở thành xu thế trọng yếu của nghiên cứu khoa học đương đại.' },
    ],
  },
  {
    id: 'g-hsk9-06',
    level: 9,
    lesson: 6,
    title: 'Cấu trúc sở hữu & Chuẩn mực văn ngôn: 之 (Zhī) và 乃 (Nǎi)',
    pattern: 'Định ngữ + 之 + Trung tâm ngữ | A + 乃 + B (chính là)',
    explanationVi:
      'Trong văn viết trình độ HSK 9, 之 thường thay 的 trong cụm 4 chữ hoặc văn phong học thuật (成功之道, 当务之急, 言下之意); 乃 thay 是 để nhấn mạnh định nghĩa mang tính triết lý/kết luận.',
    notesVi:
      'Chỉ dùng 之 và 乃 trong cụm cố định hoặc văn phong trang trọng; tránh lạm dụng trong giao tiếp đời thường.',
    examples: [
      { hanzi: '解决核心技术瓶颈乃是当前企业的当务之急。', pinyin: 'Jiějué héxīn jìshù píngjǐng nǎi shì dāngqián qǐyè de dāngwù-zhījí.', meaningVi: 'Tháo gỡ điểm nghẽn công nghệ lõi chính là nhiệm vụ cấp bách hàng đầu của doanh nghiệp hiện nay.' },
      { hanzi: '听懂对方的言下之意，往往比记住字面内容更重要。', pinyin: 'Tīngdǒng duìfāng de yánxià-zhīyì, wǎngwǎng bǐ jìzhù zìmiàn nèiróng gèng zhòngyào.', meaningVi: 'Hiểu được hàm ý đằng sau lời nói của đối phương thường quan trọng hơn việc ghi nhớ nghĩa đen.' },
    ],
  },
];

export function getGrammarByLevel(level: HskLevel): GrammarPoint[] {
  return GRAMMAR_POINTS.filter((g) => g.level === level);
}
