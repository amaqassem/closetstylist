'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from '@/lib/session';

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState(() => ({ email: "" }));
    const supabase = useSession();

    useEffect(() => {
        // Initialize user session from Supabase
        const storedUser = localStorage.getItem('closetstylist_session');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Failed to parse session:', error);
            }
        }
    }, []);

    const login = async (email: string, password: string) => {
        // In production: actual Supabase Auth
        setUser({ email });
        localStorage.setItem('closetstylist_session', JSON.stringify({ email }));
    };

    const logout = () => {
        localStorage.removeItem('closetstylist_session');
        setUser({ email: "" });
    };

    return (
        <AppContext.Provider value={{ user, login, logout }}>
            {children}
        </AppContext.Provider>
    );
}
