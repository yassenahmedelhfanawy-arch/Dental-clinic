"use client";

import { AvailabilitySlot } from "@/types";
import { cn, formatDateShort } from "@/lib/utils";
import { CalendarX2 } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

export function DateStep({
  slots,
  loading,
  selectedDate,
  onSelect,
}: {
  slots: AvailabilitySlot[];
  loading: boolean;
  selectedDate?: string;
  onSelect: (date: string, day: string) => void;
}) {
  if (loading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-24 shrink-0" />
        ))}
      </div>
    );
  }

  const byDate = new Map<string, AvailabilitySlot[]>();
  slots.forEach((s) => {
    const arr = byDate.get(s.date) ?? [];
    arr.push(s);
    byDate.set(s.date, arr);
  });
  const dates = Array.from(byDate.entries()).sort(([a], [b]) => a.localeCompare(b));

  if (dates.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-ink/15 py-12 text-center">
        <CalendarX2 className="h-6 w-6 text-ink-soft" />
        <p className="font-body text-sm font-semibold text-ink">No available slots</p>
        <p className="max-w-xs font-body text-sm text-ink-soft">
          This doctor has no open availability right now. Try a different doctor or check back soon.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        Choose a date
      </h2>
      <p className="mt-1 font-body text-sm text-ink-soft">
        Availability shown is real-time for your selected doctor.
      </p>
      <div className="scroll-rail mt-6 flex gap-3 overflow-x-auto pb-2">
        {dates.map(([date, daySlots]) => {
          const hasOpen = daySlots.some((s) => !s.isBooked);
          const active = date === selectedDate;
          return (
            <button
              key={date}
              type="button"
              disabled={!hasOpen}
              onClick={() => onSelect(date, daySlots[0].day)}
              className={cn(
                "flex w-24 shrink-0 flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-center transition",
                !hasOpen && "cursor-not-allowed opacity-40",
                active
                  ? "border-clinic bg-clinic text-white"
                  : "border-ink/10 bg-white hover:border-clinic-light hover:bg-clinic-light/30"
              )}
            >
              <span className={cn("font-mono text-[11px] uppercase", active ? "text-white/80" : "text-ink-soft")}>
                {daySlots[0].day.slice(0, 3)}
              </span>
              <span className="font-display text-base font-semibold">
                {formatDateShort(date)}
              </span>
              <span className={cn("font-mono text-[10px]", active ? "text-white/70" : "text-ink-soft/70")}>
                {hasOpen ? `${daySlots.filter((s) => !s.isBooked).length} open` : "full"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
