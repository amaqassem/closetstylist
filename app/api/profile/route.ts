import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data } = await supabase
    .from("profiles")
    .select("display_name, locale, city, location_opt_in, privacy_default")
    .eq("id", user.id)
    .maybeSingle();

  return NextResponse.json({ profile: data || null, email: user.email });
}

export async function PUT(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json();
  const patch: Record<string, unknown> = {};

  if (typeof body.locale === "string" && ["ar", "en"].includes(body.locale)) patch.locale = body.locale;
  if (typeof body.city === "string") patch.city = body.city.trim() || null;
  if (typeof body.location_opt_in === "boolean") patch.location_opt_in = body.location_opt_in;
  if (typeof body.privacy_default === "string" && ["private", "public_link"].includes(body.privacy_default)) {
    patch.privacy_default = body.privacy_default;
  }
  if (typeof body.display_name === "string") patch.display_name = body.display_name.trim() || null;

  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "no_fields" }, { status: 400 });
  }

  const { error } = await supabase.from("profiles").update(patch).eq("id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}