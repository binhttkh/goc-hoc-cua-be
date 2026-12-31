// Chuyển dữ liệu app (data1..5.js) thành seed.json để nạp vào cơ sở dữ liệu.
// Chạy: node tools/export-seed.mjs  (đặt cạnh các file data*.js của app)
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path';
const dir = process.argv[2] || '.'; const ctx = { window: {} }; vm.createContext(ctx);
for (const g of [1, 2, 4, 5]) { const f = path.join(dir, `data${g}.js`); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8').replace(/^window\.GD=window\.GD\|\|\{\};/m, 'window.GD=window.GD||{};var GD=window.GD;'), ctx); }
const GD = ctx.window.GD || {}; const out = { units: [], lessons: [], questions: [], vocab: [], passages: [] };
const split = s => { const [prompt, answer, ...rest] = s.split('|'); const explain = rest.length > 2 ? rest.pop() : rest.length === 2 ? null : rest.pop() ?? null; return { prompt, answer, wrong: rest.filter(Boolean), explain }; };
for (const [g, G] of Object.entries(GD)) {
  (G.tvlex?.passages || []).forEach((p, i) => out.passages.push({ grade: +g, idx: i, title: p.title, body: p.text }));
  for (const [subject, groups] of Object.entries(G.toc || {})) {
    const series = subject === 'ta' ? 'Tiếng Anh Global Success' : 'Kết nối tri thức với cuộc sống';
    groups.forEach(([title, items], ui) => {
      const unitKey = `${g}/${subject}/${ui}`; out.units.push({ key: unitKey, grade: +g, subject, series, position: ui, title, is_advanced: /nâng cao/i.test(title) });
      items.forEach(([no, ltitle, src], li) => {
        const key = `${unitKey}/${li}`; let kind, generators = null, params = null;
        if (typeof src === 'string') { kind = src === 'mix' ? 'mix' : 'generator'; generators = src.startsWith('mx:') ? src.slice(3).split(',') : [src]; }
        else if (Array.isArray(src)) { kind = 'pool'; src.forEach(q => out.questions.push({ lesson: key, kind: 'choice', ...split(q) })); }
        else if (src?.v) { kind = 'phonics'; params = { targets: src.v }; }
        else if (src?.voc) { kind = 'vocab'; src.voc.split(';').forEach(x => { const [en, vi] = x.split('|'); out.vocab.push({ lesson: key, en, vi }); }); (src.gr || []).forEach(q => { const [prompt, answer, w1, w2, explain] = q.split('|'); out.questions.push({ lesson: key, kind: 'gap', prompt, answer, wrong: [w1, w2].filter(Boolean), explain, lang: 'en' }); }); }
        else if (src?.tv) { kind = 'tv'; params = { types: src.tv }; }
        else if (src?.p != null) { kind = 'passage'; params = { passage: src.p }; }
        out.lessons.push({ key, unit: unitKey, position: li, lesson_no: no || null, title: ltitle, source_kind: kind, generators, params });
      });
    });
  }
}
fs.writeFileSync(path.join(dir, 'seed.json'), JSON.stringify(out, null, 1));
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length])));
