import Link from "next/link";
import { AvailabilitySlot } from "@/types";
import { formatDateShort } from "@/lib/utils";
import { CalendarX2 } from "lucide-react";

export function AvailabilityPreview({
  doctorId,
  slots,
}: {
  doctorId: string;
  slots: AvailabilitySlot[];
}) {
  const byDate = new Map<string, AvailabilitySlot[]>();
  slots.forEach((slot) => {
    const existing = byDate.get(slot.date) ?? [];
    existing.push(slot);
    byDate.set(slot.date, existing);
  });

  const days = Array.from(byDate.entries()).slice(0, 4);

  if (days.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-ink/15 py-10 text-center">
        <CalendarX2 className="h-6 w-6 text-ink-soft" />
        <p className="font-body text-sm text-ink-soft">
          No upcoming availability right now. Check back soon or contact the clinic directly.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {days.map(([date, daySlots]) => (
        <div key={date} className="rounded-2xl border border-ink/10 bg-white p-4">
          <p className="font-body text-sm font-semibold text-ink">{daySlots[0].day}</p>
          <p className="font-mono text-xs text-ink-soft">{formatDateShort(date)}</p>
          <div className="mt-3 flex flex-col gap-2">
            {daySlots.map((slot) => (
              <Link
                key={slot.id}
                href={
                  slot.isBooked
                    ? "#"
                    : `/booking?doctorId=${doctorId}&date=${slot.date}&time=${encodeURIComponent(
                        slot.time
                      )}`
                }
                aria-disabled={slot.isBooked}
                className={
                  slot.isBooked
                    ? "pointer-events-none rounded-lg border border-ink/5 bg-porcelain-alt px-3 py-2 text-center font-mono text-xs text-ink-soft/50 line-through"
                    : "rounded-lg border border-clinic-light bg-clinic-light/40 px-3 py-2 text-center font-mono text-xs font-medium text-clinic-dark transition hover:bg-clinic hover:text-white"
                }
              >
                {slot.time}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
