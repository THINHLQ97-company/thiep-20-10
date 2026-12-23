-- =====================================================================
-- Hộp thiệp: thiệp theo dịp (Giáng Sinh, sinh nhật...) của "Hai Đứa Mình"
-- Chạy một lần trong Supabase → SQL Editor. Nội dung từng thiệp (lời thư, phiếu quà)
-- thêm riêng bằng câu insert, KHÔNG lưu vào repo này vì repo công khai.
-- =====================================================================
create table if not exists public.cards (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  for_name    text not null default 'Duyên',
  unlock_at   timestamptz not null,
  content     jsonb not null default '{}'::jsonb,   -- { dear, letter[], sign, gifts[{title,note,theme}], music: đường dẫn file nhạc trong kho riêng tư "memories" }
  opened_at   timestamptz,
  gifts_added boolean not null default false,
  created_at  timestamptz not null default now()
);

create or replace function public.my_name()
returns text language sql stable security definer set search_path = public
as $$ select display_name from public.members where user_id = auth.uid() $$;

alter table public.cards enable row level security;

-- Thiệp chỉ đọc được khi đã tới giờ mở khoá; riêng Thịnh đọc trước được để xem thử.
drop policy if exists "doc thiep" on public.cards;
create policy "doc thiep" on public.cards
  for select using (public.is_member() and (unlock_at <= now() or public.my_name() = 'Thịnh'));

-- Đánh dấu đã mở (chỉ khi đã tới giờ mở khoá).
drop policy if exists "danh dau da mo thiep" on public.cards;
create policy "danh dau da mo thiep" on public.cards
  for update using (public.is_member() and unlock_at <= now()) with check (public.is_member());
