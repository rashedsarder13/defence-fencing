import { ArrowUpRight, Phone } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { business } from "@/content/business";
import { coverageMap as map } from "@/content/coverage-map";

const places = [
  { ...map.nottingham, name: business.areas.primary, main: true },
  { ...map.loughborough, name: business.areas.also, main: false },
];

export function ServiceArea() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="overflow-hidden bg-olive-900 text-paper"
    >
      <div className="shell grid gap-x-16 lg:grid-cols-12 lg:items-center">
        <div className="py-[clamp(4.5rem,9vw,8.5rem)] max-lg:pb-4 lg:col-span-5">
          <h2 id="areas-heading" className="heading-xl">
            Fencing contractors for Nottingham and Loughborough
          </h2>
          <p className="lede mt-6 text-olive-200">
            {business.areas.primary} is our main area, and we also cover{" "}
            {business.areas.also}. If you’re nearby, call with your postcode and
            we’ll tell you whether we can help.
          </p>
          <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-4 sm:flex-row sm:items-center">
            <ButtonLink href={business.phone.href} variant="timberLight">
              <Phone className="size-4" aria-hidden="true" />
              Call {business.phone.display}
            </ButtonLink>
            <a
              href={business.links.googleListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
            >
              Open in Google Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="max-lg:-mx-5 lg:col-span-7">
          {/* A larger target for the Google Maps link beside it. */}
          <a
            href={business.links.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="block"
          >
            <svg viewBox={`0 0 ${map.width} ${map.height}`} className="w-full overflow-visible">
              <defs>
                {/* Lets the rivers fade out before they reach the text. */}
                <linearGradient
                  id="river"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  x2="160"
                >
                  <stop stopColor="var(--color-olive-200)" stopOpacity="0" />
                  <stop
                    offset="1"
                    stopColor="var(--color-olive-200)"
                    stopOpacity="0.7"
                  />
                </linearGradient>
              </defs>
              <path
                d={map.nottinghamBoundary}
                className="fill-olive-700 stroke-olive-200/50"
                strokeWidth="1.5"
              />
              <g
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
                stroke="url(#river)"
              >
                <path d={map.trent} strokeWidth="5" />
                <path d={map.soar} strokeWidth="3" />
              </g>
              {places.map((place) => {
                const half = place.main ? 11 : 8;
                return (
                  <g key={place.name}>
                    <rect
                      x={place.x - half}
                      y={place.y - half}
                      width={half * 2}
                      height={half * 2}
                      className="fill-timber-400"
                    />
                    <text
                      x={place.x - half - 13}
                      y={place.y + half + 1}
                      textAnchor="end"
                      className={`fill-paper font-bold [font-stretch:112%] ${
                        place.main ? "text-[38px]" : "text-[30px]"
                      }`}
                    >
                      {place.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </a>
          <p className="relative pb-5 text-sm text-olive-200 max-lg:bg-olive-900 max-lg:px-5 max-lg:pt-3">
            Map data ©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              OpenStreetMap contributors
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
