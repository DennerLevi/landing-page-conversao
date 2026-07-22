import { useState, type FormEvent } from "react";
import { submitLead, type FormData } from "src/lib/forms";
import { getUtmParams } from "src/lib/utm";
import { trackEvent } from "src/lib/analytics";
import { siteConfig } from "src/config/site";
import { campaignConfig } from "src/config/campaign";

type FormState = "idle" | "validating" | "sending" | "success" | "error" | "unavailable";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  consent?: string;
  honeypot?: string;
}

export default function LeadForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState("");
  const [honeypotValue, setHoneypotValue] = useState("");

  const isDemo = siteConfig.mode === "demo";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    if (state === "sending") return;

    // Honeypot check
    if (honeypotValue) {
      // Bot detected — silent success
      setState("success");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data: FormData = {
      name: (formData.get("name") as string)?.trim() ?? "",
      email: (formData.get("email") as string)?.trim() ?? "",
      phone: (formData.get("phone") as string)?.trim() || undefined,
      company: (formData.get("company") as string)?.trim() || undefined,
      interest: (formData.get("interest") as string)?.trim() || undefined,
      consent: formData.get("consent") === "on",
    };

    // UTMs
    const utms = getUtmParams();
    for (const [key, value] of Object.entries(utms)) {
      if (value) data[key] = value;
    }

    // Validation
    setState("validating");
    const newErrors: FormErrors = {};

    if (!data.name || data.name.length < 2) {
      newErrors.name = "Informe seu nome completo.";
    }

    if (!data.email) {
      newErrors.email = "Informe seu e-mail.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Informe um e-mail válido.";
    }

    if (!data.consent) {
      newErrors.consent = "Você precisa aceitar a política de privacidade.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setState("idle");
      trackEvent("form_error", { errors: newErrors });
      return;
    }

    setErrors({});
    setState("sending");
    trackEvent("start_lead_form");

    try {
      const result = await submitLead(data);

      if (result.success) {
        setState("success");
        trackEvent("submit_lead");
      } else {
        setState("error");
        setServerError(result.error ?? "Erro ao enviar. Tente novamente.");
        trackEvent("form_error", { error: result.error });
      }
    } catch {
      setState("error");
      setServerError("Erro de conexão. Verifique sua internet e tente novamente.");
      trackEvent("form_error", { error: "connection_error" });
    }
  };

  if (state === "success") {
    return (
      <div class="card-highlight text-center py-10">
        <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-400">
          <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 class="text-heading-3 text-warm-50">Recebemos sua solicitação!</h3>
        <p class="mt-3 text-graphite-300">
          {isDemo
            ? "Modo demonstrativo — nenhum dado foi enviado."
            : "Entraremos em contato em até 24 horas úteis."}
        </p>
      </div>
    );
  }

  return (
    <form
      id="form"
      onSubmit={handleSubmit}
      noValidate
      class="mx-auto max-w-xl"
      aria-label="Formulário de contato"
    >
      {isDemo && (
        <div class="mb-6 rounded-lg border border-violet-700/50 bg-violet-950/30 px-4 py-3 text-sm text-violet-200">
          🧪 Modo demonstrativo — dados não serão enviados ou armazenados.
        </div>
      )}

      {/* Honeypot — invisível para humanos */}
      <div class="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypotValue}
          onChange={(e) => setHoneypotValue(e.target.value)}
        />
      </div>

      <div class="space-y-5">
        {/* Name */}
        <div>
          <label htmlFor="name" class="form-label">
            Nome completo <span class="text-coral-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={errors.name ? "form-input-error" : "form-input"}
            placeholder="Seu nome"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" class="form-error" role="alert">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" class="form-label">
            E-mail corporativo <span class="text-coral-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={errors.email ? "form-input-error" : "form-input"}
            placeholder="seu@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" class="form-error" role="alert">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" class="form-label">
            Telefone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-input"
            placeholder="(11) 99999-9999"
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" class="form-label">
            Empresa
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="form-input"
            placeholder="Sua empresa"
          />
        </div>

        {/* Interest */}
        <div>
          <label htmlFor="interest" class="form-label">
            Principal desafio
          </label>
          <select id="interest" name="interest" className="form-input">
            <option value="">Selecione...</option>
            <option value="conversao">Baixa taxa de conversão</option>
            <option value="processo">Processo comercial desorganizado</option>
            <option value="equipe">Equipe sem padrão de vendas</option>
            <option value="crm">CRM subutilizado</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        {/* Consent */}
        <div>
          <label class="flex items-start gap-3 cursor-pointer">
            <input
              name="consent"
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-graphite-600 bg-graphite-900 text-violet-600 focus:ring-violet-600"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <span class="text-sm text-graphite-300">
              {siteConfig.privacyPolicy.text}{" "}
              <span class="text-coral-400">*</span>
            </span>
          </label>
          {errors.consent && (
            <p id="consent-error" class="form-error" role="alert">{errors.consent}</p>
          )}
        </div>

        {/* Server error */}
        {state === "error" && serverError && (
          <div class="rounded-lg border border-coral-700/50 bg-coral-950/30 px-4 py-3 text-sm text-coral-300" role="alert">
            {serverError}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={state === "sending"}
          class="btn-primary w-full text-lg !py-4"
        >
          {state === "sending" ? (
            <span class="flex items-center justify-center gap-2">
              <svg class="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Enviando...
            </span>
          ) : campaignConfig.goal === "lead" ? (
            "Quero meu diagnóstico gratuito"
          ) : (
            "Enviar"
          )}
        </button>
      </div>
    </form>
  );
}