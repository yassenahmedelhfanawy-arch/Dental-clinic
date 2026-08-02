"use client";

import Link from "next/link";
import { Doctor, Service, Appointment } from "@/types";
import { formatDate } from "@/lib/utils";
import { downloadIcsFile } from "@/lib/ics";
import { Button, LinkButton } from "@/components/ui/Button";
import { CalendarPlus, MapPin, Phone, Home } from "lucide-react";

export function BookingSuccess({
  appointment,
  doctor,
  service,
}: {
  appointment: Appointment;
  doctor: Doctor;
  service: Service;
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-10 text-center sm:py-16">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="#1F6F5C"
            strokeWidth="4"
            strokeDasharray="226"
            strokeDashoffset="226"
            style={{ animation: "draw-arc 0.8s ease-out forwards" }}
          />
        </svg>
        <svg viewBox="0 0 80 80" className="h-16 w-16 animate-pop" style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}>
          <circle cx="40" cy="40" r="32" fill="#1F6F5C" />
          <path
            d="M26 41 L36 51 L55 30"
            fill="none"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1 className="mt-6 font-display text-2xl font-semibold text-ink sm:text-3xl">
        Appointment Confirmed
      </h1>
      <p className="mt-2 font-body text-sm text-ink-soft">
        A confirmation has been sent to {appointment.patient.email}. We look forward to seeing you.
      </p>

      <div className="mt-8 w-full rounded-2xl border border-ink/10 bg-white p-6 text-left">
        <div className="flex items-center justify-between border-b border-ink/5 pb-4">
          <div>
            <p className="font-body text-sm font-semibold text-ink">{doctor.fullName}</p>
            <p className="font-body text-xs text-clinic">{service.name}</p>
          </div>
          <span className="rounded-full bg-clinic-light px-3 py-1 font-mono text-xs font-semibold text-clinic-dark">
            {appointment.status}
          </span>
        </div>
        <dl className="mt-4 flex flex-col gap-2.5 font-body text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-soft">Date</dt>
            <dd className="font-medium text-ink">{formatDate(appointment.date)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Time</dt>
            <dd className="font-medium text-ink">{appointment.time}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Booking reference</dt>
            <dd className="font-mono font-semibold text-clinic-dark">{appointment.reference}</dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-col gap-1.5 border-t border-ink/5 pt-4 font-body text-xs text-ink-soft">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-clinic" /> {appointment.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-clinic" /> +20 2 5555 0134
          </span>
        </div>
      </div>

      <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() =>
            downloadIcsFile({
              title: `${service.name} with ${doctor.fullName}`,
              description: `Appointment at Aurea Dental. Reference ${appointment.reference}.`,
              location: appointment.location,
              date: appointment.date,
              time: appointment.time,
            })
          }
        >
          <CalendarPlus className="h-4 w-4" />
          Add to Calendar
        </Button>
        <LinkButton href={`/appointments/${appointment.id}`} variant="primary" className="flex-1">
          View Appointment
        </LinkButton>
      </div>
      <LinkButton href="/" variant="ghost" className="mt-3">
        <Home className="h-4 w-4" />
        Back to Home
      </LinkButton>
    </div>
  );
}
