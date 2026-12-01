import { createClient } from '@supabase/supabase-js';

// Retrieve credentials from environment or local storage configuration
const envUrl = import.meta.env.VITE_SUPABASE_URL || '';
const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const savedUrl = typeof window !== 'undefined' ? localStorage.getItem('lta_supabase_url') || '' : '';
const savedKey = typeof window !== 'undefined' ? localStorage.getItem('lta_supabase_anon_key') || '' : '';

export const supabaseUrl = savedUrl || envUrl;
export const supabaseAnonKey = savedKey || envKey;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('placeholder')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export function updateSupabaseConfig(url: string, anonKey: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('lta_supabase_url', url);
    localStorage.setItem('lta_supabase_anon_key', anonKey);
    window.location.reload();
  }
}
