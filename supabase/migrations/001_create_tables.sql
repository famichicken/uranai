-- TENARAI Database Schema

-- 鑑定履歴
create table if not exists tenarai_readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  image_url text,
  result jsonb not null,
  special_marks jsonb,
  overall_character jsonb,
  hand text check (hand in ('left', 'right')),
  created_at timestamptz default now()
);

-- RLS
alter table tenarai_readings enable row level security;

create policy "Users can view own readings"
  on tenarai_readings for select
  using (auth.uid() = user_id);

create policy "Users can insert own readings"
  on tenarai_readings for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own readings"
  on tenarai_readings for delete
  using (auth.uid() = user_id);

-- Index
create index idx_readings_user_id on tenarai_readings(user_id);
create index idx_readings_created_at on tenarai_readings(created_at desc);

-- 数秘術結果
create table if not exists tenarai_numerology (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  birth_date date not null,
  full_name text not null,
  result jsonb not null,
  created_at timestamptz default now()
);

-- RLS
alter table tenarai_numerology enable row level security;

create policy "Users can view own numerology"
  on tenarai_numerology for select
  using (auth.uid() = user_id);

create policy "Users can insert own numerology"
  on tenarai_numerology for insert
  with check (auth.uid() = user_id);

-- Index
create index idx_numerology_user_id on tenarai_numerology(user_id);
