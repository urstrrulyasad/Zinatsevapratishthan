import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isSupabaseConfigured =
    Boolean(supabaseUrl && supabaseAnonKey) &&
    !supabaseUrl.includes('your-project-url') &&
    !supabaseUrl.includes('placeholder');

if (!isSupabaseConfigured) {
    console.warn('⚠️ Supabase credentials are not set or are using default placeholders. Running with static defaults until VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured.');
}

const unconfiguredError = {
    message: 'Supabase credentials are not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
};

const createMockSupabaseClient = () => ({
    from: () => ({
        select: () => ({
            eq: () => ({
                single: async () => ({ data: null, error: null }),
            }),
        }),
        upsert: async () => ({ data: null, error: unconfiguredError }),
    }),
    auth: {
        getSession: async () => ({ data: { session: null }, error: null }),
        onAuthStateChange: () => ({
            data: { subscription: { unsubscribe: () => {} } },
        }),
        signInWithPassword: async () => ({ data: null, error: unconfiguredError }),
        signOut: async () => ({ error: null }),
    },
    storage: {
        from: () => ({
            upload: async () => ({ data: null, error: unconfiguredError }),
            getPublicUrl: () => ({ data: { publicUrl: '' } }),
            remove: async () => ({ data: null, error: null }),
        }),
    },
});

export const supabase = isSupabaseConfigured
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockSupabaseClient();

// We also export standard variables mapped from Firebase terminology to make the migration easier
export const auth = supabase.auth;
export const db = supabase; // In Supabase, the client itself is the database interface
export const storage = supabase.storage;
