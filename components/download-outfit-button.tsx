"use client";

import type { WardrobeItem } from "@/lib/wardrobe-filters";
import type { Weather } from "@/lib/weather";

async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

export function DownloadOutfitButton({
  top,
  bottom,
  shoes,
  reason,
  weather,
  occasion,
}: {
  top: WardrobeItem;
  bottom: WardrobeItem;
  shoes: WardrobeItem;
  reason: string;
  weather: Weather | null;
  occasion: string;
}) {
  async function handleDownload() {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 1200, 900);

      const items = [top, bottom, shoes];
      const size = 300;
      const gap = 40;
      const totalW = size * 3 + gap * 2;
      const startX = (1200 - totalW) / 2;

      for (let i = 0; i < items.length; i++) {
        try {
          const img = await loadImage(items[i].image_url);
          const x = startX + i * (size + gap);
          const y = 100;
          ctx.fillStyle = "#f5f5f4";
          ctx.fillRect(x, y, size, size);
          ctx.drawImage(img, x, y, size, size);
        } catch {}
      }

      ctx.fillStyle = "#1c1917";
      ctx.font = "bold 28px system-ui, sans-serif";
      ctx.textAlign = "center";
      const reasonText = reason.length > 60 ? reason.slice(0, 60) + "…" : reason;
      ctx.fillText(reasonText, 600, 500);

      if (weather) {
        ctx.font = "20px system-ui, sans-serif";
        ctx.fillStyle = "#78716c";
        const wt = `${Math.round(weather.temp)}°${weather.city ? " · " + weather.city : ""}${weather.isRainy ? " · ممطر" : ""}`;
        ctx.fillText(wt, 600, 545);
      }

      ctx.font = "bold 32px system-ui, sans-serif";
      ctx.fillStyle = "#0F766E";
      ctx.textAlign = "right";
      ctx.fillText("خزانتي", 1150, 60);

      ctx.font = "16px system-ui, sans-serif";
      ctx.fillStyle = "#78716c";
      ctx.textAlign = "left";
      ctx.fillText(occasion || "", 50, 60);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `outfit-${occasion || "style"}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    } catch {
      alert("تعذّر إنشاء الصورة");
    }
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 px-4 py-2 rounded-lg text-sm font-medium"
    >
      تنزيل صورة
    </button>
  );
}