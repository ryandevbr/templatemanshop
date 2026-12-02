import { Heart, MessageCircle, Search, SlidersHorizontal, X } from "lucide-react";
import type { RefObject } from "react";
import { FILTER_SIZES, type Product } from "@/data/products";
import { buildWhatsAppDirectUrl, formatBRL, formatInstallment } from "@/lib/cart-utils";

interface CatalogSectionProps {
  products: Product[];
  totalProductsCount: number;
  loading?: boolean;
  categories: string[];
  availableSizes?: readonly string[];
  enableRental?: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  selectedSize: string | null;
  onSelectSize: (size: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showingFavoritesOnly: boolean;
  onClearFavoritesOnly: () => void;
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

export function CatalogSection({
  products,
  totalProductsCount,
  loading = false,
  categories,
  availableSizes = FILTER_SIZES,
  enableRental = false,
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  searchQuery,
  onSearchChange,
  showingFavoritesOnly,
  onClearFavoritesOnly,
  favorites,
  onToggleFavorite,
  onOpenProduct,
  searchInputRef,
}: CatalogSectionProps) {
  const safeProducts = Array.isArray(products) ? products : [];
  const safeCategories = Array.isArray(categories) && categories.length > 0 ? categories : ["Todos"];
  const safeSizes =
    Array.isArray(availableSizes) && availableSizes.length > 0 ? availableSizes : FILTER_SIZES;

  const hasActiveFilters =
    selectedCategory !== "Todos" ||
    selectedSize !== null ||
    searchQuery.trim() !== "" ||
    showingFavoritesOnly;

  const handleResetFilters = () => {
    onSelectCategory("Todos");
    onSelectSize(null);
    onSearchChange("");
    onClearFavoritesOnly();
  };

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            Catálogo Oficial
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground uppercase sm:text-4xl">
            {showingFavoritesOnly ? "Suas Peças Favoritas" : "Drop & Selecionados"}
          </h2>
        </div>

        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por nome, marca ou categoria..."
            aria-label="Buscar por nome, marca ou categoria"
            className="h-11 w-full rounded-md border border-border bg-card pr-10 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-7 space-y-4 border-y border-border py-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {safeCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? "border-primary bg-primary/15 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
              Tamanho:
            </span>
            {safeSizes.map((size) => {
              const isActive = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onSelectSize(isActive ? null : size)}
                  className={`min-w-9 rounded border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              Limpar filtros ({safeProducts.length} {safeProducts.length === 1 ? "peça" : "peças"})
            </button>
          )}
        </div>
      </div>

      {loading && safeProducts.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={`skeleton-${idx}`}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="aspect-[4/5] animate-pulse bg-muted" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
                <div className="h-7 w-28 animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      ) : totalProductsCount === 0 ? (
        <div className="mt-12 rounded-lg border border-border bg-card px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold tracking-wide text-foreground uppercase">
            Catálogo em atualização
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Novas peças estão chegando na vitrine. Chame no WhatsApp para consultar modelos e
            tamanhos disponíveis agora.
          </p>
          <a
            href={buildWhatsAppDirectUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase hover:bg-primary-hover"
          >
            <MessageCircle className="h-4 w-4" />
            Consultar no WhatsApp
          </a>
        </div>
      ) : safeProducts.length === 0 ? (
        <div className="mt-12 rounded-lg border border-border bg-card px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold tracking-wide text-foreground uppercase">
            Nenhuma peça encontrada com esses filtros
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Tente escolher outro tamanho, categoria ou limpar a busca para ver o catálogo completo.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 rounded-md bg-primary px-5 py-2.5 font-display text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase hover:bg-primary-hover"
          >
            Ver Todas as Peças
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {safeProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            const productSizes = Array.isArray(product.sizes) ? product.sizes : [];
            const productImages = Array.isArray(product.images) ? product.images : [];
            const coverImage = productImages[0] ?? "";
            const isRentalOnly = enableRental && product.listingType === "rental";
            const showRentalOption =
              enableRental &&
              (product.listingType === "rental" || product.listingType === "both") &&
              product.rentalPrice != null;

            return (
              <article
                key={product.id}
                className={`vivaz-card group flex flex-col overflow-hidden rounded-lg ${
                  product.soldOut ? "opacity-75" : ""
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-background">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="block h-full w-full text-left"
                    aria-label={`Ver detalhes de ${product.name}`}
                  >
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-muted text-xs text-muted-foreground uppercase">
                        Sem foto
                      </div>
                    )}
                  </button>

                  {product.badge && (
                    <span
                      className={`pointer-events-none absolute top-3 left-3 rounded px-2.5 py-1 font-display text-[11px] font-semibold tracking-[0.16em] uppercase ${
                        product.soldOut
                          ? "bg-muted text-muted-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-label={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                    className={`absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                      isFav
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background/75 text-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  className="flex flex-1 flex-col justify-between p-5 text-left"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                      {product.brand}
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {product.name}
                    </h3>

                    {productSizes.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {productSizes.map((size) => (
                          <span
                            key={size}
                            className="rounded border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-border pt-4">
                    {isRentalOnly && product.rentalPrice != null ? (
                      <>
                        <p className="font-display text-2xl font-bold tracking-wide text-foreground">
                          {formatBRL(product.rentalPrice)}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Aluguel{product.rentalPeriod ? ` · ${product.rentalPeriod}` : ""}
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-2">
                          <p className="font-display text-2xl font-bold tracking-wide text-foreground">
                            {formatBRL(product.price)}
                          </p>
                          {product.isOnSale && product.originalPrice > product.price && (
                            <span className="text-xs text-muted-foreground line-through">
                              {formatBRL(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          ou {formatInstallment(product.price)}
                        </p>
                        {showRentalOption && !isRentalOnly && product.rentalPrice != null && (
                          <p className="mt-1 text-[11px] font-medium text-primary">
                            Aluguel disponível: {formatBRL(product.rentalPrice)}
                            {product.rentalPeriod ? ` (${product.rentalPeriod})` : ""}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
