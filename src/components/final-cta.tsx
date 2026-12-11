import { Phone } from "lucide-react";
import Image from "next/image";

import closingGarden from "@/assets/images/brand/closing-garden.jpg";
import { ButtonLink } from "@/components/button-link";
import { business } from "@/content/business";

export function FinalCta() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="relative isolate flex min-h-[42rem] items-end overflow-hidden bg-olive-950 text-paper lg:min-h-[46rem]"
    >
      <Image
        src={closingGarden}
        alt="Irises and pink roses flowering above a wooden garden fence"
        fill
        placeholder="blur"
        sizes="100vw"
        className="settle -z-20 object-cover object-[50%_40%] lg:object-[50%_64%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(23_28_19/0.96)_0%,rgb(23_28_19/0.82)_52%,rgb(23_28_19/0.1)_90%)] lg:bg-[linear-gradient(to_top,rgb(23_28_19/0.94)_0%,rgb(23_28_19/0.72)_36%,rgb(23_28_19/0)_68%)]"
      />
      <div className="shell grid gap-x-16 gap-y-7 py-14 lg:grid-cols-12 lg:items-end lg:py-18">
        <h2
          id="closing-heading"
          className="display text-[clamp(2.25rem,4.9vw,4.5rem)] lg:col-span-7"
        >
          Let’s Get Your Garden Looking Its Best.
        </h2>
        <div className="lg:col-span-5">
          <p className="lede text-paper/90">
            Whether you need new fencing, a replacement, or repairs, get in touch
            and let’s discuss your project.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" variant="timberLight">
              Request a Quote Today
            </ButtonLink>
            <ButtonLink href={business.phone.href} variant="outlineLight">
              <Phone className="size-4" aria-hidden="true" />
              {business.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
