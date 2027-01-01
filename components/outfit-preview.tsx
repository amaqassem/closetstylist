"use client";

import { useLocale } from "@/components/locale-provider";
import type { DictKey } from "@/lib/i18n";
import type { WardrobeItem } from "@/lib/wardrobe-filters";
import type { Weather } from "@/lib/weather";

export type GeneratedOutfit = {
  top: WardrobeItem;
  bottom: WardrobeItem;
  shoes: WardrobeItem;
  outerwear: WardrobeItem | null;
  accessory: WardrobeItem | null;
  reason: string;
  weather_snapshot: Weather | null;
};

const SLOT_KEYS: Record<string, DictKey> = {
  top: "outfit.top",
  bottom: "outfit.bottom",
  shoes: "outfit.shoes",
  outerwear: "outfit.outerwear",
  accessory: "outfit.accessory",
};

export function OutfitPreview({
  outfit,
  onAnother,
  onSave,
  saving,
  saved,
}: {
  outfit: GeneratedOutfit;
  onAnother?: () => void;
  onSave?: () => void;
  saving?: boolean;
  saved?: boolean;
}) {
  const { t } = useLocale();
  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-5">
      <div className="grid grid-cols-3 gap-3 mb-3">
        {(["top", "bottom", "shoes"] as const).map((role) => {
          const item = outfit[role];
          return (
            <div key={role}>
              <div className="aspect-square bg-stone-100 rounded-xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image_url} alt={role} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-stone-500 mt-1 text-center">{t(SLOT_KEYS[role])}</p>
            </div>
          );
        })}
      </div>

      {(outfit.outerwear || outfit.accessory) && (
        <div className="flex gap-3 mb-3 justify-center">
          {outfit.outerwear && (
            <div className="w-20">
              <div className="aspect-square bg-stone-100 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={outfit.outerwear.image_url} alt="outerwear" className="w-full h-full object-cover" />
              </div>
              <p className="text-[10px] text-stone-500 mt-1 text-center">{t("outfit.outerwear")}</p>
            </div>
          )}
          {outfit.accessory && (
            <div className="w-20">
              <div className="aspect-square bg-stone-100 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={outfit.accessory.image_url} alt="accessory" className="w-full h-full object-cover" />
              </div>
              <p className="text-[10px] text-stone-500 mt-1 text-center">{t("outfit.accessory")}</p>
            </div>
          )}
        </div>
      )}

      <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 mb-4">
        <p className="text-sm text-stone-700">
          <span className="text-stone-500">{t("outfit.reasonLabel")} </span>
          {outfit.reason}
        </p>
        {outfit.weather_snapshot && (
          <p className="text-xs text-stone-500 mt-1">
            {Math.round(outfit.weather_snapshot.temp)}°
            {outfit.weather_snapshot.city ? ` · ${outfit.weather_snapshot.city}` : ""}
            {outfit.weather_snapshot.isRainy ? ` · ${t("weather.rainy")}` : ""}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        {onAnother && (
          <button
            type="button"
            onClick={onAnother}
            className="flex-1 border border-stone-300 hover:bg-stone-50 text-stone-700 px-4 py-2 rounded-lg text-sm font-medium"
          >
            {t("outfit.another")}
          </button>
        )}
        {onSave && (
          <button
            type="button"
            onClick={onSave}
            disabled={saving || saved}
            className="flex-1 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
          >
            {saved ? t("outfit.saved") : saving ? t("outfit.saving") : t("outfit.save")}
          </button>
        )}
      </div>
    </div>
  );
}