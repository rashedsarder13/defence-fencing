import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { business } from "@/content/business";
import { licenceUrls, photoCredits } from "@/content/photo-credits";

export const metadata: Metadata = {
  title: "Photo credits",
  description: `Sources and licences for the illustrative photography on the ${business.name} website.`,
  robots: { index: false, follow: true },
};

export default function PhotoCreditsPage() {
  const link =
    "underline decoration-ink/35 underline-offset-4 hover:decoration-ink";

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="shell pt-36 pb-24 outline-none lg:pt-44"
      >
        <h1 className="heading-xl">Photo credits</h1>
        <p className="lede mt-5 max-w-[60ch] text-stone-600">
          These photographs illustrate types of fencing. None of them shows work
          by {business.name}. Photos have been resized and cropped, and some have
          had their colour adjusted.
        </p>
        <ul className="mt-10 max-w-4xl">
          {photoCredits.map((credit) => (
            <li
              key={credit.file}
              className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-stone-300 py-4"
            >
              <span>
                <a href={credit.url} className={`font-semibold ${link}`}>
                  {credit.title}
                </a>
                {credit.author && ` by ${credit.author}`}
              </span>
              <a href={licenceUrls[credit.licence]} className={link}>
                {credit.licence}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
