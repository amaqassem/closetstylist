'use client';

import { createContext, useContext } from 'react';
import Link from 'next/link';

interface AppContextType {
    user: any;
    login: () => void;
    logout: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState(null);

    return (
        <AppContext.Provider value={{ user, login, logout }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
