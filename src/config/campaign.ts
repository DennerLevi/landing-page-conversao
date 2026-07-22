export type ConversionGoal = "lead" | "whatsapp" | "checkout";

export type SectionId =
  | "hero"
  | "problem"
  | "solution"
  | "benefits"
  | "process"
  | "deliverables"
  | "proof"
  | "offer"
  | "pricing"
  | "guarantee"
  | "faq"
  | "cta-final";

export interface CampaignConfig {
  /** Nome interno da campanha */
  slug: string;
  /** Nome exibido em metadata */
  campaignName: string;
  /** Objetivo primário de conversão */
  goal: ConversionGoal;
  /** Público-alvo */

  targetAudience: string;
  /** Contexto de chegada (ex: "anúncio Instagram", "indicação") */
  arrivalContext: string;
  /** Problema principal */
  problem: string;
  /** Proposta de valor */
  valueProposition: string;
  /** Benefício principal (heading do hero) */
  mainBenefit: string;
  /** Subtítulo do hero */
  heroSubtitle: string;
  /** Texto do CTA primário */
  ctaPrimaryText: string;
  /** Texto do CTA secundário */
  ctaSecondaryText: string;
  /** Destino do CTA primário */
  ctaPrimaryHref: string;
  /** Destino do CTA secundário */
  ctaSecondaryHref: string;
  /** Módulos ativos e sua ordem */
  sections: SectionId[];
  /** Oferta */
  offer?: {
    name: string;
    description: string;
    price?: string;
    /** Preço original (para riscado) */
    originalPrice?: string;
    bonus?: string;
  };
  /** Garantia */
  guarantee?: {
    text: string;
    days: number;
  };
  /** Prova social permitida */
  proof?: {
    type: "testimonial" | "logo" | "result" | "rating";
    content: string;
    author?: string;
    role?: string;
    company?: string;
  }[];
  /** WhatsApp config */
  whatsapp?: {
    number: string;
    message: string;
  };
  /** Checkout externo */
  checkout?: {
    url: string;
    allowedDomains: string[];
  };
  /** Conteúdo demonstrativo */
  isDemoContent: boolean;
  /** UTM permitidas */
  allowedUtmParams: string[];
}

export const campaignConfig: CampaignConfig = {
  slug: "fluxopro-demo",
  campaignName: "FluxoPro — Diagnóstico de Operação Comercial",
  goal: "lead",
  targetAudience: "Empresários e gestores comerciais",
  arrivalContext: "anúncio Instagram",
  problem:
    "Sua equipe comercial vende menos do que deveria — e você não sabe exatamente onde está o gargalo.",
  valueProposition:
    "Em 5 dias, entregamos um diagnóstico completo da sua operação comercial com recomendações práticas para aumentar suas vendas.",
  mainBenefit: "Descubra o gargalo da sua operação comercial em 5 dias",
  heroSubtitle:
    "Diagnóstico completo com recomendações práticas para aumentar suas vendas — sem consultoria cara, sem promessas vazias.",
  ctaPrimaryText: "Quero meu diagnóstico gratuito",
  ctaSecondaryText: "Saber mais",
  ctaPrimaryHref: "#form",
  ctaSecondaryHref: "#problema",
  sections: [
    "hero",
    "problem",
    "solution",
    "benefits",
    "process",
    "deliverables",
    "proof",
    "offer",
    "faq",
    "cta-final",
  ],
  offer: {
    name: "Diagnóstico de Operação Comercial",
    description:
      "Análise completa do seu funil de vendas, processos e equipe com relatório personalizado.",
  },
  guarantee: {
    text: "Se você não identificar pelo menos 3 oportunidades de melhoria na sua operação, devolvemos 100% do seu investimento.",
    days: 7,
  },
  proof: [
    {
      type: "result",
      content:
        "Aumento médio de 34% na taxa de conversão após implementação das recomendações.",
      author: "Ana Silva",
      role: "CEO",
      company: "TechBrasil",
    },
    {
      type: "testimonial",
      content:
        "O diagnóstico foi tão preciso que implementamos as mudanças em duas semanas. O resultado apareceu no mês seguinte.",
      author: "Carlos Oliveira",
      role: "Diretor Comercial",
      company: "Grupo Nova",
    },
  ],
  isDemoContent: true,
  allowedUtmParams: [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ],
};