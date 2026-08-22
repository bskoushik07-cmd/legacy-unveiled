import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom gold circle cursor. Elements opt in with:
 *   data-cursor="view" | "explore" | "cta"  -> expands with a label
 * Only active on fine (mouse) pointers.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("custom-cursor");

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (target) {
        const kind = target.dataset["cursor"] ?? "explore";
        label.textContent = kind === "cta" ? "" : kind.toUpperCase();
        gsap.to(ring, {
          scale: kind === "cta" ? 2.2 : 3.4,
          backgroundColor:
            kind === "cta" ? "oklch(0.722 0.113 84 / 18%)" : "oklch(0.722 0.113 84 / 92%)",
          duration: 0.4,
          ease: "power3.out",
        });
        gsap.to(label, { opacity: kind === "cta" ? 0 : 1, duration: 0.3 });
        gsap.to(dot, { scale: 0, duration: 0.3 });
      } else {
        gsap.to(ring, { scale: 1, backgroundColor: "transparent", duration: 0.4, ease: "power3.out" });
        gsap.to(label, { opacity: 0, duration: 0.2 });
        gsap.to(dot, { scale: 1, duration: 0.3 });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-10 w-10 items-center justify-center rounded-full border border-gold md:flex"
      >
        <span
          ref={labelRef}
          className="font-sans text-[9px] font-medium tracking-[0.25em] text-maroon-ink opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-1.5 w-1.5 rounded-full bg-gold md:block"
      />
    </>
  );
}
