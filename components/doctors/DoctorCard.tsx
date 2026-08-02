import Link from "next/link";
import Image from "next/image";
import { Doctor } from "@/types";
import { StarRating } from "@/components/ui/StarRating";
import { Badge } from "@/components/ui/Badge";
import { CalendarDays } from "lucide-react";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Link
      href={`/doctors/${doctor.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-porcelain-alt">
        <Image
          src={doctor.photo}
          alt={doctor.fullName}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {doctor.featured && (
          <Badge tone="sunrise" className="absolute left-3 top-3">
            Featured
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-display text-lg font-semibold text-ink">{doctor.fullName}</p>
        <p className="font-body text-sm text-clinic">{doctor.specialization}</p>
        <div className="flex items-center gap-2">
          <StarRating rating={doctor.rating} />
          <span className="font-body text-xs text-ink-soft">
            {doctor.rating.toFixed(1)} ({doctor.reviewCount})
          </span>
        </div>
        <p className="mt-1 font-body text-xs text-ink-soft">
          {doctor.yearsExperience} years experience · {doctor.patientsServed.toLocaleString()} patients
        </p>
        <div className="mt-3 flex items-center gap-1.5 font-body text-xs font-semibold text-clinic">
          <CalendarDays className="h-3.5 w-3.5" />
          View profile &amp; availability
        </div>
      </div>
    </Link>
  );
}
