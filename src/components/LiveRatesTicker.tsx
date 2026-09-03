import { useRef, useState } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Sparkles,
  X,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Format currency helper
export const fmtCurrency = (num?: number) => {
  if (num === undefined) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatLastUpdated = (dateStr: string) => {
  try {
    const d = new Date(dateStr);
    return d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return "Today";
  }
};

/**
 * Top Slim Bullion Bar with Interactive Left/Right Scroll Arrows and Hover Drag
 */
export function LiveRatesTicker({ className }: { className?: string }) {
  const { settings } = useStoreSettings();
  const { rates } = settings;
  const [showModal, setShowModal] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -260 : 260;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const rateItems = [
    {
      label: "Gold 24K (99.9%)",
      perGram: fmtCurrency(rates.gold24k.ratePerGram),
      per10g: fmtCurrency(rates.gold24k.ratePer10g || rates.gold24k.ratePerGram * 10),
      trend: rates.gold24k.trend,
      change: rates.gold24k.changeToday,
    },
    {
      label: "Gold 22K (91.6% Hallmark)",
      perGram: fmtCurrency(rates.gold22k.ratePerGram),
      per10g: fmtCurrency(rates.gold22k.ratePer10g || rates.gold22k.ratePerGram * 10),
      trend: rates.gold22k.trend,
      change: rates.gold22k.changeToday,
      highlight: true,
    },
    {
      label: "Gold 18K (75.0% Fine)",
      perGram: fmtCurrency(rates.gold18k.ratePerGram),
      per10g: fmtCurrency(rates.gold18k.ratePer10g || rates.gold18k.ratePerGram * 10),
      trend: rates.gold18k.trend,
      change: rates.gold18k.changeToday,
    },
    {
      label: "Silver 999 (1kg)",
      perGram: fmtCurrency(rates.silver999.ratePerKg || rates.silver999.ratePerGram * 1000),
      per10g: `${fmtCurrency(rates.silver999.ratePerGram)}/g`,
      trend: rates.silver999.trend,
      change: rates.silver999.changeToday,
    },
    {
      label: "Sterling Silver 925 (1kg)",
      perGram: fmtCurrency(rates.silver925.ratePerKg || rates.silver925.ratePerGram * 1000),
      per10g: `${fmtCurrency(rates.silver925.ratePerGram)}/g`,
      trend: rates.silver925.trend,
      change: rates.silver925.changeToday,
    },
  ];

  return (
    <>
      <div
        className={cn(
          "relative z-[95] border-b border-gold/25 bg-maroon-ink/95 px-3 py-1.5 font-sans text-xs text-ivory backdrop-blur-xl transition-all duration-300",
          className,
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3">
          {/* Left: Live indicator badge */}
          <div className="flex shrink-0 items-center gap-2 pr-2 border-r border-gold/20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-semibold tracking-[0.25em] text-gold uppercase text-[10px] hidden sm:inline">
              Live Rates
            </span>
            <span className="hidden xl:inline-flex items-center gap-1 text-[9px] text-ivory/60">
              <Clock className="h-2.5 w-2.5 text-gold/70" />
              <span>{formatLastUpdated(rates.lastUpdated)}</span>
            </span>
          </div>

          {/* Left Arrow Button for Scrolling */}
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll rates left"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-maroon-deep text-gold transition-colors hover:bg-gold hover:text-maroon-ink"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          {/* Center: Horizontally scrollable rates container with hidden scrollbars */}
          <div
            ref={scrollContainerRef}
            tabIndex={0}
            aria-label="Live precious metal prices"
            className="no-scrollbar flex flex-1 items-center gap-6 overflow-x-auto scroll-smooth py-0.5 focus:outline-none"
          >
            {rateItems.map((item) => (
              <div
                key={item.label}
                onClick={() => setShowModal(true)}
                className={cn(
                  "flex cursor-pointer items-center gap-2 shrink-0 rounded-full px-3 py-1 transition-all duration-300 hover:bg-gold/15",
                  item.highlight && "bg-gold/10 ring-1 ring-gold/30",
                )}
              >
                <span className="text-ivory/70 text-[11px] whitespace-nowrap">{item.label}:</span>
                <span className="font-serif font-semibold text-gold tracking-wide text-xs whitespace-nowrap">
                  {item.perGram}
                </span>
                {item.trend === "up" ? (
                  <span className="flex items-center text-[10px] text-emerald-400 font-medium">
                    <TrendingUp className="h-3 w-3 mr-0.5" />+{item.change}
                  </span>
                ) : item.trend === "down" ? (
                  <span className="flex items-center text-[10px] text-rose-400 font-medium">
                    <TrendingDown className="h-3 w-3 mr-0.5" />-{Math.abs(item.change)}
                  </span>
                ) : (
                  <span className="text-ivory/50 text-[10px]">—</span>
                )}
              </div>
            ))}
          </div>

          {/* Right Arrow Button for Scrolling */}
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll rates right"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-maroon-deep text-gold transition-colors hover:bg-gold hover:text-maroon-ink"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          {/* Right: Rate Card Trigger Button */}
          <button
            onClick={() => setShowModal(true)}
            className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-sans text-[10px] font-semibold tracking-wider text-gold uppercase transition-all duration-300 hover:bg-gold hover:text-maroon-ink"
          >
            <Info className="h-3 w-3" />
            <span>Rate Card</span>
          </button>
        </div>
      </div>

      {showModal && <RateCardModal onClose={() => setShowModal(false)} />}
    </>
  );
}

/**
 * Interactive Modal with detailed purity benchmarks
 */
export function RateCardModal({ onClose }: { onClose: () => void }) {
  const { settings } = useStoreSettings();
  const { rates } = settings;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-maroon-ink/85 p-4 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl border border-gold/40 bg-maroon-deep p-6 text-ivory shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-ivory/60 transition-colors hover:bg-white/10 hover:text-ivory"
          aria-label="Close rate card"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="font-sans text-[10px] tracking-[0.3em] text-gold uppercase">
              Official Price Matrix
            </span>
            <h3 className="font-serif text-2xl font-light text-ivory">Daily Bullion Benchmark</h3>
          </div>
        </div>

        <p className="mt-3 font-sans text-xs font-light text-ivory/70">
          Rates are updated in accordance with the bullion association and certified by BIS (Bureau
          of Indian Standards).
        </p>

        {/* Detailed Table */}
        <div className="mt-6 overflow-hidden rounded-xl border border-gold/30 bg-maroon-ink/60">
          <table className="w-full text-left font-sans text-xs">
            <thead>
              <tr className="border-b border-gold/20 bg-gold/10 text-gold font-semibold uppercase tracking-wider text-[10px]">
                <th className="p-3">Precious Metal</th>
                <th className="p-3">Purity Standard</th>
                <th className="p-3">Rate / Gram</th>
                <th className="p-3">Rate / 10g / kg</th>
                <th className="p-3 text-right">24h Movement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/15">
              <tr>
                <td className="p-3 font-medium text-ivory">Gold 24K</td>
                <td className="p-3 text-ivory/70">99.9% Pure Gold</td>
                <td className="p-3 font-serif text-sm font-semibold text-gold">
                  {fmtCurrency(rates.gold24k.ratePerGram)}
                </td>
                <td className="p-3 text-ivory/80">
                  {fmtCurrency(rates.gold24k.ratePer10g || rates.gold24k.ratePerGram * 10)}
                </td>
                <td className="p-3 text-right text-emerald-400 font-semibold">
                  +{rates.gold24k.changeToday} ▲
                </td>
              </tr>
              <tr className="bg-gold/5">
                <td className="p-3 font-medium text-ivory">Gold 22K (Hallmark)</td>
                <td className="p-3 text-ivory/70">91.6% BIS Standard</td>
                <td className="p-3 font-serif text-sm font-semibold text-gold">
                  {fmtCurrency(rates.gold22k.ratePerGram)}
                </td>
                <td className="p-3 text-ivory/80">
                  {fmtCurrency(rates.gold22k.ratePer10g || rates.gold22k.ratePerGram * 10)}
                </td>
                <td className="p-3 text-right text-emerald-400 font-semibold">
                  +{rates.gold22k.changeToday} ▲
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-ivory">Gold 18K</td>
                <td className="p-3 text-ivory/70">75.0% Fine Luxury</td>
                <td className="p-3 font-serif text-sm font-semibold text-gold">
                  {fmtCurrency(rates.gold18k.ratePerGram)}
                </td>
                <td className="p-3 text-ivory/80">
                  {fmtCurrency(rates.gold18k.ratePer10g || rates.gold18k.ratePerGram * 10)}
                </td>
                <td className="p-3 text-right text-emerald-400 font-semibold">
                  +{rates.gold18k.changeToday} ▲
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-ivory">Fine Silver 999</td>
                <td className="p-3 text-ivory/70">99.9% Pure Bars</td>
                <td className="p-3 font-serif text-sm font-semibold text-gold">
                  {fmtCurrency(rates.silver999.ratePerGram)}
                </td>
                <td className="p-3 text-ivory/80">
                  {fmtCurrency(rates.silver999.ratePerKg || rates.silver999.ratePerGram * 1000)}
                </td>
                <td className="p-3 text-right text-rose-400 font-semibold">
                  {rates.silver999.changeToday} ▼
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-ivory">Sterling Silver 925</td>
                <td className="p-3 text-ivory/70">92.5% Articles</td>
                <td className="p-3 font-serif text-sm font-semibold text-gold">
                  {fmtCurrency(rates.silver925.ratePerGram)}
                </td>
                <td className="p-3 text-ivory/80">
                  {fmtCurrency(rates.silver925.ratePerKg || rates.silver925.ratePerGram * 1000)}
                </td>
                <td className="p-3 text-right text-rose-400 font-semibold">
                  {rates.silver925.changeToday} ▼
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Hallmarking note */}
        <div className="mt-5 flex items-center justify-between border-t border-gold/20 pt-4 text-[11px] text-ivory/70">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold" />
            <span>All gold jewellery carries 6-digit HUID laser hallmarking</span>
          </div>
          <span className="text-[10px] text-ivory/50">
            Updated {formatLastUpdated(rates.lastUpdated)}
          </span>
        </div>
      </div>
    </div>
  );
}

// Backward compatibility alias
export const LiveRatesSection = LiveRatesTicker;
export const NavbarRatePill = LiveRatesTicker;
