import type { AnalyzeRequest, AnalyzeResponse } from "@/types/analysis";

// Always call the backend directly to avoid Next.js dev-proxy timeouts.
// NEXT_PUBLIC_API_URL must be set in .env.local (e.g. http://localhost:8080).
const API_BASE = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"}/api`;

export async function analyzeRepo(request: AnalyzeRequest): Promise<AnalyzeResponse> {
  let res: Response;

  // 3-minute timeout — clone + LLM can take up to ~2 min on large repos.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3 * 60 * 1000);

  try {
    res = await fetch(`${API_BASE}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: controller.signal,
    });
  } catch (networkErr) {
    if ((networkErr as Error).name === "AbortError") {
      throw new Error("Request timed out after 3 minutes. The repository may be too large — try again.");
    }
    throw new Error(
      `Cannot reach backend at ${API_BASE}. Make sure the Go server is running on port 8080.`
    );
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    const body = await res.text();
    let message = `HTTP ${res.status}`;
    try {
      const json = JSON.parse(body);
      message = json.details || json.error || message;
    } catch {
      if (body) message = body;
    }
    throw new Error(message);
  }

  return res.json() as Promise<AnalyzeResponse>;
}
