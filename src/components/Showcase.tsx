import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getSectionImage } from "@/lib/assets-map";
import { Link } from "@tanstack/react-router";
import { Gem } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PIECES = [
  {
    id: "showcaseEarring",
    alt: "Kundan earring with ruby drop suspended in warm light",
    name: "The Heirloom Earring",
    spec: "Polki · Ruby · 22k Gold",
    no: "Atelier Nº 07",
    rotate: -3,
    route: "/collections",
  },
  {
    id: "showcaseBangle",
    alt: "Carved antique gold kada bangle with engraved heritage pattern",
    name: "The Heritage Kada",
    spec: "Hand-engraved · 22k Gold",
    no: "Atelier Nº 12",
    rotate: 3,
    route: "/collections",
  },
];

/** Atelier showcase — pieces rotate and draw the light as you scroll and hover. */
export function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const { settings } = useStoreSettings();
  const showImages = settings.display.showImages;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      if (showImages) {
        gsap.utils.toArray<HTMLElement>(".piece").forEach((piece, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          const img = piece.querySelector(".piece-img");
          if (img) {
            gsap.fromTo(
              img,
              { rotateZ: 4 * dir, scale: 1.08 },
              {
                rotateZ: -4 * dir,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: piece,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            );
          }
          const frame = piece.querySelector(".piece-frame");
          if (frame) {
            gsap.fromTo(
              frame,
              { opacity: 0, scale: 1.06 },
              {
                opacity: 1,
                scale: 1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: { trigger: piece, start: "top 65%" },
              },
            );
          }
        });
      }

      gsap.fromTo(
        ".showcase-title span",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [showImages]);

  /* Luxury spotlight on hover */
  const onSpot = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    el.style.setProperty("--spotlight-opacity", "1");
  };
  const offSpot = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--spotlight-opacity", "0");
  };

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory py-16 sm:py-24 md:py-40 grain">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 md:px-16">
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] sm:tracking-[0.5em] text-gold-deep uppercase">
            Selected Works
          </span>
          <h2 className="showcase-title mt-4 sm:mt-6 overflow-hidden font-serif text-4xl sm:text-5xl font-light text-maroon-ink md:text-7xl">
            <span className="inline-block">THE&nbsp;</span>
            <span className="inline-block">ATELIER&nbsp;</span>
            <span className="inline-block italic text-gold-brush">EDIT</span>
          </h2>
        </div>

        <div className="mt-12 sm:mt-20 grid grid-cols-1 gap-12 sm:gap-16 md:grid-cols-2 md:gap-24">
          {PIECES.map((p, i) => {
            const imgSrc = getSectionImage(p.id, settings.sectionImages);
            const hasImg = showImages && !!imgSrc;

            return (
              <article key={p.id} className={`piece ${i === 1 && hasImg ? "md:mt-32" : ""}`}>
                {hasImg && imgSrc ? (
                  <Link
                    to={p.route}
                    className="spotlight block relative overflow-hidden bg-sandstone"
                    data-cursor="view"
                    onMouseMove={onSpot}
                    onMouseLeave={offSpot}
                  >
                    <img
                      src={imgSrc}
                      alt={p.alt}
                      loading="lazy"
                      width={1024}
                      height={1280}
                      className="piece-img aspect-[4/5] w-full object-cover"
                    />
                    <span
                      className="piece-frame pointer-events-none absolute inset-4 sm:inset-5 border border-gold/50"
                      aria-hidden
                    />
                  </Link>
                ) : (
                  <Link to={p.route} className="block rounded-2xl border border-gold/40 bg-sandstone/60 p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[10px] tracking-[0.3em] text-gold-deep uppercase">
                        {p.no}
                      </span>
                      <Gem className="h-5 w-5 text-gold-deep" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl sm:text-3xl text-maroon-ink">{p.name}</h3>
                    <p className="mt-2 font-sans text-xs tracking-wider text-maroon-ink/70 uppercase">
                      {p.spec}
                    </p>
                  </Link>
                )}

                <div className="mt-5 sm:mt-6 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <span className="piece-reveal block font-sans text-[10px] tracking-[0.3em] sm:tracking-[0.4em] text-gold-deep uppercase">
                      {p.no}
                    </span>
                    <h3 className="piece-reveal mt-1.5 sm:mt-2 font-serif text-2xl sm:text-3xl font-light text-maroon-ink">
                      {p.name}
                    </h3>
                    <p className="piece-reveal mt-1 font-sans text-xs font-light tracking-[0.15em] sm:tracking-[0.2em] text-maroon-ink/60 uppercase">
                      {p.spec}
                    </p>
                  </div>
                  <Link
                    to={p.route}
                    data-cursor="cta"
                    className="piece-reveal group relative flex h-11 px-4 md:h-16 md:w-16 md:px-0 shrink-0 items-center justify-center rounded-full border border-gold/60 transition-colors duration-500 hover:bg-gold active:bg-gold/20"
                    aria-label={`View ${p.name}`}
                  >
                    <span className="font-sans text-[10px] md:text-[9px] font-semibold tracking-[0.2em] text-maroon transition-colors duration-500 group-hover:text-maroon-ink">
                      VIEW
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
