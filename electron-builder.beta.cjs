// Cấu hình đóng gói bản XueHanzi Beta (bản thử nội bộ, KHÔNG phát hành công khai).
// Dùng: npm run electron:build:beta  ->  release-beta/XueHanzi-Beta-Setup-vX.Y.Z.exe
//
// Kế thừa toàn bộ cấu hình "build" trong package.json, chỉ đổi danh tính để bản Beta
// cài song song với bản chính thức mà không đụng nhau:
// - appId / productName / name khác -> mục riêng trong Settings > Apps, thư mục cài riêng.
// - "xuehanziChannel": "beta" -> electron/main.cjs dùng %APPDATA%\XueHanzi-Beta
//   và tắt tự cập nhật.
// Bản chính thức vẫn build bằng `npm run electron:build` như cũ.
//
// Kênh Beta tự cập nhật: workflow .github/workflows/beta-channel.yml đặt biến môi trường
// XUEHANZI_BETA_BUILD (số build tăng dần) và XUEHANZI_BETA_SHA. Khi có số build:
// - phiên bản thành X.Y.Z-beta.<số build> (hiện trong app),
// - "xuehanziBetaBuild" được ghi vào package.json đóng gói kèm để app so với
//   beta-manifest.json trên GitHub và tự cập nhật.
// Build trên máy (không có XUEHANZI_BETA_BUILD) là "Beta tự build": KHÔNG tự cập nhật,
// để bản đang thử không bị bản trên kênh đè mất.
const pkg = require('./package.json');
const base = pkg.build;

const betaBuild = Number.parseInt(process.env.XUEHANZI_BETA_BUILD || '', 10);
const isChannelBuild = Number.isInteger(betaBuild) && betaBuild > 0;
const channelMetadata = isChannelBuild
  ? {
      version: `${pkg.version}-beta.${betaBuild}`,
      xuehanziBetaBuild: betaBuild,
      xuehanziBetaSha: String(process.env.XUEHANZI_BETA_SHA || ''),
    }
  : {};

module.exports = {
  ...base,
  appId: 'com.xuehanzi.desktop.beta',
  productName: 'XueHanzi Beta',
  extraMetadata: {
    name: 'xuehanzi-beta',
    xuehanziChannel: 'beta',
    ...channelMetadata,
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
