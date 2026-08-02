"use client";

import { FilterPills } from "@/components/ui/FilterPills";

export function ServiceFilterBar({ categories }: { categories: string[] }) {
  return (
    <FilterPills
      basePath="/services"
      paramKey="category"
      allLabel="All Categories"
      options={categories.map((c) => ({ value: c, label: c }))}
      searchParamKey="search"
      searchPlaceholder="Search treatments…"
    />
  );
}
