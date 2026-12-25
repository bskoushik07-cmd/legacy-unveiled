import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import heritageImg from "@/assets/heritage.jpg";
import nakasImg from "@/assets/nakas.jpg";
import bridalImg from "@/assets/bridal-editorial.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    year: "1956",
    title: "A Journey of Trust",
    subtitle: "THE FOUNDATION · 15TH AUGUST 1956",
    text: "On 15th August 1956, as India celebrated its ninth Independence Day, a young entrepreneur, Shri. Ramachandra Shetty, began a journey of his own. With a modest 180-square-foot store in Mysuru, he laid the foundation of what would eventually become Lalitha Jewellery Mart. The business began primarily as a pawn broking establishment, built on something that would remain at the heart of the family for generations to come — trust.",
    specs: [
      { label: "Founder", val: "Shri. Ramachandra Shetty" },
      { label: "Inception", val: "15th August 1956, Mysuru" },
      { label: "Modest Beginning", val: "180-Sq-Ft Store" },
    ],
    image: heritageImg,
    alt: "Archival photograph of founding legacy in Mysuru, 1956",
    bg: "bg-sandstone",
    ink: "text-maroon-ink",
    sepia: true,
    imgPos: "object-center",
  },
  {
    year: "Lalitha",
    title: "Named After Love",
    subtitle: "A PERSONAL TRIBUTE",
    text: "But the name of the store carried a story far more personal. Shri. Ramachandra Shetty named the business “Lalitha”, after his beloved wife. It was his way of giving the enterprise a name that represented not just his family, but someone who stood beside him as he began building his dream. What started as a humble establishment gradually grew beyond its beginnings. Over the decades, Lalitha Jewellery Mart evolved with the changing times, expanding into jewellery retail and manufacturing, while remaining rooted in the values on which it was founded.",
    specs: [
      { label: "Name Origin", val: "Beloved Wife “Lalitha”" },
      { label: "Evolution", val: "Retail & Fine Manufacturing" },
      { label: "Rooted Core", val: "Uncompromising Family Trust" },
    ],
    image: nakasImg,
    alt: "Handcrafted heritage Nakas gold jewelry representing four generations of craft",
    bg: "bg-maroon",
    ink: "text-ivory",
    imgPos: "object-center",
  },
  {
    year: "70 Years",
    title: "More Than Jewellery",
    subtitle: "FOUR GENERATIONS · 1956 TO PRESENT",
    text: "From one small store to a growing jewellery house, the journey has always been about more than jewellery. It has been about trust earned, relationships built and a legacy passed from one generation to the next. As Lalitha Jewellery Mart celebrates its 70th anniversary, the legacy of Shri. Ramachandra Shetty continues to live on, carried forward by the third and fourth generations of the family. With the same spirit of enterprise with which it began in 1956, the family continues to build upon the foundation laid seven decades ago, while looking confidently towards the future.",
    specs: [
      { label: "Historic Milestone", val: "70th Anniversary" },
      { label: "Leadership", val: "3rd & 4th Generation Family" },
      { label: "Living Legacy", val: "Trust Earned Across Generations" },
    ],
    image: bridalImg,
    alt: "Heirloom royal wedding jewelry worn with timeless family grace",
    bg: "bg-maroon-deep",
    ink: "text-ivory",
    imgPos: "object-top",
  },
];

/** Horizontal-scroll legacy timeline — vertical scroll drives lateral motion on desktop & mobile. */
export function Legacy() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    // Shared horizontal pinned scroll timeline for desktop & mobile
    const setupHorizontalPin = (scrub: number, withInnerReveals: boolean) => {
      const track = trackRef.current!;
      const totalPanels = CHAPTERS.length;
      const getDistance = () => window.innerWidth * (totalPanels - 1);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      if (withInnerReveals) {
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
      }

      gsap.to(".legacy-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub,
        },
      });
    };

    mm.add("(min-width: 768px)", () => {
      setupHorizontalPin(0.6, true);
    });

    // Mobile: pure, smooth horizontal glide without clubbed inner staggers
    mm.add("(max-width: 767px)", () => {
      setupHorizontalPin(0.45, false);
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="heritage" ref={ref} className="relative overflow-hidden bg-maroon-ink">
      {/* Progress hairline (bottom on mobile so it clears sticky navbar, top on desktop) */}
      <div className="absolute left-0 right-0 bottom-0 md:top-0 md:bottom-auto z-20 h-[2px] bg-ivory/15">
        <div className="legacy-progress h-full w-full origin-left scale-x-0 bg-gold" />
      </div>

      <div ref={trackRef} className="flex h-[100svh] w-max">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.year}
            className={`legacy-panel relative flex h-full w-screen shrink-0 min-w-[100vw] max-w-[100vw] overflow-hidden items-center justify-center pt-[102px] pb-7 md:py-0 md:pt-14 ${c.bg}`}
          >
            <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-stretch justify-between md:justify-center gap-2.5 px-4 sm:px-6 md:flex-row md:items-center md:gap-12 lg:gap-16 md:px-12">
              {/* Mobile-only compact header above photo */}
              <div className={`md:hidden shrink-0 ${c.ink}`}>
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-3xl font-bold tracking-tight text-gold-brush leading-none">
                    {c.year}
                  </span>
                  <div className="h-6 w-px bg-gold/40 shrink-0" />
                  <span className="font-sans text-[9px] font-bold tracking-[0.24em] text-gold uppercase">
                    CHAPTER 0{i + 1} OF 0{CHAPTERS.length}
                  </span>
                </div>
                <p className="mt-1 font-sans text-[9px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
                  {c.subtitle}
                </p>
                <h3 className="mt-0.5 font-serif text-2xl font-normal tracking-wide leading-tight">
                  {c.title}
                </h3>
              </div>

              {/* Photo Box (centered under header on mobile, left column on desktop) */}
              <div className="relative mx-auto w-full max-w-sm md:mx-0 md:w-[42%] lg:w-[45%] shrink-0 px-1.5 md:px-0">
                <div className="relative">
                  <div className="overflow-hidden shadow-xl rounded-sm">
                    <img
                      src={c.image}
                      alt={c.alt}
                      loading={i === 0 ? "eager" : "lazy"}
                      width={1024}
                      height={1280}
                      className={`legacy-img h-[22svh] sm:h-[26svh] md:h-auto md:aspect-[3/4] w-full object-cover ${c.imgPos} ${c.sepia ? "sepia-[0.35]" : ""}`}
                    />
                  </div>
                  <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-6 w-6 md:-left-2.5 md:-top-2.5 md:h-12 md:w-12 border-l-2 border-t-2 border-gold/70" />
                  <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-6 w-6 md:-bottom-2.5 md:-right-2.5 md:h-12 md:w-12 border-b-2 border-r-2 border-gold/70" />
                </div>
              </div>

              {/* Content Box */}
              <div className={`relative z-10 flex flex-1 flex-col justify-between md:justify-center max-w-xl ${c.ink}`}>
                <div>
                  {/* Desktop-only Header inside right column */}
                  <div className="hidden md:block">
                    <div className="flex items-center gap-4">
                      <span className="legacy-reveal font-display text-7xl lg:text-8xl font-bold tracking-tight text-gold-brush leading-none">
                        {c.year}
                      </span>
                      <div className="h-10 w-px bg-gold/40" />
                      <span className="legacy-reveal font-sans text-[10px] font-bold tracking-[0.4em] text-gold uppercase">
                        CHAPTER 0{i + 1} OF 0{CHAPTERS.length}
                      </span>
                    </div>

                    <p className="legacy-reveal mt-3 font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                      {c.subtitle}
                    </p>

                    <h3 className="legacy-reveal mt-3 font-serif text-5xl lg:text-6xl font-normal tracking-wide">
                      {c.title}
                    </h3>
                  </div>

                  <p className="legacy-reveal md:mt-4 max-w-lg font-sans text-[11.5px] leading-[1.46] sm:text-xs md:text-sm font-light md:leading-relaxed tracking-wide opacity-90">
                    {c.text}
                  </p>
                </div>

                <div className="mt-2.5 md:mt-6">
                  {/* Archival Specs — crisp compact aligned rows on mobile, 3-col grid on desktop */}
                  <div className="legacy-reveal flex flex-col divide-y divide-gold/15 md:divide-y-0 md:grid md:grid-cols-3 md:gap-4 border-y border-gold/25 py-1.5 md:py-4">
                    {c.specs.map((s, idx) => (
                      <div
                        key={idx}
                        className="flex items-baseline justify-between gap-2 py-1 md:py-0 md:flex-col md:justify-start md:gap-0.5"
                      >
                        <span className="font-sans text-[8.5px] md:text-[9px] uppercase tracking-widest opacity-65 shrink-0">
                          {s.label}
                        </span>
                        <span className="font-sans text-[10.5px] md:text-xs font-semibold tracking-wider text-gold text-right md:text-left">
                          {s.val}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Chapter Footer Action Link (left-aligned, clear of bottom-right WhatsApp FAB) */}
                  <div className="legacy-reveal mt-2 md:mt-6 pr-16 md:pr-0">
                    <Link
                      to="/collections"
                      className="group relative inline-flex min-h-[36px] md:min-h-[40px] items-center gap-2 font-sans text-[10px] md:text-[11px] font-semibold tracking-[0.26em] md:tracking-[0.35em] text-gold uppercase"
                    >
                      <span>Explore Collections</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
