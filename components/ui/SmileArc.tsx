import { cn } from "@/lib/utils";

/**
 * The signature visual motif of the site: a single continuous arc, echoing
 * both a dental arch and a smile line. Used behind the hero headline, as a
 * section divider, and (in the booking flow) as the shape the step
 * indicator travels along instead of a generic numbered stepper.
 */
export function SmileArc({
  className,
  stroke = "#1F6F5C",
  strokeWidth = 2,
  flat = false,
}: {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  flat?: boolean;
}) {
  const d = flat
    ? "M0,40 Q300,90 600,40 T1200,40"
    : "M0,60 Q300,180 600,60 T1200,60";

  return (
    <svg
      viewBox="0 0 1200 120"
      className={cn("smile-divider", className)}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray="1000"
        className="animate-draw-arc"
      />
    </svg>
  );
}
