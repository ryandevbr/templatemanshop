import {
  getDefaultAnnouncement,
  getDefaultBannerAlt,
  getHeroImages,
  getStoreCoupons,
  getStoreEnableRental,
} from "@/config/store.config";
import { INITIAL_PRODUCTS, type CatalogDemoProduct } from "@/data/products";
import type {
  AdminProduct,
  Banner,
  Coupon,
  StoreData,
  StorePromotion,
} from "@/types";

export const defaultPromotion: StorePromotion = {
  promo_active: false,
  promo_badge: "DROP ESPECIAL",
  promo_title: "",
  promo_description: "",
  promo_highlight: "",
  promo_cta_label: "Explorar o Drop",
  promo_cta_type: "vitrine",
};

export const emptyStoreData: StoreData = {
  products: [],
  coupons: [],
  banners: [],
  announcement: {
    active: Boolean(getDefaultAnnouncement()),
    text: getDefaultAnnouncement(),
    link: "#catalogo",
  },
  has_settings_row: false,
  promotion: { ...defaultPromotion },
  enable_rental: getStoreEnableRental(),
  first_viewed_at: null,
  view_count: 0,
  profile: { name: "Administrador", email: "", avatar: "" },
};

export function demoProductToAdminProduct(item: CatalogDemoProduct, idx: number): AdminProduct {
  const safeSizes = Array.isArray(item.sizes) ? item.sizes : [];
  const safeImages = Array.isArray(item.images) && item.images.length > 0 ? item.images : [];
  const primaryImage = safeImages[0] ?? "";

  return {
    id: item.id || `demo-${idx + 1}`,
    name: item.name ?? "",
    sku: `VVZ-${String(idx + 1).padStart(3, "0")}`,
    category: item.category || "Camisetas Oversized",
    material: item.material || "Algodão 30.1 Penteado",
    price: Number(item.price ?? 0),
    sale_price: 0,
    is_on_sale: false,
    sale_label: item.badge ?? "",
    listing_type: "sale",
    rental_price: null,
    rental_period: null,
    image_url: primaryImage,
    images: safeImages,
    description: item.description ?? "",
    active: true,
    featured: Boolean(item.isNewDrop),
    in_stock: true,
    characteristics: [
      ...(item.brand ? [{ attribute: "Marca", value: item.brand }] : []),
      ...(item.color ? [{ attribute: "Cor", value: item.color }] : []),
      ...(item.badge ? [{ attribute: "Destaque", value: item.badge }] : []),
    ],
    sizes: safeSizes,
  };
}

const defaultBannerAlt = getDefaultBannerAlt();

const initialBanners: Banner[] = getHeroImages().map((imageUrl, idx) => ({
  id: `hero-${idx + 1}`,
  image_url: imageUrl,
  mobile_image_url: null,
  alt: defaultBannerAlt,
  active: true,
  filter: "",
  display_order: idx,
}));

const initialCoupons: Coupon[] = Object.entries(getStoreCoupons()).map(([code, value], idx) => ({
  id: `coupon-${idx + 1}`,
  code: code.toUpperCase().replace(/\s/g, ""),
  type: "percent",
  value: Number(value) || 0,
  min_order_value: 0,
  expires_at: "",
  active: true,
  allow_on_sale: true,
}));

export const initialAdminStoreData: StoreData = {
  products: (Array.isArray(INITIAL_PRODUCTS) ? INITIAL_PRODUCTS : []).map(
    demoProductToAdminProduct,
  ),
  coupons: initialCoupons,
  banners: initialBanners,
  announcement: {
    active: Boolean(getDefaultAnnouncement()),
    text: getDefaultAnnouncement(),
    link: "#catalogo",
  },
  has_settings_row: false,
  promotion: { ...defaultPromotion },
  enable_rental: getStoreEnableRental(),
  first_viewed_at: null,
  view_count: 0,
  profile: { name: "Administrador", email: "", avatar: "" },
};

export const money = (n: number) =>
  (Number.isFinite(n) ? n : 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const priceOf = (p: AdminProduct | null | undefined) => {
  if (!p) return 0;
  return p.is_on_sale && Number(p.sale_price) > 0
    ? Number(p.sale_price)
    : Number(p.price ?? 0) || 0;
};
