-- ============================================================================
-- Bookstore database for Supabase (Postgres).
-- Run once in a NEW Supabase project: Dashboard → SQL Editor → paste → Run.
--
-- Access model
--   • Anyone (not signed in) can read books, reviews and site content,
--     place a Cash-on-Delivery order, send a contact message, join the
--     newsletter and look up one order with its number + email.
--   • A signed-in customer can also read their own profile and orders
--     and write reviews.
--   • An admin can manage everything. A user is an admin when
--     app_metadata.role = 'admin' (see the bottom of this file).
--     app_metadata cannot be edited by the user, unlike user_metadata.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.books (
  id          text primary key,
  slug        text not null unique,
  title       text not null,
  price       integer not null check (price >= 0),
  mrp         integer not null default 0 check (mrp >= 0),
  stock       integer not null default 0 check (stock >= 0),
  active      boolean not null default true,
  -- everything else the storefront shows (subtitle, category, cover art,
  -- description, sample chapter, ISBN …) lives here untouched
  data        jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.reviews (
  id          bigint generated always as identity primary key,
  book_id     text not null references public.books (id) on delete cascade,
  user_id     uuid references auth.users (id) on delete set null default auth.uid(),
  name        text not null check (char_length(name) between 1 and 80),
  rating      smallint not null check (rating between 1 and 5),
  body        text not null check (char_length(body) between 1 and 2000),
  created_at  timestamptz not null default now()
);
create index reviews_book_id_idx on public.reviews (book_id);
create index reviews_user_id_idx on public.reviews (user_id);

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  name        text not null default '',
  email       text not null default '',
  mobile      text not null default '',
  addresses   jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);

create table public.orders (
  id          text primary key,
  user_id     uuid references auth.users (id) on delete set null,
  customer    jsonb not null,           -- { name, email, mobile }
  address     jsonb not null,           -- { house, street, city, state, pin, country }
  items       jsonb not null,           -- [{ bookId, title, price, qty }]
  subtotal    integer not null,
  discount    integer not null default 0,
  shipping    integer not null default 0,
  cod_fee     integer not null default 0,
  total       integer not null,
  coupon      text,
  payment     jsonb not null default '{"method":"cod","label":"Cash on Delivery"}'::jsonb,
  status      text not null default 'Pending' check (status in
                ('Pending','Confirmed','Processing','Packed','Shipped','Delivered','Cancelled','Refunded')),
  history     jsonb not null default '[]'::jsonb,   -- [{ status, date }]
  notes       text not null default '',
  created_at  timestamptz not null default now()
);
create index orders_user_id_idx on public.orders (user_id);
create index orders_created_at_idx on public.orders (created_at desc);

-- two rows: 'content' (homepage, author, articles, contact, policies)
-- and 'settings' (shipping charges, COD fee, coupons)
create table public.site_config (
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);

create table public.messages (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 1 and 120),
  email       text not null check (char_length(email) between 3 and 200),
  topic       text not null default 'General enquiry' check (char_length(topic) <= 120),
  message     text not null check (char_length(message) between 1 and 5000),
  read        boolean not null default false,
  created_at  timestamptz not null default now()
);

create table public.subscribers (
  email       text primary key check (char_length(email) between 3 and 200 and email = lower(email)),
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.books       enable row level security;
alter table public.reviews     enable row level security;
alter table public.profiles    enable row level security;
alter table public.orders      enable row level security;
alter table public.site_config enable row level security;
alter table public.messages    enable row level security;
alter table public.subscribers enable row level security;

-- Table privileges (RLS below decides which rows).
grant usage on schema public to anon, authenticated;
grant select on public.books, public.reviews, public.site_config to anon, authenticated;
grant insert on public.messages, public.subscribers to anon, authenticated;
grant insert, update, delete on public.books, public.site_config to authenticated;
grant insert, delete on public.reviews to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, update on public.orders to authenticated;
grant select, update, delete on public.messages to authenticated;
grant select, delete on public.subscribers to authenticated;

-- books
create policy "books: public can read published, admin all" on public.books
  for select to anon, authenticated
  using (active or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "books: admin insert" on public.books
  for insert to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "books: admin update" on public.books
  for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "books: admin delete" on public.books
  for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- reviews
create policy "reviews: public read" on public.reviews
  for select to anon, authenticated using (true);
create policy "reviews: signed-in users write their own" on public.reviews
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "reviews: admin delete" on public.reviews
  for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- profiles
create policy "profiles: read own, admin all" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "profiles: insert own" on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);
create policy "profiles: update own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- orders (rows are created only by place_order() below)
create policy "orders: read own, admin all" on public.orders
  for select to authenticated
  using ((select auth.uid()) = user_id or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "orders: admin update" on public.orders
  for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- site_config
create policy "site_config: public read" on public.site_config
  for select to anon, authenticated using (true);
create policy "site_config: admin insert" on public.site_config
  for insert to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "site_config: admin update" on public.site_config
  for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- messages
create policy "messages: anyone can send" on public.messages
  for insert to anon, authenticated
  with check (read = false);
create policy "messages: admin read" on public.messages
  for select to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "messages: admin update" on public.messages
  for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "messages: admin delete" on public.messages
  for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- subscribers
create policy "subscribers: anyone can join" on public.subscribers
  for insert to anon, authenticated with check (true);
create policy "subscribers: admin read" on public.subscribers
  for select to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "subscribers: admin delete" on public.subscribers
  for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- New sign-ups get a profile row automatically
-- ---------------------------------------------------------------------------

create schema if not exists private;

create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name, email, mobile)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'name', ''), 120),
    coalesce(new.email, ''),
    left(coalesce(new.raw_user_meta_data ->> 'mobile', ''), 20)
  )
  on conflict (id) do nothing;

  -- attach earlier guest orders placed with the same email
  update public.orders
     set user_id = new.id
   where user_id is null
     and lower(customer ->> 'email') = lower(new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- ---------------------------------------------------------------------------
-- place_order: the only way an order is created.
-- SECURITY DEFINER on purpose: guests must be able to order, but must not be
-- able to write to orders/books directly. Prices, stock, shipping and coupon
-- are all taken from the database here — never from the browser.
-- ---------------------------------------------------------------------------

create function public.place_order(
  p_items    jsonb,   -- [{ "bookId": "...", "qty": 2 }]
  p_customer jsonb,   -- { name, email, mobile }
  p_address  jsonb,   -- { house, street, city, state, pin, country }
  p_notes    text default '',
  p_coupon   text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_settings  jsonb;
  v_item      jsonb;
  v_book      public.books%rowtype;
  v_qty       integer;
  v_lines     jsonb := '[]'::jsonb;
  v_subtotal  integer := 0;
  v_count     integer := 0;
  v_discount  integer := 0;
  v_coupon    jsonb;
  v_coupon_code text := null;
  v_shipping  integer;
  v_cod_fee   integer;
  v_id        text;
  v_now       timestamptz := now();
  v_name      text := btrim(coalesce(p_customer ->> 'name', ''));
  v_email     text := lower(btrim(coalesce(p_customer ->> 'email', '')));
  v_mobile    text := regexp_replace(coalesce(p_customer ->> 'mobile', ''), '\s', '', 'g');
  v_order     public.orders%rowtype;
begin
  if jsonb_typeof(p_items) is distinct from 'array'
     or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 50 then
    raise exception 'Your bag is empty.' using errcode = 'P0001';
  end if;
  if char_length(v_name) < 2 or char_length(v_name) > 120
     or v_email !~ '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' or char_length(v_email) > 200
     or v_mobile !~ '^(\+91[-]?)?[6-9][0-9]{9}$' then
    raise exception 'Please check your name, email and mobile number.' using errcode = 'P0001';
  end if;
  if coalesce(btrim(p_address ->> 'house'), '') = ''
     or coalesce(btrim(p_address ->> 'city'), '') = ''
     or coalesce(p_address ->> 'pin', '') !~ '^[1-9][0-9]{5}$'
     or char_length(p_address::text) > 2000 then
    raise exception 'Please check the delivery address.' using errcode = 'P0001';
  end if;

  select value into v_settings from public.site_config where key = 'settings';
  if v_settings is null then
    raise exception 'The shop is not set up yet.' using errcode = 'P0001';
  end if;

  -- lock the books in a stable order so two shoppers cannot oversell
  for v_item in
    select value from jsonb_array_elements(p_items) order by value ->> 'bookId'
  loop
    v_qty := (v_item ->> 'qty')::integer;
    if v_qty is null or v_qty < 1 or v_qty > 99 then
      raise exception 'Invalid quantity.' using errcode = 'P0001';
    end if;

    select * into v_book from public.books where id = v_item ->> 'bookId' for update;
    if not found or not v_book.active then
      raise exception 'One of the books in your bag is no longer available.' using errcode = 'P0001';
    end if;
    if v_book.stock < v_qty then
      raise exception 'Sorry — only % left of “%”. Please update your bag.', v_book.stock, v_book.title
        using errcode = 'P0001';
    end if;

    update public.books set stock = stock - v_qty, updated_at = v_now where id = v_book.id;

    v_lines := v_lines || jsonb_build_object(
      'bookId', v_book.id, 'title', v_book.title, 'price', v_book.price, 'qty', v_qty);
    v_subtotal := v_subtotal + v_book.price * v_qty;
    v_count := v_count + v_qty;
  end loop;

  -- coupon (silently ignored when invalid, same as an empty code)
  if btrim(coalesce(p_coupon, '')) <> '' then
    select c into v_coupon
      from jsonb_array_elements(coalesce(v_settings -> 'coupons', '[]'::jsonb)) c
     where upper(c ->> 'code') = upper(btrim(p_coupon))
     limit 1;
    if v_coupon is not null and v_subtotal >= coalesce((v_coupon ->> 'minOrder')::numeric, 0) then
      v_coupon_code := v_coupon ->> 'code';
      if v_coupon ->> 'type' = 'percent' then
        v_discount := round(v_subtotal * (v_coupon ->> 'value')::numeric / 100);
        if coalesce((v_coupon ->> 'maxDiscount')::numeric, 0) > 0 then
          v_discount := least(v_discount, (v_coupon ->> 'maxDiscount')::integer);
        end if;
      else
        v_discount := (v_coupon ->> 'value')::integer;
      end if;
      v_discount := greatest(0, least(v_discount, v_subtotal));
    end if;
  end if;

  if (v_subtotal - v_discount) >= (v_settings ->> 'freeShippingAbove')::numeric then
    v_shipping := 0;
  else
    v_shipping := (v_settings ->> 'baseShipping')::integer
                + greatest(0, v_count - 1) * (v_settings ->> 'perExtraBook')::integer;
  end if;
  v_cod_fee := coalesce((v_settings ->> 'codFee')::integer, 0);

  -- order number like IC-261211-7KQ2
  loop
    v_id := 'IC-' || to_char(v_now at time zone 'Asia/Kolkata', 'YYMMDD') || '-' || (
      select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::integer, 1), '')
        from generate_series(1, 4));
    exit when not exists (select 1 from public.orders where id = v_id);
  end loop;

  insert into public.orders
    (id, user_id, customer, address, items, subtotal, discount, shipping, cod_fee, total,
     coupon, status, history, notes, created_at)
  values
    (v_id, auth.uid(),
     jsonb_build_object('name', v_name, 'email', v_email, 'mobile', v_mobile),
     p_address, v_lines, v_subtotal, v_discount, v_shipping, v_cod_fee,
     v_subtotal - v_discount + v_shipping + v_cod_fee,
     v_coupon_code, 'Pending',
     jsonb_build_array(jsonb_build_object('status', 'Pending', 'date', v_now)),
     left(coalesce(p_notes, ''), 1000), v_now)
  returning * into v_order;

  return to_jsonb(v_order);
end;
$$;

-- track_order: a guest can look up ONE order when they know both its number
-- and the email used at checkout.
create function public.track_order(p_id text, p_email text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select to_jsonb(o)
    from public.orders o
   where o.id = upper(btrim(p_id))
     and lower(o.customer ->> 'email') = lower(btrim(p_email));
$$;

-- admin_set_order_status: changes the status, records it in the history and
-- puts stock back when an order is cancelled/refunded before it shipped.
create function public.admin_set_order_status(p_id text, p_status text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_line  jsonb;
begin
  if coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception 'Not allowed.' using errcode = '42501';
  end if;

  select * into v_order from public.orders where id = p_id for update;
  if not found then
    raise exception 'Order not found.' using errcode = 'P0001';
  end if;
  if v_order.status = p_status then
    return to_jsonb(v_order);
  end if;

  if p_status in ('Cancelled', 'Refunded')
     and v_order.status in ('Pending', 'Confirmed', 'Processing', 'Packed') then
    for v_line in select value from jsonb_array_elements(v_order.items) loop
      update public.books
         set stock = stock + (v_line ->> 'qty')::integer, updated_at = now()
       where id = v_line ->> 'bookId';
    end loop;
  end if;

  update public.orders
     set status = p_status,
         history = history || jsonb_build_object('status', p_status, 'date', now())
   where id = p_id
  returning * into v_order;

  return to_jsonb(v_order);
end;
$$;

-- Functions are callable by everyone by default — lock that down.
revoke execute on function public.place_order(jsonb, jsonb, jsonb, text, text) from public;
revoke execute on function public.track_order(text, text) from public;
revoke execute on function public.admin_set_order_status(text, text) from public;
grant execute on function public.place_order(jsonb, jsonb, jsonb, text, text) to anon, authenticated;
grant execute on function public.track_order(text, text) to anon, authenticated;
grant execute on function public.admin_set_order_status(text, text) to authenticated;

-- ============================================================================
-- Make yourself the admin (run AFTER you have signed up on the site with the
-- email you want to manage the shop with). Replace the email, then run:
--
--   update auth.users
--      set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'::jsonb
--    where email = 'you@example.com';
--
-- Then sign out and sign in again so the new role is picked up.
-- ============================================================================
