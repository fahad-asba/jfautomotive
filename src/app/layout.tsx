import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, areas, contact, serviceCategories } from "@/lib/site";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Janz Performance | Garage & MOT Centre in Smallfield near Horley, Gatwick & Crawley",
    template: "%s | Janz Performance",
  },
  description:
    "Independent garage in Smallfield, Surrey. Car and van servicing, MOTs, repairs, diagnostics, Hunter wheel alignment, tyres, fleet maintenance and track preparation. All makes, including Class 7 commercial, electric and hybrid.",
  applicationName: "Janz Performance",
  openGraph: {
    images: ["/img/janz/og-image.jpg"],
    siteName: "Janz Performance",
    locale: "en_GB",
    type: "website",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image", images: ["/img/janz/og-image.jpg"] },
  robots: { index: true, follow: true },
};

/* Local business details for Google (AutoRepair is a LocalBusiness type). */
const business = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE_URL}/#business`,
  name: contact.name,
  url: SITE_URL,
  logo: `${SITE_URL}/img/janz/janz-performance-logo.png`,
  image: `${SITE_URL}/img/janz/og-image.jpg`,
  telephone: "+441342821026",
  email: contact.email,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.addressLine1 + ", Rookery Lane",
    addressLocality: "Smallfield",
    addressRegion: "Surrey",
    postalCode: "RH6 9BD",
    addressCountry: "GB",
  },
  areaServed: areas.map((a) => ({ "@type": "Place", name: a })),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  ],
  sameAs: [contact.instagram, contact.facebook],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Workshop services",
    itemListElement: Object.values(serviceCategories).map((c) => ({
      "@type": "OfferCatalog",
      name: c.title,
      itemListElement: c.items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className={`${instrument.variable} antialiased`}>
        <JsonLd data={business} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
