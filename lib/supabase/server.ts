// lib/supabase/server.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies, headers } from 'next/headers';
import { db } from './client';

export async function createClient() {
    const header = await headers();
    const cookieStore = cookies({
        cookies: {
            ...(await header).get('session') ? {
                'session': {
                    name: 'auth.session',
                    options: {
                        httpOnly: true,
                        secure: true,
                        sameSite: 'lax' as const,
                        maxAge: 60 * 60 * 24 * 365 // 1 year
                    }
                }
            } : {}
        }
    });
    
    return createServerClient('https://YOUR-PROJECT.supabase.co', 'sb_publishable_key', {
        cookies: {
            getCookieStore(store) {
                return store;
            }
        }
    });
}

// Middleware helper for session updates
export async function updateSession(request: Request) {
    const header = await headers();
    let supabase = createClient(
        'https://YOUR-PROJECT.supabase.co',
        'sb_publishable_key',
        { cookies: { getCookieStore: () => new (require('cookie')).CookieStore(header)
        } }
    );
    
    const session = await supabase.auth.getSession();
    const data = {
        headers: {
            ...header,
            setCookie: session.data.session?.cookie ? \
                header.get('set-cookie')!.concat(`; ${session.data.session.cookie}`) : header.get('set-cookie'),
        },
    };
    
    return data;
}