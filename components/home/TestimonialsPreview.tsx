import { Testimonial } from "@/types";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsPreview({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="container-clinic py-14 sm:py-20">
      <SectionHeading
        eyebrow="Patient stories"
        title="What it's actually like to be a patient here"
        linkHref="/testimonials"
        linkLabel="Read all stories"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.slice(0, 3).map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </div>
    </section>
  );
}
