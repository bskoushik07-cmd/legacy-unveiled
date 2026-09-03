import { useEffect, useRef } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getInstagramMediaImage } from "@/lib/assets-map";
import { InstagramMediaItem } from "@/lib/types";
import { ArrowRight, Instagram } from "lucide-react";

/**
 * Safely mounts and executes official Instagram widget scripts or iframes
 */
function OfficialInstagramEmbed({ code }: { code: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = code;

    // Dynamically re-execute any script tags inside the pasted embed code
    const scripts = containerRef.current.querySelectorAll("script");
    scripts.forEach((oldScript) => {
      const newScript = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });
      newScript.appendChild(document.createTextNode(oldScript.innerHTML));
      oldScript.parentNode?.replaceChild(newScript, oldScript);
    });

    // If Instagram official embed.js is loaded, trigger process
    if (typeof window !== "undefined" && (window as any).instgrm) {
      (window as any).instgrm.Embeds.process();
    }
  }, [code]);

  return (
    <div ref={containerRef} className="mx-auto w-full max-w-6xl overflow-hidden py-4 text-center" />
  );
}

export function InstagramFeed() {
  const { settings } = useStoreSettings();
  const instagram = settings.instagram;

  // If disabled in admin, do not render
  if (instagram && instagram.enabled === false) {
    return null;
  }

  const profileUrl = instagram?.profileUrl || "https://www.instagram.com/lalithajewelleryofficial/";
  const embedCode = instagram?.embedCode?.trim();
  const items: InstagramMediaItem[] = instagram?.items || [];

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] py-20 md:py-28 text-maroon-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - Exactly matching the brand aesthetic */}
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight uppercase sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-maroon-ink">EVERY PIXEL </span>
            <span className="text-gold-deep">TELLS A STORY.</span>
          </h2>
          <p className="mt-3 font-sans text-sm font-normal text-maroon-ink/75 sm:text-base">
            Tap in. Follow us on Instagram.
          </p>
        </div>

        {/* Dynamic Content: Official Plugin Embed OR Curated Horizontal Feed Strip */}
        <div className="mt-12 md:mt-16">
          {embedCode ? (
            /* When official Instagram widget / embed code is provided by Instagram */
            <OfficialInstagramEmbed code={embedCode} />
          ) : (
            /* Clean horizontal strip matching screenshot with real atelier jewelry items */
            <div className="relative">
              {/* Horizontal Scroll / Grid Container */}
              <div className="flex gap-4 overflow-x-auto pb-4 pt-2 scrollbar-none sm:gap-6 lg:grid lg:grid-cols-6 lg:overflow-visible">
                {items.map((item) => {
                  const imgSrc = getInstagramMediaImage(item.mediaUrl);
                  return (
                    <a
                      key={item.id}
                      href={item.postUrl || profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex-shrink-0 w-44 sm:w-52 lg:w-auto aspect-square overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/30 bg-sandstone/30 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:border-gold"
                    >
                      <img
                        src={imgSrc}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Instagram Hover Icon Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-maroon-ink shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                          <Instagram className="h-6 w-6" />
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Link - Exactly matching screenshot */}
        <div className="mt-12 text-center md:mt-16">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold tracking-wide text-maroon-ink transition-colors hover:text-gold-deep sm:text-base"
          >
            <span>Follow our journey</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 text-gold-deep" />
          </a>
        </div>
      </div>
    </section>
  );
}
