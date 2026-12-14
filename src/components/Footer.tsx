import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { MapPin, Mail, Clock, Phone, Globe, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact-footer"
      className="relative border-t border-gold/20 bg-ivory pt-14 pb-24 md:pt-16 md:pb-12 text-maroon-ink grain"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 md:px-16">

        {/* Footer Main 4 Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity (3.5 cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex min-w-0 items-center gap-3 sm:gap-4">
              <LogoMark tone="dark" className="h-12 w-12 sm:h-16 sm:w-16 shrink-0" />
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <div>
                  <p className="font-display text-xl sm:text-2xl tracking-[0.22em] sm:tracking-[0.3em] text-maroon uppercase">
                    Lalitha
                  </p>
                  <p className="mt-0.5 font-display text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.28em] text-maroon uppercase">
                    Jewellery Mart
                  </p>
                </div>
                <span className="border-l border-gold/40 pl-2.5 sm:pl-3 font-display text-[8px] sm:text-[9px] font-bold tracking-[0.22em] sm:tracking-[0.32em] text-gold-deep uppercase whitespace-nowrap">
                  Since 1956
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
              Four generations of craftsmanship and trust. A legacy serving families Since 1956
            </p>
          </div>

          {/* Column 2: Navigation Links (2.5 cols) */}
          <div className="lg:col-span-2">
            <p className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Explore Pages
            </p>
            <div className="mt-4 flex flex-col gap-1">
              {[
                { label: "Home", to: "/" },
                { label: "Collections", to: "/collections" },
                { label: "Gold Schemes", to: "/scheme" },
                { label: "Payment Portal", to: "/payment" },
                { label: "Corporate / Temple Orders", to: "/temple-corporate" },
              ].map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="nav-link w-fit py-1.5 font-sans text-xs font-medium tracking-wider text-maroon-ink/80 transition-colors hover:text-maroon"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact Info (from User Screenshot) (3.5 cols) */}
          <div className="lg:col-span-3">
            <p className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Contact
            </p>

            <div className="mt-4 space-y-2.5 font-sans text-xs font-light text-maroon-ink/85">
              <a
                href="https://maps.app.goo.gl/CJoKR429aWZTEHbY9"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2 transition-colors hover:text-gold-deep"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep transition-transform duration-300 group-hover:scale-110" />
                <div>
                  <p className="font-medium text-maroon group-hover:text-gold-deep transition-colors">
                    #76/1, Ashoka Road, Mysore.
                  </p>
                  <p>Karnataka - 570001.</p>
                  <span className="mt-0.5 inline-block text-[11px] font-medium text-gold-deep underline decoration-gold/40 underline-offset-2">
                    View on Google Maps →
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-2 pt-1">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-medium text-maroon">SHOWROOM:</p>
                  <p className="mt-0.5">
                    <a href="tel:08212442797" className="hover:text-gold-deep transition-colors">0821-2442797</a>
                    <span className="mx-1.5 text-gold-deep">/</span>
                    <a href="tel:08212525891" className="hover:text-gold-deep transition-colors">0821-2525891</a>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20would%20like%20to%20inquire%20about%20fine%20jewellery."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-maroon hover:text-gold-deep transition-colors"
                >
                  WhatsApp: 8884448400
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold-deep" />
                <a
                  href="mailto:ljmmysore@gmail.com"
                  className="break-all py-1 text-maroon hover:text-gold-deep transition-colors"
                >
                  ljmmysore@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0 text-gold-deep" />
                <a
                  href="https://www.lalithajewellerymart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all py-1 text-maroon hover:text-gold-deep transition-colors"
                >
                  www.lalithajewellerymart.com
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Instagram className="h-4 w-4 shrink-0 text-gold-deep" />
                <a
                  href="https://www.instagram.com/lalithajewellerymart/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all py-1 text-maroon hover:text-gold-deep transition-colors"
                >
                  Follow us on Instagram (@lalithajewellerymart)
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Showroom Hours (3 cols) */}
          <div className="lg:col-span-3">
            <p className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Showroom Hours
            </p>

            <div className="mt-4 space-y-3 font-sans text-xs text-maroon-ink/85">
              <div className="rounded-2xl border border-gold/30 bg-sandstone/30 p-4">
                <div className="flex items-center gap-2 text-maroon font-semibold">
                  <Clock className="h-4 w-4 text-gold-deep" />
                  <span>Monday – Saturday</span>
                </div>
                <p className="mt-1 font-serif text-sm font-medium text-maroon pl-6">
                  11:00 AM – 7:15 PM
                </p>

                <div className="mt-3 border-t border-gold/20 pt-3">
                  <div className="flex items-center gap-2 text-maroon font-semibold">
                    <Clock className="h-4 w-4 text-gold-deep" />
                    <span>Sunday</span>
                  </div>
                  <p className="mt-1 font-serif text-sm font-medium text-maroon pl-6">
                    11:00 AM – 3:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="gold-hairline mt-12 sm:mt-16 h-px w-full" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:gap-4 text-center md:flex-row md:text-left">
          <p className="font-sans text-[10px] tracking-[0.2em] sm:tracking-[0.3em] text-maroon-ink/60 uppercase">
            © 1956–2026 Lalitha Jewellery Mart. All rights reserved.
          </p>
          <p className="font-serif text-sm italic text-maroon-ink/70">
            Crafted through four generations of gold.
          </p>
        </div>
      </div>
    </footer>
  );
}
