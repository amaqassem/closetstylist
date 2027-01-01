"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";
import { removeBackground } from "@imgly/background-removal";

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

const TYPES: { v: string; k: any }[] = [
  { v: "top", k: "type.top" },
  { v: "bottom", k: "type.bottom" },
  { v: "shoes", k: "type.shoes" },
  { v: "outerwear", k: "type.outerwear" },
  { v: "accessory", k: "type.accessory" },
];
const PATTERNS = ["solid","striped","plaid","floral","other"];
const SEASONS: { v: string; k: any }[] = [
  { v: "summer", k: "season.summer" },
  { v: "winter", k: "season.winter" },
  { v: "spring", k: "season.spring" },
  { v: "fall", k: "season.fall" },
];
const WEATHERS: { v: string; k: any }[] = [
  { v: "hot", k: "weather.hot" },
  { v: "mild", k: "weather.mild" },
  { v: "cold", k: "weather.cold" },
  { v: "rainy", k: "weather.rainy" },
];
const OCCASIONS: { v: string; k: any }[] = [
  { v: "work", k: "occasion.work" },
  { v: "casual", k: "occasion.casual" },
  { v: "formal", k: "occasion.formal" },
  { v: "sport", k: "occasion.sport" },
];
const STYLES = ["minimal","classic","street","smart","sporty"];

export default function UploadPage() {
  const router = useRouter();
  const supabase = createClient();
  const { t, locale } = useLocale();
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
      if (!okType) { setGlobalError(t("upload.invalidType")); continue; }
      if (f.size > 10 * 1024 * 1024) { setGlobalError(t("upload.tooLarge")); continue; }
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
        const bgBlob = await removeBackground(file, {
          output: { format: "image/png", quality: 0.9 },
        });
        const bgPath = user.id + "/bg-" + crypto.randomUUID() + ".png";
        const { error: bgUpErr } = await supabase.storage
          .from("item-images")
          .upload(bgPath, bgBlob, { contentType: "image/png", upsert: true });
        if (bgUpErr) throw bgUpErr;
        const { data: bgPub } = supabase.storage.from("item-images").getPublicUrl(bgPath);
        imageUrl = bgPub.publicUrl;
      } catch (e) {
        console.error("client BG removal failed:", e);
        fallbackBg = true;
      }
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
      updateItem(localId, { status: "failed", error: e?.message || t("upload.failed") });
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
      setGlobalError(e?.message || t("upload.saveFailed"));
      setSaving(false);
    }
  }

  const anyProcessing = items.some(i => ["queued","uploading","removing_bg","classifying"].includes(i.status));
  const readyCount = items.filter(i => i.status === "ready").length;

  return (
    <div className="max-w-4xl mx-auto" dir={locale === "ar" ? "rtl" : "ltr"}>
      <h1 className="text-2xl font-bold text-stone-900 mb-1">{t("upload.title")}</h1>
      <p className="text-sm text-stone-500 mb-6">{t("upload.subtitle")}</p>
      {globalError && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{globalError}</div>}

      <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
        className="border-2 border-dashed border-stone-300 rounded-2xl p-8 text-center bg-white mb-6">
        <p className="text-stone-600 mb-4">{t("upload.dropzone")}</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium">{t("upload.choose")}</button>
          <button type="button" onClick={() => cameraInputRef.current?.click()} className="border border-stone-300 hover:bg-stone-50 text-stone-700 px-4 py-2 rounded-lg text-sm font-medium">{t("upload.camera")}</button>
        </div>
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/heic" multiple className="hidden" onChange={e => handleFiles(e.target.files)} />
        <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={e => handleFiles(e.target.files)} />
        <p className="text-xs text-stone-400 mt-3">{t("upload.hint")}</p>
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
                  {it.fallbackBg && <span className="absolute bottom-1 start-1 text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">{t("upload.noBgBadge")}</span>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-stone-400">{it.fileName}</span>
                      {lowConf && <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">{t("upload.pleaseConfirm")}</span>}
                    </div>
                    <button type="button" onClick={() => removeItem(it.localId)} className="text-xs text-red-600 hover:underline">{t("common.delete")}</button>
                  </div>
                  {it.status !== "ready" && it.status !== "failed" && (
                    <div className="text-sm text-stone-500 py-4">
                      {it.status === "queued" && t("upload.queued")}
                      {it.status === "uploading" && t("upload.uploading")}
                      {it.status === "removing_bg" && t("upload.removingBg")}
                      {it.status === "classifying" && t("upload.classifying")}
                    </div>
                  )}
                  {it.status === "failed" && <div className="text-sm text-red-600 py-4">{t("upload.failed")}{it.error ? `: ${it.error}` : ""}</div>}
                  {it.status === "ready" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <label className="block"><span className="text-stone-500 text-xs">{t("wardrobe.type")}</span>
                        <select value={it.fields.type} onChange={e => updateFields(it.localId, { type: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5">
                          {TYPES.map(tp => <option key={tp.v} value={tp.v}>{t(tp.k)}</option>)}
                        </select>
                      </label>
                      <label className="block"><span className="text-stone-500 text-xs">{t("wardrobe.color")}</span>
                        <input value={it.fields.color} onChange={e => updateFields(it.localId, { color: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5" placeholder={t("upload.colorPlaceholder")} />
                      </label>
                      <label className="block"><span className="text-stone-500 text-xs">{t("wardrobe.pattern")}</span>
                        <select value={it.fields.pattern} onChange={e => updateFields(it.localId, { pattern: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5">
                          {PATTERNS.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </label>
                      <label className="block"><span className="text-stone-500 text-xs">{t("wardrobe.style")}</span>
                        <select value={it.fields.style} onChange={e => updateFields(it.localId, { style: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-2 py-1.5">
                          {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </label>
                      <div className="sm:col-span-2"><span className="text-stone-500 text-xs block mb-1">{t("wardrobe.season")}</span>
                        <div className="flex gap-2 flex-wrap">{SEASONS.map(s => (
                          <button type="button" key={s.v} onClick={() => toggleArrayField(it.localId, "season", s.v)}
                            className={`px-2.5 py-1 rounded-full text-xs border ${it.fields.season.includes(s.v) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{t(s.k)}</button>
                        ))}</div>
                      </div>
                      <div className="sm:col-span-2"><span className="text-stone-500 text-xs block mb-1">{t("wardrobe.weather")}</span>
                        <div className="flex gap-2 flex-wrap">{WEATHERS.map(w => (
                          <button type="button" key={w.v} onClick={() => toggleArrayField(it.localId, "weather_fit", w.v)}
                            className={`px-2.5 py-1 rounded-full text-xs border ${it.fields.weather_fit.includes(w.v) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{t(w.k)}</button>
                        ))}</div>
                      </div>
                      <div className="sm:col-span-2"><span className="text-stone-500 text-xs block mb-1">{t("wardrobe.occasion")}</span>
                        <div className="flex gap-2 flex-wrap">{OCCASIONS.map(o => (
                          <button type="button" key={o.v} onClick={() => toggleArrayField(it.localId, "occasion", o.v)}
                            className={`px-2.5 py-1 rounded-full text-xs border ${it.fields.occasion.includes(o.v) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{t(o.k)}</button>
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
        <button type="button" onClick={() => router.push("/wardrobe")} className="text-stone-600 hover:underline text-sm">{t("upload.cancel")}</button>
        <button type="button" disabled={saving || anyProcessing || readyCount === 0} onClick={saveAll}
          className="bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-medium">
          {saving ? t("upload.saving") : t("upload.saveAll", { count: readyCount })}
        </button>
      </div>
    </div>
  );
}