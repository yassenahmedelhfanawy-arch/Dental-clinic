import { cn } from "@/lib/utils";

type Tone = "clinic" | "sunrise" | "clay" | "neutral";

const toneClasses: Record<Tone, string> = {
  clinic: "bg-clinic-light text-clinic-dark",
  sunrise: "bg-sunrise-light text-sunrise-dark",
  clay: "bg-clay-light text-clay",
  neutral: "bg-porcelain-alt text-ink-soft",
};

export function Badge({
  tone = "clinic",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wide",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
