import { Calendar, Check, MessageCircle, Share2, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Product } from "@/data/products";
import { buildWhatsAppDirectUrl, formatBRL, formatInstallment } from "@/lib/cart-utils";

interface ProductDetailModalProps {
  product: Product | null;
  enableRental?: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductDetailModal({
  product,
  enableRental = false,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const safeSizes = Array.isArray(product?.sizes) ? product.sizes : [];
    setSelectedSize(safeSizes.length === 1 ? (safeSizes[0] ?? null) : null);
    setActiveImageIdx(0);
    setSizeError(false);
    setCopied(false);
  }, [product?.id]);

  if (!product) return null;

  const safeImages = Array.isArray(product.images) ? product.images : [];
  const safeSizes = Array.isArray(product.sizes) ? product.sizes : [];
  const safeCharacteristics = Array.isArray(product.characteristics) ? product.characteristics : [];
  const currentImage = safeImages[activeImageIdx] ?? safeImages[0] ?? "";
  const hasSizes = safeSizes.length > 0;
  const isRentalOnly = enableRental && product.listingType === "rental";
  const canRent =
    enableRental &&
    (product.listingType === "rental" || product.listingType === "both") &&
    product.rentalPrice != null;

  const handleAdd = () => {
    if (product.soldOut) return;
    if (hasSizes && !selectedSize) {
      setSizeError(true);
      toast.error("Selecione um tamanho antes de adicionar à sacola.");
      return;
    }
    onAddToCart(product, selectedSize ?? "Único");
    onClose();
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?produto=${encodeURIComponent(product.id)}`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopied(true);
      toast.success("Link da peça copiado! Prontinho para compartilhar.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.info(`Link da peça: ${shareUrl}`);
    }
  };

  const subtitleParts = [product.brand, product.color || product.material].filter(Boolean);

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-border bg-card p-0 sm:rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-background p-4 sm:p-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={product.name}
                  className={`h-full w-full object-cover transition-transform duration-300 ${
                    safeImages.length === 2 &&
                    safeImages[0] === safeImages[1] &&
                    activeImageIdx === 1
                      ? "scale-115 object-top"
                      : ""
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted text-xs text-muted-foreground uppercase">
                  Sem imagem
                </div>
              )}
              {product.badge && (
                <span className="absolute top-3 left-3 rounded bg-primary px-2.5 py-1 font-display text-[11px] font-semibold tracking-[0.16em] text-primary-foreground uppercase">
                  {product.badge}
                </span>
              )}
            </div>

            {safeImages.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {safeImages.map((img, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-[4/3] overflow-hidden rounded border transition-colors ${
                      activeImageIdx === idx
                        ? "border-primary"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} — vista ${idx + 1}`}
                      className={`h-full w-full object-cover ${
                        safeImages.length === 2 && safeImages[0] === safeImages[1] && idx === 1
                          ? "scale-125 object-top"
                          : ""
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6">
            <div>
              <DialogHeader className="text-left">
                {subtitleParts.length > 0 && (
                  <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                    {subtitleParts.join(" · ")}
                  </p>
                )}
                <DialogTitle className="mt-1 font-display text-2xl leading-tight font-bold text-foreground uppercase">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {product.description || "Peça selecionada com padrão de qualidade superior."}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-5 border-y border-border py-4">
                {isRentalOnly && product.rentalPrice != null ? (
                  <>
                    <p className="font-display text-3xl font-bold text-foreground">
                      {formatBRL(product.rentalPrice)}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Aluguel{product.rentalPeriod ? ` · ${product.rentalPeriod}` : ""}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-2.5">
                      <p className="font-display text-3xl font-bold text-foreground">
                        {formatBRL(product.price)}
                      </p>
                      {product.isOnSale && product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatBRL(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      ou {formatInstallment(product.price)}
                    </p>
                    {canRent && !isRentalOnly && product.rentalPrice != null && (
                      <p className="mt-1.5 text-xs font-medium text-primary">
                        Aluguel disponível por {formatBRL(product.rentalPrice)}
                        {product.rentalPeriod ? ` (${product.rentalPeriod})` : ""}
                      </p>
                    )}
                  </>
                )}
              </div>

              {safeCharacteristics.length > 0 && (
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  {safeCharacteristics
                    .filter((item) => item.value)
                    .slice(0, 4)
                    .map((item, index) => (
                      <div key={`${item.attribute}-${index}`}>
                        {item.attribute && (
                          <dt className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                            {item.attribute}
                          </dt>
                        )}
                        <dd className="font-medium text-foreground">{item.value}</dd>
                      </div>
                    ))}
                </dl>
              )}

              {hasSizes && (
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
                      Escolha o Tamanho *
                    </span>
                    {sizeError && (
                      <span className="text-xs font-medium text-primary">Obrigatório</span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {safeSizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError(false);
                          }}
                          className={`min-w-12 rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors ${
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:border-primary/60"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              {product.soldOut ? (
                <a
                  href={buildWhatsAppDirectUrl(
                    `Olá! Tenho interesse na peça "${product.name}" caso volte ao estoque.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-primary bg-primary/15 px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar Reposição no WhatsApp
                </a>
              ) : isRentalOnly ? (
                <a
                  href={buildWhatsAppDirectUrl(
                    `Olá! Quero consultar disponibilidade de aluguel da peça "${product.name}"${selectedSize ? ` (Tam: ${selectedSize})` : ""}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
                >
                  <Calendar className="h-4 w-4" />
                  Reservar Aluguel no WhatsApp
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Adicionar à Sacola
                  </button>

                  {canRent && (
                    <a
                      href={buildWhatsAppDirectUrl(
                        `Olá! Quero consultar disponibilidade de aluguel da peça "${product.name}"${selectedSize ? ` (Tam: ${selectedSize})` : ""}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-primary/60 bg-primary/10 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Calendar className="h-4 w-4 text-primary" />
                      Consultar Aluguel
                    </a>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition-colors hover:border-primary/60 hover:text-primary"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-primary" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                {copied ? "Link Copiado!" : "Compartilhar Peça"}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
