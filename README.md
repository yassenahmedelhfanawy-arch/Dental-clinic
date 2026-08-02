# Aurea Dental — Interactive Dental Clinic Platform

A fully interactive, backend-ready frontend for a dental clinic, built with Next.js 14
(App Router), TypeScript, and Tailwind CSS. Every button, form, and flow is wired to
real (mock) data through a proper service layer and a set of real Next.js API routes —
nothing is a dead link or a static mockup.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **First run note:** the site uses `next/font/google` (Fraunces, Inter, IBM Plex Mono).
> The very first `npm run dev` / `npm run build` needs internet access to fetch these
> fonts once; Next.js caches them locally afterward. If you're building in a fully
> offline environment, swap the font block in `app/layout.tsx` for local fonts or
> system font stacks.

```bash
npm run build   # production build (also type-checks and lints)
npm run start   # run the production build
npm run lint    # ESLint only
```

## What's implemented

- **Every route in the spec**: `/`, `/about`, `/services`, `/services/[slug]`,
  `/doctors`, `/doctors/[id]`, `/booking`, `/appointments`, `/appointments/[id]`,
  `/gallery`, `/testimonials`, `/faq`, `/contact`, `/blog`, `/blog/[slug]`.
- **A real 6-step booking wizard** (Service → Doctor → Date → Time → Patient Info →
  Review → Confirm) with live availability, Zod-validated forms, and a success screen
  with a working "Add to Calendar" (.ics download) and "View Appointment" link.
- **Appointment management**: list + detail pages with working Cancel (confirmation
  dialog) and Reschedule (live date/time picker) actions that hit the real API and
  update the UI.
- **Global search** (⌘K) across doctors, services, and articles, backed by
  `/api/search`.
- **Real Next.js API routes** for every resource — see below.
- **A typed service layer** (`services/*.ts`) that the UI calls instead of touching
  mock data directly — this is the seam where a real backend plugs in later.
- **Loading skeletons, empty states, a custom 404, and an error boundary** on every
  route that fetches data.
- **Fully responsive**, mobile-first layouts with a sticky bottom booking CTA on small
  screens, and `prefers-reduced-motion` support.

## Architecture

```
app/                      Routes (App Router) + API routes under app/api/*
components/
  ui/                      Design-system primitives (Button, Badge, Accordion, ...)
  layout/                  Navbar, Footer, GlobalSearch
  booking/                 The booking wizard and its steps
  doctors/ services/       Listing + detail page components
  appointments/            Appointment cards, actions, reschedule dialog
  gallery/ blog/ testimonials/ home/ contact/
data/                      Mock "database" — arrays + an in-memory appointment store
services/                  Data-access layer the UI calls (doctorService, etc.)
types/                     Shared TypeScript interfaces
lib/                       Utilities: cn(), formatting, Zod schemas, ICS generation
hooks/                     useToast (toast notification system)
```

### Why there's both a service layer *and* API routes

- **Server Components** (most listing/detail pages) call `services/*.ts` directly,
  which today reads from `data/*.ts`. This mirrors how a repository layer would call
  a database in a real backend.
- **Client Components** that perform an action a real backend must own — creating,
  cancelling, or rescheduling an appointment, submitting the contact form, live
  availability lookups — call the actual Next.js API routes under `app/api/*` via
  `fetch()`. Those routes validate input with Zod and mutate the mock in-memory store
  in `data/appointments.ts`.

This means the app already behaves like a real client/server system, not a static
prototype: appointments really get created, really get persisted for the life of the
server process, and really get validated.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/doctors` | List doctors, filter by `specialization`/`search` |
| GET | `/api/doctors/[id]` | Doctor by id or slug |
| GET | `/api/doctors/[id]/availability` | Availability slots, optional `?date=` |
| GET | `/api/services` | List services, filter by `category`/`search` |
| GET | `/api/services/[slug]` | Service by slug |
| GET / POST | `/api/appointments` | List / create appointments (Zod-validated) |
| GET / PATCH | `/api/appointments/[id]` | Fetch / cancel / reschedule |
| GET | `/api/search?q=` | Cross-entity search (doctors, services, blog) |
| POST | `/api/contact` | Contact form submission (Zod-validated) |

## Migrating to a real backend (NestJS + PostgreSQL + Prisma + Redis)

The UI never needs to change — only the implementation inside `services/*.ts` and the
API route handlers does:

```ts
// services/appointmentService.ts — today:
export async function createAppointment(input: CreateAppointmentInput) {
  const res = await fetch("/api/appointments", { method: "POST", ... });
  return res.json();
}

// Tomorrow, point the same function (or the Next.js API route it calls) at:
// POST https://api.aurea-dental.com/v1/appointments
// backed by NestJS -> Prisma -> PostgreSQL, with Redis caching availability.
```

Suggested order of migration:
1. Stand up NestJS resource modules mirroring `data/*.ts` (Doctor, Service,
   Appointment, Patient, AvailabilitySlot — the Prisma schema falls out of
   `types/index.ts` almost directly).
2. Point the Next.js API route handlers at the NestJS API instead of the local
   `data/` arrays (or remove the Next API routes entirely and have `services/*.ts`
   call NestJS directly with an absolute base URL).
3. Add Redis caching in front of `GET /doctors/:id/availability`, since that's the
   highest-read endpoint.
4. Layer in real authentication (`PATIENT` / `DOCTOR` / `ADMIN` roles are already
   modeled in `types/index.ts` as `Role`) and swap the mock "book without an account"
   flow for an authenticated one.

## Known limitations (by design, for a frontend prototype)

- **Data resets on server restart.** `data/appointments.ts` is an in-memory array,
  not a database. This is intentional for a prototype — see the migration section
  above.
- **`/appointments/[id]` for an unknown id returns HTTP 200 with the 404 page's
  content**, instead of a 404 status. This is a documented Next.js 14 App Router
  limitation with `notFound()` inside dynamically-rendered (non-prerenderable)
  segments — the correct not-found UI still renders, only the raw status code is
  affected. `doctors/[id]`, `services/[slug]`, and `blog/[slug]` don't have this
  issue because their datasets are finite and pre-rendered at build time
  (`generateStaticParams` + `dynamicParams = false`).
- **No authentication yet**, by spec — the data model and `Role` type are ready for
  it, but there's no login flow in this prototype.
