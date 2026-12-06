import {
  AlertCircle,
  ArrowLeftRight,
  Award,
  BarChart3,
  BookA,
  BookOpen,
  BookOpenText,
  BookText,
  Brush,
  ClipboardCheck,
  Compass,
  Database,
  FileText,
  Filter,
  FolderTree,
  GraduationCap,
  Headphones,
  History,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  List,
  ListChecks,
  ListFilter,
  Mic,
  Monitor,
  Network,
  Palette,
  PenTool,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  Wand2,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export type TourScope =
  | 'main'
  | 'dashboard'
  | 'lessons'
  | 'vocab'
  | 'dictionary'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'radicals'
  | 'grammar'
  | 'writing'
  | 'quiz'
  | 'settings';

export interface TourStep {
  id: string;
  targetSelector?: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TourGuideConfig {
  scope: TourScope;
  badgeLabel: string;
  steps: TourStep[];
}

export const TOUR_GUIDES: Record<TourScope, TourGuideConfig> = {
  main: {
    scope: 'main',
    badgeLabel: 'Hướng dẫn tổng quan',
    steps: [
      {
        id: 'welcome',
        title: 'Chào mừng đến với XueHanzi!',
        description:
          'Trợ lý học tiếng Trung chuẩn HSK 3.0 cấp 1–9 với 10 tab học tập toàn diện: 10.969 từ vựng, 122 bài học lộ trình, 36 bài Luyện nghe, 176 bài đọc phân cấp, Từ điển vẽ tay, Thư pháp và Thi lên cấp 4 kỹ năng ngay trên máy.',
        icon: Sparkles,
      },
      {
        id: 'nav-dashboard',
        targetSelector: '[data-tour="nav-dashboard"]',
        title: 'Tổng quan tiến độ',
        description:
          'Theo dõi chỉ số học tập theo từng cấp HSK 1–9, số từ đến hạn ôn SRS, chuỗi ngày học và lịch sử các bài kiểm tra gần đây.',
        icon: LayoutDashboard,
      },
      {
        id: 'nav-lessons',
        targetSelector: '[data-tour="nav-lessons"]',
        title: 'Bài học lộ trình',
        description:
          'Chinh phục 122 bài học HSK 1–9 theo cấu trúc 4 bước bài bản: Từ vựng → Ngữ pháp → Hội thoại → Kiểm tra.',
        icon: GraduationCap,
      },
      {
        id: 'nav-vocab',
        targetSelector: '[data-tour="nav-vocab"]',
        title: 'Từ vựng & Flashcard SRS',
        description:
          'Học trọn bộ 10.969 từ HSK 3.0 cùng 480 từ Đời sống theo chủ đề, hỗ trợ lật thẻ SRS thông minh và phát âm chuẩn.',
        icon: BookOpen,
      },
      {
        id: 'nav-dictionary',
        targetSelector: '[data-tour="nav-dictionary"]',
        title: 'Từ điển Trung ↔ Việt',
        description:
          'Tra cứu 2 chiều Việt ↔ Trung, vẽ tay nhận diện chữ Hán, xem hướng dẫn thứ tự nét Khải và dịch câu trực tuyến.',
        icon: BookA,
      },
      {
        id: 'quick-dict-btn',
        targetSelector: '[data-tour="quick-dict-btn"]',
        title: 'Tra nhanh mọi lúc (Ctrl + K)',
        description:
          'Mở cửa sổ tra từ điển & vẽ tay tức thì từ bất kỳ màn hình nào chỉ với nút tìm kiếm này hoặc phím tắt Ctrl + K.',
        icon: Search,
      },
      {
        id: 'nav-listening',
        targetSelector: '[data-tour="nav-listening"]',
        title: 'Luyện nghe HSK 1–9',
        description:
          'Rèn kỹ năng nghe qua 36 bài hội thoại chuẩn HSK 1–9 cùng 3 chế độ chuyên sâu: Nghe thi thử, Chép chính tả và Podcast Shadowing.',
        icon: Headphones,
      },
      {
        id: 'nav-speaking',
        targetSelector: '[data-tour="nav-speaking"]',
        title: 'Luyện nói & Chấm phát âm Whisper',
        description:
          'Ghi âm từ đơn, câu giao tiếp hoặc đọc liền đoạn văn dài nhiều phút; nhận diện tiếng Trung offline và chấm đúng/sai từng chữ Hán.',
        icon: Mic,
      },
      {
        id: 'nav-reading',
        targetSelector: '[data-tour="nav-reading"]',
        title: 'Luyện đọc phân cấp',
        description:
          'Đọc 176 bài đọc HSK 1–9 trải rộng 12 lĩnh vực, chạm vào từ để tra nghĩa nhanh và nghe đọc nối tiếp toàn bài.',
        icon: BookOpenText,
      },
      {
        id: 'nav-grammar',
        targetSelector: '[data-tour="nav-grammar"]',
        title: 'Ngữ pháp HSK 1–9',
        description:
          'Hệ thống 78 mẫu câu cốt lõi kèm công thức, ví dụ có phát âm và cảnh báo lỗi sai người Việt hay mắc.',
        icon: BookText,
      },
      {
        id: 'nav-writing',
        targetSelector: '[data-tour="nav-writing"]',
        title: 'Luyện viết Khải & Hành thư',
        description:
          'Chấm nét chuẩn Khải thư 100% offline không cần mạng và luyện nét bút lông Hành thư mềm mại.',
        icon: PenTool,
      },
      {
        id: 'nav-quiz',
        targetSelector: '[data-tour="nav-quiz"]',
        title: '9 chế độ Kiểm tra',
        description:
          'Kiểm tra kiến thức với 9 chế độ đa dạng, hiệu ứng đúng/sai vui nhộn và nút loa nghe lại từng đáp án chữ Hán.',
        icon: ClipboardCheck,
      },
      {
        id: 'settings-btn',
        targetSelector: '[data-tour="settings-btn"]',
        title: 'Cài đặt & Chạy nền (≡)',
        description:
          'Tùy chỉnh 9 phông nền, tốc độ đọc, hiệu ứng nhấp chuột, bật chế độ chạy nền Windows Tray và kiểm tra cập nhật tự động.',
        icon: SlidersHorizontal,
      },
    ],
  },

  dashboard: {
    scope: 'dashboard',
    badgeLabel: 'Hướng dẫn: Tổng quan',
    steps: [
      {
        id: 'dash-kpi',
        targetSelector: '[data-tour="tour-dash-kpi"]',
        title: 'Chỉ số học tập & Tiến độ HSK',
        description:
          'Xem tổng quan số từ đã thuộc, số thẻ đến hạn ôn tập SRS hôm nay và thanh tiến độ chi tiết theo từng cấp HSK 1–9.',
        icon: BarChart3,
      },
      {
        id: 'dash-actions',
        targetSelector: '[data-tour="tour-dash-actions"]',
        title: 'Lối tắt & Hàng chờ ôn tập',
        description:
          'Bắt đầu ngay phiên ôn tập SRS, mở bài kiểm tra nhanh hoặc nhảy thẳng vào nhóm từ cần củng cố nhất.',
        icon: Zap,
      },
      {
        id: 'dash-history',
        targetSelector: '[data-tour="tour-dash-history"]',
        title: 'Lịch sử kiểm tra gần đây',
        description:
          'Theo dõi điểm số, độ chính xác và chế độ đã luyện qua các lần làm bài kiểm tra để đánh giá sự tiến bộ.',
        icon: History,
      },
    ],
  },

  lessons: {
    scope: 'lessons',
    badgeLabel: 'Hướng dẫn: Bài học',
    steps: [
      {
        id: 'lessons-levels',
        targetSelector: '[data-tour="tour-lessons-levels"]',
        title: 'Chọn cấp độ HSK 1–9',
        description:
          'Chuyển nhanh giữa các cấp HSK 1–9 để xem toàn bộ 122 bài học được sắp xếp từ cơ bản đến nâng cao.',
        icon: Layers,
      },
      {
        id: 'lessons-next',
        targetSelector: '[data-tour="tour-lessons-next"]',
        title: 'Gợi ý bài học tiếp theo',
        description:
          'XueHanzi tự động gợi ý bài học đang dở hoặc bài kế tiếp phù hợp nhất để bạn tiếp tục mạch học chỉ với một cú nhấp.',
        icon: Compass,
      },
      {
        id: 'lessons-filter',
        targetSelector: '[data-tour="tour-lessons-filter"]',
        title: 'Tìm kiếm & Lọc trạng thái',
        description:
          'Lọc bài học theo trạng thái chưa học, đang học, đã hoàn thành hoặc tìm nhanh theo tên bài và chủ đề.',
        icon: Filter,
      },
      {
        id: 'lessons-grid',
        targetSelector: '[data-tour="tour-lessons-grid"]',
        title: 'Lộ trình 4 bước mỗi bài',
        description:
          'Mỗi thẻ bài học gồm đủ 4 bước: Từ vựng → Ngữ pháp → Hội thoại → Kiểm tra, giúp ghi nhớ trọn vẹn kiến thức.',
        icon: LayoutGrid,
      },
    ],
  },

  vocab: {
    scope: 'vocab',
    badgeLabel: 'Hướng dẫn: Từ vựng',
    steps: [
      {
        id: 'vocab-source',
        targetSelector: '[data-tour="tour-vocab-source"]',
        title: 'Chọn kho Từ vựng',
        description:
          'Chuyển đổi linh hoạt giữa kho HSK 3.0 (10.969 từ chuẩn mới) và kho Đời sống (480 từ giao tiếp thực tế theo chủ đề).',
        icon: Database,
      },
      {
        id: 'vocab-filters',
        targetSelector: '[data-tour="tour-vocab-filters"]',
        title: 'Bộ lọc thông minh',
        description:
          'Lọc từ theo cấp độ, đơn vị bài học, chủ đề đời sống, trạng thái ghi nhớ hoặc tìm theo Hán tự, Pinyin và nghĩa Việt.',
        icon: ListFilter,
      },
      {
        id: 'vocab-modes',
        targetSelector: '[data-tour="tour-vocab-modes"]',
        title: 'Danh sách & Flashcard SRS',
        description:
          'Chuyển giữa chế độ xem danh sách tra nhanh và chế độ thẻ Flashcard lật 3D với thuật toán lặp lại ngắt quãng SM-2.',
        icon: ArrowLeftRight,
      },
      {
        id: 'vocab-list',
        targetSelector: '[data-tour="tour-vocab-list"]',
        title: 'Thẻ từ & Chiết tự chi tiết',
        description:
          'Nghe phát âm chuẩn, xem ví dụ ngữ cảnh, phân tích bộ thủ từng chữ và cập nhật trạng thái học chỉ bằng một chạm.',
        icon: List,
      },
    ],
  },

  dictionary: {
    scope: 'dictionary',
    badgeLabel: 'Hướng dẫn: Từ điển',
    steps: [
      {
        id: 'dict-search',
        targetSelector: '[data-tour="tour-dict-search"]',
        title: 'Tra cứu 2 chiều & Dịch câu',
        description:
          'Nhập Hán tự, Pinyin hoặc tiếng Việt để tra tức thì; hỗ trợ cả chế độ dịch câu trực tuyến khi cần tra ngữ cảnh dài.',
        icon: Search,
      },
      {
        id: 'dict-handwriting',
        targetSelector: '[data-tour="tour-dict-handwriting"]',
        title: 'Vẽ tay nhận diện chữ Hán',
        description:
          'Không biết cách đọc? Hãy vẽ trực tiếp chữ Hán lên bảng vẽ tay để nhận diện nét và chọn đúng chữ cần tra.',
        icon: Brush,
      },
      {
        id: 'dict-results',
        targetSelector: '[data-tour="tour-dict-results"]',
        title: 'Danh sách kết quả tra cứu',
        description:
          'Hiển thị các mục từ khớp nhất kèm Pinyin, cấp HSK và nghĩa ngắn gọn để bạn chọn xem chi tiết nhanh chóng.',
        icon: List,
      },
      {
        id: 'dict-detail',
        targetSelector: '[data-tour="tour-dict-detail"]',
        title: 'Nghĩa đầy đủ & Nét viết Khải',
        description:
          'Xem nghĩa chi tiết, nghe phát âm, tra từ ghép liên quan và xem mô phỏng thứ tự từng nét chữ Khải.',
        icon: FileText,
      },
    ],
  },

  listening: {
    scope: 'listening',
    badgeLabel: 'Hướng dẫn: Luyện nghe',
    steps: [
      {
        id: 'listening-modes',
        targetSelector: '[data-tour="tour-listening-modes"]',
        title: '3 chế độ Luyện nghe chuyên sâu',
        description:
          'Chọn giữa Nghe hội thoại chuẩn HSK (trả lời câu hỏi & chấm điểm), Nghe chép chính tả (ghép mảnh hoặc tự gõ) và Podcast Shadowing (lặp câu A–B & ẩn/hiện phụ đề 4 cấp).',
        icon: Headphones,
      },
      {
        id: 'listening-levels',
        targetSelector: '[data-tour="tour-listening-levels"]',
        title: 'Lọc theo cấp HSK 1–9 & Nguồn bài nghe',
        description:
          'Chuyển nhanh giữa 36 bài nghe chuẩn HSK 1–9 hoặc luyện mở rộng từ hội thoại Bài học và Bài đọc theo đúng trình độ mục tiêu của bạn.',
        icon: Layers,
      },
      {
        id: 'listening-list',
        targetSelector: '[data-tour="tour-listening-list"]',
        title: 'Thư viện bài nghe tương tác',
        description:
          'Chọn một bài để nghe đọc nối tiếp từng câu, điều chỉnh tốc độ giọng đọc (0.6x–1.25x), xem kịch bản song ngữ và lưu tiến độ hoàn thành.',
        icon: Play,
      },
    ],
  },

  reading: {
    scope: 'reading',
    badgeLabel: 'Hướng dẫn: Luyện đọc',
    steps: [
      {
        id: 'reading-filters',
        targetSelector: '[data-tour="tour-reading-filters"]',
        title: 'Lọc theo cấp HSK & 12 lĩnh vực',
        description:
          'Chọn cấp độ HSK 1–9 và lĩnh vực yêu thích như Đời sống, Công sở, Du lịch, Văn hóa, Công nghệ, Sức khỏe...',
        icon: FolderTree,
      },
      {
        id: 'reading-search',
        targetSelector: '[data-tour="tour-reading-search"]',
        title: 'Tìm bài đọc theo từ khóa',
        description:
          'Tìm nhanh trong 176 bài đọc theo tiêu đề tiếng Trung, tiếng Việt hoặc chủ đề bạn muốn luyện.',
        icon: Search,
      },
      {
        id: 'reading-list',
        targetSelector: '[data-tour="tour-reading-list"]',
        title: 'Thư viện bài đọc tương tác',
        description:
          'Mở từng bài để bật/tắt Pinyin, xem dịch từng câu, chạm vào từ vựng để tra nghĩa, nghe đọc nối tiếp và làm câu hỏi đọc hiểu.',
        icon: BookOpenText,
      },
    ],
  },

  speaking: {
    scope: 'speaking',
    badgeLabel: 'Hướng dẫn: Luyện nói',
    steps: [
      {
        id: 'speaking-modes',
        targetSelector: '[data-tour="tour-speaking-modes"]',
        title: '3 chế độ luyện nói chuyên sâu',
        description:
          'Chọn Đọc đoạn văn dài (176 bài HSK 1–9), Câu giao tiếp & Từ vựng, hoặc Nói tự do / Đoạn tự nhập để rèn phát âm từ ngắn tới dài.',
        icon: Mic,
      },
      {
        id: 'speaking-studio',
        targetSelector: '[data-tour="tour-speaking-studio"]',
        title: 'Phòng thu & Chấm từng chữ Offline',
        description:
          'Bấm micro để nói liền nhiều câu, nghe lại giọng mình so với giọng chuẩn và xem chấm điểm từng chữ (nhận diện cả chữ đồng âm chuẩn).',
        icon: Sparkles,
      },
    ],
  },

  radicals: {
    scope: 'radicals',
    badgeLabel: 'Hướng dẫn: Bộ thủ',
    steps: [
      {
        id: 'radicals-sidebar',
        targetSelector: '[data-tour="tour-radicals-sidebar"]',
        title: 'Khám phá theo bộ thủ',
        description:
          'Chọn một bộ thủ ở thanh bên để xem tất cả chữ Hán cùng bộ, lọc theo cấp HSK hoặc tìm nhanh theo tên bộ.',
        icon: Network,
      },
      {
        id: 'radicals-grid',
        targetSelector: '[data-tour="tour-radicals-grid"]',
        title: 'Chiết tự 3.026 chữ liên tưởng',
        description:
          'Mỗi thẻ chữ hiển thị âm Hán Việt, cấu trúc bộ kiện và mẹo ghi nhớ bằng tiếng Việt giúp học một biết mười.',
        icon: LayoutGrid,
      },
      {
        id: 'radicals-notes',
        targetSelector: '[data-tour="tour-radicals-notes"]',
        title: '61 ghi chú chữ đa âm – đa nghĩa',
        description:
          'Phân biệt các chữ có nhiều cách đọc và nhiều nghĩa dễ nhầm lẫn kèm ví dụ thực tế đi kèm phát âm.',
        icon: AlertCircle,
      },
    ],
  },

  grammar: {
    scope: 'grammar',
    badgeLabel: 'Hướng dẫn: Ngữ pháp',
    steps: [
      {
        id: 'grammar-filters',
        targetSelector: '[data-tour="tour-grammar-filters"]',
        title: 'Lọc theo cấp độ & Trạng thái',
        description:
          'Lọc 78 điểm ngữ pháp HSK 1–9 theo cấp độ, trạng thái đã nắm vững hoặc tìm theo cấu trúc và từ khóa.',
        icon: Filter,
      },
      {
        id: 'grammar-stats',
        targetSelector: '[data-tour="tour-grammar-stats"]',
        title: 'Theo dõi độ nắm vững',
        description:
          'Quan sát số lượng mẫu câu bạn đã đánh dấu nắm vững để tập trung ôn các cấu trúc còn vướng.',
        icon: Award,
      },
      {
        id: 'grammar-list',
        targetSelector: '[data-tour="tour-grammar-list"]',
        title: 'Công thức, Ví dụ & Lỗi người Việt',
        description:
          'Mỗi thẻ ngữ pháp trình bày rõ công thức, câu ví dụ có loa đọc và cảnh báo những lỗi sai người Việt thường gặp.',
        icon: BookText,
      },
    ],
  },

  writing: {
    scope: 'writing',
    badgeLabel: 'Hướng dẫn: Luyện viết',
    steps: [
      {
        id: 'writing-picker',
        targetSelector: '[data-tour="tour-writing-picker"]',
        title: 'Chọn chữ luyện viết',
        description:
          'Chọn chữ Hán theo cấp HSK, theo bài học hoặc gõ tìm trực tiếp bất kỳ chữ nào bạn muốn tập viết.',
        icon: ListFilter,
      },
      {
        id: 'writing-mode',
        targetSelector: '[data-tour="tour-writing-mode"]',
        title: 'Khải thư & Hành thư bút lông',
        description:
          'Chuyển đổi giữa Khải thư (chấm đúng thứ tự nét 100% offline) và Hành thư (viết tự do bằng nét bút lông thư pháp).',
        icon: PenTool,
      },
      {
        id: 'writing-canvas',
        targetSelector: '[data-tour="tour-writing-canvas"]',
        title: 'Khung tập viết tương tác',
        description:
          'Xem nét mẫu chạy tự động, bật ô mễ/điền tự rồi viết trực tiếp bằng chuột hoặc bút cảm ứng ngay trên khung giấy.',
        icon: Brush,
      },
      {
        id: 'writing-info',
        targetSelector: '[data-tour="tour-writing-info"]',
        title: 'Chiết tự & Đối chiếu kiểu chữ',
        description:
          'Xem nghĩa, âm Hán Việt, phân tích bộ thủ và đối chiếu dáng chữ Khải – Hành để viết đẹp và nhớ lâu hơn.',
        icon: FileText,
      },
    ],
  },

  quiz: {
    scope: 'quiz',
    badgeLabel: 'Hướng dẫn: Kiểm tra',
    steps: [
      {
        id: 'quiz-modes',
        targetSelector: '[data-tour="tour-quiz-modes"]',
        title: '9 chế độ Kiểm tra đa dạng',
        description:
          'Chọn từ trắc nghiệm nghĩa/Hán tự, nghe chọn đáp án, gõ Pinyin, ghép cặp, điền từ, sắp xếp câu đến viết nhớ chữ.',
        icon: ListChecks,
      },
      {
        id: 'quiz-source',
        targetSelector: '[data-tour="tour-quiz-source"]',
        title: 'Chọn nguồn & Phạm vi câu hỏi',
        description:
          'Tùy chọn ôn theo HSK 1–9, từ vựng Đời sống, tất cả hoặc ưu tiên những từ bạn chưa thuộc và đến hạn SRS.',
        icon: Database,
      },
      {
        id: 'quiz-start',
        targetSelector: '[data-tour="tour-quiz-start"]',
        title: 'Bắt đầu bài kiểm tra',
        description:
          'Chỉnh số lượng câu hỏi rồi nhấn bắt đầu để bước vào phiên luyện tập tính điểm ngay.',
        icon: Play,
      },
      {
        id: 'quiz-tips',
        title: 'Mẹo hay: Loa từng đáp án & Hiệu ứng',
        description:
          'Sau khi chọn đáp án, mỗi thẻ phương án chữ Hán đều hiện nút loa riêng để bạn bấm nghe phát âm từng lựa chọn. Bạn cũng có thể đổi hiệu ứng đúng/sai vui nhộn trong Cài đặt!',
        icon: Volume2,
      },
    ],
  },

  settings: {
    scope: 'settings',
    badgeLabel: 'Hướng dẫn: Cài đặt',
    steps: [
      {
        id: 'settings-audio',
        targetSelector: '[data-tour="tour-settings-audio"]',
        title: 'Âm thanh & Tốc độ đọc',
        description:
          'Điều chỉnh tốc độ giọng đọc tiếng Trung (0.6x – 1.2x), nghe thử ngay và bật tự động phát âm khi mở Flashcard.',
        icon: Volume2,
      },
      {
        id: 'settings-theme',
        targetSelector: '[data-tour="tour-settings-theme"]',
        title: '9 Phông nền & Cỡ chữ',
        description:
          'Chọn từ 9 phông nền dịu mắt (Giấy Tuyên, Giấy cổ, Trà xanh, Ban đêm...) hoặc tự phối màu riêng cùng thanh chỉnh cỡ chữ.',
        icon: Palette,
      },
      {
        id: 'settings-fx',
        targetSelector: '[data-tour="tour-settings-fx"]',
        title: 'Hiệu ứng tương tác & Kiểm tra',
        description:
          'Tùy biến hiệu ứng nhấp chuột, âm thanh gõ phím/mõ gỗ và kiểu hiệu ứng ăn mừng khi trả lời đúng/sai trong bài Quiz.',
        icon: Wand2,
      },
      {
        id: 'settings-system',
        targetSelector: '[data-tour="tour-settings-system"]',
        title: 'Chạy nền, Hướng dẫn & Cập nhật',
        description:
          'Bật chạy nền khay hệ thống Windows (gợi ý 10 từ mỗi ngày), xem lại hướng dẫn tổng quan, kiểm tra cập nhật hoặc quản lý dữ liệu học.',
        icon: Monitor,
      },
    ],
  },
};
