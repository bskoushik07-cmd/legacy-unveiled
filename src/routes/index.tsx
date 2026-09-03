import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { initSmoothScroll } from "@/lib/smooth-scroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Intro } from "@/components/Intro";
import { Hero } from "@/components/Hero";
import { Era } from "@/components/Era";
import { Legacy } from "@/components/Legacy";
import { Collections } from "@/components/Collections";
import { Showcase } from "@/components/Showcase";
import { Bridal } from "@/components/Bridal";
import { Diamonds } from "@/components/Diamonds";
import { Silver } from "@/components/Silver";
import { InstagramFeed } from "@/components/InstagramFeed";
import { Finale } from "@/components/Finale";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lalitha Jewellers — Fine Jewellery & Live Bullion Rates Since 1956" },
      {
        name: "description",
        content:
          "A heritage jewellery house since 1956. Check today's live Gold and Silver rates, explore bridal Kundan, Nakas, diamonds, Italian gold, and hand-engraved silver.",
      },
      { property: "og:title", content: "Lalitha Jewellers — Fine Jewellery Since 1956" },
      {
        property: "og:description",
        content: "Live bullion rates & cinematic journey through four generations of goldsmithing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <div className="bg-ivory">
      <Cursor />
      <ScrollProgress />
      <Intro onDone={() => setIntroDone(true)} />
      {introDone && <Navbar />}
      <main>
        <Hero active={introDone} />
        <Era />
        <Legacy />
        <Collections />
        <Showcase />
        <Bridal />
        <Diamonds />
        <Silver />
        <InstagramFeed />
        <Finale />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
