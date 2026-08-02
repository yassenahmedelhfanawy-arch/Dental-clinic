import Image from "next/image";
import { CalendarDays, ShieldCheck, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { SmileArc } from "@/components/ui/SmileArc";
import { FadeIn } from "@/components/animations/FadeIn";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-clinic-light/30">
      <div className="container-clinic grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <FadeIn>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-clinic-dark shadow-card">
              <Sparkles className="h-3.5 w-3.5" />
              Now booking for August
            </span>
          </FadeIn>
          <FadeIn delay={80}>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Dental care that feels considered, not rushed.
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p className="mt-5 max-w-md font-body text-base text-ink-soft sm:text-lg">
              From routine checkups to full smile design, book real-time appointments with specialists who take the time to explain every step.
            </p>
          </FadeIn>
          <FadeIn delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/booking" size="lg">
                <CalendarDays className="h-4 w-4" />
                Book an Appointment
              </LinkButton>
              <LinkButton href="/services" variant="outline" size="lg">
                Explore Services
              </LinkButton>
            </div>
          </FadeIn>
          <FadeIn delay={320}>
            <div className="mt-8 flex items-center gap-6 font-body text-sm text-ink-soft">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-clinic" />
                8 specialists on staff
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-clinic" />
                4.9 average rating
              </span>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={200} className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&q=80"
              alt="Patient smiling during a dental consultation at Aurea Dental"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden w-48 rounded-2xl bg-white p-4 shadow-soft sm:block">
            <p className="font-display text-2xl font-semibold text-clinic-dark">12,400+</p>
            <p className="font-body text-xs text-ink-soft">Smiles treated since 2014</p>
          </div>
        </FadeIn>
      </div>

      <SmileArc className="h-10 text-clinic" stroke="#1F6F5C" strokeWidth={2} />
    </section>
  );
}
