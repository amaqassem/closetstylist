"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";
import type { Locale } from "@/lib/i18n";

type Profile = {
  display_name: string | null;
  locale: string;
  city: string | null;
  location_opt_in: boolean;
  privacy_default: string;
};

export function SettingsClient({
  initialProfile,
  email,
}: {
  initialProfile: Profile | null;
  email: string | null;
}) {
  const router = useRouter();
  const supabase = createClient();
  const { locale, setLocale, t } = useLocale();

  const [displayName, setDisplayName] = useState(initialProfile?.display_name || "");
  const [city, setCity] = useState(initialProfile?.city || "");
  const [locationOptIn, setLocationOptIn] = useState(initialProfile?.location_opt_in || false);
  const [privacyDefault, setPrivacyDefault] = useState(initialProfile?.privacy_default || "private");

  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [deleteStep, setDeleteStep] = useState<0 | 1 | 2>(0);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Sync DB locale to provider on mount if different
  useEffect(() => {
    if (initialProfile?.locale && (initialProfile.locale === "ar" || initialProfile.locale === "en")) {
      if (initialProfile.locale !== locale) {
        setLocale(initialProfile.locale as Locale);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: displayName.trim() || null,
          locale,
          city: city.trim() || null,
          location_opt_in: locationOptIn,
          privacy_default: privacyDefault,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || t("settings.saveFailed"));
      }
      setSavedAt(Date.now());
      setTimeout(() => setSavedAt(null), 2500);
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : t("settings.saveFailed"));
    } finally {
      setSaving(false);
    }
  }

  function changeLocale(l: Locale) {
    setLocale(l);
  }

  async function performDelete() {
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch("/api/account/delete", { method: "POST" });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || t("settings.deleteFailed"));
      }
      await supabase.auth.signOut();
      router.push("/");
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : t("settings.deleteFailed"));
      setDeleting(false);
      setDeleteStep(0);
    }
  }

  const deleteWord = t("settings.deleteWord");
  const deleteWordOk = deleteConfirmText.trim().toUpperCase() === deleteWord.toUpperCase();

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-stone-900 mb-1">{t("settings.title")}</h1>
      <p className="text-sm text-stone-500 mb-6">{t("settings.subtitle")}</p>

      {error && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

      <section className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <h2 className="font-semibold text-stone-800 mb-3">{t("settings.personal")}</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-stone-500 mb-1">{t("settings.email")}</label>
            <input value={email || ""} readOnly className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm bg-stone-50 text-stone-500" />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">{t("settings.name")}</label>
            <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder={t("settings.namePlaceholder")} className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>
      </section>

      <section className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <h2 className="font-semibold text-stone-800 mb-3">{t("settings.language")}</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => changeLocale("ar")} className={`flex-1 px-4 py-2 rounded-lg border text-sm font-medium ${locale === "ar" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>
            {t("settings.langAr")}
          </button>
          <button type="button" onClick={() => changeLocale("en")} className={`flex-1 px-4 py-2 rounded-lg border text-sm font-medium ${locale === "en" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>
            {t("settings.langEn")}
          </button>
        </div>
        <p className="text-xs text-stone-400 mt-2">{t("settings.langNote")}</p>
      </section>

      <section className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <h2 className="font-semibold text-stone-800 mb-3">{t("settings.location")}</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-stone-500 mb-1">{t("settings.cityLabel")}</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={t("settings.cityPlaceholder")} className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={locationOptIn} onChange={(e) => setLocationOptIn(e.target.checked)} className="w-4 h-4 accent-teal-700" />
            <span className="text-sm text-stone-700">{t("settings.locationOptIn")}</span>
          </label>
        </div>
      </section>

      <section className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <h2 className="font-semibold text-stone-800 mb-3">{t("settings.privacy")}</h2>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="radio" name="privacy" checked={privacyDefault === "private"} onChange={() => setPrivacyDefault("private")} className="accent-teal-700" />
            <span>{t("settings.privacyPrivate")}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="radio" name="privacy" checked={privacyDefault === "public_link"} onChange={() => setPrivacyDefault("public_link")} className="accent-teal-700" />
            <span>{t("settings.privacyPublic")}</span>
          </label>
        </div>
      </section>

      <div className="mb-6 flex items-center gap-3">
        <button type="button" onClick={save} disabled={saving} className="bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-medium">
          {saving ? t("settings.saving") : t("settings.saveBtn")}
        </button>
        {savedAt && <span className="text-sm text-green-700">{t("settings.saved")}</span>}
      </div>

      <section className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <h2 className="font-semibold text-stone-800 mb-2">{t("settings.policyTitle")}</h2>
        <p className="text-sm text-stone-500 mb-3">{t("settings.policyDesc")}</p>
        <a href="/privacy" target="_blank" rel="noreferrer" className="text-sm text-teal-700 hover:underline">
          {t("settings.viewPolicy")}
        </a>
      </section>

      <section className="bg-white border border-red-200 rounded-2xl p-5 mb-8">
        <h2 className="font-semibold text-red-700 mb-2">{t("settings.deleteTitle")}</h2>
        <p className="text-sm text-stone-600 mb-4">{t("settings.deleteDesc")}</p>
        <button type="button" onClick={() => setDeleteStep(1)} className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium border border-red-300">
          {t("settings.deleteBtn")}
        </button>
      </section>

      {deleteStep === 1 && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5">
            <h3 className="font-bold text-lg text-red-700 mb-2">{t("settings.confirmTitle")}</h3>
            <p className="text-sm text-stone-600 mb-4">{t("settings.confirmDesc")}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setDeleteStep(0)} className="flex-1 border border-stone-300 hover:bg-stone-50 text-stone-700 py-2 rounded-lg text-sm font-medium">
                {t("common.cancel")}
              </button>
              <button type="button" onClick={() => { setDeleteStep(2); setDeleteConfirmText(""); }} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-medium">
                {t("settings.continue")}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteStep === 2 && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5">
            <h3 className="font-bold text-lg text-red-700 mb-2">{t("settings.finalTitle")}</h3>
            <p className="text-sm text-stone-600 mb-3">
              {t("settings.finalDesc", { word: deleteWord })}
            </p>
            <input value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)} placeholder={deleteWord} autoFocus className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm mb-4" />
            <div className="flex gap-2">
              <button type="button" onClick={() => { setDeleteStep(0); setDeleteConfirmText(""); }} disabled={deleting} className="flex-1 border border-stone-300 hover:bg-stone-50 text-stone-700 py-2 rounded-lg text-sm font-medium">
                {t("common.cancel")}
              </button>
              <button type="button" onClick={performDelete} disabled={!deleteWordOk || deleting} className="flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white py-2 rounded-lg text-sm font-medium">
                {deleting ? t("settings.deleting") : t("settings.deleteFinal")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}