import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const pkg = JSON.parse(
  fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
) as { version: string };

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version || '1.0.0'),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('hanzi-writer')) return 'hanzi-writer';
            if (id.includes('lucide-react')) return 'icons';
            return 'vendor';
          }
          if (id.includes('/src/data/') || id.includes('\\src\\data\\')) {
            if (id.includes('charInfo')) return 'hsk-charinfo';
            if (id.includes('readingHsk30_')) return 'hsk30-reading';
            if (id.includes('readingPassages')) return 'hsk-reading';
            if (id.includes('hsk30_')) return 'hsk30-data';
            return 'hsk-data';
          }
        },
      },
    },
  },
});
