import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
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
    const ctx = gsap.context(() => {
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
    }, ref);
    return () => ctx.revert();
  }, [active, showImages]);

  /* Scroll: image pushes toward the viewer, scene dims into maroon */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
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
    }, ref);
    return () => ctx.revert();
  }, [showImages]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] overflow-hidden bg-maroon-ink">
      {/* Background ambient lighting or image emerging through the mask */}
      {showImages && heroImgSrc ? (
        <div className="hero-mask absolute inset-0" style={{ clipPath: "circle(0% at 50% 52%)" }}>
          <img
            src={heroImgSrc}
            alt="Royal Mysore Gandaberunda emblem crafted in antique 22K gold, rubies and polki diamonds"
            width={1920}
            height={1080}
            className="hero-img h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          {/* Cinematic lighting overlay to enhance contrast and royal depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-ink/95 via-maroon-ink/30 to-black/60" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-maroon-ink via-maroon-ink/70 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep via-maroon-ink to-maroon-deep">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full opacity-25 blur-[140px]"
            style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
          />
        </div>
      )}
      <div className="hero-dim absolute inset-0 bg-maroon-ink opacity-0" />

      {/* Copy */}
      <div className="hero-copy relative z-10 flex h-full flex-col items-center justify-end pb-[14vh] text-center px-4">
        <p className="hero-fade mb-5 font-sans text-[10px] font-semibold tracking-[0.6em] text-gold uppercase opacity-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          The House of Legacy · Since 1956
        </p>
        <h1 className="overflow-hidden font-serif text-[13vw] leading-[0.95] font-light text-ivory md:text-[7.5vw] drop-shadow-[0_4px_35px_rgba(0,0,0,0.95)]">
          <span className="block overflow-hidden">
            <span className="hero-word inline-block">CRAFTED</span>{" "}
            <span className="hero-word inline-block">THROUGH</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block italic text-gold-brush">GENERATIONS</span>
          </span>
        </h1>
        <p className="hero-fade mt-5 max-w-md font-sans text-sm font-light tracking-wide text-ivory/90 opacity-0 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          A legacy of fine jewellery and certified bullion rates.
        </p>
        <div className="hero-fade mt-8 opacity-0 flex items-center justify-center">
          <Link to="/collections">
            <GoldButton tone="dark">Explore Collections</GoldButton>
          </Link>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-fade absolute bottom-8 left-1/2 z-10 -translate-x-1/2 opacity-0">
        <div className="flex flex-col items-center gap-3">
          <span className="font-sans text-[9px] tracking-[0.5em] text-ivory/50 uppercase">
            Scroll
          </span>
          <span
            className="gold-hairline block h-12 w-px origin-top animate-pulse"
            style={{ background: "linear-gradient(180deg, var(--gold), transparent)" }}
          />
        </div>
      </div>
    </section>
  );
}
