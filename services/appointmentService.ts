import { Appointment, ApiResult, CreateAppointmentInput } from "@/types";
import {
  findAppointmentById,
  appointmentStore,
} from "@/data/appointments";
import { delay } from "@/lib/delay";

// Reads: used from Server Components (e.g. /appointments/[id]/page.tsx),
// so they go straight to the data layer — analogous to a repository
// method that would run a DB query in a real backend.
export async function getAppointmentById(
  id: string
): Promise<Appointment | null> {
  await delay();
  return findAppointmentById(id) ?? null;
}

export async function getAppointments(): Promise<Appointment[]> {
  await delay();
  return [...appointmentStore].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

// Mutations: these run from client components (the booking wizard,
// appointment cards), so they call the real Next.js API routes exactly
// the way they'd call a production REST API. When a real backend exists,
// only the base URL in these calls needs to change.
export async function createAppointment(
  input: CreateAppointmentInput
): Promise<ApiResult<Appointment>> {
  const res = await fetch("/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return res.json();
}

export async function cancelAppointmentRequest(
  id: string
): Promise<ApiResult<Appointment>> {
  const res = await fetch(`/api/appointments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "cancel" }),
  });
  return res.json();
}

export async function rescheduleAppointmentRequest(
  id: string,
  date: string,
  time: string
): Promise<ApiResult<Appointment>> {
  const res = await fetch(`/api/appointments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "reschedule", date, time }),
  });
  return res.json();
}
