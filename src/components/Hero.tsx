import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImg from "@/assets/hero.jpg";
import { GoldButton } from "./Magnetic";
import { scrollToSection, prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

export function Hero({ active }: { active: boolean }) {
  const ref = useRef<HTMLElement>(null);

  /* Entrance — plays once the intro veil lifts */
  useEffect(() => {
    if (!active) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-mask",
        { clipPath: "circle(0% at 50% 52%)" },
        { clipPath: "circle(120% at 50% 52%)", duration: 2.2, ease: "power2.inOut" },
      )
        .fromTo(".hero-img", { scale: 1.45 }, { scale: 1.12, duration: 2.6, ease: "power2.out" }, 0)
        .fromTo(
          ".hero-word",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.12 },
          0.9,
        )
        .fromTo(".hero-fade", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 1.6);
    }, ref);
    return () => ctx.revert();
  }, [active]);

  /* Scroll: image pushes toward the viewer, scene dims into maroon */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        })
        .to(".hero-img", { scale: 1.55, ease: "none" }, 0)
        .to(".hero-copy", { yPercent: -30, opacity: 0, ease: "none" }, 0)
        .to(".hero-dim", { opacity: 0.72, ease: "none" }, 0.15);
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] overflow-hidden bg-maroon-ink">
      {/* Image emerging through the cinematic mask */}
      <div className="hero-mask absolute inset-0" style={{ clipPath: "circle(0% at 50% 52%)" }}>
        <img
          src={heroImg}
          alt="Kundan bridal necklace in antique gold resting on royal maroon silk"
          width={1280}
          height={1600}
          className="hero-img h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-ink/80 via-maroon-ink/10 to-maroon-ink/40" />
      </div>
      <div className="hero-dim absolute inset-0 bg-maroon-ink opacity-0" />

      {/* Copy */}
      <div className="hero-copy relative z-10 flex h-full flex-col items-center justify-end pb-[14vh] text-center">
        <p className="hero-fade mb-6 font-sans text-[10px] font-light tracking-[0.6em] text-gold uppercase opacity-0">
          The House of Koushik
        </p>
        <h1 className="overflow-hidden font-serif text-[13vw] leading-[0.95] font-light text-ivory md:text-[7.5vw]">
          <span className="block overflow-hidden">
            <span className="hero-word inline-block">CRAFTED</span>{" "}
            <span className="hero-word inline-block">THROUGH</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block italic text-gold-brush">GENERATIONS</span>
          </span>
        </h1>
        <p className="hero-fade mt-6 max-w-md font-sans text-sm font-light tracking-wide text-ivory/75 opacity-0">
          A legacy of fine jewellery since 1956.
        </p>
        <div className="hero-fade mt-10 opacity-0">
          <GoldButton tone="dark" onClick={() => scrollToSection("#collections")}>
            Explore the Collection
          </GoldButton>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-fade absolute bottom-8 left-1/2 z-10 -translate-x-1/2 opacity-0">
        <div className="flex flex-col items-center gap-3">
          <span className="font-sans text-[9px] tracking-[0.5em] text-ivory/50 uppercase">Scroll</span>
          <span className="gold-hairline block h-12 w-px origin-top animate-pulse" style={{ background: "linear-gradient(180deg, var(--gold), transparent)" }} />
        </div>
      </div>
    </section>
  );
}
