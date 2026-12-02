import { Check, Share2, ShoppingBag } from "lucide-react";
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
import { formatBRL, formatInstallment } from "@/lib/cart-utils";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedSize(null);
    setActiveImageIdx(0);
    setSizeError(false);
    setCopied(false);
  }, [product?.id]);

  if (!product) return null;

  const currentImage = product.images[activeImageIdx] ?? product.images[0] ?? "";

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      toast.error("Selecione um tamanho antes de adicionar à sacola.");
      return;
    }
    onAddToCart(product, selectedSize);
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

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-border bg-card p-0 sm:rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-background p-4 sm:p-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
              <img
                src={currentImage}
                alt={product.name}
                className={`h-full w-full object-cover transition-transform duration-300 ${
                  activeImageIdx === 1 ? "scale-115 object-top" : ""
                }`}
              />
              <span className="absolute top-3 left-3 rounded bg-primary px-2.5 py-1 font-display text-[11px] font-semibold tracking-[0.16em] text-primary-foreground uppercase">
                {product.badge}
              </span>
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {product.images.map((img, idx) => (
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
                      className={`h-full w-full object-cover ${idx === 1 ? "scale-125 object-top" : ""}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6">
            <div>
              <DialogHeader className="text-left">
                <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                  {product.brand} · {product.color}
                </p>
                <DialogTitle className="mt-1 font-display text-2xl leading-tight font-bold text-foreground uppercase">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-5 border-y border-border py-4">
                <p className="font-display text-3xl font-bold text-foreground">
                  {formatBRL(product.price)}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  ou {formatInstallment(product.price)}
                </p>
              </div>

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
                  {product.sizes.map((size) => {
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
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
              >
                <ShoppingBag className="h-4 w-4" />
                Adicionar à Sacola
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition-colors hover:border-primary/60 hover:text-primary"
              >
                {copied ? <Check className="h-4 w-4 text-primary" /> : <Share2 className="h-4 w-4" />}
                {copied ? "Link Copiado!" : "Compartilhar Peça"}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}