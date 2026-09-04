import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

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
  imageOpacity = "opacity-90",
  className = "",
}: PageHeaderProps) {
  const displayBadge = badge || tag || "Since 1956 · House of Lalitha";

  return (
    <section
      className={`relative min-h-[560px] md:min-h-[640px] flex items-center justify-center overflow-hidden bg-maroon-deep pt-36 pb-20 md:pt-44 md:pb-28 text-ivory grain ${className}`}
    >
      {/* Background Hero Image - High Visibility & Royal Brilliance */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt={title}
            className={`h-full w-full object-cover object-center ${imageOpacity} scale-100 transition-transform duration-1000`}
          />
          {/* Top gradient for pristine header/navbar readability */}
          <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-maroon-deep/95 via-maroon-deep/50 to-transparent" />
          {/* Subtle soft dark tone to enhance gold radiance without masking */}
          <div className="absolute inset-0 bg-maroon-deep/30 mix-blend-multiply" />
          {/* Bottom gradient seamlessly joining the body */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-maroon-deep via-maroon-deep/60 to-transparent" />
        </div>
      )}

      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
        {/* Luxury Glass Scrim for pristine typography contrast against the photo */}
        <div className="rounded-3xl border border-gold/30 bg-maroon-deep/65 p-8 shadow-2xl backdrop-blur-md md:p-12">
          {/* Breadcrumbs */}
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

          {/* Badge */}
          <div>
            <span className="font-sans text-[10px] font-semibold tracking-[0.45em] text-gold uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              ✦ {displayBadge}
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-4 font-serif text-3xl font-light tracking-tight text-ivory drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] sm:text-5xl md:text-6xl lg:text-7xl">
            {title}{" "}
            {highlightedTitle && (
              <span className="italic text-gold-brush block sm:inline mt-1 sm:mt-0 font-normal">
                {highlightedTitle}
              </span>
            )}
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl font-sans text-sm font-light leading-relaxed text-ivory/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] md:text-base">
            {subtitle}
          </p>

          {/* Decorative gold hairline */}
          <div className="gold-hairline mx-auto mt-8 h-px w-36" />
        </div>
      </div>
    </section>
  );
}
