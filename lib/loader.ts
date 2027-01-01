// lib/loader.ts
import { useState, useEffect } from 'react';

export function useLoader<T>(initialValue: T, fetchFn: () => Promise<T>) {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let mounted = true;

        (async () => {
            try {
                setData(await fetchFn());
            } catch (err) {
                setError(err as Error);
            }
        })();

        return () => {
            mounted = false;
        };
    }, [fetchFn]);

    if (error) {
        console.error('Loader error:', error);
    }

    return { data, isLoading, error };
}
