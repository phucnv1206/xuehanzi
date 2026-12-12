import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const isElectronDesktop = Boolean(
  typeof window !== 'undefined' &&
    (window.xuehanziUpdater || window.xuehanziTts || window.xuehanziTray),
);

function DesktopOnlyNotice() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-stone-200 rounded-2xl shadow-sm p-7 text-center space-y-4">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#C83E37] text-white flex items-center justify-center text-3xl font-kai shadow-sm">
          学
        </div>
        <h1 className="text-xl font-bold tracking-tight">
          XueHanzi hỗ trợ ứng dụng Desktop (Windows &amp; macOS)
        </h1>
        <p className="text-sm text-stone-600 leading-relaxed">
          Phiên bản hiện tại được thiết kế chạy trực tiếp trên ứng dụng Desktop (Electron)
          để hỗ trợ phát âm tiếng Trung, luyện viết ngoại tuyến, khay hệ thống và tự động cập nhật.
        </p>
        <a
          href="https://github.com/phucnv1206/xuehanzi/releases/latest"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold text-sm transition-colors"
        >
          Tải bộ cài mới nhất (Windows / macOS)
        </a>
        <p className="text-xs text-stone-400 pt-1">
          Dành cho nhà phát triển: chạy <code className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">npm run build &amp;&amp; npm run electron:dev</code>
        </p>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isElectronDesktop ? <App /> : <DesktopOnlyNotice />}</StrictMode>,
);
