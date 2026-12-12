import type { Metadata } from "next";
import { Footer } from "@/components/shell/Footer";
import { Header } from "@/components/shell/Header";
import {
  contactDetails,
  siteUrl,
  studioLocation,
  studioServiceAreas,
} from "@/lib/site-content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Studio Hire in Gqeberha (Port Elizabeth) | Studio GQ",
    template: "%s | Studio GQ",
  },
  description:
    "Hire Studio GQ in Fairview, Gqeberha for film, photography, podcasts and greenscreen shoots. Check dates and studio rates from R2,500 for four hours.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteUrl,
    siteName: "Studio GQ",
    title: "Studio Hire in Gqeberha (Port Elizabeth) | Studio GQ",
    description:
      "A purpose-built film, video, photography, podcast and greenscreen studio in Gqeberha | Port Elizabeth, Eastern Cape.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Studio GQ — Create Without Compromise" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Hire in Gqeberha (Port Elizabeth) | Studio GQ",
    description:
      "Purpose-built creative production space in Gqeberha | Port Elizabeth, Eastern Cape.",
    images: ["/og.png"],
  },
  icons: { icon: "/logos/studio-gq-black.png" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#studio`,
  name: "Studio GQ",
  alternateName: "Studio GQ Port Elizabeth",
  url: siteUrl,
  description:
    "Film, photography and podcast studio in Fairview, Gqeberha (Port Elizabeth). The 120 m² studio spans two floors of 60 m² each. Visits by appointment.",
  logo: `${siteUrl}/logos/studio-gq-black.png`,
  image: [
    `${siteUrl}/images/hero-studio-gq.webp`,
    `${siteUrl}/images/studio-infinity-curve-group.webp`,
  ],
  email: contactDetails.email,
  telephone: contactDetails.phoneHref,
  priceRange: "R2,500-R4,500+",
  currenciesAccepted: "ZAR",
  sameAs: ["https://www.instagram.com/filmhouse_studiogq/"],
  hasMap: studioLocation.mapUrl,
  geo: {
    "@type": "GeoCoordinates",
    latitude: studioLocation.latitude,
    longitude: studioLocation.longitude,
  },
  areaServed: studioServiceAreas,
  potentialAction: {
    "@type": "ReserveAction",
    target: `${siteUrl}/booking`,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: studioLocation.streetAddress,
    addressLocality: studioLocation.locality,
    addressRegion: studioLocation.region,
    postalCode: studioLocation.postalCode,
    addressCountry: studioLocation.countryCode,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html data-scroll-behavior="smooth" lang="en-ZA">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </body>
    </html>
  );
}
