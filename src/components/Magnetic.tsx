import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

/** Magnetic wrapper — children gently pull toward the cursor with spring easing. */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("inline-block", className)}>
      {children}
    </div>
  );
}

/** Signature CTA button — hairline gold border that draws itself on hover. */
export function GoldButton({
  children,
  tone = "dark",
  className,
  onClick,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Magnetic>
      <button
        data-cursor="cta"
        onClick={onClick}
        className={cn(
          "group relative overflow-hidden px-6 py-3.5 sm:px-10 sm:py-4 font-sans text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.35em] uppercase transition-all duration-500 active:scale-[0.98]",
          tone === "dark" ? "text-ivory" : "text-maroon",
          className,
        )}
      >
        {/* animated frame */}
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 border transition-colors duration-500",
            tone === "dark"
              ? "border-gold/60 group-hover:border-gold"
              : "border-maroon/50 group-hover:border-maroon",
          )}
        />
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.2,1)] group-hover:scale-y-100",
            tone === "dark" ? "bg-gold" : "bg-maroon",
          )}
        />
        <span
          className={cn(
            "relative z-10 transition-colors duration-500",
            tone === "dark" ? "group-hover:text-maroon-ink" : "group-hover:text-ivory",
          )}
        >
          {children}
        </span>
      </button>
    </Magnetic>
  );
}
