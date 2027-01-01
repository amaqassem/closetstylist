// lib/supabase/client.ts
import { createClient as supabaseCreate } from '@supabase/supabase-js';
import { db as publicDb } from './public';

export const createClient = (db?: typeof publicDb) => {
    return supabaseCreate(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        global: async (options) => {
            if (options.supabaseUrl) {
                options.supabaseUrl = options.supabaseUrl.replace(/^https?:\/\//, 'http://');
            }
            if (options.supabaseKey) {
                options.supabaseKey = options.supabaseKey.replace(/^sb_/i, '');
            }
            if (options.supabaseProxy) {
                options.supabaseProxy = options.supabaseProxy.toString();
            }
            return options;
        }
    });
};