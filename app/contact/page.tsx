import { ContactForm } from "@/components/contact/ContactForm";
import { LinkButton } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock, CalendarDays } from "lucide-react";

export const metadata = { title: "Contact — Aurea Dental" };

const BRANCHES = [
  {
    name: "Main Branch — Downtown Tower",
    address: "Downtown Tower, Floors 3–5, Cairo",
    hours: "Sat–Thu, 8:00 AM – 8:00 PM",
    phone: "+20 2 5555 0134",
  },
  {
    name: "Family Branch — Garden Heights",
    address: "Garden Heights Plaza, Level 1, Cairo",
    hours: "Sun–Thu, 9:00 AM – 7:00 PM",
    phone: "+20 2 5555 0198",
  },
];

export default function ContactPage() {
  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 sm:mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">Contact</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          We&apos;d love to hear from you
        </h1>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">
          Questions about a treatment, insurance, or an existing appointment — send us a message or call the branch nearest you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="rounded-2xl border border-ink/10 bg-white p-6 lg:col-span-3 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">Send a message</h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-2">
          {BRANCHES.map((branch) => (
            <div key={branch.name} className="rounded-2xl border border-ink/10 bg-white p-6">
              <p className="font-body text-sm font-semibold text-ink">{branch.name}</p>
              <div className="mt-3 flex flex-col gap-2.5 font-body text-sm text-ink-soft">
                <span className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clinic" /> {branch.address}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-clinic" /> {branch.hours}
                </span>
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 transition hover:text-clinic">
                  <Phone className="h-4 w-4 shrink-0 text-clinic" /> {branch.phone}
                </a>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-ink/10 bg-white p-6">
            <p className="font-body text-sm font-semibold text-ink">Email</p>
            <a
              href="mailto:hello@aureadental.example"
              className="mt-2 flex items-center gap-2 font-body text-sm text-ink-soft transition hover:text-clinic"
            >
              <Mail className="h-4 w-4 text-clinic" /> hello@aureadental.example
            </a>
          </div>

          <LinkButton href="/booking" size="lg">
            <CalendarDays className="h-4 w-4" />
            Book an Appointment Instead
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
