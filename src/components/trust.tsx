import { ArrowUpRight } from "lucide-react";

import { Stars } from "@/components/stars";
import { business } from "@/content/business";

const facts = [
  {
    title: "Local to Nottingham",
    text: `A Nottingham-area fencing contractor, also covering ${business.areas.also}.`,
  },
  {
    title: "Reliable and efficient",
    text: "We turn up to get the job done, and to get it done right.",
  },
  {
    title: "Focused on the customer",
    text: "We listen first, then talk through what suits your garden.",
  },
];

export function Trust() {
  return (
    <section aria-labelledby="trust-heading" className="section-y">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="trust-heading" className="sr-only">
            Why people trust {business.shortName}
          </h2>
          <figure>
            <blockquote className="heading-xl">
              <p>“{business.statement}”</p>
            </blockquote>
            <figcaption className="mt-7 text-lg text-stone-600">
              {business.name}
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-5 lg:border-l-[10px] lg:border-olive-700 lg:pl-12">
          <a
            href={business.links.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className="flex items-end gap-5">
              <span className="display text-7xl">{business.rating.score}</span>
              <span className="pb-1">
                <span className="text-timber-600">
                  <Stars className="size-5" />
                </span>
                <span className="mt-1 block font-medium">
                  out of {business.rating.outOf} from {business.rating.count}{" "}
                  Google reviews
                </span>
              </span>
            </span>
            <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-timber-600 underline decoration-timber-600/40 underline-offset-4 group-hover:decoration-timber-600">
              See us on Google Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
          <ul className="mt-6">
            {facts.map((fact) => (
              <li key={fact.title} className="border-t border-stone-300 py-5 last:pb-0">
                <h3 className="text-lg font-semibold">{fact.title}</h3>
                <p className="mt-1 leading-relaxed text-stone-600">{fact.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
