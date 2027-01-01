import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getServerT } from "@/lib/i18n-server";
import { LanguageToggle } from "@/components/language-toggle";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/wardrobe");

  const { locale, t } = await getServerT();

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} className="relative min-h-screen flex items-center justify-center p-6 bg-stone-50">
      <div className="absolute top-4 end-4">
        <LanguageToggle />
      </div>
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-bold text-stone-900 mb-4">{t("landing.title")}</h1>
        <p className="text-stone-600 mb-8">{t("landing.subtitle")}</p>
        <Link
          href="/login"
          className="inline-block bg-teal-700 hover:bg-teal-800 text-white px-8 py-3 rounded-lg font-medium"
        >
          {t("landing.cta")}
        </Link>
      </div>
    </main>
  );
}