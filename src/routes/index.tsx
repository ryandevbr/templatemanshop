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
import {
  ACTIVE_STORE_SLUG,
  MENSWEAR_SIZES,
  STORE_CONFIG,
  toggleQuickSize,
} from "@/config/store.config";
import { adminProductToStorefront, type Product } from "@/data/products";
import type { CartItem } from "@/lib/cart-utils";
import { applyStoreTheme } from "@/lib/store-theme";
import { mergeOptionValues, useCatalogOptions } from "@/services/catalogOptionsService";
import { useStore } from "@/services/storeService";

const CART_STORAGE_KEY = `${ACTIVE_STORE_SLUG}_cart_v1`;
const FAVORITES_STORAGE_KEY = `${ACTIVE_STORE_SLUG}_favorites_v1`;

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
      { title: `${STORE_CONFIG.name} — Streetwear & Moda Masculina` },
      {
        name: "description",
        content:
          STORE_CONFIG.hero?.subtitle ||
          "Boutique masculina de moda urbana, camisetas oversized de atitude, grifes selecionadas e tênis de molas.",
      },
      {
        property: "og:title",
        content: `${STORE_CONFIG.name} — Streetwear & Moda Masculina`,
      },
      {
        property: "og:description",
        content:
          STORE_CONFIG.hero?.subtitle ||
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

  const { data: storeData, loading: storeLoading } = useStore({ scope: "public" });
  const { categoryNames } = useCatalogOptions({ autoSeed: false });

  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showingFavoritesOnly, setShowingFavoritesOnly] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    applyStoreTheme(STORE_CONFIG.theme, STORE_CONFIG.name);
  }, []);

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

  const products = useMemo<Product[]>(() => {
    const raw = Array.isArray(storeData?.products) ? storeData.products : [];
    return raw.map((item) => adminProductToStorefront(item));
  }, [storeData?.products]);

  const banners = useMemo(() => {
    return Array.isArray(storeData?.banners) ? storeData.banners : [];
  }, [storeData?.banners]);

  const coupons = useMemo(() => {
    return Array.isArray(storeData?.coupons)
      ? storeData.coupons.filter((c) => Boolean(c && c.active))
      : [];
  }, [storeData?.coupons]);

  const categories = useMemo<string[]>(() => {
    const fromProducts = products.map((p) => p.category).filter(Boolean);
    const safeCatalogCategories = Array.isArray(categoryNames) ? categoryNames : [];
    const merged = mergeOptionValues(fromProducts, safeCatalogCategories);
    return ["Todos", ...merged.filter((item) => item.toLowerCase() !== "todos")];
  }, [products, categoryNames]);

  const availableSizes = useMemo<readonly string[]>(() => {
    const allSizes = new Set<string>();
    for (const product of products) {
      for (const s of Array.isArray(product.sizes) ? product.sizes : []) {
        if (s) allSizes.add(s);
      }
    }
    if (allSizes.size === 0) return MENSWEAR_SIZES;
    let ordered: string[] = [];
    for (const size of allSizes) {
      ordered = toggleQuickSize(ordered, size);
    }
    return ordered;
  }, [products]);

  useEffect(() => {
    if (!sharedProductId || products.length === 0) return;
    const found = products.find((p) => p.id === sharedProductId);
    if (found) {
      setActiveProduct(found);
    }
  }, [sharedProductId, products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (showingFavoritesOnly && !favorites.includes(product.id)) return false;
      if (selectedCategory !== "Todos" && product.category !== selectedCategory) return false;
      if (selectedSize && !(Array.isArray(product.sizes) && product.sizes.includes(selectedSize))) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = `${product.name} ${product.brand} ${product.category} ${product.material}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedSize, searchQuery, showingFavoritesOnly, favorites]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0),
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
      const dropCat = categories.find((c) => /drop|lan[cç]amento|camiseta/i.test(c));
      setSelectedCategory(dropCat ?? "Todos");
    } else if (section === "grifes") {
      const grifeCat = categories.find((c) => /grife|t[eê]nis|destaque/i.test(c));
      setSelectedCategory(grifeCat ?? "Todos");
    } else {
      setSelectedCategory("Todos");
    }
    scrollToElement("catalogo");
  };

  const handleSelectBannerFilter = (filterValue: string) => {
    const clean = filterValue.trim();
    if (!clean) {
      scrollToElement("catalogo");
      return;
    }
    const matchingCategory = categories.find(
      (cat) => cat.toLowerCase() === clean.toLowerCase(),
    );
    if (matchingCategory) {
      setSelectedCategory(matchingCategory);
      setSearchQuery("");
    } else {
      setSelectedCategory("Todos");
      setSearchQuery(clean);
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
    const safeSize = size || "Único";
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.size === safeSize,
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.size === safeSize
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
          size: safeSize,
          price: product.price,
          isOnSale: product.isOnSale,
          image: product.images[0] ?? "",
          quantity: 1,
        },
      ];
    });
    toast.success(`${product.name} (Tam. ${safeSize}) adicionado à sacola!`);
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
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size)),
    );
  };

  const announcementForHeader = storeData?.has_settings_row
    ? storeData.announcement
    : undefined;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        cartCount={cartCount}
        favoritesCount={favorites.length}
        showingFavoritesOnly={showingFavoritesOnly}
        announcement={announcementForHeader}
        onToggleFavoritesOnly={() => {
          setShowingFavoritesOnly((prev) => !prev);
          scrollToElement("catalogo");
        }}
        onOpenCart={() => setCartOpen(true)}
        onFocusSearch={handleFocusSearch}
        onSelectQuickNav={handleSelectQuickNav}
      />

      <main>
        <HeroSection
          banners={banners}
          promotion={storeData?.promotion ?? null}
          onExploreClick={() => handleSelectQuickNav("catalogo")}
          onSelectBannerFilter={handleSelectBannerFilter}
        />

        <CatalogSection
          products={filteredProducts}
          totalProductsCount={products.length}
          loading={storeLoading}
          categories={categories}
          availableSizes={availableSizes}
          enableRental={Boolean(storeData?.enable_rental)}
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
        enableRental={Boolean(storeData?.enable_rental)}
        onClose={handleCloseProduct}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cart}
        coupons={coupons}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
