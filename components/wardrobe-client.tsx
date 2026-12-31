"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  WardrobeItem,
  FilterState,
  EMPTY_FILTERS,
  SortKey,
  applyFilters,
  countActiveFilters,
  isFilterActive,
} from "@/lib/wardrobe-filters";

const TYPES = [
  { v: "top", l: "علوية" },
  { v: "bottom", l: "سفلية" },
  { v: "shoes", l: "حذاء" },
  { v: "outerwear", l: "طبقة خارجية" },
  { v: "accessory", l: "إكسسوار" },
];
const PATTERNS = ["solid", "striped", "plaid", "floral", "other"];
const SEASONS = ["summer", "winter", "spring", "fall"];
const WEATHERS = ["hot", "mild", "cold", "rainy"];
const OCCASIONS = ["work", "casual", "formal", "sport"];
const STYLES = ["minimal", "classic", "street", "smart", "sporty"];

const SEASON_AR: Record<string, string> = { summer: "صيف", winter: "شتاء", spring: "ربيع", fall: "خريف" };
const WEATHER_AR: Record<string, string> = { hot: "حار", mild: "معتدل", cold: "بارد", rainy: "ممطر" };
const OCCASION_AR: Record<string, string> = { work: "عمل", casual: "كاجوال", formal: "رسمي", sport: "رياضة" };
const TYPE_AR: Record<string, string> = {
  top: "علوية", bottom: "سفلية", shoes: "حذاء", outerwear: "طبقة خارجية", accessory: "إكسسوار",
};

type Chip = { key: string; value?: string; label: string };

function buildChips(f: FilterState): Chip[] {
  const chips: Chip[] = [];
  if (f.search.trim()) chips.push({ key: "search", label: `بحث: ${f.search.trim()}` });
  if (f.type) chips.push({ key: "type", label: `النوع: ${TYPE_AR[f.type] || f.type}` });
  if (f.color) chips.push({ key: "color", label: `اللون: ${f.color}` });
  if (f.style) chips.push({ key: "style", label: `الستايل: ${f.style}` });
  f.season.forEach((s) => chips.push({ key: "season", value: s, label: `الموسم: ${SEASON_AR[s] || s}` }));
  f.weather_fit.forEach((w) => chips.push({ key: "weather_fit", value: w, label: `الطقس: ${WEATHER_AR[w] || w}` }));
  f.occasion.forEach((o) => chips.push({ key: "occasion", value: o, label: `المناسبة: ${OCCASION_AR[o] || o}` }));
  return chips;
}

export function WardrobeClient({ initialItems }: { initialItems: WardrobeItem[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const searchRef = useRef<HTMLInputElement | null>(null);

  const [items, setItems] = useState<WardrobeItem[]>(initialItems);

  // Initialize filters from URL
  const initial: FilterState = useMemo(() => {
    const sp = new URLSearchParams(searchParams?.toString() || "");
    const split = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);
    const sort = (sp.get("sort") as SortKey) || "newest";
    return {
      type: sp.get("type") || "",
      color: sp.get("color") || "",
      style: sp.get("style") || "",
      season: split(sp.get("season")),
      weather_fit: split(sp.get("weather")),
      occasion: split(sp.get("occasion")),
      search: sp.get("q") || "",
      sort: ["newest", "oldest", "alpha"].includes(sort) ? sort : "newest",
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [filters, setFilters] = useState<FilterState>(initial);
  const [searchInput, setSearchInput] = useState(initial.search);
  const [editing, setEditing] = useState<WardrobeItem | null>(null);
  const [saving, setSaving] = useState(false);

  // Debounce search -> filters.search
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((prev) => (prev.search === searchInput ? prev : { ...prev, search: searchInput }));
    }, 250);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Sync filters -> URL
  useEffect(() => {
    const p = new URLSearchParams();
    if (filters.search.trim()) p.set("q", filters.search.trim());
    if (filters.type) p.set("type", filters.type);
    if (filters.color) p.set("color", filters.color);
    if (filters.style) p.set("style", filters.style);
    if (filters.season.length) p.set("season", filters.season.join(","));
    if (filters.weather_fit.length) p.set("weather", filters.weather_fit.join(","));
    if (filters.occasion.length) p.set("occasion", filters.occasion.join(","));
    if (filters.sort && filters.sort !== "newest") p.set("sort", filters.sort);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  // "/" focuses search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName || "").toUpperCase();
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const colors = useMemo(() => {
    const set = new Set<string>();
    items.forEach((it) => {
      if (it.color) set.add(it.color);
    });
    return Array.from(set).sort();
  }, [items]);

  const visible = useMemo(() => applyFilters(items, filters), [items, filters]);
  const activeCount = countActiveFilters(filters);
  const active = isFilterActive(filters);
  const chips = buildChips(filters);

  function setSingle<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }
  function toggleMulti(field: "season" | "weather_fit" | "occasion", value: string) {
    setFilters((prev) => {
      const arr = prev[field];
      const next = arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];
      return { ...prev, [field]: next };
    });
  }
  function clearAll() {
    setFilters({ ...EMPTY_FILTERS, sort: filters.sort });
    setSearchInput("");
  }
  function removeChip(chip: Chip) {
    if (chip.key === "search") {
      setSearchInput("");
      setFilters((prev) => ({ ...prev, search: "" }));
    } else if (chip.key === "type") setSingle("type", "");
    else if (chip.key === "color") setSingle("color", "");
    else if (chip.key === "style") setSingle("style", "");
    else if (chip.key === "season" && chip.value) toggleMulti("season", chip.value);
    else if (chip.key === "weather_fit" && chip.value) toggleMulti("weather_fit", chip.value);
    else if (chip.key === "occasion" && chip.value) toggleMulti("occasion", chip.value);
  }

  async function saveEdit() {
    if (!editing) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from("items")
        .update({
          type: editing.type,
          color: editing.color,
          pattern: editing.pattern,
          season: editing.season || [],
          weather_fit: editing.weather_fit || [],
          occasion: editing.occasion || [],
          style: editing.style,
        })
        .eq("id", editing.id);
      if (error) throw error;
      setItems((prev) => prev.map((it) => (it.id === editing.id ? editing : it)));
      setEditing(null);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "فشل الحفظ";
      alert(msg);
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    if (!confirm("هل تريد حذف هذه القطعة؟")) return;
    const { error } = await supabase.from("items").delete().eq("id", id);
    if (error) {
      alert("فشل الحذف");
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== id));
    setEditing(null);
  }

  function toggleEditArray(field: "season" | "weather_fit" | "occasion", value: string) {
    if (!editing) return;
    const current = editing[field] || [];
    const next = current.includes(value) ? current.filter((x) => x !== value) : [...current, value];
    setEditing({ ...editing, [field]: next });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">خزانتي</h1>
          <p className="text-sm text-stone-500 mt-1">
            {active ? `${visible.length} من ${items.length} قطعة` : `${items.length} قطعة`}
          </p>
        </div>
        <Link
          href="/upload"
          className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + رفع قطعة
        </Link>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-3">
        <div className="relative flex-1">
          <input
            ref={searchRef}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="ابحث باللون أو النوع أو الستايل... (اضغط / للتركيز)"
            className="w-full border border-stone-300 rounded-lg px-3 py-2 pr-9 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                setFilters((prev) => ({ ...prev, search: "" }));
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              aria-label="مسح البحث"
            >
              ✕
            </button>
          )}
        </div>
        <select
          value={filters.sort}
          onChange={(e) => setSingle("sort", e.target.value as SortKey)}
          className="border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="newest">الأحدث</option>
          <option value="oldest">الأقدم</option>
          <option value="alpha">أبجديًا</option>
        </select>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-3 items-center">
        <select
          value={filters.type}
          onChange={(e) => setSingle("type", e.target.value)}
          className="border border-stone-300 rounded-lg px-2 py-1.5 text-sm bg-white"
        >
          <option value="">كل الأنواع</option>
          {TYPES.map((t) => (
            <option key={t.v} value={t.v}>{t.l}</option>
          ))}
        </select>

        <select
          value={filters.color}
          onChange={(e) => setSingle("color", e.target.value)}
          className="border border-stone-300 rounded-lg px-2 py-1.5 text-sm bg-white"
        >
          <option value="">كل الألوان</option>
          {colors.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={filters.style}
          onChange={(e) => setSingle("style", e.target.value)}
          className="border border-stone-300 rounded-lg px-2 py-1.5 text-sm bg-white"
        >
          <option value="">كل الستايلات</option>
          {STYLES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <button
          type="button"
          onClick={clearAll}
          disabled={!active}
          className="text-sm px-3 py-1.5 rounded-lg border border-stone-300 text-stone-600 disabled:opacity-40 hover:bg-stone-50"
        >
          مسح الكل {activeCount > 0 ? `(${activeCount})` : ""}
        </button>
      </div>

      {/* Multi-select chips rows */}
      <details className="mb-4">
        <summary className="cursor-pointer text-sm text-teal-700 font-medium">
          فلاتر إضافية (الموسم / الطقس / المناسبة)
        </summary>
        <div className="mt-3 space-y-3 bg-white border border-stone-200 rounded-xl p-3">
          <div>
            <span className="text-xs text-stone-500 block mb-1">الموسم</span>
            <div className="flex gap-2 flex-wrap">
              {SEASONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleMulti("season", s)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${
                    filters.season.includes(s)
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-white text-stone-600 border-stone-300"
                  }`}
                >
                  {SEASON_AR[s]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs text-stone-500 block mb-1">ملاءمة الطقس</span>
            <div className="flex gap-2 flex-wrap">
              {WEATHERS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => toggleMulti("weather_fit", w)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${
                    filters.weather_fit.includes(w)
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-white text-stone-600 border-stone-300"
                  }`}
                >
                  {WEATHER_AR[w]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs text-stone-500 block mb-1">المناسبة</span>
            <div className="flex gap-2 flex-wrap">
              {OCCASIONS.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => toggleMulti("occasion", o)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${
                    filters.occasion.includes(o)
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-white text-stone-600 border-stone-300"
                  }`}
                >
                  {OCCASION_AR[o]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </details>

      {/* Active chips */}
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {chips.map((chip, idx) => (
            <button
              key={`${chip.key}-${chip.value || ""}-${idx}`}
              type="button"
              onClick={() => removeChip(chip)}
              className="text-xs bg-teal-50 text-teal-800 border border-teal-200 rounded-full px-3 py-1 hover:bg-teal-100"
              title="إزالة الفلتر"
            >
              {chip.label} ✕
            </button>
          ))}
        </div>
      )}

      {/* Grid or no-match */}
      {visible.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
          <div className="text-4xl mb-3">🔍</div>
          <h3 className="text-lg font-semibold text-stone-900">لا توجد قطع مطابقة</h3>
          <p className="text-stone-500 mt-1 mb-5">جرّب تعديل الفلاتر أو امسحها لعرض كل القطع.</p>
          <button
            type="button"
            onClick={clearAll}
            className="bg-teal-700 hover:bg-teal-800 text-white px-5 py-2 rounded-lg text-sm font-medium"
          >
            مسح الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setEditing({ ...item })}
              className="bg-white border border-stone-200 rounded-xl overflow-hidden text-right hover:shadow-md transition group"
            >
              <div className="aspect-square bg-stone-100 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image_url} alt={item.type} className="w-full h-full object-cover group-hover:scale-[1.02] transition" />
                {(item.confidence ?? 1) < 0.7 && (
                  <span className="absolute top-2 right-2 text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                    تأكيد
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-stone-800">{TYPE_AR[item.type] || item.type}</p>
                <p className="text-xs text-stone-500">{item.color || "بدون لون"}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Edit modal */}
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
              <label>
                <span className="text-stone-500 text-xs">النوع</span>
                <select
                  value={editing.type}
                  onChange={(e) => setEditing({ ...editing, type: e.target.value })}
                  className="mt-1 w-full border rounded-lg px-2 py-1.5"
                >
                  {TYPES.map((t) => (
                    <option key={t.v} value={t.v}>{t.l}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-stone-500 text-xs">اللون</span>
                <input
                  value={editing.color || ""}
                  onChange={(e) => setEditing({ ...editing, color: e.target.value })}
                  className="mt-1 w-full border rounded-lg px-2 py-1.5"
                />
              </label>
              <label>
                <span className="text-stone-500 text-xs">النمط</span>
                <select
                  value={editing.pattern || "solid"}
                  onChange={(e) => setEditing({ ...editing, pattern: e.target.value })}
                  className="mt-1 w-full border rounded-lg px-2 py-1.5"
                >
                  {PATTERNS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-stone-500 text-xs">الستايل</span>
                <select
                  value={editing.style || "minimal"}
                  onChange={(e) => setEditing({ ...editing, style: e.target.value })}
                  className="mt-1 w-full border rounded-lg px-2 py-1.5"
                >
                  {STYLES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mb-3">
              <span className="text-xs text-stone-500 block mb-1">الموسم</span>
              <div className="flex gap-2 flex-wrap">
                {SEASONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleEditArray("season", s)}
                    className={`px-2.5 py-1 rounded-full text-xs border ${
                      (editing.season || []).includes(s)
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-white text-stone-600 border-stone-300"
                    }`}
                  >
                    {SEASON_AR[s]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <span className="text-xs text-stone-500 block mb-1">ملاءمة الطقس</span>
              <div className="flex gap-2 flex-wrap">
                {WEATHERS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleEditArray("weather_fit", w)}
                    className={`px-2.5 py-1 rounded-full text-xs border ${
                      (editing.weather_fit || []).includes(w)
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-white text-stone-600 border-stone-300"
                    }`}
                  >
                    {WEATHER_AR[w]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <span className="text-xs text-stone-500 block mb-1">المناسبة</span>
              <div className="flex gap-2 flex-wrap">
                {OCCASIONS.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => toggleEditArray("occasion", o)}
                    className={`px-2.5 py-1 rounded-full text-xs border ${
                      (editing.occasion || []).includes(o)
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-white text-stone-600 border-stone-300"
                    }`}
                  >
                    {OCCASION_AR[o]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => deleteItem(editing.id)}
                className="text-red-600 hover:underline text-sm"
              >
                حذف
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={saveEdit}
                className="bg-teal-700 hover:bg-teal-800 text-white px-5 py-2 rounded-lg text-sm font-medium"
              >
                {saving ? "جارٍ الحفظ..." : "حفظ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}