import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X, Shield, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";
import { LiveRatesTicker } from "./LiveRatesTicker";
import { useStoreSettings } from "@/context/StoreSettingsContext";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections" },
  { label: "Gold Schemes", to: "/scheme" },
  { label: "Payment", to: "/payment" },
];

export function Navbar() {
  const barRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const { settings } = useStoreSettings();
  const showTickerOnAllPages = settings.display.showTickerOnAllPages;
  const isHomePage = currentPath === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  return (
    <>
      <header
        ref={barRef}
        role="banner"
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-700",
          scrolled ? "bg-ivory/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4",
        )}
      >
        {(showTickerOnAllPages || isHomePage) && <LiveRatesTicker />}

        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <Link
            to="/"
            aria-label="Lalitha Jewellers — Return to Homepage"
            className="group flex items-center gap-3 transition-opacity duration-300 hover:opacity-85"
          >
            <LogoMark tone={scrolled ? "dark" : "light"} className="h-10 w-10 md:h-12 md:w-12" />
            <div className="flex flex-col">
              <span
                className={cn(
                  "font-display text-lg tracking-[0.3em] uppercase transition-colors duration-500 md:text-xl",
                  scrolled ? "text-maroon-ink" : "text-ivory",
                )}
              >
                Lalitha
              </span>
              <span
                className={cn(
                  "font-sans text-[8px] tracking-[0.45em] uppercase transition-colors duration-500 md:text-[9px]",
                  scrolled ? "text-gold-deep font-semibold" : "text-gold",
                )}
              >
                Jewellers · Since 1956
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {LINKS.map((l) => {
              const isActive = l.to === "/" ? currentPath === "/" : currentPath.startsWith(l.to);
              const isHovered = hoveredLink === l.label;

              return (
                <Link
                  key={l.label}
                  to={l.to}
                  onMouseEnter={() => setHoveredLink(l.label)}
                  className={cn(
                    "group relative font-sans text-xs uppercase transition-all duration-300",
                    scrolled
                      ? "text-maroon-ink/90 hover:text-gold-deep"
                      : "text-ivory/90 hover:text-gold",
                    isActive
                      ? scrolled
                        ? "text-gold-deep font-bold"
                        : "text-gold font-semibold"
                      : "font-medium",
                  )}
                >
                  <span className="relative z-10 transition-transform duration-300 group-hover:scale-105 inline-block">
                    {l.label}
                  </span>

                  {/* Elegant Golden Underline with smooth expansion */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-1.5 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-gold to-gold-brush transition-transform duration-300 ease-out",
                      isActive || isHovered ? "scale-x-100" : "scale-x-0",
                    )}
                  />

                  {/* Little Sparkling Diamond Pip on Hover/Active */}
                  {(isActive || isHovered) && (
                    <span
                      aria-hidden
                      className="absolute -top-1 right-0 text-[8px] text-gold animate-in fade-in zoom-in duration-300"
                    >
                      ✦
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Search, WhatsApp and Admin Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* WhatsApp Direct Header Link */}
            <a
              href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellers%2C%20I%20would%20like%20to%20inquire%20about%20fine%20jewellery."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Concierge: 8884448400"
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-sans text-xs font-semibold tracking-wider transition-all duration-300 hover:scale-105",
                scrolled
                  ? "border-[#25D366]/60 bg-[#25D366]/10 text-emerald-800 hover:bg-[#25D366] hover:text-white"
                  : "border-[#25D366]/70 bg-[#25D366]/20 text-emerald-300 hover:bg-[#25D366] hover:text-white",
              )}
            >
              <MessageCircle className="h-3.5 w-3.5 fill-current" />
              <span>8884448400</span>
            </a>

            <Magnetic strength={0.25}>
              <Link
                to="/collections"
                aria-label="Search Collections"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 hover:scale-110",
                  scrolled
                    ? "text-maroon-ink hover:bg-maroon-ink/5 hover:text-gold-deep"
                    : "text-ivory hover:bg-white/10 hover:text-gold",
                )}
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.3} />
              </Link>
            </Magnetic>

            <Link
              to="/admin"
              title="Admin Portal"
              className={cn(
                "hidden sm:flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 hover:scale-105",
                scrolled
                  ? "border-maroon-ink/20 text-maroon-ink hover:border-gold hover:text-gold-deep"
                  : "border-ivory/30 text-ivory/80 hover:border-gold hover:text-gold",
              )}
            >
              <Shield className="h-3.5 w-3.5" />
            </Link>

            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full lg:hidden",
                scrolled ? "text-maroon-ink" : "text-ivory",
              )}
            >
              <Menu className="h-6 w-6" strokeWidth={1.3} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={cn(
          "pointer-events-auto fixed inset-0 z-[95] flex flex-col bg-maroon-deep transition-all duration-700 ease-[cubic-bezier(0.65,0,0.2,1)] lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <Link to="/" onClick={() => setOpen(false)}>
            <LogoMark tone="light" className="h-10 w-10" />
          </Link>
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-ivory">
            <X className="h-7 w-7" strokeWidth={1} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-6">
          {LINKS.map((l, i) => {
            const isActive = l.to === "/" ? currentPath === "/" : currentPath.startsWith(l.to);

            return (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
                className={cn(
                  "group relative font-serif text-3xl md:text-4xl transition-all duration-500",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  isActive ? "text-gold font-normal" : "text-ivory/80 hover:text-gold",
                )}
              >
                <span>{l.label}</span>
              </Link>
            );
          })}
          <a
            href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellers%2C%20I%20would%20like%20to%20inquire%20about%20fine%20jewellery."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle className="h-4 w-4 fill-white" />
            <span>Chat on WhatsApp · 8884448400</span>
          </a>
          <span className="gold-hairline mt-2 h-px w-24" />
          <Link
            to="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2 font-sans text-xs tracking-widest text-gold uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Admin Rate & Media Portal</span>
          </Link>
          <span className="font-sans text-[10px] tracking-[0.5em] text-ivory/60 uppercase">
            Since 1956 · House of Lalitha
          </span>
        </nav>
      </div>
    </>
  );
}
