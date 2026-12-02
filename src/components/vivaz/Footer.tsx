import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { StoreBrandLogo } from "@/components/admin/StoreBrandLogo";
import { STORE_CONFIG, getPhysicalStore, hasActivePhysicalStore } from "@/config/store.config";
import { buildWhatsAppDirectUrl } from "@/lib/cart-utils";

interface FooterProps {
  onSelectQuickNav: (section: "inicio" | "drop" | "catalogo" | "grifes" | "loja") => void;
}

export function Footer({ onSelectQuickNav }: FooterProps) {
  const showPhysicalStore = hasActivePhysicalStore();
  const ps = getPhysicalStore();
  const addressText = [ps.address, ps.cityState].filter(Boolean).join(", ");

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <StoreBrandLogo compact />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Boutique masculina de moda urbana, grifes selecionadas e peças com identidade
              {ps.cityState ? ` em ${ps.cityState}` : ""}.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-foreground uppercase">
              Links Rápidos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectQuickNav("inicio")}
                  className="transition-colors hover:text-primary"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectQuickNav("drop")}
                  className="transition-colors hover:text-primary"
                >
                  Drop &amp; Lançamentos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectQuickNav("catalogo")}
                  className="transition-colors hover:text-primary"
                >
                  Catálogo Completo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectQuickNav("grifes")}
                  className="transition-colors hover:text-primary"
                >
                  Destaques
                </button>
              </li>
              {showPhysicalStore && (
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectQuickNav("loja")}
                    className="transition-colors hover:text-primary"
                  >
                    Loja Física
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-foreground uppercase">
              Contato &amp; Endereço
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {STORE_CONFIG.instagramUrl && (
                <li>
                  <a
                    href={STORE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-primary" />
                    <span>Instagram {STORE_CONFIG.instagramHandle || STORE_CONFIG.name}</span>
                  </a>
                </li>
              )}
              {STORE_CONFIG.whatsapp && (
                <li>
                  <a
                    href={buildWhatsAppDirectUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-primary" />
                    <span>WhatsApp {STORE_CONFIG.whatsappDisplay || STORE_CONFIG.whatsapp}</span>
                  </a>
                </li>
              )}
              {showPhysicalStore && addressText && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{addressText}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.name}. Todos os direitos reservados.
          </p>
          <Link
            to="/admin"
            className="text-muted-foreground/70 transition-colors hover:text-foreground"
          >
            Painel
          </Link>
        </div>
      </div>
    </footer>
  );
}
