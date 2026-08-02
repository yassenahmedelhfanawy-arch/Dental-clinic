"use client";

import { FilterPills } from "@/components/ui/FilterPills";

export function BlogFilterBar({ categories }: { categories: string[] }) {
  return (
    <FilterPills
      basePath="/blog"
      paramKey="category"
      allLabel="All Articles"
      options={categories.map((c) => ({ value: c, label: c }))}
    />
  );
}
