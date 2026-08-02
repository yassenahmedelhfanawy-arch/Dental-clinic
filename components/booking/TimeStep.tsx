"use client";

import { AvailabilitySlot } from "@/types";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function TimeStep({
  slots,
  selectedDate,
  selectedTime,
  onSelect,
}: {
  slots: AvailabilitySlot[];
  selectedDate?: string;
  selectedTime?: string;
  onSelect: (time: string) => void;
}) {
  const dayTimes = slots.filter((s) => s.date === selectedDate);

  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        Choose a time
      </h2>
      <p className="mt-1 font-body text-sm text-ink-soft">
        {dayTimes[0]
          ? `Available times for ${dayTimes[0].day}, ${selectedDate}`
          : "Select a date first."}
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {dayTimes.map((slot) => {
          const active = slot.time === selectedTime;
          return (
            <button
              key={slot.id}
              type="button"
              disabled={slot.isBooked}
              onClick={() => onSelect(slot.time)}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 font-mono text-sm transition",
                slot.isBooked && "cursor-not-allowed border-ink/5 bg-porcelain-alt text-ink-soft/40 line-through",
                !slot.isBooked && active && "border-clinic bg-clinic text-white",
                !slot.isBooked &&
                  !active &&
                  "border-ink/10 bg-white text-ink hover:border-clinic-light hover:bg-clinic-light/30"
              )}
            >
              {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              {slot.time}
            </button>
          );
        })}
      </div>
    </div>
  );
}
