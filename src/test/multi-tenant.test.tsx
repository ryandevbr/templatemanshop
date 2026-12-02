import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AdminPanel } from "@/components/admin-panel";
import { StoreBrandLogo } from "@/components/admin/StoreBrandLogo";
import {
  STORE_CONFIG,
  getPhysicalStoreMapsUrl,
  getWhatsappUrl,
  hasActivePhysicalStore,
} from "@/config/store.config";
import { emptyStoreData } from "@/data/admin-defaults";
import { adminProductToStorefront } from "@/data/products";
import { applyStoreTheme, buildRootThemeCss } from "@/lib/store-theme";
import { mapProductRow } from "@/lib/supabase";

vi.mock("@/lib/auth-context", () => ({
  useAuth: () => ({
    authState: {
      authenticated: true,
      email: "admin@vivaz.com.br",
      userId: "user-123",
      mode: "supabase",
    },
    loading: false,
    signIn: vi.fn(),
    signOut: vi.fn(),
    enterDemo: vi.fn(),
  }),
}));

describe("Multi-tenant integration, theme, logo and crash shield", () => {
  afterEach(() => {
    document.documentElement.removeAttribute("style");
  });

  it("normalizes null/undefined arrays on Supabase product rows without throwing", () => {
    const mapped = mapProductRow({
      id: "prod-1",
      name: "Camiseta Oversized",
      price: "119.90",
      sale_price: null,
      is_on_sale: false,
      image_url: "https://example.com/tee.webp",
      sizes: undefined,
      characteristics: null,
      images: undefined,
    });

    expect(mapped.sizes).toEqual([]);
    expect(mapped.characteristics).toEqual([]);
    expect(mapped.images).toEqual(["https://example.com/tee.webp"]);

    const sf = adminProductToStorefront(mapped);
    expect(sf.sizes).toEqual([]);
    expect(sf.characteristics).toEqual([]);
    expect(sf.images).toEqual(["https://example.com/tee.webp"]);
  });

  it("initializes emptyStoreData with empty arrays", () => {
    expect(emptyStoreData.products).toEqual([]);
    expect(emptyStoreData.banners).toEqual([]);
    expect(emptyStoreData.coupons).toEqual([]);
  });

  it("converts HEX theme colors into HSL CSS variables", () => {
    applyStoreTheme(STORE_CONFIG.theme, STORE_CONFIG.name);
    const style = document.documentElement.style;
    expect(style.getPropertyValue("--primary")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--primary-foreground")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--secondary")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--background")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--card")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--muted")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--foreground")).toMatch(/^hsl\(/);
    expect(style.getPropertyValue("--muted-foreground")).toMatch(/^hsl\(/);
    expect(buildRootThemeCss(STORE_CONFIG.theme)).toContain("--primary:hsl(");
  });

  it("handles missing or empty physicalStore safely via optional chaining", () => {
    expect(getWhatsappUrl("Salve")).toContain("https://wa.me/");
    expect(hasActivePhysicalStore({ physicalStore: undefined })).toBe(false);
    expect(getPhysicalStoreMapsUrl(undefined)).toContain("google.com/maps");
    expect(
      getPhysicalStoreMapsUrl({
        active: false,
        title: "",
        address: "",
        cityState: "",
      }),
    ).toBe("https://www.google.com/maps");
  });

  it("renders /logo.png freely without circular crop and falls back to text on error", () => {
    render(<StoreBrandLogo compact />);
    const logo = screen.getByRole("img", { name: STORE_CONFIG.name });
    expect(logo).toHaveAttribute("src", "/logo.png");
    expect(logo).toHaveClass("object-contain", "w-auto");
    expect(logo).not.toHaveClass("rounded-full");

    fireEvent.error(logo);
    expect(screen.getByText(STORE_CONFIG.name)).toBeInTheDocument();
  });

  it("renders AdminPanel cleanly across all tabs", () => {
    render(<AdminPanel />);
    for (const tabLabel of ["Banners", "Cupons", "Configurações", "Visualizações", "Produtos"]) {
      fireEvent.click(screen.getByRole("button", { name: tabLabel }));
    }
    expect(screen.getByRole("button", { name: /Novo produto/i })).toBeInTheDocument();
  });
});
