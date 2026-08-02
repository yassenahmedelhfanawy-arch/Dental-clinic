import { getBlogPosts, getBlogCategories } from "@/services/blogService";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogFilterBar } from "@/components/blog/BlogFilterBar";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata = { title: "Journal — Aurea Dental" };

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const [posts, categories] = await Promise.all([
    getBlogPosts(searchParams.category),
    getBlogCategories(),
  ]);

  return (
    <div className="container-clinic py-12 sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">Journal</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Notes from our clinical team
        </h1>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">
          Straightforward explainers on treatments, prevention, and what to actually expect.
        </p>
      </div>

      <BlogFilterBar categories={categories} />

      <div className="mt-8">
        {posts.length === 0 ? (
          <EmptyState
            title="No articles in this category"
            description="Try a different category to see more articles."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
