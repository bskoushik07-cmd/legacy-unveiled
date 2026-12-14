import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Sparkles,
  Gem,
  ShieldCheck,
  Filter,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getCollectionImage } from "@/lib/assets-map";
import { DEFAULT_COLLECTIONS, CollectionItem } from "@/lib/types";
import { Link } from "@tanstack/react-router";

gsap.registerPlugin(ScrollTrigger);

type Theme = "maroon" | "ivory" | "sandstone";

const THEME_BG: Record<Theme, string> = {
  maroon: "bg-maroon-deep",
  ivory: "bg-ivory",
  sandstone: "bg-sandstone",
};
const THEME_INK: Record<Theme, string> = {
  maroon: "text-ivory",
  ivory: "text-maroon-ink",
  sandstone: "text-maroon-ink",
};

const REVEALS = [
  { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  { from: "circle(0% at 50% 50%)", to: "circle(120% at 50% 50%)" },
  { from: "inset(0% 100% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  { from: "inset(0% 0% 100% 0%)", to: "inset(0% 0% 0% 0%)" },
];

/** Fullscreen pinned scroll-story component for homepage and collections */
export function Collections() {
  const ref = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartY = useRef<number | null>(null);

  const { settings } = useStoreSettings();
  const showImages = settings.display?.showImages !== false;
  const collections =
    settings.collections && settings.collections.length > 0
      ? settings.collections
      : DEFAULT_COLLECTIONS;

  const goToIndex = (targetIndex: number) => {
    if (!ref.current) return;
    const st = timelineRef.current?.scrollTrigger;
    if (st) {
      const total = collections.length;
      const clamped = Math.max(0, Math.min(total - 1, targetIndex));
      const targetScroll = st.start + (clamped / (total - 1)) * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0]?.clientY || null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const endY = e.changedTouches[0]?.clientY || 0;
    const diff = touchStartY.current - endY;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToIndex(activeIndex + 1);
      } else {
        goToIndex(activeIndex - 1);
      }
    }
    touchStartY.current = null;
  };

  const mobileTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".cat-panel");
      const n = panels.length;
      if (n === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "collections-st",
          trigger: ref.current,
          start: "top top",
          end: `+=${n * 95}%`,
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const current = Math.min(n - 1, Math.floor(self.progress * n));
            setActiveIndex(current);
          },
        },
      });

      timelineRef.current = tl;

      panels.forEach((panel, i) => {
        if (i === 0) {
          if (showImages) {
            const img = panel.querySelector(".cat-img");
            if (img) {
              tl.fromTo(img, { scale: 1.25 }, { scale: 1.05, duration: 0.8, ease: "none" }, 0);
            }
          }
          return;
        }

        // Alternating animations across all 10 collections:
        // Animation 1 = Royal Velvet Curtain (Vertical 3D Zoom)
        // Animation 2 = Royal Iris Lens (Circular Aperture & Rotational Drift)
        const isIris = i % 2 === 0;

        const at = (i - 1) * 1 + 0.35;
        const prev = panels[i - 1]!;
        const currImg = panel.querySelector(".cat-img");
        const prevImg = prev.querySelector(".cat-img");
        const reveals = panel.querySelectorAll(".cat-reveal");

        if (isIris) {
          // =========================================================
          // ANIMATION 2: ROYAL IRIS LENS APERTURE & ROTATIONAL DRIFT
          // =========================================================
          if (showImages && prevImg) {
            tl.to(
              prevImg,
              { scale: 1.16, filter: "blur(4px)", duration: 1, ease: "power1.out" },
              at,
            );
          }
          tl.to(prev, { filter: "brightness(0.42)", scale: 0.94, duration: 1, ease: "none" }, at)
            .fromTo(
              panel,
              { clipPath: "circle(0% at 50% 50%)" },
              { clipPath: "circle(135% at 50% 50%)", duration: 1.05, ease: "power2.inOut" },
              at,
            );

          if (showImages && currImg) {
            tl.fromTo(
              currImg,
              { scale: 1.35, rotate: -2 },
              { scale: 1.04, rotate: 0, duration: 1.05, ease: "power1.out" },
              at,
            );
          }

          tl.fromTo(
            reveals,
            { x: -38, y: 0, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: "power2.out" },
            at + 0.38,
          );
        } else {
          // =========================================================
          // ANIMATION 1: ROYAL VELVET CURTAIN & 3D PARALLAX ZOOM
          // =========================================================
          if (showImages && prevImg) {
            tl.to(prevImg, { scale: 1.2, duration: 1, ease: "none" }, at);
          }
          tl.to(prev, { filter: "brightness(0.5)", scale: 0.96, duration: 1, ease: "none" }, at)
            .fromTo(
              panel,
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" },
              at,
            );

          if (showImages && currImg) {
            tl.fromTo(
              currImg,
              { scale: 1.38, yPercent: 8 },
              { scale: 1.04, yPercent: 0, duration: 1, ease: "power2.out" },
              at,
            );
          }

          tl.fromTo(
            reveals,
            { y: 48, x: 0, opacity: 0 },
            { y: 0, x: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power2.out" },
            at + 0.38,
          );
        }
      });

      tl.to({}, { duration: 0.5 });
    });

    return () => mm.revert();
  }, [showImages, collections]);

  const scrollToMobileIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(collections.length - 1, idx));
    setActiveIndex(clamped);
    const track = mobileTrackRef.current;
    if (track) {
      const child = track.children[clamped] as HTMLElement | undefined;
      child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section
      ref={ref}
      id="collections"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative bg-maroon-ink md:h-[100svh] md:overflow-hidden select-none"
    >
      {/* Mobile Native Swipeable Collection Deck (< md) */}
      <div className="md:hidden bg-maroon-deep py-12 text-ivory grain">
        <div className="px-4 flex items-center justify-between gap-3 mb-4">
          <div>
            <span className="font-sans text-[10px] font-semibold tracking-[0.3em] text-gold uppercase">
              Curated Vaults · {String(activeIndex + 1).padStart(2, "0")} / {String(collections.length).padStart(2, "0")}
            </span>
            <h2 className="mt-1 font-serif text-3xl font-light text-ivory">Our Collections</h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToMobileIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous collection"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-maroon-ink/80 text-gold disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToMobileIndex(activeIndex + 1)}
              disabled={activeIndex === collections.length - 1}
              aria-label="Next collection"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-maroon-ink/80 text-gold disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Quick collection pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-4">
          {collections.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => scrollToMobileIndex(idx)}
              className={`shrink-0 min-h-[36px] rounded-full px-3.5 py-1.5 font-sans text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                activeIndex === idx
                  ? "bg-gold text-maroon-ink"
                  : "border border-gold/30 bg-white/5 text-ivory/80"
              }`}
            >
              {String(idx + 1).padStart(2, "0")} · {c.name}
            </button>
          ))}
        </div>

        {/* Horizontal snap track */}
        <div
          ref={mobileTrackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const width = el.clientWidth;
            if (width > 0) {
              const idx = Math.round(el.scrollLeft / (width * 0.88));
              setActiveIndex(Math.max(0, Math.min(collections.length - 1, idx)));
            }
          }}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto no-scrollbar px-4 pb-2"
        >
          {collections.map((c, i) => {
            const catImgSrc = getCollectionImage(c, settings.sectionImages);
            return (
              <article
                key={c.id}
                className={`w-[86vw] max-w-[380px] shrink-0 snap-center overflow-hidden rounded-2xl border border-gold/30 ${THEME_BG[c.theme]} ${THEME_INK[c.theme]} shadow-2xl flex flex-col justify-between`}
              >
                {catImgSrc && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={catImgSrc}
                      alt={c.alt || c.title}
                      loading={i < 2 ? "eager" : "lazy"}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-maroon-ink/85 px-2.5 py-1 font-sans text-[9px] font-bold tracking-widest text-gold uppercase">
                      {String(i + 1).padStart(2, "0")} · {c.name}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {c.subtitle && (
                      <p className="font-sans text-[9.5px] font-semibold tracking-[0.26em] text-gold uppercase">
                        {c.subtitle}
                      </p>
                    )}
                    <h3 className="mt-1.5 font-serif text-2xl font-light leading-snug">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-xs font-light leading-relaxed opacity-85">
                      {c.detail}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-gold/20 pt-3">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-[11px] opacity-80">
                      <span className="font-semibold text-gold">{c.purity}</span>
                      {c.craft && (
                        <>
                          <span className="opacity-40">•</span>
                          <span>{c.craft}</span>
                        </>
                      )}
                    </div>
                    <Link
                      to={c.route || "/collections"}
                      className={`mt-3 inline-flex min-h-[40px] items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.25em] uppercase ${
                        c.theme === "maroon" ? "text-gold" : "text-maroon"
                      }`}
                    >
                      <span>Explore {c.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Desktop Pinned Fullscreen Scroll Stage (>= md) */}
      <div className="hidden md:block relative h-[100svh] overflow-hidden">
      {collections.map((c, i) => {
        const catImgSrc = getCollectionImage(c, settings.sectionImages);
        const hasImg = !!catImgSrc;

        return (
          <article
            key={c.id}
            className={`cat-panel absolute inset-0 ${THEME_BG[c.theme]} ${THEME_INK[c.theme]} grain`}
            style={{
              zIndex: i + 1,
              clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
            }}
          >
            <div
              className={`grid h-full ${
                hasImg
                  ? "grid-cols-1 md:grid-cols-12"
                  : "grid-cols-1 max-w-5xl mx-auto items-center"
              }`}
            >
              {/* Image (Only shown when hasImg is true) */}
              {hasImg && catImgSrc && (
                <div
                  className="relative order-1 h-[42svh] overflow-hidden md:order-2 md:col-span-6 md:h-full lg:col-span-7"
                  data-cursor="explore"
                >
                  <img
                    src={catImgSrc}
                    alt={c.alt || c.title}
                    loading={i < 2 ? "eager" : "lazy"}
                    width={1024}
                    height={1280}
                    className="cat-img h-full w-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 ${
                      c.theme === "maroon"
                        ? "bg-gradient-to-t from-maroon-deep/80 via-transparent to-transparent md:bg-gradient-to-r md:from-maroon-deep/40 md:to-transparent"
                        : "bg-gradient-to-t from-ivory/60 via-transparent to-transparent md:bg-gradient-to-r md:from-ivory/30 md:to-transparent"
                    }`}
                  />
                </div>
              )}

              {/* Rich Copy & Interactive Controls */}
              <div
                className={`relative order-2 flex flex-col justify-between p-6 ${
                  hasImg
                    ? "md:order-1 md:col-span-6 md:p-10 lg:col-span-5 lg:p-14"
                    : "w-full p-8 md:p-16 text-center items-center"
                }`}
              >
                {/* Minimal Top Header */}
                <div className="relative z-10 w-full pt-4 md:pt-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-semibold tracking-[0.25em] text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-sans text-[10px] font-light tracking-[0.3em] opacity-50 uppercase">
                        / {String(collections.length).padStart(2, "0")}
                      </span>
                      <span className="mx-1 h-3 w-px bg-gold/30" />
                      <span className="font-sans text-[10px] font-medium tracking-[0.3em] text-gold uppercase">
                        {c.name}
                      </span>
                    </div>

                    <span className="font-sans text-[10px] font-light tracking-[0.35em] opacity-50 uppercase">
                      Since 1956
                    </span>
                  </div>

                  {/* Clean Gold Hairline Progress */}
                  <div className="relative mt-4 h-px w-full bg-gold/20">
                    <div
                      className="absolute inset-y-0 left-0 bg-gold transition-all duration-500 ease-out"
                      style={{ width: `${((i + 1) / collections.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Minimal Editorial Content */}
                <div className="relative z-10 my-auto py-6">
                  {c.subtitle && (
                    <p className="cat-reveal font-sans text-[10px] font-medium tracking-[0.45em] text-gold uppercase">
                      {c.subtitle}
                    </p>
                  )}

                  <h3 className="cat-reveal mt-3 font-serif text-4xl font-light leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    {c.title}
                  </h3>

                  <p
                    className={`cat-reveal mt-5 font-sans text-xs sm:text-sm font-light leading-relaxed tracking-wide opacity-80 ${
                      hasImg ? "max-w-md" : "max-w-xl mx-auto"
                    }`}
                  >
                    {c.detail}
                  </p>

                  {/* Specs Line */}
                  <div
                    className={`cat-reveal mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-light tracking-widest opacity-75 ${
                      !hasImg ? "justify-center" : ""
                    }`}
                  >
                    <span className="text-gold font-medium">{c.purity}</span>
                    {c.craft && (
                      <>
                        <span className="opacity-40">•</span>
                        <span>{c.craft}</span>
                      </>
                    )}
                  </div>

                  {/* Clean CTA Link */}
                  <div className="cat-reveal mt-10">
                    <Link
                      to={c.route || "/collections"}
                      data-cursor="view"
                      className="group relative inline-flex items-center gap-3 font-sans text-[11px] font-medium tracking-[0.35em] uppercase"
                    >
                      <span className={c.theme === "maroon" ? "text-gold" : "text-maroon"}>
                        Explore {c.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      <span
                        className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                          c.theme === "maroon" ? "bg-gold" : "bg-maroon"
                        }`}
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}

      {/* Floating Swipe Navigation Controls & Counter (kept clear of WhatsApp FAB) */}
      <div className="absolute bottom-8 right-24 z-30 flex items-center gap-3 rounded-full border border-gold/40 bg-maroon-ink/80 px-4 py-2 text-ivory shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => goToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="rounded-full p-1 text-gold transition-colors hover:bg-gold/20 disabled:opacity-25"
          title="Previous Collection (Swipe Up)"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1.5 font-mono text-xs text-gold">
          <span className="font-bold">{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="opacity-40">/</span>
          <span className="opacity-70">{String(collections.length).padStart(2, "0")}</span>
        </div>
        <button
          type="button"
          onClick={() => goToIndex(activeIndex + 1)}
          disabled={activeIndex === collections.length - 1}
          className="rounded-full p-1 text-gold transition-colors hover:bg-gold/20 disabled:opacity-25"
          title="Next Collection (Swipe Down)"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
      </div>
    </section>
  );
}

/** Complete Dynamic Layouts Catalogue for /collections page */
export function CollectionsCatalogue() {
  const { settings } = useStoreSettings();
  const collections =
    settings.collections && settings.collections.length > 0
      ? settings.collections
      : DEFAULT_COLLECTIONS;

  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(collections.map((c) => c.name)))];

  const filtered =
    activeCategory === "all"
      ? collections
      : collections.filter((c) => c.name.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-12 md:px-12 md:py-20">
      {/* Category Filter Pills (single-row swipe on phones) */}
      <div className="mb-8 sm:mb-14 flex flex-nowrap sm:flex-wrap items-center sm:justify-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 min-h-[40px] rounded-full px-4 sm:px-5 py-2 font-sans text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
              activeCategory.toLowerCase() === cat.toLowerCase()
                ? "bg-maroon text-ivory shadow-md sm:scale-105"
                : "border border-gold/30 bg-white/80 text-maroon-ink/75 hover:border-gold hover:text-maroon"
            }`}
          >
            {cat === "all" ? "All Masterpieces" : cat}
          </button>
        ))}
      </div>

      {/* Dynamic Layouts Grid & Stream */}
      <div className="space-y-8 sm:space-y-12 md:space-y-16">
        {filtered.map((item, idx) => {
          const imgSrc = getCollectionImage(item, settings.sectionImages);
          const layout = item.layoutType || "standard";

          // 1. FEATURED WIDE BANNER LAYOUT
          if (layout === "featured-wide") {
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-gold/40 bg-maroon-deep text-ivory shadow-2xl transition-all duration-500 hover:shadow-gold/10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="flex flex-col justify-center p-5 sm:p-8 md:p-14 lg:col-span-6">
                    {item.badge && (
                      <span className="w-fit rounded-full bg-gold/20 px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-gold uppercase">
                        {item.badge}
                      </span>
                    )}
                    <span className="mt-3 font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
                      {item.subtitle}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 font-sans text-sm font-light leading-relaxed text-ivory/80">
                      {item.detail}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-gold/20 pt-6 font-sans text-xs text-gold">
                      <span>{item.purity}</span>
                      <span className="opacity-40">•</span>
                      <span>{item.craft}</span>
                      <span className="opacity-40">•</span>
                      <span className="text-ivory/70">{item.pieceCount}</span>
                    </div>

                    <div className="mt-8">
                      <Link
                        to={item.route || "/collections"}
                        className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-7 py-3 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase transition-all hover:bg-transparent hover:text-gold"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {imgSrc && (
                    <div className="relative min-h-[240px] sm:min-h-[350px] lg:col-span-6">
                      <img
                        src={imgSrc}
                        alt={item.alt || item.title}
                        className="h-full w-full object-cover"
                        loading={idx < 2 ? "eager" : "lazy"}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-maroon-deep lg:to-transparent" />
                    </div>
                  )}
                </div>
              </div>
            );
          }

          // 2. ATELIER SPOTLIGHT (Deep Obsidian Maroon Frame with Radiant Gold Halo)
          if (layout === "atelier-spotlight") {
            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-maroon-deep via-black/90 to-maroon-deep p-5 text-ivory shadow-xl sm:p-12"
              >
                <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    {imgSrc && (
                      <div className="relative mx-auto aspect-square max-w-[320px] overflow-hidden rounded-2xl border border-gold/40 bg-black/40 p-2 shadow-2xl">
                        <img
                          src={imgSrc}
                          alt={item.alt || item.title}
                          className="h-full w-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gold/30" />
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-7">
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-5 w-5 text-gold" />
                      <span className="font-sans text-[10px] font-bold tracking-[0.4em] text-gold uppercase">
                        {item.badge || "Atelier Masterwork"}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-3xl font-light text-ivory sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs font-semibold text-gold-brush uppercase tracking-widest">
                      {item.subtitle}
                    </p>
                    <p className="mt-4 font-sans text-sm font-light leading-relaxed text-ivory/75">
                      {item.detail}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 font-sans text-xs text-ivory/80">
                      <span className="rounded-md bg-gold/15 px-2.5 py-1 text-gold font-semibold">
                        {item.purity}
                      </span>
                      <span>{item.craft}</span>
                      <span>•</span>
                      <span>{item.pieceCount}</span>
                    </div>

                    <div className="mt-8">
                      <Link
                        to={item.route || "/collections"}
                        className="inline-flex items-center gap-2 rounded-full border border-gold px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-gold uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          // 3. SPLIT REVERSED (Image Left, Text Right)
          if (layout === "split-reversed") {
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-md transition-all hover:shadow-xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {imgSrc && (
                    <div className="relative min-h-[240px] sm:min-h-[300px] overflow-hidden md:col-span-6">
                      <img
                        src={imgSrc}
                        alt={item.alt || item.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  )}
                  <div
                    className={`flex flex-col justify-center p-5 sm:p-8 md:p-12 ${
                      imgSrc ? "md:col-span-6" : "md:col-span-12"
                    }`}
                  >
                    {item.badge && (
                      <span className="w-fit rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                        {item.badge}
                      </span>
                    )}
                    <span className="mt-2 font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                      {item.subtitle}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 font-sans text-xs sm:text-sm font-light leading-relaxed text-maroon-ink/80">
                      {item.detail}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-gold/20 pt-4 font-sans text-xs text-maroon-ink/70">
                      <span className="font-semibold text-gold-deep">{item.purity}</span>
                      <span>•</span>
                      <span>{item.craft}</span>
                      <span>•</span>
                      <span>{item.pieceCount}</span>
                    </div>

                    <div className="mt-6">
                      <Link
                        to={item.route || "/collections"}
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-widest text-maroon uppercase hover:text-gold-deep"
                      >
                        <span>Explore Pieces</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          // 4. MINIMAL CARD
          if (layout === "minimal-card") {
            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-md"
              >
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  {imgSrc && (
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-sandstone sm:col-span-4">
                      <img
                        src={imgSrc}
                        alt={item.alt || item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className={imgSrc ? "sm:col-span-8" : "sm:col-span-12"}>
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[10px] font-bold text-gold-deep uppercase tracking-wider">
                        {item.name}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-sandstone px-2.5 py-0.5 font-sans text-[9px] font-semibold text-maroon uppercase">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1 font-serif text-2xl font-light text-maroon">
                      {item.title}
                    </h4>
                    <p className="mt-2 font-sans text-xs font-light text-maroon-ink/75">
                      {item.detail}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-gold/20 pt-3">
                      <span className="font-sans text-xs font-semibold text-gold-deep">
                        {item.purity}
                      </span>
                      <Link
                        to={item.route || "/collections"}
                        className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-maroon hover:text-gold"
                      >
                        <span>View</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          // 5. STANDARD LUXURY CARD (Default)
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-md transition-all hover:shadow-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div
                  className={`flex flex-col justify-center p-5 sm:p-8 md:p-12 ${
                    imgSrc ? "md:col-span-6" : "md:col-span-12"
                  }`}
                >
                  {item.badge && (
                    <span className="w-fit rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                      {item.badge}
                    </span>
                  )}
                  <span className="mt-2 font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                    {item.subtitle}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 font-sans text-xs sm:text-sm font-light leading-relaxed text-maroon-ink/80">
                    {item.detail}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-gold/20 pt-4 font-sans text-xs text-maroon-ink/70">
                    <span className="font-semibold text-gold-deep">{item.purity}</span>
                    <span>•</span>
                    <span>{item.craft}</span>
                    <span>•</span>
                    <span>{item.pieceCount}</span>
                  </div>

                  <div className="mt-6">
                    <Link
                      to={item.route || "/collections"}
                      className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-widest text-maroon uppercase hover:text-gold-deep"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {imgSrc && (
                  <div className="relative min-h-[300px] overflow-hidden md:col-span-6">
                    <img
                      src={imgSrc}
                      alt={item.alt || item.title}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
