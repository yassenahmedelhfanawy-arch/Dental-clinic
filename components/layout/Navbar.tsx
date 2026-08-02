"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { GlobalSearch } from "./GlobalSearch";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Doctors" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-porcelain/90 backdrop-blur-md">
      <div className="container-clinic flex h-16 items-center justify-between sm:h-20">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clinic text-porcelain">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Aurea Dental
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-body text-sm font-medium text-ink-soft transition hover:text-clinic",
                pathname.startsWith(link.href) && "text-clinic"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <GlobalSearch />
          <Link
            href="/booking"
            className="rounded-full bg-clinic px-5 py-2.5 font-body text-sm font-semibold text-white transition hover:bg-clinic-dark"
          >
            Book Appointment
          </Link>
        </div>

        <button
          className="flex items-center justify-center rounded-full p-2 text-ink lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/5 bg-porcelain px-5 pb-6 pt-2 lg:hidden">
          <div className="mb-4">
            <GlobalSearch />
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 font-body text-base font-medium text-ink-soft transition hover:bg-porcelain-alt",
                  pathname.startsWith(link.href) && "text-clinic"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-clinic px-5 py-3 text-center font-body text-sm font-semibold text-white"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
