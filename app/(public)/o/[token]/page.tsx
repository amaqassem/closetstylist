import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ReportButton } from "@/components/report-button";
import { LanguageToggle } from "@/components/language-toggle";
import { getServerT } from "@/lib/i18n-server";
import type { DictKey } from "@/lib/i18n";

const SLOT_KEYS: Record<string, DictKey> = {
  top: "outfit.top",
  bottom: "outfit.bottom",
  shoes: "outfit.shoes",
  outerwear: "outfit.outerwear",
  accessory: "outfit.accessory",
};

export default async function PublicOutfitPage({
  params,
}: {
  params: { token: string };
}) {
  const supabase = await createClient();
  const { data } = await supabase.rpc("get_public_outfit", { p_token: params.token });
  const { locale, t } = await getServerT();

  if (!data) {
    return (
      <main className="min-h-screen bg-stone-50 flex items-center justify-center p-4" dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center max-w-sm">
          <div className="text-4xl mb-3">🔗</div>
          <h1 className="text-xl font-semibold text-stone-900 mb-2">{t("public.unavailableTitle")}</h1>
          <p className="text-stone-500 text-sm mb-5">{t("public.unavailableDesc")}</p>
          <Link href="/" className="inline-block bg-teal-700 hover:bg-teal-800 text-white px-5 py-2 rounded-lg text-sm">
            {t("public.home")}
          </Link>
        </div>
      </main>
    );
  }

  const outfit = data as {
    id: string;
    occasion: string;
    reason: string;
    weather_snapshot: { temp?: number; city?: string; isRainy?: boolean } | null;
    items: { image_url: string; type: string; color: string | null; role: string }[];
  };

  const mainItems = outfit.items.filter((i) => ["top", "bottom", "shoes"].includes(i.role));
  const extraItems = outfit.items.filter((i) => ["outerwear", "accessory"].includes(i.role));

  return (
    <main className="min-h-screen bg-stone-50" dir={locale === "ar" ? "rtl" : "ltr"}>
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold text-teal-700">{t("nav.brand")}</Link>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <ReportButton token={params.token} />
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4">
        <div className="bg-white border border-stone-200 rounded-2xl p-4 mb-4">
          <div className="grid grid-cols-3 gap-2 mb-2">
            {mainItems.map((it, idx) => (
              <div key={idx}>
                <div className="aspect-square bg-stone-100 rounded-xl overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image_url} alt={it.role} className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] text-stone-500 text-center mt-1">
                  {t(SLOT_KEYS[it.role] || "outfit.top")}
                </p>
              </div>
            ))}
          </div>

          {extraItems.length > 0 && (
            <div className="flex gap-2 justify-center mb-3">
              {extraItems.map((it, idx) => (
                <div key={idx} className="w-16">
                  <div className="aspect-square bg-stone-100 rounded-lg overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={it.image_url} alt={it.role} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-[10px] text-stone-500 text-center mt-1">
                    {t(SLOT_KEYS[it.role] || "outfit.top")}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3">
            <p className="text-sm text-stone-700">
              <span className="text-stone-500">{t("outfit.reasonLabel")} </span>
              {outfit.reason}
            </p>
            {outfit.weather_snapshot && typeof outfit.weather_snapshot.temp === "number" && (
              <p className="text-xs text-stone-500 mt-1">
                {Math.round(outfit.weather_snapshot.temp)}°
                {outfit.weather_snapshot.city ? ` · ${outfit.weather_snapshot.city}` : ""}
                {outfit.weather_snapshot.isRainy ? ` · ${t("weather.rainy")}` : ""}
              </p>
            )}
          </div>
        </div>

        <Link href="/login" className="block w-full bg-teal-700 hover:bg-teal-800 text-white text-center py-3 rounded-xl font-medium">
          {t("public.cta")}
        </Link>
        <p className="text-xs text-stone-400 text-center mt-2">{t("public.ctaSub")}</p>
      </div>
    </main>
  );
}