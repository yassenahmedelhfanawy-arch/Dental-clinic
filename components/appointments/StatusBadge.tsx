import { AppointmentStatus } from "@/types";
import { Badge } from "@/components/ui/Badge";

const TONE: Record<AppointmentStatus, "clinic" | "sunrise" | "clay" | "neutral"> = {
  CONFIRMED: "clinic",
  PENDING: "sunrise",
  CANCELLED: "clay",
  COMPLETED: "neutral",
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return <Badge tone={TONE[status]}>{status}</Badge>;
}
