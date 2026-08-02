import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";
import { SmileArc } from "@/components/ui/SmileArc";
import { Home, CalendarDays } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-clinic flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-clinic">Error 404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
        This page took a day off.
      </h1>
      <p className="mt-3 max-w-md font-body text-sm text-ink-soft sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist, may have moved, or the link might be broken.
      </p>
      <div className="mt-8 w-full max-w-xs">
        <SmileArc stroke="#DCEAE4" strokeWidth={3} />
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <LinkButton href="/" size="lg">
          <Home className="h-4 w-4" />
          Back to Home
        </LinkButton>
        <LinkButton href="/booking" variant="outline" size="lg">
          <CalendarDays className="h-4 w-4" />
          Book an Appointment
        </LinkButton>
      </div>
      <p className="mt-8 font-body text-sm text-ink-soft">
        Or try{" "}
        <Link href="/services" className="font-semibold text-clinic underline-offset-4 hover:underline">
          our services
        </Link>{" "}
        or{" "}
        <Link href="/doctors" className="font-semibold text-clinic underline-offset-4 hover:underline">
          our doctors
        </Link>
        .
      </p>
    </div>
  );
}
