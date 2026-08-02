import { generalFaqs } from "@/data/faq";
import { getServices } from "@/services/serviceService";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton } from "@/components/ui/Button";
import { Phone } from "lucide-react";

export const metadata = { title: "FAQ — Aurea Dental" };

export default async function FaqPage() {
  const services = await getServices();
  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="container-clinic max-w-3xl py-12 sm:py-16">
      <div className="mb-8 text-center sm:mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">FAQ</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Questions, answered
        </h1>
        <p className="mx-auto mt-2 max-w-lg font-body text-sm text-ink-soft sm:text-base">
          Can&apos;t find what you&apos;re looking for? Reach out and we&apos;ll get back to you within a day.
        </p>
      </div>

      <div className="mb-4">
        <h2 className="mb-3 font-display text-xl font-semibold text-ink">General</h2>
        <Accordion items={generalFaqs} />
      </div>

      {categories.map((category) => {
        const categoryServices = services.filter((s) => s.category === category);
        return (
          <div key={category} className="mt-10">
            <h2 className="mb-3 font-display text-xl font-semibold text-ink">{category}</h2>
            <div className="flex flex-col gap-6">
              {categoryServices.map((service) => (
                <div key={service.id}>
                  <p className="mb-2 font-body text-sm font-semibold text-clinic">
                    {service.name}
                  </p>
                  <Accordion items={service.faqs} />
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div className="mt-14 flex flex-col items-center gap-3 rounded-2xl bg-clinic-light/40 py-10 text-center">
        <p className="font-display text-xl font-semibold text-ink">Still have questions?</p>
        <LinkButton href="/contact">
          <Phone className="h-4 w-4" />
          Contact the Clinic
        </LinkButton>
      </div>
    </div>
  );
}
