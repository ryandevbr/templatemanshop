# Vivaz — Streetwear & Moda Masculina (`templatemanshop`)

Template multi-tenant de moda masculina e dark streetwear conectado ao **Supabase Central**, com sacola integrada ao WhatsApp, tema HSL dinâmico, painel administrativo completo (`/admin`) e Splash Screen cinematográfica reutilizável.

## Variáveis de ambiente

Copie `.env.example` para `.env` e preencha:

- `VITE_STORE_SLUG`: identificador único da loja no Supabase Central (ex.: `vivaz`)
- `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`: credenciais públicas do projeto Supabase Central
- `GROQ_API_KEY` / `GEMINI_API_KEY` / `OPENROUTER_API_KEY` (opcionais, somente no servidor): preenchimento inteligente de produtos por IA no `/admin`

## Desenvolvimento local

```sh
npm install
npm run dev
```

## Build de produção

```sh
npm run build
```
