# Hướng dẫn cho Claude Code trong repo XueHanzi

@AGENTS.md

## Cách làm việc với nhóm
- Luôn trả lời và viết giao diện bằng tiếng Việt. Người dùng chính còn yếu code: sau mỗi bước, giải thích ngắn gọn đã sửa file nào và vì sao.
- Không làm trên nhánh `main`. Mỗi việc một nhánh tên `feature/<ten-ngan>` hoặc `fix/<ten-ngan>`, xong thì mở Pull Request để người còn lại duyệt.
- Không tự tăng phiên bản, không tạo GitHub Release, không chạy `electron:build` để phát hành nếu chưa được yêu cầu. Bản phát hành công khai chỉ làm sau khi cả hai người đã thử bản build.
- Trước khi báo xong: `node scripts/validate_data.mjs` (0 lỗi) và `npm run build` (tsc 0 lỗi).
- Việc lớn (nhiều file, đổi dữ liệu): lập kế hoạch trước, chờ duyệt rồi mới sửa.

## Ba kiểu chạy app và dữ liệu của chúng
| Kiểu | Lệnh | Dữ liệu | Tự cập nhật |
|---|---|---|---|
| Chạy từ code | `npm.cmd run build` rồi `npm.cmd run electron:dev` | `%APPDATA%\XueHanzi-Dev` | Không |
| Bản Beta (thử nội bộ) | `npm.cmd run electron:build:beta` → `release-beta\XueHanzi-Beta-Setup-vX.Y.Z.exe` | `%APPDATA%\XueHanzi-Beta` | Không |
| Bản chính thức | Chỉ người phát hành, theo Playbook 5 trong `AGENTS.md` | `%APPDATA%\XueHanzi` | Có |

- Bản Beta là "XueHanzi Beta": mục riêng trong Settings → Apps, cài ở `%LOCALAPPDATA%\Programs\XueHanzi Beta`, cài song song với bản chính thức. Cấu hình ở `electron-builder.beta.cjs`; `electron/main.cjs` nhận ra Beta qua trường `xuehanziChannel: "beta"` trong `package.json` đóng gói kèm.
- Được phép chạy `electron:build:beta` để thử bất cứ lúc nào. Không bao giờ đưa file Beta lên GitHub Releases.
- Mỗi Pull Request vào `main` được GitHub Actions (`.github/workflows/build-beta-windows.yml`) tự build bản Beta. Người duyệt tải ở trang PR → Checks → Build Windows Beta (PR) → Artifacts, cài thử, duyệt rồi merge. Người phát hành làm bản chính thức sau đó.

## Gộp app 字感
- Tài liệu và mã tham khảo ở `reference/zigan-port-kit/` (đọc `FEATURES.md` trước). Đây là tài liệu tham khảo, không đóng gói vào app.
- Không gọi `window.claude.*`: thay theo bảng ở mục 4 của `FEATURES.md`.
