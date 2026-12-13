# Skill cho Claude Code trong repo XueHanzi

Claude Code tự nạp các skill trong thư mục này khi làm việc trong repo. Các skill **không** được đóng gói vào app (`build.files` chỉ gồm `dist/` và `electron/`).

| Skill | Dùng khi | Nguồn |
|---|---|---|
| `frontend-design` | Thiết kế hoặc chỉnh giao diện (màu, chữ, bố cục) | anthropics/skills |
| `webapp-testing` | Mở app bằng Playwright để bấm thử, chụp màn hình, đọc lỗi console. Lưu ý: XueHanzi chặn chạy trên trình duyệt thường (`DesktopOnlyNotice`), nên chỉ thử được phần hiện ra trước thông báo đó. Cần Python + `pip install playwright` | anthropics/skills |
| `mcp-builder` | Xây MCP server để Claude kết nối dịch vụ ngoài. Script cần `pip install -r scripts/requirements.txt` | anthropics/skills |

- Chép nguyên văn từ https://github.com/anthropics/skills (commit `c82f95bc9d46711013adb11f692bcd915f559ce0`, ngày 2026-12-04).
- Giấy phép: Apache 2.0, xem `LICENSE.txt` trong từng thư mục. Không sửa nội dung bên trong các skill này. Muốn cập nhật thì chép lại bản mới từ repo gốc.
