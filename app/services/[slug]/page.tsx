import Image from "next/image";
import { notFound } from "next/navigation";
import { getServiceBySlug, getServices } from "@/services/serviceService";
import { getDoctorsByIds } from "@/services/doctorService";
import { LinkButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { formatCurrency } from "@/lib/utils";
import { Clock, CheckCircle2, ListOrdered, HeartPulse, CalendarDays } from "lucide-react";

export async function generateStaticParams() {
  const allServices = await getServices();
  return allServices.map((s) => ({ slug: s.slug }));
}

// Fixed, known service catalog — anything outside the generated set is a
// genuine 404 rather than a candidate for on-demand rendering.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug);
  return { title: service ? `${service.name} — Aurea Dental` : "Service — Aurea Dental" };
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  const [recommendedDoctors, allServices] = await Promise.all([
    getDoctorsByIds(service.recommendedDoctorIds),
    getServices(),
  ]);

  const related = allServices.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3);

  return (
    <div>
      <section className="relative h-[42vh] min-h-[320px] w-full overflow-hidden bg-ink sm:h-[50vh]">
        <Image
          src={service.image}
          alt={service.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <div className="container-clinic relative flex h-full flex-col justify-end pb-8">
          <Badge tone="sunrise" className="w-fit">
            {service.category}
          </Badge>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-5xl">
            {service.name}
          </h1>
        </div>
      </section>

      <div className="container-clinic grid grid-cols-1 gap-10 py-10 sm:py-14 lg:grid-cols-3 lg:gap-14">
        <div className="lg:col-span-2">
          <p className="font-body text-base leading-relaxed text-ink-soft">{service.description}</p>

          <div className="mt-8">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
              <CheckCircle2 className="h-5 w-5 text-clinic" />
              Benefits
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 rounded-xl bg-clinic-light/40 p-3 font-body text-sm text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-clinic" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
              <ListOrdered className="h-5 w-5 text-clinic" />
              What to expect
            </h2>
            <ol className="mt-4 flex flex-col gap-3">
              {service.procedure.map((step, i) => (
                <li key={step} className="flex gap-4 rounded-xl border border-ink/10 bg-white p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-clinic font-mono text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="font-body text-sm text-ink">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-sunrise-light bg-sunrise-light/40 p-5">
            <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-sunrise-dark" />
            <div>
              <p className="font-body text-sm font-semibold text-ink">Recovery</p>
              <p className="mt-1 font-body text-sm text-ink-soft">{service.recoveryInfo}</p>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink">Frequently asked questions</h2>
            <div className="mt-4">
              <Accordion items={service.faqs} />
            </div>
          </div>

          {recommendedDoctors.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-xl font-semibold text-ink">Recommended doctors</h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {recommendedDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-xl font-semibold text-ink">
                Related in {service.category}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((s) => (
                  <a
                    key={s.id}
                    href={`/services/${s.slug}`}
                    className="rounded-2xl border border-ink/10 bg-white p-4 transition hover:border-clinic-light hover:bg-clinic-light/20"
                  >
                    <p className="font-body text-sm font-semibold text-ink">{s.name}</p>
                    <p className="mt-1 line-clamp-2 font-body text-xs text-ink-soft">
                      {s.shortDescription}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-ink/10 bg-white p-6 shadow-card">
            <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">Starting at</p>
            <p className="mt-1 font-display text-3xl font-semibold text-clinic-dark">
              {formatCurrency(service.startingPrice)}
            </p>
            <div className="mt-4 flex items-center gap-2 font-body text-sm text-ink-soft">
              <Clock className="h-4 w-4 text-clinic" />
              {service.duration}
            </div>
            <LinkButton href={`/booking?serviceId=${service.id}`} size="lg" className="mt-6 w-full">
              <CalendarDays className="h-4 w-4" />
              Book This Treatment
            </LinkButton>
            <p className="mt-3 text-center font-body text-xs text-ink-soft">
              Your service will be pre-selected in the booking flow.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
