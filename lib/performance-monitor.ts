// lib/performance-monitor.ts
import { useState, useEffect } from 'react';

interface PerformanceMetrics {
    loadTime: number;
    requestCount: number;
    apiCalls: number;
}

export function usePerformanceMonitoring() {
    const [metrics, setMetrics] = useState<PerformanceMetrics>({
        loadTime: 0,
        requestCount: 0,
        apiCalls: 0
    });

    useEffect(() => {
        // Start performance tracking on mount
        const start = Date.now();

        const handleApiCall = () => {
            setMetrics(prev => ({ ...prev, apiCalls: prev.apiCalls + 1 }));
        };

        window.addEventListener('performance', handleApiCall);

        const onLoad = () => {
            const loadTime = Date.now() - start;
            setMetrics({
                loadTime,
                requestCount: metrics.requestCount + 1,
                apiCalls: metrics.apiCalls + 1
            });
        };

        window.addEventListener('load', onLoad);

        return () => {
            window.removeEventListener('performance', handleApiCall);
            window.removeEventListener('load', onLoad);
        };
    }, [metrics.requestCount]);

    return metrics;
}
