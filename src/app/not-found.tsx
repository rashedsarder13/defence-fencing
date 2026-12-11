import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { business } from "@/content/business";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="shell flex min-h-[80svh] flex-col items-start justify-center pt-32 pb-20 outline-none"
      >
        <h1 className="heading-xl">There’s a gap in the fence here</h1>
        <p className="lede mt-5 max-w-[46ch] text-stone-600">
          We couldn’t find that page. Head back to the homepage, or call us if
          you need a hand.
        </p>
        <div className="mt-8 flex flex-col gap-3 self-stretch sm:flex-row">
          <ButtonLink href="/#home" variant="timber">
            Back to the homepage
          </ButtonLink>
          <ButtonLink href={business.phone.href} variant="outlineDark">
            Call {business.phone.display}
          </ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
