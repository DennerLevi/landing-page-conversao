import { campaignConfig } from "src/config/campaign";

/**
 * Codifica mensagem para URL do WhatsApp.
 */
export function encodeWhatsAppMessage(text: string): string {
  return encodeURIComponent(text);
}

/**
 * Gera link do WhatsApp com número e mensagem.
 */
export function getWhatsAppUrl(): string | null {
  const { whatsapp } = campaignConfig;
  if (!whatsapp?.number) return null;

  const message = encodeWhatsAppMessage(
    whatsapp.message || "Olá! Gostaria de saber mais sobre o diagnóstico."
  );
  return `https://wa.me/${whatsapp.number.replace(/\D/g, "")}?text=${message}`;
}

/**
 * Valida se URL pertence a domínio permitido (para checkout).
 */
export function isAllowedDomain(url: string): boolean {
  try {
    const parsed = new URL(url);
    const allowedDomains = campaignConfig?.checkout?.allowedDomains ?? [];
    return allowedDomains.some(
      (domain) => parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
}

/**
 * Obtém href do CTA primário respeitando o goal.
 */
export function getPrimaryCtaHref(): string {
  switch (campaignConfig.goal) {
    case "whatsapp":
      return getWhatsAppUrl() ?? "#";
    case "checkout":
      return campaignConfig.checkout?.url ?? "#";
    case "lead":
    default:
      return campaignConfig.ctaPrimaryHref;
  }
}