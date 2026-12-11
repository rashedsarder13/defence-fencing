import { ArrowUpRight, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Stars } from "@/components/stars";
import { business } from "@/content/business";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y bg-stone-200"
    >
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 id="contact-heading" className="heading-xl">
              Need a New Fence or a Replacement?
            </h2>
            <p className="lede mt-6 max-w-[34rem] text-stone-600">
              Tell us a little about your project and get in touch with Defence
              Fencing to discuss your requirements.
            </p>

            <p className="mt-9 font-medium">Prefer to talk it through?</p>
            <a
              href={business.phone.href}
              className="display mt-2 inline-flex items-center gap-3 text-[clamp(1.75rem,3vw,2.5rem)] hover:text-timber-600"
            >
              <Phone
                className="size-[0.7em] text-timber-600"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              {business.phone.international}
            </a>

            <ul className="mt-8 max-w-[30rem]">
              <li className="flex gap-3 border-t border-ink/20 py-4">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-timber-600"
                  aria-hidden="true"
                />
                <span>
                  Covering {business.areas.primary} and {business.areas.also}
                </span>
              </li>
              <li className="border-t border-ink/20 py-2">
                <a
                  href={business.links.googleListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 flex-wrap items-center gap-x-3"
                >
                  <span className="text-timber-600">
                    <Stars />
                  </span>
                  <span className="inline-flex items-center gap-1.5 underline decoration-ink/30 underline-offset-4 group-hover:decoration-ink">
                    {business.rating.score}/{business.rating.outOf} on Google Maps
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-paper p-5 sm:p-9 lg:col-span-7 lg:p-12 max-sm:-mx-5">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
