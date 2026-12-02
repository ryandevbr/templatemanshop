import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Lock } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { STORE_CONFIG } from "@/config/store.config";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: `Painel Administrativo — ${STORE_CONFIG.name}` },
      {
        name: "description",
        content: `Acesso administrativo da loja ${STORE_CONFIG.name}.`,
      },
      { property: "og:title", content: `Painel Administrativo — ${STORE_CONFIG.name}` },
      {
        property: "og:description",
        content: `Acesso administrativo da loja ${STORE_CONFIG.name}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminAccessPage,
});

function AdminAccessPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Preencha e-mail e senha para continuar.");
      return;
    }
    toast.info("Painel pronto para integração de autenticação com o banco de dados.");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-7 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <img
            src={STORE_CONFIG.logoUrl}
            alt={`Logo ${STORE_CONFIG.name}`}
            className="h-16 w-16 rounded-full object-contain"
          />
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            <Lock className="h-3.5 w-3.5" />
            Acesso Restrito
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-wider text-foreground uppercase">
            Painel {STORE_CONFIG.name}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Gestão de catálogo, estoque e drops da loja.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
            >
              E-mail administrativo
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contato@vivaz.com.br"
              className="mt-1.5 h-11 w-full rounded-md border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
            >
              Senha
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 h-11 w-full rounded-md border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 font-display text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
          >
            Entrar no Painel
          </button>
        </form>

        <div className="mt-6 border-t border-border pt-5 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para a vitrine
          </Link>
        </div>
      </div>
    </div>
  );
}