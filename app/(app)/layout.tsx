import { redirect } from "next/navigation";
import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/sign-out-button";
import { DEFAULT_LOCALE, translate, type Locale } from "@/lib/i18n";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("locale")?.value;
  const locale: Locale =
    cookieLocale === "en" ? "en" : cookieLocale === "ar" ? "ar" : DEFAULT_LOCALE;
  const t = (key: Parameters<typeof translate>[0]) => translate(key, locale);

  return (
    <div className="min-h-screen bg-stone-50" dir={locale === "ar" ? "rtl" : "ltr"}>
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/wardrobe" className="text-xl font-bold text-teal-700">
            {t("nav.brand")}
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-stone-700">
            <Link href="/wardrobe" className="hover:text-teal-700">{t("nav.wardrobe")}</Link>
            <Link href="/style-me" className="hover:text-teal-700">{t("nav.styleMe")}</Link>
            <Link href="/settings" className="hover:text-teal-700">{t("nav.settings")}</Link>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}