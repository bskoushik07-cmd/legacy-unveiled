import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { initSmoothScroll } from "@/lib/smooth-scroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Building2,
  Award,
  Coins,
  Send,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Gem,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

import heritageImg from "@/assets/heritage.jpg";
import nakasImg from "@/assets/nakas.jpg";
import silverImg from "@/assets/silver-articles.jpg";

export const Route = createFileRoute("/temple-corporate")({
  head: () => ({
    meta: [
      {
        title:
          "Corporate / Temple Orders — Institutional Gifting & Temple Commissions | Lalitha Jewellery Mart",
      },
      {
        name: "description",
        content:
          "Custom minted coins, corporate awards, and GST-compliant institutional gifting, plus bespoke gold and silver sacred deity adornments (Kavacha, Kireeta, Prabhavali, Silver Doors) for temples & mathas since 1956.",
      },
      {
        property: "og:title",
        content:
          "Corporate / Temple Orders — Institutional Gifting & Temple Commissions | Lalitha Jewellery Mart",
      },
      {
        property: "og:description",
        content:
          "Corporate & institutional gifting alongside specialized heritage temple commissions for Devasthana committees, Mathas, and Peethas.",
      },
    ],
  }),
  component: TempleCorporatePage,
});

function TempleCorporatePage() {
  const [enquiryType, setEnquiryType] = useState<"corporate" | "temple">("corporate");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [metal, setMetal] = useState("Silver (999 / 925)");
  const [neededBy, setNeededBy] = useState("");
  const [details, setDetails] = useState("");
  const [quantity, setQuantity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    initSmoothScroll();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const orderCategory =
      enquiryType === "temple" ? "DEVASTHANA / TEMPLE SEVA" : "CORPORATE / INSTITUTIONAL ORDER";

    const text = encodeURIComponent(
      `✦ *LALITHA JEWELLERY MART — ${orderCategory} ENQUIRY*\n\n` +
        `• *Category:* ${enquiryType === "temple" ? "Temple / Matha / Trust" : "Company / Institution"}\n` +
        `• *Contact Person:* ${name || "—"}\n` +
        `• *Organisation / Temple Name:* ${orgName || "—"}\n` +
        `• *Phone / WhatsApp:* ${phone || "—"}\n` +
        `• *City / Location:* ${city || "—"}\n` +
        `• *Metal Preference:* ${metal}\n` +
        (quantity ? `• *Quantity / Volume:* ${quantity}\n` : "") +
        `• *Required By / Occasion:* ${neededBy || "—"}\n` +
        `• *Requirements / Description:*\n${details || "General custom commission inquiry"}\n\n` +
        `Kindly arrange a consultation with the family atelier team. Thank you.`,
    );

    window.open(`https://wa.me/918884448400?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-maroon-ink grain">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <PageHeader
        title="CORPORATE / TEMPLE"
        highlightedTitle="ORDERS"
        subtitle="Custom Minted Coins, Mementos & Institutional Gifting · Sacred Deity Adornments for Temples & Mathas"
        backgroundImage={heritageImg}
        imageOpacity="opacity-95"
      />

      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
        {/* Quick Section Anchor Pills */}
        <div className="mb-14 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#corporate-gifting"
            className="rounded-full border border-gold/40 bg-white/80 px-5 py-2 font-sans text-xs font-semibold tracking-wider text-maroon uppercase shadow-sm transition-all hover:bg-gold hover:text-maroon-ink"
          >
            ✦ Corporate &amp; Institutions Gifting
          </a>
          <a
            href="#temple-seva"
            className="rounded-full border border-gold/40 bg-white/80 px-5 py-2 font-sans text-xs font-semibold tracking-wider text-maroon uppercase shadow-sm transition-all hover:bg-gold hover:text-maroon-ink"
          >
            ✦ Temple Commissions
          </a>
          <a
            href="#commission-process"
            className="rounded-full border border-gold/40 bg-white/80 px-5 py-2 font-sans text-xs font-semibold tracking-wider text-maroon uppercase shadow-sm transition-all hover:bg-gold hover:text-maroon-ink"
          >
            ✦ How We Work (5 Steps)
          </a>
          <a
            href="#enquiry-section"
            className="rounded-full border border-maroon bg-maroon px-5 py-2 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep"
          >
            ✦ Send Order Enquiry &rarr;
          </a>
        </div>

        {/* =========================================================================
            SECTION 1: CORPORATE & INSTITUTIONS GIFTING
            ========================================================================= */}
        <section id="corporate-gifting" className="mb-20 scroll-mt-28">
          <div className="text-center">
            <span className="font-sans text-xs font-bold tracking-[0.35em] text-gold-deep uppercase">
              ✦ Corporate &amp; Institutions Gifting ✦
            </span>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-5xl">
              Gifts That Carry a <span className="italic text-gold-brush">Blessing</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-maroon-ink/80 sm:text-base">
              In India, gold and silver are never just gifts — they are auspicious blessings (shubha).
              Honour your teams, business partners, clients and delegates with keepsakes that last a lifetime.
            </p>
          </div>

          {/* 4 Corporate Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/70 p-4 shadow-sm">
              <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-serif text-sm font-semibold text-maroon">Official GST Invoicing</p>
                <p className="mt-1 font-sans text-xs text-maroon-ink/75">
                  Full corporate tax invoices issued in your company name for audit &amp; input credit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/70 p-4 shadow-sm">
              <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-serif text-sm font-semibold text-maroon">Custom Logo Dies</p>
                <p className="mt-1 font-sans text-xs text-maroon-ink/75">
                  High-precision minting dies created to emboss your exact corporate logo on coins.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/70 p-4 shadow-sm">
              <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-serif text-sm font-semibold text-maroon">Luxury Presentation Boxes</p>
                <p className="mt-1 font-sans text-xs text-maroon-ink/75">
                  Velvet, leatherette and blister packs customized with company branding and cards.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/70 p-4 shadow-sm">
              <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-serif text-sm font-semibold text-maroon">Flexible Quantities</p>
                <p className="mt-1 font-sans text-xs text-maroon-ink/75">
                  From executive single-piece dignitary awards to bulk commemorative coin minting.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Corporate Offerings Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white p-6 shadow-sm transition-all hover:border-gold hover:shadow-lg">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sandstone/60 text-maroon">
                  <Coins className="h-6 w-6 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-light text-maroon">
                  Custom Logo Gold &amp; Silver Coins
                </h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Lakshmi, Ganesha or Ram Mandir on one side, your company crest on the other. 24K pure
                  gold or 999 fine silver with tamper-evident certicard.
                </p>
              </div>
              <div className="mt-4 border-t border-gold/20 pt-3 font-sans text-[11px] font-semibold text-gold-deep">
                ✦ 1g, 2g, 5g, 10g, 20g, 50g &amp; 100g
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white p-6 shadow-sm transition-all hover:border-gold hover:shadow-lg">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sandstone/60 text-maroon">
                  <Sparkles className="h-6 w-6 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-light text-maroon">
                  Silver Pooja Festive Gift Sets
                </h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Deepa lamp pairs, kumkum bharanis, silver glasses, or Lakshmi idols nestled in velvet
                  presentation boxes with personalized greetings.
                </p>
              </div>
              <div className="mt-4 border-t border-gold/20 pt-3 font-sans text-[11px] font-semibold text-gold-deep">
                ✦ Diwali, New Year &amp; Founders Day
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white p-6 shadow-sm transition-all hover:border-gold hover:shadow-lg">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sandstone/60 text-maroon">
                  <Award className="h-6 w-6 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-light text-maroon">
                  Long-Service &amp; Loyalty Awards
                </h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Hallmarked sterling silver plaques, medallions, and custom framed inscriptions honouring
                  10, 20, 25, and 40 years of service and leadership.
                </p>
              </div>
              <div className="mt-4 border-t border-gold/20 pt-3 font-sans text-[11px] font-semibold text-gold-deep">
                ✦ Personalized Employee Engraving
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white p-6 shadow-sm transition-all hover:border-gold hover:shadow-lg">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sandstone/60 text-maroon">
                  <Building2 className="h-6 w-6 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-light text-maroon">
                  Bespoke VIP &amp; Dignitary Mementos
                </h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Exclusive Mysuru royal Gandaberunda emblem, palace replica sculptures, or custom
                  architectural trophies handcrafted for visiting delegates.
                </p>
              </div>
              <div className="mt-4 border-t border-gold/20 pt-3 font-sans text-[11px] font-semibold text-gold-deep">
                ✦ Royal Mysuru Heritage Motifs
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            REGAL TRUST RIBBON
            ========================================================================= */}
        <section className="mb-16 sm:mb-20 overflow-hidden rounded-3xl border-2 border-gold/60 bg-gradient-to-r from-maroon-deep via-maroon to-maroon-deep p-6 text-ivory shadow-2xl sm:p-12">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 text-center md:grid-cols-4 md:gap-8">
            <div className="border-r border-b border-gold/20 pb-4 pr-3 md:border-b-0 md:pb-0 md:pr-8">
              <span className="font-display text-3xl sm:text-5xl font-normal text-gold whitespace-nowrap">70+</span>
              <p className="mt-2 font-sans text-xs font-medium tracking-wider text-ivory uppercase sm:text-sm">
                Years of Trust
              </p>
              <span className="font-sans text-[11px] text-ivory/70">Since 1956</span>
            </div>

            <div className="border-b border-gold/20 pb-4 pl-3 md:border-b-0 md:border-r md:pb-0 md:pl-0 md:pr-8">
              <span className="font-display text-3xl sm:text-5xl font-normal text-gold whitespace-nowrap">BIS</span>
              <p className="mt-2 font-sans text-xs font-medium tracking-wider text-ivory uppercase sm:text-sm">
                HUID Hallmarked
              </p>
              <span className="font-sans text-[11px] text-ivory/70">100% Certified Gold &amp; Silver</span>
            </div>

            <div className="border-r border-gold/20 pt-1 pr-3 md:pt-0 md:pr-8">
              <span className="font-display text-3xl sm:text-5xl font-normal text-gold whitespace-nowrap">4.9 ★</span>
              <p className="mt-2 font-sans text-xs font-medium tracking-wider text-ivory uppercase sm:text-sm">
                Google Verified
              </p>
              <span className="font-sans text-[11px] text-ivory/70">From 2,850+ Loyal Patrons</span>
            </div>

            <div className="pt-1 pl-3 md:pt-0 md:pl-0">
              <span className="font-display text-3xl sm:text-5xl font-normal text-gold whitespace-nowrap">LIVE</span>
              <p className="mt-2 font-sans text-xs font-medium tracking-wider text-ivory uppercase sm:text-sm">
                Transparent Weighing
              </p>
              <span className="font-sans text-[11px] text-ivory/70">Done Before Your Committee</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 2: TEMPLE COMMISSIONS — ADORNMENTS FOR THE DEITY
            ========================================================================= */}
        <section id="temple-seva" className="mb-20 scroll-mt-28">
          <div className="text-center">
            <span className="font-sans text-xs font-bold tracking-[0.35em] text-gold-deep uppercase">
              ✦ Temple Commissions ✦
            </span>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-5xl">
              Adornments for the <span className="italic text-gold-brush">Deity</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-maroon-ink/80 sm:text-base">
              Every sacred piece is drawn, measured at the sanctum, and approved with your archakas
              before a single gram of gold or silver is worked.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Kavacha */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    Silver · Gold · Gold-Plated
                  </span>
                  <Sparkles className="h-4 w-4 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-light text-maroon">
                  Kavacha (Divine Armour)
                </h3>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                  Full-body or face armour for moola or utsava murti, sculpted from exact measurements
                  taken at the sanctum sanctorum in accordance with temple Agama traditions.
                </p>
              </div>
              <div className="mt-6 border-t border-gold/20 pt-4">
                <span className="font-sans text-[11px] font-semibold text-gold-deep">
                  ✦ Moola Vigraha &amp; Utsava Murti Sizing
                </span>
              </div>
            </div>

            {/* Card 2: Kireeta & Mukuta */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    22K Gold · 925/999 Silver
                  </span>
                  <Gem className="h-4 w-4 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-light text-maroon">
                  Kireeta &amp; Mukuta (Sacred Crowns)
                </h3>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                  Authentic Nakashi temple detailing, set with Burma rubies, emeralds, Diamonds or
                  Navaratna stones as prescribed by your sampradaya.
                </p>
              </div>
              <div className="mt-6 border-t border-gold/20 pt-4">
                <span className="font-sans text-[11px] font-semibold text-gold-deep">
                  ✦ Hand-Chased Nakashi Detailing
                </span>
              </div>
            </div>

            {/* Card 3: Prabhavali */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    Pure Silver
                  </span>
                  <Sparkles className="h-4 w-4 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-light text-maroon">
                  Prabhavali
                </h3>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                  The celestial radiant arch positioned behind the deity, hand-chased with sacred Kirtimukha,
                  Gandaberunda, sacred peacocks, and entwined Kalpavriksha vines.
                </p>
              </div>
              <div className="mt-6 border-t border-gold/20 pt-4">
                <span className="font-sans text-[11px] font-semibold text-gold-deep">
                  ✦ Gandaberunda &amp; Kirtimukha Motifs
                </span>
              </div>
            </div>

            {/* Card 4: Silver Doors & Mantapa */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    999 / 925 Silver Sheet
                  </span>
                  <Building2 className="h-4 w-4 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-light text-maroon">
                  Silver Doors &amp; Mantapa Cladding
                </h3>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                  Silverwork for Garbhagriha entrance doors, Dwajasthambha, Simhasana thrones and
                  Mantapa pillars. We work in heavy-gauge solid sheet, or in lighter silver sheet
                  cladding over a teakwood core.
                </p>
              </div>
              <div className="mt-6 border-t border-gold/20 pt-4">
                <span className="font-sans text-[11px] font-semibold text-gold-deep">
                  ✦ Wood &amp; Sheet Work
                </span>
              </div>
            </div>

            {/* Card 5: Vahana & Ayudha */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    Gold · Silver
                  </span>
                  <Award className="h-4 w-4 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-light text-maroon">
                  Hastha, Paduka, Ayudha &amp; Vahana
                </h3>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                  Abhaya and Varada Hasthas, Padukas, Trishula, Shankha-Chakra, Gada, and ceremonial
                  ornaments for Garuda, Nandi, and Hamsa Vahanas.
                </p>
              </div>
              <div className="mt-6 border-t border-gold/20 pt-4">
                <span className="font-sans text-[11px] font-semibold text-gold-deep">
                  ✦ Deity Adornments &amp; Ayudhas
                </span>
              </div>
            </div>

            {/* Card 6: Pooja Aarti & Deepastambha */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    999 Pure Silver Utensils
                  </span>
                  <Coins className="h-4 w-4 text-gold-deep" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-light text-maroon">
                  Pooja Items, Vessels &amp; Lamps
                </h3>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                  Generational silver Deepas, Kalashas, Aarti plates, Teertha Patras, and ceremonial
                  Bells (with Nandi/Garuda crests) built for eternal temple worship.
                </p>
              </div>
              <div className="mt-6 border-t border-gold/20 pt-4">
                <span className="font-sans text-[11px] font-semibold text-gold-deep">
                  ✦ Traditional Temple Vessels &amp; Lamps
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: HOW A COMMISSION COMES TO LIFE (5 STEPS)
            ========================================================================= */}
        <section id="commission-process" className="mb-20 scroll-mt-28">
          <div className="text-center">
            <span className="font-sans text-xs font-bold tracking-[0.35em] text-gold-deep uppercase">
              ✦ From Sankalpa to Pratishtha ✦
            </span>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-5xl">
              How a Commission <span className="italic text-gold-brush">Comes to Life</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-sans text-xs font-light text-maroon-ink/75 sm:text-sm">
              Our 5-stage transparent protocol ensures complete peace of mind for temple trustees,
              archakas, and corporate procurement heads.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            <div className="flex flex-col rounded-3xl border border-gold/30 bg-white p-6 shadow-sm">
              <span className="font-display text-4xl font-normal text-gold-deep">01</span>
              <h4 className="mt-3 font-serif text-lg font-semibold text-maroon">
                Consultation
              </h4>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                We meet your committee or management, understand the deity, tradition, dimensions, and
                budget parameters.
              </p>
            </div>

            <div className="flex flex-col rounded-3xl border border-gold/30 bg-white p-6 shadow-sm">
              <span className="font-display text-4xl font-normal text-gold-deep">02</span>
              <h4 className="mt-3 font-serif text-lg font-semibold text-maroon">
                Measurement &amp; Drawing
              </h4>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                Exact measurements taken at the sanctum; detailed 2D/3D sketches shared for Archaka &amp;
                Committee approval.
              </p>
            </div>

            <div className="flex flex-col rounded-3xl border border-gold/30 bg-white p-6 shadow-sm">
              <span className="font-display text-4xl font-normal text-gold-deep">03</span>
              <h4 className="mt-3 font-serif text-lg font-semibold text-maroon">
                Metal &amp; Weight Agreed
              </h4>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                Metal grade, purity, estimated weight, and transparent live bullion market rates fixed in
                writing before work begins.
              </p>
            </div>

            <div className="flex flex-col rounded-3xl border border-gold/30 bg-white p-6 shadow-sm">
              <span className="font-display text-4xl font-normal text-gold-deep">04</span>
              <h4 className="mt-3 font-serif text-lg font-semibold text-maroon">
                Crafted by Karigars
              </h4>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                Our hereditary master craftsmen hand-chase each element, with regular progress photo
                updates shared at each stage.
              </p>
            </div>

            <div className="flex flex-col rounded-3xl border border-gold/30 bg-white p-6 shadow-sm">
              <span className="font-display text-4xl font-normal text-gold-deep">05</span>
              <h4 className="mt-3 font-serif text-lg font-semibold text-maroon">
                Weighed &amp; Delivered
              </h4>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                Hallmarked, weighed live before your committee members, and delivered securely for
                Pratishtha or ceremony.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: INTERACTIVE ENQUIRY FORM (BEGIN YOUR SANKALPA)
            ========================================================================= */}
        <section
          id="enquiry-section"
          className="scroll-mt-28 overflow-hidden rounded-3xl border-2 border-gold/50 bg-[#FAF7F0] p-6 shadow-xl transition-all sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Consultation Info (5 Cols) */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="font-sans text-xs font-bold tracking-[0.35em] text-gold-deep uppercase">
                  ✦ Begin Your Sankalpa ✦
                </span>
                <h3 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                  Tell Us What You <span className="italic text-gold-brush">Have in Mind</span>
                </h3>
                <p className="mt-4 font-sans text-xs font-light leading-relaxed text-maroon-ink/85 sm:text-sm">
                  A senior member of our family will connect with you within one business day. Temple
                  committees and corporate procurement teams are warmly welcome to visit our Ashoka Road
                  showroom for a private consultation.
                </p>

                {/* Direct WhatsApp Callout */}
                <div className="mt-8 rounded-2xl border border-emerald-600/30 bg-emerald-50/70 p-5">
                  <p className="font-sans text-xs font-semibold text-maroon-ink">
                    Need an immediate discussion or site visit?
                  </p>
                  <a
                    href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20would%20like%20to%20discuss%20a%20Temple%20/%20Corporate%20commission."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-4 py-3 font-sans text-xs font-bold tracking-wider text-white uppercase shadow-sm transition-all hover:bg-[#1EBE5D] hover:shadow-md"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-white" />
                    <span>Chat on WhatsApp · 88844 48400</span>
                  </a>
                </div>

                {/* Showroom Details */}
                <div className="mt-8 space-y-3 font-sans text-xs text-maroon-ink/80">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-gold-deep" />
                    <span>
                      Showroom Telephones:{" "}
                      <strong className="text-maroon">0821-2442797 / 0821-2525891</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    <span>#76/1, Ashoka Road, Mysuru – 570001, Karnataka, India</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-gold-deep" />
                    <span>Mon–Sat: 11:00 AM – 7:15 PM · Sun: 11:00 AM – 3:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form (7 Cols) */}
            <div className="rounded-2xl border border-gold/30 bg-white p-5 shadow-sm sm:p-8 lg:col-span-7">
              <form onSubmit={handleEnquirySubmit} className="space-y-5">
                {/* Segment Switcher Toggle */}
                <div>
                  <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                    I am enquiring for:
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setEnquiryType("corporate")}
                      className={cn(
                        "flex min-h-[44px] items-center justify-center gap-2 rounded-xl border p-3 font-sans text-xs font-semibold transition-all",
                        enquiryType === "corporate"
                          ? "border-maroon bg-maroon text-ivory shadow-sm"
                          : "border-gold/40 bg-sandstone/30 text-maroon hover:bg-sandstone",
                      )}
                    >
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span>A Company / Institution</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setEnquiryType("temple")}
                      className={cn(
                        "flex min-h-[44px] items-center justify-center gap-2 rounded-xl border p-3 font-sans text-xs font-semibold transition-all",
                        enquiryType === "temple"
                          ? "border-maroon bg-maroon text-ivory shadow-sm"
                          : "border-gold/40 bg-sandstone/30 text-maroon hover:bg-sandstone",
                      )}
                    >
                      <Sparkles className="h-4 w-4 shrink-0" />
                      <span>A Temple / Matha / Trust</span>
                    </button>
                  </div>
                </div>

                {/* Name & Organisation */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Hegde"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      {enquiryType === "temple"
                        ? "Temple / Trust Name"
                        : "Company / Institution Name"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={
                        enquiryType === "temple"
                          ? "e.g. Sri Chamundeshwari Temple Trust"
                          : "e.g. Infosys Ltd / Kirloskar"
                      }
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone & City */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9845012345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      City / Town
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mysuru / Bengaluru / Hassan"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Metal Preference & Required By */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      Metal Preference
                    </label>
                    <select
                      value={metal}
                      onChange={(e) => setMetal(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:bg-white focus:outline-none"
                    >
                      <option value="Pure Silver (999 / 925)">Pure Silver (999 / 925)</option>
                      <option value="22K Antique / Temple Gold">22K Antique / Temple Gold</option>
                      <option value="24K Pure Gold Coins">24K Pure Gold Coins</option>
                      <option value="Gold-Plated Heavy Silver">Gold-Plated Heavy Silver</option>
                      <option value="Combination of Gold & Silver">Combination of Gold &amp; Silver</option>
                      <option value="Undecided / Open for Guidance">Undecided / Open for Guidance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      Needed By / Occasion
                    </label>
                    <input
                      type="text"
                      placeholder={
                        enquiryType === "temple"
                          ? "e.g. Brahmotsava, Deepavali, Kumbhabhisheka"
                          : "e.g. Diwali Gifting, Annual Day, Milestone"
                      }
                      value={neededBy}
                      onChange={(e) => setNeededBy(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Quantity (For Corporate) */}
                {enquiryType === "corporate" && (
                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                      Approximate Quantity / Number of Pieces
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 50 coins, 200 silver sets, or 10 awards"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-2.5 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {/* Details / What would you like made? */}
                <div>
                  <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                    What would you like made?
                  </label>
                  <textarea
                    rows={4}
                    placeholder={
                      enquiryType === "temple"
                        ? "Deity name, item (Kavacha, Crown, Prabhavali, Door Cladding), approximate weight or budget — whatever you know."
                        : "Gift item, custom logo requirement, budget per piece, packaging preferences."
                    }
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-3 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-maroon bg-maroon py-4 font-sans text-xs font-bold tracking-[0.2em] text-ivory uppercase shadow-lg transition-all hover:bg-maroon-deep hover:shadow-xl"
                  >
                    <Send className="h-4 w-4 text-gold" />
                    <span>Send Order Enquiry (Direct WhatsApp Connection)</span>
                  </button>
                </div>

                {submitted && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 p-3.5 text-center font-sans text-xs font-medium text-emerald-800">
                    Thank you! Your enquiry details have been forwarded to our WhatsApp liaison. A family
                    representative will get back to you promptly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

