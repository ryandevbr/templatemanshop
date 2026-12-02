import prodTeeMae from "@/assets/prod-tee-mae.jpg";
import prodTeeLivrou from "@/assets/prod-tee-livrou.jpg";
import prodMizunoLs from "@/assets/prod-mizuno-ls.jpg";
import prodPoloLacoste from "@/assets/prod-polo-lacoste.jpg";
import prodNikeMetallic from "@/assets/prod-nike-metallic.jpg";
import prodTommyWhite from "@/assets/prod-tommy-white.jpg";
import { MENSWEAR_SIZES, STORE_CONFIG } from "@/config/store.config";
import type { AdminProduct, ProductCharacteristic, ProductListingType } from "@/types";
import { isProductSoldOut } from "@/utils/productStatus";

export const FILTER_SIZES = MENSWEAR_SIZES;

export interface CatalogDemoProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  material?: string;
  badge: string;
  price: number;
  sizes: string[];
  color: string;
  description: string;
  images: string[];
  isNewDrop?: boolean;
}

export interface StorefrontProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  material: string;
  badge: string;
  price: number;
  originalPrice: number;
  isOnSale: boolean;
  listingType: ProductListingType;
  rentalPrice: number | null;
  rentalPeriod: string | null;
  sizes: string[];
  color: string;
  description: string;
  images: string[];
  characteristics: ProductCharacteristic[];
  featured: boolean;
  inStock: boolean;
  soldOut: boolean;
  raw: AdminProduct;
}

export type Product = StorefrontProduct;

function findCharacteristic(
  characteristics: ProductCharacteristic[],
  keys: string[],
): string {
  for (const item of characteristics) {
    const attr = String(item?.attribute ?? "").trim().toLowerCase();
    if (keys.some((k) => attr === k || attr.includes(k))) {
      const val = String(item?.value ?? "").trim();
      if (val) return val;
    }
  }
  return "";
}

export function adminProductToStorefront(raw: Partial<AdminProduct> | null | undefined): StorefrontProduct {
  const p = (raw && typeof raw === "object" ? raw : {}) as Partial<AdminProduct>;
  const sizes = Array.isArray(p.sizes)
    ? p.sizes.filter((s): s is string => typeof s === "string" && s.trim() !== "").map((s) => s.trim())
    : [];
  const characteristics = Array.isArray(p.characteristics)
    ? p.characteristics
        .filter((c): c is ProductCharacteristic => Boolean(c && typeof c === "object"))
        .map((c) => ({
          attribute: typeof c.attribute === "string" ? c.attribute.trim() : "",
          value: typeof c.value === "string" ? c.value.trim() : "",
        }))
    : [];
  const fallbackImg = typeof p.image_url === "string" ? p.image_url.trim() : "";
  const images =
    Array.isArray(p.images) && p.images.length > 0
      ? p.images.filter((img): img is string => typeof img === "string" && img.trim() !== "")
      : fallbackImg
        ? [fallbackImg]
        : [];

  const basePrice = Number.isFinite(Number(p.price)) ? Number(p.price) : 0;
  const salePrice = Number.isFinite(Number(p.sale_price)) ? Number(p.sale_price) : 0;
  const isOnSale = Boolean(p.is_on_sale) && salePrice > 0;
  const effectivePrice = isOnSale ? salePrice : basePrice;

  const listingType: ProductListingType =
    p.listing_type === "rental" || p.listing_type === "both" ? p.listing_type : "sale";
  const rentalPrice =
    p.rental_price != null && Number.isFinite(Number(p.rental_price)) && Number(p.rental_price) > 0
      ? Number(p.rental_price)
      : null;
  const rentalPeriod =
    typeof p.rental_period === "string" && p.rental_period.trim() !== ""
      ? p.rental_period.trim()
      : null;

  const normalizedAdmin: AdminProduct = {
    id: String(p.id ?? ""),
    name: typeof p.name === "string" ? p.name : "",
    sku: typeof p.sku === "string" ? p.sku : "",
    category:
      typeof p.category === "string" && p.category.trim() !== "" ? p.category.trim() : "Geral",
    material: typeof p.material === "string" ? p.material.trim() : "",
    price: basePrice,
    sale_price: salePrice,
    is_on_sale: Boolean(p.is_on_sale),
    sale_label: typeof p.sale_label === "string" ? p.sale_label.trim() : "",
    listing_type: listingType,
    rental_price: rentalPrice,
    rental_period: rentalPeriod,
    image_url: fallbackImg || images[0] || "",
    images,
    description: typeof p.description === "string" ? p.description : "",
    active: p.active !== false,
    featured: Boolean(p.featured),
    in_stock: p.in_stock !== false,
    sold_out: p.sold_out,
    soldOut: p.soldOut,
    characteristics,
    sizes,
  };

  const soldOut = isProductSoldOut(normalizedAdmin);
  const brand =
    findCharacteristic(characteristics, ["marca", "grife", "brand"]) ||
    normalizedAdmin.material ||
    STORE_CONFIG.name;
  const color = findCharacteristic(characteristics, ["cor", "color"]);
  const badge = soldOut
    ? "ESGOTADO"
    : isOnSale
      ? normalizedAdmin.sale_label || "OFERTA"
      : normalizedAdmin.sale_label ||
        (normalizedAdmin.featured ? "DROP NOVO" : normalizedAdmin.category);

  return {
    id: normalizedAdmin.id,
    name: normalizedAdmin.name,
    brand,
    category: normalizedAdmin.category,
    material: normalizedAdmin.material,
    badge,
    price: effectivePrice,
    originalPrice: basePrice,
    isOnSale,
    listingType,
    rentalPrice,
    rentalPeriod,
    sizes,
    color,
    description: normalizedAdmin.description,
    images,
    characteristics,
    featured: normalizedAdmin.featured,
    inStock: !soldOut,
    soldOut,
    raw: normalizedAdmin,
  };
}

export const INITIAL_PRODUCTS: CatalogDemoProduct[] = [
  {
    id: "camiseta-sonho-mae-preta",
    name: 'Camiseta Oversized "Se Esforçando Para Cada Sonho da Minha Mãe" — Preta',
    brand: "Vivaz Drop",
    category: "Camisetas Frases",
    material: "Algodão 30.1 Penteado",
    badge: "DROP NOVO",
    price: 89.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Preta",
    description:
      "Modelagem oversized em malha 100% algodão fio 30.1 penteado de alta gramatura, gola canelada reforçada e estampa em silk de alta definição com mensagem de correria e propósito.",
    images: [prodTeeMae, prodTeeMae],
    isNewDrop: true,
  },
  {
    id: "camiseta-deus-livrou-offwhite",
    name: 'Camiseta Street "Deus Me Livrou do Mal e Me Mostrou Quem É Quem" — Off-White/Preta',
    brand: "Vivaz Drop",
    category: "Camisetas Frases",
    material: "Malha Peruana / Suedine",
    badge: "MAIS PEDIDO",
    price: 89.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Off-White / Preta",
    description:
      "Caimento streetwear estruturado com toque macio, costura ombro a ombro e tipografia de impacto para quem valoriza atitude e autenticidade no visual diário.",
    images: [prodTeeLivrou, prodTeeLivrou],
    isNewDrop: true,
  },
  {
    id: "tenis-mizuno-wave-prophecy-ls",
    name: "Tênis Mizuno Wave Prophecy LS — Preto/Vermelho",
    brand: "Mizuno",
    category: "Tênis de Molas",
    material: "Mesh & Sintético",
    badge: "DROP NOVO",
    price: 349.9,
    sizes: ["39", "40", "41", "42", "43"],
    color: "Preto / Vermelho",
    description:
      "Cabedal respirável com sobreposições estruturadas e placa Wave integral em preto e vermelho carmesim. Máximo amortecimento, presença marcante e conforto o dia todo.",
    images: [prodMizunoLs, prodMizunoLs],
    isNewDrop: true,
  },
  {
    id: "polo-lacoste-live-piquet-preta",
    name: "Camiseta Polo Lacoste Live Piquet — Preta",
    brand: "Lacoste",
    category: "Grifes (Nike / Lacoste / Hilfiger)",
    material: "Piquet Premium",
    badge: "LACOSTE",
    price: 129.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Preta",
    description:
      "Tecido piquet premium encorpado com acabamento impecável na gola e punhos. Corte alinhado que transita do rolê noturno ao encontro com elegância urbana.",
    images: [prodPoloLacoste, prodPoloLacoste],
  },
  {
    id: "camiseta-nike-swoosh-metallic-preta",
    name: "Camiseta Nike Sportswear Swoosh Metallic — Preta",
    brand: "Nike",
    category: "Grifes (Nike / Lacoste / Hilfiger)",
    material: "Algodão 30.1 Penteado",
    badge: "MAIS PEDIDO",
    price: 109.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Preta",
    description:
      "Algodão premium de toque leve com aplicação metálica no peito que destaca sob qualquer iluminação. Essencial no guarda-roupa streetwear de grife.",
    images: [prodNikeMetallic, prodNikeMetallic],
  },
  {
    id: "camiseta-tommy-flag-classic-branca",
    name: "Camiseta Tommy Hilfiger Flag Classic — Branca",
    brand: "Tommy Hilfiger",
    category: "Grifes (Nike / Lacoste / Hilfiger)",
    material: "Algodão 30.1 Penteado",
    badge: "TOMMY",
    price: 119.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Branca",
    description:
      "Clássica branca em algodão penteado com bordado icônico no peito e caimento reto impecável. Contraste limpo e sofisticado para elevar qualquer combinação.",
    images: [prodTommyWhite, prodTommyWhite],
  },
];
