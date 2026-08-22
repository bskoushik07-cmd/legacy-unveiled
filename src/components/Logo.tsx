import { cn } from "@/lib/utils";

/**
 * Brand monogram — calligraphic "K" inside an emerald seal circle with
 * crimson accent strokes and the "SINCE 1956" legacy line.
 * Swap this SVG for the official logo file when provided.
 */
export function Logo({
  className,
  tone = "dark",
  animate = false,
  showLegacy = true,
}: {
  className?: string | undefined;
  /** dark = black monogram for light backgrounds, light = ivory for maroon */
  tone?: "dark" | "light" | undefined;
  animate?: boolean | undefined;
  showLegacy?: boolean | undefined;
}) {
  const ink = tone === "dark" ? "oklch(0.185 0.05 24)" : "oklch(0.965 0.009 88)";
  return (
    <svg
      viewBox="0 0 200 220"
      className={cn("logo-draw", animate && "animate", className)}
      role="img"
      aria-label="Koushik Jewellers — Since 1956"
    >
      {/* Emerald seal circle */}
      <circle
        cx="100"
        cy="92"
        r="70"
        fill="none"
        stroke="oklch(0.43 0.08 158)"
        strokeWidth="5"
        pathLength={1}
      />
      {/* Calligraphic K monogram */}
      <path
        d="M74 40 C 70 78, 68 112, 74 146"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        pathLength={1}
        className="draw-delay-1"
      />
      <path
        d="M76 96 C 96 78, 116 58, 128 44"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        pathLength={1}
        className="draw-delay-2"
      />
      <path
        d="M84 92 C 100 108, 118 128, 134 146 C 138 150, 134 154, 128 152"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        pathLength={1}
        className="draw-delay-2"
      />
      {/* Crimson accent strokes */}
      <path
        d="M52 138 C 44 150, 46 162, 58 166"
        fill="none"
        stroke="oklch(0.47 0.14 27)"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        className="draw-delay-3"
      />
      <path
        d="M148 26 C 156 38, 154 50, 142 54"
        fill="none"
        stroke="oklch(0.47 0.14 27)"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        className="draw-delay-3"
      />
      {showLegacy && (
        <text
          x="100"
          y="200"
          textAnchor="middle"
          fill={ink}
          fontFamily="Jost, sans-serif"
          fontSize="15"
          letterSpacing="6"
          className="logo-legacy"
        >
          SINCE 1956
        </text>
      )}
    </svg>
  );
}

export function LogoMark({ className, tone = "dark" }: { className?: string | undefined; tone?: "dark" | "light" | undefined }) {
  return <Logo className={className} tone={tone} showLegacy={false} />;
}
