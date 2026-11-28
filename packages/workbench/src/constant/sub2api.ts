import type { RuntimeConfig } from "@infinite-canvas/shared/runtime";

declare global {
    interface Window {
        __RUNTIME_CONFIG__?: RuntimeConfig;
    }
}

const runtime = typeof window !== "undefined" ? window.__RUNTIME_CONFIG__ : undefined;
const buildTime = import.meta.env?.VITE_SUB2API_BASE_URL;

/** Default public Sub2API endpoint; the API key is entered by each user in a channel group. */
export const SUB2API_DEFAULT_BASE_URL = runtime?.SUB2API_BASE_URL?.trim() || buildTime?.trim() || "https://queqiaohub.com";
export const SUB2API_CHANNEL_NAME = "Sub2API";
