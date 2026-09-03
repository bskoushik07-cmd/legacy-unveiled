import { createServerFn } from "@tanstack/react-start";
import { DEFAULT_STORE_SETTINGS, StoreSettings } from "./types";

// In-memory runtime cache for server-side persistence during process lifecycle
let runtimeSettings: StoreSettings = { ...DEFAULT_STORE_SETTINGS };

/** Server function to fetch the current store settings and live rates */
export const getStoreSettingsServerFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<StoreSettings> => {
    return runtimeSettings;
  },
);

/** Server function to update store settings (rates, display toggles) */
export const updateStoreSettingsServerFn = createServerFn({ method: "POST" })
  .validator((data: StoreSettings) => data)
  .handler(async ({ data }): Promise<{ success: boolean; settings: StoreSettings }> => {
    runtimeSettings = {
      ...data,
      rates: {
        ...data.rates,
        lastUpdated: new Date().toISOString(),
      },
    };
    return { success: true, settings: runtimeSettings };
  });
