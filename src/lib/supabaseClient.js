import { createClient } from '@supabase/supabase-js';

// Default keys from environment variables or localStorage overrides
const getStoredConfig = () => {
  try {
    const url =
      localStorage.getItem('supabase_url') ||
      import.meta.env.VITE_SUPABASE_URL ||
      import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
      import.meta.env.SUPABASE_URL ||
      '';
    const key =
      localStorage.getItem('supabase_anon_key') ||
      import.meta.env.VITE_SUPABASE_ANON_KEY ||
      import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      import.meta.env.SUPABASE_ANON_KEY ||
      '';
    return { url, key };
  } catch (e) {
    return { url: '', key: '' };
  }
};

let { url: currentUrl, key: currentKey } = getStoredConfig();

export const isSupabaseConfigured = () => {
  const { url, key } = getStoredConfig();
  return Boolean(url && key && url.startsWith('http'));
};

export const getSupabaseClient = () => {
  const { url, key } = getStoredConfig();
  if (url && key && url.startsWith('http')) {
    try {
      return createClient(url, key);
    } catch (err) {
      console.warn('Failed to initialize Supabase client:', err);
      return null;
    }
  }
  return null;
};

export let supabase = getSupabaseClient();

export const updateSupabaseCredentials = (newUrl, newKey) => {
  if (newUrl && newKey) {
    localStorage.setItem('supabase_url', newUrl);
    localStorage.setItem('supabase_anon_key', newKey);
    supabase = createClient(newUrl, newKey);
    return true;
  } else {
    localStorage.removeItem('supabase_url');
    localStorage.removeItem('supabase_anon_key');
    supabase = null;
    return false;
  }
};

export const SUPABASE_SQL_SCHEMA = `-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Projects Table (UI/UX Case Studies & Live Web Apps)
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

-- 5. Public Read Access (Anyone can view portfolio)
CREATE POLICY "Public projects are viewable by everyone" 
ON public.projects FOR SELECT USING (true);

CREATE POLICY "Public creative works are viewable by everyone" 
ON public.creative_works FOR SELECT USING (true);

-- 6. Authenticated or Public Write Access (Adjust as needed)
CREATE POLICY "Allow public insert/update/delete for demo or admin" 
ON public.projects FOR ALL USING (true);

CREATE POLICY "Allow public insert/update/delete for creative works" 
ON public.creative_works FOR ALL USING (true);
`;
