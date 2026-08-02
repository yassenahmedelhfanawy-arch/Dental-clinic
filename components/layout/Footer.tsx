import Link from "next/link";
import { Sparkles, Instagram, Linkedin, Phone, MapPin, Mail } from "lucide-react";

const COLUMNS = [
  {
    title: "Visit",
    links: [
      { href: "/about", label: "About Aurea" },
      { href: "/doctors", label: "Our Doctors" },
      { href: "/gallery", label: "Gallery" },
      { href: "/testimonials", label: "Patient Stories" },
    ],
  },
  {
    title: "Care",
    links: [
      { href: "/services", label: "All Services" },
      { href: "/booking", label: "Book Appointment" },
      { href: "/faq", label: "FAQ" },
      { href: "/blog", label: "Journal" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-ink text-porcelain">
      <div className="container-clinic grid grid-cols-2 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clinic text-porcelain">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-xl font-semibold text-porcelain">
              Aurea Dental
            </span>
          </Link>
          <p className="mt-4 max-w-xs font-body text-sm text-porcelain/60">
            A modern dental practice built around precise treatment and unhurried care, from routine checkups to full smile design.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-porcelain/20 transition hover:border-clinic-light hover:text-clinic-light"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-porcelain/20 transition hover:border-clinic-light hover:text-clinic-light"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="font-mono text-xs uppercase tracking-widest text-porcelain/50">
              {col.title}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-porcelain/80 transition hover:text-clinic-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 sm:col-span-1">
          <p className="font-mono text-xs uppercase tracking-widest text-porcelain/50">
            Contact
          </p>
          <ul className="mt-4 flex flex-col gap-3 font-body text-sm text-porcelain/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clinic-light" />
              Downtown Tower, Floor 3–5, Cairo
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-clinic-light" />
              +20 2 5555 0134
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-clinic-light" />
              hello@aureadental.example
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-porcelain/10 py-5">
        <div className="container-clinic flex flex-col items-center justify-between gap-2 font-body text-xs text-porcelain/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Aurea Dental. All rights reserved.</p>
          <p>Prototype interface — mock data, no real appointments are stored long-term.</p>
        </div>
      </div>
    </footer>
  );
}
