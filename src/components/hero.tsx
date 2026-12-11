import { ArrowRight } from "lucide-react";
import { getImageProps } from "next/image";

import heroPortrait from "@/assets/images/brand/hero-portrait.jpg";
import heroLandscape from "@/assets/images/brand/hero.jpg";
import { ButtonLink } from "@/components/button-link";
import { EnquireLink } from "@/components/enquire-link";
import { Stars } from "@/components/stars";
import { business } from "@/content/business";

const shortcuts = [
  { label: "I need a new fence", serviceId: "fence-installation" },
  { label: "I need a fence replaced", serviceId: "fence-replacement" },
  { label: "I need a fence repaired", serviceId: "fence-repairs" },
];

export function Hero() {
  return (
    <section id="home" className="bg-olive-950 text-paper">
      <div className="relative isolate flex min-h-[max(37rem,calc(100svh-5.5rem))] flex-col justify-end overflow-hidden">
        <HeroPhoto />
        {/* Darkens only where the text sits, leaving the fence clear. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(23_28_19/0.97)_0%,rgb(23_28_19/0.86)_42%,rgb(23_28_19/0.55)_66%,rgb(23_28_19/0.08)_82%,rgb(23_28_19/0.65)_100%)] lg:bg-[linear-gradient(to_right,rgb(23_28_19/0.94)_0%,rgb(23_28_19/0.82)_32%,rgb(23_28_19/0.12)_66%,rgb(23_28_19/0)_100%),linear-gradient(to_bottom,rgb(23_28_19/0.7)_0%,rgb(23_28_19/0)_22%)]"
        />

        <div className="shell pt-64 pb-9 lg:pt-32 lg:pb-20">
          <h1 className="display text-[clamp(2.35rem,5.1vw,5rem)]">
            <span className="block">Strong Fences.</span>{" "}
            <span className="block">Beautiful Boundaries.</span>{" "}
            <span className="block">Work Done Right.</span>
          </h1>
          <p className="lede mt-6 max-w-[35rem] text-paper/90">
            Professional fencing solutions across Nottingham and surrounding
            areas. From new fence installations to replacements and repairs, we
            take pride in getting every job done right.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex lg:mt-10">
            <ButtonLink
              href="#contact"
              variant="timberLight"
              className="max-sm:px-2!"
            >
              Get a Free Quote
            </ButtonLink>
            <ButtonLink
              href="#our-work"
              variant="outlineLight"
              className="max-sm:px-2!"
            >
              Explore Our Work
            </ButtonLink>
          </div>

          <a
            href={business.links.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex min-h-11 items-center gap-3"
          >
            <span className="text-timber-400">
              <Stars />
            </span>
            <span className="underline decoration-paper/40 underline-offset-4 transition-colors group-hover:decoration-paper">
              Rated {business.rating.score}/{business.rating.outOf} on Google
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="shell">
        <ul className="grid divide-paper/15 max-md:divide-y md:grid-cols-3 md:divide-x">
          {shortcuts.map((item) => (
            <li key={item.serviceId} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <EnquireLink
                serviceId={item.serviceId}
                className="group flex min-h-15 items-center justify-between gap-4 font-medium transition-colors hover:text-timber-300 md:min-h-22 lg:text-lg"
              >
                {item.label}
                <ArrowRight
                  className="size-5 text-timber-400 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </EnquireLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A tall crop for phones and the full photo for wider screens. */
function HeroPhoto() {
  const shared = {
    alt: "Timber fence and matching gate with horizontal boards, beside a garden with mature trees",
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  } as const;
  const { props: wide } = getImageProps({ ...shared, src: heroLandscape });
  const { props: tall } = getImageProps({ ...shared, src: heroPortrait });

  return (
    <picture>
      <source
        media="(min-width: 40rem)"
        srcSet={wide.srcSet}
        sizes="(max-aspect-ratio: 9/5) 180vh, 100vw"
        width={wide.width}
        height={wide.height}
      />
      <img
        {...tall}
        alt={shared.alt}
        className="hero-image absolute inset-0 -z-20 size-full object-cover object-[30%_0%] sm:origin-right sm:object-[85%_50%] lg:object-[100%_60%]"
      />
    </picture>
  );
}
