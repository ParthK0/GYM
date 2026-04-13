import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Fallback to local-only mode if keys are missing
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * ELEVATE Persistence Layer
 * Handles identifying the user (via anonymous session)
 */
export const getUserId = async () => {
  if (!supabase) return null;
  
  const { data: { session } } = await supabase.auth.getSession();
  if (session) return session.user.id;

  // Try to sign in anonymously if no session exists
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) {
    console.error('Supabase Auth Error:', error.message);
    return null;
  }
  return data.user?.id || null;
};
