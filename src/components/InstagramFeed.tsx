import { useEffect, useRef, useState } from "react";
import {
  getInstagramFeedServerFn,
  LiveInstagramPost,
  InstagramFeedResponse,
} from "@/lib/instagram-server";
import {
  Instagram,
  Play,
  Layers,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";

/**
 * Format relative date (e.g., "2d ago", "1w ago", "Sep 2")
 */
function formatRelativeTime(dateStr?: string): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    return d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  } catch {
    return "";
  }
}

export function InstagramFeed() {
  const [data, setData] = useState<InstagramFeedResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadFeed() {
      try {
        setIsLoading(true);
        const res = await getInstagramFeedServerFn();
        if (isMounted) {
          setData(res);
        }
      } catch (err) {
        console.warn("[InstagramFeed] Failed to load server feed:", err);
        if (isMounted) {
          setData({
            success: false,
            isConfigured: false,
            items: [],
            handle: "@lalithajewellerymart",
            profileUrl: "https://www.instagram.com/lalithajewellerymart/",
          });
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadFeed();
    return () => {
      isMounted = false;
    };
  }, []);

  const handle = data?.handle || "@lalithajewellerymart";
  const profileUrl = data?.profileUrl || "https://www.instagram.com/lalithajewellerymart/";
  const items = data?.items || [];
  const hasPosts = items.length > 0;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).clientWidth + 20
      : 300;
    const scrollAmount = direction === "left" ? -cardWidth * 2 : cardWidth * 2;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#FAF7F2] py-16 md:py-28 text-maroon-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - Brand Typography & Palette */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-deep uppercase">
            <Instagram className="h-3.5 w-3.5 text-gold-deep" />
            <span>{handle}</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight uppercase sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-maroon-ink">EVERY PIXEL </span>
            <span className="text-gold-deep">TELLS A STORY.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-sans text-xs sm:text-sm md:text-base font-light leading-relaxed text-maroon-ink/75">
            Daily new arrivals and gold and silver rate updates, to the artistry behind our gold, and the stories of our heritage and customers — follow along on Instagram.
          </p>
        </div>

        {/* Carousel Container with Desktop Arrow Navigation */}
        <div className="relative mt-10 md:mt-16">
          {hasPosts && !isLoading && (
            <p className="md:hidden mb-3 text-center font-sans text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              ← Swipe posts to explore →
            </p>
          )}
          {/* Left Navigation Arrow */}
          {hasPosts && (
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll Instagram posts left"
              className="absolute -left-3 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white/95 p-3 text-maroon shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-maroon-ink hover:scale-105 active:scale-95 md:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Right Navigation Arrow */}
          {hasPosts && (
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll Instagram posts right"
              className="absolute -right-3 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white/95 p-3 text-maroon shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-maroon-ink hover:scale-105 active:scale-95 md:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* 1. Loading Skeleton State */}
          {isLoading && (
            <div className="flex gap-4 sm:gap-5 overflow-hidden py-2 px-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-[75vw] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] shrink-0 aspect-[4/5] rounded-2xl sm:rounded-3xl border border-gold/20 bg-sandstone/40 animate-pulse"
                />
              ))}
            </div>
          )}

          {/* 2. Active Live Feed Carousel */}
          {!isLoading && hasPosts && (
            <div
              ref={scrollRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth overscroll-x-contain snap-x snap-mandatory py-2 px-1 no-scrollbar focus:outline-none"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {items.map((post) => (
                <a
                  key={post.id}
                  href={post.permalink || profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-[75vw] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] shrink-0 snap-start aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/30 bg-maroon-deep shadow-md transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:border-gold select-none"
                >
                  {/* Post Image */}
                  <img
                    src={post.mediaUrl}
                    alt={post.caption || "Instagram Post"}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Top Left Media Type Badge */}
                  <div className="absolute left-3 top-3 z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-sans text-[10px] font-medium text-ivory backdrop-blur-md shadow-sm">
                      {post.mediaType === "VIDEO" ? (
                        <>
                          <Play className="h-2.5 w-2.5 fill-gold text-gold" />
                          <span>Reel</span>
                        </>
                      ) : post.mediaType === "CAROUSEL_ALBUM" ? (
                        <>
                          <Layers className="h-2.5 w-2.5 text-gold" />
                          <span>Album</span>
                        </>
                      ) : (
                        <>
                          <Instagram className="h-2.5 w-2.5 text-gold" />
                          <span>Post</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Top Right Instagram Icon */}
                  <div className="absolute right-3 top-3 z-10 opacity-75 transition-opacity group-hover:opacity-100">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md">
                      <Instagram className="h-3.5 w-3.5 text-ivory" />
                    </div>
                  </div>

                  {/* Bottom Gradient Scrim & Caption */}
                  <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 text-ivory">
                    {post.caption && (
                      <p className="line-clamp-2 font-serif text-xs font-light leading-snug text-ivory">
                        {post.caption}
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between font-sans text-[10px] text-ivory/70">
                      <span className="text-gold font-medium">
                        {formatRelativeTime(post.timestamp)}
                      </span>
                      <span className="flex items-center gap-1 text-ivory/80 group-hover:text-gold transition-colors">
                        <span>View on Instagram</span>
                        <ExternalLink className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </div>

                  {/* Hover Center Instagram Glassmorphism Badge */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/25 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <Instagram className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}

          {/* 3. Graceful Empty / Unconfigured State */}
          {!isLoading && !hasPosts && (
            <div className="mx-auto max-w-2xl rounded-3xl border border-gold/40 bg-white/80 p-8 text-center shadow-md backdrop-blur-sm sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-lg">
                <Instagram className="h-8 w-8 text-white" />
              </div>

              <span className="mt-4 inline-block font-sans text-[11px] font-semibold tracking-widest text-gold-deep uppercase">
                ✦ Official Instagram Atelier
              </span>

              <h3 className="mt-2 font-serif text-2xl font-light text-maroon sm:text-3xl">
                Experience Our Heritage on Instagram
              </h3>

              <p className="mx-auto mt-2 max-w-lg font-sans text-xs font-light text-maroon-ink/75 sm:text-sm">
                Follow <span className="font-semibold text-maroon">{handle}</span> to discover our
                latest high-jewellery collections, real-time bullion updates, and mastercraft videos.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-7 py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow-md transition-all duration-300 hover:bg-maroon-deep hover:shadow-lg"
                >
                  <Instagram className="h-4 w-4 text-gold" />
                  <span>Connect on Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer Link / Button */}
        <div className="mt-12 text-center md:mt-16">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-white/80 px-6 py-3 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-gold hover:text-maroon-ink hover:shadow-md sm:text-sm"
          >
            <Instagram className="h-4 w-4 text-gold-deep transition-colors group-hover:text-maroon-ink" />
            <span>Follow us on Instagram</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
