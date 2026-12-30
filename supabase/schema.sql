-- WEBTEAMSERVICES — Optional PostgreSQL / Supabase Schema
-- Run in Supabase SQL Editor if deploying with managed Postgres instead of local SQLite.

create table if not exists public.settings (
  id text primary key default 'default',
  json jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.stats (
  id text primary key,
  sort_order integer not null default 0,
  json jsonb not null
);

create table if not exists public.services (
  id text primary key,
  slug text unique not null,
  sort_order integer not null default 0,
  json jsonb not null
);

create table if not exists public.projects (
  id text primary key,
  slug text unique not null,
  sort_order integer not null default 0,
  json jsonb not null
);

create table if not exists public.blog_posts (
  id text primary key,
  slug text unique not null,
  published_at timestamptz not null default now(),
  json jsonb not null
);

create table if not exists public.ai_videos (
  id text primary key,
  sort_order integer not null default 0,
  json jsonb not null
);

create table if not exists public.testimonials (
  id text primary key,
  sort_order integer not null default 0,
  json jsonb not null
);

create table if not exists public.team (
  id text primary key,
  sort_order integer not null default 0,
  json jsonb not null
);

create table if not exists public.media (
  id text primary key,
  created_at timestamptz not null default now(),
  json jsonb not null
);

create table if not exists public.pages (
  slug text primary key,
  json jsonb not null
);

create table if not exists public.enquiries (
  id text primary key,
  status text not null default 'new' check (status in ('new', 'contacted', 'in_progress', 'converted', 'closed')),
  created_at timestamptz not null default now(),
  json jsonb not null
);

-- Enable Row Level Security (admin mutations via service_role key on server)
alter table public.settings enable row level security;
alter table public.stats enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.blog_posts enable row level security;
alter table public.ai_videos enable row level security;
alter table public.testimonials enable row level security;
alter table public.team enable row level security;
alter table public.media enable row level security;
alter table public.pages enable row level security;
alter table public.enquiries enable row level security;
