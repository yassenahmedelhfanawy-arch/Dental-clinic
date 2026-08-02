import Image from "next/image";
import { notFound } from "next/navigation";
import { getDoctorById, getDoctors } from "@/services/doctorService";
import { getServices } from "@/services/serviceService";
import { getDoctorAvailability } from "@/services/availabilityService";
import { StarRating } from "@/components/ui/StarRating";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { AvailabilityPreview } from "@/components/doctors/AvailabilityPreview";
import {
  GraduationCap,
  Award,
  Languages,
  MapPin,
  Clock,
  CalendarDays,
  Instagram,
  Linkedin,
  Globe,
  Users,
} from "lucide-react";

export async function generateStaticParams() {
  const doctors = await getDoctors();
  return doctors.map((d) => ({ id: d.slug }));
}

// The doctor roster is a fixed, known set (finite mock/seed data), so any
// slug outside generateStaticParams is genuinely invalid — render a true
// 404 instead of attempting on-demand SSR for it.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { id: string } }) {
  const doctor = await getDoctorById(params.id);
  return { title: doctor ? `${doctor.fullName} — Aurea Dental` : "Doctor — Aurea Dental" };
}

export default async function DoctorProfilePage({ params }: { params: { id: string } }) {
  const doctor = await getDoctorById(params.id);
  if (!doctor) notFound();

  const [allServices, slots] = await Promise.all([
    getServices(),
    getDoctorAvailability(doctor.id),
  ]);

  const treatments = allServices.filter((s) => doctor.treatmentTypes.includes(s.slug));

  return (
    <div className="container-clinic py-10 sm:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
        <div className="lg:col-span-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-soft">
            <Image
              src={doctor.photo}
              alt={doctor.fullName}
              fill
              priority
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white p-5">
            <div className="flex items-center gap-2 font-body text-sm text-ink">
              <MapPin className="h-4 w-4 shrink-0 text-clinic" /> {doctor.clinicLocation}
            </div>
            <div className="flex items-center gap-2 font-body text-sm text-ink">
              <Clock className="h-4 w-4 shrink-0 text-clinic" /> {doctor.workingHours}
            </div>
            <div className="flex items-center gap-2 font-body text-sm text-ink">
              <Users className="h-4 w-4 shrink-0 text-clinic" />
              {doctor.patientsServed.toLocaleString()} patients treated
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {doctor.availableDays.map((d) => (
                <Badge key={d} tone="neutral">
                  {d.slice(0, 3)}
                </Badge>
              ))}
            </div>
            {(doctor.social.instagram || doctor.social.linkedin || doctor.social.website) && (
              <div className="flex gap-2 border-t border-ink/5 pt-3">
                {doctor.social.instagram && (
                  <a href="#" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-full bg-porcelain-alt text-ink-soft transition hover:bg-clinic-light hover:text-clinic-dark">
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {doctor.social.linkedin && (
                  <a href="#" aria-label="LinkedIn" className="flex h-8 w-8 items-center justify-center rounded-full bg-porcelain-alt text-ink-soft transition hover:bg-clinic-light hover:text-clinic-dark">
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {doctor.social.website && (
                  <a href="#" aria-label="Website" className="flex h-8 w-8 items-center justify-center rounded-full bg-porcelain-alt text-ink-soft transition hover:bg-clinic-light hover:text-clinic-dark">
                    <Globe className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          <LinkButton href={`/booking?doctorId=${doctor.id}`} size="lg" className="mt-5 hidden w-full lg:flex">
            <CalendarDays className="h-4 w-4" />
            Book with {doctor.fullName.replace("Dr. ", "Dr. ")}
          </LinkButton>
        </div>

        <div className="lg:col-span-2">
          <Badge tone="clinic">{doctor.specialization}</Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            {doctor.fullName}
          </h1>
          <p className="mt-1 font-body text-base text-ink-soft">{doctor.title}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <StarRating rating={doctor.rating} />
              <span className="font-body text-sm text-ink-soft">
                {doctor.rating.toFixed(1)} ({doctor.reviewCount} reviews)
              </span>
            </div>
            <span className="font-body text-sm text-ink-soft">
              {doctor.yearsExperience} years of experience
            </span>
          </div>

          <p className="mt-6 font-body text-base leading-relaxed text-ink-soft">{doctor.bio}</p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 font-body text-sm font-semibold text-ink">
                <GraduationCap className="h-4 w-4 text-clinic" /> Education
              </h2>
              <ul className="mt-2 flex flex-col gap-1.5">
                {doctor.education.map((e) => (
                  <li key={e} className="font-body text-sm text-ink-soft">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-body text-sm font-semibold text-ink">
                <Award className="h-4 w-4 text-clinic" /> Certificates
              </h2>
              <ul className="mt-2 flex flex-col gap-1.5">
                {doctor.certificates.map((c) => (
                  <li key={c} className="font-body text-sm text-ink-soft">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-body text-sm font-semibold text-ink">
                <Languages className="h-4 w-4 text-clinic" /> Languages
              </h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {doctor.languages.map((l) => (
                  <Badge key={l} tone="neutral">
                    {l}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {treatments.length > 0 && (
            <div className="mt-8">
              <h2 className="font-body text-sm font-semibold text-ink">Treats</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {treatments.map((t) => (
                  <a
                    key={t.id}
                    href={`/services/${t.slug}`}
                    className="rounded-full border border-ink/10 bg-white px-3.5 py-1.5 font-body text-xs font-medium text-ink-soft transition hover:border-clinic hover:text-clinic"
                  >
                    {t.name}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink">Upcoming availability</h2>
            <p className="mt-1 font-body text-sm text-ink-soft">
              Tap a time to start booking with {doctor.fullName}.
            </p>
            <div className="mt-4">
              <AvailabilityPreview doctorId={doctor.id} slots={slots} />
            </div>
          </div>

          <LinkButton href={`/booking?doctorId=${doctor.id}`} size="lg" className="mt-8 w-full lg:hidden">
            <CalendarDays className="h-4 w-4" />
            Book with {doctor.fullName}
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
