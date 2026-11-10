import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.janzperformance.co.uk"),
  title: {
    default: "Janz Performance | Garage in Smallfield near Horley, Gatwick & Crawley",
    template: "%s | Janz Performance",
  },
  description:
    "Independent garage in Smallfield, Surrey: car servicing, MOTs, Hunter wheel alignment, tyres, diagnostics, fleet servicing, fabrication and track preparation.",
  openGraph: { images: ["/img/janz/og-image.jpg"], siteName: "Janz Performance", locale: "en_GB", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className={`${instrument.variable} antialiased`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
