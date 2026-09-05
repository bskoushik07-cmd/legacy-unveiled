import heroImg from "@/assets/hero.jpg";
import bridalEditorialImg from "@/assets/bridal-editorial.jpg";
import bridalKundanImg from "@/assets/bridal-kundan.jpg";
import nakasImg from "@/assets/nakas.jpg";
import italianImg from "@/assets/italian.jpg";
import contemporaryImg from "@/assets/contemporary.jpg";
import fusionImg from "@/assets/fusion.jpg";
import mensImg from "@/assets/mens.jpg";
import kidsImg from "@/assets/kids.jpg";
import diamondImg from "@/assets/diamond.jpg";
import silverArticlesImg from "@/assets/silver-articles.jpg";
import silverJewelleryImg from "@/assets/silver-jewellery.jpg";
import productEarringImg from "@/assets/product-earring.jpg";
import productBangleImg from "@/assets/product-bangle.jpg";
import heritageImg from "@/assets/heritage.jpg";
import schemeHeroImg from "@/assets/scheme-hero.jpg";
import paymentHeroImg from "@/assets/payment-hero.jpg";

export const DEFAULT_ASSETS: Record<string, string> = {
  hero: heroImg,
  bridalEditorial: bridalEditorialImg,
  showcaseEarring: productEarringImg,
  showcaseBangle: productBangleImg,
  catBridalKundan: bridalKundanImg,
  catNakas: nakasImg,
  catItalian: italianImg,
  catContemporary: contemporaryImg,
  catFusion: fusionImg,
  catMens: mensImg,
  catKids: kidsImg,
  catDiamond: diamondImg,
  catSilverArticles: silverArticlesImg,
  catSilverJewellery: silverJewelleryImg,
  silverRoomA: silverJewelleryImg,
  silverRoomB: silverArticlesImg,
  heritageHistory: heritageImg,
  schemeHero: schemeHeroImg,
  paymentHero: paymentHeroImg,
};

/**
 * Helper to get active image for a section:
 * - If sectionImages[id] is explicitly `null`, returns null (photo deleted/removed)
 * - If sectionImages[id] is a custom URL/Base64 string, returns it
 * - Otherwise falls back to DEFAULT_ASSETS[id]
 */
export function getSectionImage(
  sectionId: string,
  customMap?: Record<string, string | null>,
): string | null {
  if (!customMap) return DEFAULT_ASSETS[sectionId] ?? null;

  if (sectionId in customMap) {
    const val = customMap[sectionId];
    if (val === null) return null; // deleted by admin
    if (typeof val === "string" && val.trim() !== "") return val; // custom uploaded/pasted image
  }

  return DEFAULT_ASSETS[sectionId] ?? null;
}

/**
 * Helper to resolve collection item images:
 * - Uses item.imageUrl if provided
 * - Or checks custom sectionImages map
 * - Or falls back to default asset
 */
export function getCollectionImage(
  item: { id: string; imageUrl?: string | null; defaultAssetKey?: string },
  customMap?: Record<string, string | null>,
): string | null {
  if (item.imageUrl && item.imageUrl.trim() !== "") {
    return item.imageUrl;
  }
  return (
    getSectionImage(item.id, customMap) ?? DEFAULT_ASSETS[item.id] ?? DEFAULT_ASSETS.hero ?? null
  );
}

/**
 * Helper to resolve Instagram item images:
 * - If it's a web/storage URL or data URL, return it
 * - If it matches a key in DEFAULT_ASSETS, return the imported asset
 * - Otherwise fallback to hero/bridal asset
 */
export function getInstagramMediaImage(mediaKeyOrUrl: string): string {
  if (!mediaKeyOrUrl) return DEFAULT_ASSETS.bridalEditorial;
  if (
    mediaKeyOrUrl.startsWith("http://") ||
    mediaKeyOrUrl.startsWith("https://") ||
    mediaKeyOrUrl.startsWith("data:")
  ) {
    return mediaKeyOrUrl;
  }
  return DEFAULT_ASSETS[mediaKeyOrUrl] || DEFAULT_ASSETS.bridalEditorial;
}
