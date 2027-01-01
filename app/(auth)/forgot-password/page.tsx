"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setSent(true);
    } catch (e: any) {
      setErr(e?.message || "تعذّر إرسال الرابط");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen flex items-center justify-center p-4 bg-stone-50">
      <div className="w-full max-w-sm bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-2 text-stone-900">استعادة كلمة المرور</h1>
        <p className="text-xs text-stone-500 text-center mb-5">
          أدخل بريدك وسنرسل لك رابطًا لإعادة تعيين كلمة المرور.
        </p>

        {sent ? (
          <div className="text-center space-y-3">
            <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm">
              ✓ إذا كان البريد مسجلًا، ستصلك رسالة فيها رابط إعادة التعيين.
            </div>
            <p className="text-xs text-stone-500">
              تحقق من صندوق الوارد (أو الـ Spam). الرابط صالح لفترة محدودة.
            </p>
            <Link href="/login" className="block text-sm text-teal-700 hover:underline">
              العودة لتسجيل الدخول
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            {err && (
              <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs text-center">
                {err}
              </div>
            )}
            <label className="block text-xs text-stone-600">
              البريد الإلكتروني
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                placeholder="you@example.com"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-medium rounded-lg text-sm disabled:opacity-50"
            >
              {loading ? "جارٍ الإرسال..." : "إرسال رابط الاستعادة"}
            </button>
            <div className="text-center">
              <Link href="/login" className="text-xs text-stone-500 hover:underline">
                العودة لتسجيل الدخول
              </Link>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}