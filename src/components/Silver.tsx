import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getSectionImage } from "@/lib/assets-map";
import { Link } from "@tanstack/react-router";
import { Sparkles, Flame, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/** Silver act — the calm after the diamonds; cool metal on warm cloth. */
export function Silver() {
  const ref = useRef<HTMLElement>(null);
  const { settings } = useStoreSettings();
  const silverImgA = getSectionImage("silverRoomA", settings.sectionImages);
  const silverImgB = getSectionImage("silverRoomB", settings.sectionImages);

  const showImages =
    settings.display.showImages &&
    !settings.display.hideImagePanels &&
    (!!silverImgA || !!silverImgB);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      if (showImages) {
        gsap.fromTo(
          ".silver-img-a",
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "power2.inOut",
            scrollTrigger: { trigger: ref.current, start: "top 60%" },
          },
        );
        gsap.fromTo(
          ".silver-img-b",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "power2.inOut",
            scrollTrigger: { trigger: ref.current, start: "top 45%" },
          },
        );
        gsap.fromTo(
          ".silver-y",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      }
      gsap.fromTo(
        ".silver-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 55%" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [showImages]);

  return (
    <section ref={ref} id="silver" className="relative overflow-hidden bg-sandstone grain">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 py-16 sm:py-28 md:px-16 md:py-40">
        {showImages ? (
          <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-12">
            <div className="md:col-span-4 md:pt-24">
              <span className="silver-reveal block font-sans text-[10px] tracking-[0.4em] sm:tracking-[0.5em] text-gold-deep uppercase">
                The Silver Room
              </span>
              <h2 className="silver-reveal mt-4 sm:mt-6 font-serif text-4xl sm:text-5xl font-light leading-[1.05] text-maroon-ink md:text-6xl">
                Silver,
                <br />
                <span className="italic text-gold-brush">Softly.</span>
              </h2>
              <p className="silver-reveal mt-5 sm:mt-8 max-w-xs font-sans text-sm font-light leading-relaxed tracking-wide text-maroon-ink/70">
                A quieter craft — oxidised silver jewellery and hand-engraved articles, cooled in
                the same ateliers that fire our gold.
              </p>
              <span className="silver-reveal gold-hairline mt-7 sm:mt-10 block h-px w-24" />
              <div className="silver-reveal mt-7 sm:mt-10 space-y-2 sm:space-y-4">
                <Link
                  to="/collections"
                  data-cursor="view"
                  className="group flex min-h-[40px] items-center gap-4 py-1 font-sans text-[11px] font-medium tracking-[0.25em] sm:tracking-[0.3em] text-maroon uppercase"
                >
                  <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" />
                  Oxidised Silver Jewellery
                </Link>
                <Link
                  to="/collections"
                  data-cursor="view"
                  className="group flex min-h-[40px] items-center gap-4 py-1 font-sans text-[11px] font-medium tracking-[0.25em] sm:tracking-[0.3em] text-maroon uppercase"
                >
                  <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" />
                  Engraved Silver Articles
                </Link>
              </div>
            </div>

            {silverImgA && (
              <div className="md:col-span-4" data-cursor="explore">
                <div className="silver-img-a overflow-hidden">
                  <img
                    src={silverImgA}
                    alt="Oxidised silver statement necklace with tribal motifs on ivory linen"
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="silver-y aspect-[3/4] w-full scale-110 object-cover"
                  />
                </div>
                <p className="mt-4 font-sans text-[10px] tracking-[0.3em] text-maroon-ink/50 uppercase">
                  Silver Jewellery — Nº 09
                </p>
              </div>
            )}

            {silverImgB && (
              <div className="md:col-span-4 md:pt-40" data-cursor="explore">
                <div className="silver-img-b overflow-hidden">
                  <img
                    src={silverImgB}
                    alt="Hand-engraved silver bowls and ceremonial articles"
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="silver-y aspect-[3/4] w-full scale-110 object-cover"
                  />
                </div>
                <p className="mt-4 font-sans text-[10px] tracking-[0.3em] text-maroon-ink/50 uppercase">
                  Silver Articles — Nº 10
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Minimal Layout when images are disabled */
          <div className="max-w-4xl mx-auto text-center">
            <span className="silver-reveal block font-sans text-[10px] tracking-[0.5em] text-gold-deep uppercase">
              The Silver Room · Since 1956
            </span>
            <h2 className="silver-reveal mt-4 font-serif text-3xl sm:text-5xl font-light text-maroon-ink md:text-6xl">
              Hand-Engraved <span className="italic text-gold-brush">Sterling Silver</span>
            </h2>
            <p className="silver-reveal mt-4 max-w-xl mx-auto font-sans text-sm font-light text-maroon-ink/75">
              925 Sterling Silverware, sacred puja vessels, idols, and antique tribal jewellery
              hand-chased in our heritage atelier.
            </p>

            <div className="silver-reveal mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              <div className="rounded-xl border border-gold/40 bg-ivory/80 p-6">
                <div className="flex items-center gap-3 text-maroon">
                  <Flame className="h-5 w-5 text-gold-deep" />
                  <h4 className="font-serif text-lg font-medium">Ceremonial Puja Articles</h4>
                </div>
                <p className="mt-2 font-sans text-xs text-maroon-ink/70">
                  925 Sterling silver deepams, kalashams, and aarti plates for sacred rituals.
                </p>
              </div>
              <div className="rounded-xl border border-gold/40 bg-ivory/80 p-6">
                <div className="flex items-center gap-3 text-maroon">
                  <Sparkles className="h-5 w-5 text-gold-deep" />
                  <h4 className="font-serif text-lg font-medium">Antique Silver Jewellery</h4>
                </div>
                <p className="mt-2 font-sans text-xs text-maroon-ink/70">
                  Tribal statement necklaces, jhumkas, and cuffs with antique oxidized patina.
                </p>
              </div>
            </div>

            <div className="silver-reveal mt-8 flex justify-center">
              <Link
                to="/silver"
                className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-8 py-3.5 font-sans text-[11px] font-semibold tracking-widest text-ivory uppercase transition-colors hover:bg-transparent hover:text-maroon"
              >
                <span>Explore Silver Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
