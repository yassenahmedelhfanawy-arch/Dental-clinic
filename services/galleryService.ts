import { galleryItems } from "@/data/gallery";
import { GalleryItem } from "@/types";
import { delay } from "@/lib/delay";

export async function getGalleryItems(treatmentSlug?: string): Promise<GalleryItem[]> {
  await delay();
  if (!treatmentSlug || treatmentSlug === "all") return [...galleryItems];
  return galleryItems.filter((g) => g.treatmentSlug === treatmentSlug);
}
