import {
  ArrowDownRight,
  CreditCard,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { STORE_CONFIG, getHeroImages } from "@/config/store.config";
import { buildWhatsAppDirectUrl } from "@/lib/cart-utils";
import type { Banner, StorePromotion } from "@/types";

interface HeroSectionProps {
  banners?: Banner[];
  promotion?: StorePromotion | null;
  onExploreClick: () => void;
  onSelectBannerFilter?: (filterValue: string) => void;
}

const GUARANTEES = [
  { icon: Truck, label: "Envio Rápido & Retirada" },
  { icon: ShieldCheck, label: "Peças Selecionadas" },
  { icon: MessageCircle, label: "Atendimento Direto no WhatsApp" },
  { icon: CreditCard, label: "Parcelamento Facilitado" },
];

export function HeroSection({
  banners = [],
  promotion,
  onExploreClick,
  onSelectBannerFilter,
}: HeroSectionProps) {
  const activeBanners = Array.isArray(banners)
    ? banners.filter((b) => b && b.active && Boolean(b.image_url))
    : [];
  const fallbackHeroImages = getHeroImages();
  const slides: Array<{ id: string; imageUrl: string; alt: string; filter: string }> =
    activeBanners.length > 0
      ? activeBanners.map((b, idx) => ({
          id: b.id || `slide-${idx}`,
          imageUrl: b.image_url,
          alt: b.alt || `Coleção ${STORE_CONFIG.name}`,
          filter: b.filter ?? "",
        }))
      : fallbackHeroImages.map((img, idx) => ({
          id: `fallback-${idx}`,
          imageUrl: img,
          alt: `Coleção ${STORE_CONFIG.name}`,
          filter: "",
        }));

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const safeIdx = currentIdx < slides.length ? currentIdx : 0;
  const activeSlide = slides[safeIdx];

  const rawTitle =
    String(STORE_CONFIG?.hero?.title ?? "").trim() ||
    "VISTA A SUA CORRERIA. MARQUE PRESENÇA.";
  const dotIdx = rawTitle.indexOf(".");
  const titleMain = dotIdx > 0 && dotIdx < rawTitle.length - 1 ? rawTitle.slice(0, dotIdx + 1) : rawTitle;
  const titleHighlight =
    dotIdx > 0 && dotIdx < rawTitle.length - 1 ? rawTitle.slice(dotIdx + 1).trim() : "";

  const handlePrimaryExplore = () => {
    if (activeSlide?.filter && onSelectBannerFilter) {
      onSelectBannerFilter(activeSlide.filter);
      return;
    }
    onExploreClick();
  };

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-border">
      <div className="relative min-h-[76vh] sm:min-h-[82vh]">
        {activeSlide?.imageUrl && (
          <img
            src={activeSlide.imageUrl}
            alt={activeSlide.alt}
            className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: "var(--primary)" }}
        />

        <div className="relative mx-auto flex min-h-[76vh] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[82vh] sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            {STORE_CONFIG?.hero?.badge && (
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/70 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-primary uppercase backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {STORE_CONFIG.hero.badge}
              </p>
            )}

            <h1 className="mt-5 font-display text-5xl leading-[0.98] font-bold tracking-tight text-foreground uppercase sm:text-6xl lg:text-7xl">
              {titleMain}{" "}
              {titleHighlight && <span className="text-primary">{titleHighlight}</span>}
            </h1>

            <div className="vivaz-slash mt-5 h-0.5 w-40 sm:w-56" />

            {STORE_CONFIG?.hero?.subtitle && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {STORE_CONFIG.hero.subtitle}
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handlePrimaryExplore}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-all hover:bg-primary-hover"
              >
                Explorar o Drop
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={buildWhatsAppDirectUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background/70 px-7 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-foreground uppercase backdrop-blur-sm transition-colors hover:border-primary/70 hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Chamar no WhatsApp
              </a>
            </div>

            {slides.length > 1 && (
              <div className="mt-7 flex items-center gap-2" aria-label="Banners da vitrine">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIdx(index)}
                    aria-label={`Ver banner ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      index === safeIdx ? "w-8 bg-primary" : "w-2.5 bg-foreground/30 hover:bg-foreground/60"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {promotion?.promo_active && (promotion.promo_title || promotion.promo_description) && (
        <div className="border-t border-primary/30 bg-primary/10 px-4 py-6 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded bg-primary px-2.5 py-0.5 font-display text-[11px] font-semibold tracking-[0.18em] text-primary-foreground uppercase">
                <Tag className="h-3 w-3" />
                {promotion.promo_badge || "CAMPANHA ESPECIAL"}
              </span>
              {promotion.promo_title && (
                <h2 className="mt-2 font-display text-2xl font-bold tracking-wide text-foreground uppercase sm:text-3xl">
                  {promotion.promo_title}
                  {promotion.promo_highlight && (
                    <span className="ml-2 text-primary">{promotion.promo_highlight}</span>
                  )}
                </h2>
              )}
              {promotion.promo_description && (
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                  {promotion.promo_description}
                </p>
              )}
            </div>

            {promotion.promo_cta_type === "whatsapp" ? (
              <a
                href={buildWhatsAppDirectUrl(
                  `Salve! Quero aproveitar a campanha "${promotion.promo_title || promotion.promo_badge}" da ${STORE_CONFIG.name}!`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-md bg-primary px-6 py-3 font-display text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
              >
                {promotion.promo_cta_label || "Aproveitar no WhatsApp"}
              </a>
            ) : (
              <button
                type="button"
                onClick={onExploreClick}
                className="shrink-0 rounded-md bg-primary px-6 py-3 font-display text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
              >
                {promotion.promo_cta_label || "Ver Ofertas"}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {GUARANTEES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 px-5 py-4">
              <Icon className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-xs font-medium tracking-wide text-foreground/90">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
