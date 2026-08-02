import { doctors as doctorData } from "@/data/doctors";
import { Doctor } from "@/types";
import { delay } from "@/lib/delay";

// ─────────────────────────────────────────────────────────────────────────
// This is the ONLY module that knows where doctor data actually comes from.
// Today it reads the local mock array. Swapping to a real backend later
// means changing the bodies of these functions to call, e.g.,
// `fetch('https://api.aurea-dental.com/v1/doctors')` — every page and
// component that imports from here stays exactly the same.
// ─────────────────────────────────────────────────────────────────────────

export interface DoctorFilters {
  specializationSlug?: string;
  search?: string;
}

export async function getDoctors(filters?: DoctorFilters): Promise<Doctor[]> {
  await delay();
  let results = [...doctorData];

  if (filters?.specializationSlug && filters.specializationSlug !== "all") {
    results = results.filter(
      (d) => d.specializationSlug === filters.specializationSlug
    );
  }

  if (filters?.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (d) =>
        d.fullName.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q)
    );
  }

  return results;
}

export async function getDoctorById(id: string): Promise<Doctor | null> {
  await delay();
  return doctorData.find((d) => d.id === id || d.slug === id) ?? null;
}

export async function getFeaturedDoctors(): Promise<Doctor[]> {
  await delay();
  return doctorData.filter((d) => d.featured);
}

export async function getSpecializations(): Promise<
  { slug: string; name: string }[]
> {
  await delay(150);
  const seen = new Map<string, string>();
  doctorData.forEach((d) => seen.set(d.specializationSlug, d.specialization));
  return Array.from(seen, ([slug, name]) => ({ slug, name }));
}

export async function getDoctorsByIds(ids: string[]): Promise<Doctor[]> {
  await delay(150);
  return doctorData.filter((d) => ids.includes(d.id));
}
