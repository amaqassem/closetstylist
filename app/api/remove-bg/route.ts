import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    const { imageUrl } = await req.json();
    if (!imageUrl) return NextResponse.json({ error: "missing imageUrl" }, { status: 400 });

    const imgRes = await fetch(imageUrl);
    if (!imgRes.ok) return NextResponse.json({ error: "fetch_failed" }, { status: 400 });
    const inputBuffer = Buffer.from(await imgRes.arrayBuffer());

    let outBuffer = inputBuffer;
    let outType = "image/jpeg";
    let ext = "jpg";
    let fallback = false;

    try {
      const mod: any = await import("@imgly/background-removal-node");
      const removeBackground = mod.removeBackground || mod.default?.removeBackground;
      if (removeBackground) {
        const blob = new Blob([inputBuffer], { type: "image/jpeg" });
        const resultBlob = await removeBackground(blob, {
          output: { format: "image/png", quality: 0.8 },
        });
        outBuffer = Buffer.from(await resultBlob.arrayBuffer());
        outType = "image/png";
        ext = "png";
      } else {
        fallback = true;
      }
    } catch (e) {
      console.error("remove-bg failed, using original:", e);
      fallback = true;
    }

    const admin = createAdminClient();
    const path = `${user.id}/bg-${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await admin.storage
      .from("item-images")
      .upload(path, outBuffer, { contentType: outType, upsert: true });

    if (upErr) {
      console.error("storage upload error:", upErr);
      return NextResponse.json({ imageUrl, fallback: true });
    }

    const { data: pub } = admin.storage.from("item-images").getPublicUrl(path);
    return NextResponse.json({ imageUrl: pub.publicUrl, fallback });
  } catch (e: any) {
    console.error("remove-bg route error:", e);
    return NextResponse.json({ error: e?.message || "remove_bg_failed" }, { status: 500 });
  }
}