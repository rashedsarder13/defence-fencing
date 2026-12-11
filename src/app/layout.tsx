import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { business } from "@/content/business";
import { configuredSiteUrl, siteUrl } from "@/lib/site-url";

import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Fencing Contractors Nottingham | Defence Fencing LTD";
const description =
  "Fence installation, replacement and repairs in Nottingham and Loughborough. Rated 5.0/5 on Google. Call 0115 795 3454 or request a free fencing quote.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: `%s | ${business.name}` },
  description,
  applicationName: business.name,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: business.name,
    title,
    description,
    ...(configuredSiteUrl && { url: "/" }),
  },
  twitter: { card: "summary_large_image", title, description },
  // Until a live domain is configured this is a preview, so keep it out of search.
  ...(!configuredSiteUrl && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: "#171c13",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
