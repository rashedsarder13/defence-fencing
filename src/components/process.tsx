import { processSteps } from "@/content/business";

/** The four steps stand along a rail like posts in a fence line. */
export function Process() {
  return (
    <section aria-labelledby="process-heading" className="section-y">
      <div className="shell">
        <h2 id="process-heading" className="heading-xl max-w-[18ch]">
          From first call to finished fence
        </h2>
        <ol className="mt-12 grid lg:mt-16 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative border-l-[12px] border-olive-800 pb-12 pl-6 last:pb-0 lg:min-h-72 lg:pr-8 lg:pb-0"
            >
              {/* Rail joining this post to the next. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-20 hidden h-2.5 bg-timber-400 lg:block"
              />
              <span
                aria-hidden="true"
                className="display block text-5xl text-timber-600 lg:h-20 lg:pt-3"
              >
                {index + 1}
              </span>
              <h3 className="heading-md mt-3 lg:mt-9">{step.title}</h3>
              <p className="mt-2.5 max-w-[34ch] leading-relaxed text-stone-600">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
