import { LinkButton } from "@/components/ui/Button";
import { SmileArc } from "@/components/ui/SmileArc";
import { CalendarDays, Phone } from "lucide-react";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-clinic py-16 sm:py-20">
      <div className="container-clinic relative z-10 flex flex-col items-center text-center">
        <h2 className="max-w-xl font-display text-3xl font-semibold text-white sm:text-4xl">
          Your next appointment is a few clicks away
        </h2>
        <p className="mt-3 max-w-md font-body text-sm text-white/80 sm:text-base">
          Check real-time availability and book with the specialist who&apos;s right for you.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <LinkButton href="/booking" variant="secondary" size="lg">
            <CalendarDays className="h-4 w-4" />
            Book an Appointment
          </LinkButton>
          <LinkButton href="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
            <Phone className="h-4 w-4" />
            Contact the Clinic
          </LinkButton>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 opacity-30">
        <SmileArc stroke="#FFFFFF" strokeWidth={2} flat />
      </div>
    </section>
  );
}
