import { getTestimonials } from "@/services/testimonialService";
import { getServices } from "@/services/serviceService";
import { TestimonialsFilterBar } from "@/components/testimonials/TestimonialsFilterBar";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/Button";
import { CalendarDays } from "lucide-react";

export const metadata = { title: "Patient Stories — Aurea Dental" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  const [testimonials, services] = await Promise.all([
    getTestimonials(searchParams.service),
    getServices(),
  ]);

  const filterServices = services.map((s) => ({ slug: s.slug, name: s.name }));

  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">Patient stories</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          What it&apos;s actually like to be a patient here
        </h1>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">
          {testimonials.length} verified reviews from patients across every treatment we offer.
        </p>
      </div>

      <TestimonialsFilterBar services={filterServices} />

      <div className="mt-8">
        {testimonials.length === 0 ? (
          <EmptyState
            title="No reviews for this treatment yet"
            description="Try a different treatment filter to see more patient stories."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-14 flex flex-col items-center gap-3 rounded-2xl bg-clinic-light/40 py-10 text-center">
        <p className="font-display text-xl font-semibold text-ink">Ready to start your own story?</p>
        <LinkButton href="/booking">
          <CalendarDays className="h-4 w-4" />
          Book an Appointment
        </LinkButton>
      </div>
    </div>
  );
}
