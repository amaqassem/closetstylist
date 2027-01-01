"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "@/components/locale-provider";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  const router = useRouter();

  function change(next: "ar" | "en") {
    setLocale(next);
    router.refresh();
  }

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-stone-300 bg-white overflow-hidden text-xs font-medium ${className}`}
      dir="ltr"
    >
      <button
        type="button"
        onClick={() => change("ar")}
        className={`px-2 py-1 ${
          locale === "ar" ? "bg-teal-700 text-white" : "text-stone-600 hover:bg-stone-50"
        }`}
      >
        ع
      </button>
      <button
        type="button"
        onClick={() => change("en")}
        className={`px-2 py-1 ${
          locale === "en" ? "bg-teal-700 text-white" : "text-stone-600 hover:bg-stone-50"
        }`}
      >
        EN
      </button>
    </div>
  );
}