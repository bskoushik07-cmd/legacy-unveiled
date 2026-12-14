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
  },
];

/** Horizontal-scroll legacy timeline — vertical scroll drives lateral motion. */
export function Legacy() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    // Desktop: cinematic horizontal pinned scroll timeline
    mm.add("(min-width: 768px)", () => {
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
          scrub: 0.6,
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
          end: () => `+=${getDistance()}`,
          scrub: 0.6,
        },
      });
    });

    // Mobile: natural vertical cards with subtle per-panel reveal and zero pin clipping
    mm.add("(max-width: 767px)", () => {
      gsap.utils.toArray<HTMLElement>(".legacy-panel").forEach((panel) => {
        const lines = panel.querySelectorAll(".legacy-reveal");
        gsap.fromTo(
          lines,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: panel, start: "top 80%" },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="heritage" ref={ref} className="relative overflow-hidden bg-maroon-ink">
      {/* progress hairline (desktop horizontal track) */}
      <div className="hidden md:block absolute left-0 right-0 top-0 z-20 h-px bg-ivory/10">
        <div className="legacy-progress h-full w-full origin-left scale-x-0 bg-gold" />
      </div>

      <div ref={trackRef} className="flex flex-col md:flex-row h-auto md:h-[100svh] w-full md:w-max">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.year}
            className={`legacy-panel relative flex h-auto md:h-full w-full md:w-screen md:shrink-0 md:min-w-[100vw] md:max-w-[100vw] overflow-hidden items-center justify-center py-14 sm:py-16 md:py-0 md:pt-14 ${c.bg}`}
          >
            <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center gap-7 sm:gap-8 px-5 sm:px-6 md:flex-row md:gap-12 lg:gap-16 md:px-12">
              {/* Image Box */}
              <div className="relative order-2 md:order-1 w-full max-w-xs sm:max-w-sm md:w-[42%] lg:w-[45%] shrink-0">
                <div className="overflow-hidden shadow-2xl rounded-sm">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className={`legacy-img aspect-[4/3] sm:aspect-[3/4] w-full object-cover ${c.sepia ? "sepia-[0.35]" : ""}`}
                  />
                </div>
                <span className="absolute -left-2 -top-2 sm:-left-2.5 sm:-top-2.5 h-10 w-10 sm:h-12 sm:w-12 border-l-2 border-t-2 border-gold/70" />
                <span className="absolute -bottom-2 -right-2 sm:-bottom-2.5 sm:-right-2.5 h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-r-2 border-gold/70" />
              </div>

              {/* Rich Content Box */}
              <div className={`relative z-10 order-1 md:order-2 flex-1 max-w-xl ${c.ink}`}>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="legacy-reveal font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gold-brush leading-none">
                      {c.year}
                    </span>
                    <div className="h-8 sm:h-10 w-px bg-gold/40" />
                    <span className="legacy-reveal font-sans text-[9.5px] sm:text-[10px] font-bold tracking-[0.28em] sm:tracking-[0.4em] text-gold uppercase">
                      CHAPTER 0{i + 1} OF 0{CHAPTERS.length}
                    </span>
                  </div>

                  <p className="legacy-reveal mt-2.5 sm:mt-3 font-sans text-[10px] font-semibold tracking-[0.26em] sm:tracking-[0.35em] text-gold-deep uppercase">
                    {c.subtitle}
                  </p>

                  <h3 className="legacy-reveal mt-2.5 sm:mt-3 font-serif text-3xl font-normal sm:text-4xl md:text-5xl lg:text-6xl tracking-wide">
                    {c.title}
                  </h3>

                  <p className="legacy-reveal mt-3.5 sm:mt-4 max-w-lg font-sans text-sm font-light leading-relaxed tracking-wide opacity-85">
                    {c.text}
                  </p>

                  {/* Archival Specs Grid */}
                  <div className="legacy-reveal mt-5 sm:mt-6 flex flex-wrap gap-x-6 gap-y-3 sm:grid sm:grid-cols-3 border-y border-gold/20 py-4">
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
                  <div className="legacy-reveal mt-5 sm:mt-6">
                    <Link
                      to="/collections"
                      className="group relative inline-flex min-h-[40px] items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.28em] sm:tracking-[0.35em] text-gold uppercase"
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
