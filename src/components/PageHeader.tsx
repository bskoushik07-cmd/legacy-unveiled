import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface PageHeaderProps {
  badge?: string;
  tag?: string;
  title: string;
  highlightedTitle?: string;
  subtitle: string;
  backgroundImage?: string;
  imageOpacity?: string;
  className?: string;
  children?: ReactNode;
}

export function PageHeader({
  badge,
  tag,
  title,
  highlightedTitle,
  subtitle,
  backgroundImage,
  imageOpacity = "opacity-100",
  className = "",
  children,
}: PageHeaderProps) {
  const displayBadge = badge || tag;

  return (
    <section
      className={`relative min-h-[56svh] sm:min-h-[72svh] md:min-h-[88svh] w-full flex flex-col items-center justify-center overflow-hidden bg-maroon-deep pt-20 pb-14 md:pt-28 md:pb-16 text-ivory grain ${className}`}
    >
      {/* Background Hero Image - Full Edge-to-Edge Coverage */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt={title}
            className={`h-full w-full object-cover object-center ${imageOpacity} scale-100 transition-transform duration-1000`}
          />
          {/* Rich luxury cinematic overlay for maximum contrast and radiant readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-maroon-deep/45 to-black/70" />
          {/* Top shade for navbar readability */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/85 via-black/35 to-transparent" />
          {/* Soft micro-fade at the very bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
      )}

      {/* Ambient gold glow in center */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[360px] sm:h-[500px] sm:w-[800px] rounded-full opacity-20 blur-[80px] sm:blur-[140px]"
        style={{
          background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 md:px-12">
        {/* Ethereal Brand Badge (No Box / No Pill Button) */}
        {displayBadge && (
          <div>
            <span className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] sm:tracking-[0.4em] text-gold uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              ✦ {displayBadge} ✦
            </span>
          </div>
        )}

        {/* Majestic Hero Title */}
        <h1 className="mt-3 sm:mt-4 font-serif text-3xl font-light tracking-tight text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] sm:text-6xl md:text-7xl lg:text-8xl">
          {title}{" "}
          {highlightedTitle && (
            <span className="italic text-gold-brush block sm:inline mt-1 sm:mt-0 font-normal drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              {highlightedTitle}
            </span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-4 sm:mt-5 max-w-2xl font-sans text-xs sm:text-base md:text-lg font-light leading-relaxed text-ivory/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          {subtitle}
        </p>

        {/* Elegant Gold Hairline with Diamond Star Ornament */}
        <div className="flex items-center justify-center gap-3 mt-5 sm:mt-6">
          <div className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
          <span className="text-gold text-xs select-none">✦</span>
          <div className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
        </div>

        {/* Custom Hero Actions (if provided) */}
        {children && <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">{children}</div>}
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60 transition-opacity hover:opacity-100 pointer-events-none">
        <span className="font-sans text-[9px] font-medium tracking-[0.3em] text-gold uppercase">
          Explore
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-gold animate-bounce" />
      </div>
    </section>
  );
}
