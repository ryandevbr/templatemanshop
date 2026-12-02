import prodTeeMae from "@/assets/prod-tee-mae.jpg";
import prodTeeLivrou from "@/assets/prod-tee-livrou.jpg";
import prodMizunoLs from "@/assets/prod-mizuno-ls.jpg";
import prodPoloLacoste from "@/assets/prod-polo-lacoste.jpg";
import prodNikeMetallic from "@/assets/prod-nike-metallic.jpg";
import prodTommyWhite from "@/assets/prod-tommy-white.jpg";

export type ProductCategory =
  | "Todos"
  | "Camisetas Frases"
  | "Grifes (Nike / Lacoste / Hilfiger)"
  | "Tênis de Molas"
  | "Conjuntos & Bermudas"
  | "Bonés & Acessórios";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Todos",
  "Camisetas Frases",
  "Grifes (Nike / Lacoste / Hilfiger)",
  "Tênis de Molas",
  "Conjuntos & Bermudas",
  "Bonés & Acessórios",
];

export const FILTER_SIZES = ["P", "M", "G", "GG", "38", "39", "40", "41", "42", "43"] as const;

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, "Todos">;
  badge: string;
  price: number;
  sizes: string[];
  color: string;
  description: string;
  images: string[];
  isNewDrop?: boolean;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "camiseta-sonho-mae-preta",
    name: 'Camiseta Oversized "Se Esforçando Para Cada Sonho da Minha Mãe" — Preta',
    brand: "Vivaz Drop",
    category: "Camisetas Frases",
    badge: "DROP NOVO",
    price: 89.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Preta",
    description:
      "Modelagem oversized em malha 100% algodão fio 30.1 penteado de alta gramatura, gola canelada reforçada e estampa em silk de alta definição com mensagem de correria e propósito.",
    images: [prodTeeMae, prodTeeMae],
    isNewDrop: true,
  },
  {
    id: "camiseta-deus-livrou-offwhite",
    name: 'Camiseta Street "Deus Me Livrou do Mal e Me Mostrou Quem É Quem" — Off-White/Preta',
    brand: "Vivaz Drop",
    category: "Camisetas Frases",
    badge: "MAIS PEDIDO",
    price: 89.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Off-White / Preta",
    description:
      "Caimento streetwear estruturado com toque macio, costura ombro a ombro e tipografia de impacto para quem valoriza atitude e autenticidade no visual diário.",
    images: [prodTeeLivrou, prodTeeLivrou],
    isNewDrop: true,
  },
  {
    id: "tenis-mizuno-wave-prophecy-ls",
    name: "Tênis Mizuno Wave Prophecy LS — Preto/Vermelho",
    brand: "Mizuno",
    category: "Tênis de Molas",
    badge: "DROP NOVO",
    price: 349.9,
    sizes: ["39", "40", "41", "42", "43"],
    color: "Preto / Vermelho",
    description:
      "Cabedal respirável com sobreposições estruturadas e placa Wave integral em preto e vermelho carmesim. Máximo amortecimento, presença marcante e conforto o dia todo.",
    images: [prodMizunoLs, prodMizunoLs],
    isNewDrop: true,
  },
  {
    id: "polo-lacoste-live-piquet-preta",
    name: "Camiseta Polo Lacoste Live Piquet — Preta",
    brand: "Lacoste",
    category: "Grifes (Nike / Lacoste / Hilfiger)",
    badge: "LACOSTE",
    price: 129.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Preta",
    description:
      "Tecido piquet premium encorpado com acabamento impecável na gola e punhos. Corte alinhado que transita do rolê noturno ao encontro com elegância urbana.",
    images: [prodPoloLacoste, prodPoloLacoste],
  },
  {
    id: "camiseta-nike-swoosh-metallic-preta",
    name: "Camiseta Nike Sportswear Swoosh Metallic — Preta",
    brand: "Nike",
    category: "Grifes (Nike / Lacoste / Hilfiger)",
    badge: "MAIS PEDIDO",
    price: 109.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Preta",
    description:
      "Algodão premium de toque leve com aplicação metálica no peito que destaca sob qualquer iluminação. Essencial no guarda-roupa streetwear de grife.",
    images: [prodNikeMetallic, prodNikeMetallic],
  },
  {
    id: "camiseta-tommy-flag-classic-branca",
    name: "Camiseta Tommy Hilfiger Flag Classic — Branca",
    brand: "Tommy Hilfiger",
    category: "Grifes (Nike / Lacoste / Hilfiger)",
    badge: "TOMMY",
    price: 119.9,
    sizes: ["P", "M", "G", "GG"],
    color: "Branca",
    description:
      "Clássica branca em algodão penteado com bordado icônico no peito e caimento reto impecável. Contraste limpo e sofisticado para elevar qualquer combinação.",
    images: [prodTommyWhite, prodTommyWhite],
  },
];