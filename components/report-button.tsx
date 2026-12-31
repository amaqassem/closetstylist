"use client";

import { useState } from "react";

const REASONS = [
  { v: "محتوى مسيء", l: "محتوى مسيء" },
  { v: "انتحال شخصية", l: "انتحال شخصية" },
  { v: "محتوى غير مناسب", l: "محتوى غير مناسب" },
  { v: "أخرى", l: "أخرى" },
];

export function ReportButton({ token }: { token: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!reason) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, reason, details: details.trim() || null }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        if (d.error === "rate_limited") setError("أبلغت بالفعل عن هذا الرابط مؤخرًا.");
        else setError("تعذّر الإرسال. حاول لاحقًا.");
        return;
      }
      setDone(true);
      setTimeout(() => setOpen(false), 1500);
    } catch {
      setError("تعذّر الاتصال بالسيرفر.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => { setOpen(true); setDone(false); setReason(""); setDetails(""); setError(null); }}
        className="text-xs text-stone-500 hover:text-red-600 underline"
      >
        إبلاغ
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold">الإبلاغ عن محتوى</h3>
              <button onClick={() => setOpen(false)} className="text-stone-400">✕</button>
            </div>

            {done ? (
              <p className="text-green-700 text-sm text-center py-4">شكرًا، تم إرسال البلاغ.</p>
            ) : (
              <>
                <div className="space-y-2 mb-3">
                  {REASONS.map((r) => (
                    <label key={r.v} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="reason"
                        checked={reason === r.v}
                        onChange={() => setReason(r.v)}
                      />
                      {r.l}
                    </label>
                  ))}
                </div>

                {reason === "أخرى" && (
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="اكتب التفاصيل..."
                    maxLength={200}
                    className="w-full border border-stone-300 rounded-lg p-2 text-sm mb-3"
                    rows={2}
                  />
                )}

                {error && <p className="text-red-600 text-xs mb-2">{error}</p>}

                <button
                  type="button"
                  onClick={submit}
                  disabled={!reason || submitting}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium"
                >
                  {submitting ? "جارٍ الإرسال..." : "إرسال البلاغ"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}