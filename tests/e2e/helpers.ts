import type { Page } from '@playwright/test';

export async function pickGrade(page: Page, g: number) {
  const b = page.locator(`#gp [data-g="${g}"]`);
  if (await b.count()) await b.click();
}
export async function passGate(page: Page) {
  const q = await page.locator('.gate .gq').innerText();
  const [a, b] = q.replace('= ?', '').split('×').map(x => parseInt(x, 10));
  await page.fill('#gin', String(a * b));
  await page.click('[data-gt=ok]');
}

/** Supabase giả lập: lưu dữ liệu trong bộ nhớ của test. */
export interface MockDB { children: any[]; child_state: Record<string, any>; consents: any[]; otp: string[]; deleted: boolean }
export const USER = { id: '11111111-1111-1111-1111-111111111111', email: 'ba@example.com', aud: 'authenticated', role: 'authenticated' };

export async function mockSupabase(page: Page, db: MockDB, signedIn: boolean) {
  if (signedIn) {
    await page.addInitScript(u => {
      const now = Math.floor(Date.now() / 1000);
      localStorage.setItem('goc-hoc-auth', JSON.stringify({ access_token: 'tok', token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: 'ref', user: u }));
    }, USER);
  }
  await page.route('https://mock.supabase.test/**', async route => {
    const req = route.request(), url = new URL(req.url()), m = req.method(), p = url.pathname;
    const accept = req.headers()['accept'] || '';
    const json = (status: number, body: unknown) => route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
    if (m === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
    if (p === '/auth/v1/otp') { db.otp.push(JSON.parse(req.postData() || '{}').email); return json(200, {}); }
    if (p === '/auth/v1/logout') return route.fulfill({ status: 204 });
    if (p === '/auth/v1/user') return json(200, USER);
    const eq = (k: string) => (url.searchParams.get(k) || '').replace(/^eq\./, '');
    const one = accept.includes('vnd.pgrst.object');
    if (p === '/rest/v1/children') {
      if (m === 'GET') return json(200, db.children);
      if (m === 'POST') {
        const b = JSON.parse(req.postData() || '{}');
        let row = b.device_key ? db.children.find(c => c.device_key === b.device_key) : undefined;
        if (row) Object.assign(row, b);
        else { row = { ...b, id: 'c' + (db.children.length + 1) + '-0000-0000-0000-000000000000', created_at: new Date().toISOString() }; db.children.push(row); }
        return json(201, one ? { id: row.id } : [{ id: row.id }]);
      }
      if (m === 'PATCH') { const id = eq('id'); const row = db.children.find(c => c.id === id); Object.assign(row || {}, JSON.parse(req.postData() || '{}')); return route.fulfill({ status: 204 }); }
      if (m === 'DELETE') { db.children = db.children.filter(c => c.id !== eq('id')); return route.fulfill({ status: 204 }); }
    }
    if (p === '/rest/v1/child_state') {
      if (m === 'GET') { const r = db.child_state[eq('child_id')]; return one ? (r ? json(200, r) : json(406, { code: 'PGRST116', message: 'no rows' })) : json(200, r ? [r] : []); }
      if (m === 'POST') { const b = JSON.parse(req.postData() || '{}'); db.child_state[b.child_id] = b; return route.fulfill({ status: 201 }); }
    }
    if (p === '/rest/v1/consents' && m === 'POST') { db.consents.push(JSON.parse(req.postData() || '{}')); return route.fulfill({ status: 201 }); }
    if (p === '/rest/v1/rpc/delete_my_account') { db.deleted = true; db.children = []; db.child_state = {}; return json(200, null); }
    return json(404, { message: 'not mocked ' + m + ' ' + p });
  });
}
export const newDB = (): MockDB => ({ children: [], child_state: {}, consents: [], otp: [], deleted: false });
