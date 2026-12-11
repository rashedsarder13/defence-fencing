import { Star } from "lucide-react";

import { business } from "@/content/business";

/** Five stars, drawn as decoration. Always pair with the score in text. */
export function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span aria-hidden="true" className="inline-flex gap-0.5">
      {Array.from({ length: business.rating.outOf }, (_, index) => (
        <Star key={index} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}
