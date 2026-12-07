# XueHanzi (学汉字) — Ứng dụng Windows Desktop học tiếng Trung cho người Việt

**XueHanzi** là ứng dụng **Windows Desktop (Electron)** mã nguồn mở dành cho người Việt, học trọn bộ chuẩn **HSK 3.0 (Cấp 1–9)** với hệ thống **Bài khóa 4 bước**, luyện đọc hiểu phân cấp, chiết tự bộ thủ, luyện viết **Khải thư 100% ngoại tuyến** & **Hành thư**, ôn tập thông minh **SM-2 SRS**, và **11 chế độ kiểm tra** kèm hiệu ứng vui nhộn.

> **Giấy phép:** MIT (`LICENSE`) · **Người phát triển:** `phucnv126`

---

## Tính năng nổi bật

- **Lộ trình Bài học (122 Bài khóa HSK 1–9 theo chuẩn 《新HSK教程》):**
  - Chia nhỏ theo từng **Chặng (5 bài/chặng)**; mỗi bài gồm đủ 4 phần: **Từ vựng → Ngữ pháp → Bài khóa hội thoại (TTS + ẩn/hiện Pinyin & dịch) → Kiểm tra tổng hợp cuối bài** (trộn lẫn từ vựng & ngữ pháp).
- **Từ vựng HSK 3.0 Đầy đủ (Cấp 1–9) + Đời sống:**
  - **HSK 3.0 (Cấp 1–9):** **10.969 từ** đầy đủ Pinyin, nghĩa Việt, từ loại & ví dụ.
  - **Từ vựng Đời sống:** 120 từ thực tế theo 8 chủ đề.
  - **Flashcard 3D + SM-2 SRS:** Tự động lên lịch ôn tập, có nút chuyển `‹ Trước` / `Sau ›` hai bên thẻ và tự phát âm.
- **Luyện đọc hiểu phân cấp (76 bài đọc HSK 3.0):**
  - 76 bài đọc chuẩn HSK 3.0 trải rộng **12 lĩnh vực** (*Đời sống, Ẩm thực, Hội thoại, Công sở, Du lịch, Văn hóa, Công nghệ, Sức khỏe, Giáo dục, Kinh doanh, Môi trường, Thể thao*).
  - Bật/tắt Pinyin, dịch nghĩa từng câu, tra từ trực tiếp trong bài, đọc nối tiếp toàn bài và câu hỏi trắc nghiệm hiểu bài.
- **Bộ thủ & Chiết tự (2.978 chữ Hán — phủ 100%):**
  - Tra cứu Hán Việt, bộ thủ, cấu tạo chiết tự, mẹo nhớ tiếng Việt và ghi chú **chữ đa âm / đa nghĩa**.
- **Ngữ pháp & Luyện viết:**
  - **78 cấu trúc ngữ pháp HSK 1–9** kèm cảnh báo lỗi hay gặp của người Việt.
  - Luyện viết **Khải thư chuẩn nét 100% ngoại tuyến** (`hanzi-writer` + 2.978 bộ nét nhúng sẵn) và **bảng vẽ bút lông Hành thư**.
- **11 chế độ kiểm tra thông minh + Hiệu ứng Đúng/Sai vui nhộn:**
  - Nghe hiểu, Hán tự ↔ Nghĩa, Gõ Pinyin, Ghép cặp, Nhớ mặt chữ viết lại, Điền từ vào câu, Sắp xếp câu...
  - Hiệu ứng trả lời đúng (pháo hoa, mưa sao, tim bay, cúp) & trả lời sai phong phú (**sét đánh, cảnh báo đỏ, bom nổ, đóng băng, chóng mặt**) kèm âm thanh Web Audio ngoại tuyến và **nhân vật biểu cảm theo điểm số**.
- **Trải nghiệm Desktop Windows mượt mà:**
  - Phát âm tiếng Trung tự nhiên qua Electron TTS proxy (có bộ nhớ đệm & fallback giọng máy).
  - **Chế độ chạy ngầm khay hệ thống (System Tray)** siêu nhẹ (~30 MB RAM), gợi ý **10 từ mỗi ngày** và đánh dấu đã thuộc ngay từ khay hệ thống.
  - **8 giao diện màu có sẵn + bộ chọn màu tùy chỉnh**, hiệu ứng chạm & âm thanh phản hồi (Web Audio ngoại tuyến), hướng dẫn tương tác cho người mới và hiệu ứng chuỗi ngày học (Flame streak).
  - Tự động kiểm tra và cập nhật nhanh qua GitHub Releases (`app.asar` ~6–7 MB) mà **giữ nguyên 100% tiến độ học**.

---

## Tải & cài đặt (Người dùng cuối — Windows)

1. Vào trang [**Releases**](https://github.com/phucnv1206/xuehanzi/releases/latest).
2. Tải `XueHanzi-Setup-vX.Y.Z.exe` (hoặc bản nén `.zip` nếu trình duyệt cảnh báo `.exe`).
3. Chạy bộ cài (có thể chọn thư mục cài đặt tùy ý; dữ liệu học tập được lưu an toàn tại `%APPDATA%\XueHanzi`).

---

## Hướng dẫn cho Nhà phát triển (Development)

### Yêu cầu môi trường
- **Windows 10/11 (64-bit)** (ứng dụng chạy thuần trên Windows Desktop / Electron, không hỗ trợ mở trực tiếp trên trình duyệt web).
- **Node.js** `>= 20` (khuyến nghị Node `22 LTS`) và `npm`.

### Cài đặt & chạy nhanh

```bash
git clone https://github.com/phucnv1206/xuehanzi.git
cd xuehanzi
npm install
npm run build
npm run electron:dev
```

> **Lưu ý trên Windows PowerShell:** Nếu PowerShell chặn script `.ps1`, hãy dùng `npm.cmd` thay cho `npm`.

| Lệnh | Tác dụng |
| --- | --- |
| `node scripts/validate_data.mjs` | Kiểm tra toàn vẹn dữ liệu từ vựng, bài đọc, bộ thủ, 100% phủ chữ Hán |
| `npm run bundle:hanzi` | Đóng gói JSON nét chữ Khải thư vào `public/hanzi-data/` (tự chạy trong `prebuild`) |
| `npm run build` | Kiểm tra TypeScript (`tsc -b`) và build gói giao diện vào `dist/` cho Electron |
| `npm run electron:dev` | Chạy ứng dụng Desktop Electron với bản build `dist/` |
| `npm run electron:build` | Build đầy đủ bộ cài Windows `release/XueHanzi-Setup-vX.Y.Z.exe`, `XueHanzi-Setup.exe` và `release/app-vX.Y.Z.asar` |

---

## Cấu trúc dự án

```text
xuehanzi/
├── electron/               # Shell Windows Desktop (main.cjs, preload.cjs, splash.html)
├── src/
│   ├── components/         # UI theo chức năng (layout, vocab, reading, radicals, writing, quiz)
│   ├── data/               # Từ vựng HSK 3.0, Đời sống, 76 bài đọc, charInfo, ngữ pháp
│   ├── pages/              # 7 trang chính của ứng dụng
│   ├── store/              # ProgressProvider (localStorage) & SettingsProvider
│   ├── types/              # Định nghĩa TypeScript tập trung (src/types/index.ts)
│   └── utils/              # TTS, hanziLoader ngoại tuyến, pinyin, âm thanh, dailyTrayWords
├── scripts/                # validate_data.mjs & bundle_hanzi_data.mjs
├── build/                  # Biểu tượng ứng dụng (icon.png, icon.ico)
├── AGENTS.md               # Tài liệu kiến trúc chi tiết & hướng dẫn mở rộng an toàn
└── LICENSE                 # Giấy phép MIT & ghi nhận thư viện mã nguồn mở
```

Xem chi tiết kiến trúc, các quy tắc bảo toàn dữ liệu và hướng dẫn mở rộng dữ liệu/tính năng tại **[AGENTS.md](./AGENTS.md)**.

---

## Đóng góp (Contributing)

Rất hoan nghênh mọi đóng góp về tính năng, sửa lỗi, từ vựng, bài đọc hiểu hoặc cải tiến giao diện!

1. **Fork** repository này về tài khoản GitHub của bạn (hoặc tạo nhánh mới nếu là Collaborator).
2. Tạo nhánh riêng cho thay đổi của bạn:
   ```bash
   git checkout -b feat/ten-tinh-nang
   ```
3. Thực hiện chỉnh sửa (tuân thủ các quy tắc bảo toàn dữ liệu trong **[AGENTS.md](./AGENTS.md)**).
4. Kiểm tra bắt buộc trước khi gửi PR (cả hai lệnh phải trả về **0 lỗi**):
   ```bash
   node scripts/validate_data.mjs
   npm run build
   ```
5. Push nhánh lên GitHub và mở **Pull Request (PR)** về nhánh `main` kèm mô tả ngắn gọn nội dung thay đổi (và ảnh chụp màn hình nếu có sửa giao diện).

> **Lưu ý:** Không đổi khóa lưu dữ liệu (`xuehanzi_progress_v1`) hoặc cấu hình Auto-Updater trong PR đóng góp cho dự án gốc. Có thể đề xuất tăng phiên bản (`package.json`) nếu PR bổ sung tính năng hoặc sửa lỗi đáng kể.

---

## Lưu ý khi Fork & phát triển nhánh riêng

Dự án phát hành theo giấy phép **MIT**, bạn hoàn toàn có thể fork và tùy biến theo hướng riêng. Trước khi build phát hành phiên bản của bạn, hãy đổi lại các định danh sau để không xung đột dữ liệu hoặc tự cập nhật nhầm từ repo gốc:

1. **Auto-updater & liên kết GitHub:** Cập nhật `GITHUB_OWNER` / `GITHUB_REPO` trong `electron/main.cjs` và liên kết trong `src/components/layout/AboutLicenseModal.tsx`.
2. **Định danh ứng dụng & thư mục dữ liệu:** Cập nhật `name`, `build.appId`, `build.productName` trong `package.json` và `app.setName(...)` / `APP_SCHEME` trong `electron/main.cjs`.
3. **Bản quyền:** Giữ nguyên thông báo bản quyền gốc trong `LICENSE` theo điều khoản giấy phép MIT.

---

## Công nghệ sử dụng

- **Frontend:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Lucide Icons, Hanzi Writer (`hanzi-writer-data` / MakeMeAHanzi).
- **Desktop:** Electron 45, electron-builder (NSIS Windows Installer).
