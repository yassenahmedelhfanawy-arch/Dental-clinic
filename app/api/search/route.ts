import { NextRequest, NextResponse } from "next/server";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";

export interface SearchResultItem {
  type: "doctor" | "service" | "blog";
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").toLowerCase().trim();

  if (!q || q.length < 2) {
    return NextResponse.json({ success: true, data: [] });
  }

  const results: SearchResultItem[] = [];

  doctors
    .filter(
      (d) =>
        d.fullName.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q)
    )
    .forEach((d) =>
      results.push({
        type: "doctor",
        id: d.id,
        title: d.fullName,
        subtitle: d.specialization,
        href: `/doctors/${d.slug}`,
        image: d.photo,
      })
    );

  services
    .filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    )
    .forEach((s) =>
      results.push({
        type: "service",
        id: s.id,
        title: s.name,
        subtitle: s.category,
        href: `/services/${s.slug}`,
        image: s.image,
      })
    );

  blogPosts
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
    .forEach((p) =>
      results.push({
        type: "blog",
        id: p.id,
        title: p.title,
        subtitle: p.category,
        href: `/blog/${p.slug}`,
        image: p.coverImage,
      })
    );

  return NextResponse.json({ success: true, data: results.slice(0, 12) });
}
