import type { Metadata } from "next";

import { Contact } from "@/components/contact";
import { FenceStyles } from "@/components/fence-styles";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { MobileCta } from "@/components/mobile-cta";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { Reviews } from "@/components/reviews";
import { ServiceArea } from "@/components/service-area";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { StructuredData } from "@/components/structured-data";
import { Trust } from "@/components/trust";
import { WhyUs } from "@/components/why-us";
import { configuredSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = configuredSiteUrl
  ? { alternates: { canonical: "/" } }
  : {};

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <SkipLink />
      <SiteHeader overlay />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Trust />
        <Services />
        <FenceStyles />
        <Portfolio />
        <WhyUs />
        <Reviews />
        <Process />
        <ServiceArea />
        <Contact />
        <FinalCta />
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  );
}
