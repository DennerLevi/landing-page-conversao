import { siteConfig } from "src/config/site";
import { campaignConfig } from "src/config/campaign";

export interface FormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interest?: string;
  consent: boolean;
  [key: string]: string | boolean | undefined;
}

export interface FormResult {
  success: boolean;
  error?: string;
}

/**
 * Envia lead para o endpoint configurado.
 * Em modo demo, não envia dados reais.
 */
export async function submitLead(data: FormData): Promise<FormResult> {
  if (siteConfig.mode === "demo") {
    // Demo: simula delay e retorna sucesso sem enviar
    await new Promise((r) => setTimeout(r, 1000));
    return { success: true };
  }

  const endpoint = siteConfig.providers?.form?.endpoint;
  if (!endpoint) {
    return { success: false, error: "Provedor de formulário não configurado." };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Erro ao enviar: ${response.statusText}. Tente novamente.`,
      };
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error
          ? err.message
          : "Erro de conexão. Verifique sua internet e tente novamente.",
    };
  }
}