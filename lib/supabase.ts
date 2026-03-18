import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseClient: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  if (!supabaseClient) {
    // Use a safer way to get fetch that doesn't trigger property assignment errors
    const customFetch = (...args: any[]) => {
      return fetch(...args as [RequestInfo, RequestInit?]);
    };

    supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: {
        fetch: customFetch,
      },
      auth: {
        persistSession: false,
      }
    });
  }

  return supabaseClient;
}
