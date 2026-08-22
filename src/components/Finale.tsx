import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "./Logo";
import { GoldButton } from "./Magnetic";
import { scrollToSection, prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * The signature moment: maroon closes in, 1956 becomes TODAY,
 * the seal draws its circle, and the site exhales back into ivory.
 */
export function Finale() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=280%",
            scrub: 0.8,
            pin: true,
          },
        })
        .fromTo(".finale-1956", { opacity: 0, scale: 1.3, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "none" })
        .to(".finale-1956", { opacity: 0, scale: 0.8, filter: "blur(16px)", duration: 1, ease: "none" }, 1.5)
        .fromTo(".finale-today", { opacity: 0, scale: 1.2, filter: "blur(16px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "none" }, 1.9)
        .to(".finale-today", { opacity: 0, yPercent: -30, duration: 0.8, ease: "none" }, 3.1)
        .fromTo(".finale-logo", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 3.4)
        .add(() => {
          ref.current?.querySelector(".logo-draw")?.classList.add("animate");
        }, 3.5)
        .fromTo(".finale-word", { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out" }, 3.9)
        .fromTo(".finale-cta", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 4.4)
        .to(".finale-ivory", { opacity: 1, duration: 1, ease: "power1.inOut" }, 5.0);
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-maroon-ink grain">
      <span className="finale-1956 absolute font-display text-[36vw] leading-none text-gold-brush opacity-0 select-none md:text-[24vw]">
        1956
      </span>
      <span className="finale-today absolute font-display text-[30vw] leading-none text-gold-brush opacity-0 select-none md:text-[20vw]">
        TODAY
      </span>

      <div className="finale-logo relative z-10 flex flex-col items-center opacity-0">
        <Logo tone="light" className="h-44 w-44 md:h-52 md:w-52" showLegacy={false} />
        <h2 className="mt-8 overflow-hidden text-center font-serif text-3xl font-light tracking-wide text-ivory md:text-5xl">
          <span className="finale-word inline-block">A&nbsp;LEGACY</span>{" "}
          <span className="finale-word inline-block">THAT</span>{" "}
          <span className="finale-word inline-block italic text-gold-brush">CONTINUES.</span>
        </h2>
        <div className="finale-cta mt-10 opacity-0">
          <GoldButton tone="dark" onClick={() => scrollToSection("#collections")}>
            Explore the Collection
          </GoldButton>
        </div>
      </div>

      {/* final exhale into ivory */}
      <div className="finale-ivory pointer-events-none absolute inset-0 z-20 bg-ivory opacity-0" />
    </section>
  );
}
