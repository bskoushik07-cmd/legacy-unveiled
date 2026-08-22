import { LogoMark } from "./Logo";
import { scrollToSection } from "@/lib/smooth-scroll";

export function Footer() {
  return (
    <footer id="contact" className="relative bg-ivory grain">
      <div className="mx-auto max-w-[1500px] px-8 py-20 md:px-16">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            <LogoMark tone="dark" className="h-16 w-16" />
            <div>
              <p className="font-display text-lg tracking-[0.3em] text-maroon uppercase">Koushik</p>
              <p className="mt-1 font-sans text-[10px] tracking-[0.45em] text-gold-deep uppercase">Fine Jewellery · Since 1956</p>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-16 gap-y-3">
            {[
              { label: "Collections", href: "#collections" },
              { label: "Bridal", href: "#bridal" },
              { label: "Diamonds", href: "#diamonds" },
              { label: "Silver", href: "#silver" },
              { label: "Heritage", href: "#heritage" },
              { label: "Home", href: "#top" },
            ].map((l) => (
              <button
                key={l.label}
                onClick={() => scrollToSection(l.href)}
                className="nav-link w-fit font-sans text-[11px] font-medium tracking-[0.3em] text-maroon-ink/80 uppercase"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="font-sans text-xs font-light leading-loose tracking-wide text-maroon-ink/70">
            <p>The Atelier — Jewellers' Row</p>
            <p>By appointment only</p>
            <p className="mt-2 text-gold-deep">concierge@koushik.example</p>
          </div>
        </div>

        <div className="gold-hairline mt-16 h-px w-full" />
        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-sans text-[10px] tracking-[0.3em] text-maroon-ink/50 uppercase">
            © 1956–2026 House of Koushik
          </p>
          <p className="font-serif text-sm italic text-maroon-ink/60">Crafted through generations.</p>
        </div>
      </div>
    </footer>
  );
}
