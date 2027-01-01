"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";
import { OccasionPicker } from "@/components/occasion-picker";
import { WeatherCard } from "@/components/weather-card";
import { OutfitPreview, type GeneratedOutfit } from "@/components/outfit-preview";
import type { Weather } from "@/lib/weather";

export function StyleMeClient() {
  const supabase = createClient();
  const router = useRouter();
  const { t, locale } = useLocale();

  const [occasion, setOccasion] = useState<string>("work");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [generating, setGenerating] = useState(false);
  const [outfit, setOutfit] = useState<GeneratedOutfit | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  const [itemCount, setItemCount] = useState<number>(-1);
  const seenIdsRef = useRef<string[]>([]);
  const geoRef = useRef<boolean>(false);

  useEffect(() => {
    (async () => {
      const { count } = await supabase
        .from("items")
        .select("*", { count: "exact", head: true })
        .eq("status", "confirmed");
      setItemCount(count ?? 0);
    })();

    if (geoRef.current) return;
    geoRef.current = true;

    if (!navigator.geolocation) {
      setWeatherLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `/api/weather?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
          );
          if (res.ok) setWeather(await res.json());
          else setWeatherError("weather_unavailable");
        } catch {
          setWeatherError("network");
        } finally {
          setWeatherLoading(false);
        }
      },
      () => setWeatherLoading(false),
      { timeout: 8000 }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCityChange(city: string) {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (res.ok) setWeather(await res.json());
      else {
        const data = await res.json().catch(() => ({}));
        setWeatherError(data.error === "city_not_found" ? "city_not_found" : "fetch_failed");
      }
    } catch {
      setWeatherError("network");
    } finally {
      setWeatherLoading(false);
    }
  }

  function handleNoWeather() {
    setWeather(null);
    setWeatherError(null);
  }

  async function generate(accumulateExclude: boolean = false) {
    if (!occasion) return;
    setGenerating(true);
    setErrorMsg(null);
    setSavedId(null);
    try {
      const exclude = accumulateExclude ? seenIdsRef.current : [];
      const res = await fetch("/api/generate-outfit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ occasion, weather, excludeItemIds: exclude }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.error === "not_enough_items") {
          setErrorMsg(t("style.notEnough"));
        } else if (data.error === "missing_category") {
          const labels: Record<string, string> = {
            top: t("type.top"),
            bottom: t("type.bottom"),
            shoes: t("type.shoes"),
          };
          const list = (data.missing || []).map((m: string) => labels[m] || m).join(", ");
          setErrorMsg(t("style.missingCategory", { list }));
        } else if (data.error === "invalid_pick") {
          setErrorMsg(t("style.invalidPick"));
        } else if (data.error === "rate_limited") {
          setErrorMsg(t("style.rateLimited"));
        } else {
          setErrorMsg(t("style.errorGeneric"));
        }
        return;
      }

      const data: GeneratedOutfit = await res.json();
      setOutfit(data);
      const newIds = [
        data.top.id,
        data.bottom.id,
        data.shoes.id,
        ...(data.outerwear ? [data.outerwear.id] : []),
        ...(data.accessory ? [data.accessory.id] : []),
      ];
      seenIdsRef.current = Array.from(new Set([...seenIdsRef.current, ...newIds]));
    } catch {
      setErrorMsg(t("style.connectionError"));
    } finally {
      setGenerating(false);
    }
  }

  async function handleSave() {
    if (!outfit || savedId) return;
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("unauthorized");

      const { data: created, error: outfitErr } = await supabase
        .from("outfits")
        .insert({
          user_id: user.id,
          occasion,
          weather_snapshot: outfit.weather_snapshot,
          reason: outfit.reason,
          visibility: "private",
        })
        .select()
        .single();
      if (outfitErr) throw outfitErr;

      const rows: { outfit_id: string; item_id: string; role: string }[] = [
        { outfit_id: created.id, item_id: outfit.top.id, role: "top" },
        { outfit_id: created.id, item_id: outfit.bottom.id, role: "bottom" },
        { outfit_id: created.id, item_id: outfit.shoes.id, role: "shoes" },
      ];
      if (outfit.outerwear)
        rows.push({ outfit_id: created.id, item_id: outfit.outerwear.id, role: "outerwear" });
      if (outfit.accessory)
        rows.push({ outfit_id: created.id, item_id: outfit.accessory.id, role: "accessory" });

      const { error: itemsErr } = await supabase.from("outfit_items").insert(rows);
      if (itemsErr) throw itemsErr;

      setSavedId(created.id);
      setTimeout(() => router.push(`/outfits/${created.id}`), 800);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : t("style.saveFailed");
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  }

  if (itemCount !== -1 && itemCount < 3) {
    return (
      <div dir={locale === "ar" ? "rtl" : "ltr"}>
        <h1 className="text-2xl font-bold text-stone-900 mb-1">{t("style.title")}</h1>
        <p className="text-sm text-stone-500 mb-6">{t("style.needMoreDesc")}</p>
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
          <div className="text-4xl mb-3">👕</div>
          <h2 className="text-lg font-semibold text-stone-900">{t("style.needMoreTitle")}</h2>
          <p className="text-stone-500 mt-1 mb-5">{t("style.needMoreCount", { count: itemCount })}</p>
          <Link
            href="/upload"
            className="inline-block bg-teal-700 hover:bg-teal-800 text-white px-6 py-2.5 rounded-lg font-medium"
          >
            {t("style.uploadMore")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto" dir={locale === "ar" ? "rtl" : "ltr"}>
      <h1 className="text-2xl font-bold text-stone-900 mb-1">{t("style.title")}</h1>
      <p className="text-sm text-stone-500 mb-6">{t("style.subtitle")}</p>

      <div className="bg-white border border-stone-200 rounded-2xl p-5 mb-4">
        <div className="mb-4">
          <label className="block text-sm font-medium text-stone-700 mb-2">{t("style.occasionLabel")}</label>
          <OccasionPicker value={occasion} onChange={setOccasion} />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">{t("style.weatherLabel")}</label>
          <WeatherCard
            weather={weather}
            loading={weatherLoading}
            error={weatherError}
            onCityChange={handleCityChange}
            onUseNoWeather={handleNoWeather}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => generate(false)}
        disabled={generating || !occasion}
        className="w-full bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-medium mb-4"
      >
        {generating ? t("style.generating") : t("style.generate")}
      </button>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{errorMsg}</div>
      )}

      {generating && !outfit && (
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <div className="grid grid-cols-3 gap-3 mb-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-square bg-stone-100 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="h-12 bg-stone-100 rounded-xl animate-pulse" />
        </div>
      )}

      {outfit && !generating && (
        <OutfitPreview
          outfit={outfit}
          onAnother={() => generate(true)}
          onSave={handleSave}
          saving={saving}
          saved={!!savedId}
        />
      )}

      {outfit && generating && (
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <div className="grid grid-cols-3 gap-3 mb-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-square bg-stone-100 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="h-12 bg-stone-100 rounded-xl animate-pulse" />
        </div>
      )}
    </div>
  );
}