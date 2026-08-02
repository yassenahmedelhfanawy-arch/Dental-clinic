import { Doctor } from "@/types";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { SectionHeading } from "./SectionHeading";

export function DoctorsPreview({ doctors }: { doctors: Doctor[] }) {
  return (
    <section className="bg-porcelain-alt py-14 sm:py-20">
      <div className="container-clinic">
        <SectionHeading
          eyebrow="Our team"
          title="Specialists worth waiting for"
          description="Every doctor at Aurea Dental is board certified in their field, with an average of 13 years of practice."
          linkHref="/doctors"
          linkLabel="Meet the full team"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.slice(0, 4).map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
