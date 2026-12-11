import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { Stars } from "@/components/stars";
import { business, verifiedReviews } from "@/content/business";

export function Reviews() {
  const { score, outOf, count } = business.rating;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-y bg-timber-700 text-paper"
    >
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="display text-[clamp(7rem,19vw,16.5rem)] leading-[0.8]! tracking-[-0.05em]!">
            {score}
            <span className="sr-only"> out of {outOf} on Google</span>
          </p>
          <p className="mt-8 text-timber-300 lg:mt-10">
            <Stars className="size-8" />
          </p>
        </div>
        <div className="lg:col-span-6">
          <h2 id="reviews-heading" className="heading-xl">
            Rated {score} out of {outOf} by our customers on Google
          </h2>
          <p className="lede mt-5 max-w-[34rem] text-paper/90">
            That score comes from {count} Google reviews. Read what customers
            said, in their own words, on our listing.
          </p>
          <ButtonLink
            href={business.links.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlineLight"
            className="mt-8"
          >
            Read our Google reviews
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </ButtonLink>
        </div>

        {verifiedReviews.length > 0 && (
          <ul className="mt-6 grid gap-10 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
            {verifiedReviews.map((review) => (
              <li key={review.url + review.name} className="border-t border-paper/35 pt-6">
                <figure>
                  <blockquote className="text-lg leading-relaxed">
                    <p>“{review.quote}”</p>
                  </blockquote>
                  <figcaption className="mt-4">
                    <a
                      href={review.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
                    >
                      {review.name}, on Google
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
