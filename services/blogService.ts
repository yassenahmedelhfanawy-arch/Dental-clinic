import { blogPosts } from "@/data/blog";
import { BlogPost } from "@/types";
import { delay } from "@/lib/delay";

export async function getBlogPosts(category?: string): Promise<BlogPost[]> {
  await delay();
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  if (!category || category === "all") return sorted;
  return sorted.filter((p) => p.category === category);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  await delay();
  return blogPosts.find((p) => p.slug === slug) ?? null;
}

export async function getBlogCategories(): Promise<string[]> {
  await delay(150);
  return Array.from(new Set(blogPosts.map((p) => p.category)));
}
