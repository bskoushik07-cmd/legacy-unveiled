import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heritageImg from "@/assets/heritage.jpg";
import nakasImg from "@/assets/nakas.jpg";
import heroImg from "@/assets/hero.jpg";
import italianImg from "@/assets/italian.jpg";
import bridalImg from "@/assets/bridal-editorial.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    year: "1956",
    title: "The First Flame",
    text: "A single workbench, a brazier of coal, and a goldsmith's oath — every piece would be made as if for family.",
    image: heritageImg,
    alt: "Archival sepia photograph of the founding goldsmith at his workbench, 1956",
    bg: "bg-sandstone",
    ink: "text-maroon-ink",
    sepia: true,
  },
  {
    year: "Heritage",
    title: "Temple & Tradition",
    text: "Nakas and Kundan techniques passed hand to hand — motifs of gods, peacocks and mango paisleys carved in gold.",
    image: nakasImg,
    alt: "Antique Nakas temple necklace with carved goddess motifs",
    bg: "bg-maroon",
    ink: "text-ivory",
  },
  {
    year: "Craft",
    title: "The Polki Ateliers",
    text: "Uncut diamonds foiled in pure gold — the house becomes known for bridal Kundan of museum calibre.",
    image: heroImg,
    alt: "Kundan polki bridal necklace on maroon silk",
    bg: "bg-maroon-deep",
    ink: "text-ivory",
  },
  {
    year: "Evolution",
    title: "A Modern Hand",
    text: "Italian chains, featherweight forms, fusion geometry — the atelier learns a new, lighter language of gold.",
    image: italianImg,
    alt: "Fluid Italian gold chain on ivory marble",
    bg: "bg-ivory",
    ink: "text-maroon-ink",
  },
  {
    year: "Today",
    title: "The Legacy Worn",
    text: "Four generations later, every bride still carries 1956 with her — in gold, in stone, in memory.",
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
    <section ref={ref} className="relative overflow-hidden bg-maroon-ink">
      {/* progress hairline */}
      <div className="absolute left-0 right-0 top-0 z-20 h-px bg-ivory/10">
        <div className="legacy-progress h-full w-full origin-left scale-x-0 bg-gold" />
      </div>

      <div ref={trackRef} className="flex h-[100svh] w-max">
        {CHAPTERS.map((c) => (
          <article
            key={c.year}
            className={`legacy-panel relative flex h-full w-screen flex-col items-center justify-center gap-10 px-8 md:flex-row md:gap-20 md:px-24 ${c.bg}`}
          >
            <div className="relative order-2 md:order-1 md:w-[38%]">
              <div className="overflow-hidden">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className={`legacy-img aspect-[3/4] w-full object-cover ${c.sepia ? "sepia-[0.35]" : ""}`}
                />
              </div>
              <span className="absolute -left-4 -top-4 h-16 w-16 border-l border-t border-gold/70" />
              <span className="absolute -bottom-4 -right-4 h-16 w-16 border-b border-r border-gold/70" />
            </div>
            <div className={`order-1 md:order-2 md:w-[42%] ${c.ink}`}>
              <span className="legacy-reveal block font-display text-6xl md:text-8xl text-gold-brush">{c.year}</span>
              <span className="legacy-reveal gold-hairline mt-6 block h-px w-24" />
              <h3 className="legacy-reveal mt-6 font-serif text-3xl font-light md:text-5xl">{c.title}</h3>
              <p className="legacy-reveal mt-6 max-w-md font-sans text-sm font-light leading-relaxed tracking-wide opacity-80">
                {c.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
