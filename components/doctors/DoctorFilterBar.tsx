"use client";

import { FilterPills } from "@/components/ui/FilterPills";

export function DoctorFilterBar({
  specializations,
}: {
  specializations: { slug: string; name: string }[];
}) {
  return (
    <FilterPills
      basePath="/doctors"
      paramKey="specialization"
      allLabel="All Specialties"
      options={specializations.map((s) => ({ value: s.slug, label: s.name }))}
      searchParamKey="search"
      searchPlaceholder="Search doctors by name or specialty…"
    />
  );
}
