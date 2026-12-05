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
];

export function getGrammarByLevel(level: HskLevel): GrammarPoint[] {
  return GRAMMAR_POINTS.filter((g) => g.level === level);
}
