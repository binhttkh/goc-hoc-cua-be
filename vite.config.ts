import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';
import fs from 'node:fs';
import path from 'node:path';

const LEGACY_DIR = path.resolve(__dirname, 'src/legacy');
const LEGACY_ID = 'virtual:legacy-app';

/** Ghép các tệp trong src/legacy theo thứ tự tên thành một module (chúng dùng chung phạm vi biến). */
export function legacySource(): string {
  return fs.readdirSync(LEGACY_DIR).filter(f => f.endsWith('.js')).sort()
    .map(f => `// ---- ${f}\n` + fs.readFileSync(path.join(LEGACY_DIR, f), 'utf8')).join('\n');
}

function legacyApp(): Plugin {
  return {
    name: 'legacy-app',
    resolveId: id => (id === LEGACY_ID ? '\0' + LEGACY_ID : undefined),
    load(id) {
      if (id !== '\0' + LEGACY_ID) return;
      for (const f of fs.readdirSync(LEGACY_DIR)) this.addWatchFile(path.join(LEGACY_DIR, f));
      return legacySource();
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(LEGACY_DIR)) { server.ws.send({ type: 'full-reload' }); return []; }
    },
  };
}

/** Bản một tệp cho claude.ai: dữ liệu các lớp nằm ngay thư mục gốc, phông chữ lấy từ Google Fonts. */
function singleMode(): Plugin {
  return {
    name: 'single-mode',
    transformIndexHtml: html => html
      .replace('content/data3.js', 'data3.js')
      .replace('<!--FONTS-->', '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;800&display=swap" rel="stylesheet">')
      .replace(/<link rel="(icon|apple-touch-icon)"[^>]*>/g, ''),
  };
}

export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    define: { __SINGLE__: JSON.stringify(single), __CONTENT__: JSON.stringify(single ? '' : 'content/') },
    build: single ? { outDir: 'dist-single', assetsInlineLimit: 100_000_000, copyPublicDir: false } : { outDir: 'dist', sourcemap: true },
    plugins: [
      legacyApp(),
      ...(single ? [singleMode(), viteSingleFile()] : [
        VitePWA({
          registerType: 'autoUpdate',
          injectRegister: 'auto',
          includeAssets: ['icons/*.png', 'content/*.js', 'privacy.html'],
          manifest: {
            name: 'Góc học của bé', short_name: 'Góc học', lang: 'vi',
            description: 'Bé tự học lớp 1–5 theo sách Kết nối tri thức với cuộc sống',
            start_url: './#hom-nay', scope: './', display: 'standalone',
            background_color: '#fffdf6', theme_color: '#ffd23f',
            icons: [
              { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
              { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
            ],
          },
          workbox: {
            globPatterns: ['**/*.{js,css,html,png,woff2}'],
            maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
            navigateFallbackDenylist: [/privacy\.html$/],
            runtimeCaching: [],
          },
        }),
      ]),
    ],
  };
});
