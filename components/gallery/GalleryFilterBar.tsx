"use client";

import { FilterPills } from "@/components/ui/FilterPills";

export function GalleryFilterBar({
  treatments,
}: {
  treatments: { slug: string; name: string }[];
}) {
  return (
    <FilterPills
      basePath="/gallery"
      paramKey="treatment"
      allLabel="All Treatments"
      options={treatments.map((t) => ({ value: t.slug, label: t.name }))}
    />
  );
}
