"use client";

import { FilterPills } from "@/components/ui/FilterPills";

export function TestimonialsFilterBar({
  services,
}: {
  services: { slug: string; name: string }[];
}) {
  return (
    <FilterPills
      basePath="/testimonials"
      paramKey="service"
      allLabel="All Treatments"
      options={services.map((s) => ({ value: s.slug, label: s.name }))}
    />
  );
}
