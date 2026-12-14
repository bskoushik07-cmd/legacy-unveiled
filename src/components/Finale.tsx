import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { GoldButton } from "./Magnetic";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { Calendar, Instagram } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Finale() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=200%",
            scrub: 0.8,
            pin: true,
          },
        })
        .fromTo(
          ".finale-1956",
          { opacity: 0, scale: 1.3, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "none" },
        )
        .to(
          ".finale-1956",
          { opacity: 0, scale: 0.8, filter: "blur(16px)", duration: 1, ease: "none" },
          1.5,
        )
        .fromTo(
          ".finale-today",
          { opacity: 0, scale: 1.2, filter: "blur(16px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "none" },
          1.9,
        )
        .to(".finale-today", { opacity: 0, yPercent: -30, duration: 0.8, ease: "none" }, 3.1)
        .fromTo(
          ".finale-logo",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" },
          3.4,
        )
        .add(() => {
          ref.current?.querySelector(".logo-draw")?.classList.add("animate");
        }, 3.5)
        .fromTo(
          ".finale-word",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out" },
          3.9,
        )
        .fromTo(
          ".finale-cta",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          4.4,
        );
    });

    // Smooth unpinned entrance on mobile screens
    mm.add("(max-width: 767px)", () => {
      gsap.set(".finale-1956", { opacity: 0.08, scale: 1 });
      gsap.set(".finale-today", { opacity: 0 });
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        })
        .fromTo(
          ".finale-logo",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        )
        .add(() => {
          ref.current?.querySelector(".logo-draw")?.classList.add("animate");
        }, 0.1)
        .fromTo(
          ".finale-word",
          { yPercent: 60, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power2.out" },
          0.2,
        )
        .fromTo(
          ".finale-cta",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          0.4,
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[78svh] md:h-[100svh] items-center justify-center overflow-hidden bg-maroon-ink py-16 md:py-0 grain"
    >
      <span className="finale-1956 absolute font-display text-[32vw] leading-none text-gold-brush opacity-0 select-none md:text-[24vw]">
        1956
      </span>
      <span className="finale-today absolute font-display text-[28vw] leading-none text-gold-brush opacity-0 select-none md:text-[20vw]">
        TODAY
      </span>

      <div className="finale-logo relative z-10 flex flex-col items-center px-5 sm:px-6 text-center opacity-0">
        <Logo tone="light" className="h-28 w-28 sm:h-36 sm:w-36 md:h-48 md:w-48" showLegacy={false} />

        <p className="mt-4 font-sans text-[11px] sm:text-xs font-medium tracking-[0.22em] sm:tracking-[0.4em] text-gold uppercase">
          ✦ Four Generations of Excellence ✦
        </p>

        <h2 className="mt-3 sm:mt-4 max-w-2xl overflow-hidden font-serif text-3xl font-light tracking-wide text-ivory sm:text-4xl md:text-6xl">
          <span className="finale-word inline-block">A&nbsp;LEGACY</span>{" "}
          <span className="finale-word inline-block">THAT</span>{" "}
          <span className="finale-word inline-block italic text-gold-brush">CONTINUES.</span>
        </h2>

        <p className="mt-4 max-w-lg font-sans text-sm font-light leading-relaxed tracking-wide text-ivory/80">
          Experience timeless goldsmithing in person. Visit our showroom in Mysuru, or explore our
          digital catalogue.
        </p>

        <div className="finale-cta mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 opacity-0">
          <Link to="/collections">
            <GoldButton tone="dark">Explore Collections</GoldButton>
          </Link>

          <Link
            to="/scheme"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/40 bg-maroon-deep/60 px-6 py-3 font-sans text-[11px] font-semibold tracking-[0.22em] sm:tracking-[0.3em] text-ivory uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-maroon-ink shadow-md"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Gold Schemes</span>
          </Link>

          <a
            href="https://www.instagram.com/lalithajewellerymart/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/40 bg-maroon-deep/60 px-6 py-3 font-sans text-[11px] font-semibold tracking-[0.22em] sm:tracking-[0.3em] text-ivory uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-maroon-ink shadow-md"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>Follow on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
