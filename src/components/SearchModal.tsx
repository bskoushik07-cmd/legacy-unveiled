import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  X,
  Sparkles,
  ArrowRight,
  CreditCard,
  Gem,
  Coins,
  Store,
  QrCode,
  Building2,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { DEFAULT_COLLECTIONS, CollectionItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SearchResultItem {
  id: string;
  category: "Collection" | "Gold Scheme" | "Payment" | "Store & Rates";
  title: string;
  subtitle: string;
  badge?: string;
  path: string;
  icon: React.ElementType;
}

export function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { settings } = useStoreSettings();

  const collections: CollectionItem[] = useMemo(() => {
    return settings.collections && settings.collections.length > 0
      ? settings.collections
      : DEFAULT_COLLECTIONS;
  }, [settings.collections]);

  // Build indexed search items
  const allItems: SearchResultItem[] = useMemo(() => {
    const items: SearchResultItem[] = [];

    // 1. Collections
    collections.forEach((c) => {
      items.push({
        id: `col-${c.id}`,
        category: "Collection",
        title: c.name || c.title,
        subtitle: `${c.subtitle} · ${c.purity || ""} ${c.craft ? `· ${c.craft}` : ""}`,
        badge: c.purity || "Jewellery",
        path: "/collections",
        icon: Gem,
      });
    });

    // 2. Gold Scheme items
    items.push(
      {
        id: "scheme-12m",
        category: "Gold Scheme",
        title: "12 Months Advance Purchase Plan",
        subtitle: "Accumulate gold with 1 Month Bonus completion discount on jewellery & coins.",
        badge: "1 Mo Bonus",
        path: "/scheme",
        icon: Calendar,
      },
      {
        id: "scheme-18m",
        category: "Gold Scheme",
        title: "18 Months Advance Purchase Plan",
        subtitle: "Maximum savings advantage with 2 Months Bonus discount on completion.",
        badge: "2 Mos Bonus",
        path: "/scheme",
        icon: Calendar,
      },
      {
        id: "scheme-table",
        category: "Gold Scheme",
        title: "Plan Benefit Chart & Calculator",
        subtitle: "Side-by-side comparison of 12M and 18M instalment totals, discounts & redemption values.",
        badge: "Benefit Chart",
        path: "/scheme#plan-table",
        icon: Coins,
      },
      {
        id: "scheme-average-rate",
        category: "Gold Scheme",
        title: "Average Rate Gold Accumulation",
        subtitle: "Instalment amount accumulated in terms of Gold/Silver grams according to stock market averages.",
        badge: "Rate Protection",
        path: "/scheme#terms",
        icon: Sparkles,
      },
      {
        id: "scheme-flyer-pdf",
        category: "Gold Scheme",
        title: "Official Scheme PDF Flyer & Brochure",
        subtitle: "Official printable flyer, complete benefit chart, terms, and fillable application form.",
        badge: "PDF Flyer",
        path: "/scheme-flyer",
        icon: Coins,
      },
      {
        id: "scheme-terms",
        category: "Gold Scheme",
        title: "Scheme Terms & Conditions",
        subtitle: "Official guidelines on redemption, purity, making charges and passbook receipt issuance.",
        badge: "Terms",
        path: "/scheme#terms",
        icon: CheckCircle2,
      },
    );

    // 3. Payment Gateways & Methods
    items.push(
      {
        id: "pay-upi",
        category: "Payment",
        title: "Scan & Pay via UPI QR Code",
        subtitle: "Instant mobile transfers using Google Pay, PhonePe, Paytm, BHIM, or banking apps.",
        badge: "Instant UPI",
        path: "/payment#upi-qr-section",
        icon: QrCode,
      },
      {
        id: "pay-qfix",
        category: "Payment",
        title: "Pay Online via Qfix Portal",
        subtitle: "Net Banking gateway for jewellery purchases and order advance payments.",
        badge: "Net Banking",
        path: "/payment",
        icon: Building2,
      },
      {
        id: "pay-bank",
        category: "Payment",
        title: "Bank Transfer (NEFT / RTGS / IMPS)",
        subtitle: "HDFC Bank Current Account for high-value purchases and bullion bookings.",
        badge: "Direct Remittance",
        path: "/payment",
        icon: CreditCard,
      },
      {
        id: "pay-verify",
        category: "Payment",
        title: "Payment Verification via WhatsApp (8197799994)",
        subtitle: "Submit payment details, UTR number & Order/Scheme Number for instant confirmation.",
        badge: "8197799994",
        path: "/payment",
        icon: CheckCircle2,
      },
      {
        id: "scheme-why-choose",
        category: "Gold Scheme",
        title: "Why Choose Our Advance Purchase Plan",
        subtitle: "Custom-made jewellery, flexible tenure, affordable instalments, and multiple payment methods.",
        badge: "Benefits",
        path: "/scheme#benefits",
        icon: Sparkles,
      },
    );

    // 4. Corporate & Temple Commissions
    items.push(
      {
        id: "corp-gifting",
        category: "Collection",
        title: "Corporate & Institutions Gifting",
        subtitle: "Custom struck 24K gold/999 silver logo coins, GST invoices, and long-service awards.",
        badge: "Corporate",
        path: "/temple-corporate#corporate-gifting",
        icon: Building2,
      },
      {
        id: "temple-deity",
        category: "Collection",
        title: "Temple Commissions — Deity Adornments",
        subtitle: "Sacred Kavacha, Kireeta, Prabhavali, Silver Doors & Vahana ornaments for temples & mathas.",
        badge: "Temple",
        path: "/temple-corporate#temple-seva",
        icon: Sparkles,
      },
      {
        id: "temple-enquiry",
        category: "Store & Rates",
        title: "Corporate / Temple Order Enquiry",
        subtitle: "Begin your sankalpa with custom drawings, live rate locking, and committee weighing.",
        badge: "Custom Order",
        path: "/temple-corporate#enquiry-section",
        icon: Store,
      },
    );

    // 5. Live Rates & Store Info
    items.push(
      {
        id: "store-rates",
        category: "Store & Rates",
        title: "Today's Live Gold & Silver Rates",
        subtitle: "Verified daily market bullion rates for 22K Hallmarked Gold and Pure Silver.",
        badge: "Live Bullion",
        path: "/",
        icon: Coins,
      },
      {
        id: "store-location",
        category: "Store & Rates",
        title: "Lalitha Jewellery Mart (Mysore Flagship)",
        subtitle: "Ashoka Road, Mysuru. Master craftsmanship and heritage atelier since 1956.",
        badge: "Mysore Store",
        path: "/#enquiry",
        icon: Store,
      },
    );

    return items;
  }, [collections]);

  // Filter items based on search query
  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Default recommended results when search input is empty
      return allItems.slice(0, 8);
    }

    return allItems.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSubtitle = item.subtitle.toLowerCase().includes(q);
      const matchBadge = item.badge?.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      return matchTitle || matchSubtitle || matchBadge || matchCategory;
    });
  }, [allItems, query]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Lock body scroll while modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Keyboard navigation (Escape, Up, Down, Enter)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredResults.length - 1 ? prev + 1 : prev,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          handleSelectResult(filteredResults[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex]);

  const handleSelectResult = (item: SearchResultItem) => {
    onClose();
    if (item.path.includes("#")) {
      const [path, hash] = item.path.split("#");
      navigate({ to: path }).then(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      });
    } else {
      navigate({ to: item.path });
    }
  };

  const quickPills = [
    "Kundan",
    "Temple Nakas",
    "Gold Schemes",
    "12 Months",
    "18 Months",
    "UPI QR",
    "Net Banking",
    "Live Rates",
    "Silver Articles",
  ];

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Lalitha Jewellery Mart"
      className="fixed inset-0 z-[100] flex items-start justify-center bg-maroon-deep/80 px-3 pt-4 sm:px-4 sm:pt-20 backdrop-blur-md transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[82dvh] sm:max-h-[80dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-gold/50 bg-[#FDFBF7] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] transition-all animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Input Bar */}
        <div className="flex items-center gap-2.5 sm:gap-3 border-b border-gold/30 bg-sandstone/30 px-4 py-3 sm:px-6 sm:py-4">
          <Search className="h-5 w-5 shrink-0 text-gold-deep" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search jewellery, schemes, rates..."
            className="w-full min-w-0 bg-transparent font-serif text-base text-maroon-ink placeholder:font-sans placeholder:text-sm placeholder:text-maroon-ink/45 focus:outline-none sm:text-lg"
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-maroon-ink/50 transition-colors hover:bg-sandstone hover:text-maroon-ink"
              aria-label="Clear search query"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="flex h-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white px-3 font-mono text-[10px] font-semibold text-maroon-ink/70 transition-colors hover:border-gold hover:text-maroon"
            aria-label="Close search"
          >
            <span className="hidden sm:inline">ESC</span>
            <X className="h-4 w-4 sm:hidden" />
          </button>
        </div>

        {/* Quick Suggestion Pills — horizontal single-row swipe on phones */}
        <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-gold/15 bg-white px-4 py-2.5 sm:flex-wrap sm:px-6">
          <span className="shrink-0 font-sans text-[10px] font-semibold tracking-wider text-maroon-ink/50 uppercase">
            Quick:
          </span>
          {quickPills.map((pill) => (
            <button
              key={pill}
              onClick={() => {
                setQuery(pill);
                setSelectedIndex(0);
              }}
              className={cn(
                "shrink-0 rounded-full border border-gold/25 px-3 py-1 font-sans text-[11px] font-medium transition-all",
                query.toLowerCase() === pill.toLowerCase()
                  ? "border-gold bg-gold text-maroon-ink font-semibold"
                  : "bg-sandstone/30 text-maroon-ink/80 hover:border-gold/50 hover:bg-sandstone",
              )}
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div
          ref={resultsContainerRef}
          className="flex-1 divide-y divide-gold/10 overflow-y-auto px-3 py-2 sm:px-4"
        >
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-gold/60" />
              <p className="mt-3 font-serif text-lg text-maroon">
                No matching results for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 font-sans text-xs text-maroon-ink/70">
                Try searching for <strong>Kundan</strong>, <strong>Nakas</strong>, <strong>Gold Scheme</strong>,{" "}
                <strong>12 Months</strong>, or <strong>UPI</strong>.
              </p>
              <a
                href="https://wa.me/918884448400?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20am%20looking%20for%20a%20specific%20jewellery%20piece."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-600 bg-emerald-50 px-4 py-2 font-sans text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <span>Ask on WhatsApp Directly</span>
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  onClick={() => handleSelectResult(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    "group flex items-center justify-between gap-4 rounded-2xl p-3.5 transition-all duration-150 cursor-pointer",
                    isSelected
                      ? "bg-sandstone/70 border border-gold/40 shadow-sm"
                      : "hover:bg-sandstone/40 border border-transparent",
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                        isSelected
                          ? "bg-maroon text-gold shadow-sm"
                          : "bg-sandstone/60 text-maroon-ink/70 group-hover:bg-sandstone group-hover:text-maroon",
                      )}
                    >
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-serif text-sm font-semibold text-maroon sm:text-base">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="shrink-0 rounded-full border border-gold/30 bg-gold/15 px-2 py-0.2 font-sans text-[10px] font-medium text-maroon-ink">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-sans text-xs text-maroon-ink/70">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-maroon-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-maroon">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between border-t border-gold/25 bg-sandstone/25 px-5 py-3 font-sans text-[11px] text-maroon-ink/65 sm:px-6">
          <span className="hidden sm:inline">
            Use <kbd className="rounded border border-gold/30 bg-white px-1.5 py-0.5 font-mono text-[10px]">↑</kbd>{" "}
            <kbd className="rounded border border-gold/30 bg-white px-1.5 py-0.5 font-mono text-[10px]">↓</kbd> to navigate,{" "}
            <kbd className="rounded border border-gold/30 bg-white px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd> to select
          </span>
          <span className="sm:hidden">Tap to jump to page</span>
          <span className="font-medium text-gold-deep">✦ Lalitha Jewellery Mart ✦</span>
        </div>
      </div>
    </div>
  );
}

