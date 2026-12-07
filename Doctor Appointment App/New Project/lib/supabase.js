import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

export function isSupabaseConfigured() {
  const extra = Constants.expoConfig?.extra ?? {};
  const s = extra.supabase;
  const url = typeof s?.url === 'string' ? s.url.trim() : '';
  const anonKey = typeof s?.anonKey === 'string' ? s.anonKey.trim() : '';
  return url.length > 0 && anonKey.length > 20;
}

/** Non-secret bits for UI / demo screenshots (no keys). */
export function getSupabasePublicInfo() {
  const extra = Constants.expoConfig?.extra ?? {};
  const raw = typeof extra.supabase?.url === 'string' ? extra.supabase.url.trim() : '';
  if (!raw) return null;
  try {
    const { host } = new URL(raw);
    const m = host.match(/^([^.]+)\.supabase\.co$/);
    return {
      apiHost: host,
      projectRef: m ? m[1] : host,
    };
  } catch {
    return null;
  }
}

let cached = null;

/** Returns Supabase client or null if expo.extra.supabase is incomplete. */
export function getSupabase() {
  if (cached) return cached;
  if (!isSupabaseConfigured()) return null;
  const extra = Constants.expoConfig?.extra ?? {};
  const s = extra.supabase;
  const url = s.url.trim();
  const anonKey = s.anonKey.trim();
  cached = createClient(url, anonKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
  return cached;
}
