import { boundedPayload, rateLimited } from "@/lib/form-request";
import { NextResponse } from "next/server";
import { applicationPrivacyVersion, validateApplication, valuesOf } from "@/lib/client-application/model";
import { applicationDeliveryConfig, applicationMailbox } from "@/lib/client-application/config";

export const runtime = "nodejs";
const unavailable = "Applications are temporarily unavailable. Please try again later or contact MSTRY.";
const response = (body: object, status: number) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const delivery = applicationDeliveryConfig();
  if (!delivery) return response({ error: unavailable }, 503);
  const origin = process.env.APPLICATION_ORIGIN ?? "https://www.themstry.com";
  if (request.headers.get("origin") !== origin || request.headers.get("sec-fetch-site") === "cross-site") {
    return response({ error: "This request is not permitted." }, 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return response({ error: "Please submit the application form." }, 415);
  }
  const payload = await boundedPayload(request);
  if (!payload || payload.op !== "apply" || payload.trap || payload.privacyVersion !== applicationPrivacyVersion ||
      typeof payload.key !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.key)) {
    return response({ error: "Please review the form and try again." }, 400);
  }
  const { fields, errors } = validateApplication(payload.application);
  if (Object.keys(errors).length) return response({ error: "Please check the highlighted fields.", fields: errors }, 422);
  const { key, sender } = delivery;
  if (rateLimited(request)) return response({ error: "Too many requests. Please try again later." }, 429);
  const reference = "MS-" + payload.key.toUpperCase();
  const text = [
    "New MSTRY client application", `Reference: ${reference}`, `Applicant type: ${fields.applicantType}`,
    `Areas of interest: ${fields.areas.join(", ")}`, `Name: ${fields.fullName}`, `Email: ${fields.email}`,
    `Telephone: ${fields.telephone}`, `Country: ${fields.country}`, `Organisation: ${fields.organisation || "Not provided"}`,
    "Objective:", fields.objectives, `Application notice acknowledged: ${applicationPrivacyVersion}`
  ].join("\n");
  try {
    const provider = await fetch("https://api.resend.com/emails", {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(8_000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json",
        "Idempotency-Key": `client-application/${payload.key}` },
      body: JSON.stringify({ from: sender, to: [applicationMailbox], reply_to: fields.email, subject: "New MSTRY client application", text })
    });
    if (!provider.ok || !provider.headers.get("content-type")?.includes("application/json")) return response({ error: unavailable }, 502);
    const accepted = valuesOf(await provider.json());
    if (typeof accepted.id !== "string" || !accepted.id) return response({ error: unavailable }, 502);
    return response({ reference }, 201);
  } catch {
    return response({ error: "We could not confirm receipt. Please try again." }, 502);
  }
}
