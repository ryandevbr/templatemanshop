export const STORE_CONFIG = {
  name: "Vivaz",
  slug: "vivaz",
  niche: "moda-masculina",
  logoUrl: "/favicon.png",
  whatsapp: "5531997515006",
  whatsappDisplay: "(31) 99751-5006",
  instagramHandle: "@_vlvaz_",
  instagramUrl: "https://www.instagram.com/_vlvaz_/",
  announcement: {
    couponCode: "VIVAZ10",
    discountPercent: 10,
    text: "NOVO DROP DISPONÍVEL · USE O CUPOM VIVAZ10 E GANHE 10% OFF NA PRIMEIRA COMPRA",
  },
  installmentsCount: 3,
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
    secondary: "#7F1D1D",
    background: "#09090B",
    surface: "#121216",
    foreground: "#FAFAFA",
    mutedForeground: "#A1A1AA",
  },
} as const;

export type StoreConfig = typeof STORE_CONFIG;