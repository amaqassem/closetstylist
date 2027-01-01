// lib/session.ts
import { createBrowserClient } from '@supabase/ssr';

export function useSession() {
    const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { global: async (options) => {
            options.supabaseUrl = options.supabaseUrl.replace(/^https?:\/\//, 'http://');
            return options;
        }}
    );

    return supabase;
}
