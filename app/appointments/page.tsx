import { getAppointments } from "@/services/appointmentService";
import { getDoctors } from "@/services/doctorService";
import { getServices } from "@/services/serviceService";
import { AppointmentCard } from "@/components/appointments/AppointmentCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/Button";
import { CalendarDays, CalendarX2 } from "lucide-react";

export const metadata = { title: "My Appointments — Aurea Dental" };

export default async function AppointmentsPage() {
  const [appointments, doctors, services] = await Promise.all([
    getAppointments(),
    getDoctors(),
    getServices(),
  ]);

  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-clinic">Appointments</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Your appointments
          </h1>
          <p className="mt-2 max-w-lg font-body text-sm text-ink-soft sm:text-base">
            Every booking made through Aurea Dental, in one place.
          </p>
        </div>
        <LinkButton href="/booking">
          <CalendarDays className="h-4 w-4" />
          Book New Appointment
        </LinkButton>
      </div>

      {appointments.length === 0 ? (
        <EmptyState
          icon={CalendarX2}
          title="No appointments yet"
          description="Once you book an appointment, it will show up here with full details and management options."
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              doctor={doctors.find((d) => d.id === appointment.doctorId)}
              service={services.find((s) => s.id === appointment.serviceId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
