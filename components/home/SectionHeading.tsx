import { LinkButton } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  linkHref,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  linkHref?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:mb-10">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-clinic">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-2 max-w-xl font-body text-sm text-ink-soft sm:text-base">{description}</p>
        )}
      </div>
      {linkHref && linkLabel && (
        <LinkButton href={linkHref} variant="outline">
          {linkLabel}
          <ArrowRight className="h-4 w-4" />
        </LinkButton>
      )}
    </div>
  );
}
