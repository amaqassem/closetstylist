import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import crypto from "crypto";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { outfitId } = await req.json();
  if (!outfitId) return NextResponse.json({ error: "missing_outfit_id" }, { status: 400 });

  const { data: outfit } = await supabase
    .from("outfits").select("id").eq("id", outfitId).eq("user_id", user.id).single();

  if (!outfit) return NextResponse.json({ error: "outfit_not_found" }, { status: 404 });

  const token = crypto.randomBytes(9).toString("base64url");

  const { data: link, error: linkErr } = await supabase
    .from("share_links")
    .insert({ outfit_id: outfitId, token })
    .select()
    .single();

  if (linkErr) return NextResponse.json({ error: linkErr.message }, { status: 500 });

  await supabase.from("outfits").update({ visibility: "public_link" }).eq("id", outfitId);

  const host = req.headers.get("host") || "localhost:3000";
  const proto = req.headers.get("x-forwarded-proto") || "http";
  const url = `${proto}://${host}/o/${token}`;

  return NextResponse.json({ token, url, linkId: link.id });
}