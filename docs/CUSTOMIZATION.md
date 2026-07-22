# Guia de Personalização — Landing Page de Conversão

## Como criar uma nova campanha

1. **Copie a pasta** para um novo diretório
2. Edite `src/config/site.ts` com a marca do cliente
3. Edite `src/config/campaign.ts` com a oferta
4. Ajuste as seções em `campaignConfig.sections`
5. Modifique `src/config/validate.ts` se necessário
6. Troque o logo em `public/`
7. Execute `npm run build`

## Presets disponíveis

### Serviço Profissional (padrão)
- Hero com benefício claro
- Problema → Solução → Benefícios
- Formulário de lead
- Ideal para: consultorias, agências, prestadores B2B

### Solução B2B
- Foco em ROI e dados
- Seção de prova com resultados
- FAQ técnica
- Ideal para: SaaS, tecnologia, serviços empresariais

### Evento ou Produto Digital
- Oferta com preço
- Seção de garantia
- CTA para checkout externo
- Ideal para: cursos, eventos, webinars

## Seções disponíveis

| ID | Componente | Obrigatória | Descrição |
|---|---|---|---|
| hero | Hero.astro | Sim | Proposta e CTA principal |
| problem | Problem.astro | Não | Dor e objeções |
| solution | Solution.astro | Não | Como funciona |
| benefits | Benefits.astro | Não | Benefícios diretos |
| process | Process.astro | Não | Passo a passo |
| deliverables | Deliverables.astro | Não | O que está incluído |
| proof | Proof.astro | Não | Depoimentos e resultados |
| offer | Offer.astro | Não | Oferta e preço |
| faq | Faq.astro | Não | Perguntas frequentes |
| cta-final | CtaFinal.astro | Sim | CTA final |

## Cores e tema

Edite `tailwind.config.mjs`:

- `graphite`: tons de fundo (950 mais escuro)
- `violet`: cor principal da marca
- `coral`: cor de destaque/CTA
- `warm`: tons de texto

## Modo Production

1. Altere `siteConfig.mode` para `"production"`
2. Configure `providers.form.endpoint`
3. Substitua conteúdo demonstrativo
4. Prove que as evidências são autorizadas
5. Configure analytics se necessário
