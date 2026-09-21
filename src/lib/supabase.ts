import { createClient } from "@supabase/supabase-js";
import { DEFAULT_STORE_SETTINGS, StoreSettings } from "./types";

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://pwufvkkkzvmiexxtwbhx.supabase.co";

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB3dWZ2a2trenZtaWV4eHR3Ymh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgzMTUzMTYsImV4cCI6MjEwMzg5MTMxNn0.ALJR9g4LbA-txbk59n01ItU8dLYtPn9s8bj-Z_LmQ6A";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const BUCKET_NAME = "jewellery-images";

/**
 * Upload an image file directly to Supabase Storage and return its public URL.
 */
export async function uploadImageToSupabase(file: File, sectionId: string): Promise<string | null> {
  try {
    const fileExt = file.name.split(".").pop() || "jpg";
    const fileName = `${sectionId}-${Date.now()}.${fileExt}`;
    const filePath = `sections/${fileName}`;

    // Upload to Supabase Storage
    const { error: uploadError } = await supabase.storage.from(BUCKET_NAME).upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
    });

    if (uploadError) {
      console.warn("Supabase Storage upload warning:", uploadError.message);
      // If bucket doesn't exist yet, fall back to Base64 data URL
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });
    }

    // Get public URL
    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
    return data.publicUrl;
  } catch (err) {
    console.error("Failed to upload image to Supabase:", err);
    // Fallback to data URL
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.readAsDataURL(file);
    });
  }
}

export function mergeCollectionsWithDefaults(savedCollections: any): any[] {
  if (!savedCollections || !Array.isArray(savedCollections)) {
    return DEFAULT_STORE_SETTINGS.collections;
  }
  return DEFAULT_STORE_SETTINGS.collections.map((def) => {
    const found = savedCollections.find((c: any) => c.id === def.id);
    if (!found) return def;
    return {
      ...def,
      // preserve user uploaded image if any
      imageUrl: found.imageUrl !== undefined ? found.imageUrl : def.imageUrl,
      route: found.route || def.route,
      order: found.order || def.order,
      layoutType: found.layoutType || def.layoutType,
      theme: found.theme || def.theme,
    };
  });
}

/**
 * Fetch settings from Supabase database table `store_settings`
 */
export async function fetchStoreSettingsFromSupabase(): Promise<StoreSettings | null> {
  try {
    const { data, error } = await supabase
      .from("store_settings")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error) {
      console.warn("Supabase fetch warning:", error.message);
      return null;
    }

    if (data) {
      const displayData = data.display || {};
      const paymentData =
        displayData.payment || data.payment_settings || DEFAULT_STORE_SETTINGS.payment;
      const rawCollections =
        displayData.collections || data.collections || DEFAULT_STORE_SETTINGS.collections;
      const collectionsData = mergeCollectionsWithDefaults(rawCollections);

      return {
        rates: data.rates || DEFAULT_STORE_SETTINGS.rates,
        display: {
          showImages:
            typeof displayData.showImages === "boolean"
              ? displayData.showImages
              : DEFAULT_STORE_SETTINGS.display.showImages,
          hideImagePanels:
            typeof displayData.hideImagePanels === "boolean"
              ? displayData.hideImagePanels
              : DEFAULT_STORE_SETTINGS.display.hideImagePanels,
          tickerSpeed: displayData.tickerSpeed || DEFAULT_STORE_SETTINGS.display.tickerSpeed,
          showTickerOnAllPages:
            typeof displayData.showTickerOnAllPages === "boolean"
              ? displayData.showTickerOnAllPages
              : DEFAULT_STORE_SETTINGS.display.showTickerOnAllPages,
          compactCardsMode:
            typeof displayData.compactCardsMode === "boolean"
              ? displayData.compactCardsMode
              : DEFAULT_STORE_SETTINGS.display.compactCardsMode,
        },
        sectionImages: data.section_images || {},
        payment: paymentData,
        collections: collectionsData,
        adminNote: data.admin_note || "",
      };
    }
    return null;
  } catch (err) {
    console.warn("Could not load from Supabase:", err);
    return null;
  }
}

/**
 * Save settings directly to Supabase database table `store_settings`.
 * Saves rates, section_images, payment, and dynamic collections layouts into Supabase.
 */
export async function saveStoreSettingsToSupabase(settings: StoreSettings): Promise<boolean> {
  try {
    const { error } = await supabase.from("store_settings").upsert(
      {
        id: "main",
        rates: settings.rates,
        display: {
          ...settings.display,
          payment: settings.payment,
          collections: settings.collections,
        },
        section_images: settings.sectionImages,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    );

    if (error) {
      console.error("Supabase upsert error:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Failed to save to Supabase:", err);
    return false;
  }
}

/**
 * Seed initial store settings into Supabase if not present
 */
export async function seedInitialSupabaseDataIfEmpty(): Promise<void> {
  try {
    const existing = await fetchStoreSettingsFromSupabase();
    if (!existing || !existing.collections || existing.collections.length === 0) {
      console.log("Seeding complete store settings and collections to Supabase...");
      await saveStoreSettingsToSupabase(DEFAULT_STORE_SETTINGS);
    }
  } catch (e) {
    console.warn("Auto-seed error:", e);
  }
}
