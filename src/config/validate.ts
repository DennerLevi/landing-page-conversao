import { siteConfig, type SiteConfig } from "./site";
import { campaignConfig, type CampaignConfig } from "./campaign";

const DEMO_PLACEHOLDERS = [
  "fluxopro.app",
  "5511999999999",
  "contato@fluxopro.app",
  "diagnóstico gratuito",
  "FluxoPro",
];

/**
 * Valida se todos os placeholders de demonstração foram substituídos
 * para o modo production. Deve ser chamado no build.
 */
export function validateProductionConfig(
  site?: SiteConfig,
  campaign?: CampaignConfig
): void {
  const s = site ?? siteConfig;
  const c = campaign ?? campaignConfig;

  if (s.mode !== "production") return;

  const errors: string[] = [];

  if (s.brandName === "FluxoPro") {
    errors.push("siteConfig.brandName ainda usa placeholder de demonstração");
  }

  if (s.canonicalUrl.includes("fluxopro.app")) {
    errors.push("siteConfig.canonicalUrl ainda usa domínio de demonstração");
  }

  if (s.contact.email?.includes("fluxopro.app")) {
    errors.push("siteConfig.contact.email ainda usa email de demonstração");
  }

  if (s.mode === "production" && c.isDemoContent) {
    errors.push(
      "campaignConfig.isDemoContent está true no modo production"
    );
  }

  if (!c.goal) {
    errors.push("campaignConfig.goal não está definido");
  }

  if (c.goal === "whatsapp" && !c.whatsapp?.number) {
    errors.push(
      "campaignConfig.whatsapp.number não configurado para goal whatsapp"
    );
  }

  if (c.goal === "checkout" && !c.checkout?.url) {
    errors.push(
      "campaignConfig.checkout.url não configurado para goal checkout"
    );
  }

  if (c.goal === "lead" && !s.providers?.form?.endpoint) {
    errors.push(
      "siteConfig.providers.form.endpoint não configurado para goal lead no modo production"
    );
  }

  if (errors.length > 0) {
    throw new Error(
      `Configuração de produção inválida:\n${errors.map((e) => `  - ${e}`).join("\n")}`
    );
  }
}

/**
 * Verifica se o build deve rodar em modo demo (aviso + noindex)
 */
export function isDemoMode(): boolean {
  return siteConfig.mode === "demo";
}