import Image from "next/image";
import { StatsBar } from "@/components/home/StatsBar";
import { CTABanner } from "@/components/home/CTABanner";
import { HeartHandshake, Microscope, Clock3, Users2 } from "lucide-react";

export const metadata = { title: "About — Aurea Dental" };

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Unhurried care",
    description: "Every appointment is scheduled with enough time to explain, answer questions, and never rush a decision.",
  },
  {
    icon: Microscope,
    title: "Precision first",
    description: "From digital smile design to microscope-guided root canals, we invest in tools that make treatment more accurate.",
  },
  {
    icon: Clock3,
    title: "Respect for your time",
    description: "Real-time booking, on-time appointments, and clear timelines for every treatment plan.",
  },
  {
    icon: Users2,
    title: "A team, not a rotation",
    description: "Our specialists work together on complex cases, so your care is coordinated rather than fragmented.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="container-clinic grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-clinic">About Aurea Dental</p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
            Built by dentists who got tired of rushed appointments.
          </h1>
          <p className="mt-5 font-body text-base leading-relaxed text-ink-soft">
            Aurea Dental opened in 2014 with a simple premise: dental care improves when doctors have
            time to actually talk to their patients. Today we run two branches across Cairo, with eight
            in-house specialists covering everything from pediatric checkups to full smile reconstruction —
            all built around transparent pricing and real-time scheduling.
          </p>
          <p className="mt-4 font-body text-base leading-relaxed text-ink-soft">
            We still believe the best outcomes come from continuity: seeing the same doctor over time,
            understanding your history, and planning treatment as a relationship rather than a transaction.
          </p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-soft">
          <Image
            src="https://images.unsplash.com/photo-1629909613654-4b6c3f2c4f89?w=1200&q=80"
            alt="Aurea Dental reception and waiting area"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        </div>
      </section>

      <StatsBar />

      <section className="container-clinic py-14 sm:py-20">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-clinic">What we value</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            The principles behind every appointment
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-ink/10 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-clinic-light">
                <v.icon className="h-5 w-5 text-clinic-dark" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-ink">{v.title}</p>
              <p className="mt-2 font-body text-sm text-ink-soft">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
