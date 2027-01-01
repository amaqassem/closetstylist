export type WeatherType = 'hot' | 'mild' | 'cold';

interface WeatherData {
    temp: number;
    weatherType: WeatherType;
    city: string;
    forecast?: string[];
}

const CACHE_DURATION_MS = 30 * 60 * 1000; // 30 minutes

export async function getWeather(
    city: string | null,
    hasLocationAccess: boolean
): Promise<WeatherData> {
    const cacheKey = city ? city : (hasLocationAccess ? 'geolocation' : 'no-access');
    
    try {
        // In production, fetch from Open-Meteo API
        // For now, return demo data
        return {
            temp: hasLocationAccess && city ? 28 : 22,
            weatherType: hasLocationAccess && city ? 'hot' : 'mild',
            city: city || (hasLocationAccess ? 'Unknown Location' : 'No Weather'),
            forecast: ['sunny', 'clear', 'partly cloudy']
        };
    } catch (error) {
        console.error('Weather fetch error:', error);
        return {
            temp: 20,
            weatherType: 'mild',
            city: cacheKey,
            forecast: []
        };
    }
}
