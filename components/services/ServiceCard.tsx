import Link from "next/link";
import Image from "next/image";
import { Service } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight, Clock } from "lucide-react";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-porcelain-alt">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <Badge tone="clinic" className="absolute left-3 top-3">
          {service.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-lg font-semibold text-ink">{service.name}</p>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-clinic opacity-0 transition group-hover:opacity-100" />
        </div>
        <p className="line-clamp-2 font-body text-sm text-ink-soft">
          {service.shortDescription}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-ink/5 pt-3">
          <span className="flex items-center gap-1.5 font-mono text-xs text-ink-soft">
            <Clock className="h-3.5 w-3.5" />
            {service.duration}
          </span>
          <span className="font-mono text-sm font-semibold text-clinic-dark">
            from {formatCurrency(service.startingPrice)}
          </span>
        </div>
      </div>
    </Link>
  );
}
