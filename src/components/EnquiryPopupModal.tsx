import { useEffect, useState } from "react";
import { Send, X } from "lucide-react";
import { startScroll, stopScroll } from "@/lib/smooth-scroll";

const ENQUIRY_TOPICS = [
  "Bridal & Gold Jewellery",
  "Diamonds & Solitaires",
  "Silver Jewellery & Articles",
  "Gold Savings Schemes",
  "Corporate / Temple Orders",
  "General Enquiry",
];

export function EnquiryPopupModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = encodeURIComponent(
      `✦ *LALITHA JEWELLERY MART — LEAD ENQUIRY*\n\n` +
        `• *Name:* ${name.trim()}\n` +
        `• *Phone / WhatsApp:* ${phone.trim()}\n` +
        `• *Interested In:* ${topic}\n` +
        (message.trim() ? `• *Message:* ${message.trim()}\n` : "") +
        `\nPlease get in touch with me. Thank you.`,
    );

    window.open(`https://wa.me/918884448400?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Enquiry — Lalitha Jewellery Mart"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-in fade-in duration-300"
    >
      <div className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border-2 border-gold/50 bg-[#FAF7F0] p-5 text-maroon-ink shadow-2xl sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry popup"
          className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-white text-maroon shadow-sm transition-colors hover:bg-maroon hover:text-ivory"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <span className="font-sans text-[10px] font-bold tracking-[0.28em] text-gold-deep uppercase">
            ✦ Enquire With Us ✦
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-light text-maroon leading-snug sm:text-3xl">
            Looking for <span className="italic text-gold-brush">Fine Jewellery?</span>
          </h2>
          <p className="mt-1.5 font-sans text-xs font-light leading-relaxed text-maroon-ink/75">
            Share your details and our team at Ashoka Road, Mysuru will reach out shortly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div>
            <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-base sm:text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:outline-none"
            />
          </div>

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
              className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-base sm:text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
              What are you interested in?
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-base sm:text-sm text-maroon-ink focus:border-gold focus:outline-none"
            >
              {ENQUIRY_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
              Message <span className="font-normal text-maroon-ink/50">(Optional)</span>
            </label>
            <textarea
              rows={2}
              placeholder="Tell us briefly what you're looking for"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2 font-sans text-base sm:text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-1 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon px-4 py-3 font-sans text-xs font-bold tracking-[0.18em] text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep hover:shadow-lg"
          >
            <Send className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span>Send Enquiry on WhatsApp</span>
          </button>

          {submitted && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 p-2.5 text-center font-sans text-xs font-medium text-emerald-800">
              Thank you! Our team will connect with you shortly on WhatsApp.
            </div>
          )}

          <p className="pt-1 text-center font-sans text-[10px] text-maroon-ink/60">
            Mon–Sat: 11:00 AM – 7:15 PM · Sun: 11:00 AM – 3:30 PM
          </p>
        </form>
      </div>
    </div>
  );
}
