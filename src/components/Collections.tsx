import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowRight, ShieldCheck, Gem } from "lucide-react";
import bridalKundan from "@/assets/bridal-kundan.jpg";
import nakas from "@/assets/nakas.jpg";
import italian from "@/assets/italian.jpg";
import contemporary from "@/assets/contemporary.jpg";
import fusion from "@/assets/fusion.jpg";
import mens from "@/assets/mens.jpg";
import kids from "@/assets/kids.jpg";
import diamond from "@/assets/diamond.jpg";
import silverArticles from "@/assets/silver-articles.jpg";
import silverJewellery from "@/assets/silver-jewellery.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { LogoMark } from "./Logo";

gsap.registerPlugin(ScrollTrigger);

type Theme = "maroon" | "ivory" | "sandstone";

interface Category {
  name: string;
  title: string;
  subtitle: string;
  detail: string;
  purity: string;
  craft: string;
  pieceCount: string;
  image: string;
  alt: string;
  theme: Theme;
}

const CATEGORIES: Category[] = [
  {
    name: "Bridal Kundan",
    title: "The Bridal Kundan",
    subtitle: "Royal Uncut Polki & Emeralds",
    detail: "Uncut polki foiled in pure gold — bridal jewellery crafted for the day that becomes eternal history.",
    purity: "22K Pure Gold",
    craft: "Hand-Foiled Polki",
    pieceCount: "24 Masterpieces",
    image: bridalKundan,
    alt: "Complete bridal Kundan polki set on a burgundy velvet bust",
    theme: "maroon",
  },
  {
    name: "Nakas",
    title: "Temple Nakas",
    subtitle: "Sacred Hand-Carved Sculptures",
    detail: "Goddesses, peacocks and paisleys — carved by master hands that learned from ancient temple walls.",
    purity: "22K Antique Gold",
    craft: "Nakashi Engraving",
    pieceCount: "18 Heirlooms",
    image: nakas,
    alt: "Antique Nakas temple necklace with carved deity motifs",
    theme: "sandstone",
  },
  {
    name: "Italian",
    title: "Italian Gold",
    subtitle: "Milanese Woven Luxury",
    detail: "Fluid chains and woven links — Milanese lightness, finished with a master artisan's touch.",
    purity: "18K Yellow & White Gold",
    craft: "Woven Mesh Links",
    pieceCount: "32 Creations",
    image: italian,
    alt: "Woven Italian gold chain on ivory marble",
    theme: "ivory",
  },
  {
    name: "Contemporary",
    title: "Featherweight",
    subtitle: "Minimalist Everyday Elegance",
    detail: "Gold for every day — slim hoops, fine chains, and modern forms that move seamlessly with you.",
    purity: "18K Featherweight Gold",
    craft: "Precision Casting",
    pieceCount: "40 Daily Essentials",
    image: contemporary,
    alt: "Lightweight gold hoops and pendant on a ceramic dish",
    theme: "sandstone",
  },
  {
    name: "Fusion",
    title: "Fusion Forms",
    subtitle: "Modern Geometry & Heritage",
    detail: "Geometry meets heritage — sculptural gold where traditional art and contemporary design agree.",
    purity: "18K & 22K Gold",
    craft: "Architectural Form",
    pieceCount: "15 Sculptural Works",
    image: fusion,
    alt: "Sculptural fusion gold cuff and asymmetric earrings on linen",
    theme: "ivory",
  },
  {
    name: "Men's",
    title: "For Him",
    subtitle: "Solid Signets & Heavy Links",
    detail: "Onyx signet rings, weighty links and quiet gold chains — masculine inheritance, worn daily.",
    purity: "22K Solid Gold",
    craft: "Heavy Bar Carving",
    pieceCount: "20 Signets & Cufflinks",
    image: mens,
    alt: "Men's gold link bracelet and onyx signet ring on slate",
    theme: "maroon",
  },
  {
    name: "Kids",
    title: "Little Heirlooms",
    subtitle: "First Charms & Protective Bangles",
    detail: "First bangles and tiny auspicious charms — the beginning of a child's own personal 1956 legacy.",
    purity: "22K Safe Gold",
    craft: "Smooth Edge Polishing",
    pieceCount: "14 Tiny Charms",
    image: kids,
    alt: "Delicate children's gold bangle with charms on ivory silk",
    theme: "ivory",
  },
  {
    name: "Diamond",
    title: "The Diamonds",
    subtitle: "Solitaires Cut For Pure Light",
    detail: "Cut for maximum radiance, set for eternity — rare solitaires that hold an entire room still.",
    purity: "VVS1-EF Diamonds",
    craft: "Micro-Pave Setting",
    pieceCount: "12 Solitaire Sets",
    image: diamond,
    alt: "Diamond solitaire ring catching a beam of light on maroon",
    theme: "maroon",
  },
  {
    name: "Silver Articles",
    title: "Silver Objects",
    subtitle: "Devotional Ceremonial Vessels",
    detail: "Bowls, lamps and ceremonial vases — intricate hand engraving as an act of pure devotion.",
    purity: "925 Sterling Silver",
    craft: "Repoussé & Chasing",
    pieceCount: "28 Ceremonial Pieces",
    image: silverArticles,
    alt: "Engraved handcrafted silver bowls and vases",
    theme: "sandstone",
  },
  {
    name: "Silver Jewellery",
    title: "Oxidised Silver",
    subtitle: "Tribal Motifs & Modern Ritual",
    detail: "Cool metal, warm memory — heritage tribal motifs softened into sophisticated modern rituals.",
    purity: "925 Oxidised Silver",
    craft: "Hand Antiqued",
    pieceCount: "35 Tribal Ornaments",
    image: silverJewellery,
    alt: "Oxidised silver statement necklace and earrings on linen",
    theme: "ivory",
  },
];

const THEME_BG: Record<Theme, string> = {
  maroon: "bg-maroon-deep",
  ivory: "bg-ivory",
  sandstone: "bg-sandstone",
};
const THEME_INK: Record<Theme, string> = {
  maroon: "text-ivory",
  ivory: "text-maroon-ink",
  sandstone: "text-maroon-ink",
};

const REVEALS = [
  { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  { from: "circle(0% at 50% 50%)", to: "circle(120% at 50% 50%)" },
  { from: "inset(0% 100% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  { from: "inset(0% 0% 0% 100%)", to: "inset(0% 0% 0% 0%)" },
];

export function Collections() {
  const ref = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".cat-panel");
      const n = panels.length;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: `+=${n * 90}%`,
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const current = Math.min(n - 1, Math.floor(self.progress * n));
            setActiveIndex(current);
          },
        },
      });

      timelineRef.current = tl;

      panels.forEach((panel, i) => {
        if (i === 0) {
          tl.fromTo(
            panel.querySelector(".cat-img"),
            { scale: 1.2 },
            { scale: 1.05, duration: 0.8, ease: "none" },
            0,
          );
          return;
        }
        const reveal = REVEALS[i % REVEALS.length]!;
        const at = (i - 1) * 1 + 0.35;
        const prev = panels[i - 1]!;

        tl.to(prev.querySelector(".cat-img"), { scale: 1.18, duration: 1, ease: "none" }, at)
          .to(prev, { filter: "brightness(0.55)", duration: 1, ease: "none" }, at)
          .fromTo(panel, { clipPath: reveal.from }, { clipPath: reveal.to, duration: 1, ease: "power1.inOut" }, at)
          .fromTo(panel.querySelector(".cat-img"), { scale: 1.25 }, { scale: 1.05, duration: 1, ease: "none" }, at)
          .fromTo(
            panel.querySelectorAll(".cat-reveal"),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power2.out" },
            at + 0.4,
          );
      });

      tl.to({}, { duration: 0.5 });
    }, ref);
    return () => ctx.revert();
  }, []);

  const jumpToTab = (index: number) => {
    if (!ref.current) return;
    const st = ScrollTrigger.getById("collections-trigger") || ScrollTrigger.getAll().find(s => s.trigger === ref.current);
    if (st) {
      const targetProgress = (index / (CATEGORIES.length - 1));
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  return (
    <section ref={ref} id="collections" className="relative h-[100svh] overflow-hidden bg-maroon-ink">
      {CATEGORIES.map((c, i) => (
        <article
          key={c.name}
          className={`cat-panel absolute inset-0 ${THEME_BG[c.theme]} ${THEME_INK[c.theme]} grain`}
          style={{
            zIndex: i + 1,
            clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          }}
        >
          <div className="grid h-full grid-cols-1 md:grid-cols-12">
            {/* Image (55% width on desktop for grand presentation) */}
            <div className="relative order-1 h-[42svh] overflow-hidden md:order-2 md:col-span-6 md:h-full lg:col-span-7" data-cursor="explore">
              <img
                src={c.image}
                alt={c.alt}
                loading={i < 2 ? "eager" : "lazy"}
                width={1024}
                height={1280}
                className="cat-img h-full w-full object-cover"
              />
              <div
                className={`absolute inset-0 ${
                  c.theme === "maroon"
                    ? "bg-gradient-to-t from-maroon-deep/80 via-transparent to-transparent md:bg-gradient-to-r md:from-maroon-deep/40 md:to-transparent"
                    : "bg-gradient-to-t from-ivory/60 via-transparent to-transparent md:bg-gradient-to-r md:from-ivory/30 md:to-transparent"
                }`}
              />
            </div>

            {/* Rich Copy & Interactive Controls (45% width on desktop) */}
            <div className="relative order-2 flex flex-col justify-between p-6 md:order-1 md:col-span-6 md:p-10 lg:col-span-5 lg:p-14">
              
              {/* Pure Minimal Top Header */}
              <div className="relative z-10 pt-6 md:pt-10 lg:pt-12">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold tracking-[0.25em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-[10px] font-light tracking-[0.3em] opacity-50 uppercase">
                      / 10
                    </span>
                    <span className="mx-1 h-3 w-px bg-gold/30" />
                    <span className="font-sans text-[10px] font-medium tracking-[0.3em] text-gold uppercase">
                      {c.name}
                    </span>
                  </div>

                  <span className="font-sans text-[10px] font-light tracking-[0.35em] opacity-50 uppercase">
                    Since 1956
                  </span>
                </div>

                {/* Single Clean Gold Hairline Progress */}
                <div className="relative mt-4 h-px w-full bg-gold/20">
                  <div
                    className="absolute inset-y-0 left-0 bg-gold transition-all duration-500 ease-out"
                    style={{ width: `${((i + 1) / CATEGORIES.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Minimal Editorial Content */}
              <div className="relative z-10 my-auto py-6">
                <p className="cat-reveal font-sans text-[10px] font-medium tracking-[0.45em] text-gold uppercase">
                  {c.subtitle}
                </p>

                <h3 className="cat-reveal mt-3 font-serif text-4xl font-light leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  {c.title}
                </h3>

                <p className="cat-reveal mt-5 max-w-md font-sans text-xs sm:text-sm font-light leading-relaxed tracking-wide opacity-80">
                  {c.detail}
                </p>

                {/* Subtle Specs Line */}
                <div className="cat-reveal mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-light tracking-widest opacity-75">
                  <span className="text-gold font-medium">{c.purity}</span>
                  <span className="opacity-40">•</span>
                  <span>{c.craft}</span>
                  <span className="opacity-40">•</span>
                  <span className="opacity-70">{c.pieceCount}</span>
                </div>

                {/* Clean CTA Link */}
                <div className="cat-reveal mt-10">
                  <button
                    data-cursor="view"
                    className="group relative inline-flex items-center gap-3 font-sans text-[11px] font-medium tracking-[0.35em] uppercase"
                  >
                    <span className={c.theme === "maroon" ? "text-gold" : "text-maroon"}>View Collection</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    <span
                      className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                        c.theme === "maroon" ? "bg-gold" : "bg-maroon"
                      }`}
                    />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

