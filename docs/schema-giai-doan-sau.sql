-- Góc học của bé — lược đồ cơ sở dữ liệu (PostgreSQL / Supabase)
-- Nội dung (dùng chung, chỉ đọc với người dùng) + Người dùng (phụ huynh, hồ sơ bé, kết quả học).

-- ===== NỘI DUNG =====
create table grades (id smallint primary key, name text not null);                 -- 1..5
create table subjects (id text primary key, name text not null, name_en text, color text); -- toan, tv, ta, dd, tnxh, kh, ls, tin, cn, am, mt, gdtc, hdtn
create table books (
  id serial primary key, grade_id smallint references grades, subject_id text references subjects,
  series text not null,            -- 'Kết nối tri thức với cuộc sống', 'Tiếng Anh Global Success', ...
  school_year text not null,       -- '2026-2027'
  unique (grade_id, subject_id, series, school_year));
create table units (               -- chủ đề / chủ điểm / nhóm trong mục lục
  id serial primary key, book_id int references books on delete cascade,
  position int not null, title text not null, is_advanced boolean default false);
create table lessons (             -- một mục trong mục lục
  id serial primary key, unit_id int references units on delete cascade,
  position int not null, lesson_no int,          -- số bài trong sách (0 nếu không đánh số)
  title text not null,
  source_kind text not null check (source_kind in ('generator','mix','pool','phonics','vocab','tv','passage')),
  generators text[],               -- tên bộ tạo đề trong code, ví dụ {'m4mul2','m4div2'}
  params jsonb                     -- dữ liệu thêm: vần lớp 1, danh sách dạng bài TV, chỉ số đoạn đọc...
);
create table questions (           -- câu hỏi soạn sẵn (trắc nghiệm, ngữ pháp tiếng Anh, đọc hiểu)
  id serial primary key, lesson_id int references lessons on delete cascade,
  kind text not null default 'choice',           -- choice | gap | vocab
  prompt text not null, answer text not null, wrong text[] not null default '{}', explain text,
  passage_id int, lang text default 'vi');
create table vocab (id serial primary key, lesson_id int references lessons on delete cascade, en text not null, vi text not null);
create table passages (id serial primary key, grade_id smallint references grades, title text not null, body text not null);

-- ===== NGƯỜI DÙNG (Supabase Auth: bảng auth.users) =====
create table parents (id uuid primary key references auth.users on delete cascade, display_name text, created_at timestamptz default now());
create table children (            -- không lưu họ tên đầy đủ, ngày sinh hay ảnh của bé
  id uuid primary key default gen_random_uuid(), parent_id uuid references parents on delete cascade,
  nickname text not null, grade_id smallint references grades, school_year text,
  settings jsonb default '{}'::jsonb, created_at timestamptz default now());
create table child_books (child_id uuid references children on delete cascade, subject_id text references subjects, book_id int references books, primary key (child_id, subject_id));
create table attempts (            -- mỗi lần nộp bài
  id bigserial primary key, child_id uuid references children on delete cascade, lesson_id int references lessons,
  score int not null, total int not null, stars smallint, wrong_skills jsonb, created_at timestamptz default now());
create table exam_plans (id bigserial primary key, child_id uuid references children on delete cascade, plan jsonb not null, updated_at timestamptz default now());
create table custom_lessons (      -- bài phụ huynh tạo từ ảnh đề cương / trang sách (AI)
  id bigserial primary key, child_id uuid references children on delete cascade, subject_id text references subjects,
  title text not null, questions jsonb not null, created_at timestamptz default now());

-- ===== PHÂN QUYỀN (Row Level Security) =====
alter table parents enable row level security;  alter table children enable row level security;
alter table child_books enable row level security; alter table attempts enable row level security;
alter table exam_plans enable row level security; alter table custom_lessons enable row level security;
create policy own_parent on parents for all using (id = auth.uid()) with check (id = auth.uid());
create policy own_children on children for all using (parent_id = auth.uid()) with check (parent_id = auth.uid());
create policy own_child_rows_books on child_books for all using (child_id in (select id from children where parent_id = auth.uid()));
create policy own_child_rows_attempts on attempts for all using (child_id in (select id from children where parent_id = auth.uid()));
create policy own_child_rows_plans on exam_plans for all using (child_id in (select id from children where parent_id = auth.uid()));
create policy own_child_rows_custom on custom_lessons for all using (child_id in (select id from children where parent_id = auth.uid()));
-- Bảng nội dung: ai cũng đọc được, chỉ quản trị viên ghi (qua service role).

-- ===== ĐỒNG BỘ ĐƠN GIẢN (giai đoạn chuyển tiếp) =====
-- server/server.mjs đang lưu mỗi hồ sơ bé thành một khối JSON. Khi chuyển lên Postgres/Supabase,
-- dùng bảng dưới để giữ nguyên cách đồng bộ đó, rồi tách dần sang attempts / exam_plans ở trên.
create table sync_blobs (
  child_id uuid references children on delete cascade,
  device_profile text not null,          -- mã hồ sơ trên máy (p0, p1...)
  data jsonb not null,                   -- nội dung giống tệp "Xuất dữ liệu" của app
  updated_at timestamptz default now(),
  primary key (child_id, device_profile));
alter table sync_blobs enable row level security;
create policy own_child_rows_sync on sync_blobs for all using (child_id in (select id from children where parent_id = auth.uid()));
