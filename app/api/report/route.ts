import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const rateMap: Map<string, number[]> = (globalThis as any).__reportRate || new Map();
(globalThis as any).__reportRate = rateMap;

export async function POST(req: NextRequest) {
  try {
    const { token, reason, details } = await req.json();
    if (!token || !reason) return NextResponse.json({ error: "missing_fields" }, { status: 400 });

    const admin = createAdminClient();

    const { data: link } = await admin
      .from("share_links").select("id").eq("token", token).maybeSingle();

    if (!link) return NextResponse.json({ error: "link_not_found" }, { status: 404 });

    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const key = `${token}:${ip}`;
    const now = Date.now();
    const arr = (rateMap.get(key) || []).filter((t) => now - t < 3600_000);
    if (arr.length >= 1) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }
    arr.push(now);
    rateMap.set(key, arr);

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const fullReason = details ? `${reason} — ${details}` : reason;

    const { error } = await admin.from("reports").insert({
      reporter_id: user?.id || null,
      target_type: "share_link",
      target_id: token,
      reason: fullReason,
      status: "open",
    });

    if (error) {
      console.error("report insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "report_failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}