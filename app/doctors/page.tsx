import { getDoctors, getSpecializations } from "@/services/doctorService";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { DoctorFilterBar } from "@/components/doctors/DoctorFilterBar";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata = { title: "Our Doctors — Aurea Dental" };

export default async function DoctorsPage({
  searchParams,
}: {
  searchParams: { specialization?: string; search?: string };
}) {
  const [doctors, specializations] = await Promise.all([
    getDoctors({ specializationSlug: searchParams.specialization, search: searchParams.search }),
    getSpecializations(),
  ]);

  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">Our team</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Meet the specialists
        </h1>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">
          Every doctor at Aurea Dental is board certified, with real-time availability for booking.
        </p>
      </div>

      <DoctorFilterBar specializations={specializations} />

      <div className="mt-8">
        {doctors.length === 0 ? (
          <EmptyState
            title="No matching doctors"
            description="Try a different search term or clear the specialty filter."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
