# SZ4 Growth Marketing Landing Page

Landing page institucional e comercial da SZ4 Growth Marketing, criada em Next.js, Tailwind CSS e Framer Motion.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse:

```bash
http://localhost:3000
```

## Como publicar na Vercel

1. Crie um repositório no GitHub.
2. Envie estes arquivos para o repositório.
3. Conecte o repositório na Vercel.
4. Configure o domínio depois.

## Ajustes obrigatórios antes de publicar

### WhatsApp

No arquivo `components/LandingPage.tsx`, troque:

```ts
https://wa.me/5500000000000
```

pelo número correto da SZ4, com DDI e DDD.

Exemplo:

```ts
https://wa.me/5514999999999
```

### Formulário

O formulário está preparado com Formspree como exemplo:

```html
https://formspree.io/f/SEU_ENDPOINT_AQUI
```

Troque pelo endpoint real do formulário, webhook, CRM ou automação.

### Pixels e mensuração

Adicionar depois:

- Google Tag Manager
- Google Analytics
- Meta Pixel
- Eventos de clique em WhatsApp
- Evento de envio de formulário
- UTMs
- Scroll depth

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
