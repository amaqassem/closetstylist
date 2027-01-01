export interface Profile {
    id: string;
    display_name: string;
    bio?: string;
    avatar_url?: string;
    language_preference: 'ar' | 'en';
    city: string;
    has_location_access: boolean;
}

// Mock profile data (in production, fetch from Supabase)
const mockProfile: Profile = {
    id: 'user-1',
    display_name: 'Test User',
    language_preference: 'ar',
    city: 'Dubai',
    has_location_access: true
};

export function getProfile(): Promise<Profile> {
    return new Promise(resolve => resolve(mockProfile));
}
