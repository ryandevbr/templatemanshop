import { STORE_CONFIG, type StoreThemeConfig } from "@/config/store.config";

type Rgb = { r: number; g: number; b: number };

const DEFAULT_THEME: StoreThemeConfig = {
  primary: "#DC2626",
  primaryHover: "#EF4444",
  secondary: "#18181F",
  background: "#09090B",
  surface: "#121216",
  foreground: "#FAFAFA",
  mutedForeground: "#A1A1AA",
};

export const DARK_FOREGROUND = "#09090B";
export const LIGHT_FOREGROUND = "#FAFAFA";

const CSS_COLOR_FN_RE = /^(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color-mix)\([^;{}]+\)$/i;

export function parseHexColor(hex: string | null | undefined): Rgb | null {
  let clean = String(hex ?? "").trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function normalizeThemeColor(value: string | null | undefined, fallback: string): string {
  const raw = String(value ?? "").trim();
  if (!raw) return fallback;

  const rgb = parseHexColor(raw);
  if (rgb) {
    const toHex = (n: number) => n.toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
  }

  if (CSS_COLOR_FN_RE.test(raw)) {
    return raw;
  }

  return fallback;
}

export function hexToHslCss(color: string | null | undefined, fallbackHex = "#09090B"): string {
  const normalized = normalizeThemeColor(color, fallbackHex);
  const rgb = parseHexColor(normalized);
  if (!rgb) {
    if (CSS_COLOR_FN_RE.test(normalized)) return normalized;
    return hexToHslCss(fallbackHex, "#09090B");
  }

  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r:
        h = ((g - b) / delta) % 6;
        break;
      case g:
        h = (b - r) / delta + 2;
        break;
      default:
        h = (r - g) / delta + 4;
        break;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const sPct = Math.round(s * 1000) / 10;
  const lPct = Math.round(l * 1000) / 10;
  return `hsl(${h} ${sPct}% ${lPct}%)`;
}

export function relativeLuminance(hex: string | null | undefined): number {
  const rgb = parseHexColor(hex);
  if (!rgb) return 0;
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

export function contrastRatio(a: string | null | undefined, b: string | null | undefined): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

export function isLightColor(hex: string | null | undefined): boolean {
  if (!parseHexColor(hex)) return false;
  return contrastRatio(hex, DARK_FOREGROUND) > contrastRatio(hex, LIGHT_FOREGROUND);
}

export function readableTextOn(
  bgHex: string | null | undefined,
  darkCandidate: string = DARK_FOREGROUND,
  lightCandidate: string = LIGHT_FOREGROUND,
): string {
  if (!parseHexColor(bgHex)) return lightCandidate;
  const safeDark =
    parseHexColor(darkCandidate) && relativeLuminance(darkCandidate) < 0.25
      ? darkCandidate
      : DARK_FOREGROUND;
  const safeLight =
    parseHexColor(lightCandidate) && relativeLuminance(lightCandidate) > 0.75
      ? lightCandidate
      : LIGHT_FOREGROUND;
  return contrastRatio(bgHex, safeDark) > contrastRatio(bgHex, safeLight) ? safeDark : safeLight;
}

function deriveHoverHex(primaryHex: string): string {
  const rgb = parseHexColor(primaryHex);
  if (!rgb) return primaryHex;
  const isVeryDark = relativeLuminance(primaryHex) < 0.04;
  const adjust = (channel: number) => {
    const next = isVeryDark
      ? Math.round(channel + (255 - channel) * 0.16)
      : Math.round(channel + (255 - channel) * 0.12);
    return Math.min(255, Math.max(0, next)).toString(16).padStart(2, "0").toUpperCase();
  };
  return `#${adjust(rgb.r)}${adjust(rgb.g)}${adjust(rgb.b)}`;
}

function deriveBorderHex(bgHex: string, fgHex: string): string {
  const bg = parseHexColor(bgHex);
  const fg = parseHexColor(fgHex);
  if (!bg || !fg) return "#27272A";
  const weight = isLightColor(bgHex) ? 0.12 : 0.15;
  const mix = (a: number, b: number) =>
    Math.round(a * (1 - weight) + b * weight)
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `#${mix(bg.r, fg.r)}${mix(bg.g, fg.g)}${mix(bg.b, fg.b)}`;
}

export function getStoreThemeVariables(
  theme?: Partial<StoreThemeConfig> | null,
): Record<string, string> {
  const source = theme ?? STORE_CONFIG.theme ?? DEFAULT_THEME;
  const primaryHex = normalizeThemeColor(source.primary, DEFAULT_THEME.primary);
  const primaryHoverHex = normalizeThemeColor(source.primaryHover, deriveHoverHex(primaryHex));
  const secondaryHex = normalizeThemeColor(source.secondary, DEFAULT_THEME.secondary);
  const backgroundHex = normalizeThemeColor(source.background, DEFAULT_THEME.background);
  const surfaceHex = normalizeThemeColor(source.surface, DEFAULT_THEME.surface);
  const foregroundHex = normalizeThemeColor(source.foreground, DEFAULT_THEME.foreground);
  const mutedForegroundHex = normalizeThemeColor(
    source.mutedForeground,
    DEFAULT_THEME.mutedForeground,
  );

  const primaryForegroundHex = readableTextOn(primaryHex, DARK_FOREGROUND, LIGHT_FOREGROUND);
  const secondaryForegroundHex = readableTextOn(secondaryHex, DARK_FOREGROUND, foregroundHex);
  const borderHex = deriveBorderHex(backgroundHex, foregroundHex);

  const primary = hexToHslCss(primaryHex, DEFAULT_THEME.primary);
  const primaryHover = hexToHslCss(primaryHoverHex, DEFAULT_THEME.primaryHover);
  const primaryForeground = hexToHslCss(primaryForegroundHex, LIGHT_FOREGROUND);
  const secondary = hexToHslCss(secondaryHex, DEFAULT_THEME.secondary);
  const secondaryForeground = hexToHslCss(secondaryForegroundHex, foregroundHex);
  const background = hexToHslCss(backgroundHex, DEFAULT_THEME.background);
  const surface = hexToHslCss(surfaceHex, DEFAULT_THEME.surface);
  const foreground = hexToHslCss(foregroundHex, DEFAULT_THEME.foreground);
  const mutedForeground = hexToHslCss(mutedForegroundHex, DEFAULT_THEME.mutedForeground);
  const border = hexToHslCss(borderHex, "#27272A");

  return {
    "--primary": primary,
    "--primary-hover": primaryHover,
    "--primary-foreground": primaryForeground,
    "--ring": primary,
    "--secondary": secondary,
    "--secondary-foreground": secondaryForeground,
    "--accent": secondary,
    "--accent-foreground": secondaryForeground,
    "--background": background,
    "--card": surface,
    "--card-foreground": foreground,
    "--popover": surface,
    "--popover-foreground": foreground,
    "--surface": surface,
    "--muted": secondary,
    "--foreground": foreground,
    "--muted-foreground": mutedForeground,
    "--border": border,
    "--input": border,
    "--ink": foreground,
    "--ink-foreground": background,
    "--sidebar": surface,
    "--sidebar-foreground": foreground,
    "--sidebar-primary": primary,
    "--sidebar-primary-foreground": primaryForeground,
    "--sidebar-accent": secondary,
    "--sidebar-accent-foreground": secondaryForeground,
    "--sidebar-border": border,
    "--sidebar-ring": primary,
  };
}

export function buildRootThemeCss(
  theme: Partial<StoreThemeConfig> | null | undefined = STORE_CONFIG.theme,
): string {
  const entries = Object.entries(getStoreThemeVariables(theme))
    .map(([key, value]) => `${key}:${value};`)
    .join("");
  return `:root{${entries}}`;
}

export function applyStoreTheme(
  theme: Partial<StoreThemeConfig> | null | undefined = STORE_CONFIG.theme,
  storeName: string = STORE_CONFIG.name,
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const [variable, value] of Object.entries(getStoreThemeVariables(theme))) {
    root.style.setProperty(variable, value);
  }
  if (!document.title.trim() && storeName.trim()) {
    document.title = storeName;
  }
}
