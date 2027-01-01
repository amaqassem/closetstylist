import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { LocaleProvider } from "@/components/locale-provider";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "خزانتي | ClosetStylist",
  description: "منسّق ملابسك الذكي",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("locale")?.value;
  const locale: Locale =
    cookieLocale === "en" ? "en" : cookieLocale === "ar" ? "ar" : DEFAULT_LOCALE;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}