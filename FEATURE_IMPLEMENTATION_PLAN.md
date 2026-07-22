# Plano de implementação — Template de Landing Page de Conversão

## Controle do documento

- Complexidade: intermediária.
- Estado geral: planejamento concluído; implementação não iniciada.
- Data da pesquisa e das decisões: 21/07/2026.
- Pasta de destino: C:\Users\denne\Downloads\Sites\03-landing-page-conversao.
- Primeiro tópico executável: ETAPA-001.
- Natureza do produto: landing page standalone, clonável por oferta e campanha, sem plataforma de assinatura.

## Resumo

Este plano define uma landing page de alto desempenho para uma oferta específica: serviço profissional, diagnóstico, evento, curso, produto digital ou solução B2B. O foco é transformar tráfego de anúncio, rede social ou indicação em uma ação mensurável, com poucas distrações e sem práticas enganosas.

A demonstração poderá usar a oferta conceitual e explicitamente fictícia “FluxoPro — Diagnóstico de Operação Comercial”. A direção visual será ousada e diferente dos outros dois templates: grafite, violeta e coral, tipografia grande, ritmo vertical forte, ilustrações abstratas licenciadas e CTA dominante.

O template usará Astro e TypeScript, Tailwind CSS e React somente em ilhas que precisem de estado. A página sairá como HTML estático leve. Oferta, público, promessa, seções, prova permitida, CTAs, formulário, UTMs, SEO e tracking ficarão em contratos tipados. Isso permitirá produzir outra campanha trocando conteúdo e identidade, sem manter um construtor de páginas ou backend central.

## Evidências e motivação

Em amostra exploratória de 12 anúncios públicos recentes de Workana e 99Freelas, consultada em 21/07/2026, 12/12 pediram responsividade, 8/12 explicitaram conversão ou captação, 7/12 mencionaram performance, 5/12 pediram formulário e 3/12 exigiram analytics ou pixels. A amostra é direcional, tem maior presença de 99Freelas e não representa todo o mercado.

Referências especialmente relacionadas a landing pages:

- [Landing page otimizada para conversão, com tracking e integrações](https://www.99freelas.com.br/project/criacao-de-landing-page-em-wordpress-otimizada-para-conversao-759685)
- [Criação recorrente de landing pages com UX, responsividade e performance](https://www.99freelas.com.br/project/criacao-de-landing-pages-em-elementor-pro-768401)
- [Landing page e campanhas de tráfego pago para gerar leads qualificados](https://www.workana.com/pt/job/criacao-de-landing-page-e-gestao-de-campanhas-de-trafego-pago-google-ads-ou-facebook-ads)
- [Parceria comercial para landing pages de clínicas e negócios locais](https://www.99freelas.com.br/project/parceria-de-marketing-digital-e-vendas-para-comercializacao-de-landing-page-727141)
- [Template reutilizável para site e landing pages de eventos](https://www.workana.com/pt/job/redesign-de-site-institucional-e-landing-pages-empresa-de-eventos)

Inferência de produto: uma boa demonstração precisa provar capacidade de hierarquia, copy estruturada, velocidade, captura e mensuração. Um terceiro site institucional mudando apenas cores não demonstraria essa frente.

## Contexto e fluxo atual

Fatos verificados:

- A pasta C:\Users\denne\Downloads\Sites estava vazia no início do planejamento.
- Não existe código, oferta, marca, domínio, tráfego, formulário, checkout, CRM ou analytics.
- Não foram fornecidos copy, preço, depoimentos, números, garantia, imagens ou regras de campanha reais.
- Nenhuma plataforma de anúncios ou de checkout foi autorizada.

### FLUXO ATUAL

~~~text
Não existe landing page.
Não existe captura ou atribuição.
Não existe campanha, integração ou publicação.
~~~

## Comportamento esperado

### Jornada pública

~~~text
Visitante chega com contexto de campanha
  -> reconhece oferta, público e benefício
  -> entende problema, solução e como funciona
  -> avalia prova verdadeira, entregáveis e objeções
  -> escolhe CTA
  -> envia lead, abre WhatsApp ou segue para checkout externo
  -> chega à confirmação ou página de obrigado
~~~

### Jornada de clonagem

~~~text
Desenvolvedor copia o template
  -> escolhe preset e objetivo de conversão
  -> define oferta, público, CTA e identidade
  -> reordena ou desliga módulos permitidos
  -> configura formulário, destino, UTMs e tracking
  -> valida coerência, privacidade e performance
  -> obtém aprovação humana
  -> publica a campanha na conta escolhida
~~~

## Escopo

### Incluído no produto-base

- Landing page de uma oferta, com navegação mínima.
- Página de obrigado estática e configurável.
- Blocos modulares: hero, problema, solução, benefícios, processo, entregáveis, prova, oferta, preço opcional, garantia opcional, FAQ e CTA final.
- CTA para formulário, WhatsApp ou checkout externo.
- Formulário com adaptador de provider, estados completos, honeypot e UTMs permitidas.
- Conteúdo e ordem de seções controlados por configuração tipada.
- Três presets documentais: serviço profissional, solução B2B e evento ou produto digital.
- Eventos de conversão documentados e integrações de analytics desligadas por padrão.
- Metadata, Open Graph, canonical, sitemap, robots e noindex do modo demo.
- Acessibilidade, movimento reduzido e orçamento de performance.
- Guia de clonagem, campanha, publicação e rollback.

### Fora do escopo do produto-base

- Gestão de anúncios, criação de públicos ou compra de mídia.
- Motor de testes A/B, significância estatística ou dashboard de experimentos.
- CRM próprio, automação de e-mail, WhatsApp ou lead scoring.
- Checkout, processamento de cartão, área de membros ou hospedagem de curso.
- Copywriting e design de marca definitivos de um cliente.
- Depoimentos, urgência, contadores, preço anterior, bônus ou garantia inventados.
- Heatmap ou gravação de sessão por padrão.
- Banco, login, CMS obrigatório ou page builder.
- Garantia de taxa de conversão ou retorno sobre anúncio.
- Publicação sem confirmação humana.

## Requisitos e regras de negócio

### Requisitos funcionais

- RF-01: apresentar público, oferta, principal benefício e CTA no hero.
- RF-02: permitir configurar objetivo primário como lead, WhatsApp ou checkout externo.
- RF-03: permitir ativar, ocultar e ordenar módulos dentro de combinações válidas.
- RF-04: manter a narrativa coerente mesmo quando preço, garantia ou prova não existirem.
- RF-05: capturar somente campos necessários para a finalidade declarada.
- RF-06: preservar utm_source, utm_medium, utm_campaign, utm_content e utm_term quando fornecidas.
- RF-07: não aceitar nem propagar parâmetros arbitrários como se fossem confiáveis.
- RF-08: exibir estados acessíveis de validação, envio, sucesso, erro e indisponibilidade.
- RF-09: encaminhar ao WhatsApp ou checkout externo com URL e mensagem configuráveis.
- RF-10: registrar eventos definidos quando um provider válido e consentimento aplicável estiverem ativos.
- RF-11: no modo demo, exibir empresa e oferta fictícias, aplicar noindex e não coletar PII.
- RF-12: em production, impedir publicação com promessa, prova, preço, garantia ou destino ainda marcados como demonstrativos.

### Requisitos não funcionais

- RNF-01: usar Astro, TypeScript e Tailwind CSS; React somente em ilhas interativas justificadas.
- RNF-02: gerar dist estático e evitar dependência de runtime da Vercel.
- RNF-03: enviar o mínimo de JavaScript necessário à conversão.
- RNF-04: buscar WCAG 2.2 AA, reflow em 320 px, foco visível, teclado completo e prefers-reduced-motion.
- RNF-05: buscar Core Web Vitals “bons” no percentil 75: LCP até 2,5 s, INP até 200 ms e CLS até 0,1.
- RNF-06: carregar pixels, tag managers, vídeos e widgets somente quando configurados e medidos.
- RNF-07: otimizar imagens no build e reservar espaço para mídia.
- RNF-08: não expor segredo, chave privada ou credencial de CRM no navegador.
- RNF-09: separar métricas de laboratório de resultados reais de campanha.
- RNF-10: manter lint, type-check e build reproduzíveis.

### Regras de integridade comercial

- A landing não usará escassez, urgência, contagem regressiva ou vagas limitadas sem fato verificável.
- Prova social, logos, avaliações, resultados e número de clientes só poderão entrar em production com autorização e evidência.
- Preço riscado, bônus e garantia deverão corresponder a uma oferta real.
- O template não afirmará que otimização técnica garante conversão.
- Links de checkout deverão pertencer ao cliente e abrir em domínio esperado.
- Conteúdo demonstrativo será claramente sinalizado e ficará em noindex.

### Regras white-label

- Cada cliente receberá uma cópia completa e independente da landing contratada.
- Configuração, conteúdo, tema e integrações não ficarão espalhados nos componentes.
- Presets compartilham componentes dentro da própria instância, sem depender de serviço privado externo.
- Dados, provas, criativos e credenciais de uma campanha não retornarão à base.
- A reutilização da base preexistente deverá ser preservada no contrato; esta recomendação não substitui revisão jurídica.

## Arquitetura relacionada

### Decisão principal

Usar Astro como gerador estático, content/config tipados e React Islands apenas para formulário ou interação que realmente exija estado.

Motivos:

- Uma landing precisa começar com HTML renderizado e pouco JavaScript.
- Astro otimiza imagens no build e favorece portabilidade.
- O modelo não precisa de servidor até existir integração de lead.
- A modularidade pode ser obtida com composição de seções, sem construir um editor visual.
- A mesma saída dist funciona em vários hosts.

### Alternativas consideradas

| Alternativa | Vantagem | Motivo para não ser o padrão |
|---|---|---|
| React SPA com Vite | Familiar e simples | Adiciona JavaScript e exige trabalho extra para prerender e metadata |
| Next.js estático | React integral e bom ecossistema | Válido se contratado, mas o export impõe restrições adicionais sem benefício necessário aqui |
| Elementor ou page builder | Edição visual rápida | Cria outra oferta com operação e manutenção próprias; não é requisito desta base de código |
| Plataforma própria de A/B | Controle central | Complexidade, estatística, persistência e segurança não justificadas para um template |

### Estrutura proposta

~~~text
src/
  pages/
    index.astro             landing
    obrigado.astro          confirmação
    404.astro
  layouts/                  documento e metadata
  components/
    sections/               blocos modulares
    ui/                     primitives e CTAs
    forms/                  captura e estados
  config/
    site.ts                 marca, domínio, integrações e modo
    campaign.ts             oferta, objetivo, UTMs e eventos
  content/                  FAQs, benefícios, prova permitida e presets
  lib/                      tracking, formulário, URLs, SEO e schema
  styles/theme.css          tokens white-label
public/                     logos, imagens e Open Graph
docs/
  CUSTOMIZATION.md
  CAMPAIGN_CHECKLIST.md
  DEPLOYMENT.md
README.md
~~~

Os caminhos são decisões propostas para o novo projeto e ainda não existem.

## Contratos, conteúdo e integrações

### Configuração do site

siteConfig deverá conter:

- mode: demo ou production;
- marca, logo, favicon, paleta e tipografia;
- domínio e URL canônica;
- canais de contato;
- política e data de atualização;
- providers opcionais de formulário, analytics, pixels e vídeo.

campaignConfig deverá conter:

- nome interno e slug da campanha;
- público e contexto de chegada;
- problema, proposta e benefício principal;
- objetivo primário: lead, WhatsApp ou checkout;
- texto e destino de cada CTA;
- módulos ativos e ordem permitida;
- oferta, preço, bônus e garantia opcionais;
- prova permitida e indicação de conteúdo demonstrativo;
- eventos e UTMs aceitas;
- URL da página de obrigado.

O build em production deverá falhar quando domínio, destino, provider, oferta ou conteúdo essencial ainda usar placeholders de demo.

### Composição de seções

- Cada seção terá contrato tipado e uma responsabilidade clara.
- A ordem poderá variar, mas o build deverá validar módulos obrigatórios e IDs únicos.
- Remover preço não poderá deixar linguagem de compra incoerente.
- Remover prova não poderá criar heading vazio ou referência inexistente.
- Um CTA deverá sempre informar sua ação e destino.
- Não será aceito HTML arbitrário vindo da configuração.

### Formulário e atribuição

Campos mínimos para preset de lead:

- nome;
- e-mail ou telefone;
- empresa opcional;
- interesse ou desafio opcional;
- UTMs permitidas;
- reconhecimento do aviso de privacidade;
- honeypot.

Regras:

- Demo não envia nem armazena dados e mostra aviso antes da interação.
- Production usa endpoint do cliente com validação no servidor, antispam e limite aplicável.
- UTMs são normalizadas e limitadas em tamanho.
- A página de obrigado não expõe os dados enviados na URL.
- O evento de sucesso só dispara após confirmação real do provider.
- O fallback de erro mantém os dados apenas pelo tempo necessário à correção pelo usuário.

Providers possíveis, escolhidos por cliente:

- Pages Function, Turnstile e Resend em uma conta Cloudflare do cliente;
- Formspree ou solução equivalente host-agnostic;
- webhook de CRM contratado, sempre mediado por endpoint seguro quando exigir segredo.

### Checkout e WhatsApp

- Checkout é link externo; o template não recebe cartão.
- Domínio e parâmetros do checkout deverão constar em uma lista explícita de permissões.
- WhatsApp usa número e mensagem configurados e codificação correta.
- Eventos de clique não serão tratados como compra ou lead concluído.

### Analytics e experimentação

Eventos propostos:

- view_landing;
- click_primary_cta;
- start_lead_form;
- form_error;
- submit_lead;
- click_whatsapp;
- click_checkout;
- view_thank_you;

Regras:

- IDs e providers ficam desligados por padrão.
- GA4, GTM, Meta Pixel, RD Station ou CRM entram como módulos contratados.
- Tags não essenciais respeitam estratégia de consentimento aplicável.
- Uma variante será nova configuração versionada, não mutação silenciosa.
- Resultado deverá registrar período, fonte de tráfego e conversão definida; o template não calculará significância.
- Parâmetros UTM ajudam atribuição, mas não são tratados como fonte infalível.

### SEO

- Landing de production terá title, description, canonical e Open Graph próprios.
- Conteúdo de campanhas duplicadas não será publicado em vários domínios sem revisão.
- Demo aplicará noindex; robots.txt não será usado como substituto de noindex.
- sitemap incluirá somente páginas indexáveis.
- JSON-LD será mínimo e verdadeiro; sem Product, Review, Offer ou preço fictício.

## Design e experiência

- Direção: alto contraste, ritmo vertical e foco em uma ação.
- Paleta demo: grafite profundo, violeta intenso, coral e branco quente.
- Tipografia: títulos expressivos e corpo simples, sem sacrificar leitura.
- Hero: oferta e CTA visíveis, sem vídeo pesado obrigatório.
- Componentes: barra de confiança, cards de benefício, passos, prova, oferta, FAQ, formulário e CTA móvel.
- Movimento: revelações leves e feedback; sem animação longa, scroll hijacking ou contador artificial.
- Mobile: CTA e formulário fáceis de tocar, sem barra fixa encobrindo conteúdo.
- Linguagem: específica e verificável, sem superlativos, culpa, dark patterns ou urgência falsa.

## Tópicos e dependências

Estados permitidos:

- [ ] Planejada
- [>] Liberada
- [~] Em desenvolvimento
- [?] Aguardando validação
- [x] Concluída
- [!] Bloqueada
- [-] Cancelada

### ETAPA-001 — Fundação orientada a oferta e campanha

Estado: [>] Liberada

Objetivo:

- Criar o projeto Astro estático e os contratos centrais de site, campanha e modo de execução.

Situação atual:

- A pasta contém somente este plano; não existe aplicação, oferta ou integração.

Situação esperada:

- Existe aplicação instalável que gera dist e renderiza uma landing mínima a partir de siteConfig e campaignConfig.

Áreas envolvidas:

- package.json, astro.config.mjs, tsconfig.json, src/pages, src/layouts, src/config/site.ts, src/config/campaign.ts, public e README.md.

Comportamentos e critérios de aceite:

- Versões estáveis de Node e dependências estão fixadas e documentadas.
- Instalação limpa, lint, type-check e build terminam sem erro.
- O build gera dist.
- Marca, oferta, público, benefício, CTA, domínio e modo vêm dos contratos tipados.
- demo mostra aviso, aplica noindex e desliga coleta.
- production rejeita placeholders essenciais.
- Não existe SSR, segredo público ou dependência de runtime da Vercel.

Dependências:

- Nenhuma.

Restrições:

- Não criar page builder, backend ou abstração de integração ainda não necessária.

Fora do escopo:

- Design final, copy completa, formulário real, tracking e deploy.

Validação mínima:

- Executar instalação limpa, lint, type-check e build; abrir dist nos modos demo e production controlado.

### ETAPA-002 — Sistema visual de conversão

Estado: [ ] Planejada

Objetivo:

- Criar tokens, primitives, shell e componentes básicos com hierarquia clara de CTA.

Situação atual:

- Após a ETAPA-001 haverá somente a fundação e conteúdo mínimo.

Situação esperada:

- A landing possui linguagem visual própria, responsiva, acessível e diferente dos demais templates.

Áreas envolvidas:

- src/styles/theme.css, src/layouts, src/components/ui, src/components/layout e assets.

Comportamentos e critérios de aceite:

- Cores, fontes, espaços, raios, sombras e motion são configuráveis por tokens.
- CTA primário, secundário e links têm hierarquia consistente.
- Skip link, foco visível e landmarks semânticos existem.
- Layout funciona em 320, 360, 768, 1024 e 1440 px.
- CTA móvel não cobre formulário, FAQ ou rodapé.
- prefers-reduced-motion remove movimento não essencial.
- Nenhuma animação bloqueia conteúdo ou interação.

Dependências:

- ETAPA-001.

Restrições:

- Evitar dependência de biblioteca de animação se CSS atender.

Fora do escopo:

- Narrativa completa, formulário e tracking.

Validação mínima:

- Inspeção visual nas larguras de referência e percurso de teclado no shell e CTAs.

### ETAPA-003 — Narrativa persuasiva modular

Estado: [ ] Planejada

Objetivo:

- Implementar a jornada completa em seções reordenáveis e opcionais, sem perder coerência.

Situação atual:

- Existe sistema visual, mas não a sequência de convencimento.

Situação esperada:

- A landing conduz da proposta ao CTA e aceita presets sem duplicar sua estrutura.

Áreas envolvidas:

- src/components/sections, src/content, src/config/campaign.ts e src/pages/index.astro.

Comportamentos e critérios de aceite:

- Hero, problema, solução, benefícios, processo, entregáveis, prova permitida, oferta, FAQ e CTA podem ser compostos.
- O build valida IDs, módulos obrigatórios e combinações inválidas.
- Seções opcionais podem ser removidas sem espaço vazio ou referência quebrada.
- Presets de serviço profissional, solução B2B e evento ou produto digital são documentados.
- Conteúdo demonstrativo é sinalizado.
- Não há urgência, prova, preço, desconto, bônus ou garantia fictícios.
- O documento mantém um único H1 e headings coerentes.

Dependências:

- ETAPA-002.

Restrições:

- Configuração não aceitará HTML arbitrário nem execução de código.

Fora do escopo:

- Copy definitiva do cliente e motor visual de edição.

Validação mínima:

- Gerar todos os presets e combinações sem preço, sem prova e sem garantia; revisar narrativa e rotas.

### ETAPA-004 — Formulário, CTAs, atribuição e confirmação

Estado: [ ] Planejada

Objetivo:

- Implementar a ação de conversão, preservar atribuição permitida e confirmar resultado real.

Situação atual:

- CTAs e seções existem, mas ainda não há integração ou estado de conversão.

Situação esperada:

- Lead, WhatsApp e checkout externo funcionam conforme o objetivo configurado, sem fingir sucesso.

Áreas envolvidas:

- src/components/forms, src/lib/forms, src/lib/utm, src/lib/urls, src/pages/obrigado.astro e configuração de providers.

Comportamentos e critérios de aceite:

- Formulário tem labels e estados inicial, inválido, enviando, sucesso, erro e indisponível.
- O modo demo não coleta PII e informa o comportamento.
- Production usa endpoint substituível, validação servidor e antispam.
- UTMs aceitas são preservadas, normalizadas e limitadas.
- A página de obrigado não recebe PII por query string.
- Só há evento de submit_lead após confirmação real.
- Links de WhatsApp e checkout usam lista explícita de permissões e codificação correta.
- Falha do provider não apaga imediatamente os campos que o usuário precisa corrigir.

Dependências:

- ETAPA-003.

Restrições:

- Conta, domínio, chave e destino de cada integração pertencem ao cliente.

Fora do escopo:

- Checkout próprio, CRM interno e automação pós-lead.

Validação mínima:

- Exercitar estados e objetivos, UTMs válidas e inválidas, falha de provider, modo demo e página de obrigado.

### ETAPA-005 — Analytics e experimentação controlada

Estado: [ ] Planejada

Objetivo:

- Preparar eventos e variantes versionadas sem construir plataforma de testes.

Situação atual:

- A conversão funciona, mas não existe contrato de medição.

Situação esperada:

- Eventos são previsíveis, opcionais e auditáveis; uma variante pode ser criada por configuração.

Áreas envolvidas:

- src/lib/analytics, configuração de campanha, consentimento aplicável e docs/CAMPAIGN_CHECKLIST.md.

Comportamentos e critérios de aceite:

- Taxonomia de eventos, gatilhos e parâmetros permitidos está documentada.
- Nenhum pixel ou analytics carrega sem provider e ID válidos.
- Tags de marketing respeitam consentimento quando exigido.
- view_thank_you não é duplicado por reidratação ou navegação.
- Uma variante possui identificador versionado e não altera silenciosamente a original.
- O guia diferencia clique, lead confirmado, checkout iniciado e venda.
- Não existe cálculo de significância ou promessa automática de vencedor.

Dependências:

- ETAPA-004.

Restrições:

- Scripts de terceiros devem ter impacto de performance medido e justificável.

Fora do escopo:

- Mídia paga, dashboard, heatmap, replay e plataforma A/B.

Validação mínima:

- Inspecionar data layer ou adapter em modo de teste, confirmar ausência de duplicidade e comparar build com tracking desligado.

### ETAPA-006 — SEO, acessibilidade, privacidade e orçamento de desempenho

Estado: [ ] Planejada

Objetivo:

- Consolidar qualidade técnica e impedir que scripts, mídia ou conteúdo de campanha degradem a experiência.

Situação atual:

- A jornada e medição existem, mas falta validação transversal.

Situação esperada:

- Demo permanece seguro e fora do índice; production está tecnicamente pronto para revisão de publicação.

Áreas envolvidas:

- Layouts, metadata, sitemap, robots, imagens, fontes, ilhas, formulário, política e scripts de terceiros.

Comportamentos e critérios de aceite:

- production tem title, description, canonical e Open Graph próprios.
- demo aplica noindex; sitemap não promove conteúdo fictício.
- JSON-LD contém somente oferta e entidade reais, quando aplicável.
- Não há erro crítico conhecido em auditoria automatizada, complementada por teclado, foco e reflow.
- Imagens têm licença, dimensões, alt e variantes otimizadas.
- Vídeos e widgets não bloqueiam LCP e possuem fallback.
- Metas de LCP, INP e CLS estão registradas e medições de laboratório não mostram regressões evidentes.
- Política e tratamento de UTMs e leads estão documentados como modelo sujeito a revisão.
- production não contém prova, preço ou promessa demonstrativa.

Dependências:

- ETAPA-003, ETAPA-004 e ETAPA-005.

Restrições:

- Não prometer nota Lighthouse, conversão, ROI, ranking ou conformidade jurídica automática.

Fora do escopo:

- Certificação formal, pentest, consultoria jurídica e otimização contínua de campanha.

Validação mínima:

- Build de production, auditoria de rede, teclado, reflow, metadata, noindex, formulário e páginas representativas.

### ETAPA-007 — Presets, clonagem, entrega e publicação

Estado: [ ] Planejada

Objetivo:

- Entregar processo repetível de nova campanha e publicação reversível com aprovação humana.

Situação atual:

- O template está funcional, mas não há procedimento formal de handoff e operação.

Situação esperada:

- Outro desenvolvedor cria uma campanha a partir de um preset, valida integrações e entrega uma instância independente.

Áreas envolvidas:

- README.md, docs/CUSTOMIZATION.md, docs/CAMPAIGN_CHECKLIST.md, docs/DEPLOYMENT.md, inventário de assets e configuração do host.

Comportamentos e critérios de aceite:

- Guia cobre oferta, público, módulos, identidade, formulário, UTMs, analytics, domínio e página de obrigado.
- Checklist impede publicar conteúdo fictício, noindex, canonical antigo, endpoint demo ou IDs de outra campanha.
- Presets não duplicam o código estrutural.
- Custos, limites, conta responsável, domínio e rollback do host são registrados.
- Assets e dependências têm licenças inventariadas.
- Publicação exige aprovação humana da oferta, prova, preço, destino, política, tracking e hospedagem.

Dependências:

- ETAPA-006.

Restrições:

- Este tópico não autoriza deploy, domínio, criação de conta, commit, push, anúncio ou gasto de mídia.

Fora do escopo:

- Operação da campanha, compra de tráfego, análise contínua e suporte recorrente.

Validação mínima:

- Clonar em pasta temporária, aplicar cada preset, gerar dist e revisar o checklist; pedir autorização antes de publicação real.

## Riscos, restrições e decisões

| Item | Tratamento |
|---|---|
| Vercel Hobby | É restrito a uso pessoal e não comercial; uma landing para vender serviços ou captar clientes não se enquadra. |
| Gratuidade | Netlify Free permite projeto comercial com créditos; Cloudflare Pages Free é tecnicamente amplo, mas exige aceite de termos, conta adequada e tolerância à ausência de SLA. Revalidar no deploy. |
| Limites gratuitos | Tráfego pago pode exceder limites rapidamente. Produção precisa de monitoramento e plano de contingência. |
| Formulário estático | Exige provider ou função externa. Demo não coleta; production usa conta e chaves do cliente. |
| Pixels | Podem prejudicar performance e privacidade. São opcionais, condicionados e medidos. |
| Conteúdo enganoso | Build de production e checklist barram placeholders, falsa prova, urgência e garantia. |
| Duplicação de campanha | Variantes são versionadas e canonicals revisados; não publicar várias cópias indexáveis sem estratégia. |
| Checkout | Sempre externo e limitado a domínios permitidos; o template não processa cartão. |
| Propriedade intelectual | Reuso depende de contrato que preserve a base preexistente; consultar profissional jurídico. |
| Conversão | O template melhora fundamentos, mas resultado depende de oferta, copy, tráfego, prova e operação. |

Decisões necessárias somente antes de production:

- oferta, público, promessa, preço e garantia reais;
- provas, imagens e autorizações;
- objetivo de conversão e destino principal;
- endpoint, antispam e destinatário dos leads;
- domínio de checkout ou WhatsApp;
- providers e IDs de analytics ou CRM;
- host, conta responsável, limites e orçamento;
- texto de privacidade e consentimento;
- autorização explícita de deploy e, separadamente, de mídia paga.

Não há tópico bloqueado neste momento.

## Fontes técnicas oficiais

- [Astro — arquitetura para sites de conteúdo](https://docs.astro.build/en/concepts/why-astro/)
- [Astro — integração React](https://docs.astro.build/en/guides/integrations-guide/react/)
- [Astro — imagens no build](https://docs.astro.build/en/guides/images/)
- [Google — fundamentos de SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google — SEO para JavaScript e pré-renderização](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google — uso correto de noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=pt-br)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Vercel — termos atuais](https://vercel.com/legal/terms)
- [Vercel — definição de uso comercial](https://vercel.com/docs/limits/fair-use-guidelines)
- [Cloudflare Pages — limites](https://developers.cloudflare.com/pages/platform/limits/)
- [Netlify — projetos comerciais no plano Free](https://www.netlify.com/blog/introducing-netlify-free-plan/)
- [Cloudflare Turnstile — planos](https://developers.cloudflare.com/turnstile/plans/)
- [Resend — limites gratuitos](https://resend.com/docs/knowledge-base/what-is-resend-pricing)
- [Formspree — limites de conta](https://help.formspree.io/articles/account-management/account-limits/)

## Handoff

O agente de implementação deverá executar um tópico por vez e atualizar somente o estado e as evidências daquele tópico. O ponto inicial seguro é ETAPA-001 — Fundação orientada a oferta e campanha.

Este documento não autoriza publicação, compra de mídia ou integração externa e nenhum código foi implementado durante sua criação.
