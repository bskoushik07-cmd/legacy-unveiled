import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Logo } from "./Logo";
import { prefersReducedMotion, stopScroll, startScroll } from "@/lib/smooth-scroll";

/**
 * Cinematic opening: gold frame draws itself around an ivory screen,
 * the monogram strokes in, SINCE 1956 arrives letter by letter,
 * ivory surrenders to royal maroon, and the veil lifts into the hero.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setGone(true);
      onDone();
      return;
    }
    stopScroll();
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      gsap.to(ref.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          setGone(true);
          startScroll();
          onDone();
        },
      });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
      tl.fromTo(
        ".intro-frame",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.7, ease: "power1.inOut" },
      )
        .add(
          () =>
            ref.current?.querySelectorAll(".logo-draw").forEach((l) => l.classList.add("animate")),
          0.15,
        )
        .fromTo(
          ".intro-logo-dark",
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.5 },
          0.15,
        )
        .fromTo(
          ".intro-legacy-dark span",
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.025, ease: "power2.out" },
          0.4,
        )
        /* ivory surrenders to maroon */
        .to(".intro-maroon", { opacity: 1, duration: 0.45, ease: "power2.in" }, 0.8)
        .fromTo(
          ".intro-logo-light",
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: "power2.in" },
          0.8,
        )
        .to(".intro-ivory-layer", { opacity: 0, duration: 0.35, ease: "power1.in" }, 0.9)
        .add(finish, 1.35);
    }, ref);

    const skip = () => finish();
    const el = ref.current;
    el?.addEventListener("click", skip);
    return () => {
      el?.removeEventListener("click", skip);
      ctx.revert();
      startScroll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  const letters = "SINCE 1956".split("").map((c, i) => (
    <span key={i} className="inline-block opacity-0">
      {c === " " ? "\u00A0" : c}
    </span>
  ));

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[97] flex items-center justify-center bg-ivory"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      role="presentation"
      aria-label="Introduction — click to skip"
    >
      {/* ivory layer — dark ink mark */}
      <div className="intro-ivory-layer absolute inset-0 flex items-center justify-center">
        <svg
          className="absolute inset-0 h-full w-full p-5 md:p-8"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <rect
            className="intro-frame"
            x="1"
            y="1"
            width="98"
            height="98"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.25"
            pathLength={1}
            strokeDasharray={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="intro-logo-dark relative z-10 flex flex-col items-center opacity-0">
          <Logo tone="dark" className="h-44 w-44 md:h-56 md:w-56" showLegacy={false} />
          <p className="intro-legacy-dark mt-6 flex font-serif text-base font-bold tracking-[0.4em] text-maroon uppercase sm:text-lg md:text-xl">
            {letters}
          </p>
        </div>
      </div>

      {/* maroon layer — ivory ink mark, identical composition */}
      <div className="intro-maroon absolute inset-0 flex items-center justify-center bg-maroon opacity-0">
        <svg
          className="absolute inset-0 h-full w-full p-5 md:p-8"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <rect
            x="1"
            y="1"
            width="98"
            height="98"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="intro-logo-light relative z-10 flex flex-col items-center opacity-0">
          <Logo tone="light" className="h-44 w-44 md:h-56 md:w-56" showLegacy={false} />
          <p className="mt-6 flex font-serif text-base font-bold tracking-[0.4em] text-gold uppercase sm:text-lg md:text-xl">
            {"SINCE 1956".split("").map((c, i) => (
              <span key={i} className="inline-block">
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
