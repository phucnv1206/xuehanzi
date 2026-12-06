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
            if (id.includes('courseLessons')) return 'hsk30-lessons';
            if (id.includes('readingHsk30_')) return 'hsk30-reading';
            if (id.includes('listeningTracks')) return 'hsk30-listening';
            if (id.includes('dailyLifeVocab')) return 'hsk30-daily';
            if (id.includes('grammar') || id.includes('sentenceOrders')) {
              return 'hsk30-grammar';
            }
            if (id.includes('specialNotes')) return 'hsk-special-notes';
            if (id.includes('tourGuides')) return 'hsk-tours';
            if (id.includes('hsk30_1') || id.includes('hsk30_2')) {
              return 'hsk30-data-12';
            }
            if (id.includes('hsk30_3') || id.includes('hsk30_4')) {
              return 'hsk30-data-34';
            }
            if (id.includes('hsk30_5') || id.includes('hsk30_6')) {
              return 'hsk30-data-56';
            }
            if (id.includes('hsk30_7')) return 'hsk30-data-7';
            if (id.includes('hsk30_8')) return 'hsk30-data-8';
            if (id.includes('hsk30_9')) return 'hsk30-data-9';
            if (id.includes('hsk30_')) return 'hsk30-data';
            return 'hsk-common';
          }
        },
      },
    },
  },
});
