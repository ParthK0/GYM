import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const globalUserId = import.meta.env.VITE_GLOBAL_USER_ID;

// Fallback to local-only mode if keys are missing
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * ELEVATE Persistence Layer
 * Handles identifying the user.
 * For personal use, we prefer a static GLOBAL_USER_ID from the environment.
 */
export const getUserId = async () => {
  // 1. Personal Use Mode (Static ID)
  if (globalUserId) return globalUserId;

  // 2. Multi-user Mode (Supabase Auth / Anonymous)
  if (!supabase) return null;
  
  const { data: { session } } = await supabase.auth.getSession();
  if (session) return session.user.id;

  // Try to sign in anonymously if no session exists and no global ID is set
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) {
    console.error('Supabase Auth Error:', error.message);
    return null;
  }
  return data.user?.id || null;
};
