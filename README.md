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

```
templatemanshop
├─ .prettierignore
├─ .prettierrc
├─ bunfig.toml
├─ components.json
├─ eslint.config.js
├─ package-lock.json
├─ package.json
├─ public
│  ├─ favicon.png
│  ├─ og-image.jpg
│  └─ robots.txt
├─ README.md
├─ src
│  ├─ assets
│  │  ├─ hero-vivaz.jpg
│  │  ├─ prod-mizuno-ls.jpg
│  │  ├─ prod-nike-metallic.jpg
│  │  ├─ prod-polo-lacoste.jpg
│  │  ├─ prod-tee-livrou.jpg
│  │  ├─ prod-tee-mae.jpg
│  │  └─ prod-tommy-white.jpg
│  ├─ components
│  │  ├─ admin
│  │  │  ├─ AdminLoginForm.tsx
│  │  │  ├─ BulkPromoPanel.tsx
│  │  │  ├─ CatalogPdfModal.tsx
│  │  │  ├─ StoreBrandLogo.tsx
│  │  │  └─ StoryCardModal.tsx
│  │  ├─ admin-panel.tsx
│  │  ├─ batch-import-dialog.tsx
│  │  ├─ ui
│  │  │  ├─ accordion.tsx
│  │  │  ├─ alert-dialog.tsx
│  │  │  ├─ alert.tsx
│  │  │  ├─ aspect-ratio.tsx
│  │  │  ├─ avatar.tsx
│  │  │  ├─ badge.tsx
│  │  │  ├─ breadcrumb.tsx
│  │  │  ├─ button.tsx
│  │  │  ├─ calendar.tsx
│  │  │  ├─ card.tsx
│  │  │  ├─ carousel.tsx
│  │  │  ├─ chart.tsx
│  │  │  ├─ checkbox.tsx
│  │  │  ├─ collapsible.tsx
│  │  │  ├─ command.tsx
│  │  │  ├─ context-menu.tsx
│  │  │  ├─ dialog.tsx
│  │  │  ├─ drawer.tsx
│  │  │  ├─ dropdown-menu.tsx
│  │  │  ├─ form.tsx
│  │  │  ├─ hover-card.tsx
│  │  │  ├─ input-otp.tsx
│  │  │  ├─ input.tsx
│  │  │  ├─ label.tsx
│  │  │  ├─ menubar.tsx
│  │  │  ├─ navigation-menu.tsx
│  │  │  ├─ pagination.tsx
│  │  │  ├─ popover.tsx
│  │  │  ├─ progress.tsx
│  │  │  ├─ radio-group.tsx
│  │  │  ├─ resizable.tsx
│  │  │  ├─ scroll-area.tsx
│  │  │  ├─ select.tsx
│  │  │  ├─ separator.tsx
│  │  │  ├─ sheet.tsx
│  │  │  ├─ sidebar.tsx
│  │  │  ├─ skeleton.tsx
│  │  │  ├─ slider.tsx
│  │  │  ├─ sonner.tsx
│  │  │  ├─ switch.tsx
│  │  │  ├─ table.tsx
│  │  │  ├─ tabs.tsx
│  │  │  ├─ textarea.tsx
│  │  │  ├─ toggle-group.tsx
│  │  │  ├─ toggle.tsx
│  │  │  └─ tooltip.tsx
│  │  ├─ vivaz
│  │  │  ├─ CartDrawer.tsx
│  │  │  ├─ CatalogSection.tsx
│  │  │  ├─ Footer.tsx
│  │  │  ├─ Header.tsx
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ PhysicalStoreSection.tsx
│  │  │  └─ ProductDetailModal.tsx
│  │  └─ VivazSplashScreen.tsx
│  ├─ config
│  │  └─ store.config.ts
│  ├─ data
│  │  ├─ admin-defaults.ts
│  │  └─ products.ts
│  ├─ hooks
│  │  └─ use-mobile.tsx
│  ├─ lib
│  │  ├─ auth-context.tsx
│  │  ├─ batch-retry.ts
│  │  ├─ cart-utils.ts
│  │  ├─ normalize-image.ts
│  │  ├─ store-theme.ts
│  │  ├─ supabase.ts
│  │  ├─ tenant-auth.ts
│  │  └─ utils.ts
│  ├─ router.tsx
│  ├─ routes
│  │  ├─ admin.tsx
│  │  ├─ api
│  │  │  └─ analyze-product.ts
│  │  ├─ index.tsx
│  │  ├─ login.tsx
│  │  ├─ OrderSummary.tsx
│  │  ├─ README.md
│  │  └─ __root.tsx
│  ├─ routeTree.gen.ts
│  ├─ server
│  │  └─ analyze-product.server.ts
│  ├─ services
│  │  ├─ aiProductService.ts
│  │  ├─ authService.ts
│  │  ├─ catalogOptionsService.ts
│  │  ├─ couponService.ts
│  │  ├─ storageService.ts
│  │  └─ storeService.ts
│  ├─ start.ts
│  ├─ styles.css
│  ├─ test
│  │  ├─ app-routing.test.tsx
│  │  ├─ cart-utils.test.ts
│  │  ├─ multi-tenant.test.tsx
│  │  └─ setup.ts
│  ├─ types
│  │  └─ index.ts
│  ├─ utils
│  │  ├─ generateCatalogPdf.ts
│  │  ├─ generateStoryCard.ts
│  │  ├─ imageCompressor.ts
│  │  └─ productStatus.ts
│  └─ vite-env.d.ts
├─ tsconfig.json
├─ vercel.json
├─ vite.config.ts
└─ vitest.config.ts

```