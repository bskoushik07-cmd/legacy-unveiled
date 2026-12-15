import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SearchModal } from "./SearchModal";
import { RateCardModal } from "./LiveRatesTicker";
import { startScroll, stopScroll } from "@/lib/smooth-scroll";
import { useStoreSettings } from "@/context/StoreSettingsContext";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections" },
  { label: "Gold Schemes", to: "/scheme" },
  { label: "Payments", to: "/payment" },
  { label: "Corporate / Temple", to: "/temple-corporate" },
];

export function Navbar() {
  const barRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [ratesModalOpen, setRatesModalOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const wasOpenRef = useRef(false);

  const { settings } = useStoreSettings();
  const gold22kRate = settings?.rates?.gold22k?.ratePerGram || 6780;
  const silverRate = settings?.rates?.silver999?.ratePerGram || 92;

  const fmtRate = (n: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);

  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut to open search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  // Lock background scroll while mobile navigation drawer is open
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      stopScroll();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      startScroll();
    }
  }, [open]);

  return (
    <>
      <header
        ref={barRef}
        role="banner"
        className={cn(
          "sticky top-0 left-0 right-0 z-40 w-full transition-all duration-300",
          "bg-maroon-deep/95 backdrop-blur-md border-b border-gold/30 shadow-md pt-2.5 pb-0 md:py-3",
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-3.5 pb-2.5 md:pb-0 sm:px-6 lg:px-8 xl:px-12">
          {/* Left Group: Logo + Aesthetic Live Gold & Silver Price Badge */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4 lg:gap-4 xl:gap-6">
            <Link
              to="/"
              aria-label="Lalitha Jewellery Mart — Return to Homepage"
              className="group flex min-w-0 items-center gap-2 sm:gap-3 transition-opacity duration-300 hover:opacity-85 shrink-0"
            >
              <LogoMark tone="light" className="h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 shrink-0" />
              <div className="flex items-center gap-1.5 sm:gap-2.5">
                <div className="flex flex-col">
                  <span className="font-display text-base sm:text-lg tracking-[0.22em] sm:tracking-[0.3em] uppercase leading-tight transition-colors duration-500 md:text-xl text-ivory whitespace-nowrap">
                    Lalitha
                  </span>
                  <span className="font-display text-[8.5px] sm:text-[9.5px] tracking-[0.2em] sm:tracking-[0.28em] uppercase leading-tight transition-colors duration-500 md:text-[11px] text-ivory whitespace-nowrap">
                    Jewellery Mart
                  </span>
                </div>
                <span className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center sm:gap-1 lg:gap-0 xl:gap-1 border-l border-gold/30 pl-1.5 sm:pl-2.5 font-display text-[6.5px] sm:text-[7px] font-bold leading-tight tracking-[0.2em] sm:tracking-[0.28em] uppercase text-gold md:text-[8px] xl:text-[8.5px] xl:tracking-[0.32em] whitespace-nowrap">
                  <span>Since</span>
                  <span>1956</span>
                </span>
              </div>
            </Link>

            {/* Subtle Divider */}
            <span className="hidden md:block h-7 w-px bg-gold/25 shrink-0" />

            {/* Highlighted Live Gold & Silver Rate Pill */}
            <button
              type="button"
              onClick={() => setRatesModalOpen(true)}
              aria-label="View full daily gold and silver bullion rate card"
              className="hidden md:flex items-center gap-3 xl:gap-3.5 rounded-full border border-gold/50 bg-gold/15 px-3.5 py-1.5 text-xs tracking-wider shadow-[0_0_18px_rgba(212,175,55,0.18)] select-none shrink-0 cursor-pointer hover:bg-gold/25 hover:border-gold transition-all"
            >
              <div className="flex items-baseline gap-1.5 font-sans">
                <span className="h-1.5 w-1.5 self-center rounded-full bg-gold animate-pulse shrink-0" />
                <span className="text-[10px] font-extrabold tracking-[0.18em] text-gold uppercase">
                  Gold 22K
                </span>
                <span className="font-sans text-sm xl:text-[15px] font-extrabold tracking-wide text-white drop-shadow-sm">
                  {fmtRate(gold22kRate)}
                  <span className="font-sans text-[10px] font-bold text-gold/90 ml-0.5">/g</span>
                </span>
              </div>

              <span className="h-3.5 w-px bg-gold/40" />

              <div className="flex items-baseline gap-1.5 font-sans">
                <span className="text-[10px] font-extrabold tracking-[0.18em] text-gold uppercase">
                  Silver
                </span>
                <span className="font-sans text-sm xl:text-[15px] font-extrabold tracking-wide text-white drop-shadow-sm">
                  {fmtRate(silverRate)}
                  <span className="font-sans text-[10px] font-bold text-gold/90 ml-0.5">/g</span>
                </span>
              </div>
            </button>
          </div>

          {/* Right Group: Nav Buttons + Search & Admin Icons */}
          <div className="flex items-center gap-4 lg:gap-5 xl:gap-8">
            {/* Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-5 xl:gap-7 lg:flex whitespace-nowrap"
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
                      "group relative font-sans text-xs uppercase transition-all duration-300 tracking-wider",
                      "text-ivory/90 hover:text-gold",
                      isActive ? "text-gold font-semibold" : "font-medium",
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

            {/* Search Icon & Mobile Hamburger */}
            <div className="flex items-center gap-1 sm:gap-3 md:gap-4 shrink-0">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search Collections & Schemes (Ctrl+K)"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-ivory transition-all duration-300 hover:scale-110 hover:bg-white/10 hover:text-gold focus:outline-none cursor-pointer"
                >
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
                </button>
              </Magnetic>

              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-ivory lg:hidden active:bg-white/10"
              >
                <Menu className="h-6 w-6" strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </div>

        {/* Slim Mobile Live Bullion Rate Strip */}
        <button
          type="button"
          onClick={() => setRatesModalOpen(true)}
          aria-label="Today's Live Gold and Silver Rates — Tap for full rate card"
          className="flex md:hidden w-full items-center justify-between border-t border-gold/30 bg-maroon-ink/75 px-3.5 py-2 text-left active:bg-white/5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              <span className="font-sans text-[9.5px] font-extrabold tracking-[0.16em] text-gold uppercase">
                22K Gold
              </span>
              <span className="font-sans text-xs font-extrabold text-white">
                {fmtRate(gold22kRate)}
                <span className="font-sans text-[9px] font-bold text-gold/90">/g</span>
              </span>
            </span>
            <span className="h-3 w-px bg-gold/35 shrink-0" />
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <span className="font-sans text-[9.5px] font-extrabold tracking-[0.16em] text-gold uppercase">
                Silver
              </span>
              <span className="font-sans text-xs font-extrabold text-white">
                {fmtRate(silverRate)}
                <span className="font-sans text-[9px] font-bold text-gold/90">/g</span>
              </span>
            </span>
          </div>
          <span className="font-sans text-[9.5px] font-extrabold tracking-[0.16em] text-gold uppercase shrink-0">
            Rates ›
          </span>
        </button>
      </header>

      {/* Mobile full-screen menu */}
      <div
        aria-hidden={!open}
        className={cn(
          "pointer-events-auto fixed inset-0 z-[95] flex flex-col overflow-y-auto overscroll-contain bg-maroon-deep transition-all duration-500 ease-[cubic-bezier(0.65,0,0.2,1)] lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4">
          <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
            <LogoMark tone="light" className="h-10 w-10" />
            <span className="font-display text-xs tracking-[0.25em] text-gold uppercase">
              Since 1956
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-ivory hover:bg-white/10"
          >
            <X className="h-7 w-7" strokeWidth={1.2} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-4 sm:gap-6 px-5 py-6">
          {LINKS.map((l, i) => {
            const isActive = l.to === "/" ? currentPath === "/" : currentPath.startsWith(l.to);

            return (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }}
                className={cn(
                  "group relative py-1 font-serif text-2xl sm:text-3xl md:text-4xl transition-all duration-500",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  isActive ? "text-gold font-normal" : "text-ivory/85 hover:text-gold",
                )}
              >
                <span>{l.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setSearchOpen(true);
            }}
            className="mt-2 flex min-h-[44px] items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
          >
            <Search className="h-4 w-4 text-gold" />
            <span>Search Jewellery &amp; Schemes</span>
          </button>
          <a
            href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20would%20like%20to%20inquire%20about%20fine%20jewellery."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>Chat on WhatsApp · 8884448400</span>
          </a>
          <span className="gold-hairline mt-2 h-px w-24" />
          <span className="font-sans text-[10px] tracking-[0.4em] text-ivory/60 uppercase text-center">
            House of Lalitha Jewellery Mart
          </span>
        </nav>
      </div>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      {ratesModalOpen && <RateCardModal onClose={() => setRatesModalOpen(false)} />}
    </>
  );
}
