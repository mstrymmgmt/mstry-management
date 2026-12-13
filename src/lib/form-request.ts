import { createHmac, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

export function rejectInvalidForm(request: Request) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== new URL(request.url).origin)) {
    return NextResponse.json({ error: "Please submit the form from this website." }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: "Please use the website form." }, { status: 415 });
  }
  return null;
}

export async function boundedPayload(request: Request, maxBytes = 8192) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0, body = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maxBytes) return null;
      body += decoder.decode(chunk.value, { stream: true });
    }
    const data: unknown = JSON.parse(body + decoder.decode());
    return data && typeof data === "object" && !Array.isArray(data) ? data as Record<string, unknown> : null;
  } catch {
    return null;
  } finally {
    await reader.cancel().catch(() => {});
  }
}

// The key and counters live only in this process. No address is retained in the map.
const secret = randomBytes(32);
const attempts = new Map<string, number[]>();
const interval = 600_000;
let sweepAt = 0;
export function rateLimited(request: Request) {
  const now = Date.now();
  if (sweepAt <= now || attempts.size >= 2048) {
    for (const [key, group] of attempts) {
      if (group[group.length - 1] <= now - interval) attempts.delete(key);
    }
    sweepAt = now + 60_000;
  }
  const raw = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
  const key = createHmac("sha256", secret).update(new URL(request.url).pathname + ":" + raw.split(",")[0].trim().slice(0, 64)).digest("hex");
  if (attempts.size >= 2048 && !attempts.has(key)) return true;
  const recent = (attempts.get(key) ?? []).filter(time => time > now - interval);
  if (recent.length >= 4) return true;
  recent.push(now);
  attempts.set(key, recent);
  return false;
}
