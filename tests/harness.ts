// Chạy toàn bộ app trong JSDOM (không cần trình duyệt) để kiểm tra bộ tạo đề và chấm điểm.
import { JSDOM } from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');
export function legacySource(): string {
  const dir = path.join(ROOT, 'src/legacy');
  return fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
}

export interface AppHandle { w: any; t: any; close(): void }

export async function bootApp(hash = '#hoc-bai'): Promise<AppHandle> {
  const markup = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<body>([\s\S]*?)<script/)![1];
  const data = [3, 1, 2, 4, 5].map(g => fs.readFileSync(path.join(ROOT, `public/content/data${g}.js`), 'utf8')).join('\n;\n') + '\n;\n' + [1, 2, 3, 4, 5].map(g => path.join(ROOT, `public/content/bank${g}.js`)).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n;\n');
  const app = '"use strict";\n' + legacySource()
    .replace(/import\.meta\.env\.BASE_URL/g, "''")
    .replace(/import\.meta\.env\.MODE/g, "'test'")
    .replace(/import\.meta\.env/g, '({})')
    .replace(/__CONTENT__/g, "'content/'")
    .replace('const hot=window.claude?.hot;', 'window.__t={GEN,BKL,levelExam,bankGens,stepsOf,right,genQs,itemsOf,cfg,subjOf,loadGrade,qH,spk,render,picHTML,store,st:()=>st};const hot=window.claude?.hot;');
  const html = `<!DOCTYPE html><html><head></head><body>${markup}<script>${data}</script><script>${app}</script></body></html>`;
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://example.test/' + hash, pretendToBeVisual: true,
    beforeParse(w: any) {
      w.matchMedia = () => ({ matches: false, addEventListener() {} });
      w.speechSynthesis = { getVoices: () => [], cancel() {}, resume() {}, addEventListener() {}, speak(u: any) { setTimeout(() => u.onend && u.onend(), 2); } };
      w.SpeechSynthesisUtterance = class { text: string; constructor(t: string) { this.text = t; } };
      w.scrollTo = () => {};
    },
  });
  const w: any = dom.window;
  const errors: string[] = [];
  w.addEventListener('error', (e: any) => errors.push(e.message));
  for (let i = 0; i < 50 && !w.__t; i++) await new Promise(r => setTimeout(r, 50));
  if (!w.__t) throw new Error('App did not start: ' + errors.join('; '));
  await new Promise(r => setTimeout(r, 300));
  if (errors.length) throw new Error(errors.join('; '));
  return { w, t: w.__t, close: () => w.close() };
}
