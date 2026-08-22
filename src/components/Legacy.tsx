import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heritageImg from "@/assets/heritage.jpg";
import nakasImg from "@/assets/nakas.jpg";
import heroImg from "@/assets/hero.jpg";
import italianImg from "@/assets/italian.jpg";
import bridalImg from "@/assets/bridal-editorial.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { LogoMark } from "./Logo";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    year: "1956",
    title: "The First Flame",
    subtitle: "FOUNDING WORKBENCH · GENERATION I",
    text: "A single workbench, a brazier of coal, and a goldsmith's sacred oath — every piece would be crafted as if for family.",
    specs: [
      { label: "Master Goldsmith", val: "1st Generation Atelier" },
      { label: "Signature Technique", val: "Hand-Forged 22K Gold" },
      { label: "Archival Era", val: "Established 1956" }
    ],
    image: heritageImg,
    alt: "Archival sepia photograph of the founding goldsmith at his workbench, 1956",
    bg: "bg-sandstone",
    ink: "text-maroon-ink",
    sepia: true,
  },
  {
    year: "Heritage",
    title: "Temple & Tradition",
    subtitle: "SACRED NAKASHI & KUNDAN MOTIFS",
    text: "Nakas and Kundan techniques passed hand to hand through generations — motifs of gods, peacocks and mango paisleys carved in pure gold.",
    specs: [
      { label: "Artisan Motif", val: "Peacocks & Sacred Deities" },
      { label: "Gold Carving", val: "Deep Repoussé Nakashi" },
      { label: "Heritage Standard", val: "22K Antique Polish" }
    ],
    image: nakasImg,
    alt: "Antique Nakas temple necklace with carved goddess motifs",
    bg: "bg-maroon",
    ink: "text-ivory",
  },
  {
    year: "Craft",
    title: "The Polki Ateliers",
    subtitle: "MUSEUM-CALIBRE UNCUT DIAMONDS",
    text: "Uncut polki diamonds foiled in pure 24K gold foil — the house became renowned nationwide for bridal Kundan of museum calibre.",
    specs: [
      { label: "Gemstone Selection", val: "Uncut Natural Polki" },
      { label: "Foiling Method", val: "24K Pure Gold Foil" },
      { label: "Bespoke Time", val: "240 Hours Per Piece" }
    ],
    image: heroImg,
    alt: "Kundan polki bridal necklace on maroon silk",
    bg: "bg-maroon-deep",
    ink: "text-ivory",
  },
  {
    year: "Evolution",
    title: "A Modern Hand",
    subtitle: "MILANESE CHAINS & FEATHERWEIGHT FORMS",
    text: "Italian woven links, featherweight forms, fusion geometry — the atelier learned a new, lighter language of daily gold.",
    specs: [
      { label: "Modern Line", val: "Woven Milanese Mesh" },
      { label: "Weight Profile", val: "Featherweight 18K Gold" },
      { label: "Design Vision", val: "Contemporary Geometry" }
    ],
    image: italianImg,
    alt: "Fluid Italian gold chain on ivory marble",
    bg: "bg-ivory",
    ink: "text-maroon-ink",
  },
  {
    year: "Today",
    title: "The Legacy Worn",
    subtitle: "FOUR GENERATIONS OF HIGH JEWELLERY",
    text: "Four generations later, every bride still carries 1956 with her — in gold, in stone, in eternal family memory.",
    specs: [
      { label: "Current House", val: "4th Generation Atelier" },
      { label: "Bespoke Service", val: "Private Atelier Viewings" },
      { label: "Global Presence", val: "International Heritage" }
    ],
    image: bridalImg,
    alt: "Bride in profile wearing a full Kundan bridal set",
    bg: "bg-maroon",
    ink: "text-ivory",
  },
];

/** Horizontal-scroll legacy timeline — vertical scroll drives lateral motion. */
export function Legacy() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getX = () => -(track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: getX,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      /* Per-panel reveals driven by the horizontal container animation */
      gsap.utils.toArray<HTMLElement>(".legacy-panel").forEach((panel) => {
        const img = panel.querySelector(".legacy-img");
        const lines = panel.querySelectorAll(".legacy-reveal");
        gsap.fromTo(
          img,
          { clipPath: "inset(0% 100% 0% 0%)", scale: 1.15 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 75%" },
          },
        );
        gsap.fromTo(
          lines,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 60%" },
          },
        );
      });

      gsap.to(".legacy-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 0.8,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="heritage" ref={ref} className="relative overflow-hidden bg-maroon-ink">
      {/* progress hairline */}
      <div className="absolute left-0 right-0 top-0 z-20 h-px bg-ivory/10">
        <div className="legacy-progress h-full w-full origin-left scale-x-0 bg-gold" />
      </div>

      <div ref={trackRef} className="flex h-[100svh] w-max">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.year}
            className={`legacy-panel relative flex h-full w-screen flex-col items-center justify-center gap-10 px-8 md:flex-row md:gap-16 md:px-20 ${c.bg}`}
          >
            {/* Image Box */}
            <div className="relative order-2 md:order-1 md:w-[42%] lg:w-[45%]">
              <div className="overflow-hidden shadow-2xl">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className={`legacy-img aspect-[3/4] w-full object-cover ${c.sepia ? "sepia-[0.35]" : ""}`}
                />
              </div>
              <span className="absolute -left-3 -top-3 h-14 w-14 border-l-2 border-t-2 border-gold/70" />
              <span className="absolute -bottom-3 -right-3 h-14 w-14 border-b-2 border-r-2 border-gold/70" />
            </div>

            {/* Rich Content Box */}
            <div className={`relative z-10 order-1 md:order-2 md:w-[50%] lg:w-[48%] ${c.ink}`}>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4">
                  <span className="legacy-reveal font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gold-brush leading-none">
                    {c.year}
                  </span>
                  <div className="h-10 w-px bg-gold/40" />
                  <span className="legacy-reveal font-sans text-[10px] font-bold tracking-[0.4em] text-gold uppercase">
                    CHAPTER 0{i + 1} OF 05
                  </span>
                </div>

                <p className="legacy-reveal mt-3 font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                  {c.subtitle}
                </p>

                <h3 className="legacy-reveal mt-3 font-serif text-3xl font-normal sm:text-4xl md:text-5xl lg:text-6xl tracking-wide">
                  {c.title}
                </h3>

                <p className="legacy-reveal mt-4 max-w-lg font-sans text-xs sm:text-sm font-light leading-relaxed tracking-wide opacity-85">
                  {c.text}
                </p>

                {/* Archival Specs Grid (Fills empty maroon space with rich heritage details) */}
                <div className="legacy-reveal mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 border-y border-gold/20 py-4">
                  {c.specs.map((s, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="font-sans text-[9px] uppercase tracking-widest opacity-60">
                        {s.label}
                      </span>
                      <span className="mt-0.5 font-sans text-xs font-semibold tracking-wider text-gold">
                        {s.val}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Chapter Action Link */}
                <div className="legacy-reveal mt-6">
                  <button className="group relative inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.35em] text-gold uppercase">
                    <span>Explore Chapter Story</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                  </button>
                </div>
              </div>

            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

