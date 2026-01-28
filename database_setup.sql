-- 0. CLEANUP (Fixes "relation already exists" error)
-- This deletes old tables so we can create them fresh.
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();
drop table if exists public.academic_records;
drop table if exists public.profiles;
-- 1. Create PROFILES table (Public user data)
create table public.profiles (
  id uuid references auth.users not null primary key,
  index_number text unique not null,
  full_name text,
  program text, -- 'ARMT', 'ABM', 'GT'
  role text default 'student', -- 'student' or 'admin'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
-- 2. Create ACADEMIC_RECORDS table (Stores the JSON data)
create table public.academic_records (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  semester text not null,
  sgpa numeric,
  cgpa numeric,
  credits_count numeric,
  grades_json jsonb, -- Stores the full course/grade object
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, semester) -- One record per semester per user
);
-- 3. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.academic_records enable row level security;
-- 4. Create Policies (Who can do what?)
-- PROFILES Policies
create policy "Public profiles are viewable by everyone" 
  on profiles for select using ( true );
create policy "Users can insert their own profile" 
  on profiles for insert with check ( auth.uid() = id );
create policy "Users can update own profile" 
  on profiles for update using ( auth.uid() = id );
-- ACADEMIC_RECORDS Policies
create policy "Users can see their own records" 
  on academic_records for select using ( auth.uid() = user_id );
create policy "Admins can see all records" 
  on academic_records for select using ( 
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );
create policy "Users can insert/update their own records" 
  on academic_records for all using ( auth.uid() = user_id );
-- 5. Helper to handle new user creation
-- Automatically creates a profile entry when a user signs up via Auth
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, index_number, full_name)
  values (new.id, new.raw_user_meta_data->>'index_number', new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;
-- Trigger the function on new user creation
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();