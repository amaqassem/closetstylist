import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ollamaChat, imageUrlToBase64, extractJson } from "@/lib/ai";

export const runtime = "nodejs";
export const maxDuration = 120;

const rateMap: Map<string, number[]> = (globalThis as any).__classifyRate || new Map();
(globalThis as any).__classifyRate = rateMap;

const SYS_PROMPT = `You are a fashion item classifier. Return STRICT JSON only, no prose, matching:
{
  "type": "top" | "bottom" | "shoes" | "outerwear" | "accessory",
  "color": string (basic English color e.g. white, black, blue, beige),
  "pattern": "solid" | "striped" | "plaid" | "floral" | "other",
  "season": array of "summer" | "winter" | "spring" | "fall",
  "weather_fit": array of "hot" | "mild" | "cold" | "rainy",
  "occasion": array of "work" | "casual" | "formal" | "sport",
  "style": "minimal" | "classic" | "street" | "smart" | "sporty",
  "confidence": number between 0 and 1
}
If the image is not a clothing item, return {"error": "not_clothing"}.
If unsure, lower confidence but still return your best guess.
Return ONLY the JSON object.`;

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    const now = Date.now();
    const arr = (rateMap.get(user.id) || []).filter((t) => now - t < 3600_000);
    if (arr.length >= 20) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    arr.push(now);
    rateMap.set(user.id, arr);

    const { imageUrl } = await req.json();
    if (!imageUrl) return NextResponse.json({ error: "missing imageUrl" }, { status: 400 });

    const base64 = await imageUrlToBase64(imageUrl);
    const call = async (temp: number) => {
      const res = await ollamaChat({
        messages: [
          { role: "system", content: SYS_PROMPT },
          { role: "user", content: "Classify this clothing item." },
        ],
        images: [base64],
        format: "json",
        options: { temperature: temp },
      });
      return extractJson(res.content);
    };

    let parsed: any;
    try { parsed = await call(0.2); } catch { parsed = await call(0); }

    if (parsed?.error === "not_clothing") {
      return NextResponse.json({ error: "not_clothing" }, { status: 200 });
    }

    const out = {
      type: ["top","bottom","shoes","outerwear","accessory"].includes(parsed.type) ? parsed.type : "top",
      color: typeof parsed.color === "string" ? parsed.color : "",
      pattern: parsed.pattern || "solid",
      season: Array.isArray(parsed.season) ? parsed.season : [],
      weather_fit: Array.isArray(parsed.weather_fit) ? parsed.weather_fit : [],
      occasion: Array.isArray(parsed.occasion) ? parsed.occasion : [],
      style: parsed.style || "minimal",
      confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.5,
    };
    return NextResponse.json(out);
  } catch (e: any) {
    console.error("classify error:", e);
    return NextResponse.json({ error: e?.message || "classify_failed" }, { status: 500 });
  }
}