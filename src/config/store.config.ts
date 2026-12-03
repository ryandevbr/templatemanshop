import defaultHeroImage from "@/assets/hero-vivaz.jpg";

export type StoreNiche =
  | "moda-masculina"
  | "moda"
  | "calcados"
  | "acessorios"
  | "semijoias"
  | "perfumaria"
  | "perfumes"
  | "fragrancias"
  | "cosmeticos"
  | "beleza"
  | "outros";

export interface PhysicalStoreConfig {
  active: boolean;
  title: string;
  neighborhood?: string | undefined;
  address: string;
  cityState: string;
  hours?: string | undefined;
  mapsQuery?: string | undefined;
  mapsUrl?: string | undefined;
  hasPhysicalStore?: boolean | undefined;
}

export const DEFAULT_PHYSICAL_STORE: PhysicalStoreConfig = {
  active: false,
  title: "",
  neighborhood: "",
  address: "",
  cityState: "",
  hours: "",
  mapsQuery: "",
  mapsUrl: "",
};

export interface StoreThemeConfig {
  primary: string;
  primaryHover: string;
  secondary: string;
  background: string;
  surface: string;
  foreground: string;
  mutedForeground: string;
}

export interface StoreHeroConfig {
  image?: string | undefined;
  images?: string[] | undefined;
  badge: string;
  title: string;
  subtitle: string;
}

export interface StoreConfig {
  slug: string;
  siteUrl?: string | undefined;
  name: string;
  niche: StoreNiche;
  enableAiDemoPricing: boolean;
  enable_rental?: boolean | undefined;
  whatsapp: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  physicalStore?: PhysicalStoreConfig | undefined;
  theme: StoreThemeConfig;
  hero: StoreHeroConfig;
  defaultAnnouncement: string;
  coupons?: Record<string, number> | undefined;
  installmentsCount?: number | undefined;
}

export const STORE_CONFIG: StoreConfig = {
  slug: (import.meta.env.VITE_STORE_SLUG ?? "").trim() || "vivaz",
  siteUrl: "https://templatemanshop.vercel.app",
  name: "Vivaz",
  niche: "moda-masculina",
  enableAiDemoPricing: true,
  enable_rental: false,
  whatsapp: "5531997515006",
  whatsappDisplay: "(31) 99751-5006",
  instagramHandle: "@_vlvaz_",
  instagramUrl: "https://www.instagram.com/_vlvaz_/",
  physicalStore: {
    active: true,
    title: "Loja Física Vivaz",
    neighborhood: "Cachoeira do Vale",
    address: "Av. Belo Horizonte, 289 - Cachoeira do Vale",
    cityState: "Timóteo - MG",
    hours: "Seg a Sáb: 09h às 19h",
    mapsQuery: "Av. Belo Horizonte, 289 - Cachoeira do Vale, Timóteo - MG",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+Belo+Horizonte,+289+-+Cachoeira+do+Vale,+Timoteo+-+MG",
  },
  theme: {
    primary: "#DC2626",
    primaryHover: "#EF4444",
    secondary: "#18181F",
    background: "#09090B",
    surface: "#121216",
    foreground: "#FAFAFA",
    mutedForeground: "#A1A1AA",
  },
  hero: {
    image: defaultHeroImage,
    images: [defaultHeroImage],
    badge: "COLEÇÃO 2026 · ESTILO & ATITUDE",
    title: "VISTA A SUA CORRERIA. MARQUE PRESENÇA.",
    subtitle:
      "Grifes selecionadas, camisetas com identidade e tênis de molas que impõem respeito.",
  },
  defaultAnnouncement:
    "🔥 NOVO DROP DISPONÍVEL · USE O CUPOM VIVAZ10 E GANHE 10% OFF NA PRIMEIRA COMPRA",
  coupons: { VIVAZ10: 10 },
  installmentsCount: 3,
};

export const storeConfig = STORE_CONFIG;

const safeConfig = (): Partial<StoreConfig> =>
  (STORE_CONFIG && typeof STORE_CONFIG === "object" ? STORE_CONFIG : {}) as Partial<StoreConfig>;

export const ACTIVE_STORE_SLUG =
  String((import.meta.env.VITE_STORE_SLUG ?? "").trim() || safeConfig().slug || "vivaz")
    .trim()
    .toLowerCase() || "vivaz";

export const DEFAULT_HERO_IMAGE: string = defaultHeroImage;

export function getHeroImages(): string[] {
  const hero = safeConfig().hero;
  if (Array.isArray(hero?.images) && hero.images.length > 0) {
    return hero.images.filter(
      (item): item is string => typeof item === "string" && item.trim() !== "",
    );
  }
  if (typeof hero?.image === "string" && hero.image.trim() !== "") {
    return [hero.image.trim()];
  }
  return [DEFAULT_HERO_IMAGE];
}

export function getStoreCoupons(): Record<string, number> {
  const raw = safeConfig().coupons;
  return raw && typeof raw === "object" ? raw : { VIVAZ10: 10 };
}

export function getInstallmentsCount(): number {
  const count = Number(safeConfig().installmentsCount ?? 3);
  return Number.isFinite(count) && count > 0 ? count : 3;
}

export function getDefaultAnnouncement(): string {
  return String(safeConfig().defaultAnnouncement ?? "").trim();
}

export function getStoreEnableRental(): boolean {
  return Boolean(safeConfig().enable_rental ?? false);
}

export function getPhysicalStore(config?: Partial<StoreConfig> | null): PhysicalStoreConfig {
  const target = config && typeof config === "object" ? config : safeConfig();
  const raw = target?.physicalStore;
  const safeRaw: Partial<PhysicalStoreConfig> = raw && typeof raw === "object" ? raw : {};
  return {
    ...DEFAULT_PHYSICAL_STORE,
    ...safeRaw,
    active: Boolean(safeRaw.active),
    title: String(safeRaw.title ?? ""),
    neighborhood: String(safeRaw.neighborhood ?? ""),
    address: String(safeRaw.address ?? ""),
    cityState: String(safeRaw.cityState ?? ""),
    hours: String(safeRaw.hours ?? ""),
    mapsQuery: String(safeRaw.mapsQuery ?? ""),
    mapsUrl: String(safeRaw.mapsUrl ?? ""),
  };
}

export const MENSWEAR_SIZES = [
  "P",
  "M",
  "G",
  "GG",
  "XG",
  "Tamanho Único",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "30ml",
  "50ml",
  "60ml",
  "75ml",
  "80ml",
  "100ml",
  "105ml",
  "200ml",
] as const;

export const PERFUMERY_SIZES = [
  "5ml (Decant)",
  "10ml (Decant)",
  "30ml",
  "50ml",
  "60ml",
  "75ml",
  "80ml",
  "100ml",
  "105ml",
  "200ml",
] as const;

export const QUICK_SIZES = [
  "PP",
  "P",
  "M",
  "G",
  "GG",
  "XG",
  "G1",
  "Tamanho Único",
  "36",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "30ml",
  "50ml",
  "60ml",
  "75ml",
  "80ml",
  "100ml",
  "105ml",
  "200ml",
] as const;

export const SHOE_SIZES = [
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
] as const;

export interface NicheCatalogDefaults {
  categories: readonly string[];
  materials: readonly string[];
}

const MENSWEAR_CATALOG_DEFAULTS: NicheCatalogDefaults = {
  categories: [
    "Camisetas Frases",
    "Camisetas Oversized",
    "Grifes (Nike / Lacoste / Hilfiger)",
    "Polos & Manga Longa",
    "Conjuntos & Bermudas",
    "Tênis de Molas",
    "Perfumes & Fragrâncias",
    "Bonés & Acessórios",
  ],
  materials: [
    "Algodão 30.1 Penteado",
    "Malha Peruana / Suedine",
    "Piquet Premium",
    "Moletom",
    "Dry Fit / Esportivo",
    "Jeans / Sarja",
    "Mesh & Sintético",
  ],
};

const PERFUMERY_CATALOG_DEFAULTS: NicheCatalogDefaults = {
  categories: [
    "Masculino",
    "Feminino",
    "Compartilhável",
    "Perfumes Árabes",
    "Importados",
    "Contratipos",
    "Decants",
    "Kits & Presentes",
  ],
  materials: [
    "Oriental • Amadeirado",
    "Aromático • Amadeirado",
    "Cítrico • Amadeirado",
    "Floral • Oriental",
    "Floral • Frutado",
    "Doce • Gourmand",
    "Doce • Amadeirado",
    "Fresco • Cítrico",
  ],
};

const COSMETICS_CATALOG_DEFAULTS: NicheCatalogDefaults = {
  categories: [
    "Perfumaria",
    "Hidratantes & Body Splash",
    "Cuidados Faciais",
    "Cuidados Corporais",
    "Maquiagem",
    "Kits & Presentes",
  ],
  materials: ["Floral", "Adocicado", "Cítrico", "Amadeirado", "Suave", "Vegano"],
};

export const NICHE_CATALOG_DEFAULTS: Record<StoreNiche, NicheCatalogDefaults> = {
  "moda-masculina": MENSWEAR_CATALOG_DEFAULTS,
  moda: {
    categories: [
      "Camisetas",
      "Conjuntos",
      "Polos & Camisas",
      "Calças",
      "Bermudas & Shorts",
      "Moletons & Jaquetas",
      "Tênis & Calçados",
      "Acessórios",
    ],
    materials: [
      "Algodão",
      "Malha Peruana",
      "Piquet",
      "Linho",
      "Moletom",
      "Jeans",
      "Sarja",
      "Poliamida",
    ],
  },
  calcados: {
    categories: [
      "Tênis de Molas",
      "Tênis Casual",
      "Tênis Esportivo",
      "Chinelos & Slides",
      "Botas & Coturnos",
      "Sapatênis",
    ],
    materials: [
      "Mesh & Sintético",
      "Couro",
      "Couro Sintético",
      "Camurça",
      "Nobuck",
      "Têxtil / Knit",
      "Borracha / EVA",
    ],
  },
  acessorios: {
    categories: ["Bonés", "Correntes", "Pulseiras", "Relógios", "Bolsas & Shoulder Bags", "Óculos"],
    materials: ["Aço Inox", "Prata 925", "Banhado", "Têxtil", "Couro", "Acetato"],
  },
  semijoias: {
    categories: ["Correntes", "Pulseiras", "Anéis", "Pingentes", "Brincos", "Conjuntos"],
    materials: ["Prata 925", "Aço Inox", "Banho de Ouro 18k", "Ródio"],
  },
  perfumaria: PERFUMERY_CATALOG_DEFAULTS,
  perfumes: PERFUMERY_CATALOG_DEFAULTS,
  fragrancias: PERFUMERY_CATALOG_DEFAULTS,
  cosmeticos: COSMETICS_CATALOG_DEFAULTS,
  beleza: COSMETICS_CATALOG_DEFAULTS,
  outros: {
    categories: ["Destaques", "Lançamentos", "Mais Vendidos", "Kits", "Promoções"],
    materials: ["Tradicional", "Importado", "Exclusivo", "Edição Limitada"],
  },
};

export const NICHE_DEFAULT_CATEGORIES: Record<StoreNiche, readonly string[]> = {
  "moda-masculina": NICHE_CATALOG_DEFAULTS["moda-masculina"].categories,
  moda: NICHE_CATALOG_DEFAULTS.moda.categories,
  calcados: NICHE_CATALOG_DEFAULTS.calcados.categories,
  acessorios: NICHE_CATALOG_DEFAULTS.acessorios.categories,
  semijoias: NICHE_CATALOG_DEFAULTS.semijoias.categories,
  perfumaria: NICHE_CATALOG_DEFAULTS.perfumaria.categories,
  perfumes: NICHE_CATALOG_DEFAULTS.perfumes.categories,
  fragrancias: NICHE_CATALOG_DEFAULTS.fragrancias.categories,
  cosmeticos: NICHE_CATALOG_DEFAULTS.cosmeticos.categories,
  beleza: NICHE_CATALOG_DEFAULTS.beleza.categories,
  outros: NICHE_CATALOG_DEFAULTS.outros.categories,
};

export const NICHE_DEFAULT_MATERIALS: Record<StoreNiche, readonly string[]> = {
  "moda-masculina": NICHE_CATALOG_DEFAULTS["moda-masculina"].materials,
  moda: NICHE_CATALOG_DEFAULTS.moda.materials,
  calcados: NICHE_CATALOG_DEFAULTS.calcados.materials,
  acessorios: NICHE_CATALOG_DEFAULTS.acessorios.materials,
  semijoias: NICHE_CATALOG_DEFAULTS.semijoias.materials,
  perfumaria: NICHE_CATALOG_DEFAULTS.perfumaria.materials,
  perfumes: NICHE_CATALOG_DEFAULTS.perfumes.materials,
  fragrancias: NICHE_CATALOG_DEFAULTS.fragrancias.materials,
  cosmeticos: NICHE_CATALOG_DEFAULTS.cosmeticos.materials,
  beleza: NICHE_CATALOG_DEFAULTS.beleza.materials,
  outros: NICHE_CATALOG_DEFAULTS.outros.materials,
};

export function resolveSafeNiche(niche: unknown = safeConfig().niche): StoreNiche {
  const raw = String(niche ?? "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (raw && raw in NICHE_CATALOG_DEFAULTS) {
    return raw as StoreNiche;
  }
  if (
    raw.includes("masculin") ||
    raw.includes("street") ||
    raw.includes("menswear") ||
    raw.includes("urbana")
  ) {
    return "moda-masculina";
  }
  if (raw.includes("perfum") || raw.includes("fragranc") || raw.includes("aroma")) {
    return "perfumaria";
  }
  if (raw.includes("cosmetic") || raw.includes("beleza") || raw.includes("maqui")) {
    return "cosmeticos";
  }
  if (raw.includes("calcad") || raw.includes("sapat") || raw.includes("tenis")) {
    return "calcados";
  }
  if (raw.includes("joia")) {
    return "semijoias";
  }
  if (raw.includes("acessor")) {
    return "acessorios";
  }
  if (raw.includes("moda") || raw.includes("roupa") || raw.includes("vest")) {
    return "moda-masculina";
  }
  return "moda-masculina";
}

export function getNicheCatalogDefaults(niche: unknown = safeConfig().niche): NicheCatalogDefaults {
  const resolved = resolveSafeNiche(niche);
  return NICHE_CATALOG_DEFAULTS[resolved] ?? MENSWEAR_CATALOG_DEFAULTS;
}

export function isPerfumeryNiche(niche: unknown = safeConfig().niche): boolean {
  const resolved = resolveSafeNiche(niche);
  return (
    resolved === "perfumaria" ||
    resolved === "perfumes" ||
    resolved === "fragrancias" ||
    resolved === "cosmeticos" ||
    resolved === "beleza"
  );
}

export function isFashionNiche(niche: unknown = safeConfig().niche): boolean {
  const resolved = resolveSafeNiche(niche);
  return resolved === "moda-masculina" || resolved === "moda";
}

export function isFootwearNiche(niche: unknown = safeConfig().niche): boolean {
  return resolveSafeNiche(niche) === "calcados";
}

export function supportsSizes(niche: unknown = safeConfig().niche): boolean {
  const resolved = resolveSafeNiche(niche);
  return (
    resolved === "moda-masculina" ||
    resolved === "moda" ||
    resolved === "calcados" ||
    resolved === "perfumaria" ||
    resolved === "perfumes" ||
    resolved === "fragrancias"
  );
}

export function getQuickSizesForNiche(niche: unknown = safeConfig().niche): readonly string[] {
  const resolved = resolveSafeNiche(niche);
  if (resolved === "moda-masculina") return MENSWEAR_SIZES;
  if (resolved === "perfumaria" || resolved === "perfumes" || resolved === "fragrancias") {
    return PERFUMERY_SIZES;
  }
  if (resolved === "calcados") return SHOE_SIZES;
  return QUICK_SIZES;
}

export function getNicheDisplayName(niche: unknown = safeConfig().niche): string {
  const resolved = resolveSafeNiche(niche);
  if (resolved === "moda-masculina") return "Moda Masculina & Streetwear";
  if (resolved === "moda") return "Moda & Vestuário";
  if (resolved === "calcados") return "Tênis & Calçados";
  if (resolved === "perfumaria" || resolved === "perfumes" || resolved === "fragrancias") {
    return "Perfumaria Selecionada";
  }
  if (resolved === "cosmeticos" || resolved === "beleza") return "Perfumaria & Cosméticos";
  if (resolved === "acessorios" || resolved === "semijoias") return "Acessórios";
  return "Catálogo Selecionado";
}

export function getMaterialLabel(niche: unknown = safeConfig().niche): string {
  if (isPerfumeryNiche(niche)) return "Família Olfativa";
  if (isFashionNiche(niche)) return "Tecido / Material";
  return "Material";
}

export function getMaterialLabelPlural(niche: unknown = safeConfig().niche): string {
  if (isPerfumeryNiche(niche)) return "Famílias Olfativas";
  if (isFashionNiche(niche)) return "Tecidos & Materiais";
  return "Materiais";
}

export function getDefaultBannerAlt(storeName: string = String(safeConfig().name ?? "Loja")): string {
  return `Banner ${storeName || "Loja"}`;
}

export function toggleQuickSize(
  currentSizes: string[] | null | undefined,
  size: string,
): string[] {
  const safeCurrent = Array.isArray(currentSizes) ? currentSizes : [];
  const exists = safeCurrent.includes(size);
  const next = exists ? safeCurrent.filter((item) => item !== size) : [...safeCurrent, size];
  const canonical = [
    ...MENSWEAR_SIZES,
    ...QUICK_SIZES.filter((s) => !(MENSWEAR_SIZES as readonly string[]).includes(s)),
    ...SHOE_SIZES.filter((s) => !(QUICK_SIZES as readonly string[]).includes(s)),
    ...PERFUMERY_SIZES,
  ];
  const orderIndex = new Map<string, number>(canonical.map((label, index) => [label, index]));
  return [...next].sort((a, b) => {
    const idxA = orderIndex.get(a);
    const idxB = orderIndex.get(b);
    if (idxA !== undefined && idxB !== undefined) return idxA - idxB;
    if (idxA !== undefined) return -1;
    if (idxB !== undefined) return 1;
    return a.localeCompare(b, "pt-BR");
  });
}

export function getWhatsappUrl(
  message?: string,
  whatsappNumber: string = String(safeConfig()?.whatsapp ?? ""),
): string {
  const digits = String(whatsappNumber || safeConfig()?.whatsapp || "").replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function hasActivePhysicalStore(config?: Partial<StoreConfig> | null): boolean {
  const target = config && typeof config === "object" ? config : safeConfig();
  return Boolean(target?.physicalStore?.active);
}

export function getPhysicalStoreMapsUrl(store?: Partial<PhysicalStoreConfig> | null): string {
  const ps = store && typeof store === "object" ? store : safeConfig()?.physicalStore;
  if (!ps) return "https://www.google.com/maps";
  const explicitUrl = String(ps?.mapsUrl ?? "").trim();
  if (/^https?:\/\//i.test(explicitUrl)) return explicitUrl;
  const query =
    String(ps?.mapsQuery ?? "").trim() ||
    [ps?.address, ps?.cityState]
      .filter((item): item is string => typeof item === "string" && item.trim() !== "")
      .join(", ");
  if (!query) return "https://www.google.com/maps";
  if (/^https?:\/\//i.test(query)) return query;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
