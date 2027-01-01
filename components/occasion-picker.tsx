"use client";

import { useLocale } from "@/components/locale-provider";
import type { DictKey } from "@/lib/i18n";

const OPTIONS: { v: string; k: DictKey }[] = [
  { v: "work", k: "occ.work" },
  { v: "casual", k: "occ.casual" },
  { v: "formal", k: "occ.formal" },
  { v: "sport", k: "occ.sport" },
];

export function OccasionPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { t } = useLocale();
  return (
    <div className="flex gap-2 flex-wrap">
      {OPTIONS.map((o) => (
        <button
          key={o.v}
          type="button"
          onClick={() => onChange(o.v)}
          className={`px-4 py-2 rounded-full text-sm border transition ${
            value === o.v
              ? "bg-teal-700 text-white border-teal-700"
              : "bg-white text-stone-600 border-stone-300 hover:border-teal-600"
          }`}
        >
          {t(o.k)}
        </button>
      ))}
    </div>
  );
}