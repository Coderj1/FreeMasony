-- ============================================================================
-- Hiram's Craft — Complete Supabase Database Schema (Idempotent)
-- Paste and run this entire script in your Supabase SQL Editor.
-- ============================================================================

create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE (Synced with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  lodge_name text,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);

-- Trigger function to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, lodge_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'lodge_name', ''),
    'member'
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        lodge_name = coalesce(nullif(excluded.lodge_name, ''), public.profiles.lodge_name);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Security definer helper to check admin role without RLS recursion
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. PRODUCTS TABLE
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  category text not null,
  degree text not null default 'Craft',
  price numeric(10, 2) not null check (price >= 0),
  stock_qty integer not null default 25,
  description text not null,
  image_url text,
  in_stock boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.products add column if not exists stock_qty integer not null default 25;

-- 3. ORDERS TABLE (Includes Flutterwave payment fields)
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  lodge_name text,
  shipping_address text not null,
  total_amount numeric(10, 2) not null,
  currency text not null default 'USD',
  payment_provider text not null default 'flutterwave',
  payment_reference text,
  transaction_id text,
  payment_status text not null default 'pending',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.orders add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.orders add column if not exists customer_phone text;
alter table public.orders add column if not exists currency text not null default 'USD';
alter table public.orders add column if not exists payment_provider text not null default 'flutterwave';
alter table public.orders add column if not exists payment_reference text;
alter table public.orders add column if not exists transaction_id text;
alter table public.orders add column if not exists payment_status text not null default 'pending';

-- 4. ORDER ITEMS TABLE
create table if not exists public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null
);

-- 5. CONTACT MESSAGES TABLE
create table if not exists public.contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  lodge_name text,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.contact_messages enable row level security;

-- Profiles policies
drop policy if exists "Users can view own profile or admin all" on public.profiles;
create policy "Users can view own profile or admin all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (
    public.is_admin()
    or (auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()))
  );

-- Products policies
drop policy if exists "Products are viewable by everyone" on public.products;
create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products for insert
  with check (public.is_admin());

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products for update
  using (public.is_admin());

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete
  using (public.is_admin());

-- Orders policies
drop policy if exists "Anyone can create orders" on public.orders;
create policy "Anyone can create orders"
  on public.orders for insert
  with check (true);

drop policy if exists "Users view own orders and admins view all" on public.orders;
create policy "Users view own orders and admins view all"
  on public.orders for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders"
  on public.orders for update
  using (public.is_admin());

-- Order Items policies
drop policy if exists "Anyone can create order items" on public.order_items;
create policy "Anyone can create order items"
  on public.order_items for insert
  with check (true);

drop policy if exists "Users view own order items and admins view all" on public.order_items;
create policy "Users view own order items and admins view all"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
      and (o.user_id = auth.uid() or public.is_admin())
    )
  );

-- Contact Messages policies
drop policy if exists "Anyone can submit contact messages" on public.contact_messages;
create policy "Anyone can submit contact messages"
  on public.contact_messages for insert
  with check (true);

drop policy if exists "Admins can view contact messages" on public.contact_messages;
create policy "Admins can view contact messages"
  on public.contact_messages for select
  using (public.is_admin());

-- ============================================================================
-- SEED INITIAL MASONIC REGALIA PRODUCTS
-- ============================================================================

insert into public.products (name, slug, category, degree, price, stock_qty, description, image_url, in_stock, featured)
values
  (
    'Master Mason Lambskin Apron',
    'master-mason-lambskin-apron',
    'Aprons',
    'Craft',
    145.00,
    20,
    'Handcrafted genuine lambskin apron with sky-blue moiré silk border, silver bullion tassels, and adjustable waist belt.',
    'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
    true,
    true
  ),
  (
    'Past Master Collar & Jewel Set',
    'past-master-collar-jewel-set',
    'Jewels & Collars',
    'Craft',
    210.00,
    12,
    'Heavyweight royal blue velvet collar with silver-plated Square, Compasses, and 47th Problem of Euclid jewel.',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
    true,
    true
  ),
  (
    'Hand-Turned Rosewood Gavel',
    'hand-turned-rosewood-gavel',
    'Lodge Furniture',
    'All Degrees',
    85.00,
    18,
    'Solid rosewood Master''s gavel with brass ferrule and matching sounding block, balanced for lodge ceremonies.',
    'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=800&q=80',
    true,
    true
  ),
  (
    'Entered Apprentice Linen Apron',
    'entered-apprentice-linen-apron',
    'Aprons',
    'Craft',
    55.00,
    40,
    'Traditional pure white linen apron with reinforced cotton ties, crafted to classic lodge specifications.',
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
    true,
    false
  ),
  (
    'Scottish Rite 32° Gold Ring',
    'scottish-rite-32-gold-ring',
    'Accessories',
    'Scottish Rite',
    320.00,
    8,
    '14k gold-plated sterling silver signet ring featuring the double-headed eagle and 32nd degree emblem.',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    true,
    true
  ),
  (
    'Volume of the Sacred Law (Presentation)',
    'volume-sacred-law-presentation',
    'Books & Rituals',
    'All Degrees',
    115.00,
    15,
    'Gilded-edge leather-bound presentation volume with Square & Compasses embossing and ribbon markers.',
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
    true,
    false
  ),
  (
    'Royal Arch Companion Sash & Apron',
    'royal-arch-companion-sash-apron',
    'Aprons',
    'York Rite',
    175.00,
    10,
    'Scarlet and purple indented border apron with matching Companion sash and Triple Tau embroidery.',
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    true,
    true
  ),
  (
    'Senior Warden Level Jewel',
    'senior-warden-level-jewel',
    'Jewels & Collars',
    'Craft',
    68.00,
    25,
    'Precision-cast rhodium-plated brass Level officer jewel with top ring for lodge collar suspension.',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    true,
    false
  )
on conflict (slug) do nothing;

-- ============================================================================
-- HOW TO PROMOTE YOUR ACCOUNT TO ADMIN:
-- 1. Sign up on the website (/signup) with your email.
-- 2. Run this in the SQL Editor (replace with your email):
--    update public.profiles set role = 'admin' where email = 'your-email@example.com';
-- ============================================================================
