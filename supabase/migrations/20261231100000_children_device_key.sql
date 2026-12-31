-- Mỗi hồ sơ bé trên một máy có một mã riêng (mã máy + mã hồ sơ). Chỉ mục duy nhất bên dưới
-- chặn việc tạo trùng hồ sơ khi hai tab cùng đồng bộ một lúc.
alter table public.children add column device_key text check (char_length(device_key) <= 80);
create unique index children_parent_device_key on public.children (parent_id, device_key);
