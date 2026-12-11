import Image from "next/image";

import { FenceAnatomy } from "@/components/fence-anatomy";
import { StyleRail } from "@/components/style-rail";
import { fenceStyles } from "@/content/fence-styles";

const hasUnconfirmed = fenceStyles.some((style) => !style.confirmed);

export function FenceStyles() {
  return (
    <section
      id="styles"
      aria-label="Fencing styles and parts"
      className="section-y overflow-hidden bg-olive-900 text-paper"
    >
      {fenceStyles.length > 0 && (
        <div className="mb-20 lg:mb-28">
          <div className="shell grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 className="heading-xl lg:col-span-7">
              Find the style that suits your garden
            </h2>
            {hasUnconfirmed && (
              <p className="lede text-olive-200 lg:col-span-5">
                These are examples to help you picture the options. Tell us which
                you like and we’ll confirm what’s available for your job.
              </p>
            )}
          </div>

          {/* Panels slot between concrete posts above a gravel board. */}
          <div className="mt-12 lg:mt-16">
            <StyleRail>
              {fenceStyles.map((style) => (
                <li
                  key={style.id}
                  className="w-[min(80vw,25rem)] shrink-0 snap-start"
                >
                  <div className="border-l-[12px] border-stone-300 pt-3">
                    <div className="relative h-64 overflow-hidden lg:h-72">
                      <Image
                        src={style.image}
                        alt={style.alt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 500px) 400px, 80vw"
                        style={{ objectPosition: style.focus }}
                        className="object-cover"
                      />
                    </div>
                    <div className="h-5 bg-stone-300/85" aria-hidden="true" />
                  </div>
                  <div className="pt-6 pr-8 pl-3">
                    <h3 className="heading-md">{style.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-olive-200">
                      {style.description}
                    </p>
                  </div>
                </li>
              ))}
            </StyleRail>
          </div>
        </div>
      )}

      <div className="shell">
        <FenceAnatomy />
      </div>
    </section>
  );
}
