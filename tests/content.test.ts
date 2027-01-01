import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { bootApp, type AppHandle } from './harness';

let A: AppHandle;
beforeAll(async () => { A = await bootApp(); }, 30_000);
afterAll(() => A?.close());

describe('chấm điểm', () => {
  it('số thập phân và hàng nghìn', () => {
    const { right } = A.t;
    expect(right({ type: 'input', answer: '3,5' }, '3.5')).toBe(true);
    expect(right({ type: 'input', answer: '3,5' }, '35')).toBe(false);
    expect(right({ type: 'input', answer: '12500' }, '12 500')).toBe(true);
  });
});

describe.each([1, 2, 3, 4, 5])('lớp %i', g => {
  it('mọi bài có câu hỏi hợp lệ, đáp án đúng, có cách làm từng bước', async () => {
    const t = A.t;
    t.cfg.grade = g;
    await t.loadGrade(g);
    const problems: string[] = [];
    let total = 0;
    for (const s of t.subjOf(g)) {
      for (const it of t.itemsOf(s).filter((x: any) => x.gens)) {
        for (let r = 0; r < 4; r++) {
          let qs: any[];
          try { qs = t.genQs(it.gens); } catch (e: any) { problems.push(`${s} ${it.title}: ${e.message}`); break; }
          for (const q of qs) {
            total++;
            const a = [].concat(q.answer)[0];
            if (!t.right(q, a)) problems.push(`${s} sai đáp án: ${q.q}`);
            if (q.type === 'choice' && (!q.options.includes(q.answer) || new Set(q.options).size !== q.options.length)) problems.push(`${s} lựa chọn lỗi: ${q.q}`);
            const steps = t.stepsOf(q);
            if (!steps.length || steps.some((x: any) => !x.say)) problems.push(`${s} thiếu cách làm: ${q.q}`);
            t.qH(q, 0);
          }
        }
      }
    }
    expect(problems.slice(0, 10)).toEqual([]);
    expect(total).toBeGreaterThan(2000);
  }, 120_000);
});

const BANK_GRADES = [1, 2, 3, 4, 5].filter(g => require('node:fs').existsSync(require('node:path').resolve(__dirname, `../public/content/bank${g}.js`)));
describe.each(BANK_GRADES)('ngân hàng câu hỏi gốc lớp %i', g => {
  it('mỗi chủ đề gắn được vào bài trong mục lục và mọi câu hợp lệ', async () => {
    const t = A.t;
    t.cfg.grade = g;
    await t.loadGrade(g);
    const ids = Object.keys(t.BKL).filter(id => id.startsWith(`bk${g}_`));
    expect(ids.length).toBeGreaterThan(15);
    const used = new Set<string>();
    for (const s of ['toan', 'tv']) for (const it of t.itemsOf(s)) for (const x of it.gens || []) if (t.BKL[x]) used.add(x);
    expect(ids.filter(id => !used.has(id))).toEqual([]);
    const problems: string[] = [];
    for (const id of ids) for (let r = 0; r < 30; r++) {
      const q = t.GEN[id]();
      if (![1, 2, 3].includes(q.lv)) problems.push(`${id} thiếu mức: ${q.q}`);
      if (!t.right(q, [].concat(q.answer)[0])) problems.push(`${id} sai đáp án: ${q.q}`);
      if (q.type === 'choice' && !q.options.includes(q.answer)) problems.push(`${id} lựa chọn lỗi: ${q.q}`);
      if (!t.stepsOf(q).length) problems.push(`${id} thiếu cách làm: ${q.q}`);
      t.qH(q, 0);
    }
    expect(problems.slice(0, 10)).toEqual([]);
  });

  it('đề thi thử ghép đủ câu, xếp từ mức 1 đến mức 3, Tiếng Việt mở đầu bằng bài đọc', async () => {
    const t = A.t;
    t.cfg.grade = g;
    await t.loadGrade(g);
    for (const [s, n] of [['toan', g <= 2 ? 10 : 12], ['tv', 10]] as const) {
      const gens = [...new Set(t.itemsOf(s).filter((x: any) => x.gens && !/nâng cao/i.test(x.group || '')).flatMap((x: any) => x.gens))] as string[];
      for (let r = 0; r < 20; r++) {
        const qs = t.levelExam(s, gens, n);
        expect(qs.length).toBe(n);
        expect(new Set(qs.map((q: any) => q.q)).size).toBe(n);
        const tail = qs.filter((q: any) => !q.passage).map((q: any) => q.lv || 1);
        expect(tail).toEqual([...tail].sort((a, b) => a - b));
        expect(qs.some((q: any) => q.lv === 3)).toBe(true);
        if (s === 'tv') expect(qs[0].passage).toBeTruthy();
      }
    }
  });
});
