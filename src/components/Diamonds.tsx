import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import diamondImg from "@/assets/diamond.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/** Diamond act — a single stone in the dark; the light follows your cursor. */
export function Diamonds() {
  const ref = useRef<HTMLElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".diamond-char",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.04,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 55%" },
        },
      );

      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: "inset(12% 22% 12% 22%)", scale: 0.95 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.6,
          },
        },
      );

      gsap.fromTo(
        ".diamond-figure",
        { rotateZ: -2, yPercent: -4 },
        {
          rotateZ: 2,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    }, ref);

    /* Cursor-following light */
    const el = ref.current!;
    const light = lightRef.current!;
    if (window.matchMedia("(pointer: fine)").matches) {
      gsap.set(light, { xPercent: -50, yPercent: -50, opacity: 0 });
      const xTo = gsap.quickTo(light, "x", { duration: 0.9, ease: "power3.out" });
      const yTo = gsap.quickTo(light, "y", { duration: 0.9, ease: "power3.out" });
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        gsap.to(light, { opacity: 1, duration: 0.5 });
      };
      const onLeave = () => gsap.to(light, { opacity: 0, duration: 0.8 });
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
        ctx.revert();
      };
    }
    return () => ctx.revert();
  }, []);

  const line = "BRILLIANCE, REFINED.";

  return (
    <section
      ref={ref}
      id="diamonds"
      className="relative flex min-h-[80svh] md:min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-maroon-ink px-5 sm:px-8 py-16 sm:py-24 grain"
    >
      {/* travelling light */}
      <div
        ref={lightRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 h-[520px] w-[520px] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, oklch(0.95 0.05 95 / 16%) 0%, oklch(0.722 0.113 84 / 7%) 40%, transparent 70%)",
          mixBlendMode: "screen",
        }}
      />

      <div
        ref={imgWrapRef}
        className="relative w-[76vw] max-w-sm md:w-[34vw]"
        data-cursor="explore"
      >
        <img
          src={diamondImg}
          alt="Solitaire diamond ring catching a single beam of light on deep maroon"
          loading="lazy"
          width={1024}
          height={1280}
          className="diamond-figure aspect-[4/5] w-full object-cover"
        />
      </div>

      <h2 className="relative z-20 mt-10 md:mt-14 text-center font-serif text-[2rem] sm:text-4xl font-light tracking-wide text-ivory md:text-6xl">
        <span className="block overflow-hidden">
          {line.split("").map((c, i) => (
            <span key={i} className="diamond-char inline-block">
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
        </span>
      </h2>
      <p className="relative z-20 mt-6 max-w-sm text-center font-sans text-xs font-light tracking-[0.2em] text-ivory/50 uppercase">
        Solitaires · Eternity · High Jewellery
      </p>
    </section>
  );
}
