-- 001_init.sql - Database Schema for ClosetStylist
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends auth.users)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL,
    bio TEXT,
    avatar_url TEXT,
    language_preference TEXT DEFAULT 'ar',
    city TEXT,
    has_location_access BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Items (clothes) table
CREATE TABLE public.items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('top', 'bottom', 'shoes', 'dress', 'accessory')),
    category TEXT NOT NULL,
    color TEXT NOT NULL,
    material TEXT,
    brand TEXT,
    style_tags TEXT[],  -- JSON array: ['casual', 'formal', 'sporty', ...]
    season TEXT,       -- Spring, Summer, Autumn, Winter
    occasion TEXT,     -- Casual, Formal, Sport, Party
    outfit_ids TEXT[], -- IDs of outfits containing this item
    confidence_score DECIMAL(5,2) DEFAULT 95.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, type),  -- One top per user, one bottom, etc.
    CONSTRAINT check_colors CHECK (
        color IN ('black', 'white', 'gray', 'red', 'blue', 'green', 'yellow', 
                 'orange', 'purple', 'pink', 'brown', 'beige', 'navy', 'olive', 'maroon')
    )
);

-- Outfits table
CREATE TABLE public.outfits (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    top_id UUID REFERENCES items(id),
    bottom_id UUID REFERENCES items(id),
    shoes_id UUID REFERENCES items(id),
    dress_id UUID REFERENCES items(id),
    accessories TEXT[],   -- JSON array of accessory IDs
    occasion TEXT NOT NULL,
    weather_type TEXT NOT NULL,  -- hot, mild, cold
    style_reason TEXT,
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    rating DECIMAL(3,2) CHECK (rating BETWEEN 1.00 AND 5.00),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- OutfitItems (junction table for flexible item assignments)
CREATE TABLE public.outfit_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    outfit_id UUID NOT NULL REFERENCES outfits(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL CHECK (item_type IN ('top', 'bottom', 'shoes', 'dress')),
    item_id UUID NOT NULL REFERENCES items(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Shares table (public sharing links)
CREATE TABLE public.shares (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    outfit_id UUID REFERENCES outfits(id),
    token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Rate limiting table
CREATE TABLE public.rate_limits (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    action TEXT NOT NULL CHECK (action IN ('upload', 'generate', 'report')),
    count INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Rate limit policy helper function
CREATE OR REPLACE FUNCTION public.handle_rate_limit(
    p_user_id UUID,
    p_action TEXT
) RETURNS TABLE (allowed BOOLEAN, remaining INTEGER, reset_after INTEGER)
LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    result RECORD;
BEGIN
    INSERT INTO rate_limits (user_id, action, count, expires_at)
    VALUES (p_user_id, p_action, 1, CURRENT_TIMESTAMP + INTERVAL '30 minutes')
    ON CONFLICT DO NOTHING;
    
    SELECT * FROM (
        SELECT 
            CASE 
                WHEN COUNT(*) >= 60 THEN false
                ELSE true
            END as allowed,
            CASE 
                WHEN COUNT(*) = 0 THEN 59
                WHEN COUNT(*) > 0 AND EXISTS(
                    SELECT 1 FROM rate_limits r2 
                    WHERE r2.user_id = p_user_id 
                    AND r2.action = p_action 
                    AND r2.expires_at > CURRENT_TIMESTAMP
                )
            ELSE 0 
        END as remaining,
        CASE 
            WHEN COUNT(*) = 0 THEN 30 
            WHEN EXISTS(
                SELECT 1 FROM rate_limits r2 
                WHERE r2.user_id = p_user_id 
                AND r2.action = p_action 
                AND r2.expires_at > CURRENT_TIMESTAMP
            ) THEN 30 
        END as reset_after
    FROM public.rate_limits
    WHERE user_id = p_user_id 
      AND action = p_action 
      AND expires_at > CURRENT_TIMESTAMP;
END;
$$;

-- Insert initial seed data for demonstration
INSERT INTO profiles (display_name, language_preference) VALUES (
    'Test User',
    'ar'
);

COMMENT ON TABLE public.profiles IS 'User profile extending auth.users';
COMMENT ON TABLE public.items IS 'Individual clothing items in user wardrobe';
COMMENT ON TABLE public.outfits IS 'Generated or saved outfits';
COMMENT ON TABLE public.shares IS 'Public sharing links for outfits';