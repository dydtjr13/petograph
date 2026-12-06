-- PETOGRAPH 데이터베이스 스키마 (Supabase / Postgres)
-- Supabase SQL 편집기에서 그대로 실행하면 돼요.

create extension if not exists "pgcrypto";

-- 사용자
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) <= 20),
  lang text not null default 'ko' check (lang in ('ko','en')),
  region text,                                  -- 시/구 단위까지만
  created_at timestamptz not null default now()
);

-- 반려동물
create table if not exists pets (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 16),
  type text not null check (type in ('dog','cat')),
  breed text check (char_length(breed) <= 24),
  sex smallint check (sex in (0,1,2)),          -- 0 남아 1 여아 2 모름
  birth date,
  adopted_on date,
  bio text check (char_length(bio) <= 40),
  avatar_photo_id uuid,
  created_by uuid not null references profiles(id),
  created_at timestamptz not null default now()
);

-- 가족 공유: owner 관리자 / edit 함께 기록 / view 보기만
create table if not exists pet_members (
  pet_id uuid references pets(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  role text not null check (role in ('owner','edit','view')),
  primary key (pet_id, user_id)
);
create table if not exists pet_invites (
  code text primary key,
  pet_id uuid not null references pets(id) on delete cascade,
  role text not null check (role in ('edit','view')),
  created_by uuid not null references profiles(id),
  expires_at timestamptz not null default now() + interval '24 hours',
  used_by uuid references profiles(id)
);

-- 촬영 세션 토큰 (5분, 1회용) — "지금 찍은 사진만" 보장
create table if not exists capture_sessions (
  token uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  pet_id uuid not null references pets(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '5 minutes',
  used_at timestamptz
);

-- 사진 미션
create table if not exists missions (
  id text primary key,
  category text not null,
  name_ko text not null,
  name_en text not null,
  weekday smallint check (weekday between 0 and 6)   -- 요일 대표 미션
);

-- 사진
create table if not exists photos (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references pets(id) on delete cascade,
  posted_by uuid not null references profiles(id),
  storage_path text not null,
  captured_at timestamptz not null,
  posted_at timestamptz not null default now(),
  memo text check (char_length(memo) <= 40),
  tags text[] not null default '{}' check (cardinality(tags) <= 3),
  mission_id text references missions(id),
  phash text,
  pet_score real,
  nsfw_score real,
  status text not null default 'pending' check (status in ('ok','pending','rejected')),
  review_reason text,
  reviewed_by uuid references profiles(id),
  reviewed_at timestamptz,
  is_best boolean not null default false
);
create index if not exists photos_pet_day on photos (pet_id, captured_at);
create index if not exists photos_status on photos (status) where status = 'pending';

-- 꾹, 댓글, 이웃
create table if not exists reactions (
  photo_id uuid references photos(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (photo_id, user_id)
);
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  photo_id uuid not null references photos(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 80),
  created_at timestamptz not null default now()
);
create table if not exists follows (
  follower uuid references profiles(id) on delete cascade,
  pet_id uuid references pets(id) on delete cascade,
  status text not null default 'requested' check (status in ('requested','accepted')),
  primary key (follower, pet_id)
);

-- 사진 교환 (스티커 답장만)
create table if not exists swaps (
  id uuid primary key default gen_random_uuid(),
  from_photo uuid not null references photos(id) on delete cascade,
  to_user uuid not null references profiles(id) on delete cascade,
  sticker smallint,
  created_at timestamptz not null default now()
);

-- 실종 신고 / 목격 제보 (위치는 동 단위 텍스트 + 대략 좌표)
create table if not exists lost_reports (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references pets(id) on delete cascade,
  reported_by uuid not null references profiles(id),
  features text[] not null default '{}',
  last_seen_place text not null,
  last_seen_at timestamptz,
  approx_lat numeric(7,3), approx_lng numeric(7,3),   -- 소수 셋째 자리(약 100m)까지만
  status text not null default 'open' check (status in ('open','found','closed')),
  created_at timestamptz not null default now()
);
create table if not exists sightings (
  id uuid primary key default gen_random_uuid(),
  lost_id uuid not null references lost_reports(id) on delete cascade,
  reported_by uuid not null references profiles(id),
  kind smallint not null check (kind in (0,1,2)),      -- 지금 여기 / 지나감 / 데리고 있음
  place text not null,
  note text check (char_length(note) <= 80),
  photo_path text,
  created_at timestamptz not null default now()
);

-- 신고 · 관리자
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('photo','comment','user','sighting')),
  target_id uuid not null,
  reported_by uuid not null references profiles(id),
  reason text,
  status text not null default 'open' check (status in ('open','done')),
  created_at timestamptz not null default now()
);
create table if not exists admin_users ( user_id uuid primary key references profiles(id) on delete cascade );

-- 보안 규칙 (RLS)
alter table profiles enable row level security;
alter table pets enable row level security;
alter table pet_members enable row level security;
alter table photos enable row level security;
alter table comments enable row level security;
alter table reactions enable row level security;
alter table lost_reports enable row level security;
alter table sightings enable row level security;
alter table capture_sessions enable row level security;

create or replace function is_member(p uuid, roles text[]) returns boolean language sql stable as
$$ select exists(select 1 from pet_members where pet_id = p and user_id = auth.uid() and role = any(roles)) $$;
create or replace function is_admin() returns boolean language sql stable as
$$ select exists(select 1 from admin_users where user_id = auth.uid()) $$;

create policy "profiles: 본인만 수정" on profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles: 누구나 보기" on profiles for select using (true);

create policy "pets: 보기" on pets for select using (true);
create policy "pets: 가족 관리자 수정" on pets for update using (is_member(id, array['owner']));
create policy "pets: 만들기" on pets for insert with check (created_by = auth.uid());

create policy "members: 가족만 보기" on pet_members for select using (is_member(pet_id, array['owner','edit','view']));
create policy "members: 관리자만 관리" on pet_members for all using (is_member(pet_id, array['owner']));

-- 승인된 사진은 모두, 대기·반려 사진은 가족과 관리자만
create policy "photos: 보기" on photos for select using (status = 'ok' or is_member(pet_id, array['owner','edit','view']) or is_admin());
-- 사진 등록은 업로드 Edge Function(service role)만 해요. 클라이언트 직접 insert 정책은 만들지 않아요.
create policy "photos: 가족이 메모 수정" on photos for update using (is_member(pet_id, array['owner','edit']));
create policy "photos: 관리자 승인" on photos for update using (is_admin());

create policy "comments: 보기" on comments for select using (true);
create policy "comments: 쓰기" on comments for insert with check (user_id = auth.uid());
create policy "comments: 본인 삭제" on comments for delete using (user_id = auth.uid());

create policy "reactions: 보기" on reactions for select using (true);
create policy "reactions: 본인" on reactions for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "lost: 보기" on lost_reports for select using (true);
create policy "lost: 가족이 신고" on lost_reports for insert with check (is_member(pet_id, array['owner','edit']) and reported_by = auth.uid());
create policy "lost: 가족이 종료" on lost_reports for update using (is_member(pet_id, array['owner','edit']));

create policy "sightings: 보기" on sightings for select using (true);
create policy "sightings: 제보" on sightings for insert with check (reported_by = auth.uid());

create policy "capture: 본인" on capture_sessions for select using (user_id = auth.uid());
