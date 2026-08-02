"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, Stethoscope, FileText, User } from "lucide-react";
import type { SearchResultItem } from "@/app/api/search/route";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    const handle = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const json = await res.json();
        setResults(json.success ? json.data : []);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(handle);
  }, [query]);

  const icons = { doctor: User, service: Stethoscope, blog: FileText };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        className="flex items-center gap-2 rounded-full border border-ink/10 px-3.5 py-2 text-sm text-ink-soft transition hover:border-clinic hover:text-clinic"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-ink/10 px-1.5 py-0.5 font-mono text-[10px] text-ink-soft/70 sm:inline">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center bg-ink/50 p-4 pt-20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl animate-pop rounded-2xl bg-white shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-ink/10 px-4 py-3">
              <Search className="h-5 w-5 text-ink-soft" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctors, services, articles…"
                className="flex-1 bg-transparent font-body text-sm text-ink outline-none placeholder:text-ink-soft/60"
              />
              <button aria-label="Close search" onClick={() => setOpen(false)}>
                <X className="h-5 w-5 text-ink-soft" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {loading && (
                <p className="p-4 text-center font-body text-sm text-ink-soft">
                  Searching…
                </p>
              )}

              {!loading && query.trim().length >= 2 && results.length === 0 && (
                <p className="p-4 text-center font-body text-sm text-ink-soft">
                  No results for &ldquo;{query}&rdquo;. Try a service or doctor name.
                </p>
              )}

              {!loading && query.trim().length < 2 && (
                <p className="p-4 text-center font-body text-sm text-ink-soft/70">
                  Try &ldquo;implants&rdquo;, &ldquo;whitening&rdquo;, or a doctor&apos;s name.
                </p>
              )}

              {results.map((r) => {
                const Icon = icons[r.type];
                return (
                  <Link
                    key={`${r.type}-${r.id}`}
                    href={r.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-porcelain-alt"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-porcelain-alt">
                      <Image src={r.image} alt="" fill sizes="44px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-body text-sm font-semibold text-ink">
                        {r.title}
                      </p>
                      <p className="truncate font-body text-xs text-ink-soft">{r.subtitle}</p>
                    </div>
                    <Icon className="h-4 w-4 shrink-0 text-clinic" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
