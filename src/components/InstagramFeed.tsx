import { useEffect, useRef } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { getInstagramMediaImage } from "@/lib/assets-map";
import { DEFAULT_STORE_SETTINGS, InstagramMediaItem } from "@/lib/types";
import { ArrowRight, Instagram, Play } from "lucide-react";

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
  const fallbackItems = DEFAULT_STORE_SETTINGS.instagram?.items || [];
  const items: InstagramMediaItem[] =
    instagram?.items && instagram.items.length > 0 ? instagram.items : fallbackItems;

  // Seamless infinite loop by repeating the track
  const marqueeItems = [...items, ...items, ...items, ...items];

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

        {/* Dynamic Content: Official Plugin Embed OR Continuous Smooth Infinite Marquee */}
        <div className="relative mt-12 md:mt-16 overflow-hidden">
          {embedCode ? (
            /* When official Instagram widget / embed code is provided by Instagram */
            <OfficialInstagramEmbed code={embedCode} />
          ) : (
            /* Infinite Auto-Scrolling Luxury Marquee Track */
            <div className="relative overflow-hidden py-2">
              <div className="animate-marquee gap-5 px-4">
                {marqueeItems.map((item, idx) => {
                  const imgSrc = getInstagramMediaImage(item.mediaUrl);
                  return (
                    <a
                      key={`${item.id}-${idx}`}
                      href={item.postUrl || profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex-shrink-0 w-56 sm:w-64 md:w-72 aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/30 bg-maroon-deep shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-gold select-none"
                    >
                      <img
                        src={imgSrc}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Top Meta Tag: Reel / Post Badge */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-sans text-[10px] font-medium text-ivory/95 backdrop-blur-md border border-white/10 shadow-sm">
                          {item.type === "reel" ? (
                            <Play className="h-2.5 w-2.5 fill-current text-gold" />
                          ) : (
                            <Instagram className="h-2.5 w-2.5 text-gold" />
                          )}
                          <span>{item.tag || (item.type === "reel" ? "Reel" : "Post")}</span>
                        </span>
                      </div>

                      {/* Bottom Gradient Scrim & Caption */}
                      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 text-ivory transition-opacity duration-300">
                        <p className="font-serif text-sm font-light leading-snug line-clamp-2 text-ivory">
                          {item.title}
                        </p>
                        {item.viewsOrLikes && (
                          <p className="mt-1.5 font-sans text-[10px] tracking-wide text-gold/90 flex items-center gap-1">
                            <span>{item.viewsOrLikes}</span>
                            {item.audioTrack && (
                              <span className="text-ivory/50 truncate max-w-[130px]">
                                · ♫ {item.audioTrack.split("•")[0]}
                              </span>
                            )}
                          </p>
                        )}
                      </div>

                      {/* Hover Instagram Icon Glassmorphism Overlay */}
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                          <Instagram className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Smooth Left & Right Gradient Fade Masks */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF7F2] to-transparent z-20" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF7F2] to-transparent z-20" />
            </div>
          )}
        </div>

        {/* Footer Link */}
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
