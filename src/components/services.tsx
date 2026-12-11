import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { EnquireLink } from "@/components/enquire-link";
import { services } from "@/content/services";

/** Narrow and wide bays alternate down the page, in catalogue order. */
const spans = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="pb-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="shell">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="services-heading" className="heading-xl lg:col-span-7">
            Fencing in Nottingham, from a single panel to a full boundary
          </h2>
          <p className="lede text-stone-600 lg:col-span-5">
            Choose the closest match and we’ll carry it into the quote form for
            you. Not sure what the job needs? Ask anyway.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-y-20">
          {services.map((service, index) => {
            const span = spans[index % spans.length];
            return (
              <li key={service.id} className={span}>
                <EnquireLink
                  serviceId={service.id}
                  className="group flex h-full flex-col"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-stone-200 lg:aspect-auto lg:h-[27rem]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      placeholder="blur"
                      sizes={`(min-width: 1440px) ${span.endsWith("7") ? 760 : 540}px, (min-width: 1024px) ${span.endsWith("7") ? 55 : 40}vw, (min-width: 640px) 46vw, 92vw`}
                      style={{ objectPosition: service.focus }}
                      className="object-cover transition-transform duration-[1100ms] ease-settle group-hover:scale-[1.035]"
                    />
                  </span>
                  <h3 className="heading-md mt-6">{service.title}</h3>
                  <span className="mt-2.5 block max-w-[52ch] leading-relaxed text-stone-600">
                    {service.description}
                  </span>
                  <span className="mt-auto flex min-h-11 items-center gap-2 pt-3 font-semibold text-timber-600 underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-timber-600">
                    {service.enquire}
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </EnquireLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
