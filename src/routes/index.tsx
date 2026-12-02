import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { CartDrawer } from "@/components/vivaz/CartDrawer";
import { CatalogSection } from "@/components/vivaz/CatalogSection";
import { Footer } from "@/components/vivaz/Footer";
import { Header } from "@/components/vivaz/Header";
import { HeroSection } from "@/components/vivaz/HeroSection";
import { PhysicalStoreSection } from "@/components/vivaz/PhysicalStoreSection";
import { ProductDetailModal } from "@/components/vivaz/ProductDetailModal";
import { STORE_CONFIG } from "@/config/store.config";
import { INITIAL_PRODUCTS, type Product, type ProductCategory } from "@/data/products";
import type { CartItem } from "@/lib/cart-utils";

const CART_STORAGE_KEY = `${STORE_CONFIG.slug}_cart_v1`;
const FAVORITES_STORAGE_KEY = `${STORE_CONFIG.slug}_favorites_v1`;

interface HomeSearch {
  produto?: string;
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const produto = typeof search["produto"] === "string" ? search["produto"] : undefined;
    return produto ? { produto } : {};
  },
  head: () => ({
    meta: [
      { title: `${STORE_CONFIG.name} — Streetwear & Moda Masculina em Timóteo` },
      {
        name: "description",
        content:
          "Boutique masculina de moda urbana, camisetas oversized de atitude, grifes selecionadas e tênis de molas. Peça pelo WhatsApp ou retire em Cachoeira do Vale.",
      },
      {
        property: "og:title",
        content: `${STORE_CONFIG.name} — Streetwear & Moda Masculina`,
      },
      {
        property: "og:description",
        content:
          "Grifes selecionadas, camisetas com identidade e tênis de molas que impõem respeito.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
  }),
  component: VivazStorePage,
});

function VivazStorePage() {
  const { produto: sharedProductId } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("Todos");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showingFavoritesOnly, setShowingFavoritesOnly] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed as CartItem[]);
      }
      const savedFavs = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (savedFavs) {
        const parsedFavs: unknown = JSON.parse(savedFavs);
        if (Array.isArray(parsedFavs)) setFavorites(parsedFavs as string[]);
      }
    } catch {
      // Ignore malformed storage
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites, storageReady]);

  useEffect(() => {
    if (!sharedProductId) return;
    const found = INITIAL_PRODUCTS.find((p) => p.id === sharedProductId);
    if (found) {
      setActiveProduct(found);
    }
  }, [sharedProductId]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return INITIAL_PRODUCTS.filter((product) => {
      if (showingFavoritesOnly && !favorites.includes(product.id)) return false;
      if (selectedCategory !== "Todos" && product.category !== selectedCategory) return false;
      if (selectedSize && !product.sizes.includes(selectedSize)) return false;
      if (normalizedQuery) {
        const haystack = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedSize, searchQuery, showingFavoritesOnly, favorites]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectQuickNav = (section: "inicio" | "drop" | "catalogo" | "grifes" | "loja") => {
    if (section === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (section === "loja") {
      scrollToElement("loja-fisica");
      return;
    }
    setShowingFavoritesOnly(false);
    setSelectedSize(null);
    setSearchQuery("");
    if (section === "drop") {
      setSelectedCategory("Camisetas Frases");
    } else if (section === "grifes") {
      setSelectedCategory("Grifes (Nike / Lacoste / Hilfiger)");
    } else {
      setSelectedCategory("Todos");
    }
    scrollToElement("catalogo");
  };

  const handleFocusSearch = () => {
    scrollToElement("catalogo");
    window.setTimeout(() => searchInputRef.current?.focus(), 250);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const handleOpenProduct = (product: Product) => {
    setActiveProduct(product);
    void navigate({ search: { produto: product.id }, replace: true });
  };

  const handleCloseProduct = () => {
    setActiveProduct(null);
    if (sharedProductId) {
      void navigate({ search: {}, replace: true });
    }
  };

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          size,
          price: product.price,
          image: product.images[0] ?? "",
          quantity: 1,
        },
      ];
    });
    toast.success(`${product.brand} (Tam. ${size}) adicionado à sacola!`);
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        cartCount={cartCount}
        favoritesCount={favorites.length}
        showingFavoritesOnly={showingFavoritesOnly}
        onToggleFavoritesOnly={() => {
          setShowingFavoritesOnly((prev) => !prev);
          scrollToElement("catalogo");
        }}
        onOpenCart={() => setCartOpen(true)}
        onFocusSearch={handleFocusSearch}
        onSelectQuickNav={handleSelectQuickNav}
      />

      <main>
        <HeroSection onExploreClick={() => handleSelectQuickNav("catalogo")} />

        <CatalogSection
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showingFavoritesOnly={showingFavoritesOnly}
          onClearFavoritesOnly={() => setShowingFavoritesOnly(false)}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenProduct={handleOpenProduct}
          searchInputRef={searchInputRef}
        />

        <PhysicalStoreSection />
      </main>

      <Footer onSelectQuickNav={handleSelectQuickNav} />

      <ProductDetailModal
        product={activeProduct}
        onClose={handleCloseProduct}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
