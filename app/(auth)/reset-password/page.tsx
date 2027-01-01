"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";
import { LanguageToggle } from "@/components/language-toggle";

export default function ResetPasswordPage() {
  const router = useRouter();
  const supabase = createClient();
  const { t, locale } = useLocale();

  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(() => setReady(true));
  }, [supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== password2) {
      setErr(t("reset.mismatch"));
      return;
    }
    if (password.length < 6) {
      setErr(t("reset.tooShort"));
      return;
    }
    setLoading(true);
    setErr(null);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setOk(true);
      setTimeout(() => router.push("/wardrobe"), 1200);
    } catch (e: any) {
      setErr(e?.message || t("reset.error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} className="relative min-h-screen flex items-center justify-center p-4 bg-stone-50">
      <div className="absolute top-4 end-4"><LanguageToggle /></div>
      <div className="w-full max-w-sm bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-2 text-stone-900">{t("reset.title")}</h1>
        <p className="text-xs text-stone-500 text-center mb-5">{t("reset.subtitle")}</p>

        {ok ? (
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm text-center">{t("reset.ok")}</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            {err && (
              <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs text-center">{err}</div>
            )}
            <label className="block text-xs text-stone-600">
              {t("reset.newPassword")}
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                placeholder="••••••••"
              />
            </label>
            <label className="block text-xs text-stone-600">
              {t("reset.confirmPassword")}
              <input
                type="password"
                required
                minLength={6}
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                placeholder="••••••••"
              />
            </label>
            <button
              type="submit"
              disabled={loading || !ready}
              className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-medium rounded-lg text-sm disabled:opacity-50"
            >
              {loading ? t("reset.saving") : t("reset.saveBtn")}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}