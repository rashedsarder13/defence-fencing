import { business } from "@/content/business";
import { services } from "@/content/services";
import { configuredSiteUrl } from "@/lib/site-url";

/**
 * Business data for search engines, using verified facts only. There is no
 * street address or opening hours because neither is confirmed. The Google
 * rating is left out on purpose: Google's guidelines don't allow a business to
 * mark up ratings collected on another site.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    description:
      "Fencing contractor for fence installation, replacement and repairs in Nottingham and Loughborough.",
    telephone: business.phone.e164,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.areas.primary,
      addressCountry: "GB",
    },
    hasMap: business.links.googleListing,
    areaServed: [business.areas.primary, business.areas.also].map((name) => ({
      "@type": "City",
      name,
    })),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
    ...(configuredSiteUrl && {
      "@id": new URL("/#business", configuredSiteUrl).href,
      url: configuredSiteUrl.href,
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
