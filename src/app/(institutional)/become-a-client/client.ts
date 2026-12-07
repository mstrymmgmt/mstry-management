import type { Errors } from "@/lib/client-application/model";

export class RequestError extends Error {
  constructor(message: string, readonly fields: Errors = {}) { super(message); }
}

export async function admissionRequest<T>(payload: object): Promise<T> {
  const response = await fetch("/api/client-applications", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload), redirect: "error", signal: AbortSignal.timeout(15_000)
  });
  const fallback = "We could not confirm receipt. Please try again.";
  if (!response.headers.get("content-type")?.includes("application/json")) throw new RequestError(fallback);
  const result = await response.json();
  if (!response.ok) throw new RequestError(typeof result.error === "string" ? result.error : fallback, result.fields);
  if (typeof result.reference !== "string") throw new RequestError(fallback);
  return result as T;
}
