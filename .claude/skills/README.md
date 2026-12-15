# Skill cho Claude Code trong repo XueHanzi

Claude Code tự nạp các skill trong thư mục này khi làm việc trong repo. Các skill **không** được đóng gói vào app (`build.files` chỉ gồm `dist/` và `electron/`).

| Skill | Dùng khi | Nguồn |
|---|---|---|
| `frontend-design` | Thiết kế hoặc chỉnh giao diện (màu, chữ, bố cục) | anthropics/skills |
| `webapp-testing` | Mở app bằng Playwright để bấm thử, chụp màn hình, đọc lỗi console. Lưu ý: XueHanzi chặn chạy trên trình duyệt thường (`DesktopOnlyNotice`), nên chỉ thử được phần hiện ra trước thông báo đó. Cần Python + `pip install playwright` | anthropics/skills |
| `mcp-builder` | Xây MCP server để Claude kết nối dịch vụ ngoài. Script cần `pip install -r scripts/requirements.txt` | anthropics/skills |

| `vercel-react-best-practices` | Viết hoặc soát code React cho nhanh, gọn (70 quy tắc). Nhiều quy tắc dành cho Next.js/máy chủ, không áp dụng cho app Electron này: chỉ lấy phần về component, hiệu năng render, kích thước bundle | vercel-labs/agent-skills |
| `web-design-guidelines` | Soát giao diện theo bộ quy tắc giao diện web (theo dạng `file:dòng`) | vercel-labs/agent-skills |
| `accessibility` | Kiểm tra và sửa khả năng truy cập theo WCAG 2.2 (bàn phím, độ tương phản, nhãn cho trình đọc màn hình) | addyosmani/web-quality-skills |
| `typescript-advanced-types` | Viết kiểu TypeScript phức tạp (generic, conditional, mapped types) | wshobson/agents |

### Nguồn và giấy phép
- `frontend-design`, `webapp-testing`, `mcp-builder`: chép nguyên văn từ https://github.com/anthropics/skills (commit `c82f95bc9d46711013adb11f692bcd915f559ce0`, ngày 2026-12-04). Giấy phép Apache 2.0, xem `LICENSE.txt` trong từng thư mục.
- `vercel-react-best-practices`, `web-design-guidelines`: từ https://github.com/vercel-labs/agent-skills (commit `18e8440f8e9eebe072fe1617bf19af957e942a97`, ngày 2026-12-14), cài bằng `npx skills add`. Repo nguồn không có file LICENSE; `vercel-react-best-practices` ghi `license: MIT` trong `SKILL.md`. Bộ quy tắc của `web-design-guidelines` lấy từ https://github.com/vercel-labs/web-interface-guidelines (MIT, xem `LICENSE`).
- `accessibility`: từ https://github.com/addyosmani/web-quality-skills (commit `afa8da942115f2961fdbfa80807ea0b232ff6c00`), MIT, xem `LICENSE`.
- `typescript-advanced-types`: từ https://github.com/wshobson/agents (commit `36715e2bc3094d584612ec4cf91d290bfb526ac8`), MIT, xem `LICENSE`.
- Không sửa nội dung bên trong các skill này. Muốn cập nhật thì chép lại bản mới từ repo gốc, ví dụ `npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code --copy`.
