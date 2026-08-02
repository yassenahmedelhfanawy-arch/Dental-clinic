import { testimonials as testimonialData } from "@/data/testimonials";
import { Testimonial } from "@/types";
import { delay } from "@/lib/delay";

export async function getTestimonials(serviceSlug?: string): Promise<Testimonial[]> {
  await delay();
  if (!serviceSlug || serviceSlug === "all") return [...testimonialData];
  return testimonialData.filter((t) => t.serviceSlug === serviceSlug);
}

export async function getFeaturedTestimonials(limit: number = 6): Promise<Testimonial[]> {
  await delay(200);
  return [...testimonialData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
