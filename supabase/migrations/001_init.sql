-- Migration: 001_init
-- Initial schema for ClosetStylist (خزانتي)

CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
    display_name TEXT,
    locale TEXT DEFAULT 'ar',
    city TEXT,
    location_opt_in BOOLEAN DEFAULT FALSE,
    privacy_default TEXT DEFAULT 'private' CHECK (privacy_default IN ('private', 'public_link')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    image_original_url TEXT,
    type TEXT NOT NULL,
    color TEXT,
    pattern TEXT,
    season TEXT[],
    weather_fit TEXT[],
    occasion TEXT[],
    style TEXT,
    confidence NUMERIC,
    status TEXT DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outfits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
    name TEXT,
    occasion TEXT,
    weather_snapshot JSONB,
    reason TEXT,
    visibility TEXT DEFAULT 'private' CHECK (visibility IN ('private', 'public_link')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outfit_items (
    outfit_id UUID REFERENCES outfits ON DELETE CASCADE,
    item_id UUID REFERENCES items ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('top', 'bottom', 'shoes', 'outerwear', 'accessory')),
    PRIMARY KEY (outfit_id, item_id)
);

CREATE TABLE IF NOT EXISTS feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users ON DELETE CASCADE,
    outfit_id UUID REFERENCES outfits ON DELETE CASCADE,
    rating INT CHECK (rating IN (1, -1)),
    reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS share_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    outfit_id UUID REFERENCES outfits ON DELETE CASCADE,
    token TEXT UNIQUE NOT NULL,
    revoked_at TIMESTAMPTZ,
    view_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID REFERENCES auth.users ON DELETE SET NULL,
    target_type TEXT,
    target_id TEXT,
    reason TEXT,
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS weather_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    coords_hash TEXT UNIQUE,
    payload JSONB,
    fetched_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_items_user_id ON items(user_id);
CREATE INDEX IF NOT EXISTS idx_outfits_user_id ON outfits(user_id);
CREATE INDEX IF NOT EXISTS idx_share_links_token ON share_links(token);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE items ENABLE ROW LEVEL SECURITY;
ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE outfit_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE share_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE weather_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view their own items" ON items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own items" ON items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own items" ON items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own items" ON items FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own outfits" ON outfits FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own outfits" ON outfits FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own outfits" ON outfits FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own outfits" ON outfits FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Enable read access for outfit items" ON outfit_items FOR SELECT 
    USING (
        auth.uid() = outfit_id OR 
        auth.uid() = item_id OR 
        EXISTS (SELECT 1 FROM outfits o WHERE o.id = outfit_id AND o.user_id = auth.uid())
    );

CREATE POLICY "Enable insert for own items" ON outfit_items FOR INSERT WITH CHECK (auth.uid() = item_id);

CREATE POLICY "Users can view their own feedback" ON feedback FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own feedback" ON feedback FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Enable read access for share links with valid token" ON share_links FOR SELECT 
    USING (revoked_at IS NULL AND EXISTS (SELECT 1 FROM auth.sessions s WHERE s.id = (auth.jwt() ->> 'session_id')::uuid));

CREATE POLICY "Allow insert with unique token" ON share_links FOR INSERT WITH CHECK (length(token) >= 8);

CREATE POLICY "Enable report creation by reporter" ON reports FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users can view own reports" ON reports FOR SELECT USING (reporter_id = auth.uid());


