# Landing Page de Conversão — FluxoPro

Template profissional de landing page de alta conversão, construído com Astro, TypeScript e Tailwind CSS.

## Stack

- **Astro 4** — geração estática, zero JavaScript por padrão
- **TypeScript** — contratos tipados para campanha e oferta
- **Tailwind CSS 3** — sistema de tokens white-label
- **React 18** — apenas no formulário (ilha interativa)

## Começando

```bash
npm install
npm run dev
```

## Comandos

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção → `dist/` |
| `npm run preview` | Preview do build |
| `npm run check` | Validação Astro |
| `npm run type-check` | Checagem de tipos |

## Estrutura

```
src/
  pages/              index.astro, obrigado.astro, 404.astro
  layouts/            Layout.astro (shell, metadata, SEO)
  components/
    sections/         Hero, Problem, Solution, Benefits, etc.
    ui/               SkipLink, DemoBanner
    forms/            LeadForm.tsx (React island)
    layout/           Header, Footer
  config/             site.ts, campaign.ts, validate.ts
  lib/                forms.ts, urls.ts, analytics.ts, utm.ts
  styles/             theme.css (tokens Tailwind)
public/               favicon, logo, robots.txt
docs/                 CUSTOMIZATION, CAMPAIGN_CHECKLIST, DEPLOYMENT
```

## Licença

Template proprietário — uso mediante contrato.
