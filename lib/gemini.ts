import "server-only";

type Part = { text: string } | { inline_data: { mime_type: string; data: string } };
type Msg = { role: "user" | "model"; parts: Part[] };
export class AiError extends Error {}

export async function gemini(system: string, contents: Msg[], json = false): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new AiError("AI is temporarily unavailable. Please try again shortly.");
  const models = [...new Set([process.env.GEMINI_MODEL || "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"])];
  let res: Response | undefined;
  for (const model of models) {
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST", signal: AbortSignal.timeout(30_000),
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: json ? { responseMimeType: "application/json" } : {} }),
    });
  } catch { res = undefined; continue; }
  if (res.ok || ![404, 429, 500, 503].includes(res.status)) break; // otherwise try the fallback model
  }
  if (!res) throw new AiError("The AI service did not respond. Please try again.");
  if (!res.ok) throw new AiError(res.status === 429 ? "The AI service is busy. Please try again shortly." : "The AI request failed. Please try again.");
  const body = await res.json();
  const text: string = body.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  if (!text) throw new AiError("The AI returned no answer. Please rephrase and try again.");
  return text;
}
export async function geminiJson<T>(system: string, prompt: string): Promise<T> {
  const text = await gemini(system, [{ role: "user", parts: [{ text: prompt }] }], true);
  try { return JSON.parse(text.replace(/^```json|```$/g, "")) as T; } catch { throw new AiError("The AI answer could not be read. Please try again."); }
}
