import "server-only";

export const applicationMailbox = "onboarding@themstry.com";

export function applicationDeliveryConfig() {
  if (process.env.APPLICATION_INTAKE_ENABLED !== "1" || process.env.APPLICATION_DELIVERY_VERIFIED !== "1") return null;
  const key = process.env.RESEND_API_KEY?.trim();
  const sender = process.env.CONSULTATION_FROM_EMAIL?.trim();
  return key && sender ? { key, sender } : null;
}
