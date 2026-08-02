"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { RescheduleDialog } from "./RescheduleDialog";
import {
  cancelAppointmentRequest,
  rescheduleAppointmentRequest,
} from "@/services/appointmentService";
import { useToast } from "@/hooks/useToast";
import { AppointmentStatus } from "@/types";
import { CalendarClock, XCircle } from "lucide-react";

export function AppointmentActions({
  appointmentId,
  doctorId,
  status,
  compact = false,
}: {
  appointmentId: string;
  doctorId: string;
  status: AppointmentStatus;
  compact?: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  if (status === "CANCELLED" || status === "COMPLETED") {
    return null;
  }

  async function handleCancel() {
    setLoading(true);
    try {
      const result = await cancelAppointmentRequest(appointmentId);
      if (result.success) {
        toast({ title: "Appointment cancelled", variant: "success" });
        setCancelOpen(false);
        router.refresh();
      } else {
        toast({ title: "Couldn't cancel", description: result.error.message, variant: "error" });
      }
    } catch {
      toast({ title: "Something went wrong", variant: "error" });
    } finally {
      setLoading(false);
    }
  }

  async function handleReschedule(date: string, time: string) {
    setLoading(true);
    try {
      const result = await rescheduleAppointmentRequest(appointmentId, date, time);
      if (result.success) {
        toast({ title: "Appointment rescheduled", description: `${date} at ${time}`, variant: "success" });
        setRescheduleOpen(false);
        router.refresh();
      } else {
        toast({ title: "Couldn't reschedule", description: result.error.message, variant: "error" });
      }
    } catch {
      toast({ title: "Something went wrong", variant: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className={compact ? "flex gap-2" : "flex flex-col gap-2.5 sm:flex-row"}>
        <Button
          variant="outline"
          size={compact ? "sm" : "md"}
          onClick={() => setRescheduleOpen(true)}
          className={compact ? "" : "flex-1"}
        >
          <CalendarClock className="h-4 w-4" />
          Reschedule
        </Button>
        <Button
          variant="danger"
          size={compact ? "sm" : "md"}
          onClick={() => setCancelOpen(true)}
          className={compact ? "" : "flex-1"}
        >
          <XCircle className="h-4 w-4" />
          Cancel
        </Button>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        title="Cancel this appointment?"
        description="This will free up the time slot for other patients. You can always book a new appointment afterward."
        confirmLabel="Cancel appointment"
        cancelLabel="Keep appointment"
        loading={loading}
        onConfirm={handleCancel}
        onCancel={() => setCancelOpen(false)}
      />

      <RescheduleDialog
        open={rescheduleOpen}
        doctorId={doctorId}
        loading={loading}
        onClose={() => setRescheduleOpen(false)}
        onConfirm={handleReschedule}
      />
    </>
  );
}
