# Góc học của bé

App tự học cho bé lớp 1–5 theo sách **Kết nối tri thức với cuộc sống** (Tiếng Anh: Global Success). Chạy trên trình duyệt, cài được lên màn hình như app (PWA), học được khi không có mạng. Ba mẹ có thể đăng nhập để đồng bộ tiến độ giữa các máy.

## Công nghệ
| Phần | Dùng |
|---|---|
| Ngôn ngữ, build | TypeScript, Vite |
| Giao diện | JavaScript thuần chia module trong `src/legacy/` (ghép theo thứ tự tên tệp) |
| Cài như app, offline | vite-plugin-pwa (Workbox) |
| Website | Cloudflare Pages |
| Tài khoản, dữ liệu | Supabase (Postgres + Auth, phân quyền Row Level Security) |
| Kiểm thử | Vitest (nội dung 5 lớp), Playwright (trình duyệt, máy tính + điện thoại) |
| Tự động | GitHub Actions |

## Chạy trên máy
```bash
npm install
cp .env.example .env.local   # điền VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY (bỏ trống thì app chạy không đồng bộ)
npm run dev                  # http://localhost:5173
npm test                     # kiểm tra mọi bài của 5 lớp
npm run test:e2e             # kiểm thử trên trình duyệt (Supabase giả lập)
npm run build                # ra thư mục dist/
npm run build:single         # một tệp index.html cho claude.ai (dist-single/)
```

## Cấu trúc
```
src/
  main.ts            điểm vào: CSS, phông chữ, Supabase, rồi giao diện
  cloud/supabase.ts  đăng nhập (link email, tuỳ chọn Google), đồng bộ hồ sơ bé
  legacy/            giao diện và bộ tạo đề (01-state … 15-app), dùng chung phạm vi biến
  styles/            CSS
public/
  content/           mục lục và dữ liệu từng lớp (data1–5.js)
  privacy.html       chính sách quyền riêng tư (điền tên và email liên hệ trước khi công khai)
  _headers           header bảo mật cho Cloudflare Pages
supabase/
  migrations/        bảng children, child_state, consents + phân quyền + xoá tài khoản
  config.toml
tests/               Vitest + Playwright
docs/                thiết kế cơ sở dữ liệu cho giai đoạn sau (nội dung học trong DB)
```

## Triển khai
1. **Supabase:** tạo dự án (Singapore). Thêm 3 secrets vào GitHub (Settings → Secrets and variables → Actions):
   `SUPABASE_ACCESS_TOKEN` (supabase.com/dashboard/account/tokens), `SUPABASE_DB_PASSWORD`, `SUPABASE_PROJECT_ID` (mã trong địa chỉ dự án).
   Chạy workflow **Cập nhật cơ sở dữ liệu Supabase** (tab Actions) để tạo bảng.
   Trong Supabase: Authentication → URL Configuration: *Site URL* = địa chỉ website; *Redirect URLs* thêm địa chỉ website và `http://localhost:5173`.
2. **Cloudflare Pages:** Workers & Pages → Create → Pages → Connect to Git → chọn kho này.
   Build command `npm run build`, output `dist`. Environment variable: `NODE_VERSION=22` (địa chỉ Supabase và khoá publishable đã nằm trong `.env.production`).
3. Mỗi lần đẩy code lên `main`: GitHub chạy kiểm thử, Cloudflare tự build và cập nhật website.

## Quyền riêng tư
Chỉ lưu email phụ huynh, biệt danh, lớp và kết quả học của bé. Phụ huynh đồng ý chính sách trước khi đăng nhập, có nút xoá tài khoản. Khi sửa `public/privacy.html`, đổi `POLICY_VERSION` trong `src/cloud/supabase.ts`.

## Nội dung
Câu hỏi do app tự soạn, chỉ dùng tên bài theo mục lục sách; không chép nội dung sách giáo khoa.
