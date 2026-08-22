import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";
import { scrollToSection } from "@/lib/smooth-scroll";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Collections", href: "#collections" },
  { label: "Bridal", href: "#bridal" },
  { label: "Diamonds", href: "#diamonds" },
  { label: "Silver", href: "#silver" },
  { label: "Heritage", href: "#heritage" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const barRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToCart = () => {
    setCartCount((c) => c + 1);
    if (badgeRef.current) {
      gsap.fromTo(badgeRef.current, { scale: 0.4 }, { scale: 1, duration: 0.5, ease: "back.out(2.5)" });
    }
  };

  const go = (href: string) => {
    setOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        ref={barRef}
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-all duration-700 ease-[cubic-bezier(0.65,0,0.2,1)]",
          scrolled
            ? "border-b border-gold/25 bg-ivory/85 py-3 shadow-[0_10px_40px_-20px_oklch(0.305_0.093_22/40%)] backdrop-blur-xl"
            : "bg-transparent py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12">
          {/* Brand */}
          <button
            onClick={() => go("#top")}
            className="flex items-center gap-3"
            aria-label="Koushik Jewellers home"
          >
            <LogoMark
              tone={scrolled ? "dark" : "light"}
              className={cn("transition-all duration-700", scrolled ? "h-9 w-9" : "h-12 w-12")}
            />
            <span
              className={cn(
                "font-display text-sm tracking-[0.3em] uppercase transition-colors duration-700",
                scrolled ? "text-maroon" : "text-ivory",
              )}
            >
              Koushik
            </span>
          </button>

          {/* Desktop links */}
          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className={cn(
                  "nav-link font-sans text-[11px] font-medium tracking-[0.25em] uppercase transition-colors duration-700",
                  scrolled ? "text-maroon-ink" : "text-ivory/85 hover:text-ivory",
                )}
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-5">
            <Magnetic strength={0.25}>
              <button
                aria-label="Search"
                className={cn(
                  "transition-colors duration-500 hover:text-gold",
                  scrolled ? "text-maroon-ink" : "text-ivory",
                )}
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.25} />
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button
                aria-label="Wishlist"
                onClick={() => setWishlisted((w) => !w)}
                className={cn(
                  "transition-colors duration-500 hover:text-gold",
                  scrolled ? "text-maroon-ink" : "text-ivory",
                )}
              >
                <Heart
                  className={cn(
                    "h-[18px] w-[18px] transition-all duration-500",
                    wishlisted && "fill-gold text-gold scale-110",
                  )}
                  strokeWidth={1.25}
                />
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button
                aria-label="Cart"
                onClick={addToCart}
                className={cn(
                  "relative transition-colors duration-500 hover:text-gold",
                  scrolled ? "text-maroon-ink" : "text-ivory",
                )}
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.25} />
                {cartCount > 0 && (
                  <span
                    ref={badgeRef}
                    className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold font-sans text-[9px] font-semibold text-maroon-ink"
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            </Magnetic>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className={cn("lg:hidden", scrolled ? "text-maroon-ink" : "text-ivory")}
            >
              <Menu className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={cn(
          "fixed inset-0 z-[95] flex flex-col bg-maroon-deep transition-all duration-700 ease-[cubic-bezier(0.65,0,0.2,1)] lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <LogoMark tone="light" className="h-10 w-10" />
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-ivory">
            <X className="h-7 w-7" strokeWidth={1} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col items-center justify-center gap-6">
          {LINKS.map((l, i) => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              className={cn(
                "font-serif text-4xl text-ivory transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
            >
              {l.label}
            </button>
          ))}
          <span className="mt-8 gold-hairline h-px w-24" />
          <span className="font-sans text-[10px] tracking-[0.5em] text-gold uppercase">Since 1956</span>
        </nav>
      </div>
    </>
  );
}
