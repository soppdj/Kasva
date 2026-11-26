-- Supabase Migration: 001_initial_schema.sql
-- Kasva: by FatherLab with Telegram Bot & Gemini AI Financial Advisor
-- Date: 2026-09-25

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE (Linked to auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text default 'Pengguna Kasva',
  avatar_url text,
  currency text default 'IDR',
  plan text default 'free' check (plan in ('free', 'pro', 'lifetime')),
  telegram_chat_id text unique,
  telegram_bot_token text,
  telegram_bot_username text,
  telegram_connected boolean default false,
  reminder_enabled boolean default false,
  reminder_frequency text default '1x' check (reminder_frequency in ('1x', '2x', '3x')),
  reminder_times jsonb default '["20:00"]'::jsonb,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

-- 2. WALLETS TABLE (Multi-wallet support: Cash, BCA, Mandiri, GoPay, OVO, etc.)
create table if not exists public.wallets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  icon text default '👛',
  color text default '#3B82F6',
  balance numeric(15, 2) default 0.00 not null,
  is_default boolean default false,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

-- 3. CATEGORIES TABLE (Default and user custom categories)
create table if not exists public.categories (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade, -- null means global system default
  name text not null,
  emoji text default '📦',
  color text default '#3B82F6',
  type text default 'expense' check (type in ('income', 'expense', 'both')),
  is_system boolean default false,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 4. BUDGETS TABLE (Monthly budget per category with alert states)
create table if not exists public.budgets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  category_id uuid references public.categories(id) on delete cascade not null,
  amount numeric(15, 2) not null check (amount >= 0),
  month text not null, -- format: 'YYYY-MM', e.g., '2026-09'
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null,
  unique (user_id, category_id, month)
);

-- 5. TRANSACTIONS TABLE (Income, Expense, Transfer)
create table if not exists public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  wallet_id uuid references public.wallets(id) on delete cascade not null,
  to_wallet_id uuid references public.wallets(id) on delete set null, -- used for 'transfer'
  category_id uuid references public.categories(id) on delete set null,
  type text not null check (type in ('income', 'expense', 'transfer')),
  amount numeric(15, 2) not null check (amount > 0),
  date date default current_date not null,
  notes text,
  source text default 'web' check (source in ('web', 'telegram')),
  receipt_url text,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 6. AI ADVICE LOGS TABLE (Logs for Gemini AI Financial Advisor)
create table if not exists public.ai_advice_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  trigger_type text not null, -- e.g. 'surge_50_percent', 'expense_over_80_percent_income', 'large_single_expense'
  message text not null,
  recommendation text not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- ROW LEVEL SECURITY (RLS) POLICIES
alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.categories enable row level security;
alter table public.budgets enable row level security;
alter table public.transactions enable row level security;
alter table public.ai_advice_logs enable row level security;

-- Profiles Policies
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Wallets Policies
create policy "Users can view own wallets"
  on public.wallets for select
  using (auth.uid() = user_id);

create policy "Users can insert own wallets"
  on public.wallets for insert
  with check (auth.uid() = user_id);

create policy "Users can update own wallets"
  on public.wallets for update
  using (auth.uid() = user_id);

create policy "Users can delete own wallets"
  on public.wallets for delete
  using (auth.uid() = user_id);

-- Categories Policies
create policy "Users can view system or own categories"
  on public.categories for select
  using (is_system = true or auth.uid() = user_id);

create policy "Users can insert own categories"
  on public.categories for insert
  with check (auth.uid() = user_id);

create policy "Users can update own categories"
  on public.categories for update
  using (auth.uid() = user_id and not is_system);

create policy "Users can delete own categories"
  on public.categories for delete
  using (auth.uid() = user_id and not is_system);

-- Budgets Policies
create policy "Users can view own budgets"
  on public.budgets for select
  using (auth.uid() = user_id);

create policy "Users can insert own budgets"
  on public.budgets for insert
  with check (auth.uid() = user_id);

create policy "Users can update own budgets"
  on public.budgets for update
  using (auth.uid() = user_id);

create policy "Users can delete own budgets"
  on public.budgets for delete
  using (auth.uid() = user_id);

-- Transactions Policies
create policy "Users can view own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert own transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own transactions"
  on public.transactions for update
  using (auth.uid() = user_id);

create policy "Users can delete own transactions"
  on public.transactions for delete
  using (auth.uid() = user_id);

-- AI Advice Logs Policies
create policy "Users can view own advice logs"
  on public.ai_advice_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own advice logs"
  on public.ai_advice_logs for insert
  with check (auth.uid() = user_id);

-- SEED DEFAULT SYSTEM CATEGORIES
insert into public.categories (name, emoji, color, type, is_system) values
  ('Makanan & Minuman', '🍜', '#F59E0B', 'expense', true),
  ('Transportasi', '🚗', '#3B82F6', 'expense', true),
  ('Hiburan & Rekreasi', '🎮', '#8B5CF6', 'expense', true),
  ('Tagihan & Utilitas', '🏠', '#EF4444', 'expense', true),
  ('Kesehatan', '💊', '#10B981', 'expense', true),
  ('Belanja', '👕', '#EC4899', 'expense', true),
  ('Pendidikan', '📚', '#6366F1', 'expense', true),
  ('Gaji Bulanan', '💰', '#10B981', 'income', true),
  ('Freelance & Proyek', '💼', '#06B6D4', 'income', true),
  ('Investasi & Bunga', '📈', '#8B5CF6', 'income', true),
  ('Lain-lain', '📦', '#64748B', 'both', true)
on conflict do nothing;

-- FUNCTION TO HANDLE NEW USER SIGNUP AUTOMATICALLY
create or replace function public.handle_new_user()
returns trigger as $$
begin
  -- 1. Create Profile
  insert into public.profiles (id, email, full_name, avatar_url, plan)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar_url', ''),
    'free'
  );

  -- 2. Create Default Wallets
  insert into public.wallets (user_id, name, icon, color, balance, is_default)
  values
    (new.id, 'Cash / Tunai', '💵', '#10B981', 500000.00, true),
    (new.id, 'Bank BCA', '🏦', '#3B82F6', 3000000.00, false),
    (new.id, 'GoPay', '📱', '#06B6D4', 750000.00, false);

  return new;
end;
$$ language plpgsql security definer;

-- Trigger on auth.users for signup
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- FUNCTION TO UPDATE WALLET BALANCES ON TRANSACTION
create or replace function public.update_wallet_balance()
returns trigger as $$
begin
  if (TG_OP = 'INSERT') then
    if (new.type = 'income') then
      update public.wallets set balance = balance + new.amount where id = new.wallet_id;
    elsif (new.type = 'expense') then
      update public.wallets set balance = balance - new.amount where id = new.wallet_id;
    elsif (new.type = 'transfer' and new.to_wallet_id is not null) then
      update public.wallets set balance = balance - new.amount where id = new.wallet_id;
      update public.wallets set balance = balance + new.amount where id = new.to_wallet_id;
    end if;
  elsif (TG_OP = 'DELETE') then
    if (old.type = 'income') then
      update public.wallets set balance = balance - old.amount where id = old.wallet_id;
    elsif (old.type = 'expense') then
      update public.wallets set balance = balance + old.amount where id = old.wallet_id;
    elsif (old.type = 'transfer' and old.to_wallet_id is not null) then
      update public.wallets set balance = balance + old.amount where id = old.wallet_id;
      update public.wallets set balance = balance - old.amount where id = old.to_wallet_id;
    end if;
  end if;
  return null;
end;
$$ language plpgsql security definer;

create or replace trigger trg_update_wallet_balance
  after insert or delete on public.transactions
  for each row execute procedure public.update_wallet_balance();
