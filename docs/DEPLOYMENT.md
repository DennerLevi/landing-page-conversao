# Guia de Deploy

## Hosts suportados

### Netlify (recomendado para início)
1. Conecte o repositório
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Variáveis de ambiente: nenhuma necessária para demo

### Cloudflare Pages
1. Conecte o repositório
2. Build command: `npm run build`
3. Build output: `dist`
4. Variáveis de ambiente: nenhuma para demo

## Pré-requisitos

- Node.js >= 20
- npm >= 10

## Build local

```bash
npm install
npm run build     # gera dist/
npm run preview   # servidor local para testar
```

## Rollback

- Netlify: Deploys → Published → "Revert to this deploy"
- Cloudflare: Workers & Pages → Seu projeto → Deployments → "Rollback"

## Domínio

1. Compre o domínio no registrador de preferência
2. Aponte os DNS para o host escolhido
3. Configure SSL (automático em Netlify/Cloudflare)
4. Teste o HTTPS

## Limites gratuitos

| Host | Builds/mês | Largura de banda | Armazenamento |
|---|---|---|---|
| Netlify Free | 300 min | 100 GB | 100 GB |
| Cloudflare Pages Free | 500 | Ilimitado (uso justo) | 1 GB |

## Segurança

- Formulário usa o endpoint do cliente (nunca exponha chaves no frontend)
- Turnstile/reCAPTCHA opcional para proteger formulário
- Headers de segurança configuráveis no host
