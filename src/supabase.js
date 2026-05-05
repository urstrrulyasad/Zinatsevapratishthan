import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('your-project-url')) {
    console.warn('⚠️ Supabase credentials are not set or are using default placeholders. Please update .env.local');
}

export const supabase = createClient(supabaseUrl || 'https://placeholder.supabase.co', supabaseAnonKey || 'placeholder');

// We also export standard variables mapped from Firebase terminology to make the migration easier
export const auth = supabase.auth;
export const db = supabase; // In Supabase, the client itself is the database interface
export const storage = supabase.storage;
