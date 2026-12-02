import { ArrowDownRight, CreditCard, MessageCircle, ShieldCheck, Sparkles, Truck } from "lucide-react";
import heroImage from "@/assets/hero-vivaz.jpg";
import { buildWhatsAppDirectUrl } from "@/lib/cart-utils";

interface HeroSectionProps {
  onExploreClick: () => void;
}

const GUARANTEES = [
  { icon: Truck, label: "Envio Rápido & Retirada na Loja" },
  { icon: ShieldCheck, label: "Peças Selecionadas" },
  { icon: MessageCircle, label: "Atendimento Direto no WhatsApp" },
  { icon: CreditCard, label: "Parcelamento Facilitado" },
];

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-border">
      <div className="relative min-h-[76vh] sm:min-h-[82vh]">
        <img
          src={heroImage}
          alt="Coleção urbana Vivaz 2026"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: "var(--primary)" }}
        />

        <div className="relative mx-auto flex min-h-[76vh] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[82vh] sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/70 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-primary uppercase backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              COLEÇÃO 2026 · ESTILO &amp; ATITUDE
            </p>

            <h1 className="mt-5 font-display text-5xl leading-[0.98] font-bold tracking-tight text-foreground uppercase sm:text-6xl lg:text-7xl">
              VISTA A SUA CORRERIA.{" "}
              <span className="text-primary">MARQUE PRESENÇA.</span>
            </h1>

            <div className="vivaz-slash mt-5 h-0.5 w-40 sm:w-56" />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Grifes selecionadas, camisetas com identidade e tênis de molas que impõem respeito.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onExploreClick}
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
          </div>
        </div>
      </div>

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