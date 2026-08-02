"use client";

import { Service } from "@/types";
import { formatCurrency, cn } from "@/lib/utils";
import { Check, Clock } from "lucide-react";

export function ServiceStep({
  services,
  selectedId,
  onSelect,
}: {
  services: Service[];
  selectedId?: string;
  onSelect: (serviceId: string) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        What treatment are you here for?
      </h2>
      <p className="mt-1 font-body text-sm text-ink-soft">
        Choose a service to see doctors who specialize in it.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const active = service.id === selectedId;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelect(service.id)}
              className={cn(
                "flex flex-col gap-2 rounded-2xl border p-4 text-left transition",
                active
                  ? "border-clinic bg-clinic-light/50 ring-2 ring-clinic"
                  : "border-ink/10 bg-white hover:border-clinic-light hover:bg-clinic-light/20"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-body text-sm font-semibold text-ink">{service.name}</p>
                {active && (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-clinic text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </div>
              <p className="line-clamp-2 font-body text-xs text-ink-soft">
                {service.shortDescription}
              </p>
              <div className="mt-1 flex items-center justify-between font-mono text-xs text-ink-soft">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {service.duration}
                </span>
                <span className="font-semibold text-clinic-dark">
                  from {formatCurrency(service.startingPrice)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
