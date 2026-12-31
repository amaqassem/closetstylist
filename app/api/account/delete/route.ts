import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function POST() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    const admin = createAdminClient();

    // 1) Delete all storage files under the user's folder
    try {
      const { data: files } = await admin.storage.from("item-images").list(user.id, { limit: 1000 });
      if (files && files.length > 0) {
        const paths = files.map((f) => `${user.id}/${f.name}`);
        await admin.storage.from("item-images").remove(paths);
      }
    } catch (e) {
      console.error("storage cleanup failed:", e);
      // Continue anyway - DB cascade is the critical part
    }

    // 2) Delete auth user - this cascades all related tables via FK
    const { error: delErr } = await admin.auth.admin.deleteUser(user.id);
    if (delErr) {
      console.error("auth delete failed:", delErr);
      return NextResponse.json({ error: delErr.message }, { status: 500 });
    }

    // 3) Sign out local session
    await supabase.auth.signOut();

    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "delete_failed";
    console.error("delete account error:", e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}