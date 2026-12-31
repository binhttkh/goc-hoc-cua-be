// Kết nối Supabase: đăng nhập phụ huynh (link qua email, tuỳ chọn Google) và đồng bộ dữ liệu từng bé.
// Phần giao diện (src/legacy/07-features.js) gọi qua window.GHCloud.
// Bảo mật nằm ở cơ sở dữ liệu: Row Level Security trong supabase/migrations chỉ cho mỗi phụ huynh
// đọc/ghi dữ liệu của chính mình, nên khoá "anon" để công khai trên trình duyệt là đúng thiết kế.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/** Đổi chuỗi này khi sửa public/privacy.html để ghi nhận lại sự đồng ý của phụ huynh. */
export const POLICY_VERSION = '2026-12-31';

export interface ChildRow { id: string; nickname: string; grade: number; kite: number; updated_at?: string }
export interface Cloud {
  policy: string;
  google: boolean;
  enabled(): boolean;
  email(): Promise<string | null>;
  onAuth(cb: (email: string | null) => void): void;
  signInEmail(email: string): Promise<void>;
  signInGoogle(): Promise<void>;
  signOut(): Promise<void>;
  recordConsent(): Promise<void>;
  listChildren(): Promise<ChildRow[]>;
  saveChild(c: { id?: string; key?: string; nickname: string; grade: number; kite: number }): Promise<string>;
  deleteChild(id: string): Promise<void>;
  getState(childId: string): Promise<{ data: unknown; updated_at: string } | null>;
  putState(childId: string, data: unknown): Promise<void>;
  deleteAccount(): Promise<void>;
}

const URL_ = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
let sb: SupabaseClient | null = null;

function client(): SupabaseClient | null {
  if (!URL_ || !KEY) return null;
  if (!sb) sb = createClient(URL_, KEY, {
    auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'goc-hoc-auth' },
  });
  return sb;
}
function need(): SupabaseClient {
  const c = client();
  if (!c) throw new Error('Chưa cấu hình Supabase');
  return c;
}
function check<T>(r: { data: T; error: { message: string } | null }): T {
  if (r.error) throw new Error(r.error.message);
  return r.data;
}
const back = () => location.origin + location.pathname + '#cai-dat';
/** Dữ liệu một bé tối đa ~1,5 MB (phòng lỗi ghi quá lớn). */
const MAX_STATE = 1_500_000;

export const cloud: Cloud = {
  policy: POLICY_VERSION,
  google: import.meta.env.VITE_AUTH_GOOGLE === '1',
  enabled: () => !!client(),
  async email() {
    const c = client();
    if (!c) return null;
    const { data } = await c.auth.getSession();
    return data.session?.user.email ?? null;
  },
  onAuth(cb) {
    client()?.auth.onAuthStateChange((_e, s) => cb(s?.user.email ?? null));
  },
  async signInEmail(email) {
    const { error } = await need().auth.signInWithOtp({ email, options: { emailRedirectTo: back(), shouldCreateUser: true } });
    if (error) throw new Error(error.message);
  },
  async signInGoogle() {
    const { error } = await need().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back() } });
    if (error) throw new Error(error.message);
  },
  async signOut() {
    await client()?.auth.signOut();
  },
  async recordConsent() {
    check(await need().from('consents').upsert({ policy_version: POLICY_VERSION, agreed_at: new Date().toISOString() }));
  },
  async listChildren() {
    return check(await need().from('children').select('id,nickname,grade,kite,updated_at').order('created_at')) as ChildRow[];
  },
  async saveChild(c) {
    const row = { nickname: c.nickname.slice(0, 24), grade: Math.min(5, Math.max(1, c.grade | 0)), kite: c.kite | 0, updated_at: new Date().toISOString() };
    if (c.id) {
      check(await need().from('children').update(row).eq('id', c.id));
      return c.id;
    }
    // upsert theo (phụ huynh, mã máy-hồ sơ): hai tab cùng tạo một lúc vẫn chỉ ra một dòng
    const d = check(await need().from('children').upsert({ ...row, device_key: (c.key || '').slice(0, 80) || null }, { onConflict: 'parent_id,device_key' }).select('id').single()) as { id: string };
    return d.id;
  },
  async deleteChild(id) {
    check(await need().from('children').delete().eq('id', id));
  },
  async getState(childId) {
    return check(await need().from('child_state').select('data,updated_at').eq('child_id', childId).maybeSingle()) as { data: unknown; updated_at: string } | null;
  },
  async putState(childId, data) {
    if (JSON.stringify(data).length > MAX_STATE) throw new Error('Dữ liệu quá lớn');
    check(await need().from('child_state').upsert({ child_id: childId, data, updated_at: new Date().toISOString() }));
  },
  async deleteAccount() {
    check(await need().rpc('delete_my_account'));
    await need().auth.signOut();
  },
};

export function installCloud(): void {
  (window as unknown as { GHCloud: Cloud }).GHCloud = cloud;
}
