import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";
import { ArrowRight, MapPin, Mail, Clock, Phone, Globe, Shield } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <footer
      id="contact-footer"
      className="relative border-t border-gold/20 bg-ivory pt-20 pb-12 text-maroon-ink grain"
    >
      <div className="mx-auto max-w-[1500px] px-8 md:px-16">
        {/* Integrated Atelier Newsletter Bar */}
        <div className="mb-16 border-b border-gold/20 pb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
                ✦ Private Atelier Access
              </span>
              <h3 className="mt-2 font-serif text-3xl font-light leading-tight text-maroon sm:text-4xl">
                Request Private Viewing & Lookbook
              </h3>
              <p className="mt-2 max-w-lg font-sans text-xs font-light leading-relaxed text-maroon-ink/75 sm:text-sm">
                Join our private circle to receive seasonal collection previews and bespoke bridal
                invitations.
              </p>
            </div>

            <div className="lg:col-span-5">
              {submitted ? (
                <div className="rounded-full border border-gold/40 bg-sandstone/60 px-6 py-3.5 text-center text-maroon">
                  <span className="font-serif text-sm italic">
                    Welcome to The Circle. Our concierge will reach out.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 rounded-full border border-gold/40 bg-white/70 px-5 py-3 font-sans text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-maroon bg-maroon px-7 py-3 font-sans text-[11px] font-semibold tracking-[0.25em] text-ivory uppercase transition-all duration-300 hover:bg-transparent hover:text-maroon"
                  >
                    <span>Request</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Main 4 Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity (3.5 cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-4">
              <LogoMark tone="dark" className="h-16 w-16" />
              <div>
                <p className="font-display text-2xl tracking-[0.3em] text-maroon uppercase">
                  Lalitha
                </p>
                <p className="mt-0.5 font-sans text-[10px] tracking-[0.45em] text-gold-deep uppercase">
                  Jewellery Mart · Since 1956
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
              Four generations of master goldsmiths crafting bridal Kundan polki, Nakashi temple
              sculptures, solitaires, and sterling silver articles since 1956.
            </p>
          </div>

          {/* Column 2: Navigation Links (2.5 cols) */}
          <div className="lg:col-span-2">
            <p className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Explore Pages
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "Collections", to: "/collections" },
                { label: "Gold Schemes", to: "/scheme" },
                { label: "Payment Portal", to: "/payment" },
                { label: "Admin Panel", to: "/admin" },
              ].map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="nav-link w-fit font-sans text-xs font-medium tracking-wider text-maroon-ink/80 transition-colors hover:text-maroon"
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
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-medium text-maroon">#76/1, Ashoka Road, Mysore.</p>
                  <p>Karnataka - 570001.</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Phone className="h-4 w-4 shrink-0 text-gold-deep" />
                <p>
                  <span className="font-medium text-maroon">SHOWROOM:</span> 0821-2442797
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold-deep" />
                <a
                  href="mailto:ljmmysore@gmail.com"
                  className="text-maroon hover:text-gold-deep transition-colors"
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
                  className="text-maroon hover:text-gold-deep transition-colors"
                >
                  www.lalithajewellerymart.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Showroom Hours (from User Screenshot) (3 cols) */}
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
                  11:30 AM – 7:00 PM
                </p>

                <div className="mt-3 border-t border-gold/20 pt-2.5">
                  <span className="inline-flex rounded-full bg-maroon/10 px-3 py-1 font-sans text-[10px] font-bold tracking-wider text-maroon uppercase">
                    SUNDAY HOLIDAY
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="gold-hairline mt-16 h-px w-full" />
        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-sans text-[10px] tracking-[0.3em] text-maroon-ink/60 uppercase">
            © 1956–2026 Lalitha Jewellery Mart. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-serif text-sm italic text-maroon-ink/70">
              Crafted through four generations of gold.
            </p>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 font-sans text-[10px] tracking-widest text-gold-deep uppercase hover:underline"
            >
              <Shield className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
