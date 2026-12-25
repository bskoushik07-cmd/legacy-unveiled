import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { GoldButton } from "./Magnetic";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getSectionImage } from "@/lib/assets-map";

gsap.registerPlugin(ScrollTrigger);

export function Hero({ active }: { active: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { settings } = useStoreSettings();
  const heroImgSrc = getSectionImage("hero", settings.sectionImages);
  const showImages = settings.display.showImages && !!heroImgSrc;

  /* Entrance — plays once the intro veil lifts */
  useEffect(() => {
    if (!active) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (showImages) {
        tl.fromTo(
          ".hero-mask",
          { clipPath: "circle(0% at 50% 52%)" },
          { clipPath: "circle(120% at 50% 52%)", duration: 1.1, ease: "power2.inOut" },
        ).fromTo(
          ".hero-img",
          { scale: 1.35 },
          { scale: 1.12, duration: 1.3, ease: "power2.out" },
          0,
        );
      }
      tl.fromTo(
        ".hero-word",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.06 },
        showImages ? 0.35 : 0.1,
      ).fromTo(
        ".hero-fade",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
        showImages ? 0.65 : 0.3,
      );
    });

    // Mobile: full-bleed PageHeader-style entrance with zero clip-path trap
    mm.add("(max-width: 767px)", () => {
      gsap.set(".hero-mask", { clipPath: "none" });
      gsap.fromTo(
        ".hero-copy-inner",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", clearProps: "transform" },
      );
    });

    return () => mm.revert();
  }, [active, showImages]);

  /* Scroll: desktop-only cinematic zoom & dim */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      if (showImages) {
        tl.to(".hero-img", { scale: 1.55, ease: "none" }, 0);
      }
      tl.to(".hero-copy", { yPercent: -30, opacity: 0, ease: "none" }, 0).to(
        ".hero-dim",
        { opacity: 0.72, ease: "none" },
        0.15,
      );
    });

    return () => mm.revert();
  }, [showImages]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex aspect-[1376/768] md:aspect-auto md:h-[100svh] w-full flex-col items-center justify-center md:justify-end overflow-hidden bg-[#0D0303] md:bg-maroon-deep text-ivory grain"
    >
      {/* Hero image layer — exact 1376x768 fit on mobile (zero crop, zero bars), full-bleed on desktop */}
      {showImages && heroImgSrc ? (
        <div className="hero-mask absolute inset-0 z-0">
          <img
            src={heroImgSrc}
            alt="Royal Mysore Gandaberunda emblem crafted in antique 22K gold, rubies and polki diamonds"
            width={1376}
            height={768}
            className="hero-img h-full w-full object-cover object-center"
            fetchPriority="high"
          />

          {/* Rich luxury cinematic overlay for crisp text readability */}
          <div className="absolute inset-0 bg-black/40 md:bg-transparent md:bg-gradient-to-t md:from-black/85 md:via-maroon-deep/45 md:to-black/70" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 md:h-44 bg-gradient-to-b from-black/65 via-black/15 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 md:h-48 bg-gradient-to-t from-maroon-ink/85 via-black/25 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep via-maroon-ink to-maroon-deep">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] sm:h-[600px] sm:w-[600px] rounded-full opacity-25 blur-[90px] sm:blur-[140px]"
            style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
          />
        </div>
      )}

      {/* Ambient gold glow in center */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[340px] sm:h-[500px] sm:w-[800px] rounded-full opacity-20 blur-[80px] sm:blur-[140px]"
        style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
      />

      <div className="hero-dim hidden md:block absolute inset-0 bg-maroon-ink opacity-0" />

      {/* Copy — neatly proportioned inside the exact 1376x768 banner on mobile */}
      <div className="hero-copy relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 md:px-12 pb-5 md:pb-[14vh]">
        <div className="hero-copy-inner flex flex-col items-center">
          <p className="hero-fade mb-1.5 sm:mb-3.5 font-sans text-[8.5px] sm:text-[11px] font-semibold tracking-[0.22em] sm:tracking-[0.5em] text-gold uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            ✦ The House of Legacy · Since 1956 ✦
          </p>
          <h1 className="overflow-hidden font-serif text-[1.45rem] sm:text-5xl leading-[1.04] font-light text-ivory md:text-[7.5vw] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            <span className="block overflow-hidden">
              <span className="hero-word inline-block">CRAFTED</span>{" "}
              <span className="hero-word inline-block">THROUGH</span>
            </span>
            <span className="block overflow-hidden mt-0.5 md:mt-0">
              <span className="hero-word inline-block italic text-gold-brush font-normal drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)]">
                GENERATIONS
              </span>
            </span>
          </h1>

          {/* Gold hairline ornament matching Collections hero */}
          <div className="hero-fade hidden sm:flex items-center justify-center gap-3 mt-3 md:hidden">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-[10px] select-none">✦</span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <div className="hero-fade mt-3 sm:mt-5 md:mt-8 flex items-center justify-center">
            <Link to="/collections">
              <GoldButton tone="dark" className="px-5 py-2 text-[9.5px] tracking-[0.2em] sm:px-8 sm:py-3.5 sm:text-[11px] sm:tracking-[0.3em]">
                Explore Collections
              </GoldButton>
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Prompt */}
      <div className="hero-fade absolute bottom-1.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-0.5 opacity-75 pointer-events-none">
        <span className="font-sans text-[7.5px] sm:text-[9px] font-medium tracking-[0.3em] text-gold uppercase">
          Explore
        </span>
        <ChevronDown className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold animate-bounce" />
      </div>
    </section>
  );
}
