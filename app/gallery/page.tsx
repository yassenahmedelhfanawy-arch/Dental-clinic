import { getGalleryItems } from "@/services/galleryService";
import { getServices } from "@/services/serviceService";
import { GalleryFilterBar } from "@/components/gallery/GalleryFilterBar";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { ImageOff } from "lucide-react";

export const metadata = { title: "Gallery — Aurea Dental" };

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: { treatment?: string };
}) {
  const [items, services] = await Promise.all([
    getGalleryItems(searchParams.treatment),
    getServices(),
  ]);

  const treatments = services
    .filter((s) => items.some((i) => i.treatmentSlug === s.slug) || true)
    .map((s) => ({ slug: s.slug, name: s.name }))
    .filter((t, i, arr) => arr.findIndex((x) => x.slug === t.slug) === i);

  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">Gallery</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Real results, real patients
        </h1>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">
          Browse before &amp; after cases and a look inside our clinic. Tap any photo for a closer look.
        </p>
      </div>

      <GalleryFilterBar treatments={treatments} />

      <div className="mt-8">
        {items.length === 0 ? (
          <EmptyState
            icon={ImageOff}
            title="No photos for this treatment yet"
            description="Try a different treatment filter to see more gallery items."
          />
        ) : (
          <GalleryGrid items={items} />
        )}
      </div>
    </div>
  );
}
