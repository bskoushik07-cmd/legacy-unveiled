import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X, Shield, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";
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
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
          scrolled ? "bg-maroon-deep/85 backdrop-blur-md shadow-lg py-3 border-b border-gold/15" : "bg-transparent py-4",
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-12">
          {/* Left Group: Logo + Aesthetic Live Gold & Silver Price Badge */}
          <div className="flex items-center gap-3 sm:gap-5 lg:gap-6">
            <Link
              to="/"
              aria-label="Lalitha Jewellers — Return to Homepage"
              className="group flex items-center gap-3 transition-opacity duration-300 hover:opacity-85"
            >
              <LogoMark tone="light" className="h-10 w-10 md:h-12 md:w-12" />
              <div className="flex flex-col">
                <span className="font-display text-lg tracking-[0.3em] uppercase transition-colors duration-500 md:text-xl text-ivory">
                  Lalitha
                </span>
                <span className="font-sans text-[8px] tracking-[0.45em] uppercase transition-colors duration-500 md:text-[9px] text-gold">
                  Jewellers · Since 1956
                </span>
              </div>
            </Link>

            {/* Aesthetic Live Gold & Silver Price Capsule */}
            <div className="hidden md:flex items-center gap-2.5 rounded-full border border-gold/30 bg-maroon-ink/55 px-3.5 py-1 backdrop-blur-md transition-all duration-300 hover:border-gold/60 shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
              {/* Pulsing Live Dot */}
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold"></span>
              </span>

              {/* Gold 22K */}
              <div className="flex items-center gap-1 font-sans text-[11px] tracking-wide">
                <span className="font-semibold text-gold uppercase text-[9.5px]">GOLD 22K</span>
                <span className="font-medium text-ivory">
                  {fmtRate(gold22kRate)}
                  <span className="text-[9px] text-ivory/60">/g</span>
                </span>
              </div>

              {/* Divider */}
              <span className="h-2.5 w-px bg-gold/30" />

              {/* Silver */}
              <div className="flex items-center gap-1 font-sans text-[11px] tracking-wide">
                <span className="font-semibold text-slate-300 uppercase text-[9.5px]">SILVER</span>
                <span className="font-medium text-ivory">
                  {fmtRate(silverRate)}
                  <span className="text-[9px] text-ivory/60">/g</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Group: Nav Buttons (Shifted Right) + Search & Admin Icons */}
          <div className="flex items-center gap-6 lg:gap-8">
            {/* Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-7 lg:flex"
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

            {/* Search and Admin Icons */}
            <div className="flex items-center gap-3 md:gap-4">
              <Magnetic strength={0.25}>
                <Link
                  to="/collections"
                  aria-label="Search Collections"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ivory transition-all duration-300 hover:scale-110 hover:bg-white/10 hover:text-gold"
                >
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.3} />
                </Link>
              </Magnetic>

              <Link
                to="/admin"
                title="Admin Portal"
                className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 text-ivory/80 transition-all duration-300 hover:scale-105 hover:border-gold hover:text-gold"
              >
                <Shield className="h-3.5 w-3.5" />
              </Link>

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
