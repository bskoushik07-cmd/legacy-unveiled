import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/smooth-scroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Collections } from "@/components/Collections";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoldButton } from "@/components/Magnetic";
import { ArrowRight, Instagram } from "lucide-react";

import collectionsHeroImg from "@/assets/collections-hero.jpg";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Curated Jewellery Collections — Lalitha Jewellery Mart Since 1956" },
      {
        name: "description",
        content:
          "Explore our 10 signature fine jewellery collections: from Royal Bridal Kundan & Temple Nakas to Contemporary Lightweight Gold, Solitaire Diamonds, and Sacred Silver.",
      },
      { property: "og:title", content: "Curated Collections — Lalitha Jewellery Mart" },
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
          title="OUR JEWELLERY"
          highlightedTitle="COLLECTIONS"
          subtitle="Explore our 10 signature fine jewellery collections: from Royal Bridal Kundan & Temple Nakas to Contemporary Lightweight Gold, Solitaire Diamonds, and Sacred Silver."
          backgroundImage={collectionsHeroImg}
          imageOpacity="opacity-100"
        />

        {/* Instagram Follow Strip at the start of Collections */}
        <div className="border-y border-gold/25 bg-sandstone/60 px-4 py-3.5 text-center sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            <span className="font-sans text-xs text-maroon-ink/80">
              Daily new arrivals &amp; bespoke pieces —
            </span>
            <a
              href="https://www.instagram.com/lalithajewellerymart/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-gold/50 bg-maroon px-4 py-1.5 font-sans text-[11px] font-semibold tracking-wider text-gold uppercase shadow-sm transition-all hover:bg-maroon-deep hover:text-ivory"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Follow us on Instagram</span>
            </a>
          </div>
        </div>

        {/* Fullscreen Interactive Pinned Swipe / Scroll Showcase for all 10 Collections */}
        <Collections />

        {/* Bespoke Inquiry Banner */}
        <section className="relative overflow-hidden bg-maroon-deep py-20 text-ivory grain">
          <div className="mx-auto max-w-[1200px] px-6 text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
              ✦ PERSONALISED JEWELLERY SERVICE ✦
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
