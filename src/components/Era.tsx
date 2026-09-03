import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/** Pinned maroon act: 1956 dissolves into TODAY, then the legacy line. */
export function Era() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=250%",
            scrub: 0.8,
            pin: true,
          },
        })
        .fromTo(
          ".era-1956",
          { opacity: 0, scale: 1.25, letterSpacing: "0.2em" },
          { opacity: 1, scale: 1, letterSpacing: "0em", duration: 1, ease: "none" },
        )
        .to(
          ".era-1956",
          { opacity: 0, scale: 0.85, filter: "blur(14px)", duration: 1, ease: "none" },
          1.4,
        )
        .fromTo(
          ".era-today",
          { opacity: 0, scale: 1.15, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "none" },
          1.8,
        )
        .fromTo(".era-line-h", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "none" }, 2.6)
        .fromTo(
          ".era-word",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.18, ease: "power2.out" },
          2.9,
        )
        .to({}, { duration: 0.6 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="heritage"
      className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-maroon grain"
    >
      <span className="era-1956 absolute font-display text-[34vw] leading-none text-hollow opacity-0 select-none md:text-[26vw]">
        1956
      </span>
      <span className="era-today absolute font-display text-[30vw] leading-none text-hollow opacity-0 select-none md:text-[22vw]">
        TODAY
      </span>
      <div className="relative z-10 text-center">
        <span className="era-line-h gold-hairline mx-auto mb-8 block h-px w-40 origin-center" />
        <h2 className="overflow-hidden font-serif text-4xl font-light tracking-wide text-ivory md:text-6xl">
          <span className="era-word inline-block">GENERATIONS</span>{" "}
          <span className="era-word inline-block">OF</span>{" "}
          <span className="era-word inline-block italic text-gold-brush">CRAFTSMANSHIP</span>
        </h2>
        <span className="era-line-h gold-hairline mx-auto mt-8 block h-px w-40 origin-center" />
      </div>
    </section>
  );
}
