"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";

export function SignOutButton() {
  const router = useRouter();
  const supabase = createClient();
  const { t } = useLocale();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button onClick={handleSignOut} className="text-red-600 hover:underline">
      {t("nav.signOut")}
    </button>
  );
}