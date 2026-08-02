import Link from "next/link";
import Image from "next/image";
import { BlogPost } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { Clock } from "lucide-react";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-porcelain-alt">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <Badge tone="clinic" className="absolute left-3 top-3">
          {post.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-display text-lg font-semibold leading-snug text-ink">{post.title}</p>
        <p className="line-clamp-2 font-body text-sm text-ink-soft">{post.excerpt}</p>
        <div className="mt-2 flex items-center justify-between border-t border-ink/5 pt-3 font-mono text-xs text-ink-soft">
          <span>{formatDate(post.publishedAt)}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
}
