import Image from "next/image";

import workmanship from "@/assets/images/brand/workmanship.jpg";
import { strengths } from "@/content/business";

export function WhyUs() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-stone-200 lg:grid lg:grid-cols-12"
    >
      <div className="relative h-80 overflow-hidden sm:h-[28rem] lg:col-span-5 lg:h-auto">
        <Image
          src={workmanship}
          alt="Person drilling a length of timber at a workbench covered in hand tools"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 60rem, 100vw"
          className="settle object-cover object-[45%_50%]"
        />
      </div>

      <div className="section-y px-[clamp(1.25rem,4.5vw,4.5rem)] lg:col-span-7 lg:pl-[clamp(3rem,5vw,5.5rem)]">
        <div className="max-w-[52rem]">
          <h2 id="about-heading" className="heading-xl text-[clamp(2rem,3.6vw,3.4rem)]!">
            Why Homeowners Choose Defence Fencing
          </h2>
          <p className="lede mt-6 max-w-[42rem] text-stone-600">
            We believe a good fencing job is about more than putting up panels.
            It’s about understanding what the customer needs, doing the work
            properly, and leaving them happy with the result.
          </p>
          <ul className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {strengths.map((strength) => (
              <li key={strength.title}>
                <h3 className="text-xl font-semibold">{strength.title}</h3>
                <p className="mt-1.5 leading-relaxed text-stone-600">
                  {strength.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
