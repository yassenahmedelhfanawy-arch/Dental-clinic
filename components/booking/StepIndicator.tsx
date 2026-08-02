"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WizardStep {
  key: string;
  label: string;
}

// Quadratic bezier point at parameter t, matching the arc drawn below.
function pointOnArc(t: number) {
  const p0 = { x: 40, y: 80 };
  const p1 = { x: 600, y: 4 };
  const p2 = { x: 1160, y: 80 };
  const x = (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * p1.x + t ** 2 * p2.x;
  const y = (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * p1.y + t ** 2 * p2.y;
  return { x, y };
}

export function StepIndicator({
  steps,
  currentIndex,
}: {
  steps: WizardStep[];
  currentIndex: number;
}) {
  const points = steps.map((_, i) => pointOnArc(i / (steps.length - 1)));

  return (
    <div className="w-full">
      <svg viewBox="0 0 1200 100" className="w-full" aria-hidden="true">
        <path
          d="M40,80 Q600,4 1160,80"
          fill="none"
          stroke="#DCEAE4"
          strokeWidth={3}
        />
        <path
          d="M40,80 Q600,4 1160,80"
          fill="none"
          stroke="#1F6F5C"
          strokeWidth={3}
          strokeDasharray="1600"
          strokeDashoffset={1600 - (1600 * currentIndex) / (steps.length - 1)}
          className="transition-all duration-500 ease-out"
        />
        {points.map((p, i) => (
          <g key={steps[i].key} transform={`translate(${p.x}, ${p.y})`}>
            <circle
              r={16}
              fill={i <= currentIndex ? "#1F6F5C" : "#FFFFFF"}
              stroke={i <= currentIndex ? "#1F6F5C" : "#DCEAE4"}
              strokeWidth={2}
              className="transition-colors duration-300"
            />
            {i < currentIndex ? (
              <foreignObject x={-8} y={-8} width={16} height={16}>
                <Check className="h-4 w-4 text-white" strokeWidth={3} />
              </foreignObject>
            ) : (
              <text
                x={0}
                y={5}
                textAnchor="middle"
                fontSize={13}
                fontFamily="var(--font-plex-mono)"
                fill={i === currentIndex ? "#FFFFFF" : "#4B5A54"}
              >
                {i + 1}
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="mt-1 grid grid-cols-3 gap-1 sm:grid-cols-6">
        {steps.map((step, i) => (
          <p
            key={step.key}
            className={cn(
              "text-center font-body text-[11px] font-medium sm:text-xs",
              i === currentIndex ? "text-clinic-dark" : "text-ink-soft/60"
            )}
          >
            {step.label}
          </p>
        ))}
      </div>
    </div>
  );
}
