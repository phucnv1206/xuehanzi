import type { SpecialWordNote } from '../types';

export const SPECIAL_NOTES: Record<string, SpecialWordNote> = {
  // ==================== 46 CHỮ ĐA ÂM (多音字) HSK 1–4 ====================
  好: {
    key: '好',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 好 (hǎo / hào)',
    readings: [
      {
        pinyin: 'hǎo',
        meaningVi: 'tốt, khỏe, đẹp, xong (tính từ / bổ ngữ)',
        examples: ['你好 (nǐ hǎo - xin chào)', '好吃 (hǎochī - ngon)', '准备好 (zhǔnbèihǎo - chuẩn bị xong)'],
      },
      {
        pinyin: 'hào',
        meaningVi: 'thích, ham, hiếu (động từ)',
        examples: ['爱好 (àihào - sở thích)', '好奇 (hàoqí - tò mò)', '好学 (hàoxué - hiếu học)'],
      },
    ],
    tipVi: 'Thanh 3 (hǎo) là "tốt/đẹp" (phổ biến nhất); thanh 4 (hào) là "ham thích" (âm Hán-Việt: HIẾU).',
  },
  长: {
    key: '长',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 长 (cháng / zhǎng)',
    readings: [
      {
        pinyin: 'cháng',
        meaningVi: 'dài, lâu dài; sở trường (Hán-Việt: TRƯỜNG)',
        examples: ['很长 (hěn cháng - rất dài)', '长城 (Chángchéng - Trường Thành)', '长期 (chángqī - dài hạn)'],
      },
      {
        pinyin: 'zhǎng',
        meaningVi: 'lớn lên, mọc; trưởng, đứng đầu (Hán-Việt: TRƯỞNG)',
        examples: ['长大 (zhǎngdà - lớn lên)', '校长 (xiàozhǎng - hiệu trưởng)', '成长 (chéngzhǎng - trưởng thành)'],
      },
    ],
    tipVi: 'Nhớ bằng Hán-Việt: TRƯỜNG (dài) → cháng; TRƯỞNG (lớn lên / chức trưởng) → zhǎng.',
  },
  还: {
    key: '还',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 还 (hái / huán)',
    readings: [
      {
        pinyin: 'hái',
        meaningVi: 'vẫn, còn, hơn nữa (phó từ)',
        examples: ['还是 (háishi - hay là / vẫn)', '还有 (háiyǒu - còn có)', '还可以 (hái kěyǐ - cũng tạm được)'],
      },
      {
        pinyin: 'huán',
        meaningVi: 'trả lại, hoàn lại (động từ — Hán-Việt: HOÀN)',
        examples: ['还书 (huánshū - trả sách)', '还钱 (huánqián - trả tiền)', '归还 (guīhuán - hoàn trả)'],
      },
    ],
    tipVi: 'Làm phó từ "vẫn/còn" đọc hái; làm động từ "trả lại" (hoàn trả) đọc huán.',
  },
  重: {
    key: '重',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 重 (zhòng / chóng)',
    readings: [
      {
        pinyin: 'zhòng',
        meaningVi: 'nặng, quan trọng, nghiêm trọng (Hán-Việt: TRỌNG)',
        examples: ['重要 (zhòngyào - quan trọng)', '严重 (yánzhòng - nghiêm trọng)', '体重 (tǐzhòng - cân nặng)'],
      },
      {
        pinyin: 'chóng',
        meaningVi: 'lặp lại, lại lần nữa (Hán-Việt: TRÙNG)',
        examples: ['重新 (chóngxīn - làm lại từ đầu)', '重复 (chóngfù - lặp lại)', '重来 (chónglái - làm lại)'],
      },
    ],
    tipVi: 'TRỌNG (nặng/quan trọng) đọc zhòng; TRÙNG (lặp lại) đọc chóng.',
  },
  行: {
    key: '行',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 行 (xíng / háng)',
    readings: [
      {
        pinyin: 'xíng',
        meaningVi: 'đi, lưu hành; được, ổn (Hán-Việt: HÀNH)',
        examples: ['行李 (xíngli - hành lý)', '旅行 (lǚxíng - du lịch)', '不行 (bùxíng - không được)'],
      },
      {
        pinyin: 'háng',
        meaningVi: 'hàng, dãy; ngành nghề; ngân hàng (Hán-Việt: HÀNG)',
        examples: ['银行 (yínháng - ngân hàng)', '行业 (hángyè - ngành nghề)', '一行字 (yì háng zì - một dòng chữ)'],
      },
    ],
    tipVi: 'HÀNH (di chuyển/ổn) → xíng; HÀNG (ngân hàng, ngành hàng, hàng lối) → háng.',
  },
  乐: {
    key: '乐',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 乐 (lè / yuè)',
    readings: [
      {
        pinyin: 'lè',
        meaningVi: 'vui vẻ, hạnh phúc (Hán-Việt: LẠC)',
        examples: ['快乐 (kuàilè - vui vẻ)', '可乐 (kělè - coca)', '乐观 (lèguān - lạc quan)'],
      },
      {
        pinyin: 'yuè',
        meaningVi: 'âm nhạc, nhạc cụ (Hán-Việt: NHẠC)',
        examples: ['音乐 (yīnyuè - âm nhạc)', '乐器 (yuèqì - nhạc cụ)', '乐队 (yuèduì - ban nhạc)'],
      },
    ],
    tipVi: 'Vui (LẠC) đọc lè; Âm nhạc (NHẠC) đọc yuè.',
  },
  得: {
    key: '得',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 得 (de / dé / děi)',
    readings: [
      {
        pinyin: 'de',
        meaningVi: 'trợ từ kết cấu nối bổ ngữ trạng thái / khả năng',
        examples: ['跑得很快 (pǎo de hěn kuài - chạy rất nhanh)', '听得懂 (tīng de dǒng - nghe hiểu được)'],
      },
      {
        pinyin: 'dé',
        meaningVi: 'được, đạt được, nhận được (Hán-Việt: ĐẮC)',
        examples: ['得到 (dédào - nhận được)', '觉得 (juéde - cảm thấy)', '值得 (zhídé - đáng giá)'],
      },
      {
        pinyin: 'děi',
        meaningVi: 'phải, cần phải (động từ năng nguyện khẩu ngữ)',
        examples: ['我得走了 (wǒ děi zǒu le - tôi phải đi rồi)', '你得多休息 (nǐ děi duō xiūxi - bạn phải nghỉ nhiều hơn)'],
      },
    ],
    tipVi: 'Sau động từ nối bổ ngữ → de; mang nghĩa "đạt được" → dé; mang nghĩa "phải" → děi.',
  },
  觉: {
    key: '觉',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 觉 (jué / jiào)',
    readings: [
      {
        pinyin: 'jué',
        meaningVi: 'cảm thấy, giác ngộ, nhận ra (Hán-Việt: GIÁC)',
        examples: ['觉得 (juéde - cảm thấy)', '感觉 (gǎnjué - cảm giác)', '自觉 (zìjué - tự giác)'],
      },
      {
        pinyin: 'jiào',
        meaningVi: 'giấc ngủ (chỉ dùng trong 睡觉 và cụm về ngủ)',
        examples: ['睡觉 (shuìjiào - ngủ)', '午觉 (wǔjiào - giấc ngủ trưa)', '睡一觉 (shuì yí jiào - ngủ một giấc)'],
      },
    ],
    tipVi: 'Cứ liên quan đến "ngủ" thì đọc jiào; còn lại "cảm giác/cảm thấy" đọc jué.',
  },
  为: {
    key: '为',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 为 (wèi / wéi)',
    readings: [
      {
        pinyin: 'wèi',
        meaningVi: 'vì, cho, để (giới từ chỉ mục đích/nguyên nhân)',
        examples: ['为什么 (wèishénme - tại sao)', '为了 (wèile - để mà)', '因为 (yīnwèi - bởi vì)'],
      },
      {
        pinyin: 'wéi',
        meaningVi: 'làm, trở thành, cho rằng (động từ — Hán-Việt: VI)',
        examples: ['认为 (rènwéi - cho rằng)', '成为 (chéngwéi - trở thành)', '以…为… (yǐ... wéi... - lấy... làm...)'],
      },
    ],
    tipVi: 'Thanh 4 (wèi) là "vì/để"; thanh 2 (wéi) là "làm/trở thành/cho rằng".',
  },
  只: {
    key: '只',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 只 (zhǐ / zhī)',
    readings: [
      {
        pinyin: 'zhǐ',
        meaningVi: 'chỉ, chỉ có (phó từ — Hán-Việt: CHỈ)',
        examples: ['只有 (zhǐyǒu - chỉ có)', '只要 (zhǐyào - chỉ cần)', '只好 (zhǐhǎo - đành phải)'],
      },
      {
        pinyin: 'zhī',
        meaningVi: 'con, chiếc (lượng từ cho động vật, vật đi đôi)',
        examples: ['一只猫 (yì zhī māo - một con mèo)', '一只手 (yì zhī shǒu - một bàn tay)', '两只鞋 (liǎng zhī xié - hai chiếc giày)'],
      },
    ],
    tipVi: 'Phó từ "chỉ" đọc thanh 3 (zhǐ); lượng từ "con/chiếc" đọc thanh 1 (zhī).',
  },
  分: {
    key: '分',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 分 (fēn / fèn)',
    readings: [
      {
        pinyin: 'fēn',
        meaningVi: 'chia, tách; phút; điểm số (động từ / lượng từ)',
        examples: ['分钟 (fēnzhōng - phút)', '分数 (fēnshù - điểm số)', '分开 (fēnkāi - tách ra)'],
      },
      {
        pinyin: 'fèn',
        meaningVi: 'thành phần, phần việc, thân phận (Hán-Việt: PHẬN)',
        examples: ['部分 (bùfen - bộ phận)', '身份 (shēnfèn - thân phận)', '水分 (shuǐfèn - độ ẩm)'],
      },
    ],
    tipVi: 'Động từ "chia" & đơn vị "phút/điểm" đọc fēn; danh từ "thành phần/phận" đọc fèn.',
  },
  干: {
    key: '干',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 干 (gān / gàn)',
    readings: [
      {
        pinyin: 'gān',
        meaningVi: 'khô, sạch sẽ, cạn (tính từ — Hán-Việt: CAN)',
        examples: ['干净 (gānjìng - sạch sẽ)', '干杯 (gānbēi - cạn ly)', '饼干 (bǐnggān - bánh quy)'],
      },
      {
        pinyin: 'gàn',
        meaningVi: 'làm, làm việc; thân cây (động từ — Hán-Việt: CÁN)',
        examples: ['干什么 (gàn shénme - làm gì thế)', '干活儿 (gànhuór - làm việc)', '能干 (nénggàn - tháo vát)'],
      },
    ],
    tipVi: 'Thanh 1 (gān) là "khô/sạch/cạn"; thanh 4 (gàn) là hành động "làm việc".',
  },
  发: {
    key: '发',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 发 (fā / fà)',
    readings: [
      {
        pinyin: 'fā',
        meaningVi: 'gửi, phát ra, xảy ra, phát triển (Hán-Việt: PHÁT)',
        examples: ['发现 (fāxiàn - phát hiện)', '发生 (fāshēng - xảy ra)', '发烧 (fāshāo - bị sốt)'],
      },
      {
        pinyin: 'fà',
        meaningVi: 'tóc (Hán-Việt: PHÁT trong lý phát)',
        examples: ['头发 (tóufa - mái tóc)', '理发 (lǐfà - cắt tóc)', '白发 (báifà - tóc bạc)'],
      },
    ],
    tipVi: 'Chỉ có nghĩa "tóc" mới đọc fà (头发 đọc thanh nhẹ tóufa); mọi nghĩa động từ phát/gửi đọc fā.',
  },
  少: {
    key: '少',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 少 (shǎo / shào)',
    readings: [
      {
        pinyin: 'shǎo',
        meaningVi: 'ít, thiếu (tính từ — Hán-Việt: THIỂU)',
        examples: ['多少 (duōshao - bao nhiêu)', '不少 (bùshǎo - không ít)', '缺少 (quēshǎo - thiếu hụt)'],
      },
      {
        pinyin: 'shào',
        meaningVi: 'trẻ tuổi, thiếu niên (Hán-Việt: THIẾU)',
        examples: ['少年 (shàonián - thiếu niên)', '少女 (shàonǚ - thiếu nữ)', '老少 (lǎoshào - già trẻ)'],
      },
    ],
    tipVi: 'THIỂU (ít) → thanh 3 shǎo; THIẾU (trẻ tuổi) → thanh 4 shào.',
  },
  都: {
    key: '都',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 都 (dōu / dū)',
    readings: [
      {
        pinyin: 'dōu',
        meaningVi: 'đều, tất cả; thậm chí, đã (phó từ)',
        examples: ['都是 (dōu shì - đều là)', '大家都很高兴 (mọi người đều rất vui)', '都八点了 (đã 8 giờ rồi)'],
      },
      {
        pinyin: 'dū',
        meaningVi: 'thủ đô, đô thị (danh từ — Hán-Việt: ĐÔ)',
        examples: ['首都 (shǒudū - thủ đô)', '都市 (dūshì - đô thị)', '成都 (Chéngdū - Thành Đô)'],
      },
    ],
    tipVi: 'Phó từ "đều" đọc dōu (95% gặp ở HSK 1–4); danh từ "thủ đô" đọc dū.',
  },
  和: {
    key: '和',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 和 (hé / huo)',
    readings: [
      {
        pinyin: 'hé',
        meaningVi: 'và, cùng với; hòa bình, hòa hợp (Hán-Việt: HÒA)',
        examples: ['我和你 (wǒ hé nǐ - tôi và bạn)', '和平 (hépíng - hòa bình)', '温和 (wēnhé - ôn hòa)'],
      },
      {
        pinyin: 'huo',
        meaningVi: 'ấm áp (trong từ 暖和, đọc thanh nhẹ)',
        examples: ['暖和 (nuǎnhuo - ấm áp)', '搅和 (jiǎohuo - khuấy trộn)'],
      },
    ],
    tipVi: 'Bình thường đọc hé ("và / hòa"), riêng trong từ HSK 4 暖和 (ấm áp) đọc nuǎnhuo!',
  },
  会: {
    key: '会',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 会 (huì / kuài)',
    readings: [
      {
        pinyin: 'huì',
        meaningVi: 'biết, sẽ; cuộc họp, hội nghị (Hán-Việt: HỘI)',
        examples: ['会说汉语 (huì shuō Hànyǔ - biết nói tiếng Trung)', '开会 (kāihuì - họp)', '机会 (jīhuì - cơ hội)'],
      },
      {
        pinyin: 'kuài',
        meaningVi: 'kế toán, tính toán sổ sách (trong 会计)',
        examples: ['会计 (kuàijì - kế toán)', '财会 (cáikuài - tài chính kế toán)'],
      },
    ],
    tipVi: 'Gặp từ 会计 (kế toán) phải đọc kuàijì (không đọc huìjì); các trường hợp khác đều đọc huì.',
  },
  着: {
    key: '着',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 着 (zhe / zháo / zhuó)',
    readings: [
      {
        pinyin: 'zhe',
        meaningVi: 'trợ từ động thái biểu thị trạng thái duy trì',
        examples: ['门开着呢 (mén kāizhe ne - cửa đang mở)', '笑着说 (xiàozhe shuō - cười nói)'],
      },
      {
        pinyin: 'zháo',
        meaningVi: 'chạm tới, bắt lửa, lo lắng; bổ ngữ kết quả',
        examples: ['着急 (zháojí - sốt ruột)', '睡着 (shuìzháo - ngủ thiếp đi)', '找着了 (zhǎozháo le - tìm thấy rồi)'],
      },
      {
        pinyin: 'zhuó',
        meaningVi: 'mặc, đặt vào, chú trọng (văn viết)',
        examples: ['着重 (zhuózhòng - chú trọng)', '穿着 (chuānzhuó - cách ăn mặc)'],
      },
    ],
    tipVi: 'Trợ từ sau động từ → zhe; trong 着急/睡着 → zháo; từ trang trọng 穿着/着重 → zhuó.',
  },
  地: {
    key: '地',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 地 (dì / de)',
    readings: [
      {
        pinyin: 'dì',
        meaningVi: 'đất, địa điểm, mặt đất (danh từ — Hán-Việt: ĐỊA)',
        examples: ['地方 (dìfang - nơi chốn)', '地图 (dìtú - bản đồ)', '地球 (dìqiú - Trái Đất)'],
      },
      {
        pinyin: 'de',
        meaningVi: 'trợ từ kết cấu nối trạng ngữ với động từ',
        examples: ['认真地学习 (rènzhēn de xuéxí - học tập chăm chỉ)', '高兴地笑了 (gāoxìng de xiào le - vui vẻ mỉm cười)'],
      },
    ],
    tipVi: 'Danh từ "đất/địa" đọc dì; đứng giữa tính từ và động từ làm trợ từ trạng ngữ đọc de.',
  },
  看: {
    key: '看',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 看 (kàn / kān)',
    readings: [
      {
        pinyin: 'kàn',
        meaningVi: 'nhìn, xem, đọc, thăm khám (động từ)',
        examples: ['看书 (kànshū - đọc sách)', '看病 (kànbìng - khám bệnh)', '看法 (kànfǎ - cách nhìn)'],
      },
      {
        pinyin: 'kān',
        meaningVi: 'trông coi, canh giữ, chăm nom',
        examples: ['看门 (kānmén - gác cổng)', '看家 (kānjiā - trông nhà)', '看护 (kānhù - chăm sóc)'],
      },
    ],
    tipVi: 'Thanh 4 (kàn) là "nhìn/xem/thăm"; thanh 1 (kān) là "canh gác/trông giữ".',
  },
  教: {
    key: '教',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 教 (jiāo / jiào)',
    readings: [
      {
        pinyin: 'jiāo',
        meaningVi: 'dạy, truyền thụ kiến thức (động từ trực tiếp)',
        examples: ['教汉语 (jiāo Hànyǔ - dạy tiếng Trung)', '教书 (jiāoshū - dạy học)'],
      },
      {
        pinyin: 'jiào',
        meaningVi: 'giáo dục, phòng học, giáo sư (Hán-Việt: GIÁO)',
        examples: ['教室 (jiàoshì - lớp học)', '教育 (jiàoyù - giáo dục)', '教授 (jiàoshòu - giáo sư)'],
      },
    ],
    tipVi: 'Động từ đơn "dạy ai/môn gì" đọc thanh 1 (jiāo); từ ghép Hán-Việt (giáo dục, giáo sư, giáo thất) đọc thanh 4 (jiào).',
  },
  便: {
    key: '便',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 便 (biàn / pián)',
    readings: [
      {
        pinyin: 'biàn',
        meaningVi: 'tiện lợi, thuận tiện (Hán-Việt: TIỆN)',
        examples: ['方便 (fāngbiàn - thuận tiện)', '顺便 (shùnbiàn - nhân tiện)', '随便 (suíbiàn - tùy ý)'],
      },
      {
        pinyin: 'pián',
        meaningVi: 'rẻ (chỉ dùng trong 便宜)',
        examples: ['便宜 (piányi - rẻ)', '占便宜 (zhàn piányi - chiếm lợi nhỏ)'],
      },
    ],
    tipVi: 'Chỉ khi đi cùng 宜 tạo thành 便宜 (rẻ) mới đọc piányi; tất cả các từ khác đều đọc biàn.',
  },
  差: {
    key: '差',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 差 (chà / chā / chāi)',
    readings: [
      {
        pinyin: 'chà',
        meaningVi: 'kém, thiếu, xấp xỉ',
        examples: ['差不多 (chàbuduō - xấp xỉ)', '差十分八点 (8 giờ kém 10)', '成绩很差 (thành tích rất kém)'],
      },
      {
        pinyin: 'chā',
        meaningVi: 'chênh lệch, sai biệt (Hán-Việt: SAI)',
        examples: ['差别 (chābié - sự khác biệt)', '时差 (shíchā - chênh lệch múi giờ)', '差距 (chājù - khoảng cách)'],
      },
      {
        pinyin: 'chāi',
        meaningVi: 'công tác, sai phái',
        examples: ['出差 (chūchāi - đi công tác)'],
      },
    ],
    tipVi: 'Kém/xấp xỉ → chà; danh từ "chênh lệch" → chā; đi công tác (出差) → chāi!',
  },
  假: {
    key: '假',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 假 (jiǎ / jià)',
    readings: [
      {
        pinyin: 'jiǎ',
        meaningVi: 'giả, không thật; giả sử (Hán-Việt: GIẢ)',
        examples: ['真假 (zhēnjiǎ - thật giả)', '假话 (jiǎhuà - lời nói dối)', '假如 (jiǎrú - giả sử)'],
      },
      {
        pinyin: 'jià',
        meaningVi: 'kỳ nghỉ, ngày nghỉ (Hán-Việt: GIÁ)',
        examples: ['放假 (fàngjià - được nghỉ)', '请假 (qǐngjià - xin nghỉ phép)', '暑假 (shǔjià - nghỉ hè)'],
      },
    ],
    tipVi: 'Thanh 3 (jiǎ) là "giả dối"; thanh 4 (jià) là "nghỉ phép/kỳ nghỉ".',
  },
  空: {
    key: '空',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 空 (kōng / kòng)',
    readings: [
      {
        pinyin: 'kōng',
        meaningVi: 'bầu trời, không trung, trống rỗng (Hán-Việt: KHÔNG)',
        examples: ['空气 (kōngqì - không khí)', '空调 (kōngtiáo - điều hòa)', '天空 (tiānkōng - bầu trời)'],
      },
      {
        pinyin: 'kòng',
        meaningVi: 'thời gian rảnh, chỗ trống',
        examples: ['有空 (yǒukòng - có thời gian rảnh)', '抽空 (chōukòng - tranh thủ lúc rảnh)', '空位 (kòngwèi - chỗ trống)'],
      },
    ],
    tipVi: 'Không gian/trống rỗng → thanh 1 kōng; rảnh rỗi/khoảng trống → thanh 4 kòng.',
  },
  数: {
    key: '数',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 数 (shù / shǔ)',
    readings: [
      {
        pinyin: 'shù',
        meaningVi: 'con số, số lượng, toán học (danh từ — Hán-Việt: SỐ)',
        examples: ['数学 (shùxué - toán học)', '数字 (shùzì - chữ số)', '数量 (shùliàng - số lượng)'],
      },
      {
        pinyin: 'shǔ',
        meaningVi: 'đếm, tính đếm (động từ)',
        examples: ['数钱 (shǔqián - đếm tiền)', '数一数 (shǔ yì shǔ - đếm thử xem)'],
      },
    ],
    tipVi: 'Danh từ "con số" đọc thanh 4 (shù); động từ "đếm" đọc thanh 3 (shǔ).',
  },
  兴: {
    key: '兴',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 兴 (xìng / xīng)',
    readings: [
      {
        pinyin: 'xìng',
        meaningVi: 'hứng thú, vui vẻ (Hán-Việt: HỨNG)',
        examples: ['高兴 (gāoxìng - vui mừng)', '兴趣 (xìngqù - hứng thú)', '扫兴 (sǎoxìng - cụt hứng)'],
      },
      {
        pinyin: 'xīng',
        meaningVi: 'hưng thịnh, phấn khích (Hán-Việt: HƯNG)',
        examples: ['兴奋 (xīngfèn - hưng phấn)', '复兴 (fùxīng - phục hưng)'],
      },
    ],
    tipVi: 'Chú ý: 高兴/兴趣 đọc thanh 4 (xìng), nhưng 兴奋 (hưng phấn) phải đọc thanh 1 (xīngfèn)!',
  },
  应: {
    key: '应',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 应 (yīng / yìng)',
    readings: [
      {
        pinyin: 'yīng',
        meaningVi: 'nên, phải, xứng đáng (Hán-Việt: ƯNG)',
        examples: ['应该 (yīnggāi - nên)', '应当 (yīngdāng - nên)'],
      },
      {
        pinyin: 'yìng',
        meaningVi: 'đáp lại, thích nghi, ứng tuyển (Hán-Việt: ỨNG)',
        examples: ['适应 (shìyìng - thích nghi)', '应聘 (yìngpìn - ứng tuyển)', '答应 (dāying - đồng ý)'],
      },
    ],
    tipVi: '"Nên làm" (应该) đọc thanh 1 yīng; "ứng phó/thích ứng/ứng tuyển" đọc thanh 4 yìng.',
  },
  倒: {
    key: '倒',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 倒 (dǎo / dào)',
    readings: [
      {
        pinyin: 'dǎo',
        meaningVi: 'ngã, đổ xuống, phá sản',
        examples: ['摔倒 (shuāidǎo - ngã nhào)', '倒闭 (dǎobì - phá sản)', '打倒 (dǎdǎo - đánh đổ)'],
      },
      {
        pinyin: 'dào',
        meaningVi: 'rót, đổ nước; ngược lại, lùi xe; trái lại',
        examples: ['倒茶 (dàochá - rót trà)', '倒垃圾 (dào lājī - đổ rác)', '倒车 (dàochē - lùi xe)'],
      },
    ],
    tipVi: 'Tự ngã/đổ ngang → thanh 3 dǎo; chủ động rót/đổ ngược → thanh 4 dào.',
  },
  难: {
    key: '难',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 难 (nán / nàn)',
    readings: [
      {
        pinyin: 'nán',
        meaningVi: 'khó khăn, khó chịu (tính từ)',
        examples: ['困难 (kùnnan - khó khăn)', '难过 (nánguò - buồn bã)', '难道 (nándào - lẽ nào)'],
      },
      {
        pinyin: 'nàn',
        meaningVi: 'tai họa, hoạn nạn (danh từ — Hán-Việt: NẠN)',
        examples: ['灾难 (zāinàn - thảm họa)', '遇难 (yùnàn - gặp nạn)', '难民 (nànmín - người tị nạn)'],
      },
    ],
    tipVi: 'Tính từ "khó" đọc thanh 2 (nán); danh từ "tai nạn/hoạn nạn" đọc thanh 4 (nàn).',
  },
  担: {
    key: '担',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 担 (dān / dàn)',
    readings: [
      {
        pinyin: 'dān',
        meaningVi: 'gánh vác, lo lắng (động từ — Hán-Việt: ĐẢM)',
        examples: ['担心 (dānxīn - lo lắng)', '承担 (chéngdān - gánh vác)', '担任 (dānrèn - đảm nhiệm)'],
      },
      {
        pinyin: 'dàn',
        meaningVi: 'gánh nặng, quang gánh (danh từ)',
        examples: ['负担 (fùdān/fùdàn - gánh nặng)', '重担 (zhòngdàn - trọng trách)'],
      },
    ],
    tipVi: 'Động từ "lo lắng/đảm nhiệm" đọc thanh 1 (dān); danh từ "gánh nặng" đọc thanh 4 (dàn).',
  },
  传: {
    key: '传',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 传 (chuán / zhuàn)',
    readings: [
      {
        pinyin: 'chuán',
        meaningVi: 'truyền lại, truyền đạt, lan truyền (Hán-Việt: TRUYỀN)',
        examples: ['传统 (chuántǒng - truyền thống)', '传染 (chuánrǎn - lây nhiễm)', '上传 (shàngchuán - tải lên)'],
      },
      {
        pinyin: 'zhuàn',
        meaningVi: 'tiểu sử, truyện ký (Hán-Việt: TRUYỆN)',
        examples: ['自传 (zìzhuàn - tự truyện)', '传记 (zhuànjì - tiểu sử)'],
      },
    ],
    tipVi: 'TRUYỀN (truyền thống/truyền tải) → chuán; TRUYỆN (tự truyện/tiểu sử) → zhuàn.',
  },
  种: {
    key: '种',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 种 (zhǒng / zhòng)',
    readings: [
      {
        pinyin: 'zhǒng',
        meaningVi: 'loại, giống, hạt giống (lượng từ / danh từ)',
        examples: ['一种水果 (yì zhǒng shuǐguǒ - một loại hoa quả)', '各种 (gèzhǒng - các loại)', '种子 (zhǒngzi - hạt giống)'],
      },
      {
        pinyin: 'zhòng',
        meaningVi: 'trồng trọt, gieo trồng (động từ)',
        examples: ['种树 (zhòngshù - trồng cây)', '种花 (zhònghuā - trồng hoa)', '种菜 (zhòngcài - trồng rau)'],
      },
    ],
    tipVi: 'Lượng từ/danh từ "loại/hạt giống" đọc thanh 3 (zhǒng); động từ "trồng cây" đọc thanh 4 (zhòng).',
  },
  划: {
    key: '划',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 划 (huà / huá)',
    readings: [
      {
        pinyin: 'huà',
        meaningVi: 'vạch ra, lên kế hoạch, phân chia (Hán-Việt: HOẠCH)',
        examples: ['计划 (jìhuà - kế hoạch)', '规划 (guīhuà - quy hoạch)', '划分 (huàfēn - phân chia)'],
      },
      {
        pinyin: 'huá',
        meaningVi: 'chèo thuyền; quẹt, rạch; có lợi/đáng giá',
        examples: ['划船 (huáchuán - chèo thuyền)', '划算 (huásuàn - hời, đáng tiền)'],
      },
    ],
    tipVi: 'Kế hoạch (HOẠCH) → thanh 4 huà; chèo thuyền / hời (划船, 划算) → thanh 2 huá.',
  },
  省: {
    key: '省',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 省 (shěng / xǐng)',
    readings: [
      {
        pinyin: 'shěng',
        meaningVi: 'tỉnh (hành chính); tiết kiệm, tỉnh lược',
        examples: ['省钱 (shěngqián - tiết kiệm tiền)', '广东省 (tỉnh Quảng Đông)', '节省 (jiéshěng - tiết kiệm)'],
      },
      {
        pinyin: 'xǐng',
        meaningVi: 'tự kiểm điểm, tỉnh ngộ (Hán-Việt: TỈNH)',
        examples: ['反省 (fǎnxǐng - tự kiểm điểm)', '省悟 (xǐngwù - tỉnh ngộ)'],
      },
    ],
    tipVi: 'Tỉnh thành & tiết kiệm đọc shěng; tự kiểm điểm (phản tỉnh) đọc xǐng.',
  },
  弹: {
    key: '弹',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 弹 (tán / dàn)',
    readings: [
      {
        pinyin: 'tán',
        meaningVi: 'đánh đàn, gảy, bật nảy (động từ)',
        examples: ['弹钢琴 (tán gāngqín - chơi piano)', '弹吉他 (tán jítā - chơi guitar)', '弹性 (tánxìng - tính đàn hồi)'],
      },
      {
        pinyin: 'dàn',
        meaningVi: 'viên đạn, bom (danh từ — Hán-Việt: ĐẠN)',
        examples: ['子弹 (zǐdàn - viên đạn)', '炸弹 (zhàdàn - quả bom)'],
      },
    ],
    tipVi: 'Động từ "chơi đàn/đàn hồi" → tán; danh từ "đạn/bom" → dàn.',
  },
  降: {
    key: '降',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 降 (jiàng / xiáng)',
    readings: [
      {
        pinyin: 'jiàng',
        meaningVi: 'hạ xuống, giảm xuống, rơi xuống (Hán-Việt: GIÁNG)',
        examples: ['降低 (jiàngdī - hạ thấp)', '降落 (jiàngluò - hạ cánh)', '下降 (xiàjiàng - giảm xuống)'],
      },
      {
        pinyin: 'xiáng',
        meaningVi: 'đầu hàng, khuất phục (Hán-Việt: HÀNG)',
        examples: ['投降 (tóuxiáng - đầu hàng)', '降服 (xiángfú - hàng phục)'],
      },
    ],
    tipVi: 'GIÁNG (giảm/hạ cánh) → jiàng; HÀNG (đầu hàng) → xiáng.',
  },
  调: {
    key: '调',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 调 (tiáo / diào)',
    readings: [
      {
        pinyin: 'tiáo',
        meaningVi: 'điều chỉnh, hòa hợp, pha chế (Hán-Việt: ĐIỀU)',
        examples: ['空调 (kōngtiáo - điều hòa)', '调整 (tiáozhěng - điều chỉnh)', '协调 (xiétiáo - phối hợp)'],
      },
      {
        pinyin: 'diào',
        meaningVi: 'điều tra, điều động; thanh điệu, giai điệu (Hán-Việt: ĐIỆU)',
        examples: ['调查 (diàochá - điều tra)', '声调 (shēngdiào - thanh điệu)', '强调 (qiángdiào - nhấn mạnh)'],
      },
    ],
    tipVi: 'Cẩn thận! 空调 (điều hòa) đọc kōngtiáo, còn 调查 (điều tra) đọc diàochá!',
  },
  量: {
    key: '量',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 量 (liàng / liáng)',
    readings: [
      {
        pinyin: 'liàng',
        meaningVi: 'số lượng, chất lượng, sức chứa (danh từ — Hán-Việt: LƯỢNG)',
        examples: ['质量 (zhìliàng - chất lượng)', '数量 (shùliàng - số lượng)', '尽量 (jǐnliàng - cố gắng hết sức)'],
      },
      {
        pinyin: 'liáng',
        meaningVi: 'đo, đong, đo lường (động từ)',
        examples: ['量体温 (liáng tǐwēn - đo nhiệt độ cơ thể)', '测量 (cèliáng - đo đạc)'],
      },
    ],
    tipVi: 'Danh từ "lượng" đọc thanh 4 (liàng); động từ "đo đạc" đọc thanh 2 (liáng).',
  },
  处: {
    key: '处',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 处 (chù / chǔ)',
    readings: [
      {
        pinyin: 'chù',
        meaningVi: 'nơi, chỗ, phòng ban, điểm tốt/xấu (danh từ — Hán-Việt: XỨ)',
        examples: ['到处 (dàochù - khắp nơi)', '好处 (hǎochù - lợi ích)', '售票处 (shòupiàochù - phòng bán vé)'],
      },
      {
        pinyin: 'chǔ',
        meaningVi: 'xử lý, cư xử, ở trong hoàn cảnh (động từ — Hán-Việt: XỬ)',
        examples: ['处理 (chǔlǐ - xử lý)', '相处 (xiāngchǔ - chung sống)', '处于 (chǔyú - ở trong tình trạng)'],
      },
    ],
    tipVi: 'Danh từ "nơi chốn / chỗ tốt" đọc thanh 4 (chù); động từ "xử lý / chung sống" đọc thanh 3 (chǔ).',
  },
  没: {
    key: '没',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 没 (méi / mò)',
    readings: [
      {
        pinyin: 'méi',
        meaningVi: 'không có, chưa (động từ / phó từ phủ định)',
        examples: ['没有 (méiyǒu - không có)', '没关系 (méi guānxi - không sao)', '还没吃 (chưa ăn)'],
      },
      {
        pinyin: 'mò',
        meaningVi: 'chìm, ngập, tịch thu (Hán-Việt: MỘT)',
        examples: ['淹没 (yānmò - nhấn chìm)', '没收 (mòshōu - tịch thu)'],
      },
    ],
    tipVi: 'Phủ định "không/chưa" luôn đọc méi; nghĩa "chìm/tịch thu" trong từ ghép HSK cao đọc mò.',
  },
  了: {
    key: '了',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 了 (le / liǎo)',
    readings: [
      {
        pinyin: 'le',
        meaningVi: 'trợ từ biểu thị hoàn thành hoặc sự thay đổi',
        examples: ['下雨了 (xiàyǔ le - trời mưa rồi)', '买了书 (mǎile shū - đã mua sách)'],
      },
      {
        pinyin: 'liǎo',
        meaningVi: 'hiểu rõ; xong, nổi (bổ ngữ khả năng)',
        examples: ['了解 (liǎojiě - tìm hiểu, hiểu rõ)', '受不了 (shòu bù liǎo - không chịu nổi)', '吃得了 (ăn hết nổi)'],
      },
    ],
    tipVi: 'Trợ từ cuối động từ/cuối câu đọc thanh nhẹ le; trong 了解 và cấu trúc V + 得/不 + 了 đọc liǎo!',
  },
  啊: {
    key: '啊',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 啊 (a / ā / á / ǎ / à)',
    readings: [
      {
        pinyin: 'a',
        meaningVi: 'trợ từ ngữ khí cuối câu làm dịu giọng hoặc cảm thán',
        examples: ['好啊！(hǎo a - được chứ!)', '多美啊！(duō měi a - đẹp biết bao!)'],
      },
      {
        pinyin: 'á / à',
        meaningVi: 'thán từ đầu câu: "hả?" (á - ngạc nhiên) / "à!" (à - vỡ lẽ)',
        examples: ['啊？你说什么？(Á? Nǐ shuō shénme? - Hả? Bạn nói gì cơ?)', '啊，原来是你！(À, yuánlái shì nǐ! - À, hóa ra là bạn!)'],
      },
    ],
    tipVi: 'Cuối câu đọc thanh nhẹ (a); đầu câu biểu cảm đổi thanh theo sắc thái: á (hả?), à (à!).',
  },
  参: {
    key: '参',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 参 (cān / shēn)',
    readings: [
      {
        pinyin: 'cān',
        meaningVi: 'tham gia, tham quan, tham khảo (Hán-Việt: THAM)',
        examples: ['参加 (cānjiā - tham gia)', '参观 (cānguān - tham quan)', '参考 (cānkǎo - tham khảo)'],
      },
      {
        pinyin: 'shēn',
        meaningVi: 'nhân sâm, hải sâm (Hán-Việt: SÂM)',
        examples: ['人参 (rénshēn - nhân sâm)', '海参 (hǎishēn - hải sâm)'],
      },
    ],
    tipVi: 'THAM (tham gia/tham quan) đọc cān; SÂM (nhân sâm) đọc shēn.',
  },
  切: {
    key: '切',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 切 (qiē / qiè)',
    readings: [
      {
        pinyin: 'qiē',
        meaningVi: 'cắt, thái, bổ (động từ)',
        examples: ['切菜 (qiēcài - thái rau)', '切西瓜 (qiē xīguā - bổ dưa hấu)', '切开 (qiēkāi - cắt ra)'],
      },
      {
        pinyin: 'qiè',
        meaningVi: 'tất cả, thiết thân, mật thiết (Hán-Việt: THIẾT)',
        examples: ['一切 (yíqiè - tất cả mọi thứ)', '亲切 (qīnqiè - thân thiết)', '密切 (mìqiè - mật thiết)'],
      },
    ],
    tipVi: 'Động từ "cắt/thái" đọc thanh 1 (qiē); trong 一切 / 亲切 đọc thanh 4 (qiè).',
  },
  结: {
    key: '结',
    kind: 'polyphone',
    titleVi: 'Chữ đa âm: 结 (jié / jiē)',
    readings: [
      {
        pinyin: 'jié',
        meaningVi: 'kết hôn, kết thúc, kết quả, tổng kết (Hán-Việt: KẾT)',
        examples: ['结婚 (jiéhūn - kết hôn)', '结果 (jiéguǒ - kết quả)', '结束 (jiéshù - kết thúc)'],
      },
      {
        pinyin: 'jiē',
        meaningVi: 'chắc chắn, kết trái (trong 结实 / 结果子)',
        examples: ['结实 (jiēshi - chắc chắn, khỏe khoắn)', '结果子 (jiē guǒzi - ra quả)'],
      },
    ],
    tipVi: 'Hầu hết từ HSK 1–4 đọc thanh 2 (jié); chỉ khi nói cây ra quả hoặc chắc chắn (结实) mới đọc thanh 1 (jiē).',
  },

  // ==================== 15 TỪ ĐA NGHĨA DỄ NHẦM HSK 1–4 ====================
  意思: {
    key: '意思',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 意思 (yìsi)',
    readings: [
      {
        pinyin: 'yìsi (nghĩa 1)',
        meaningVi: 'ý nghĩa, ý định (của lời nói / từ ngữ)',
        examples: ['这个词是什么意思？(Từ này có nghĩa là gì?)', '你误会我的意思了 (Bạn hiểu nhầm ý tôi rồi)'],
      },
      {
        pinyin: 'yìsi (nghĩa 2)',
        meaningVi: 'thú vị, hay ho (trong 有意思) hoặc ngại ngùng (trong 不好意思)',
        examples: ['这本书很有意思 (Quyển sách này rất thú vị)', '不好意思，我来晚了 (Ngại quá, tôi đến muộn rồi)'],
      },
    ],
    tipVi: 'Chú ý cụm cố định: 有意思 = thú vị; 没意思 = nhàm chán; 不好意思 = ngại quá / xin lỗi.',
  },
  方便: {
    key: '方便',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 方便 (fāngbiàn)',
    readings: [
      {
        pinyin: 'fāngbiàn (nghĩa 1)',
        meaningVi: 'thuận tiện, tiện lợi (giao thông, sinh hoạt, thời gian)',
        examples: ['这儿交通很方便 (Giao thông ở đây rất tiện)', '你现在方便接电话吗？(Giờ bạn có tiện nghe máy không?)'],
      },
      {
        pinyin: 'fāngbiàn (nghĩa 2)',
        meaningVi: 'đi vệ sinh (cách nói lịch sự, uyển ngữ)',
        examples: ['我去方便一下 (Tôi đi vệ sinh một lát nhé)'],
      },
    ],
    tipVi: 'Ngoài nghĩa "tiện lợi", khi ai đó nói "我去方便一下" nghĩa là họ xin phép đi nhà vệ sinh!',
  },
  打: {
    key: '打',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 打 (dǎ) — "Siêu động từ"',
    readings: [
      {
        pinyin: 'dǎ (nghĩa 1)',
        meaningVi: 'đánh, gõ, chơi thể thao bằng tay',
        examples: ['打篮球 (dǎ lánqiú - chơi bóng rổ)', '打网球 (chơi tennis)', '打字 (gõ chữ)'],
      },
      {
        pinyin: 'dǎ (nghĩa 2)',
        meaningVi: 'gọi điện, giảm giá, chào hỏi, dọn dẹp, bắt taxi',
        examples: ['打电话 (gọi điện)', '打折 (giảm giá)', '打扫 (dọn dẹp)', '打招呼 (chào hỏi)', '打车 (bắt taxi)'],
      },
    ],
    tipVi: 'Đừng dịch máy móc 打 là "đánh"! Hãy học theo cụm động-tân cố định (打电话, 打折, 打球, 打扫).',
  },
  点: {
    key: '点',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 点 (diǎn)',
    readings: [
      {
        pinyin: 'diǎn (nghĩa 1)',
        meaningVi: 'giờ đồng hồ; một chút (一点儿)',
        examples: ['现在八点 (Bây giờ 8 giờ)', '喝点儿茶 (Uống chút trà)'],
      },
      {
        pinyin: 'diǎn (nghĩa 2)',
        meaningVi: 'gọi món, gật đầu, nhấn/bấm, đốt/châm',
        examples: ['点菜 (gọi món ăn)', '点头 (gật đầu)', '重点 (trọng điểm)', '优点 (ưu điểm)'],
      },
    ],
    tipVi: 'Đi với số → giờ (八点); đi với đồ ăn → gọi món (点菜); đi với 儿 → một chút (一点儿).',
  },
  花: {
    key: '花',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 花 (huā)',
    readings: [
      {
        pinyin: 'huā (danh từ)',
        meaningVi: 'bông hoa, hoa văn',
        examples: ['买花 (mǎihuā - mua hoa)', '花园 (huāyuán - vườn hoa)'],
      },
      {
        pinyin: 'huā (động từ)',
        meaningVi: 'tiêu tiền, tốn thời gian / công sức',
        examples: ['花钱 (huāqián - tiêu tiền)', '花时间 (huā shíjiān - tốn thời gian)', '花了两个小时 (mất hai tiếng đồng hồ)'],
      },
    ],
    tipVi: 'Rất hay gặp trong HSK 3–4 với vai trò động từ "tiêu/tốn": 花钱 (tiêu tiền), 花时间 (tốn thời gian).',
  },
  快: {
    key: '快',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 快 (kuài)',
    readings: [
      {
        pinyin: 'kuài (tính từ)',
        meaningVi: 'nhanh, mau chóng; sắc bén (dao)',
        examples: ['跑得很快 (chạy rất nhanh)', '快乐 (vui vẻ)', '这把刀很快 (con dao này rất sắc)'],
      },
      {
        pinyin: 'kuài (phó từ)',
        meaningVi: 'sắp, sắp sửa (trong 快……了 / 快要……了)',
        examples: ['快下雨了 (trời sắp mưa rồi)', '新年快到了 (năm mới sắp đến rồi)'],
      },
    ],
    tipVi: 'Khi đi với 了 cuối câu (快……了), 快 mang nghĩa "sắp sửa" chứ không phải "nhanh"!',
  },
  过: {
    key: '过',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 过 (guò / guo)',
    readings: [
      {
        pinyin: 'guò (động từ)',
        meaningVi: 'đi qua, vượt qua; đón (lễ/sinh nhật); sống qua ngày',
        examples: ['过马路 (qua đường)', '过生日 (đón sinh nhật)', '过年 (đón Tết)', '过得很好 (sống rất tốt)'],
      },
      {
        pinyin: 'guo (trợ từ)',
        meaningVi: 'đã từng (trải nghiệm trong quá khứ)',
        examples: ['去过北京 (đã từng đi Bắc Kinh)', '吃过烤鸭 (đã từng ăn vịt quay)'],
      },
    ],
    tipVi: 'Làm động từ chính đọc thanh 4 (guò: đón lễ/qua đường); đứng sau động từ khác đọc thanh nhẹ (guo: đã từng).',
  },
  开: {
    key: '开',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 开 (kāi)',
    readings: [
      {
        pinyin: 'kāi (nghĩa 1)',
        meaningVi: 'mở (cửa), bật (đèn/điều hòa), nở (hoa)',
        examples: ['开门 (mở cửa)', '开空调 (bật điều hòa)', '花开了 (hoa nở rồi)'],
      },
      {
        pinyin: 'kāi (nghĩa 2)',
        meaningVi: 'lái xe, tổ chức họp, đun sôi, mở tiệm',
        examples: ['开车 (lái xe)', '开会 (họp)', '开水 (nước sôi)', '开玩笑 (nói đùa)'],
      },
    ],
    tipVi: 'Lưu ý các cụm dễ bất ngờ: 开车 = lái xe, 开会 = họp, 开水 = nước sôi, 开玩笑 = đùa.',
  },
  回: {
    key: '回',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 回 (huí)',
    readings: [
      {
        pinyin: 'huí (động từ)',
        meaningVi: 'quay về, trở lại; trả lời, hồi đáp',
        examples: ['回家 (về nhà)', '回答 (trả lời)', '回短信 (nhắn tin trả lời)', '回忆 (hồi ức)'],
      },
      {
        pinyin: 'huí (lượng từ)',
        meaningVi: 'lần, lượt, hồi (trong 怎么回事)',
        examples: ['怎么回事？(chuyện gì xảy ra thế?)', '去过一回 (từng đi một lần)'],
      },
    ],
    tipVi: 'Gặp cụm HSK 4 怎么回事 (rốt cuộc là chuyện gì) thì 回 là lượng từ chỉ sự việc/hồi.',
  },
  下: {
    key: '下',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 下 (xià)',
    readings: [
      {
        pinyin: 'xià (danh từ / phương vị)',
        meaningVi: 'bên dưới; sau, tiếp theo (thời gian)',
        examples: ['桌子下面 (dưới bàn)', '下个星期 (tuần sau)', '下午 (buổi chiều)'],
      },
      {
        pinyin: 'xià (động từ / lượng từ)',
        meaningVi: 'xuống (xe), rơi (mưa/tuyết), tan (làm/học); một chút (一下)',
        examples: ['下雨 (trời mưa)', '下班 (tan làm)', '下课 (tan học)', '等一下 (đợi một chút)'],
      },
    ],
    tipVi: 'Rất hay ngược tư duy với tiếng Việt về thời gian: 下个月 = tháng SAU (chứ không phải tháng dưới).',
  },
  就: {
    key: '就',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 就 (jiù)',
    readings: [
      {
        pinyin: 'jiù (nghĩa 1)',
        meaningVi: 'liền, ngay lập tức, đã (nhấn mạnh sớm/nhanh)',
        examples: ['六点就起床了 (mới 6 giờ đã dậy rồi)', '我马上就来 (tôi đến ngay đây)'],
      },
      {
        pinyin: 'jiù (nghĩa 2)',
        meaningVi: 'chỉ, chính là; nối điều kiện (如果…就…, 只要…就…)',
        examples: ['就买这件吧 (cứ mua chiếc này đi)', '就是他 (chính là anh ấy)', '如果下雨就不去 (nếu mưa thì không đi)'],
      },
    ],
    tipVi: '就 cực kỳ đa năng: vừa chỉ "sớm/nhanh", vừa mang nghĩa "chính là/cứ", vừa nối mệnh đề kết quả.',
  },
  上: {
    key: '上',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 上 (shàng)',
    readings: [
      {
        pinyin: 'shàng (danh từ / phương vị)',
        meaningVi: 'bên trên; trước (thời gian)',
        examples: ['桌子上 (trên bàn)', '上个月 (tháng trước)', '上午 (buổi sáng)'],
      },
      {
        pinyin: 'shàng (động từ)',
        meaningVi: 'lên (xe/mạng), đi làm, vào học',
        examples: ['上班 (đi làm)', '上课 (vào học)', '上网 (lên mạng)', '上车 (lên xe)'],
      },
    ],
    tipVi: 'Nhớ cặp thời gian: 上个星期 = tuần TRƯỚC, 下个星期 = tuần SAU!',
  },
  走: {
    key: '走',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 走 (zǒu)',
    readings: [
      {
        pinyin: 'zǒu (nghĩa 1)',
        meaningVi: 'đi bộ, bước đi (khác với tiếng Việt "chạy" — chạy là 跑!)',
        examples: ['走路 (đi bộ)', '往前走 (đi thẳng về phía trước)', '散步走走 (đi dạo)'],
      },
      {
        pinyin: 'zǒu (nghĩa 2)',
        meaningVi: 'rời đi, khởi hành; đồng hồ chạy',
        examples: ['他已经走了 (anh ấy đi rồi)', '我得走了 (tôi phải đi đây)', '手表不走了 (đồng hồ không chạy nữa)'],
      },
    ],
    tipVi: 'Cẩn thận bẫy Hán-Việt: 走 (TẨU) trong tiếng Trung hiện đại là "đi bộ / rời đi", KHÔNG phải "chạy" (chạy là 跑 pǎo).',
  },
  拿: {
    key: '拿',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 拿 (ná)',
    readings: [
      {
        pinyin: 'ná (nghĩa 1)',
        meaningVi: 'cầm, nắm, lấy bằng tay',
        examples: ['拿手机 (cầm điện thoại)', '把水果拿过来 (mang hoa quả lại đây)'],
      },
      {
        pinyin: 'ná (nghĩa 2)',
        meaningVi: 'đạt được (bằng cấp/giải thưởng); lấy làm ví dụ (giới từ khẩu ngữ)',
        examples: ['拿冠军 (giành chức vô địch)', '拿他来说 (lấy anh ấy làm ví dụ)'],
      },
    ],
    tipVi: 'Ngoài "cầm/lấy", 拿 còn dùng như giới từ trong khẩu ngữ giống 把 hoặc "lấy... làm ví dụ" (拿…来说).',
  },
  算: {
    key: '算',
    kind: 'polysemy',
    titleVi: 'Từ đa nghĩa: 算 (suàn)',
    readings: [
      {
        pinyin: 'suàn (nghĩa 1)',
        meaningVi: 'tính toán, tính tiền',
        examples: ['算账 (tính sổ/thanh toán)', '计算 (tính toán)', '打算 (dự định)'],
      },
      {
        pinyin: 'suàn (nghĩa 2)',
        meaningVi: 'coi như, kể như; thôi bỏ đi (trong 算了)',
        examples: ['这算什么 (cái này có đáng là gì)', '算了，别生气了 (thôi bỏ qua đi, đừng giận nữa)'],
      },
    ],
    tipVi: 'Cụm khẩu ngữ HSK 4 siêu phổ biến: 算了 (suànle) = "Thôi bỏ đi / Thôi khỏi đi"!',
  },
};

export function getSpecialNotesForWord(hanzi: string): SpecialWordNote[] {
  const result: SpecialWordNote[] = [];
  const seen = new Set<string>();

  const exact = SPECIAL_NOTES[hanzi];
  if (exact) {
    result.push(exact);
    seen.add(exact.key);
  }

  for (const ch of hanzi) {
    const note = SPECIAL_NOTES[ch];
    if (note && !seen.has(note.key)) {
      result.push(note);
      seen.add(note.key);
    }
  }

  return result;
}
