import { getServices } from "@/services/serviceService";
import { getDoctors } from "@/services/doctorService";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { BookingDraft } from "@/types";

export const metadata = {
  title: "Book an Appointment — Aurea Dental",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const [services, doctors] = await Promise.all([getServices(), getDoctors()]);

  const get = (key: string) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const serviceParam = get("serviceId") ?? get("service");
  const doctorParam = get("doctorId") ?? get("doctor");

  const resolvedService = serviceParam
    ? services.find((s) => s.id === serviceParam || s.slug === serviceParam)
    : undefined;
  const resolvedDoctor = doctorParam
    ? doctors.find((d) => d.id === doctorParam || d.slug === doctorParam)
    : undefined;

  const initialDraft: BookingDraft = {
    serviceId: resolvedService?.id,
    doctorId: resolvedDoctor?.id,
    date: get("date"),
    time: get("time") ? decodeURIComponent(get("time")!) : undefined,
  };

  return (
    <div className="container-clinic py-10 sm:py-14">
      <div className="mb-8 text-center sm:mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">
          Book an appointment
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Let&apos;s find you a time
        </h1>
        <p className="mx-auto mt-2 max-w-lg font-body text-sm text-ink-soft">
          Six quick steps. Real-time availability. No account required.
        </p>
      </div>

      <BookingWizard services={services} doctors={doctors} initialDraft={initialDraft} />
    </div>
  );
}
