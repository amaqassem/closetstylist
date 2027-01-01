"use client";

import { useState } from "react";
import { useLocale } from "@/components/locale-provider";
import type { Weather } from "@/lib/weather";

const ICONS: Record<string, string> = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Fog: "🌫️",
};

export function WeatherCard({
  weather,
  loading,
  error,
  onCityChange,
  onUseNoWeather,
}: {
  weather: Weather | null;
  loading: boolean;
  error: string | null;
  onCityChange: (city: string) => void;
  onUseNoWeather: () => void;
}) {
  const { t } = useLocale();
  const [changing, setChanging] = useState(false);
  const [city, setCity] = useState("");

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-4">
      {loading && (
        <div className="flex items-center gap-2 text-stone-500 text-sm">
          <div className="w-4 h-4 border-2 border-stone-300 border-t-teal-600 rounded-full animate-spin" />
          {t("weather.loading")}
        </div>
      )}

      {!loading && weather && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{ICONS[weather.condition] || "🌤️"}</div>
            <div>
              <div className="text-lg font-semibold text-stone-900">
                {Math.round(weather.temp)}°{weather.city ? ` · ${weather.city}` : ""}
              </div>
              <div className="text-xs text-stone-500">
                {weather.description || weather.condition}
                {weather.isRainy ? ` · ${t("weather.rainy")}` : ""}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setChanging((v) => !v)}
            className="text-sm text-teal-700 hover:underline"
          >
            {t("weather.changeCity")}
          </button>
        </div>
      )}

      {!loading && !weather && (
        <div className="text-sm text-stone-500">
          {error ? t("weather.errorPrefix", { err: error }) : t("weather.noWeather")}
          <button
            type="button"
            onClick={() => setChanging((v) => !v)}
            className="text-teal-700 hover:underline ms-2"
          >
            {t("weather.chooseCity")}
          </button>
        </div>
      )}

      {changing && (
        <div className="mt-3 flex gap-2">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t("weather.cityPlaceholder")}
            className="flex-1 border border-stone-300 rounded-lg px-3 py-1.5 text-sm"
          />
          <button
            type="button"
            onClick={() => {
              if (city.trim()) {
                onCityChange(city.trim());
                setChanging(false);
                setCity("");
              }
            }}
            className="bg-teal-700 hover:bg-teal-800 text-white px-3 py-1.5 rounded-lg text-sm"
          >
            {t("weather.update")}
          </button>
        </div>
      )}

      <div className="mt-3">
        <button
          type="button"
          onClick={onUseNoWeather}
          className="text-xs text-stone-500 hover:underline"
        >
          {t("weather.noWeatherBtn")}
        </button>
      </div>
    </div>
  );
}