import Image from "next/image";
import { notFound } from "next/navigation";
import { getAppointmentById } from "@/services/appointmentService";
import { getDoctorById } from "@/services/doctorService";
import { getServiceById } from "@/services/serviceService";
import { StatusBadge } from "@/components/appointments/StatusBadge";
import { AppointmentActions } from "@/components/appointments/AppointmentActions";
import { formatDate } from "@/lib/utils";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  Mail,
  Phone,
  NotebookPen,
  Hash,
} from "lucide-react";

export const metadata = { title: "Appointment Details — Aurea Dental" };

export default async function AppointmentDetailPage({ params }: { params: { id: string } }) {
  const appointment = await getAppointmentById(params.id);
  if (!appointment) notFound();

  const [doctor, service] = await Promise.all([
    getDoctorById(appointment.doctorId),
    getServiceById(appointment.serviceId),
  ]);

  return (
    <div className="container-clinic max-w-2xl py-12 sm:py-16">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-clinic">
            Appointment {appointment.reference}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Appointment details
          </h1>
        </div>
        <StatusBadge status={appointment.status} />
      </div>

      <div className="rounded-2xl border border-ink/10 bg-white p-6">
        {doctor && (
          <div className="flex items-center gap-3 border-b border-ink/5 pb-5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-porcelain-alt">
              <Image src={doctor.photo} alt={doctor.fullName} fill sizes="56px" className="object-cover" />
            </div>
            <div>
              <p className="font-body text-base font-semibold text-ink">{doctor.fullName}</p>
              <p className="font-body text-sm text-clinic">{doctor.specialization}</p>
            </div>
          </div>
        )}

        <dl className="mt-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 font-body text-sm text-ink-soft">
              <Hash className="h-4 w-4 text-clinic" /> Service
            </dt>
            <dd className="font-body text-sm font-medium text-ink">{service?.name ?? "—"}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 font-body text-sm text-ink-soft">
              <CalendarDays className="h-4 w-4 text-clinic" /> Date
            </dt>
            <dd className="font-body text-sm font-medium text-ink">{formatDate(appointment.date)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 font-body text-sm text-ink-soft">
              <Clock className="h-4 w-4 text-clinic" /> Time
            </dt>
            <dd className="font-body text-sm font-medium text-ink">{appointment.time}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 font-body text-sm text-ink-soft">
              <MapPin className="h-4 w-4 text-clinic" /> Location
            </dt>
            <dd className="text-right font-body text-sm font-medium text-ink">{appointment.location}</dd>
          </div>
        </dl>

        <div className="mt-6 rounded-xl bg-porcelain-alt p-4">
          <p className="mb-2 font-mono text-xs uppercase tracking-wide text-ink-soft">Patient</p>
          <div className="flex flex-col gap-2 font-body text-sm text-ink">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4 text-clinic" /> {appointment.patient.fullName}
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-clinic" /> {appointment.patient.email}
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-clinic" /> {appointment.patient.phone}
            </span>
            {appointment.notes && (
              <span className="flex items-start gap-2 text-ink-soft">
                <NotebookPen className="mt-0.5 h-4 w-4 shrink-0 text-clinic" /> {appointment.notes}
              </span>
            )}
          </div>
        </div>

        {doctor && (
          <div className="mt-6 border-t border-ink/5 pt-5">
            <AppointmentActions
              appointmentId={appointment.id}
              doctorId={doctor.id}
              status={appointment.status}
            />
          </div>
        )}
      </div>
    </div>
  );
}
