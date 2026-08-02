"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

/**
 * Shared pill-style filter bar used by the doctors, services, gallery,
 * testimonials, and blog listing pages. Reads/writes the given query
 * param via the URL (so filters are shareable, back-button friendly, and
 * re-fetched server-side), and optionally renders a debounced-on-submit
 * search input alongside the pills.
 */
export function FilterPills({
  basePath,
  paramKey,
  allLabel,
  options,
  searchParamKey,
  searchPlaceholder,
}: {
  basePath: string;
  paramKey: string;
  allLabel: string;
  options: FilterOption[];
  searchParamKey?: string;
  searchPlaceholder?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(
    searchParamKey ? searchParams.get(searchParamKey) ?? "" : ""
  );

  const active = searchParams.get(paramKey) ?? "all";

  function updateParams(next: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (value && value !== "all") params.set(key, value);
      else params.delete(key);
    });
    startTransition(() => {
      router.push(`${basePath}?${params.toString()}`);
    });
  }

  return (
    <div className={cn("flex flex-col gap-4", isPending && "opacity-70")}>
      {searchParamKey && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateParams({ [searchParamKey]: search });
          }}
          className="relative w-full max-w-md"
        >
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-11 pr-4 font-body text-sm text-ink outline-none placeholder:text-ink-soft/60 focus:border-clinic"
          />
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateParams({ [paramKey]: "all" })}
          className={cn(
            "rounded-full px-4 py-1.5 font-body text-sm font-medium transition",
            active === "all"
              ? "bg-clinic text-white"
              : "bg-white text-ink-soft hover:bg-clinic-light"
          )}
        >
          {allLabel}
        </button>
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            onClick={() => updateParams({ [paramKey]: option.value })}
            className={cn(
              "rounded-full px-4 py-1.5 font-body text-sm font-medium transition",
              active === option.value
                ? "bg-clinic text-white"
                : "bg-white text-ink-soft hover:bg-clinic-light"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
