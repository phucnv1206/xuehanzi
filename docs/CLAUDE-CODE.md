# Dùng Claude Code cho XueHanzi

Tài liệu này giải thích ngắn gọn cách làm việc với Claude Code trong repo này. Nó dành cho cả hai người trong nhóm và cho người mới vào.

## 1. Claude biết gì khi mở một phiên mới?

Mỗi lần mở phiên mới trong thư mục repo, Claude **tự đọc** những thứ sau. Bạn không cần dán lại:

| Nguồn | Nằm ở đâu | Chứa gì | Ai thấy |
|---|---|---|---|
| `CLAUDE.md` | gốc repo | Quy tắc làm việc của nhóm (tiếng Việt, nhánh, PR, kiểm tra trước khi báo xong) | Cả nhóm, qua Git |
| `AGENTS.md` | gốc repo | Kiến trúc app và các quy tắc không được phá (khoá lưu tiến độ, dữ liệu, phát hành) | Cả nhóm, qua Git |
| Skill của repo | `.claude/skills/` | Hướng dẫn chuyên sâu, Claude chỉ nạp khi cần | Cả nhóm, qua Git |
| Skill cá nhân | `%USERPROFILE%\.claude\skills\` | Skill riêng của bạn | Chỉ máy bạn |
| Trí nhớ dự án | `%USERPROFILE%\.claude\projects\D--xuehanzi\memory\` | Ghi chú Claude tự lưu: tình trạng việc, đặc điểm máy | Chỉ máy bạn |

Muốn Claude **luôn** làm theo một điều gì đó, hãy thêm vào `CLAUDE.md` (qua PR). Nói trong lúc chat thì chỉ có tác dụng trong phiên đó, trừ khi bạn bảo Claude "ghi nhớ điều này".

## 2. Bốn khái niệm hay gây rối

### Kế hoạch (plan)
- Dùng cho **việc lớn**: nhiều file, đổi dữ liệu, đổi cách đóng gói. `CLAUDE.md` bắt buộc lập kế hoạch và chờ duyệt cho những việc này.
- Cách gọi: chọn **Plan mode** ở ô chọn chế độ cạnh khung chat, hoặc nói "lập kế hoạch trước, chưa sửa gì".
- Đọc kế hoạch, sửa chỗ chưa ổn rồi mới bảo "làm đi". Kế hoạch tốt phải nêu: sửa file nào, vì sao, kiểm tra bằng cách nào, rủi ro gì.
- Việc nhỏ (sửa một chữ, một màu) thì không cần kế hoạch.

### Skill
- Skill là một bộ hướng dẫn đóng gói sẵn. Claude **tự chọn** skill khi việc khớp mô tả, hoặc bạn gọi thẳng bằng `/tên-skill`.
- Skill đang có trong repo: `frontend-design` (thiết kế giao diện), `webapp-testing` (thử app bằng Playwright, chỉ hữu ích một phần vì app chặn chạy trên trình duyệt), `mcp-builder`. Xem `.claude/skills/README.md`.
- Ngoài ra còn các lệnh có sẵn của Claude Code, xem mục 4.

### Kiểm tra (verification)
Claude chỉ được báo "xong" khi đã chạy:
```powershell
node scripts/validate_data.mjs
```
```powershell
npm.cmd run build
```
Cả hai phải ra 0 lỗi. Sau đó **chính bạn** mở app để xem tận mắt, vì cửa sổ do Claude mở không hiện trên màn hình của bạn:
```powershell
npm.cmd run electron:dev
```
Nếu Claude báo "chưa kiểm tra được" một phần nào đó, đừng merge cho tới khi phần đó được thử.

### Lệnh (slash command)
Gõ `/` trong ô chat để xem danh sách. Những lệnh hữu ích cho dự án này nằm ở mục 4.

## 3. Quy trình cho mỗi việc

1. **Mở phiên mới cho mỗi việc lớn.** Phiên càng dài, Claude càng dễ quên chi tiết đầu.
2. **Mô tả việc** theo mẫu:
   > Việc: thêm chấm điểm từng nét vào trang Viết.
   > Bối cảnh: xem `reference/zigan-port-kit/FEATURES.md`.
   > Yêu cầu: lập kế hoạch trước, chờ tôi duyệt.
3. Claude tạo nhánh `feature/...` hoặc `fix/...`, không bao giờ làm trên `main`.
4. Duyệt kế hoạch, rồi để Claude sửa và kiểm tra (mục 2).
5. Claude commit, push và mở PR. GitHub tự build bản Beta cho PR đó (tab **Checks** → **Artifacts**).
6. Người còn lại tải bản Beta về thử, đọc code, rồi merge.
7. Sau khi merge, kênh `beta-channel` tự có bản mới. Bản XueHanzi Beta trên máy cả hai người tự cập nhật.
8. Khi cả hai thấy ổn, người phát hành làm bản chính thức theo Playbook 5 trong `AGENTS.md`.

## 4. Lệnh nên dùng

| Lệnh | Khi nào dùng |
|---|---|
| `/code-review` | Trước khi mở PR, nhờ Claude tìm lỗi trong thay đổi |
| `/simplify` | Dọn code cho gọn sau khi tính năng đã chạy |
| `/security-review` | Khi sửa `electron/` (cập nhật tự động, tải file, IPC) |
| `/run` | Nhờ Claude mở app để xem thay đổi |
| `/compact` | Phiên đã dài nhưng chưa muốn mở phiên mới: Claude tóm tắt lại để nhẹ bớt |
| `/clear` | Bắt đầu lại từ đầu trong cùng cửa sổ |

## 5. Bản thật và bản thử

| Kiểu chạy | Lệnh hoặc nguồn | Dữ liệu | Tự cập nhật |
|---|---|---|---|
| Chạy từ code | `npm.cmd run electron:dev` | `%APPDATA%\XueHanzi-Dev` | Không |
| Beta tự build | `npm.cmd run electron:build:beta` | `%APPDATA%\XueHanzi-Beta` | Không |
| Beta của một PR | PR → Checks → Artifacts | `%APPDATA%\XueHanzi-Beta` | Không |
| Beta kênh chung | Pre-release `beta-channel` trên GitHub | `%APPDATA%\XueHanzi-Beta` | Có, sau mỗi lần merge |
| Chính thức | GitHub Releases (Latest) | `%APPDATA%\XueHanzi` | Có |

Bản Beta và bản chính thức cài song song trên cùng máy mà không đụng dữ liệu nhau. Không bao giờ đưa file Beta vào một bản phát hành chính thức.

## 6. Chuyển sang máy khác hoặc cài lại máy

1. Cài Node.js, Git, GitHub CLI (`gh`), rồi chạy `gh auth login`.
2. `git clone https://github.com/phucnv1206/xuehanzi.git`, rồi chạy `npm.cmd ci` trong thư mục repo.
3. Mở Claude Code trong thư mục repo. `CLAUDE.md`, `AGENTS.md` và skill của repo tự có tác dụng.
4. Skill cá nhân: giải nén file zip skill vào `%USERPROFILE%\.claude\skills\`. Bỏ qua thư mục `synced`, vì tài khoản Claude tự đồng bộ thư mục đó.
5. Trí nhớ dự án không đi theo repo. Phiên đầu tiên trên máy mới, hãy kể cho Claude tình trạng hiện tại, hoặc bảo nó đọc mục này và `git log`.
