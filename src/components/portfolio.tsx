import { Gallery } from "@/components/gallery";
import { business } from "@/content/business";
import { projects } from "@/content/projects";

const hasIllustrative = projects.some((project) => project.illustrative);

export function Portfolio() {
  return (
    <section id="our-work" aria-labelledby="work-heading" className="section-y">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="work-heading" className="heading-xl lg:col-span-7">
            See what a good fence does for a garden
          </h2>
          {hasIllustrative && (
            <p className="leading-relaxed text-stone-600 lg:col-span-5">
              Photos marked “Illustrative” show types of fencing work. They are
              not completed {business.shortName} projects.
            </p>
          )}
        </div>
        <Gallery />
      </div>
    </section>
  );
}
