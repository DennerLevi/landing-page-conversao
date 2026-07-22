export type SiteMode = "demo" | "production";

export interface SiteConfig {
  /** Modo de execução: demo ou production */
  mode: SiteMode;
  /** Nome da marca/empresa */
  brandName: string;
  /** Tagline curta */
  tagline: string;
  /** URL do logo (público) */
  logoSrc: string;
  /** Texto alternativo do logo */
  logoAlt: string;
  /** Caminho do favicon */
  favicon: string;
  /** Domínio canônico (sem trailing slash) */
  canonicalUrl: string;
  /** Cor primária (hex) para fallback e meta theme-color */
  themeColor: string;
  /** Canais de contato */
  contact: {
    email?: string;
    phone?: string;
    whatsapp?: string;
  };
  /** Política de privacidade */
  privacyPolicy: {
    text: string;
    updatedAt: string;
  };
  /** Providers opcionais */
  providers?: {
    analytics?: { provider: string; id: string }[];
    form?: {
      provider: "cloudflare" | "formspree" | "webhook";
      endpoint: string;
    };
    turnstile?: { siteKey: string };
  };
}

export const siteConfig: SiteConfig = {
  mode: "demo",
  brandName: "FluxoPro",
  tagline: "Diagnóstico de Operação Comercial",
  logoSrc: "/logo.svg",
  logoAlt: "FluxoPro",
  favicon: "/favicon.svg",
  canonicalUrl: "https://fluxopro.app",
  themeColor: "#7c3aed",
  contact: {
    email: "contato@fluxopro.app",
    whatsapp: "5511999999999",
  },
  privacyPolicy: {
    text: "Seus dados serão usados apenas para entrar em contato sobre sua solicitação, conforme nossa política de privacidade.",
    updatedAt: "2026-07-21",
  },
};