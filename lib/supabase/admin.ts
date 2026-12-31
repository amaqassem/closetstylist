// lib/supabase/admin.ts - Admin client for internal operations
import { createClient } from "@supabase/supabase-js";

export async function createAdminClient() {
  return createClient(
    process.env.SUPABASE_URL || "",
    process.env.SUPABASE_SERVICE_ROLE_KEY || ""
  );
}
