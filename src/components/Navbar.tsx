import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SearchModal } from "./SearchModal";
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
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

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

  return (
    <>
      <header
        ref={barRef}
        role="banner"
        className={cn(
          "sticky top-0 left-0 right-0 z-40 w-full transition-all duration-300",
          "bg-maroon-deep/95 backdrop-blur-md border-b border-gold/30 shadow-md py-3",
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Left Group: Logo + Aesthetic Live Gold & Silver Price Badge */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-4 xl:gap-6">
            <Link
              to="/"
              aria-label="Lalitha Jewellery Mart — Return to Homepage"
              className="group flex items-center gap-2.5 sm:gap-3 transition-opacity duration-300 hover:opacity-85 shrink-0"
            >
              <LogoMark tone="light" className="h-10 w-10 md:h-11 md:w-11 shrink-0" />
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="flex flex-col">
                  <span className="font-display text-lg tracking-[0.3em] uppercase leading-tight transition-colors duration-500 md:text-xl text-ivory whitespace-nowrap">
                    Lalitha
                  </span>
                  <span className="font-display text-[9.5px] tracking-[0.28em] uppercase leading-tight transition-colors duration-500 md:text-[11px] text-ivory whitespace-nowrap">
                    Jewellery Mart
                  </span>
                </div>
                <span className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center sm:gap-1 lg:gap-0 xl:gap-1 border-l border-gold/30 pl-2 sm:pl-2.5 font-display text-[7px] leading-tight tracking-[0.28em] uppercase text-gold/90 md:text-[8px] xl:text-[8.5px] xl:tracking-[0.32em] whitespace-nowrap">
                  <span>Since</span>
                  <span>1956</span>
                </span>
              </div>
            </Link>

            {/* Subtle Divider */}
            <span className="hidden md:block h-7 w-px bg-gold/25 shrink-0" />

            {/* Aesthetic Minimalist Gold & Silver Price Display */}
            <div className="hidden md:flex items-center gap-3 xl:gap-4 text-xs tracking-wider select-none shrink-0">
              <div className="flex items-baseline gap-1.5 font-sans">
                <span className="text-[9.5px] font-medium tracking-[0.2em] text-gold/90 uppercase">
                  Gold 22K
                </span>
                <span className="font-serif text-sm font-light text-ivory drop-shadow-sm">
                  {fmtRate(gold22kRate)}
                  <span className="font-sans text-[9.5px] text-ivory/60 ml-0.5">/g</span>
                </span>
              </div>

              <span className="h-3 w-px bg-gold/20" />

              <div className="flex items-baseline gap-1.5 font-sans">
                <span className="text-[9.5px] font-medium tracking-[0.2em] text-gold/90 uppercase">
                  Silver
                </span>
                <span className="font-serif text-sm font-light text-ivory drop-shadow-sm">
                  {fmtRate(silverRate)}
                  <span className="font-sans text-[9.5px] text-ivory/60 ml-0.5">/g</span>
                </span>
              </div>
            </div>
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
            <div className="flex items-center gap-3 md:gap-4">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search Collections & Schemes (Ctrl+K)"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ivory transition-all duration-300 hover:scale-110 hover:bg-white/10 hover:text-gold focus:outline-none cursor-pointer"
                >
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.3} />
                </button>
              </Magnetic>

              <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-ivory lg:hidden"
              >
                <Menu className="h-6 w-6" strokeWidth={1.3} />
              </button>
            </div>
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
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setSearchOpen(true);
            }}
            className="flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
          >
            <Search className="h-4 w-4 text-gold" />
            <span>Search Jewellery &amp; Schemes</span>
          </button>
          <a
            href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20would%20like%20to%20inquire%20about%20fine%20jewellery."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>Chat on WhatsApp · 8884448400</span>
          </a>
          <span className="gold-hairline mt-2 h-px w-24" />
          <span className="font-sans text-[10px] tracking-[0.5em] text-ivory/60 uppercase">
            House of Lalitha Jewellery Mart
          </span>
        </nav>
      </div>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
