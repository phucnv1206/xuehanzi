// Cấu hình đóng gói bản XueHanzi Beta (bản thử nội bộ, KHÔNG phát hành công khai).
// Dùng: npm run electron:build:beta  ->  release-beta/XueHanzi-Beta-Setup-vX.Y.Z.exe
//
// Kế thừa toàn bộ cấu hình "build" trong package.json, chỉ đổi danh tính để bản Beta
// cài song song với bản chính thức mà không đụng nhau:
// - appId / productName / name khác -> mục riêng trong Settings > Apps, thư mục cài riêng.
// - "xuehanziChannel": "beta" -> electron/main.cjs dùng %APPDATA%\XueHanzi-Beta
//   và tắt tự cập nhật.
// Bản chính thức vẫn build bằng `npm run electron:build` như cũ.
const base = require('./package.json').build;

module.exports = {
  ...base,
  appId: 'com.xuehanzi.desktop.beta',
  productName: 'XueHanzi Beta',
  extraMetadata: {
    name: 'xuehanzi-beta',
    xuehanziChannel: 'beta',
  },
  directories: {
    ...base.directories,
    output: 'release-beta',
  },
  win: {
    ...base.win,
    artifactName: 'XueHanzi-Beta-Setup-v${version}.exe',
  },
  nsis: {
    ...base.nsis,
    shortcutName: 'XueHanzi Beta',
  },
  publish: null,
};
