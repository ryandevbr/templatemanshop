import { Check, MessageCircle, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  STORE_CONFIG,
  getPhysicalStore,
  getStoreCoupons,
  hasActivePhysicalStore,
} from "@/config/store.config";
import {
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  formatBRL,
  type CartItem,
  type DeliveryMethod,
} from "@/lib/cart-utils";
import type { Coupon } from "@/types";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  coupons?: Coupon[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
}

export function CartDrawer({
  open,
  onOpenChange,
  items,
  coupons = [],
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const storeHasPhysical = hasActivePhysicalStore();
  const physicalStore = getPhysicalStore();
  const safeItems = Array.isArray(items) ? items : [];
  const safeCoupons = Array.isArray(coupons) ? coupons : [];

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(() =>
    storeHasPhysical ? "retirada" : "entrega",
  );
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");
  const [nameError, setNameError] = useState(false);

  useEffect(() => {
    if (!storeHasPhysical && deliveryMethod === "retirada") {
      setDeliveryMethod("entrega");
    }
  }, [storeHasPhysical, deliveryMethod]);

  const totals = calculateCartTotals(safeItems, appliedCoupon, safeCoupons);

  const defaultCouponHint =
    safeCoupons[0]?.code || Object.keys(getStoreCoupons())[0] || "CUPOM";

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      toast.error("Digite um código de cupom.");
      return;
    }
    const result = calculateCartTotals(safeItems, code, safeCoupons);
    if (result.error) {
      setAppliedCoupon("");
      toast.error(result.error);
      return;
    }
    if (result.couponApplied) {
      setAppliedCoupon(result.appliedCode);
      toast.success(`Cupom ${result.appliedCode} aplicado (${result.couponLabel})!`);
    }
  };

  const handleCheckoutWhatsApp = () => {
    if (safeItems.length === 0) return;
    if (!customerName.trim()) {
      setNameError(true);
      toast.error("Informe seu nome para enviar o pedido no WhatsApp.");
      return;
    }
    const url = buildWhatsAppOrderUrl({
      items: safeItems,
      customerName,
      deliveryMethod: storeHasPhysical ? deliveryMethod : "entrega",
      notes,
      couponCode: appliedCoupon,
      availableCoupons: safeCoupons,
    });
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success(`Redirecionando seu pedido para o WhatsApp da ${STORE_CONFIG.name}!`);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-border bg-card p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4 text-left">
          <SheetTitle className="flex items-center gap-2 font-display text-xl font-bold tracking-wider text-foreground uppercase">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Sua Sacola
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Finalize o pedido direto no WhatsApp da {STORE_CONFIG.name}.
          </SheetDescription>
        </SheetHeader>

        {safeItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground/40" />
            <p className="mt-4 font-display text-lg font-semibold tracking-wide text-foreground uppercase">
              Sua sacola está vazia
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Explore o catálogo e selecione seu tamanho para montar o kit.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto">
            <ul className="divide-y divide-border px-5">
              {safeItems.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-3.5 py-4">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-16 shrink-0 rounded border border-border object-cover"
                    />
                  ) : (
                    <div className="h-20 w-16 shrink-0 rounded border border-border bg-muted" />
                  )}
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Tam:{" "}
                          <span className="font-semibold text-foreground">
                            {item.size || "Único"}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.size)}
                        aria-label={`Remover ${item.name}`}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-border bg-background">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.size, -1)}
                          aria-label="Diminuir quantidade"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.size, 1)}
                          aria-label="Aumentar quantidade"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-display text-base font-bold text-foreground">
                        {formatBRL(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto space-y-5 border-t border-border bg-background/60 p-5">
              <div>
                <label
                  htmlFor="vivaz-coupon"
                  className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                >
                  <Tag className="h-3.5 w-3.5 text-primary" />
                  Cupom de Desconto
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="vivaz-coupon"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={defaultCouponHint}
                    className="h-10 min-w-0 flex-1 rounded-md border border-border bg-card px-3 text-sm text-foreground uppercase placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="shrink-0 rounded-md border border-primary/60 bg-primary/15 px-4 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Aplicar
                  </button>
                </div>
                {totals.couponApplied && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-primary">
                    <Check className="h-3.5 w-3.5" />
                    Cupom {totals.appliedCode} ativo ({totals.couponLabel})
                  </p>
                )}
              </div>

              {storeHasPhysical && (
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Recebimento
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod("retirada")}
                      className={`rounded-md border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                        deliveryMethod === "retirada"
                          ? "border-primary bg-primary/15 text-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      Retirar na Loja
                      <span className="mt-0.5 block truncate text-[10px] font-normal text-muted-foreground">
                        {physicalStore.neighborhood || physicalStore.cityState || "Sem frete"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod("entrega")}
                      className={`rounded-md border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                        deliveryMethod === "entrega"
                          ? "border-primary bg-primary/15 text-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      Entrega
                      <span className="mt-0.5 block text-[10px] font-normal text-muted-foreground">
                        Combinar frete
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="vivaz-customer-name"
                    className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                  >
                    Seu Nome *
                  </label>
                  <input
                    id="vivaz-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setNameError(false);
                    }}
                    placeholder="Ex: João Silva"
                    className={`mt-1.5 h-10 w-full rounded-md border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none ${
                      nameError ? "border-primary" : "border-border"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="vivaz-order-notes"
                    className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                  >
                    Observação (opcional)
                  </label>
                  <input
                    id="vivaz-order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Bairro, forma de pagamento..."
                    className="mt-1.5 h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatBRL(totals.subtotal)}</span>
                </div>
                {totals.couponApplied && (
                  <div className="flex justify-between text-primary">
                    <span>Desconto ({totals.appliedCode})</span>
                    <span>-{formatBRL(totals.discount)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-1.5">
                  <span className="font-display text-base font-semibold tracking-wider text-foreground uppercase">
                    Total
                  </span>
                  <span className="font-display text-2xl font-bold text-foreground">
                    {formatBRL(totals.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckoutWhatsApp}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
              >
                <MessageCircle className="h-4 w-4" />
                Enviar Pedido no WhatsApp
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
