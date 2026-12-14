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
import { Bridal } from "@/components/Bridal";
import { InstagramFeed } from "@/components/InstagramFeed";
import { GoogleReviews } from "@/components/GoogleReviews";
import { Finale } from "@/components/Finale";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { EnquiryPopupModal } from "@/components/EnquiryPopupModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lalitha Jewellery Mart — Fine Jewellery & Live Bullion Rates Since 1956" },
      {
        name: "description",
        content:
          "A heritage jewellery house since 1956. Check today's live Gold and Silver rates, explore bridal Kundan, Nakas, diamonds, Italian gold, and hand-engraved silver.",
      },
      { property: "og:title", content: "Lalitha Jewellery Mart — Fine Jewellery Since 1956" },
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
  const [showEnquiryPopup, setShowEnquiryPopup] = useState(false);

  useEffect(() => {
    initSmoothScroll();
  }, []);

  useEffect(() => {
    if (!introDone) return;
    try {
      if (sessionStorage.getItem("ljm_enquiry_popup_seen")) return;
      const timer = window.setTimeout(() => {
        setShowEnquiryPopup(true);
        sessionStorage.setItem("ljm_enquiry_popup_seen", "1");
      }, 450);
      return () => window.clearTimeout(timer);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [introDone]);

  return (
    <div className="bg-ivory">
      <Cursor />
      <ScrollProgress />
      <Intro onDone={() => setIntroDone(true)} />
      <Navbar />
      <main>
        <Hero active={introDone} />
        <Era />
        <Legacy />
        <Bridal />
        <InstagramFeed />
        <GoogleReviews />
        <Finale />
      </main>
      <Footer />
      <WhatsAppButton />
      {showEnquiryPopup && <EnquiryPopupModal onClose={() => setShowEnquiryPopup(false)} />}
    </div>
  );
}
