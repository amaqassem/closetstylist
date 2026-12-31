"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const TYPES = [
  { v: "top", l: "علوية" }, { v: "bottom", l: "سفلية" }, { v: "shoes", l: "حذاء" },
  { v: "outerwear", l: "طبقة خارجية" }, { v: "accessory", l: "إكسسوار" },
];
const SEASONS = ["summer","winter","spring","fall"];
const WEATHERS = ["hot","mild","cold","rainy"];
const OCCASIONS = ["work","casual","formal","sport"];

export function WardrobeGrid({ initialItems }: { initialItems: any[] }) {
  const router = useRouter();
  const supabase = createClient();
  const [items, setItems] = useState(initialItems);
  const [editing, setEditing] = useState<any|null>(null);
  const [saving, setSaving] = useState(false);

  function toggleArray(obj: any, field: string, value: string) {
    const arr = obj[field] || [];
    const next = arr.includes(value) ? arr.filter((x: string) => x !== value) : [...arr, value];
    setEditing({ ...obj, [field]: next });
  }
  async function saveEdit() {
    if (!editing) return;
    setSaving(true);
    try {
      const { error } = await supabase.from("items").update({
        type: editing.type, color: editing.color, pattern: editing.pattern,
        season: editing.season || [], weather_fit: editing.weather_fit || [],
        occasion: editing.occasion || [], style: editing.style,
      }).eq("id", editing.id);
      if (error) throw error;
      setItems(prev => prev.map(it => it.id === editing.id ? editing : it));
      setEditing(null);
      router.refresh();
    } catch (e: any) { alert(e?.message || "فشل الحفظ"); }
    finally { setSaving(false); }
  }
  async function deleteItem(id: string) {
    if (!confirm("هل تريد حذف هذه القطعة؟")) return;
    const { error } = await supabase.from("items").delete().eq("id", id);
    if (error) { alert("فشل الحذف"); return; }
    setItems(prev => prev.filter(it => it.id !== id));
    setEditing(null);
    router.refresh();
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map(item => (
          <button key={item.id} type="button" onClick={() => setEditing({ ...item })}
            className="bg-white border border-stone-200 rounded-xl overflow-hidden text-right hover:shadow-md transition">
            <div className="aspect-square bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image_url} alt={item.type} className="w-full h-full object-cover" />
            </div>
            <div className="p-3">
              <p className="text-sm font-medium text-stone-800">{TYPES.find(t => t.v === item.type)?.l || item.type}</p>
              <p className="text-xs text-stone-500">{item.color || "بدون لون"}</p>
            </div>
          </button>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-auto p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-lg">تفاصيل القطعة</h3>
              <button onClick={() => setEditing(null)} className="text-stone-400">✕</button>
            </div>
            <div className="aspect-square bg-stone-100 rounded-xl overflow-hidden mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={editing.image_url} alt={editing.type} className="w-full h-full object-contain" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <label><span className="text-stone-500 text-xs">النوع</span>
                <select value={editing.type} onChange={e => setEditing({ ...editing, type: e.target.value })} className="mt-1 w-full border rounded-lg px-2 py-1.5">
                  {TYPES.map(t => <option key={t.v} value={t.v}>{t.l}</option>)}
                </select>
              </label>
              <label><span className="text-stone-500 text-xs">اللون</span>
                <input value={editing.color || ""} onChange={e => setEditing({ ...editing, color: e.target.value })} className="mt-1 w-full border rounded-lg px-2 py-1.5" />
              </label>
            </div>
            <div className="mb-3"><span className="text-xs text-stone-500 block mb-1">الموسم</span>
              <div className="flex gap-2 flex-wrap">{SEASONS.map(s => (
                <button key={s} type="button" onClick={() => toggleArray(editing, "season", s)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${(editing.season||[]).includes(s) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{s}</button>
              ))}</div>
            </div>
            <div className="mb-3"><span className="text-xs text-stone-500 block mb-1">ملاءمة الطقس</span>
              <div className="flex gap-2 flex-wrap">{WEATHERS.map(w => (
                <button key={w} type="button" onClick={() => toggleArray(editing, "weather_fit", w)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${(editing.weather_fit||[]).includes(w) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{w}</button>
              ))}</div>
            </div>
            <div className="mb-4"><span className="text-xs text-stone-500 block mb-1">المناسبة</span>
              <div className="flex gap-2 flex-wrap">{OCCASIONS.map(o => (
                <button key={o} type="button" onClick={() => toggleArray(editing, "occasion", o)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${(editing.occasion||[]).includes(o) ? "bg-teal-700 text-white border-teal-700" : "bg-white text-stone-600 border-stone-300"}`}>{o}</button>
              ))}</div>
            </div>
            <div className="flex justify-between">
              <button type="button" onClick={() => deleteItem(editing.id)} className="text-red-600 hover:underline text-sm">حذف</button>
              <button type="button" disabled={saving} onClick={saveEdit} className="bg-teal-700 hover:bg-teal-800 text-white px-5 py-2 rounded-lg text-sm font-medium">{saving ? "جارٍ الحفظ..." : "حفظ"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}