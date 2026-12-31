import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { linkId } = await req.json();
  if (!linkId) return NextResponse.json({ error: "missing_link_id" }, { status: 400 });

  const { data: link } = await supabase
    .from("share_links").select("id, outfit_id").eq("id", linkId).single();

  if (!link) return NextResponse.json({ error: "link_not_found" }, { status: 404 });

  const { data: outfit } = await supabase
    .from("outfits").select("id").eq("id", link.outfit_id).eq("user_id", user.id).single();

  if (!outfit) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  await supabase.from("share_links").update({ revoked_at: new Date().toISOString() }).eq("id", linkId);
  await supabase.from("outfits").update({ visibility: "private" }).eq("id", outfit.id);

  return NextResponse.json({ ok: true });
}