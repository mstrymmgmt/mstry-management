import type { AvailabilitySlot, BookingRecord } from "./types";

export type BookingConfirmation = Pick<BookingRecord,
  "id" | "status" | "selectedDate" | "selectedTime" | "timezone" | "startUtc" |
  "endUtc" | "durationMinutes" | "meetingStatus" | "emailStatus"
>;

const unknownStatus = "We could not confirm the result. Please contact the booking team before trying again.";

export async function submitBooking(payload: object): Promise<{ booking: BookingConfirmation } | { error: string }> {
  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (response.status === 409) return { error: "This time is no longer available. Please choose another time." };
    if (response.status === 429) return { error: "Please wait a few minutes before trying again." };
    if (!response.headers.get("content-type")?.includes("application/json")) return { error: unknownStatus };
    const result = await response.json();
    if (response.status === 400 && typeof result?.error === "string") return { error: result.error };
    const booking = result?.booking;
    if (!response.ok || !result?.ok || !booking?.id || booking.status !== "Confirmed" ||
        !Number.isFinite(Date.parse(booking.startUtc)) || !Number.isFinite(Date.parse(booking.endUtc))) {
      return { error: unknownStatus };
    }
    return { booking };
  } catch {
    return { error: unknownStatus };
  }
}

// The POST is authoritative even if the follow-up availability read is stale or offline.
export async function refreshSlots(timezone: string, confirmedStart: string,
  update: (fn: (current: AvailabilitySlot[]) => AvailabilitySlot[]) => void) {
  const markBusy = (slots: AvailabilitySlot[]) => slots.map(slot =>
    slot.startUtc === confirmedStart ? { ...slot, available: false } : slot);
  update(markBusy);
  try {
    const response = await fetch(`/api/availability?timezone=${encodeURIComponent(timezone)}&days=30`, { cache: "no-store" });
    if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) return;
    const data = await response.json();
    if (Array.isArray(data?.slots) && data.slots.every((s: AvailabilitySlot) => typeof s?.startUtc === "string")) {
      const refreshed = markBusy(data.slots);
      update(() => refreshed);
    }
  } catch {
    // Keep the confirmed time unavailable in the last good calendar.
  }
}
