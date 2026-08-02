import { getServices, getCategories } from "@/services/serviceService";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceFilterBar } from "@/components/services/ServiceFilterBar";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata = { title: "Services — Aurea Dental" };

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  const [services, categories] = await Promise.all([
    getServices({ category: searchParams.category, search: searchParams.search }),
    getCategories(),
  ]);

  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">Treatments</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Every service, in plain language
        </h1>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">
          Transparent pricing, clear procedures, and doctors matched to each treatment.
        </p>
      </div>

      <ServiceFilterBar categories={categories} />

      <div className="mt-8">
        {services.length === 0 ? (
          <EmptyState
            title="No matching services"
            description="Try a different search term or clear the category filter."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
