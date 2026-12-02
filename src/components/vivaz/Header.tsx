import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { STORE_CONFIG } from "@/config/store.config";

interface HeaderProps {
  cartCount: number;
  favoritesCount: number;
  showingFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  onOpenCart: () => void;
  onFocusSearch: () => void;
  onSelectQuickNav: (section: "inicio" | "drop" | "catalogo" | "grifes" | "loja") => void;
}

const NAV_ITEMS: Array<{
  id: "inicio" | "drop" | "catalogo" | "grifes" | "loja";
  label: string;
}> = [
  { id: "inicio", label: "Início" },
  { id: "drop", label: "Drop & Lançamentos" },
  { id: "catalogo", label: "Catálogo" },
  { id: "grifes", label: "Tênis & Grifes" },
  { id: "loja", label: "Loja Física" },
];

export function Header({
  cartCount,
  favoritesCount,
  showingFavoritesOnly,
  onToggleFavoritesOnly,
  onOpenCart,
  onFocusSearch,
  onSelectQuickNav,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: "inicio" | "drop" | "catalogo" | "grifes" | "loja") => {
    setMobileMenuOpen(false);
    onSelectQuickNav(id);
  };

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-[11px] font-semibold tracking-widest text-primary-foreground uppercase sm:text-xs">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5">
          <span>🔥 NOVO DROP DISPONÍVEL · USE O CUPOM</span>
          <strong className="rounded bg-background/25 px-1.5 py-0.5 font-bold tracking-wider">
            {STORE_CONFIG.announcement.couponCode}
          </strong>
          <span>E GANHE {STORE_CONFIG.announcement.discountPercent}% OFF NA PRIMEIRA COMPRA</span>
        </span>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:flex lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary/60 hover:text-primary lg:hidden"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("inicio")}
              className="flex min-w-0 items-center gap-2.5 text-left"
              aria-label={`${STORE_CONFIG.name} — Início`}
            >
              <img
                src={STORE_CONFIG.logoUrl}
                alt={`Logo ${STORE_CONFIG.name}`}
                className="h-11 w-11 shrink-0 rounded-full object-contain sm:h-12 sm:w-12"
              />
              <span className="truncate font-display text-xl font-bold tracking-[0.22em] text-foreground uppercase sm:text-2xl">
                {STORE_CONFIG.name}
              </span>
            </button>
          </div>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onFocusSearch}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              aria-label="Buscar produtos"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggleFavoritesOnly}
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
                showingFavoritesOnly
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-card text-foreground hover:border-primary/60 hover:text-primary"
              }`}
              aria-label="Favoritos"
              aria-pressed={showingFavoritesOnly}
            >
              <Heart className={`h-4 w-4 ${showingFavoritesOnly ? "fill-primary" : ""}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-primary-foreground">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex h-10 items-center gap-2 rounded-md border border-primary/50 bg-card px-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:border-primary hover:bg-primary/10"
              aria-label="Abrir sacola"
            >
              <ShoppingBag className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">Sacola</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="border-t border-border bg-background px-4 py-3 lg:hidden"
            aria-label="Menu mobile"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="rounded-md px-3 py-2.5 text-left font-display text-sm tracking-[0.16em] text-foreground uppercase transition-colors hover:bg-card hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}