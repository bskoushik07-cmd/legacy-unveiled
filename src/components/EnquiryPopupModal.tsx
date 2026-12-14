import { useEffect, useState } from "react";
import { Building2, Clock, MapPin, Phone, Send, Sparkles, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { startScroll, stopScroll } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

export function EnquiryPopupModal({ onClose }: { onClose: () => void }) {
  const [enquiryType, setEnquiryType] = useState<"corporate" | "temple">("corporate");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [metal, setMetal] = useState("Pure Silver (999 / 925)");
  const [neededBy, setNeededBy] = useState("");
  const [details, setDetails] = useState("");
  const [quantity, setQuantity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    stopScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [onClose]);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const orderCategory =
      enquiryType === "temple" ? "DEVASTHANA / TEMPLE SEVA" : "CORPORATE / INSTITUTIONAL ORDER";

    const text = encodeURIComponent(
      `✦ *LALITHA JEWELLERY MART — ${orderCategory} ENQUIRY*\n\n` +
        `• *Category:* ${enquiryType === "temple" ? "Temple / Matha / Trust" : "Company / Institution"}\n` +
        `• *Contact Person:* ${name || "—"}\n` +
        `• *Organisation / Temple Name:* ${orgName || "—"}\n` +
        `• *Phone / WhatsApp:* ${phone || "—"}\n` +
        `• *City / Location:* ${city || "—"}\n` +
        `• *Metal Preference:* ${metal}\n` +
        (quantity ? `• *Quantity / Volume:* ${quantity}\n` : "") +
        `• *Required By / Occasion:* ${neededBy || "—"}\n` +
        `• *Requirements / Description:*\n${details || "General custom commission inquiry"}\n\n` +
        `Kindly arrange a consultation with the family atelier team. Thank you.`,
    );

    window.open(`https://wa.me/918884448400?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Begin Your Sankalpa — Custom & Bulk Order Enquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6 animate-in fade-in duration-300"
    >
      <div className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl border-2 border-gold/50 bg-[#FAF7F0] p-4 text-maroon-ink shadow-2xl sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry popup"
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-white/95 text-maroon shadow-sm transition-colors hover:bg-maroon hover:text-ivory"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 items-center">
          {/* Left Column: Direct Consultation Info */}
          <div className="flex flex-col justify-between pr-8 lg:pr-0 lg:col-span-5">
            <div>
              <span className="font-sans text-[10px] font-bold tracking-[0.3em] text-gold-deep uppercase">
                ✦ Begin Your Sankalpa ✦
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-light text-maroon sm:text-3xl leading-tight">
                Tell Us What You <span className="italic text-gold-brush">Have in Mind</span>
              </h2>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/85">
                A senior member of our family will connect with you within one business day. Temple
                committees and corporate teams are welcome at our Ashoka Road showroom.
              </p>

              {/* Direct WhatsApp Callout */}
              <div className="mt-4 rounded-xl border border-emerald-600/30 bg-emerald-50/70 p-3.5">
                <p className="font-sans text-[11px] font-semibold text-maroon-ink">
                  Need an immediate discussion or site visit?
                </p>
                <a
                  href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20would%20like%20to%20discuss%20a%20Temple%20/%20Corporate%20commission."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-3 py-2 font-sans text-[11px] font-bold tracking-wider text-white uppercase shadow-sm transition-all hover:bg-[#1EBE5D]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-white" />
                  <span>Chat on WhatsApp · 88844 48400</span>
                </a>
              </div>

              {/* Showroom Details */}
              <div className="mt-4 space-y-1.5 font-sans text-[11px] text-maroon-ink/80">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gold-deep" />
                  <span>
                    Telephones:{" "}
                    <strong className="text-maroon">0821-2442797 / 0821-2525891</strong>
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" />
                  <span>#76/1, Ashoka Road, Mysuru – 570001</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-gold-deep" />
                  <span>Open 7 Days · 10:30 AM to 8:30 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="rounded-2xl border border-gold/30 bg-white p-4 shadow-sm sm:p-5 lg:col-span-7">
            <form onSubmit={handleEnquirySubmit} className="space-y-2.5">
              {/* Segment Switcher Toggle */}
              <div>
                <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                  I am enquiring for:
                </label>
                <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setEnquiryType("corporate")}
                    className={cn(
                      "flex min-h-[38px] items-center justify-center gap-2 rounded-lg border px-3 py-2 font-sans text-[11px] font-semibold transition-all",
                      enquiryType === "corporate"
                        ? "border-maroon bg-maroon text-ivory shadow-sm"
                        : "border-gold/40 bg-sandstone/30 text-maroon hover:bg-sandstone",
                    )}
                  >
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                    <span>A Company / Institution</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEnquiryType("temple")}
                    className={cn(
                      "flex min-h-[38px] items-center justify-center gap-2 rounded-lg border px-3 py-2 font-sans text-[11px] font-semibold transition-all",
                      enquiryType === "temple"
                        ? "border-maroon bg-maroon text-ivory shadow-sm"
                        : "border-gold/40 bg-sandstone/30 text-maroon hover:bg-sandstone",
                    )}
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>A Temple / Matha / Trust</span>
                  </button>
                </div>
              </div>

              {/* Name & Organisation */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Hegde"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    {enquiryType === "temple"
                      ? "Temple / Trust Name"
                      : "Company / Institution Name"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={
                      enquiryType === "temple"
                        ? "e.g. Sri Chamundeshwari Temple"
                        : "e.g. Infosys Ltd / Kirloskar"
                    }
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone & City */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9845012345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    City / Town
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mysuru / Bengaluru"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Metal Preference & Required By */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    Metal Preference
                  </label>
                  <select
                    value={metal}
                    onChange={(e) => setMetal(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:bg-white focus:outline-none"
                  >
                    <option value="Pure Silver (999 / 925)">Pure Silver (999 / 925)</option>
                    <option value="22K Antique / Temple Gold">22K Antique / Temple Gold</option>
                    <option value="24K Pure Gold Coins">24K Pure Gold Coins</option>
                    <option value="Gold-Plated Heavy Silver">Gold-Plated Heavy Silver</option>
                    <option value="Combination of Gold & Silver">Combination of Gold &amp; Silver</option>
                    <option value="Undecided / Open for Guidance">Undecided / Open for Guidance</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    Needed By / Occasion
                  </label>
                  <input
                    type="text"
                    placeholder={
                      enquiryType === "temple"
                        ? "e.g. Brahmotsava, Deepavali"
                        : "e.g. Diwali Gifting, Annual Day"
                    }
                    value={neededBy}
                    onChange={(e) => setNeededBy(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Quantity (For Corporate) */}
              {enquiryType === "corporate" && (
                <div>
                  <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                    Approximate Quantity / Number of Pieces
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 50 coins, 200 silver sets, or 10 awards"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              )}

              {/* Details */}
              <div>
                <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                  What would you like made?
                </label>
                <textarea
                  rows={2}
                  placeholder={
                    enquiryType === "temple"
                      ? "Deity name, item (Kavacha, Crown, Prabhavali, Door Cladding), approximate weight or budget."
                      : "Gift item, custom logo requirement, budget per piece, packaging preferences."
                  }
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gold/40 bg-sandstone/20 px-3 py-1.5 font-sans text-base sm:text-xs text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2.5 rounded-full border border-maroon bg-maroon px-4 py-2.5 font-sans text-[11px] font-bold tracking-[0.18em] text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep hover:shadow-lg"
                >
                  <Send className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>Send Order Enquiry via WhatsApp</span>
                </button>
              </div>

              {submitted && (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-50 p-2.5 text-center font-sans text-[11px] font-medium text-emerald-800">
                  Thank you! Your enquiry details have been forwarded to our WhatsApp liaison.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
