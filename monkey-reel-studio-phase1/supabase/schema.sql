-- Run in Supabase SQL Editor. Review before production deployment.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text unique,
  full_name text,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.admission_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  status text not null default 'new' check (status in ('new','contacted','converted','closed')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.admission_enquiries enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Enquiries are inserted through the server route using the user's anon key.
drop policy if exists "Public can submit admission enquiry" on public.admission_enquiries;
create policy "Public can submit admission enquiry" on public.admission_enquiries
  for insert to anon, authenticated with check (
    length(trim(full_name)) >= 2 and length(phone) between 10 and 16
  );

-- Only admins can read enquiries. Assign admin role manually using SQL after
-- verifying the account's auth.users id. Never expose service-role credentials.
drop policy if exists "Admins can read enquiries" on public.admission_enquiries;
create policy "Admins can read enquiries" on public.admission_enquiries
  for select to authenticated using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Create a profile automatically when a new auth user is created.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, phone, full_name)
  values (new.id, new.phone, coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do update set phone = excluded.phone;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- After first admin logs in, run:
-- update public.profiles set role = 'admin' where phone = '+91XXXXXXXXXX';
