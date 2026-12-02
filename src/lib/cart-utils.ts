import { STORE_CONFIG } from "@/config/store.config";

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

export type DeliveryMethod = "retirada" | "entrega";

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatInstallment(price: number, count = STORE_CONFIG.installmentsCount): string {
  return `${count}x de ${formatBRL(price / count)} sem juros`;
}

export function calculateCartTotals(items: CartItem[], couponCode: string) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const normalized = couponCode.trim().toUpperCase();
  const couponApplied = normalized === STORE_CONFIG.announcement.couponCode;
  const discount = couponApplied
    ? Number(((subtotal * STORE_CONFIG.announcement.discountPercent) / 100).toFixed(2))
    : 0;
  const total = Math.max(0, Number((subtotal - discount).toFixed(2)));

  return {
    subtotal,
    discount,
    total,
    couponApplied,
    appliedCode: couponApplied ? STORE_CONFIG.announcement.couponCode : "",
  };
}

export function buildWhatsAppOrderUrl(params: {
  items: CartItem[];
  customerName: string;
  deliveryMethod: DeliveryMethod;
  notes: string;
  couponCode: string;
}): string {
  const { subtotal, discount, total, couponApplied, appliedCode } = calculateCartTotals(
    params.items,
    params.couponCode,
  );

  const lines: string[] = [
    `*NOVO PEDIDO — ${STORE_CONFIG.name.toUpperCase()}*`,
    "",
    `*Cliente:* ${params.customerName.trim()}`,
    `*Modalidade:* ${
      params.deliveryMethod === "retirada"
        ? `Retirar na Loja (${STORE_CONFIG.physicalStore.neighborhood})`
        : "Entrega"
    }`,
    "",
    "*Peças selecionadas:*",
    ...params.items.map(
      (item) =>
        `• ${item.quantity}x ${item.name} | Tam: ${item.size} — ${formatBRL(item.price * item.quantity)}`,
    ),
    "",
    `*Subtotal:* ${formatBRL(subtotal)}`,
  ];

  if (couponApplied) {
    lines.push(
      `*Cupom (${appliedCode} - ${STORE_CONFIG.announcement.discountPercent}% OFF):* -${formatBRL(discount)}`,
    );
  }

  lines.push(`*Total:* ${formatBRL(total)}`);

  if (params.notes.trim()) {
    lines.push("", `*Observação:* ${params.notes.trim()}`);
  }

  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildWhatsAppDirectUrl(message?: string): string {
  const defaultMsg = `Salve! Vim pelo site da ${STORE_CONFIG.name} e gostaria de atendimento.`;
  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(message ?? defaultMsg)}`;
}