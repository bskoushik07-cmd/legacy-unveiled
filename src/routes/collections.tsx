import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/smooth-scroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Collections, CollectionsCatalogue } from "@/components/Collections";
import { Showcase } from "@/components/Showcase";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoldButton } from "@/components/Magnetic";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Curated Jewellery Collections — Lalitha Jewellers Since 1956" },
      {
        name: "description",
        content:
          "Explore our exquisite collections of Bridal Kundan Polki, Temple Nakas, Italian Gold, Solitaires, and Sterling Silver.",
      },
      { property: "og:title", content: "Curated Collections — Lalitha Jewellers" },
      {
        property: "og:description",
        content:
          "Distinctive collections representing four generations of master goldsmithing and fine high jewellery.",
      },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  useEffect(() => {
    initSmoothScroll();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="bg-ivory">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <PageHeader
          badge="Curated Catalog · What We Sell"
          title="WHAT WE"
          highlightedTitle="SELL"
          subtitle="Explore our 10 signature fine jewellery collections: from Royal Bridal Kundan & Temple Nakas to Contemporary Lightweight Gold, Solitaire Diamonds, and Sacred Silver."
          breadcrumb="Collections"
        />

        {/* What We Sell: 10 Curated Collections Quick Directory */}
        <section className="border-b border-gold/30 bg-sandstone/30 py-6">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-sans text-[10px] font-bold tracking-[0.35em] text-gold-deep uppercase">
                  ✦ What We Sell · 10 Collections
                </span>
              </div>
              <p className="font-sans text-xs text-maroon-ink/75">
                Scroll through our immersive visual story below, or explore individual designs in
                the catalogue.
              </p>
            </div>

            {/* Quick Directory Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[
                "1. Bridal Kundan Jewellery",
                "2. Nakas Jewellery",
                "3. Italian Jewellery",
                "4. Contemporary Light weight jewellery",
                "5. Fusion Jewellery",
                "6. Men’s Jewellery",
                "7. Kids Jewellery",
                "8. Diamond Jewellery",
                "9. Silver Articles",
                "10. Silver Jewellery",
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/90 px-3.5 py-1.5 font-sans text-xs font-medium text-maroon-ink shadow-sm transition-all hover:border-gold hover:bg-gold hover:text-maroon-ink"
                >
                  <span className="font-semibold text-gold-deep">{idx + 1}.</span>
                  <span>{item.replace(/^\d+\.\s*/, "")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fullscreen Interactive Pinned Swipe / Scroll Showcase */}
        <Collections />

        {/* Dynamic Collections Catalogue with Multiple Layout Styles & Filter */}
        <div className="border-t border-gold/30 bg-ivory">
          <CollectionsCatalogue />
        </div>

        {/* Selected Atelier Masterworks Spotlight */}
        <Showcase />

        {/* Bespoke Inquiry Banner */}
        <section className="relative overflow-hidden bg-maroon-deep py-20 text-ivory grain">
          <div className="mx-auto max-w-[1200px] px-6 text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
              ✦ Personalized Atelier Service
            </span>
            <h2 className="mt-4 font-serif text-3xl font-light text-ivory sm:text-5xl">
              Looking for a <span className="italic text-gold-brush">Custom Masterpiece?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-sans text-sm font-light text-ivory/80">
              Our master karigars work with you directly to handcraft bespoke heirlooms tailored to
              your family's personal story and aesthetic.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link to="/scheme">
                <GoldButton tone="dark">Explore Gold Schemes</GoldButton>
              </Link>
              <Link
                to="/payment"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon-ink/60 px-7 py-4 font-sans text-[11px] font-semibold tracking-[0.3em] text-ivory uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-maroon-ink"
              >
                <span>Make Payment Online</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
