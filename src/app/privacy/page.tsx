import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import { privacyPage } from "@/lib/pages";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Notice",
  description: "How Janz Performance collects and uses personal information.",
};

/* Text copied from the live privacy notice. NOTE: it describes the live site's Web3Forms form and
   BookMyGarage widget; update it if this build's booking (email request) goes live instead. */
export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: "Privacy notice" }]} title={privacyPage.title} intro={privacyPage.intro} cta={{ label: "Contact us", href: "/contact-us" }} />
        <section className="bg-white py-20 sm:py-28">
          <div className="container-x max-w-3xl">
            <ContentBlocks blocks={privacyPage.blocks} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
