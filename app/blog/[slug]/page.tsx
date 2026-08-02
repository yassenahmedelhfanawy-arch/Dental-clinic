import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/services/blogService";
import { Badge } from "@/components/ui/Badge";
import { BlogCard } from "@/components/blog/BlogCard";
import { LinkButton } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import { Clock, CalendarDays, User } from "lucide-react";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

// Fixed, known article set — anything outside the generated set is a
// genuine 404 rather than a candidate for on-demand rendering.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  return { title: post ? `${post.title} — Aurea Dental` : "Journal — Aurea Dental" };
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const allPosts = await getBlogPosts();
  const related = allPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);

  return (
    <div>
      <section className="relative h-[38vh] min-h-[280px] w-full overflow-hidden bg-ink sm:h-[46vh]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="container-clinic relative flex h-full max-w-3xl flex-col justify-end pb-8">
          <Badge tone="sunrise" className="w-fit">
            {post.category}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            {post.title}
          </h1>
        </div>
      </section>

      <div className="container-clinic max-w-3xl py-10 sm:py-14">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-ink/10 pb-6 font-body text-sm text-ink-soft">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4 text-clinic" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-clinic" /> {formatDate(post.publishedAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-clinic" /> {post.readTime}
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          {post.content.map((paragraph, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-clinic-light/40 py-10 text-center">
          <p className="font-display text-xl font-semibold text-ink">Have a question about this?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/booking">
              <CalendarDays className="h-4 w-4" />
              Book an Appointment
            </LinkButton>
            <LinkButton href="/faq" variant="outline">
              Read the FAQ
            </LinkButton>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-xl font-semibold text-ink">More on {post.category}</h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
