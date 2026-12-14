import { WhatsAppIcon } from "./WhatsAppIcon";
import { Magnetic } from "./Magnetic";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export function WhatsAppButton() {
  const { settings } = useStoreSettings();
  const rawNumber = "918884448400";
  const sanitizedNumber = rawNumber.replace(/\D/g, "");

  const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(
    "Hello Lalitha Jewellery Mart, I would like to inquire about fine jewellery and gold schemes.",
  )}`;

  return (
    <div
      className="fixed right-4 sm:right-6 z-[95] flex items-center gap-3"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <Magnetic strength={0.3}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all duration-500 hover:scale-110 hover:bg-[#20ba5a] active:scale-95"
          aria-label="Contact Lalitha Jewellery Mart on WhatsApp 8884448400"
        >
          {/* Subtle Outer Glow Ring */}
          <span className="absolute -inset-1 rounded-full border border-[#25D366]/40 animate-ping opacity-75" />

          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 drop-shadow-sm" />

          {/* Hover Tooltip Badge (desktop pointer only) */}
          <span className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold/30 bg-maroon-ink/90 px-4 py-2 font-sans text-[11px] font-semibold tracking-wider text-ivory shadow-xl opacity-0 transition-all duration-300 group-hover:opacity-100 pointer-events-none">
            Chat on WhatsApp • 8884448400
          </span>
        </a>
      </Magnetic>
    </div>
  );
}
