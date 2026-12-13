# Hướng dẫn cho Claude Code trong repo XueHanzi

@AGENTS.md

## Cách làm việc với nhóm
- Luôn trả lời và viết giao diện bằng tiếng Việt. Người dùng chính còn yếu code: sau mỗi bước, giải thích ngắn gọn đã sửa file nào và vì sao.
- Không làm trên nhánh `main`. Mỗi việc một nhánh tên `feature/<ten-ngan>` hoặc `fix/<ten-ngan>`, xong thì mở Pull Request để người còn lại duyệt.
- Không tự tăng phiên bản, không tạo GitHub Release, không chạy `electron:build` để phát hành nếu chưa được yêu cầu. Bản phát hành công khai chỉ làm sau khi cả hai người đã thử bản build.
- Trước khi báo xong: `node scripts/validate_data.mjs` (0 lỗi) và `npm run build` (tsc 0 lỗi).
- Việc lớn (nhiều file, đổi dữ liệu): lập kế hoạch trước, chờ duyệt rồi mới sửa.
- Hướng dẫn dùng Claude Code cho dự án này (kế hoạch, skill, kiểm tra, lệnh, chuyển máy): `docs/CLAUDE-CODE.md`.

## Các kiểu chạy app và dữ liệu của chúng
| Kiểu | Lấy ở đâu | Dữ liệu | Tự cập nhật |
|---|---|---|---|
| Chạy từ code | `npm.cmd run build` rồi `npm.cmd run electron:dev` | `%APPDATA%\XueHanzi-Dev` | Không |
| Beta tự build | `npm.cmd run electron:build:beta` → `release-beta\` | `%APPDATA%\XueHanzi-Beta` | Không |
| Beta của PR | Trang PR → Checks → Build Windows Beta (PR) → Artifacts | `%APPDATA%\XueHanzi-Beta` | Không |
| **Beta kênh chung** | Trang Release `beta-channel` → `XueHanzi-Beta-Setup.exe` (cài một lần) | `%APPDATA%\XueHanzi-Beta` | Có, mỗi khi `main` có code mới |
| Bản chính thức | Chỉ người phát hành, theo Playbook 5 trong `AGENTS.md` | `%APPDATA%\XueHanzi` | Có, từ bản Latest |

- Bản Beta là "XueHanzi Beta": mục riêng trong Settings → Apps, cài ở `%LOCALAPPDATA%\Programs\XueHanzi Beta`, cài song song với bản chính thức. Chi tiết kỹ thuật: Playbook 6 trong `AGENTS.md`.
- Quy trình hằng ngày: sửa code trên nhánh → PR → người kia duyệt và merge → khoảng 3 phút sau Beta trên cả hai máy tự cập nhật → cả hai thử → người phát hành làm bản chính thức.
- Được phép chạy `electron:build:beta` để thử bất cứ lúc nào.
- Ngoại lệ duy nhất của quy tắc "không tạo GitHub Release": Pre-release `beta-channel`, và chỉ do workflow `beta-channel.yml` tạo hoặc ghi đè. Không tự tay tạo Release Beta, không đánh dấu `beta-channel` là Latest, không đưa file Beta vào bản `vX.Y.Z`.

## Gộp app 字感
- Tài liệu và mã tham khảo ở `reference/zigan-port-kit/` (đọc `FEATURES.md` trước). Đây là tài liệu tham khảo, không đóng gói vào app.
- Không gọi `window.claude.*`: thay theo bảng ở mục 4 của `FEATURES.md`.
