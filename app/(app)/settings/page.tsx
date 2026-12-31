import { createClient } from "@/lib/supabase/server";
import { SettingsClient } from "@/components/settings-client";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, locale, city, location_opt_in, privacy_default")
    .eq("id", user.id)
    .maybeSingle();

  return <SettingsClient initialProfile={profile} email={user.email ?? null} />;
}