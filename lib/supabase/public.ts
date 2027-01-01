// lib/supabase/public.ts
import { createClient } from './client';

const db = createClient();

export const profileDb = () => db.from('profiles');
export const itemDb = () => db.from('items');
export const outfitDb = () => db.from('outfits');
export const outfitItemDb = () => db.from('outfit_items');
export const shareDb = () => db.from('shares');