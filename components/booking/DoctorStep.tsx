"use client";

import Image from "next/image";
import { Doctor } from "@/types";
import { StarRating } from "@/components/ui/StarRating";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

function DoctorOption({
  doctor,
  active,
  onSelect,
}: {
  doctor: Doctor;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(doctor.id)}
      className={cn(
        "flex items-center gap-3 rounded-2xl border p-3 text-left transition",
        active
          ? "border-clinic bg-clinic-light/50 ring-2 ring-clinic"
          : "border-ink/10 bg-white hover:border-clinic-light hover:bg-clinic-light/20"
      )}
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-porcelain-alt">
        <Image src={doctor.photo} alt={doctor.fullName} fill sizes="56px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-body text-sm font-semibold text-ink">{doctor.fullName}</p>
        <p className="truncate font-body text-xs text-clinic">{doctor.specialization}</p>
        <div className="mt-1">
          <StarRating rating={doctor.rating} size={12} />
        </div>
      </div>
      {active && (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-clinic text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

export function DoctorStep({
  doctors,
  recommendedIds = [],
  selectedId,
  onSelect,
}: {
  doctors: Doctor[];
  recommendedIds?: string[];
  selectedId?: string;
  onSelect: (doctorId: string) => void;
}) {
  const recommended = doctors.filter((d) => recommendedIds.includes(d.id));
  const others = doctors.filter((d) => !recommendedIds.includes(d.id));

  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        Choose your doctor
      </h2>
      <p className="mt-1 font-body text-sm text-ink-soft">
        {recommended.length > 0
          ? "These specialists are recommended for your selected treatment."
          : "Pick any available doctor to continue."}
      </p>

      {recommended.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 font-mono text-xs uppercase tracking-wide text-sunrise-dark">
            Recommended for you
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recommended.map((doctor) => (
              <DoctorOption
                key={doctor.id}
                doctor={doctor}
                active={doctor.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      )}

      {others.length > 0 && (
        <div className="mt-6">
          {recommended.length > 0 && (
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-ink-soft">
              All doctors
            </p>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {others.map((doctor) => (
              <DoctorOption
                key={doctor.id}
                doctor={doctor}
                active={doctor.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
