import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { WardrobeClient } from "@/components/wardrobe-client";
import { WardrobeItem } from "@/lib/wardrobe-filters";
import { getServerT } from "@/lib/i18n-server";

export default async function WardrobePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: items } = await supabase
    .from("items")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const list = (items ?? []) as WardrobeItem[];
  const { locale, t } = await getServerT();

  if (list.length === 0) {
    return (
      <div dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">{t("wardrobe.title")}</h1>
            <p className="text-sm text-stone-500 mt-1">{t("wardrobe.count", { count: 0 })}</p>
          </div>
          <Link
            href="/upload"
            className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            {t("wardrobe.uploadBtn")}
          </Link>
        </div>
        <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4">👕</div>
          <h2 className="text-xl font-semibold text-stone-900">{t("wardrobe.emptyTitle")}</h2>
          <p className="text-stone-500 mt-2 mb-6">{t("wardrobe.emptyDesc")}</p>
          <Link
            href="/upload"
            className="inline-block bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-lg font-medium"
          >
            {t("wardrobe.emptyCta")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<div className="text-stone-500 text-sm">…</div>}>
      <WardrobeClient initialItems={list} />
    </Suspense>
  );
}