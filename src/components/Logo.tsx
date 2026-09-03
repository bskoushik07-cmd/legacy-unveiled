import { cn } from "@/lib/utils";
import logoImg from "@/assets/logo.png";

/**
 * Brand Logo Component — Features the official calligraphic 'L' monogram seal
 * enclosed in an emerald ring with crimson accent strokes and "SINCE 1956".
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
      aria-label="Legacy Jewellers — Since 1956"
    >
      <img
        src={logoImg}
        alt="Legacy Jewellers Logo"
        className={cn(
          "h-full w-full object-contain transition-all duration-500",
          tone === "light"
            ? "drop-shadow-[0_2px_14px_rgba(201,162,39,0.35)] filter brightness-125 contrast-125"
            : "drop-shadow-sm",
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
