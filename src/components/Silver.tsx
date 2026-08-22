import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import silverJewellery from "@/assets/silver-jewellery.jpg";
import silverArticles from "@/assets/silver-articles.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/** Silver act — the calm after the diamonds; cool metal on warm cloth. */
export function Silver() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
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
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      );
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
  }, []);

  return (
    <section ref={ref} id="silver" className="relative overflow-hidden bg-sandstone grain">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 px-8 py-28 md:grid-cols-12 md:px-16 md:py-40">
        <div className="md:col-span-4 md:pt-24">
          <span className="silver-reveal block font-sans text-[10px] tracking-[0.5em] text-gold-deep uppercase">
            The Silver Room
          </span>
          <h2 className="silver-reveal mt-6 font-serif text-5xl font-light leading-[1.05] text-maroon-ink md:text-6xl">
            Silver,
            <br />
            <span className="italic text-gold-brush">Softly.</span>
          </h2>
          <p className="silver-reveal mt-8 max-w-xs font-sans text-sm font-light leading-relaxed tracking-wide text-maroon-ink/70">
            A quieter craft — oxidised silver jewellery and hand-engraved articles,
            cooled in the same ateliers that fire our gold.
          </p>
          <span className="silver-reveal gold-hairline mt-10 block h-px w-24" />
          <div className="silver-reveal mt-10 space-y-4">
            {["Oxidised Silver Jewellery", "Engraved Silver Articles"].map((t) => (
              <button
                key={t}
                data-cursor="view"
                className="group flex items-center gap-4 font-sans text-[11px] font-medium tracking-[0.3em] text-maroon uppercase"
              >
                <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" />
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4" data-cursor="explore">
          <div className="silver-img-a overflow-hidden">
            <img
              src={silverJewellery}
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

        <div className="md:col-span-4 md:pt-40" data-cursor="explore">
          <div className="silver-img-b overflow-hidden">
            <img
              src={silverArticles}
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
      </div>
    </section>
  );
}
