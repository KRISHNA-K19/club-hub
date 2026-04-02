-- PROFILES
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  email text,
  avatar_url text,
  role text default 'member',
  created_at timestamp default now()
);

-- EVENTS
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  location text,
  event_date timestamp not null,
  max_capacity int,
  image_url text,
  created_by uuid references profiles(id),
  created_at timestamp default now()
);

-- RSVPS
create table if not exists rsvps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  event_id uuid references events(id) on delete cascade,
  status text check (status in ('yes','no','maybe')),
  created_at timestamp default now(),
  unique(user_id, event_id)
);

-- GALLERY
create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  image_url text,
  created_at timestamp default now()
);

-- CONTACT
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  message text,
  created_at timestamp default now()
);

-- RLS
alter table profiles enable row level security;
alter table events enable row level security;
alter table rsvps enable row level security;

create policy "Users manage own profile"
  on profiles for all
  using (auth.uid() = id);

create policy "Public read events"
  on events for select using (true);

create policy "Admins manage events"
  on events for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and role = 'admin'
    )
  );

create policy "Users manage own RSVP"
  on rsvps for all
  using (auth.uid() = user_id);
