import { generateAvailability } from "@/data/availability";
import { AvailabilitySlot } from "@/types";
import { delay } from "@/lib/delay";

// Cached per server process so every request sees the same generated
// calendar instead of a fresh random set each time.
let cachedSlots: AvailabilitySlot[] | null = null;

function allSlots(): AvailabilitySlot[] {
  if (!cachedSlots) cachedSlots = generateAvailability();
  return cachedSlots;
}

export async function getDoctorAvailability(
  doctorId: string,
  date?: string
): Promise<AvailabilitySlot[]> {
  await delay();
  return allSlots().filter(
    (s) => s.doctorId === doctorId && (date ? s.date === date : true)
  );
}

export async function getAvailableDatesForDoctor(
  doctorId: string
): Promise<string[]> {
  await delay(200);
  const dates = allSlots()
    .filter((s) => s.doctorId === doctorId && !s.isBooked)
    .map((s) => s.date);
  return Array.from(new Set(dates)).sort();
}

export function markSlotBooked(doctorId: string, date: string, time: string) {
  const slot = allSlots().find(
    (s) => s.doctorId === doctorId && s.date === date && s.time === time
  );
  if (slot) slot.isBooked = true;
  return slot;
}
