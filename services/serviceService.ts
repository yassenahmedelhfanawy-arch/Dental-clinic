import { services as serviceData } from "@/data/services";
import { Service } from "@/types";
import { delay } from "@/lib/delay";

export interface ServiceFilters {
  category?: string;
  search?: string;
}

export async function getServices(filters?: ServiceFilters): Promise<Service[]> {
  await delay();
  let results = [...serviceData];

  if (filters?.category && filters.category !== "all") {
    results = results.filter((s) => s.category === filters.category);
  }

  if (filters?.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q)
    );
  }

  return results;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  await delay();
  return serviceData.find((s) => s.slug === slug) ?? null;
}

export async function getServiceById(id: string): Promise<Service | null> {
  await delay();
  return serviceData.find((s) => s.id === id) ?? null;
}

export async function getCategories(): Promise<string[]> {
  await delay(150);
  return Array.from(new Set(serviceData.map((s) => s.category)));
}

export async function getServicesByIds(ids: string[]): Promise<Service[]> {
  await delay(150);
  return serviceData.filter((s) => ids.includes(s.id));
}
