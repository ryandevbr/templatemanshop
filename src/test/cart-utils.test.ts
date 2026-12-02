import { describe, expect, it } from "vitest";
import { STORE_CONFIG } from "@/config/store.config";
import {
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  type CartItem,
} from "@/lib/cart-utils";

const SAMPLE_ITEMS: CartItem[] = [
  {
    productId: "camiseta-sonho-mae-preta",
    name: 'Camiseta Oversized "Se Esforçando Para Cada Sonho da Minha Mãe" — Preta',
    brand: "Vivaz Drop",
    size: "G",
    price: 89.9,
    image: "/img.jpg",
    quantity: 1,
  },
  {
    productId: "tenis-mizuno-wave-prophecy-ls",
    name: "Tênis Mizuno Wave Prophecy LS — Preto/Vermelho",
    brand: "Mizuno",
    size: "41",
    price: 349.9,
    image: "/img2.jpg",
    quantity: 1,
  },
];

describe("Vivaz cart and WhatsApp checkout", () => {
  it("applies 10% discount when coupon VIVAZ10 is used (case-insensitive)", () => {
    const result = calculateCartTotals(SAMPLE_ITEMS, " vivaz10 ");
    expect(result.couponApplied).toBe(true);
    expect(result.subtotal).toBeCloseTo(439.8, 2);
    expect(result.discount).toBeCloseTo(43.98, 2);
    expect(result.total).toBeCloseTo(395.82, 2);
  });

  it("does not apply discount for invalid coupons", () => {
    const result = calculateCartTotals(SAMPLE_ITEMS, "INVALIDO");
    expect(result.couponApplied).toBe(false);
    expect(result.discount).toBe(0);
    expect(result.total).toBeCloseTo(439.8, 2);
  });

  it("formats WhatsApp order URL with official store number, items, sizes, coupon and pickup", () => {
    const url = buildWhatsAppOrderUrl({
      items: SAMPLE_ITEMS,
      customerName: "João Marques",
      deliveryMethod: "retirada",
      notes: "Passo às 17h",
      couponCode: "VIVAZ10",
    });

    expect(url.startsWith(`https://wa.me/${STORE_CONFIG.whatsapp}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(decoded).toContain("João Marques");
    expect(decoded).toContain("Retirar na Loja (Cachoeira do Vale)");
    expect(decoded).toContain("Tam: G");
    expect(decoded).toContain("Tam: 41");
    expect(decoded).toContain("VIVAZ10");
    expect(decoded).toContain("Passo às 17h");
  });
});