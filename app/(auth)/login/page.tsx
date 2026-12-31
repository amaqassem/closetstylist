"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    setMsg(null);

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;

        if (!data.session) {
          setMsg("تم إنشاء الحساب، لكن مطلوب تأكيد البريد الإلكتروني (Confirm email) أو قفله من إعدادات Supabase.");
          setLoading(false);
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }

      router.push("/wardrobe");
      router.refresh();
    } catch (e: any) {
      setErr(e?.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, background: "#fafaf9" }}>
      <div style={{ width: "100%", maxWidth: 420, background: "#fff", padding: 24, borderRadius: 16, border: "1px solid #e7e5e4" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>خزانتي</h1>

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <button
            type="button"
            onClick={() => { setMode("signin"); setErr(null); setMsg(null); }}
            style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #d6d3d1", background: mode === "signin" ? "#0F766E" : "#fff", color: mode === "signin" ? "#fff" : "#1c1917", cursor: "pointer" }}
          >
            تسجيل الدخول
          </button>
          <button
            type="button"
            onClick={() => { setMode("signup"); setErr(null); setMsg(null); }}
            style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #d6d3d1", background: mode === "signup" ? "#0F766E" : "#fff", color: mode === "signup" ? "#fff" : "#1c1917", cursor: "pointer" }}
          >
            حساب جديد
          </button>
        </div>

        {err && (
          <div style={{ marginBottom: 12, padding: 10, borderRadius: 8, background: "#fef2f2", color: "#b91c1c", fontSize: 14 }}>
            {err}
          </div>
        )}

        {msg && (
          <div style={{ marginBottom: 12, padding: 10, borderRadius: 8, background: "#ecfdf5", color: "#065f46", fontSize: 14 }}>
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <label style={{ fontSize: 14 }}>
            البريد الإلكتروني
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", marginTop: 4, padding: 10, borderRadius: 8, border: "1px solid #d6d3d1" }}
              placeholder="you@example.com"
            />
          </label>

          <label style={{ fontSize: 14 }}>
            كلمة المرور (6 أحرف على الأقل)
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", marginTop: 4, padding: 10, borderRadius: 8, border: "1px solid #d6d3d1" }}
              placeholder="••••••••"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{ padding: 12, borderRadius: 8, border: "none", background: "#0F766E", color: "#fff", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "جارٍ المعالجة..." : mode === "signup" ? "إنشاء حساب" : "تسجيل الدخول"}
          </button>
        </form>
      </div>
    </main>
  );
}