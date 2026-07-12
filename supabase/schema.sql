-- S2 Automotive — Supabase schema
-- Run this in the Supabase SQL editor, then run seed.sql.

create extension if not exists "uuid-ossp";

-- ── Profiles (extends auth.users) ────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  email text,
  is_admin boolean default false,
  created_at timestamptz default now()
);

-- ── Services ─────────────────────────────────────────────────────
create table public.services (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  short_description text,
  description text,
  price_from numeric(8,2),
  price_to numeric(8,2),
  turnaround text,
  urgency text check (urgency in ('same-day','next-day','1-3 days','3-5 days')),
  category text,
  active boolean default true,
  sort_order int default 0
);

-- ── Vehicles ─────────────────────────────────────────────────────
create table public.vehicles (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid references public.profiles(id) on delete set null,
  registration text not null,
  make text, model text, year int,
  engine_size text, fuel_type text, colour text,
  mot_due date, last_service date, mileage int,
  created_at timestamptz default now()
);

-- ── Bookings ─────────────────────────────────────────────────────
create table public.bookings (
  id uuid primary key default uuid_generate_v4(),
  reference text unique not null,
  customer_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  vehicle_reg text,
  vehicle_summary text,
  service_id uuid references public.services(id),
  service_name text not null,
  booking_date date not null,
  booking_slot text not null, -- e.g. '09:00'
  notes text,
  photo_urls text[],
  courtesy_car boolean default false,
  estimated_price numeric(8,2),
  status text not null default 'checked_in' check (status in (
    'pending','confirmed','checked_in','inspection_complete','awaiting_approval',
    'parts_ordered','repair_underway','quality_checked','ready_for_collection',
    'collected','cancelled')),
  created_at timestamptz default now()
);

create table public.booking_status_history (
  id uuid primary key default uuid_generate_v4(),
  booking_id uuid references public.bookings(id) on delete cascade,
  status text not null,
  note text,
  created_at timestamptz default now()
);

-- ── Invoices ─────────────────────────────────────────────────────
create table public.invoices (
  id uuid primary key default uuid_generate_v4(),
  booking_id uuid references public.bookings(id) on delete set null,
  customer_id uuid references public.profiles(id) on delete set null,
  number text unique not null,
  amount numeric(8,2) not null,
  issued_on date default current_date,
  paid boolean default false,
  pdf_url text
);

-- ── Testimonials ─────────────────────────────────────────────────
create table public.testimonials (
  id uuid primary key default uuid_generate_v4(),
  customer_name text not null,
  rating int check (rating between 1 and 5),
  body text not null,
  service text,
  photo_url text,
  video_url text,
  approved boolean default false,
  created_at timestamptz default now()
);

-- ── Gallery ──────────────────────────────────────────────────────
create table public.gallery_items (
  id uuid primary key default uuid_generate_v4(),
  title text,
  category text check (category in ('workshop','team','equipment','before_after','completed')),
  image_url text not null,
  before_url text,
  after_url text,
  sort_order int default 0
);

-- ── Contact messages ─────────────────────────────────────────────
create table public.contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null, email text not null, phone text,
  subject text, message text not null,
  handled boolean default false,
  created_at timestamptz default now()
);

-- ── Service reminders ────────────────────────────────────────────
create table public.service_reminders (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references public.profiles(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  kind text check (kind in ('service','mot','custom')),
  due_date date not null,
  note text,
  sent boolean default false
);

-- ── Blog posts ───────────────────────────────────────────────────
create table public.blog_posts (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  excerpt text,
  body text,
  category text,
  cover_url text,
  published_at timestamptz default now()
);

-- ── Booking slots helper view ────────────────────────────────────
create view public.booked_slots as
  select booking_date, booking_slot from public.bookings
  where status not in ('cancelled');

-- ── Auto-create profile on signup ────────────────────────────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Row Level Security ───────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.vehicles enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_status_history enable row level security;
alter table public.invoices enable row level security;
alter table public.testimonials enable row level security;
alter table public.gallery_items enable row level security;
alter table public.contact_messages enable row level security;
alter table public.service_reminders enable row level security;
alter table public.blog_posts enable row level security;
alter table public.services enable row level security;

create policy "public read services" on public.services for select using (true);
create policy "public read gallery" on public.gallery_items for select using (true);
create policy "public read blog" on public.blog_posts for select using (true);
create policy "public read approved testimonials" on public.testimonials for select using (approved = true);
create policy "anyone can submit contact" on public.contact_messages for insert with check (true);
create policy "anyone can create booking" on public.bookings for insert with check (true);
create policy "anyone can create vehicle" on public.vehicles for insert with check (true);

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "own vehicles" on public.vehicles for select using (owner_id = auth.uid());
create policy "own bookings" on public.bookings for select using (customer_id = auth.uid());
create policy "own booking history" on public.booking_status_history for select
  using (exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid()));
create policy "own invoices" on public.invoices for select using (customer_id = auth.uid());
create policy "own reminders" on public.service_reminders for select using (customer_id = auth.uid());

-- Admin policies (profiles.is_admin)
create or replace function public.is_admin() returns boolean language sql stable as
  $$ select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

create policy "admin all bookings" on public.bookings for all using (public.is_admin());
create policy "admin all vehicles" on public.vehicles for all using (public.is_admin());
create policy "admin all profiles" on public.profiles for select using (public.is_admin());
create policy "admin all messages" on public.contact_messages for all using (public.is_admin());
create policy "admin all testimonials" on public.testimonials for all using (public.is_admin());
create policy "admin all invoices" on public.invoices for all using (public.is_admin());
create policy "admin status history" on public.booking_status_history for all using (public.is_admin());

-- Storage bucket for booking photos & gallery (run in dashboard or via API):
-- insert into storage.buckets (id, name, public) values ('photos','photos', true);
