import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  badge?: string;
  title: string;
  highlightedTitle?: string;
  subtitle: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export function PageHeader({
  badge = "Since 1956 · House of Lalitha",
  title,
  highlightedTitle,
  subtitle,
  breadcrumb,
  backgroundImage,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-maroon-deep pt-36 pb-24 md:pt-48 md:pb-32 text-ivory grain">
      {/* Background Hero Image */}
      {backgroundImage && (
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt={title}
            className="h-full w-full object-cover object-center opacity-40 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-maroon-ink/70 to-maroon-deep/85" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/60" />
        </div>
      )}

      {/* Background ambient gold glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-12">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-maroon-ink/50 px-4 py-1.5 font-sans text-[11px] font-medium tracking-[0.2em] text-ivory/70 uppercase backdrop-blur-md"
        >
          <Link to="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gold/60" />
          <span className="text-gold">{breadcrumb}</span>
        </nav>

        {/* Badge */}
        <div>
          <span className="font-sans text-[10px] font-semibold tracking-[0.45em] text-gold uppercase">
            ✦ {badge}
          </span>
        </div>

        {/* Title */}
        <h1 className="mt-4 font-serif text-4xl font-light tracking-tight text-ivory sm:text-6xl md:text-7xl">
          {title}{" "}
          {highlightedTitle && (
            <span className="italic text-gold-brush block sm:inline mt-1 sm:mt-0">
              {highlightedTitle}
            </span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl font-sans text-sm font-light leading-relaxed text-ivory/80 md:text-base">
          {subtitle}
        </p>

        {/* Decorative gold hairline */}
        <div className="gold-hairline mx-auto mt-10 h-px w-36" />
      </div>
    </section>
  );
}
