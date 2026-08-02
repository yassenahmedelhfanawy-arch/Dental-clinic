import { Appointment, CreateAppointmentInput } from "@/types";
import { doctors } from "./doctors";

// This is a process-memory mock database. It resets when the server
// restarts — that's expected for a frontend prototype. When a real backend
// is connected, appointmentService.ts is the only file that needs to change
// (see services/appointmentService.ts).

function generateReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "AUR-";
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

const seedAppointments: Appointment[] = [
  {
    id: "apt-seed-001",
    reference: "AUR-4F82KQ",
    patient: {
      id: "pat-seed-001",
      fullName: "Yasmin Adly",
      email: "yasmin.adly@example.com",
      phone: "+20 100 123 4567",
    },
    doctorId: "doc-001",
    serviceId: "svc-001",
    date: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
    time: "10:00 AM",
    status: "CONFIRMED",
    location: doctors.find((d) => d.id === "doc-001")?.clinicLocation ?? "Aurea Dental",
    notes: "Follow-up on shade matching.",
    createdAt: new Date().toISOString(),
  },
];

export const appointmentStore: Appointment[] = [...seedAppointments];

export function addAppointment(input: CreateAppointmentInput): Appointment {
  const doctor = doctors.find((d) => d.id === input.doctorId);
  const appointment: Appointment = {
    id: `apt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    reference: generateReference(),
    patient: {
      id: `pat-${Date.now()}`,
      fullName: input.patient.fullName,
      email: input.patient.email,
      phone: input.patient.phone,
      notes: input.patient.notes,
    },
    doctorId: input.doctorId,
    serviceId: input.serviceId,
    date: input.date,
    time: input.time,
    status: "CONFIRMED",
    location: doctor?.clinicLocation ?? "Aurea Dental — Main Branch",
    notes: input.patient.notes,
    createdAt: new Date().toISOString(),
  };
  appointmentStore.unshift(appointment);
  return appointment;
}

export function findAppointmentById(id: string) {
  return appointmentStore.find((a) => a.id === id || a.reference === id);
}

export function cancelAppointment(id: string) {
  const appt = findAppointmentById(id);
  if (appt) appt.status = "CANCELLED";
  return appt;
}

export function rescheduleAppointment(id: string, date: string, time: string) {
  const appt = findAppointmentById(id);
  if (appt) {
    appt.date = date;
    appt.time = time;
    appt.status = "CONFIRMED";
  }
  return appt;
}
