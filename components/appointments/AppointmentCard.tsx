import Link from "next/link";
import Image from "next/image";
import { Appointment, Doctor, Service } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { AppointmentActions } from "./AppointmentActions";
import { formatDate } from "@/lib/utils";
import { CalendarDays, Clock, ArrowUpRight } from "lucide-react";

export function AppointmentCard({
  appointment,
  doctor,
  service,
}: {
  appointment: Appointment;
  doctor?: Doctor;
  service?: Service;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {doctor && (
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-porcelain-alt">
              <Image src={doctor.photo} alt={doctor.fullName} fill sizes="48px" className="object-cover" />
            </div>
          )}
          <div>
            <p className="font-body text-sm font-semibold text-ink">
              {doctor?.fullName ?? "Doctor"}
            </p>
            <p className="font-body text-xs text-clinic">{service?.name ?? "Service"}</p>
          </div>
        </div>
        <StatusBadge status={appointment.status} />
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/5 pt-3 font-mono text-xs text-ink-soft">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 text-clinic" />
          {formatDate(appointment.date)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-clinic" />
          {appointment.time}
        </span>
        <span className="text-ink-soft/70">{appointment.reference}</span>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-ink/5 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={`/appointments/${appointment.id}`}
          className="flex items-center gap-1 font-body text-sm font-semibold text-clinic transition hover:text-clinic-dark"
        >
          View Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        {doctor && (
          <AppointmentActions
            appointmentId={appointment.id}
            doctorId={doctor.id}
            status={appointment.status}
            compact
          />
        )}
      </div>
    </div>
  );
}
