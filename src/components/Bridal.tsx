import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { GoldButton } from "./Magnetic";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getSectionImage } from "@/lib/assets-map";

gsap.registerPlugin(ScrollTrigger);

/** Bridal signature act — editorial split that surrenders to maroon. */
export function Bridal() {
  const ref = useRef<HTMLElement>(null);
  const { settings } = useStoreSettings();
  const bridalImgSrc = getSectionImage("bridalEditorial", settings.sectionImages);
  const showImages =
    settings.display.showImages && !settings.display.hideImagePanels && !!bridalImgSrc;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      /* ivory -> maroon wash */
      gsap.fromTo(
        ".bridal-wash",
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 70%", end: "top -20%", scrub: 0.6 },
        },
      );

      /* image drifts + expands if shown */
      if (showImages) {
        gsap.fromTo(
          ".bridal-img",
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.18,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      }

      /* typography word reveal */
      gsap.fromTo(
        ".bridal-word",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 55%" },
        },
      );

      gsap.fromTo(
        ".bridal-frame",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 45%" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [showImages]);

  return (
    <section ref={ref} id="bridal" className="relative overflow-hidden bg-ivory grain">
      <div className="bridal-wash absolute inset-0 bg-maroon" />

      {/* floating gold dust */}
      <div aria-hidden className="absolute inset-0 z-10">
        {[
          { l: "18%", t: "30%", d: "0s" },
          { l: "32%", t: "65%", d: "2s" },
          { l: "55%", t: "22%", d: "4s" },
          { l: "70%", t: "58%", d: "1s" },
          { l: "84%", t: "36%", d: "3s" },
          { l: "44%", t: "78%", d: "5s" },
        ].map((p, i) => (
          <span
            key={i}
            className="animate-gold-dust absolute h-1 w-1 rounded-full bg-gold"
            style={{ left: p.l, top: p.t, animationDelay: p.d }}
          />
        ))}
      </div>

      <div
        className={`relative z-20 grid min-h-[100svh] items-center gap-10 px-8 py-24 ${
          showImages
            ? "grid-cols-1 md:grid-cols-2 md:px-16 lg:px-24"
            : "max-w-4xl mx-auto text-center"
        }`}
      >
        {/* Left Copy Block */}
        <div className={`relative ${showImages ? "order-2 md:order-1" : "w-full"}`}>
          <div className="relative z-10">
            <span
              className={`bridal-frame gold-hairline block h-px w-28 origin-left ${
                !showImages ? "mx-auto" : ""
              }`}
            />
            <span className="mt-4 block font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
              ✦ BESPOKE BRIDAL ATELIER
            </span>

            <h2 className="mt-6 font-serif text-[11vw] font-light leading-[1.02] text-ivory md:text-[4.6vw]">
              <span className="block overflow-hidden">
                <span className="bridal-word inline-block">FOR&nbsp;THE</span>
              </span>
              <span className="block overflow-hidden">
                <span className="bridal-word inline-block">MOMENTS</span>
              </span>
              <span className="block overflow-hidden">
                <span className="bridal-word inline-block">THAT&nbsp;BECOME</span>
              </span>
              <span className="block overflow-hidden">
                <span className="bridal-word inline-block italic text-gold-brush">LEGACY</span>
              </span>
            </h2>

            <p
              className={`mt-6 font-sans text-sm font-light leading-relaxed tracking-wide text-ivory/80 ${
                showImages ? "max-w-md" : "max-w-xl mx-auto"
              }`}
            >
              The Bridal Kundan atelier — where a wedding set is begun months before the ceremony,
              and finished only when it is worthy of being inherited for generations.
            </p>

            {/* Specs Row */}
            <div
              className={`mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-gold/20 py-4 font-sans text-[11px] font-medium tracking-widest text-gold/90 ${
                !showImages ? "justify-center" : ""
              }`}
            >
              <span>22K PURE GOLD</span>
              <span className="text-gold/40">•</span>
              <span>UNCUT NATURAL POLKI</span>
              <span className="text-gold/40">•</span>
              <span>240+ HOURS CRAFT</span>
            </div>

            <div className={`mt-8 ${!showImages ? "flex justify-center" : ""}`}>
              <Link to="/collections">
                <GoldButton tone="dark">Discover Bridal Collections</GoldButton>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Photo Block (Only if showImages is true) */}
        {showImages && bridalImgSrc && (
          <div className="order-1 md:order-2" data-cursor="explore">
            <div className="relative overflow-hidden">
              <img
                src={bridalImgSrc}
                alt="Bride in profile wearing the Legacy Kundan bridal set against royal maroon"
                loading="lazy"
                width={1280}
                height={1600}
                className="bridal-img aspect-[4/5] w-full object-cover"
              />
              <span className="absolute inset-4 border border-gold/40" aria-hidden />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
