import Image from "next/image";
import { Doctor, PatientInfoInput, Service } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Stethoscope, CalendarDays, Clock, MapPin, User, Mail, Phone, NotebookPen } from "lucide-react";

export function ReviewStep({
  doctor,
  service,
  date,
  time,
  patient,
}: {
  doctor: Doctor;
  service: Service;
  date: string;
  time: string;
  patient: PatientInfoInput;
}) {
  const rows = [
    { icon: Stethoscope, label: "Service", value: service.name },
    { icon: CalendarDays, label: "Date", value: formatDate(date) },
    { icon: Clock, label: "Time", value: time },
    { icon: MapPin, label: "Clinic", value: doctor.clinicLocation },
  ];

  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        Review your appointment
      </h2>
      <p className="mt-1 font-body text-sm text-ink-soft">
        Double check the details below before confirming.
      </p>

      <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-5">
        <div className="flex items-center gap-3 border-b border-ink/5 pb-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-porcelain-alt">
            <Image src={doctor.photo} alt={doctor.fullName} fill sizes="56px" className="object-cover" />
          </div>
          <div>
            <p className="font-body text-sm font-semibold text-ink">{doctor.fullName}</p>
            <p className="font-body text-xs text-clinic">{doctor.specialization}</p>
          </div>
        </div>

        <dl className="mt-4 flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-2 font-body text-sm text-ink-soft">
                <row.icon className="h-4 w-4 text-clinic" />
                {row.label}
              </dt>
              <dd className="text-right font-body text-sm font-medium text-ink">{row.value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 border-t border-ink/5 pt-3">
            <dt className="font-body text-sm text-ink-soft">Starting price</dt>
            <dd className="font-mono text-sm font-semibold text-clinic-dark">
              {formatCurrency(service.startingPrice)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 rounded-2xl border border-ink/10 bg-white p-5">
        <p className="mb-3 font-mono text-xs uppercase tracking-wide text-ink-soft">
          Patient details
        </p>
        <dl className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 font-body text-sm text-ink">
            <User className="h-4 w-4 text-clinic" /> {patient.fullName}
          </div>
          <div className="flex items-center gap-2 font-body text-sm text-ink">
            <Mail className="h-4 w-4 text-clinic" /> {patient.email}
          </div>
          <div className="flex items-center gap-2 font-body text-sm text-ink">
            <Phone className="h-4 w-4 text-clinic" /> {patient.phone}
          </div>
          {patient.notes && (
            <div className="flex items-start gap-2 font-body text-sm text-ink-soft">
              <NotebookPen className="mt-0.5 h-4 w-4 shrink-0 text-clinic" /> {patient.notes}
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
