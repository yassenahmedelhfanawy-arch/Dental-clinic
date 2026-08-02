import { SearchX, LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon = SearchX,
  title,
  description,
}: {
  icon?: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink/15 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-porcelain-alt">
        <Icon className="h-5 w-5 text-ink-soft" />
      </div>
      <p className="font-body text-base font-semibold text-ink">{title}</p>
      <p className="max-w-sm font-body text-sm text-ink-soft">{description}</p>
    </div>
  );
}
