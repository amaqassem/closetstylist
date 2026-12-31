"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type FieldData = {
  type: string; color: string; pattern: string;
  season: string[]; weather_fit: string[]; occasion: string[];
  style: string; confidence: number;
};
type UploadItem = {
  localId: string; fileName: string; previewUrl: string;
  originalUrl?: string; imageUrl?: string;
  status: "queued"|"uploading"|"removing_bg"|"classifying"|"ready"|"failed";
  fallbackBg?: boolean; error?: string; fields: FieldData;
};

const EMPTY_FIELDS: FieldData = {
  type: "top", color: "", pattern: "solid", season: [],
  weather_fit: [], occasion: [], style: "minimal", confidence: 0,
};
const TYPES = [
  { v: "top", l: "علوية" }, { v: "bottom", l: "سفلية" }, { v: "shoes", l: "حذاء" },
  { v: "outerwear", l: "طبقة خارجية" }, { v: "accessory", l: "إكسسوار" },
];
const PATTERNS = ["solid","striped","plaid","floral","other"];
const SEASONS = ["summer","winter","spring","fall"];
const WEATHERS = ["hot","mild","cold","rainy"];
const OCCASIONS = ["work","casual","formal","sport"];
const STYLES = ["minimal","classic","street","smart","sporty"];
const SEASON_AR: Record<string,string> = { summer:"صيف", winter:"شتاء", spring:"ربيع", fall:"خريف" };
const WEATHER_AR: Record<string,string> = { hot:"حار", mild:"معتدل", cold:"بارد", rainy:"ممطر" };
const OCCASION_AR: Record<string,string> = { work:"عمل", casual:"كاجوال", formal:"رسمي", sport:"رياضة" };

export default function UploadPage() {
  const router = useRouter();
  const supabase = createClient();
  const fileInputRef = useRef<HTMLInputElement|null>(null);
  const cameraInputRef = useRef<HTMLInputElement|null>(null);
  const [items, setItems] = useState<UploadItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [globalError, setGlobalError] = useState<string|null>(null);

  function updateItem(id: string, patch: Partial<UploadItem>) {
    setItems(prev => prev.map(it => it.localId === id ? { ...it, ...patch } : it));
  }
  function updateFields(id: string, patch: Partial<FieldData>) {
    setItems(prev => prev.map(it => it.localId === id ? { ...it, fields: { ...it.fields, ...patch } } : it));
  }
  function removeItem(id: string) {
    setItems(prev => prev.filter(it => it.localId !== id));
  }
  function toggleArrayField(id: string, field: "season"|"weather_fit"|"occasion", value: string) {
    setItems(prev => prev.map(it => {
      if (it.localId !== id) return it;
      const arr = it.fields[field];
      const next = arr.includes(value) ? arr.filter(x => x !== value) : [...arr, value];
      return { ...it, fields: { ...it.fields, [field]: next } };
    }));
  }

  async function handleFiles(fileList: FileList|null) {
    if (!fileList || fileList.length === 0) return;
    setGlobalError(null);
    const files = Array.from(fileList).slice(0, 10);
    const valid: File[] = [];
    for (const f of files) {
      const okType = ["image/jpeg","image/png","image/webp","image/heic","image/heif"].includes(f.type) || /\.(jpg|jpeg|png|webp|heic)$/i.test(f.name);
      if (!okType) { setGlobalError("بعض الملفات ليست صورًا مدعومة."); continue; }
      if (f.size > 10 * 1024 * 1024) { setGlobalError("بعض الصور أكبر من 10 ميجابايت."); continue; }
      valid.push(f);
    }
    if (valid.length === 0) return;
    const newItems: UploadItem[] = valid.map(f => ({
      localId: crypto.randomUUID(),
      fileName: f.name,
      previewUrl: URL.createObjectURL(f),
      status: "queued",
      fields: { ...EMPTY_FIELDS },
    }));
    setItems(prev => [...prev, ...newItems]);
    for (let i = 0; i < valid.length; i++) {
      await processOne(newItems[i].localId, valid[i]);
    }
  }

  async function processOne(localId: string, file: File) {
    try {
      updateItem(localId, { status: "uploading" });
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("unauthorized");
      const ext = file.name.split(".").pop() || "jpg";
      const origPath = `${user.id}/orig-${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage.from("item-images").upload(origPath, file, { upsert: true });
      if (upErr) throw new Error(upErr.message);
      const { data: pub } = supabase.storage.from("item-images").getPublicUrl(origPath);
      const originalUrl = pub.publicUrl;
      updateItem(localId, { originalUrl, imageUrl: originalUrl });

      updateItem(localId, { status: "removing_bg" });
      let imageUrl = originalUrl;
      let fallbackBg = false;
      try {
        const bgRes = await fetch("/api/remove-bg", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: originalUrl }),
        });
        if (bgRes.ok) {
          const bgData = await bgRes.json();
          if (bgData.imageUrl) imageUrl = bgData.imageUrl;
          fallbackBg = !!bgData.fallback;
        } else fallbackBg = true;
      } catch { fallbackBg = true; }
      updateItem(localId, { imageUrl, fallbackBg, previewUrl: imageUrl });

      updateItem(localId, { status: "classifying" });
      try {
        const clsRes = await fetch("/api/classify", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl }),
        });
        if (clsRes.ok) {
          const cls = await clsRes.json();
          if (!cls.error) {
            updateFields(localId, {
              type: cls.type || "top",
              color: cls.color || "",
              pattern: cls.pattern || "solid",
              season: cls.season || [],
              weather_fit: cls.weather_fit || [],
              occasion: cls.occasion || [],
              style: cls.style || "minimal",
              confidence: typeof cls.confidence === "number" ? cls.confidence : 0.5,
            });
          }
        }
      } catch {}
      updateItem(localId, { status: "ready" });
    } catch (e: any) {
      updateItem(localId, { status: "failed", error: e?.message || "فشل الرفع" });
    }
  }

  async function saveAll() {
    const ready = items.filter(i => i.status === "ready" && i.imageUrl);
    if (ready.length === 0) return;
    setSaving(true);
    setGlobalError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("unauthorized");
      const rows = ready.map(it => ({
        user_id: user.id,
        image_url: it.imageUrl!,
        image_original_url: it.originalUrl || it.imageUrl!,
        type: it.fields.type,
        color: it.fields.color || null,
        pattern: it.fields.pattern,
        season: it.fields.season,
        weather_fit: it.fields.weather_fit,
        occasion: it.fields.occasion,
        style: it.fields.style,
        confidence: it.fields.confidence,
        status: "confirmed",
      }));
      const { error } = await supabase.from("items").insert(rows);
      if (error) throw error;
      router.push("/wardrobe");
      router.refresh();
    } catch (e: any) {
      setGlobalError(e?.message || "فشل الحفظ");
      setSaving(false);
    }
  }

  const anyProcessing = items.some(i => ["queued","uploading","removing_bg","classifying"].includes(i.status));
  const readyCount = items.filter(i => i.status === "ready").length;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-stone-900 mb-1">رفع الملابس</h1>
      <p className="text-sm text-stone-500 mb-6">ارفع صور ملابسك وسيتم تصنيفها تلقائيًا — يمكنك تعديل البيانات قبل الحفظ.</p>
      {globalError && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{globalError}</div>}

      <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
        className="border-2 border-dashed border-stone-300 rounded-2xl p-8 text-center bg-white mb-6">
        <p className="text-stone-600 mb-4">اسحب الصور هنا أو اختر من جهازك</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium">اختر من الجهاز</button>
          <button type="button" onClick={() => cameraInputRef.current?.click()} className="border border-stone-300 hover:bg-stone-50 text-stone-700 px-4 py-2 rounded-lg text-sm font-medium">التقط صورة</button>
        </div>
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/heic" multiple className="hidden" onChange={e => handleFiles(e.target.files)} />
        <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={e => handleFiles(e.target.files)} />
        <p className="text-xs text-stone-400 mt-3">حتى 10 صور · 10 ميجابايت لكل صورة</p>
      </div>

      {items.length > 0 && (
        <div className="space-y-4 mb-8">
          {items.map(it => {
            const lowConf = it.fields.confidence > 0 && it.fields.confidence < 0.7;
            return (
              <div key={it.localId} className="bg-white border border-stone-200 rounded-2xl p-4 flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-40 h-40 bg-stone-100 rounded-xl overflow-hidden shrink-0 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.previewUrl} alt={it.fileName} className="w-full h-full object-contain" />
                  {it.fallbackBg && <span className="absolute bottom-1 left-1 text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">بدون إزالة خلفية</span>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-stone-400">{it.fileName}</span>
                      {lowConf && <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">يرجى التأكيد</span>}
                    </div>
                    <button type="button" onClick={() => removeItem(it.localId)} className="text-xs text-red-600 hover:underline">حذف</button>
                  </div>
                  {it.status !== "ready" && it.status !== "failed" && (
                    <div className="text-sm text-stone-500 py-4">
                      {it.status === "queued" && "في الانتظار..."}
                      {it.status === "uploading" && "جارٍ الرفع..."}
                      {it.status === "removing_bg" && "جارٍ إزالة الخلفية..."}
                      {it.status === "classifying" && "جارٍ التصنيف بالذكاء الاصطناعي..."}
                    </div>
                  )}
                  {it.status === "failed" && <div className="text-sm text-red-600 py-4">تعذّر الرفع: {it.error || "خطأ غير معروف"}</div>}
                  {it.status === "ready" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <label className="block"><span className="text-stone-500 text-xs">النوع</span>
                        <select value={it.fields.type} onChange={e => updateFields(it.localId, { type: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5">
                          {TYPES.map(t => <option key={t.v} value={t.v}>{t.l}</option>)}
                        </select>
                      </label>
                      <label className="block"><span className="text-stone-500 text-xs">اللون</span>
                        <input value={it.fields.color} onChange={e => updateFields(it.localId, { color: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5" placeholder="مثال: white" />
                      </label>
                      <label className="block"><span className="text-stone-500 text-xs">النمط</span>
                        <select value={it.fields.pattern} onChange={e => updateFields(it.localId, { pattern: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5">
                          {PATTERNS.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </label>
                      <label className="block"><span className="text-stone-500 text-xs">الستايل</span>
                        <select value={it.fields.style} onChange={e => updateFields(it.localId, { style: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5">
                          {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </label>
                      <div className="sm:col-span-2"><span className="text-stone-500 text-xs block mb-1">الموسم</span>
                        <div className="flex gap-2 flex-wrap">{SEASONS.map(s => (
                          <button type="button" key={s} onClick={() => toggleArrayField(it.localId, "season", s)}
                            className={`px-2.5 py-1 rounded-full text-xs border ${it.fields.season.includes(s) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{SEASON_AR[s]}</button>
                        ))}</div>
                      </div>
                      <div className="sm:col-span-2"><span className="text-stone-500 text-xs block mb-1">ملاءمة الطقس</span>
                        <div className="flex gap-2 flex-wrap">{WEATHERS.map(w => (
                          <button type="button" key={w} onClick={() => toggleArrayField(it.localId, "weather_fit", w)}
                            className={`px-2.5 py-1 rounded-full text-xs border ${it.fields.weather_fit.includes(w) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{WEATHER_AR[w]}</button>
                        ))}</div>
                      </div>
                      <div className="sm:col-span-2"><span className="text-stone-500 text-xs block mb-1">المناسبة</span>
                        <div className="flex gap-2 flex-wrap">{OCCASIONS.map(o => (
                          <button type="button" key={o} onClick={() => toggleArrayField(it.localId, "occasion", o)}
                            className={`px-2.5 py-1 rounded-full text-xs border ${it.fields.occasion.includes(o) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{OCCASION_AR[o]}</button>
                        ))}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <button type="button" onClick={() => router.push("/wardrobe")} className="text-stone-600 hover:underline text-sm">إلغاء</button>
        <button type="button" disabled={saving || anyProcessing || readyCount === 0} onClick={saveAll}
          className="bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-medium">
          {saving ? "جارٍ الحفظ..." : `حفظ الكل (${readyCount})`}
        </button>
      </div>
    </div>
  );
}