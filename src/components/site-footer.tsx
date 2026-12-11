import Link from "next/link";

import { EnquireLink } from "@/components/enquire-link";
import { Logo } from "@/components/logo";
import { business, navigation } from "@/content/business";
import { photoCredits } from "@/content/photo-credits";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

const hasIllustrative = projects.some((project) => project.illustrative);

const linkClasses =
  "inline-flex min-h-11 items-center text-olive-200 underline decoration-transparent underline-offset-4 transition-colors hover:text-paper hover:decoration-paper lg:min-h-9";

export function SiteFooter() {
  return (
    <footer className="bg-olive-950 text-paper">
      <div className="shell grid gap-x-12 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo markClassName="text-timber-400" />
          <a
            href={business.phone.href}
            className="display mt-8 block text-[clamp(1.9rem,3vw,2.6rem)] hover:text-timber-300"
          >
            {business.phone.international}
          </a>
          <p className="mt-4 max-w-[34ch] leading-relaxed text-olive-200">
            Fencing contractor covering {business.areas.primary} and{" "}
            {business.areas.also}.
          </p>
          <a
            href={business.links.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClasses} mt-2`}
          >
            Find us on Google Maps
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="text-lg font-semibold">Explore</h2>
          <ul className="mt-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-4">
          <h2 className="text-lg font-semibold">Services</h2>
          <ul className="mt-3">
            {services.map((service) => (
              <li key={service.id}>
                <EnquireLink serviceId={service.id} className={linkClasses}>
                  {service.title}
                </EnquireLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-paper/15 max-md:pb-15">
        <div className="shell flex flex-col gap-x-10 gap-y-2 py-6 text-sm text-olive-200 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}
          </p>
          {photoCredits.length > 0 && (
            <p>
              {hasIllustrative &&
                "Photography is illustrative and does not show completed projects. "}
              <Link href="/photo-credits" className="underline underline-offset-2">
                Photo credits
              </Link>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
