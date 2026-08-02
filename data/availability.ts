import { AvailabilitySlot, DayOfWeek } from "@/types";
import { doctors } from "./doctors";

const DAY_NAMES: DayOfWeek[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const TIME_TEMPLATES: string[][] = [
  ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:00 PM"],
  ["10:00 AM", "12:00 PM", "03:00 PM"],
  ["09:30 AM", "11:00 AM", "01:30 PM", "03:30 PM", "05:00 PM"],
  ["08:30 AM", "10:30 AM", "02:30 PM"],
];

function toISODate(d: Date) {
  return d.toISOString().slice(0, 10);
}

// A small deterministic hash so "already booked" slots stay stable across
// server restarts instead of re-randomizing on every request.
function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/**
 * Generates ~2 weeks of availability slots for every doctor, respecting
 * each doctor's availableDays. This intentionally produces well over 100
 * slots so the booking calendar always has realistic depth.
 */
export function generateAvailability(): AvailabilitySlot[] {
  const slots: AvailabilitySlot[] = [];
  const today = new Date();

  for (const doctor of doctors) {
    let dayCursor = 0;
    let daysAdded = 0;
    let offset = 0;

    while (daysAdded < 10 && offset < 21) {
      const date = new Date(today);
      date.setDate(today.getDate() + offset);
      const dayName = DAY_NAMES[date.getDay()];
      offset += 1;

      if (!doctor.availableDays.includes(dayName)) continue;

      const template =
        TIME_TEMPLATES[hash(doctor.id + dayName) % TIME_TEMPLATES.length];
      const isoDate = toISODate(date);

      template.forEach((time, idx) => {
        const slotId = `${doctor.id}-${isoDate}-${idx}`;
        const bookedRoll = hash(slotId) % 5; // ~20% pre-booked for realism
        slots.push({
          id: slotId,
          doctorId: doctor.id,
          date: isoDate,
          day: dayName,
          time,
          isBooked: bookedRoll === 0,
        });
      });

      daysAdded += 1;
      dayCursor += 1;
    }
  }

  return slots;
}
