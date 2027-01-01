'use client';

export function useSession() {
    const [session, setSession] = useState(() => ({}));

    useEffect(() => {
        // Initialize session from localStorage or Supabase
        const storedSession = localStorage.getItem('closetstylist_session');
        if (storedSession) {
            try {
                setSession(JSON.parse(storedSession));
            } catch (error) {
                console.error('Failed to parse session:', error);
            }
        }
    }, []);

    const login = async (email: string, password: string) => {
        // In production: actual Supabase Auth
        return Promise.resolve({ user: { email } });
    };

    const logout = () => {
        localStorage.removeItem('closetstylist_session');
        setSession({});
    };

    return session;
}
