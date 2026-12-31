import sharp from "sharp";

const OLLAMA_BASE = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen3.5:9b";

export async function ollamaChat({
  messages,
  images,
  format,
  options,
  timeoutMs = 120000,
}: {
  messages: { role: string; content: string }[];
  images?: string[];
  format?: "json";
  options?: Record<string, unknown>;
  timeoutMs?: number;
}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const body: any = {
      model: OLLAMA_MODEL,
      messages: images
        ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, images } : m))
        : messages,
      stream: false,
      options: { temperature: 0.2, num_ctx: 8192, ...options },
    };
    if (format) body.format = format;

    const res = await fetch(`${OLLAMA_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Ollama HTTP ${res.status}: ${text}`);
    }
    const data = await res.json();
    return { content: data?.message?.content ?? "", raw: data };
  } finally {
    clearTimeout(timer);
  }
}

export async function imageUrlToBase64(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status}`);
  const arrayBuffer = await res.arrayBuffer();
  const input = Buffer.from(arrayBuffer);
  const output = await sharp(input)
    .rotate()
    .resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer();
  return output.toString("base64");
}

export function extractJson(text: string): any {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Invalid JSON from AI");
  }
}