import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/** Pinned maroon act: 1956 dissolves cleanly into TODAY, then the legacy line. */
export function Era() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    // Desktop: cinematic sequential dissolve (1956 -> TODAY -> Heading)
    mm.add("(min-width: 768px)", () => {
      gsap.set(".era-line-h", { scaleX: 0 });
      gsap.set(".era-word", { yPercent: 110, opacity: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=220%",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        })
        // Act 1: 1956
        .fromTo(
          ".era-1956",
          { opacity: 0, scale: 1.2, letterSpacing: "0.18em" },
          { opacity: 1, scale: 1, letterSpacing: "0em", duration: 0.9, ease: "none" },
          0,
        )
        .to(
          ".era-1956",
          { opacity: 0, scale: 0.88, filter: "blur(10px)", duration: 0.7, ease: "none" },
          1.2,
        )
        // Act 2: TODAY (starts after 1956 has cleared — no clubbing)
        .fromTo(
          ".era-today",
          { opacity: 0, scale: 1.15, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.8, ease: "none" },
          1.95,
        )
        .to(
          ".era-today",
          { opacity: 0, scale: 0.9, filter: "blur(8px)", duration: 0.65, ease: "none" },
          3.05,
        )
        // Act 3: Hairlines + Heading
        .to(".era-line-h", { scaleX: 1, duration: 0.6, ease: "none" }, 3.7)
        .to(
          ".era-word",
          { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.14, ease: "power2.out" },
          3.85,
        )
        .to({}, { duration: 0.6 });
    });

    // Mobile: same sequential pinned scroll animation, blur-free for smooth 60fps phone scrolling
    mm.add("(max-width: 767px)", () => {
      gsap.set(".era-line-h", { scaleX: 0 });
      gsap.set(".era-word", { yPercent: 50, opacity: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=150%",
            scrub: 0.45,
            pin: true,
            anticipatePin: 1,
          },
        })
        // Act 1: 1956
        .fromTo(
          ".era-1956",
          { opacity: 0, scale: 1.12 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "none" },
          0,
        )
        .to(".era-1956", { opacity: 0, scale: 0.92, duration: 0.6, ease: "none" }, 1.1)
        // Act 2: TODAY (strictly after 1956 fades out)
        .fromTo(
          ".era-today",
          { opacity: 0, scale: 1.12 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "none" },
          1.75,
        )
        .to(".era-today", { opacity: 0, scale: 0.92, duration: 0.55, ease: "none" }, 2.85)
        // Act 3: Hairlines + Heading
        .to(".era-line-h", { scaleX: 1, duration: 0.5, ease: "none" }, 3.45)
        .to(
          ".era-word",
          { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: "power2.out" },
          3.6,
        )
        .to({}, { duration: 0.5 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="era"
      className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-maroon grain"
    >
      <span className="era-1956 absolute font-display text-[30vw] leading-none text-hollow opacity-0 select-none md:text-[26vw]">
        1956
      </span>
      <span className="era-today absolute font-display text-[26vw] leading-none text-hollow opacity-0 select-none md:text-[22vw]">
        TODAY
      </span>
      <div className="relative z-10 px-4 sm:px-8 text-center">
        <span className="era-line-h gold-hairline mx-auto mb-6 md:mb-8 block h-px w-28 sm:w-40 origin-center" />
        <h2 className="overflow-hidden font-serif text-[1.9rem] sm:text-4xl font-light tracking-wide text-ivory md:text-6xl">
          <span className="era-word inline-block">GENERATIONS</span>{" "}
          <span className="era-word inline-block">OF</span>{" "}
          <span className="era-word inline-block italic text-gold-brush">CRAFTSMANSHIP</span>
        </h2>
        <span className="era-line-h gold-hairline mx-auto mt-6 md:mt-8 block h-px w-28 sm:w-40 origin-center" />
      </div>
    </section>
  );
}
