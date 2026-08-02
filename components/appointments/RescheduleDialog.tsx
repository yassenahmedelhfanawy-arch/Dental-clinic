"use client";

import { useEffect, useState } from "react";
import { AvailabilitySlot } from "@/types";
import { DateStep } from "@/components/booking/DateStep";
import { TimeStep } from "@/components/booking/TimeStep";
import { Button } from "@/components/ui/Button";
import { X } from "lucide-react";

export function RescheduleDialog({
  open,
  doctorId,
  onClose,
  onConfirm,
  loading,
}: {
  open: boolean;
  doctorId: string;
  onClose: () => void;
  onConfirm: (date: string, time: string) => void;
  loading: boolean;
}) {
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [date, setDate] = useState<string | undefined>(undefined);
  const [time, setTime] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    setLoadingSlots(true);
    fetch(`/api/doctors/${doctorId}/availability`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setSlots(json.data);
      })
      .finally(() => setLoadingSlots(false));
  }, [open, doctorId]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/40 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-lg animate-pop overflow-y-auto rounded-2xl bg-white p-6 shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">Reschedule appointment</h2>
          <button aria-label="Close" onClick={onClose}>
            <X className="h-5 w-5 text-ink-soft" />
          </button>
        </div>

        <DateStep
          slots={slots}
          loading={loadingSlots}
          selectedDate={date}
          onSelect={(d) => {
            setDate(d);
            setTime(undefined);
          }}
        />

        {date && (
          <div className="mt-6">
            <TimeStep slots={slots} selectedDate={date} selectedTime={time} onSelect={setTime} />
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            disabled={!date || !time}
            loading={loading}
            onClick={() => date && time && onConfirm(date, time)}
          >
            Confirm New Time
          </Button>
        </div>
      </div>
    </div>
  );
}
