import { getServices } from "@/services/serviceService";
import { getDoctors } from "@/services/doctorService";
import { getFeaturedTestimonials } from "@/services/testimonialService";
import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { DoctorsPreview } from "@/components/home/DoctorsPreview";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";
import { CTABanner } from "@/components/home/CTABanner";

export default async function HomePage() {
  const [services, doctors, testimonials] = await Promise.all([
    getServices(),
    getDoctors(),
    getFeaturedTestimonials(3),
  ]);

  const featuredDoctors = doctors.filter((d) => d.featured).concat(doctors).slice(0, 4);

  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesPreview services={services} />
      <DoctorsPreview doctors={featuredDoctors} />
      <TestimonialsPreview testimonials={testimonials} />
      <CTABanner />
    </>
  );
}
