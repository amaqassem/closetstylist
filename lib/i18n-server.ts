import { cookies } from "next/headers";
import { DEFAULT_LOCALE, translate, type Locale, type DictKey } from "@/lib/i18n";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("locale")?.value;
  return cookieLocale === "en" ? "en" : cookieLocale === "ar" ? "ar" : DEFAULT_LOCALE;
}

export async function getServerT() {
  const locale = await getServerLocale();
  const t = (key: DictKey, params?: Record<string, string | number>) =>
    translate(key, locale, params);
  return { locale, t };
}