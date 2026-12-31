"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ShareSheet } from "@/components/share-sheet";
import { DownloadOutfitButton } from "@/components/download-outfit-button";
import type { WardrobeItem } from "@/lib/wardrobe-filters";
import type { Weather } from "@/lib/weather";

const SLOT_AR: Record<string, string> = {
  top: "علوية",
  bottom: "سفلية",
  shoes: "حذاء",
  outerwear: "طبقة خارجية",
  accessory: "إكسسوار",
};

const RATING_REASONS = ["ألوان", "مناسبة", "طقس", "ستايل"];

export function OutfitDetailClient({
  outfit,
  slots,
  activeShareLink,
  initialFeedback,
  allItems,
}: {
  outfit: {
    id: string;
    occasion: string;
    reason: string;
    weather_snapshot: Weather | null;
    created_at: string;
  };
  slots: Record<string, WardrobeItem | undefined>;
  activeShareLink: { id: string; token: string } | null;
  initialFeedback: { rating: number; reason: string | null } | null;
  allItems: WardrobeItem[];
}) {
  const router = useRouter();
  const supabase = createClient();

  const [editSlot, setEditSlot] = useState<string | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [rating, setRating] = useState<number>(initialFeedback?.rating ?? 0);
  const [ratingReason, setRatingReason] = useState<string>(initialFeedback?.reason || "");

  const mainSlots: ("top" | "bottom" | "shoes")[] = ["top", "bottom", "shoes"];
  const extraSlots: ("outerwear" | "accessory")[] = ["outerwear", "accessory"];

  async function swapItem(role: string, newItem: WardrobeItem) {
    setSavingEdit(true);
    try {
      const existingId = slots[role]?.id;
      if (existingId) {
        const { error } = await supabase
          .from("outfit_items")
          .update({ item_id: newItem.id })
          .eq("outfit_id", outfit.id)
          .eq("item_id", existingId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("outfit_items")
          .insert({ outfit_id: outfit.id, item_id: newItem.id, role });
        if (error) throw error;
      }
      setEditSlot(null);
      router.refresh();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "فشل التعديل");
    } finally {
      setSavingEdit(false);
    }
  }

  async function deleteOutfit() {
    if (!confirm("حذف هذا التنسيق نهائيًا؟")) return;
    setDeleting(true);
    const { error } = await supabase.from("outfits").delete().eq("id", outfit.id);
    if (error) {
      alert("فشل الحذف");
      setDeleting(false);
      return;
    }
    router.push("/wardrobe");
  }

  async function saveRating(newRating: number) {
    setRating(newRating);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("feedback").upsert(
      {
        user_id: user.id,
        outfit_id: outfit.id,
        rating: newRating,
        reason: ratingReason || null,
      },
      { onConflict: "user_id,outfit_id" }
    );
  }

  async function saveRatingReason() {
    if (!rating) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("feedback").upsert(
      {
        user_id: user.id,
        outfit_id: outfit.id,
        rating,
        reason: ratingReason || null,
      },
      { onConflict: "user_id,outfit_id" }
    );
  }

  const pickerItems = editSlot
    ? allItems.filter((i) => i.type === editSlot)
    : [];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            تنسيق {outfit.occasion}
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            {new Date(outfit.created_at).toLocaleDateString("ar-EG")}
          </p>
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <div className="grid grid-cols-3 gap-3 mb-3">
          {mainSlots.map((role) => {
            const item = slots[role];
            return (
              <div key={role}>
                <div className="aspect-square bg-stone-100 rounded-xl overflow-hidden mb-1">
                  {item && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={item.image_url} alt={role} className="w-full h-full object-cover" />
                  )}
                </div>
                <p className="text-xs text-stone-500 text-center mb-1">{SLOT_AR[role]}</p>
                <button
                  type="button"
                  onClick={() => setEditSlot(role)}
                  className="w-full text-xs text-teal-700 hover:underline"
                >
                  تبديل
                </button>
              </div>
            );
          })}
        </div>

        {extraSlots.some((r) => slots[r]) && (
          <div className="flex gap-3 justify-center mb-3">
            {extraSlots.map((role) => {
              const item = slots[role];
              if (!item) return null;
              return (
                <div key={role} className="w-20">
                  <div className="aspect-square bg-stone-100 rounded-lg overflow-hidden mb-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image_url} alt={role} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-[10px] text-stone-500 text-center mb-1">{SLOT_AR[role]}</p>
                  <button
                    type="button"
                    onClick={() => setEditSlot(role)}
                    className="w-full text-[10px] text-teal-700 hover:underline"
                  >
                    تبديل
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 mb-3">
          <p className="text-sm text-stone-700">
            <span className="text-stone-500">السبب: </span>
            {outfit.reason}
          </p>
          {outfit.weather_snapshot && (
            <p className="text-xs text-stone-500 mt-1">
              {Math.round(outfit.weather_snapshot.temp)}°
              {outfit.weather_snapshot.city ? ` · ${outfit.weather_snapshot.city}` : ""}
              {outfit.weather_snapshot.isRainy ? " · ممطر" : ""}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          {slots.top && slots.bottom && slots.shoes && (
            <DownloadOutfitButton
              top={slots.top}
              bottom={slots.bottom}
              shoes={slots.shoes}
              reason={outfit.reason}
              weather={outfit.weather_snapshot}
              occasion={outfit.occasion}
            />
          )}
          <ShareSheet outfitId={outfit.id} initialLink={activeShareLink} />
        </div>
      </div>

      {/* Rating */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 mb-4">
        <p className="text-sm font-medium text-stone-700 mb-2">تقييم التنسيق</p>
        <div className="flex gap-2 mb-3">
          <button
            type="button"
            onClick={() => saveRating(1)}
            className={`px-4 py-2 rounded-lg border text-sm ${
              rating === 1
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-stone-600 border-stone-300"
            }`}
          >
            👍 أعجبني
          </button>
          <button
            type="button"
            onClick={() => saveRating(-1)}
            className={`px-4 py-2 rounded-lg border text-sm ${
              rating === -1
                ? "bg-red-600 text-white border-red-600"
                : "bg-white text-stone-600 border-stone-300"
            }`}
          >
            👎 لم يعجبني
          </button>
        </div>
        {rating !== 0 && (
          <>
            <div className="flex gap-2 flex-wrap mb-2">
              {RATING_REASONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRatingReason(ratingReason === r ? "" : r)}
                  className={`px-3 py-1 rounded-full text-xs border ${
                    ratingReason === r
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-white text-stone-600 border-stone-300"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={saveRatingReason}
              className="text-xs text-teal-700 hover:underline"
            >
              حفظ السبب
            </button>
          </>
        )}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          disabled={deleting}
          onClick={deleteOutfit}
          className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium border border-red-200"
        >
          {deleting ? "جارٍ الحذف..." : "حذف التنسيق"}
        </button>
      </div>

      {/* Slot picker modal */}
      {editSlot && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-auto p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold">اختر بديلًا ({SLOT_AR[editSlot]})</h3>
              <button onClick={() => setEditSlot(null)} className="text-stone-400">✕</button>
            </div>
            {pickerItems.length === 0 ? (
              <p className="text-sm text-stone-500">لا توجد قطع من نفس النوع في خزانتك.</p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {pickerItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    disabled={savingEdit}
                    onClick={() => swapItem(editSlot, item)}
                    className="bg-white border border-stone-200 rounded-lg overflow-hidden hover:border-teal-600"
                  >
                    <div className="aspect-square bg-stone-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image_url} alt={item.type} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-xs p-1 text-stone-600">{item.color || "—"}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}