-- Supabase Database Initialization Script for Zinat Janseva Pratisthan

-- 1. Create the Pages table (replaces the 'pages' collection in Firestore)
CREATE TABLE IF NOT EXISTS public.pages (
  id text PRIMARY KEY,
  blocks jsonb DEFAULT '[]'::jsonb NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create the Settings table (replaces the 'settings' collection)
CREATE TABLE IF NOT EXISTS public.settings (
  id text PRIMARY KEY,
  data jsonb DEFAULT '{}'::jsonb NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Set up Row Level Security (RLS) for public read, authenticated write
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access to pages
CREATE POLICY "Public read pages" 
  ON public.pages FOR SELECT 
  USING (true);

-- Allow authenticated users to insert/update pages
CREATE POLICY "Auth write pages" 
  ON public.pages FOR ALL 
  USING (auth.role() = 'authenticated');

-- Allow public read access to settings
CREATE POLICY "Public read settings" 
  ON public.settings FOR SELECT 
  USING (true);

-- Allow authenticated users to insert/update settings
CREATE POLICY "Auth write settings" 
  ON public.settings FOR ALL 
  USING (auth.role() = 'authenticated');


-- 4. Initial Seed Data
INSERT INTO public.pages (id, blocks) VALUES ('home', '[]'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.settings (id, data) VALUES ('theme', '{}'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.settings (id, data) VALUES ('global', '{}'::jsonb)
ON CONFLICT (id) DO NOTHING;


-- 5. Storage Initialization
-- Create a public bucket for images
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- 6. Storage Security Policies
-- Allow public access to read images
CREATE POLICY "Publicly accessible images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'images');

-- Allow authenticated users to upload and delete images
CREATE POLICY "Auth upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "Auth update images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "Auth delete images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'images' AND auth.role() = 'authenticated');
