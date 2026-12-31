import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OutfitDetailClient } from "@/components/outfit-detail-client";
import type { WardrobeItem } from "@/lib/wardrobe-filters";

export default async function OutfitDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: outfit } = await supabase
    .from("outfits").select("*").eq("id", params.id).eq("user_id", user.id).single();

  if (!outfit) redirect("/wardrobe");

  const { data: outfitItems } = await supabase
    .from("outfit_items")
    .select("role, item_id, items(*)")
    .eq("outfit_id", outfit.id);

  const slots: Record<string, WardrobeItem> = {};
  for (const oi of outfitItems || []) {
    if (oi.items) slots[oi.role] = oi.items as unknown as WardrobeItem;
  }

  const { data: shareLinks } = await supabase
    .from("share_links").select("id, token")
    .eq("outfit_id", outfit.id)
    .is("revoked_at", null)
    .order("created_at", { ascending: false })
    .limit(1);

  const { data: feedback } = await supabase
    .from("feedback").select("rating, reason")
    .eq("outfit_id", outfit.id)
    .eq("user_id", user.id)
    .maybeSingle();

  const { data: allItems } = await supabase
    .from("items").select("*").eq("user_id", user.id).eq("status", "confirmed");

  return (
    <OutfitDetailClient
      outfit={{
        id: outfit.id,
        occasion: outfit.occasion || "",
        reason: outfit.reason || "",
        weather_snapshot: outfit.weather_snapshot,
        created_at: outfit.created_at,
      }}
      slots={slots}
      activeShareLink={shareLinks?.[0] || null}
      initialFeedback={feedback || null}
      allItems={(allItems || []) as WardrobeItem[]}
    />
  );
}