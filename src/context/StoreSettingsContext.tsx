import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { DEFAULT_STORE_SETTINGS, StoreSettings } from "@/lib/types";
import {
  fetchStoreSettingsFromSupabase,
  saveStoreSettingsToSupabase,
  seedInitialSupabaseDataIfEmpty,
  mergeCollectionsWithDefaults,
  supabase,
} from "@/lib/supabase";

interface StoreSettingsContextType {
  settings: StoreSettings;
  loading: boolean;
  updateSettings: (newSettings: StoreSettings) => Promise<{ success: boolean; error?: string }>;
  toggleImages: () => Promise<void>;
  toggleCompactMode: () => Promise<void>;
}

const LOCAL_STORAGE_KEY = "lalitha_store_settings_v7";

const StoreSettingsContext = createContext<StoreSettingsContextType>({
  settings: DEFAULT_STORE_SETTINGS,
  loading: false,
  updateSettings: async () => ({ success: true }),
  toggleImages: async () => {},
  toggleCompactMode: async () => {},
});

export function StoreSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);
  const [loading, setLoading] = useState(true);

  // Load from local storage and Supabase on initial mount
  useEffect(() => {
    async function loadSettings() {
      try {
        // 1. Check local storage for instant render
        if (typeof window !== "undefined") {
          const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (cached) {
            try {
              const parsed = JSON.parse(cached);
              parsed.collections = mergeCollectionsWithDefaults(parsed.collections);
              setSettings(parsed);
            } catch (e) {
              console.error("Failed to parse cached settings", e);
            }
          }
        }

        // 2. Fetch ground truth from Supabase
        const supabaseData = await fetchStoreSettingsFromSupabase();
        if (supabaseData) {
          supabaseData.collections = mergeCollectionsWithDefaults(supabaseData.collections);
          setSettings(supabaseData);
          if (typeof window !== "undefined") {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(supabaseData));
          }
        } else {
          // If empty, seed initial data to Supabase
          await seedInitialSupabaseDataIfEmpty();
        }
      } catch (err) {
        console.warn("Could not fetch Supabase settings, using fallback", err);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();

    // 3. Realtime Supabase Subscription
    const channel = supabase
      .channel("store_settings_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "store_settings" },
        (payload) => {
          if (payload.new && typeof payload.new === "object") {
            const row = payload.new as any;
            const displayData = row.display || {};
            const paymentData =
              displayData.payment || row.payment_settings || DEFAULT_STORE_SETTINGS.payment;
            const rawCollections =
              displayData.collections || row.collections || DEFAULT_STORE_SETTINGS.collections;
            const collectionsData = mergeCollectionsWithDefaults(rawCollections);

            const updated: StoreSettings = {
              rates: row.rates || DEFAULT_STORE_SETTINGS.rates,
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
              sectionImages: row.section_images || {},
              payment: paymentData,
              collections: collectionsData,
              adminNote: row.admin_note || "",
            };
            setSettings(updated);
            if (typeof window !== "undefined") {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
            }
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const updateSettings = async (
    newSettings: StoreSettings,
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const updatedWithTimestamp: StoreSettings = {
        ...newSettings,
        rates: {
          ...newSettings.rates,
          lastUpdated: new Date().toISOString(),
        },
      };

      setSettings(updatedWithTimestamp);

      if (typeof window !== "undefined") {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedWithTimestamp));
      }

      // Save to Supabase Cloud Database
      const saved = await saveStoreSettingsToSupabase(updatedWithTimestamp);
      return { success: saved };
    } catch (err: unknown) {
      console.error("Failed to update store settings", err);
      return {
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      };
    }
  };

  const toggleImages = async () => {
    const updated: StoreSettings = {
      ...settings,
      display: {
        ...settings.display,
        showImages: !settings.display.showImages,
        hideImagePanels: !settings.display.showImages ? false : true,
      },
    };
    await updateSettings(updated);
  };

  const toggleCompactMode = async () => {
    const updated: StoreSettings = {
      ...settings,
      display: {
        ...settings.display,
        compactCardsMode: !settings.display.compactCardsMode,
      },
    };
    await updateSettings(updated);
  };

  return (
    <StoreSettingsContext.Provider
      value={{
        settings,
        loading,
        updateSettings,
        toggleImages,
        toggleCompactMode,
      }}
    >
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettings() {
  const context = useContext(StoreSettingsContext);
  if (!context) {
    throw new Error("useStoreSettings must be used within a StoreSettingsProvider");
  }
  return context;
}
