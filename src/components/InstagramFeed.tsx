import { useState } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getInstagramMediaImage } from "@/lib/assets-map";
import { InstagramMediaItem } from "@/lib/types";
import {
  Play,
  Heart,
  MessageCircle,
  ExternalLink,
  Volume2,
  X,
  Sparkles,
  Film,
  Image as ImageIcon,
  CheckCircle2,
  Share2,
  Bookmark,
} from "lucide-react";

export function InstagramFeed() {
  const { settings } = useStoreSettings();
  const instagram = settings.instagram;

  // If explicitly disabled in admin, do not render
  if (instagram && instagram.enabled === false) {
    return null;
  }

  const handle = instagram?.handle || "@lalithajewelleryofficial";
  const profileUrl = instagram?.profileUrl || "https://www.instagram.com/lalithajewelleryofficial/";
  const followersCount = instagram?.followersCount || "485K+";
  const postsCount = instagram?.postsCount || "1,420";
  const items: InstagramMediaItem[] = instagram?.items || [];

  const [activeTab, setActiveTab] = useState<"all" | "reel" | "post">("all");
  const [selectedItem, setSelectedItem] = useState<InstagramMediaItem | null>(null);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const filteredItems = items.filter((item) => {
    if (activeTab === "all") return true;
    return item.type === activeTab;
  });

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] py-24 text-maroon-ink">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-gold/15 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-maroon/10 to-transparent blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-gradient-to-tr from-[#f09433] to-[#bc1888] animate-pulse" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                ✦ Official Instagram Studio
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl md:text-5xl">
              The Lalitha <span className="italic text-gold-brush">Visual Journal</span>
            </h2>
            <p className="mt-2 max-w-xl font-sans text-xs font-light leading-relaxed text-maroon-ink/75 sm:text-sm">
              Explore trending atelier reels, master goldsmithing repoussé behind-the-scenes, and
              curated bridal couture highlights directly from our studio.
            </p>
          </div>

          {/* Instagram Profile Card & Follow CTA */}
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-gold/30 bg-white/90 p-4 shadow-sm backdrop-blur-md">
            <div className="flex items-center gap-3">
              {/* Instagram Gradient Ring Logo */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2.5px] shadow-md">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                  <svg className="h-6 w-6 fill-[#dc2743]" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-sans text-xs font-bold text-maroon-ink">{handle}</span>
                  <CheckCircle2 className="h-3.5 w-3.5 fill-[#0095F6] text-white" />
                </div>
                <div className="flex items-center gap-2 font-sans text-[11px] text-maroon-ink/65">
                  <span className="font-semibold text-maroon">{followersCount}</span> followers
                  <span>•</span>
                  <span>{postsCount}</span> posts
                </div>
              </div>
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] px-4 py-2 font-sans text-[11px] font-semibold tracking-wider text-white shadow-md transition-transform hover:scale-105"
            >
              <span>Follow</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Content Filters Tab */}
        <div className="mt-8 flex items-center gap-2 border-b border-gold/20 pb-4">
          <button
            onClick={() => setActiveTab("all")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-wider transition-all ${
              activeTab === "all"
                ? "bg-maroon text-ivory shadow-md"
                : "border border-gold/30 bg-white/60 text-maroon-ink hover:bg-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>All Content ({items.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("reel")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-wider transition-all ${
              activeTab === "reel"
                ? "bg-maroon text-ivory shadow-md"
                : "border border-gold/30 bg-white/60 text-maroon-ink hover:bg-white"
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Reels & Videos ({items.filter((i) => i.type === "reel").length})</span>
          </button>

          <button
            onClick={() => setActiveTab("post")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-wider transition-all ${
              activeTab === "post"
                ? "bg-maroon text-ivory shadow-md"
                : "border border-gold/30 bg-white/60 text-maroon-ink hover:bg-white"
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Posts & Stills ({items.filter((i) => i.type === "post").length})</span>
          </button>
        </div>

        {/* Dynamic Grid: Reels & Posts */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {filteredItems.map((item) => {
            const imgSrc = getInstagramMediaImage(item.mediaUrl);
            const isLiked = likedMap[item.id] || false;
            const isReel = item.type === "reel";

            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gold/30 bg-maroon-deep shadow-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-2xl aspect-[4/5]"
              >
                {/* Image Background */}
                <img
                  src={imgSrc}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Top Badge: Reel or Post indicator */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                  {isReel ? (
                    <>
                      <Film className="h-3 w-3 text-gold" />
                      <span>{item.viewsOrLikes}</span>
                    </>
                  ) : (
                    <>
                      <Heart className="h-3 w-3 text-pink-400" />
                      <span>{item.viewsOrLikes}</span>
                    </>
                  )}
                </div>

                {/* Center Play Icon for Reels */}
                {isReel && (
                  <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-125">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md border border-white/30 shadow-lg group-hover:bg-[#dc2743] group-hover:border-transparent">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Bottom Dark Gradient Overlay on Hover */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-8 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="block font-serif text-xs font-medium text-gold line-clamp-1">
                    {item.title}
                  </span>
                  <p className="mt-1 font-sans text-[10px] text-white/80 line-clamp-2 leading-snug">
                    {item.caption}
                  </p>

                  <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-1.5 text-[10px]">
                    <span className="font-sans text-gold-deep">{item.tag || "Fine Jewellery"}</span>
                    <span className="text-[9px] uppercase tracking-wider text-white/70">
                      View details ↗
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Instagram Direct Follow Callout */}
        <div className="mt-12 text-center">
          <p className="font-sans text-xs font-light text-maroon-ink/70">
            Tagged by royalty, brides, and jewellery connoisseurs worldwide with{" "}
            <span className="font-semibold text-maroon">#LalithaJewellers</span> &{" "}
            <span className="font-semibold text-maroon">#HouseOfLalitha</span>.
          </p>
          <div className="mt-4 inline-flex items-center gap-3">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-8 py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow-md transition-all hover:bg-gold hover:text-maroon-ink"
            >
              <span>Explore Official @lalithajewelleryofficial Feed</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Reel & Post Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-2xl md:flex-row"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Media Column */}
            <div className="relative flex aspect-square items-center justify-center bg-black md:aspect-auto md:w-1/2">
              <img
                src={getInstagramMediaImage(selectedItem.mediaUrl)}
                alt={selectedItem.title}
                className="h-full w-full object-cover"
              />

              {/* Reel Simulated Player Overlay */}
              {selectedItem.type === "reel" && (
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-transparent to-black/40 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/50 px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-gold uppercase backdrop-blur-md">
                      🎬 REEL PREVIEW
                    </span>
                    <span className="flex items-center gap-1 font-sans text-xs text-white/80">
                      <Volume2 className="h-3.5 w-3.5" /> Audio On
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-2xl ring-4 ring-white/30 animate-pulse">
                      <Play className="h-8 w-8 fill-current ml-1" />
                    </div>
                    <span className="mt-3 font-sans text-xs font-semibold text-white shadow-sm">
                      {selectedItem.viewsOrLikes}
                    </span>
                  </div>

                  {selectedItem.audioTrack && (
                    <div className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 font-sans text-[11px] text-white/90 backdrop-blur-md">
                      <span className="text-gold">♫</span>
                      <span className="truncate">{selectedItem.audioTrack}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Information Column */}
            <div className="flex flex-1 flex-col justify-between p-6 md:p-8 bg-ivory">
              <div>
                {/* Account Info Header */}
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px]">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-serif text-xs font-bold text-maroon">
                        L
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-sans text-xs font-bold text-maroon-ink">
                          lalithajewelleryofficial
                        </span>
                        <CheckCircle2 className="h-3.5 w-3.5 fill-[#0095F6] text-white" />
                      </div>
                      <span className="font-sans text-[10px] text-maroon-ink/60">
                        Heritage Flagship Atelier • Chennai
                      </span>
                    </div>
                  </div>

                  <span className="rounded-full bg-sandstone px-2.5 py-0.5 font-sans text-[10px] font-semibold text-maroon-ink/75 uppercase">
                    {selectedItem.type === "reel" ? "Reel" : "Post"}
                  </span>
                </div>

                {/* Title & Caption */}
                <div className="mt-6 space-y-3">
                  <h3 className="font-serif text-2xl font-light text-maroon">
                    {selectedItem.title}
                  </h3>
                  <div className="max-h-48 overflow-y-auto pr-2">
                    <p className="font-sans text-xs font-light leading-relaxed text-maroon-ink/80 whitespace-pre-line">
                      {selectedItem.caption}
                    </p>
                  </div>
                </div>

                {/* Social engagement action bar */}
                <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={(e) => toggleLike(selectedItem.id, e)}
                      className="flex items-center gap-1.5 font-sans text-xs font-semibold transition-transform hover:scale-110"
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          likedMap[selectedItem.id]
                            ? "fill-[#dc2743] text-[#dc2743]"
                            : "text-maroon-ink"
                        }`}
                      />
                      <span>{likedMap[selectedItem.id] ? "Liked" : selectedItem.viewsOrLikes}</span>
                    </button>
                    <div className="flex items-center gap-1.5 font-sans text-xs text-maroon-ink/70">
                      <MessageCircle className="h-5 w-5" />
                      <span>Comments</span>
                    </div>
                    <Share2 className="h-4 w-4 text-maroon-ink/70 cursor-pointer hover:text-maroon" />
                  </div>
                  <Bookmark className="h-4 w-4 text-maroon-ink/70 cursor-pointer hover:text-maroon" />
                </div>
              </div>

              {/* Bottom CTA to open on Instagram */}
              <div className="mt-8 border-t border-gold/20 pt-4">
                <a
                  href={selectedItem.postUrl || profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] py-3 font-sans text-xs font-semibold tracking-wider text-white uppercase shadow-md transition-all hover:opacity-95"
                >
                  <span>View Original on Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
