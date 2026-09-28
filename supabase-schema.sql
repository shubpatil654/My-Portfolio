-- ==============================================================================
-- SHUBHAM PATIL PORTFOLIO - SUPABASE DATABASE SCHEMA
-- Run this complete script in the Supabase SQL Editor (supabase.com -> SQL Editor -> New query)
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Projects Table (UI/UX Case Studies & Live Web Applications)
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  number TEXT,
  title TEXT NOT NULL,
  subtitle TEXT,
  type TEXT,
  card_theme TEXT DEFAULT 'light',
  tags JSONB DEFAULT '[]'::jsonb,
  description TEXT,
  slug TEXT NOT NULL,
  hero_image TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  accent_color TEXT DEFAULT '#246BFD',
  bg_color TEXT DEFAULT '#FFFFFF',
  text_color TEXT DEFAULT '#0B1020',
  live_url TEXT,
  figma_url TEXT,
  github_url TEXT,
  stats JSONB DEFAULT '[]'::jsonb,
  overview TEXT,
  challenge TEXT,
  solution TEXT,
  role TEXT,
  timeline TEXT,
  deliverables JSONB DEFAULT '[]'::jsonb,
  sections JSONB DEFAULT '[]'::jsonb,
  is_featured BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Creative Works Table (Graphics, Videos, Photography, Branding)
CREATE TABLE IF NOT EXISTS public.creative_works (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT,
  aspect_ratio TEXT DEFAULT 'aspect-[4/3]',
  description TEXT,
  gradient TEXT,
  tags JSONB DEFAULT '[]'::jsonb,
  image_url TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  video_url TEXT,
  live_url TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creative_works ENABLE ROW LEVEL SECURITY;

-- 5. Public Read Access (Anyone visiting your website can see projects)
DROP POLICY IF EXISTS "Public projects are viewable by everyone" ON public.projects;
CREATE POLICY "Public projects are viewable by everyone" 
ON public.projects FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public creative works are viewable by everyone" ON public.creative_works;
CREATE POLICY "Public creative works are viewable by everyone" 
ON public.creative_works FOR SELECT USING (true);

-- 6. Insert / Update / Delete Access (For Admin Management)
DROP POLICY IF EXISTS "Allow public insert/update/delete for demo or admin" ON public.projects;
CREATE POLICY "Allow public insert/update/delete for demo or admin" 
ON public.projects FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow public insert/update/delete for creative works" ON public.creative_works;
CREATE POLICY "Allow public insert/update/delete for creative works" 
ON public.creative_works FOR ALL USING (true);
