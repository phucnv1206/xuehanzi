# Hướng dẫn cho Claude Code trong repo XueHanzi

@AGENTS.md

## Cách làm việc với nhóm
- Luôn trả lời và viết giao diện bằng tiếng Việt. Người dùng chính còn yếu code: sau mỗi bước, giải thích ngắn gọn đã sửa file nào và vì sao.
- Không làm trên nhánh `main`. Mỗi việc một nhánh tên `feature/<ten-ngan>` hoặc `fix/<ten-ngan>`, xong thì mở Pull Request để người còn lại duyệt.
- Không tự tăng phiên bản, không tạo GitHub Release, không chạy `electron:build` để phát hành nếu chưa được yêu cầu. Bản phát hành công khai chỉ làm sau khi cả hai người đã thử bản build.
- Trước khi báo xong: `node scripts/validate_data.mjs` (0 lỗi) và `npm run build` (tsc 0 lỗi).
- Việc lớn (nhiều file, đổi dữ liệu): lập kế hoạch trước, chờ duyệt rồi mới sửa.

## Gộp app 字感
- Tài liệu và mã tham khảo ở `reference/zigan-port-kit/` (đọc `FEATURES.md` trước). Đây là tài liệu tham khảo, không đóng gói vào app.
- Không gọi `window.claude.*`: thay theo bảng ở mục 4 của `FEATURES.md`.
