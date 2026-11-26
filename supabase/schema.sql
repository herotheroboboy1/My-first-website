-- Supabase Database Schema & Row Level Security (RLS) Policies for THE GOLDEN FOOD
-- Run this script in your Supabase Dashboard -> SQL Editor

-- 1. Contact Inquiries & Table Reservations
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  submission_type text not null check (submission_type in ('inquiry', 'table_booking')),
  guests text,
  preferred_date text,
  message text,
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

create policy "Allow public insert on contact_submissions"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);

-- 2. Online & WhatsApp Food Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null,
  customer_name text not null,
  customer_phone text not null,
  order_type text not null check (order_type in ('delivery', 'pickup', 'dinein')),
  order_channel text not null default 'online' check (order_channel in ('online', 'whatsapp')),
  delivery_address text,
  landmark text,
  notes text,
  items jsonb not null,
  subtotal integer not null,
  discount_amount integer not null default 0,
  coupon_code text,
  gst integer not null default 0,
  delivery_fee integer not null default 0,
  total_amount integer not null,
  payment_method text not null default 'cod',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Allow public insert on orders"
  on public.orders
  for insert
  to anon, authenticated
  with check (true);

-- 3. Customer Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  hero_title text not null default 'Agra Foodie',
  dish_recommended text,
  comment text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Allow public read on reviews"
  on public.reviews
  for select
  to anon, authenticated
  using (true);

create policy "Allow public insert on reviews"
  on public.reviews
  for insert
  to anon, authenticated
  with check (true);
