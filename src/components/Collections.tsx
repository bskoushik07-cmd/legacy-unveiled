import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import bridalKundan from "@/assets/bridal-kundan.jpg";
import nakas from "@/assets/nakas.jpg";
import italian from "@/assets/italian.jpg";
import contemporary from "@/assets/contemporary.jpg";
import fusion from "@/assets/fusion.jpg";
import mens from "@/assets/mens.jpg";
import kids from "@/assets/kids.jpg";
import diamond from "@/assets/diamond.jpg";
import silverArticles from "@/assets/silver-articles.jpg";
import silverJewellery from "@/assets/silver-jewellery.jpg";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

type Theme = "maroon" | "ivory" | "sandstone";

const CATEGORIES: {
  name: string;
  title: string;
  detail: string;
  image: string;
  alt: string;
  theme: Theme;
}[] = [
  { name: "Bridal Kundan", title: "The Bridal Kundan", detail: "Uncut polki foiled in pure gold — jewellery made for the day that becomes history.", image: bridalKundan, alt: "Complete bridal Kundan polki set on a burgundy velvet bust", theme: "maroon" },
  { name: "Nakas", title: "Temple Nakas", detail: "Goddesses, peacocks and paisleys — carved by hands that learned from temple walls.", image: nakas, alt: "Antique Nakas temple necklace with carved deity motifs", theme: "sandstone" },
  { name: "Italian", title: "Italian Gold", detail: "Fluid chains and woven links — Milanese lightness, finished with a Koushik hand.", image: italian, alt: "Woven Italian gold chain on ivory marble", theme: "ivory" },
  { name: "Contemporary", title: "Featherweight", detail: "Gold for every day — slim hoops, fine chains, and forms that move as you do.", image: contemporary, alt: "Lightweight gold hoops and pendant on a ceramic dish", theme: "sandstone" },
  { name: "Fusion", title: "Fusion Forms", detail: "Geometry meets heritage — sculptural gold where two worlds quietly agree.", image: fusion, alt: "Sculptural fusion gold cuff and asymmetric earrings on linen", theme: "ivory" },
  { name: "Men's", title: "For Him", detail: "Signet rings, weighty links and quiet chains — inheritance, worn daily.", image: mens, alt: "Men's gold link bracelet and onyx signet ring on slate", theme: "maroon" },
  { name: "Kids", title: "Little Heirlooms", detail: "First bangles and tiny charms — the beginning of someone's own 1956.", image: kids, alt: "Delicate children's gold bangle with charms on ivory silk", theme: "ivory" },
  { name: "Diamond", title: "The Diamonds", detail: "Cut for light, set for eternity — solitaires that hold a room still.", image: diamond, alt: "Diamond solitaire ring catching a beam of light on maroon", theme: "maroon" },
  { name: "Silver Articles", title: "Silver Objects", detail: "Bowls, vases and ceremonial pieces — engraving as an act of devotion.", image: silverArticles, alt: "Engraved handcrafted silver bowls and vases", theme: "sandstone" },
  { name: "Silver Jewellery", title: "Oxidised Silver", detail: "Cool metal, warm memory — tribal motifs softened into modern ritual.", image: silverJewellery, alt: "Oxidised silver statement necklace and earrings on linen", theme: "ivory" },
];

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

/* Rotating reveal masks — never the same entrance twice in a row */
const REVEALS = [
  { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" }, // curtain up
  { from: "circle(0% at 50% 50%)", to: "circle(120% at 50% 50%)" }, // circular
  { from: "inset(0% 100% 0% 0%)", to: "inset(0% 0% 0% 0%)" }, // from left
  { from: "inset(0% 0% 0% 100%)", to: "inset(0% 0% 0% 0%)" }, // from right
];

export function Collections() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".cat-panel");
      const n = panels.length;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: `+=${n * 90}%`,
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      panels.forEach((panel, i) => {
        if (i === 0) {
          /* First panel settles in */
          tl.fromTo(
            panel.querySelector(".cat-img"),
            { scale: 1.2 },
            { scale: 1.05, duration: 0.8, ease: "none" },
            0,
          );
          return;
        }
        const reveal = REVEALS[i % REVEALS.length]!;
        const at = (i - 1) * 1 + 0.35;
        const prev = panels[i - 1]!;

        /* Current image zooms + clips away as the next emerges beneath */
        tl.to(prev.querySelector(".cat-img"), { scale: 1.18, duration: 1, ease: "none" }, at)
          .to(prev, { filter: "brightness(0.55)", duration: 1, ease: "none" }, at)
          .fromTo(panel, { clipPath: reveal.from }, { clipPath: reveal.to, duration: 1, ease: "power1.inOut" }, at)
          .fromTo(panel.querySelector(".cat-img"), { scale: 1.25 }, { scale: 1.05, duration: 1, ease: "none" }, at)
          .fromTo(
            panel.querySelectorAll(".cat-reveal"),
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power2.out" },
            at + 0.45,
          )
          .fromTo(
            panel.querySelector(".cat-num"),
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.5 },
            at + 0.5,
          );
      });

      /* final settle */
      tl.to({}, { duration: 0.5 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="collections" className="relative h-[100svh] overflow-hidden bg-maroon-ink">
      {CATEGORIES.map((c, i) => (
        <article
          key={c.name}
          className={`cat-panel absolute inset-0 ${THEME_BG[c.theme]} ${THEME_INK[c.theme]} grain`}
          style={{
            zIndex: i + 1,
            clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          }}
        >
          <div className="grid h-full grid-cols-1 md:grid-cols-2">
            {/* Image */}
            <div className="relative order-1 h-[46svh] overflow-hidden md:h-full" data-cursor="explore">
              <img
                src={c.image}
                alt={c.alt}
                loading={i < 2 ? "eager" : "lazy"}
                width={1024}
                height={1280}
                className="cat-img h-full w-full object-cover"
              />
              <div
                className={`absolute inset-0 ${
                  c.theme === "maroon"
                    ? "bg-gradient-to-r from-transparent to-maroon-deep/30"
                    : "bg-gradient-to-r from-transparent to-ivory/10"
                }`}
              />
            </div>

            {/* Copy */}
            <div className="relative flex flex-col justify-center px-8 pb-10 md:px-16 md:pb-0 lg:px-24">
              <span className="cat-num font-display text-sm tracking-[0.4em] text-gold">
                {String(i + 1).padStart(2, "0")} / 10
              </span>
              <span className="cat-reveal gold-hairline mt-6 block h-px w-20" />
              <h3 className="cat-reveal mt-6 font-serif text-4xl font-light leading-[1.05] md:text-6xl">
                {c.title}
              </h3>
              <p className="cat-reveal mt-6 max-w-sm font-sans text-sm font-light leading-relaxed tracking-wide opacity-75">
                {c.detail}
              </p>
              <div className="cat-reveal mt-10">
                <button
                  data-cursor="view"
                  className="group relative font-sans text-[11px] font-medium tracking-[0.35em] uppercase"
                >
                  <span className={c.theme === "maroon" ? "text-gold" : "text-maroon"}>View Jewellery</span>
                  <span
                    className={`absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                      c.theme === "maroon" ? "bg-gold" : "bg-maroon"
                    }`}
                  />
                </button>
              </div>
              <span className="pointer-events-none absolute right-6 top-8 hidden select-none font-display text-[7rem] leading-none opacity-[0.06] md:block lg:text-[10rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
