import { Clock, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import {
  STORE_CONFIG,
  getPhysicalStore,
  getPhysicalStoreMapsUrl,
  hasActivePhysicalStore,
} from "@/config/store.config";
import { buildWhatsAppDirectUrl } from "@/lib/cart-utils";

export function PhysicalStoreSection() {
  if (!hasActivePhysicalStore()) return null;

  const ps = getPhysicalStore();
  const mapsUrl = getPhysicalStoreMapsUrl(ps);

  return (
    <section id="loja-fisica" className="border-t border-border bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border border-primary/40 bg-card p-6 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--primary)" }}
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_auto]">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
                Atendimento VIP &amp; Retirada
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground uppercase sm:text-4xl">
                {ps.title || `Loja Física ${STORE_CONFIG.name}`}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Venha conhecer o drop pessoalmente, provar as peças selecionadas ou retirar seu
                pedido feito pelo site sem pagar frete.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ps.address && (
                  <div className="flex items-start gap-3 rounded-lg border border-border bg-background/70 p-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Endereço Oficial
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">{ps.address}</p>
                      {ps.cityState && (
                        <p className="text-sm text-muted-foreground">{ps.cityState}</p>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 rounded-lg border border-border bg-background/70 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Funcionamento
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {ps.hours || "Consulte horários pelo WhatsApp"}
                    </p>
                    {STORE_CONFIG.whatsappDisplay && (
                      <p className="text-sm text-muted-foreground">
                        WhatsApp {STORE_CONFIG.whatsappDisplay}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:min-w-64 lg:flex-col">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-display text-sm font-semibold tracking-[0.15em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
              >
                <MapPin className="h-4 w-4" />
                Abrir no Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={buildWhatsAppDirectUrl(
                  `Salve! Gostaria de falar com a ${STORE_CONFIG.name} sobre atendimento na loja física.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3.5 font-display text-sm font-semibold tracking-[0.15em] text-foreground uppercase transition-colors hover:border-primary/70 hover:text-primary"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                Falar com a {STORE_CONFIG.name} no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
