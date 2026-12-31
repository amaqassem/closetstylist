"use client";

import { useState } from "react";

export function ShareSheet({
  outfitId,
  initialLink,
}: {
  outfitId: string;
  initialLink: { id: string; token: string } | null;
}) {
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState(initialLink);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const url = link
    ? `${typeof window !== "undefined" ? window.location.origin : ""}/o/${link.token}`
    : "";

  async function generate() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/share/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ outfitId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "share_failed");
      setLink({ id: data.linkId, token: data.token });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "فشل التوليد");
    } finally {
      setBusy(false);
    }
  }

  async function revoke() {
    if (!link) return;
    if (!confirm("إلغاء الرابط؟ لن يعمل بعد ذلك.")) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/share/revoke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ linkId: link.id }),
      });
      if (!res.ok) throw new Error("revoke_failed");
      setLink(null);
    } catch {
      setError("فشل الإلغاء");
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("تعذّر النسخ — انسخ الرابط يدويًا");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 px-4 py-2 rounded-lg text-sm font-medium"
      >
        مشاركة
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">مشاركة التنسيق</h3>
              <button onClick={() => setOpen(false)} className="text-stone-400">✕</button>
            </div>

            {!link ? (
              <>
                <p className="text-sm text-stone-500 mb-4">
                  سيتم إنشاء رابط عام يعمل بدون تسجيل دخول. يمكنك إلغاؤه في أي وقت.
                </p>
                <button
                  type="button"
                  disabled={busy}
                  onClick={generate}
                  className="w-full bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white py-2.5 rounded-lg font-medium"
                >
                  {busy ? "جارٍ التوليد..." : "توليد رابط عام"}
                </button>
              </>
            ) : (
              <>
                <div className="flex gap-2 mb-3">
                  <input
                    readOnly
                    value={url}
                    className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-sm bg-stone-50"
                    onFocus={(e) => e.currentTarget.select()}
                  />
                  <button
                    type="button"
                    onClick={copy}
                    className="bg-teal-700 hover:bg-teal-800 text-white px-3 py-2 rounded-lg text-sm font-medium"
                  >
                    {copied ? "✓" : "نسخ"}
                  </button>
                </div>

                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center text-sm text-teal-700 hover:underline mb-4"
                >
                  فتح الرابط في تبويب جديد ↗
                </a>

                <button
                  type="button"
                  disabled={busy}
                  onClick={revoke}
                  className="w-full text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium border border-red-200"
                >
                  إلغاء الرابط
                </button>
              </>
            )}

            {error && <p className="text-red-600 text-xs mt-3">{error}</p>}
          </div>
        </div>
      )}
    </>
  );
}