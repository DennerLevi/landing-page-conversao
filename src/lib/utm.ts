import { siteConfig } from "src/config/site";
import { campaignConfig } from "src/config/campaign";

export type UtmParam =
  | "utm_source"
  | "utm_medium"
  | "utm_campaign"
  | "utm_content"
  | "utm_term";

const UTM_REGEX = /^[a-zA-Z0-9_\-.]{1,500}$/;

/**
 * Extrai e normaliza UTMs permitidas da URL atual.
 */
export function getUtmParams(): Partial<Record<UtmParam, string>> {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const result: Partial<Record<UtmParam, string>> = {};

  for (const key of campaignConfig.allowedUtmParams) {
    const value = params.get(key);
    if (value && UTM_REGEX.test(value)) {
      result[key as UtmParam] = value.slice(0, 500);
    }
  }

  return result;
}

/**
 * Serializa UTMs para hidden fields em formulário.
 */
export function utmToHiddenFields(): string {
  const utms = getUtmParams();
  return Object.entries(utms)
    .map(([key, value]) => `<input type="hidden" name="${key}" value="${value}" />`)
    .join("\n");
}

/**
 * Retorna URL com UTMs preserved (para links internos).
 */
export function preserveUtmInUrl(baseUrl: string): string {
  const utms = getUtmParams();
  const url = new URL(baseUrl);
  for (const [key, value] of Object.entries(utms)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}