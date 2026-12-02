import {
  STORE_CONFIG,
  getInstallmentsCount,
  getPhysicalStore,
  getStoreCoupons,
  getWhatsappUrl,
  hasActivePhysicalStore,
} from "@/config/store.config";
import { calculateCoupon, normalizeCode } from "@/services/couponService";
import type { AdminProduct, Coupon } from "@/types";

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  size: string;
  price: number;
  isOnSale?: boolean | undefined;
  image: string;
  quantity: number;
}

export type DeliveryMethod = "retirada" | "entrega";

export function formatBRL(value: number): string {
  return (Number.isFinite(value) ? value : 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatInstallment(price: number, count = getInstallmentsCount()): string {
  const safeCount = count > 0 ? count : 3;
  return `${safeCount}x de ${formatBRL((Number.isFinite(price) ? price : 0) / safeCount)} sem juros`;
}

function buildFallbackCoupons(): Coupon[] {
  return Object.entries(getStoreCoupons()).map(([code, value], index) => ({
    id: `fallback-coupon-${index + 1}`,
    code: normalizeCode(code),
    type: "percent",
    value: Number(value) || 0,
    min_order_value: 0,
    expires_at: "",
    active: true,
    allow_on_sale: true,
  }));
}

function toCouponServiceCartItems(items: CartItem[]) {
  const safeItems = Array.isArray(items) ? items : [];
  return safeItems.map((item) => {
    const product: AdminProduct = {
      id: item.productId,
      name: item.name,
      sku: "",
      category: "",
      material: item.brand,
      price: Number(item.price) || 0,
      sale_price: item.isOnSale ? Number(item.price) || 0 : 0,
      is_on_sale: Boolean(item.isOnSale),
      sale_label: "",
      image_url: item.image,
      images: item.image ? [item.image] : [],
      description: "",
      active: true,
      featured: false,
      in_stock: true,
      characteristics: [],
      sizes: item.size ? [item.size] : [],
    };
    return {
      product,
      quantity: Number(item.quantity) || 0,
      selectedSize: item.size,
    };
  });
}

export function calculateCartTotals(
  items: CartItem[],
  couponCode: string,
  availableCoupons?: Coupon[],
) {
  const safeItems = Array.isArray(items) ? items : [];
  const subtotal = Number(
    safeItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0).toFixed(2),
  );
  const normalized = normalizeCode(couponCode);

  if (!normalized) {
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      couponApplied: false,
      appliedCode: "",
      couponLabel: "",
      error: "",
    };
  }

  const pool =
    Array.isArray(availableCoupons) && availableCoupons.length > 0
      ? availableCoupons
      : buildFallbackCoupons();
  const matched = pool.find((c) => normalizeCode(c.code) === normalized);

  if (!matched) {
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      couponApplied: false,
      appliedCode: "",
      couponLabel: "",
      error: "Cupom inválido ou não encontrado.",
    };
  }

  const calc = calculateCoupon(toCouponServiceCartItems(safeItems), matched);
  if (calc.error) {
    return {
      subtotal: calc.subtotal,
      discount: 0,
      total: calc.subtotal,
      couponApplied: false,
      appliedCode: "",
      couponLabel: "",
      error: calc.error,
    };
  }

  const couponLabel =
    matched.type === "fixed" ? formatBRL(matched.value) : `${matched.value}% OFF`;

  return {
    subtotal: calc.subtotal,
    discount: calc.discount,
    total: calc.total,
    couponApplied: calc.discount > 0,
    appliedCode: matched.code,
    couponLabel,
    error: "",
  };
}

export function buildWhatsAppOrderUrl(params: {
  items: CartItem[];
  customerName: string;
  deliveryMethod: DeliveryMethod;
  notes: string;
  couponCode: string;
  availableCoupons?: Coupon[];
}): string {
  const { subtotal, discount, total, couponApplied, appliedCode, couponLabel } =
    calculateCartTotals(params.items, params.couponCode, params.availableCoupons);

  const ps = getPhysicalStore();
  const storeActive = hasActivePhysicalStore();
  const locationDetail = ps.neighborhood || ps.cityState || ps.address;

  const lines: string[] = [
    `*NOVO PEDIDO — ${String(STORE_CONFIG?.name ?? "LOJA").toUpperCase()}*`,
    "",
    `*Cliente:* ${params.customerName.trim()}`,
    `*Modalidade:* ${
      params.deliveryMethod === "retirada" && storeActive
        ? `Retirar na Loja${locationDetail ? ` (${locationDetail})` : ""}`
        : "Entrega"
    }`,
    "",
    "*Peças selecionadas:*",
    ...(Array.isArray(params.items) ? params.items : []).map(
      (item) =>
        `• ${item.quantity}x ${item.name} | Tam: ${item.size || "Único"} — ${formatBRL(item.price * item.quantity)}`,
    ),
    "",
    `*Subtotal:* ${formatBRL(subtotal)}`,
  ];

  if (couponApplied) {
    lines.push(`*Cupom (${appliedCode}${couponLabel ? ` - ${couponLabel}` : ""}):* -${formatBRL(discount)}`);
  }

  lines.push(`*Total:* ${formatBRL(total)}`);

  if (params.notes.trim()) {
    lines.push("", `*Observação:* ${params.notes.trim()}`);
  }

  return getWhatsappUrl(lines.join("\n"));
}

export function buildWhatsAppDirectUrl(message?: string): string {
  const storeName = String(STORE_CONFIG?.name ?? "Loja").trim() || "Loja";
  const defaultMsg = `Salve! Vim pelo site da ${storeName} e gostaria de atendimento.`;
  return getWhatsappUrl(message ?? defaultMsg);
}
