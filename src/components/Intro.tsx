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
        duration: 1.2,
        ease: "power4.inOut",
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
        { strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut" },
      )
        .add(() => ref.current?.querySelector(".logo-draw")?.classList.add("animate"), 0.5)
        .fromTo(
          ".intro-logo",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.4 },
          0.5,
        )
        .fromTo(
          ".intro-legacy span",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power2.out" },
          2.2,
        )
        .to(".intro-maroon", { opacity: 1, duration: 1.6, ease: "power1.inOut" }, 3.0)
        .add(finish, 4.4);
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

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ivory"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      role="presentation"
      aria-label="Introduction — click to skip"
    >
      {/* maroon wash */}
      <div className="intro-maroon absolute inset-0 bg-maroon opacity-0" />
      {/* gold frame */}
      <svg className="absolute inset-0 h-full w-full p-5 md:p-8" preserveAspectRatio="none" viewBox="0 0 100 100">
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
      <div className="intro-logo relative z-10 flex flex-col items-center opacity-0">
        <Logo tone="light" className="h-44 w-44 md:h-56 md:w-56" showLegacy={false} />
        <p className="intro-legacy mt-6 flex font-sans text-xs font-light tracking-[0.6em] text-ivory/90">
          {"SINCE 1956".split("").map((c, i) => (
            <span key={i} className="inline-block opacity-0">
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
