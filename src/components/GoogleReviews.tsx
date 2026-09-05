import { useState } from "react";
import { Star, CheckCircle, ExternalLink, MessageSquareQuote, ShieldCheck } from "lucide-react";

interface GoogleReviewItem {
  id: string;
  author: string;
  city: string;
  rating: number;
  timeAgo: string;
  badge?: string;
  review: string;
  category: "Bridal" | "Gold Schemes" | "Temple Jewellery" | "Silver & Diamonds";
}

const REVIEWS_ROW_1: GoogleReviewItem[] = [
  {
    id: "rev-1",
    author: "Dr. Sunitha Venkatesh",
    city: "Mysuru",
    rating: 5,
    timeAgo: "1 week ago",
    badge: "Verified Buyer · Bridal Kundan",
    category: "Bridal",
    review:
      "Purchased my daughter's entire bridal Kundan set here. The honesty in gold purity certification, zero hidden charges, and personal attention from the management made us lifelong patrons. True heritage!",
  },
  {
    id: "rev-2",
    author: "Rajeshwari Hegde",
    city: "Bengaluru",
    rating: 5,
    timeAgo: "2 weeks ago",
    badge: "3rd Generation Patron",
    category: "Temple Jewellery",
    review:
      "My grandmother bought her wedding jewellery from Lalitha Jewellers back in 1968. Today, we came from Bengaluru to select our daughter's Nakas haram. The artistry is simply unmatched anywhere in South India.",
  },
  {
    id: "rev-3",
    author: "Anand K. Swamy",
    city: "Mysuru",
    rating: 5,
    timeAgo: "1 month ago",
    badge: "Dhanvarsha Scheme Member",
    category: "Gold Schemes",
    review:
      "Enrolled in the Dhanvarsha monthly gold savings scheme. Zero wastage and transparent live gold rate locking gave us immense benefit during redemption. Truly a trustworthy legacy since 1956.",
  },
  {
    id: "rev-4",
    author: "Deepika Raghavan",
    city: "Chennai",
    rating: 5,
    timeAgo: "3 weeks ago",
    badge: "Verified Buyer · Solitaire",
    category: "Silver & Diamonds",
    review:
      "Their Italian gold chains and solitaire diamond ring designs are so light, sleek, and comfortable for everyday luxury wear. The billing transparency and hallmark standards give complete peace of mind.",
  },
];

const REVIEWS_ROW_2: GoogleReviewItem[] = [
  {
    id: "rev-5",
    author: "Karthik Subramanian",
    city: "Mysuru",
    rating: 5,
    timeAgo: "2 weeks ago",
    badge: "Heritage Patron",
    category: "Silver & Diamonds",
    review:
      "Purest 999 and 925 silver pooja articles in the city. The hand-engraved silver kalash and deepam sets we bought for our housewarming are heavy gauge and exquisitely detailed. Five stars without hesitation.",
  },
  {
    id: "rev-6",
    author: "Meera Nambiar",
    city: "Mangaluru",
    rating: 5,
    timeAgo: "1 month ago",
    badge: "Bridal Suite Customer",
    category: "Bridal",
    review:
      "The customized polki emerald choker they handcrafted for our reception was the showstopper. Master karigars worked directly with our preferences. Lalitha's staff treat every customer like family.",
  },
  {
    id: "rev-7",
    author: "Praveen Rao & Family",
    city: "Bengaluru",
    rating: 5,
    timeAgo: "3 weeks ago",
    badge: "Akshaya Tritiya Patron",
    category: "Gold Schemes",
    review:
      "We never buy gold anywhere else on Akshaya Tritiya. From pure 24K gold coins to antique temple kadas, their quality standards and warmth have remained steadfast for decades.",
  },
  {
    id: "rev-8",
    author: "Sujata Desai",
    city: "Mysuru",
    rating: 5,
    timeAgo: "4 days ago",
    badge: "Verified Buyer · Nakas Choker",
    category: "Temple Jewellery",
    review:
      "Superb collection of antique Nakashi temple jewellery. Goddess Lakshmi motifs are carved with such divine precision. Honest weighing right before your eyes. Highly recommended!",
  },
];

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

function ReviewCard({ item }: { item: GoogleReviewItem }) {
  return (
    <div className="group relative w-[320px] sm:w-[380px] md:w-[420px] flex-shrink-0 rounded-2xl border border-gold/25 bg-ivory p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_12px_32px_rgba(201,162,39,0.15)] select-none">
      {/* Top Meta: Google Logo & Rating */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-maroon-deep to-maroon text-xs font-bold text-ivory ring-2 ring-gold/30">
            {item.author
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-serif text-sm font-semibold text-maroon-ink sm:text-base">
                {item.author}
              </h4>
              <CheckCircle className="h-3.5 w-3.5 text-emerald-600" title="Verified Customer" />
            </div>
            <p className="font-sans text-[11px] text-maroon-ink/60">
              {item.city} · {item.timeAgo}
            </p>
          </div>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sandstone/40">
          <GoogleIcon />
        </div>
      </div>

      {/* 5 Stars Rating */}
      <div className="mt-3 flex items-center gap-1">
        {[...Array(item.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
        {item.badge && (
          <span className="ml-2 rounded-full bg-gold/15 px-2.5 py-0.5 font-sans text-[10px] font-semibold text-gold-deep">
            {item.badge}
          </span>
        )}
      </div>

      {/* Review Content */}
      <p className="mt-3.5 font-sans text-xs font-normal leading-relaxed text-maroon-ink/85 sm:text-sm">
        "{item.review}"
      </p>

      {/* Subtle Quote Watermark */}
      <MessageSquareQuote className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 text-gold/10 transition-colors group-hover:text-gold/20" />
    </div>
  );
}

export function GoogleReviews() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", "Bridal", "Temple Jewellery", "Gold Schemes", "Silver & Diamonds"];

  const filteredRow1 =
    activeTab === "All"
      ? REVIEWS_ROW_1
      : REVIEWS_ROW_1.filter((r) => r.category === activeTab);

  const filteredRow2 =
    activeTab === "All"
      ? REVIEWS_ROW_2
      : REVIEWS_ROW_2.filter((r) => r.category === activeTab);

  // Duplicate arrays to create seamless infinite loop
  const row1Items = [...filteredRow1, ...filteredRow1, ...filteredRow1, ...filteredRow1];
  const row2Items = [...filteredRow2, ...filteredRow2, ...filteredRow2, ...filteredRow2];

  return (
    <section className="relative overflow-hidden bg-sandstone/30 py-20 md:py-28 text-maroon-ink border-t border-gold/20">
      {/* Background radial highlight */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 shadow-sm">
            <GoogleIcon />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-sans text-xs font-semibold text-maroon-ink">
              4.9 / 5.0 Rating · 2,850+ Google Reviews
            </span>
          </div>

          <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight uppercase sm:text-4xl md:text-5xl lg:text-6xl text-maroon-ink">
            VOICES OF <span className="italic font-normal text-gold-deep">TRUST & HERITAGE.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-sans text-sm font-normal text-maroon-ink/75 sm:text-base">
            Four generations of families celebrating weddings, festivals, and lifetime milestones with Lalitha Jewellers since 1956.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-4 py-1.5 font-sans text-xs font-medium transition-all duration-300 ${
                  activeTab === cat
                    ? "bg-maroon-deep text-ivory shadow-md ring-1 ring-gold"
                    : "bg-ivory/80 text-maroon-ink/75 hover:bg-ivory hover:text-maroon-ink border border-gold/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Infinite Scrolling Reviews Marquee Stream */}
      <div className="relative mt-12 space-y-5 overflow-hidden md:mt-16">
        {/* Row 1 - Left to Right Scroll */}
        <div className="animate-marquee gap-5 px-4">
          {row1Items.map((item, idx) => (
            <ReviewCard key={`r1-${item.id}-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2 - Right to Left Scroll */}
        <div className="animate-marquee-reverse gap-5 px-4">
          {row2Items.map((item, idx) => (
            <ReviewCard key={`r2-${item.id}-${idx}`} item={item} />
          ))}
        </div>

        {/* Soft Left & Right Fade Masks for Smooth Infinite Aesthetic */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-sandstone/80 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-sandstone/80 to-transparent z-10" />
      </div>

      {/* Bottom Action Footer */}
      <div className="relative mt-12 text-center md:mt-16">
        <div className="inline-flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-6 py-2.5 font-sans text-xs font-semibold text-maroon-ink shadow-sm transition-all duration-300 hover:bg-gold/15 hover:border-gold hover:shadow-md sm:text-sm"
          >
            <GoogleIcon />
            <span>Read All 2,850+ Google Reviews</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold-deep" />
          </a>

          <div className="flex items-center gap-2 font-sans text-xs text-maroon-ink/70">
            <ShieldCheck className="h-4 w-4 text-gold-deep" />
            <span>100% BIS Hallmarked · Government Certified Purity</span>
          </div>
        </div>
      </div>
    </section>
  );
}
