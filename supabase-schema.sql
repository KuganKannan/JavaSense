-- ===================================================================
-- JavaSense · Supabase Database Schema
--
-- Run this in the Supabase SQL Editor:
--   https://supabase.com/dashboard/project/_/sql/new
--
-- Steps:
--   1. Paste this entire file into the editor
--   2. Click "Run"
--   3. Done — Row Level Security is enabled automatically
-- ===================================================================

create table if not exists public.user_progress (
  id                    uuid        primary key default gen_random_uuid(),
  user_id               uuid        references auth.users(id) on delete cascade not null unique,
  xp                    integer     default 0,
  completed_lessons     text[]      default '{}',
  passed_quizzes        text[]      default '{}',
  passed_module_quizzes text[]      default '{}',
  completed_todos       jsonb       default '{}',
  streak                integer     default 0,
  last_study_date       text,
  notes                 jsonb       default '{}',
  activity_dates        jsonb       default '{}',
  onboarded             boolean     default false,
  profile               jsonb,
  created_at            timestamptz default now(),
  updated_at            timestamptz default now()
);

-- Each user can only read and write their own row
alter table public.user_progress enable row level security;

create policy "users_manage_own_progress"
  on public.user_progress
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Optional: disable email confirmation for easier local dev
-- In Supabase dashboard → Authentication → Email → toggle "Confirm email" OFF
