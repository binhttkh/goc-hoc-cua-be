-- Góc học của bé: dữ liệu tài khoản phụ huynh và tiến độ của bé (giai đoạn 2a).
-- Nội dung học (mục lục, câu hỏi) nằm trong app, không lưu ở đây.
-- Nguyên tắc: chỉ lưu những gì cần (email phụ huynh do Supabase Auth giữ, biệt danh và lớp của bé),
-- không lưu họ tên thật, ngày sinh hay ảnh của bé.

create table public.children (
  id          uuid primary key default gen_random_uuid(),
  parent_id   uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nickname    text not null default '' check (char_length(nickname) <= 24),
  grade       smallint not null default 1 check (grade between 1 and 5),
  kite        smallint not null default 0 check (kite between 0 and 7),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index children_parent_idx on public.children(parent_id);

-- Toàn bộ tiến độ của một bé (cùng định dạng với tệp "Xuất dữ liệu" của app).
create table public.child_state (
  child_id    uuid primary key references public.children(id) on delete cascade,
  data        jsonb not null check (pg_column_size(data) < 2000000),
  updated_at  timestamptz not null default now()
);

-- Ghi nhận phụ huynh đã đồng ý chính sách quyền riêng tư (phiên bản nào, lúc nào).
create table public.consents (
  parent_id       uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  policy_version  text not null check (char_length(policy_version) <= 20),
  agreed_at       timestamptz not null default now()
);

-- ===== Phân quyền: mỗi phụ huynh chỉ thấy và sửa dữ liệu của mình =====
alter table public.children    enable row level security;
alter table public.child_state enable row level security;
alter table public.consents    enable row level security;

create policy children_own on public.children for all to authenticated
  using (parent_id = (select auth.uid())) with check (parent_id = (select auth.uid()));
create policy child_state_own on public.child_state for all to authenticated
  using (child_id in (select id from public.children where parent_id = (select auth.uid())))
  with check (child_id in (select id from public.children where parent_id = (select auth.uid())));
create policy consents_own on public.consents for all to authenticated
  using (parent_id = (select auth.uid())) with check (parent_id = (select auth.uid()));

-- Giới hạn số hồ sơ bé mỗi tài khoản (chống lạm dụng).
create function public.children_limit() returns trigger language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.children where parent_id = new.parent_id) >= 10 then
    raise exception 'Mỗi tài khoản tối đa 10 hồ sơ bé';
  end if;
  return new;
end $$;
create trigger children_limit before insert on public.children for each row execute function public.children_limit();

-- Phụ huynh tự xoá tài khoản: xoá người dùng, các bảng trên tự xoá theo (on delete cascade).
create function public.delete_my_account() returns void
  language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

revoke all on public.children, public.child_state, public.consents from anon;
grant select, insert, update, delete on public.children, public.child_state, public.consents to authenticated;
