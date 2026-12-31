export type WardrobeItem = {
  id: string;
  user_id: string;
  image_url: string;
  image_original_url?: string | null;
  type: string;
  color: string | null;
  pattern: string | null;
  season: string[] | null;
  weather_fit: string[] | null;
  occasion: string[] | null;
  style: string | null;
  confidence: number | null;
  status: string;
  created_at: string;
};

export type SortKey = "newest" | "oldest" | "alpha";

export type FilterState = {
  type: string;
  color: string;
  season: string[];
  weather_fit: string[];
  occasion: string[];
  style: string;
  search: string;
  sort: SortKey;
};

export const EMPTY_FILTERS: FilterState = {
  type: "",
  color: "",
  season: [],
  weather_fit: [],
  occasion: [],
  style: "",
  search: "",
  sort: "newest",
};

export function applyFilters(items: WardrobeItem[], f: FilterState): WardrobeItem[] {
  const q = f.search.trim().toLowerCase();

  const filtered = items.filter((it) => {
    if (f.type && it.type !== f.type) return false;
    if (f.color && (it.color || "").toLowerCase() !== f.color.toLowerCase()) return false;
    if (f.style && (it.style || "") !== f.style) return false;

    if (f.season.length > 0) {
      const arr = it.season || [];
      if (!f.season.some((s) => arr.includes(s))) return false;
    }
    if (f.weather_fit.length > 0) {
      const arr = it.weather_fit || [];
      if (!f.weather_fit.some((w) => arr.includes(w))) return false;
    }
    if (f.occasion.length > 0) {
      const arr = it.occasion || [];
      if (!f.occasion.some((o) => arr.includes(o))) return false;
    }

    if (q) {
      const hay = [
        it.type,
        it.color || "",
        it.pattern || "",
        it.style || "",
        ...(it.occasion || []),
        ...(it.season || []),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (f.sort === "newest") {
    sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } else if (f.sort === "oldest") {
    sorted.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  } else {
    sorted.sort((a, b) => `${a.type} ${a.color || ""}`.localeCompare(`${b.type} ${b.color || ""}`));
  }
  return sorted;
}

export function countActiveFilters(f: FilterState): number {
  return (
    (f.type ? 1 : 0) +
    (f.color ? 1 : 0) +
    (f.style ? 1 : 0) +
    f.season.length +
    f.weather_fit.length +
    f.occasion.length +
    (f.search.trim() ? 1 : 0)
  );
}

export function isFilterActive(f: FilterState): boolean {
  return countActiveFilters(f) > 0;
}