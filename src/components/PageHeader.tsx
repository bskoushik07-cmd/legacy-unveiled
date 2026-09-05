import { Link } from "@tanstack/react-router";
import { ChevronRight, ChevronDown } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  to: string;
}

interface PageHeaderProps {
  badge?: string;
  tag?: string;
  title: string;
  highlightedTitle?: string;
  subtitle: string;
  breadcrumb?: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
  imageOpacity?: string;
  className?: string;
}

export function PageHeader({
  badge,
  tag,
  title,
  highlightedTitle,
  subtitle,
  breadcrumb,
  breadcrumbs,
  backgroundImage,
  imageOpacity = "opacity-100",
  className = "",
}: PageHeaderProps) {
  const displayBadge = badge || tag || "Since 1956 · House of Lalitha";

  return (
    <section
      className={`relative h-screen min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-maroon-deep pt-24 pb-12 text-ivory grain ${className}`}
    >
      {/* Background Hero Image - Full Edge-to-Edge Coverage */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt={title}
            className={`h-full w-full object-cover object-center ${imageOpacity} scale-100 transition-transform duration-1000`}
          />
          {/* Rich luxury cinematic overlay for maximum contrast and readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-maroon-deep/45 to-black/65" />
          {/* Top shade for navbar readability */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 via-black/30 to-transparent" />
          {/* Soft micro-fade at the very bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full opacity-15 blur-[140px]"
        style={{
          background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
        {/* Breadcrumbs - only rendered if passed */}
        {(breadcrumbs || breadcrumb) && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/30 bg-maroon-ink/70 px-4 py-1.5 font-sans text-[11px] font-medium tracking-[0.2em] text-ivory/85 uppercase backdrop-blur-md"
          >
            {breadcrumbs ? (
              breadcrumbs.map((crumb, idx) => (
                <span key={idx} className="inline-flex items-center gap-2">
                  {idx > 0 && <ChevronRight className="h-3 w-3 text-gold/70" />}
                  {idx === breadcrumbs.length - 1 ? (
                    <span className="text-gold font-semibold">{crumb.label}</span>
                  ) : (
                    <Link to={crumb.to} className="transition-colors hover:text-gold">
                      {crumb.label}
                    </Link>
                  )}
                </span>
              ))
            ) : (
              <>
                <Link to="/" className="transition-colors hover:text-gold">
                  Home
                </Link>
                <ChevronRight className="h-3 w-3 text-gold/70" />
                <span className="text-gold font-semibold">{breadcrumb}</span>
              </>
            )}
          </nav>
        )}

        {/* Badge */}
        <div>
          <span className="font-sans text-[10px] font-semibold tracking-[0.45em] text-gold uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            ✦ {displayBadge}
          </span>
        </div>

        {/* Title */}
        <h1 className="mt-4 font-serif text-3xl font-light tracking-tight text-ivory drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] sm:text-5xl md:text-6xl lg:text-7xl">
          {title}{" "}
          {highlightedTitle && (
            <span className="italic text-gold-brush block sm:inline mt-1 sm:mt-0 font-normal drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
              {highlightedTitle}
            </span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl font-sans text-sm font-light leading-relaxed text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:text-base">
          {subtitle}
        </p>

        {/* Decorative gold hairline */}
        <div className="gold-hairline mx-auto mt-8 h-px w-36" />
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-60 transition-opacity hover:opacity-100 pointer-events-none">
        <span className="font-sans text-[9px] font-medium tracking-[0.3em] text-gold uppercase">
          Explore
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-gold animate-bounce" />
      </div>
    </section>
  );
}
