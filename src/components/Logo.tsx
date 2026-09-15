import { cn } from "@/lib/utils";
import logoImg from "@/assets/logo.png";

/**
 * Brand Logo Component — Features the official calligraphic 'L' monogram seal
 * with radiating crest strokes and "SINCE 1956".
 */
export function Logo({
  className,
  tone = "dark",
  animate = false,
  showLegacy = true,
}: {
  className?: string | undefined;
  /** dark = for light backgrounds (ivory), light = for dark backgrounds (maroon) */
  tone?: "dark" | "light" | undefined;
  animate?: boolean | undefined;
  showLegacy?: boolean | undefined;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center select-none",
        animate && "animate-pulse",
        className,
      )}
      role="img"
      aria-label="Lalitha Jewellery Mart — Since 1956"
    >
      <img
        src={logoImg}
        alt="Lalitha Jewellery Mart Logo"
        className={cn(
          "h-full w-full object-contain transition-all duration-300",
          tone === "light"
            ? "drop-shadow-[0_2px_12px_rgba(201,162,39,0.4)] brightness-100 contrast-100"
            : "brightness-0 opacity-90 drop-shadow-sm",
        )}
      />
    </div>
  );
}

export function LogoMark({
  className,
  tone = "dark",
}: {
  className?: string | undefined;
  tone?: "dark" | "light" | undefined;
}) {
  return <Logo className={className} tone={tone} showLegacy={false} />;
}
