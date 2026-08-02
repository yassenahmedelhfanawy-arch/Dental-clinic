import Image from "next/image";
import { Testimonial } from "@/types";
import { StarRating } from "@/components/ui/StarRating";
import { Quote } from "lucide-react";
import { formatDate } from "@/lib/utils";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-6">
      <Quote className="h-6 w-6 text-sunrise" />
      <p className="flex-1 font-body text-sm leading-relaxed text-ink">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <StarRating rating={testimonial.rating} />
      <div className="flex items-center gap-3 border-t border-ink/5 pt-4">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-porcelain-alt">
          <Image src={testimonial.patientPhoto} alt={testimonial.patientName} fill sizes="40px" className="object-cover" />
        </div>
        <div>
          <p className="font-body text-sm font-semibold text-ink">{testimonial.patientName}</p>
          <p className="font-body text-xs text-ink-soft">{formatDate(testimonial.date)}</p>
        </div>
      </div>
    </div>
  );
}
