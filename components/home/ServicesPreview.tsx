import { Service } from "@/types";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SectionHeading } from "./SectionHeading";

export function ServicesPreview({ services }: { services: Service[] }) {
  return (
    <section className="container-clinic py-14 sm:py-20">
      <SectionHeading
        eyebrow="Treatments"
        title="Care for every stage of your smile"
        description="From preventive checkups to full smile design, browse our most requested treatments."
        linkHref="/services"
        linkLabel="View all services"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.slice(0, 4).map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
