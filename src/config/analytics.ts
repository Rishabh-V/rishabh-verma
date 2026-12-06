/**
 * Client-side web analytics (static site — no server access logs).
 * Set `PUBLIC_ANALYTICS_PROVIDER` and the matching vars in `.env` / GitHub Actions.
 */

export type AnalyticsProvider = "plausible" | "umami" | "ga4" | "cloudflare";

type PlausibleConfig = {
  provider: "plausible";
  domain: string;
  scriptSrc: string;
};

type UmamiConfig = {
  provider: "umami";
  websiteId: string;
  scriptSrc: string;
};

type Ga4Config = {
  provider: "ga4";
  measurementId: string;
};

type CloudflareConfig = {
  provider: "cloudflare";
  token: string;
};

export type AnalyticsConfig = PlausibleConfig | UmamiConfig | Ga4Config | CloudflareConfig;

function providerFromEnv(): AnalyticsProvider | null {
  const raw = import.meta.env.PUBLIC_ANALYTICS_PROVIDER?.trim().toLowerCase();
  if (raw === "plausible" || raw === "umami" || raw === "ga4" || raw === "cloudflare") {
    return raw;
  }
  return null;
}

export function getAnalyticsConfig(): AnalyticsConfig | null {
  const gaMeasurementId = import.meta.env.PUBLIC_GA_MEASUREMENT_ID?.trim();
  const provider = providerFromEnv() ?? (gaMeasurementId ? "ga4" : null);
  if (!provider) return null;

  switch (provider) {
    case "plausible": {
      const domain = import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN?.trim();
      if (!domain) return null;
      return {
        provider: "plausible",
        domain,
        scriptSrc:
          import.meta.env.PUBLIC_PLAUSIBLE_SCRIPT_SRC?.trim() || "https://plausible.io/js/script.js",
      };
    }
    case "umami": {
      const websiteId = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID?.trim();
      const scriptSrc =
        import.meta.env.PUBLIC_UMAMI_SCRIPT_SRC?.trim() || "https://cloud.umami.is/script.js";
      if (!websiteId) return null;
      return { provider: "umami", websiteId, scriptSrc };
    }
    case "ga4": {
      const measurementId = import.meta.env.PUBLIC_GA_MEASUREMENT_ID?.trim();
      if (!measurementId) return null;
      return { provider: "ga4", measurementId };
    }
    case "cloudflare": {
      const token = import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN?.trim();
      if (!token) return null;
      return { provider: "cloudflare", token };
    }
    default:
      return null;
  }
}

/** Skip tracking on local dev unless explicitly enabled. */
export function isAnalyticsEnabled(config: AnalyticsConfig | null): config is AnalyticsConfig {
  if (!config) return false;
  if (import.meta.env.DEV && import.meta.env.PUBLIC_ANALYTICS_DEV !== "true") {
    return false;
  }
  return true;
}