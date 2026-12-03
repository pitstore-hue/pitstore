import occhialiCover from "@/assets/occhiali-cover.png";
import occhialiVarArgento from "@/assets/occhiali-var-argento.png";
import occhialiGallery01 from "@/assets/occhiali-gallery-01.png";
import occhialiGallery02 from "@/assets/occhiali-gallery-02.png";
import occhialiGallery03 from "@/assets/occhiali-gallery-03.png";

import sprayCover from "@/assets/spray-orale-cover.png";
import sprayGallery01 from "@/assets/spray-orale-gallery-01.png";
import sprayGallery02 from "@/assets/spray-orale-gallery-02.png";
import sprayGallery03 from "@/assets/spray-orale-gallery-03.png";

import dentifricioCover from "@/assets/dentifricio-viola-cover.png";
import dentifricioGallery01 from "@/assets/dentifricio-viola-gallery-01.png";
import dentifricioGallery02 from "@/assets/dentifricio-viola-gallery-02.png";
import dentifricioGallery03 from "@/assets/dentifricio-viola-gallery-03.png";

export type Variant = {
  id: string;
  label: string;
  price: number;
  /** Prezzo barrato, mostrato sopra al prezzo reale. */
  oldPrice?: number;
  note?: string;
  image?: string;
  /** URL del video di questa variante (es. /videos/nome-file.mp4 in /public), mostrato come overlay al posto della foto quando si preme play. */
  video?: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  image: string;
  /** Foto aggiuntive scorribili con le frecce, NON legate a nessuna variante specifica. */
  gallery?: string[];
  category: string;
  tagline: string;
  description: string;
  specs: string[];
  badge?: string;
  variantLabel?: string;
  variants?: Variant[];
  soon?: boolean;
  /** Video mostrato come overlay SOLO nella pagina del prodotto (es. /videos/nome-file.mp4 in /public), indipendente dalla variante scelta. */
  video?: string;
  /** Finestra di consegna stimata (in giorni da oggi), es. { min: 7, max: 11 }. */
  deliveryDays?: { min: number; max: number };
};

export const products: Product[] = [
  {
    slug: "occhiali-lettura-anti-luce-blu",
    name: "Occhiali da Lettura Anti-Luce Blu Senza Montatura",
    price: 11.99,
    image: occhialiCover,
    gallery: [occhialiGallery01, occhialiGallery02, occhialiGallery03],
    category: "Occhiali",
    tagline: "Occhiali da lettura ultraleggeri senza montatura con protezione dalla luce blu",
    description:
      "Occhiali da lettura quadrati senza montatura, ultraleggeri e pensati per chi passa molte ore davanti a PC, smartphone e libri. Le lenti anti-luce blu aiutano a ridurre l'affaticamento degli occhi, mentre la struttura minimal con aste in metallo li rende comodi da indossare tutto il giorno. Adatti a uomo e donna, disponibili in finitura oro o argento.",
    specs: [
      "Lenti anti-luce blu per uso prolungato davanti agli schermi",
      "Design senza montatura, ultraleggero",
      "Forma quadrata, unisex",
      "Aste e naselli in metallo",
      "Finiture disponibili: oro e argento",
    ],
    badge: "Novità",
    variantLabel: "Colore",
    variants: [
      {
        id: "oro",
        label: "Oro",
        price: 11.99,
        oldPrice: 19.99,
        note: "Risparmi 8,00 €",
        image: occhialiCover,
      },
      {
        id: "argento",
        label: "Argento",
        price: 11.99,
        oldPrice: 19.99,
        note: "Risparmi 8,00 €",
        image: occhialiVarArgento,
      },
    ],
  },
  {
    slug: "spray-orale-fresco-frutta",
    name: "Spray Orale Fresco al Gusto di Frutta",
    price: 19.99,
    image: sprayCover,
    gallery: [sprayGallery01, sprayGallery02, sprayGallery03],
    category: "Cura della persona",
    tagline: "5 spray tascabili per un alito fresco in ogni momento: litchi, pesca, uva, anguria, arancia",
    description:
      "Set di 5 spray orali tascabili da 22 ml, uno per ogni gusto: litchi, pesca, uva, anguria e arancia. Una spruzzata veloce rinfresca l'alito e neutralizza gli odori della bocca, ovunque ti trovi. Il formato compatto sta in tasca, in borsa o nello zaino, perfetto dopo i pasti, prima di un appuntamento o durante la giornata di lavoro.",
    specs: [
      "Confezione da 5 spray, uno per gusto",
      "Gusti: litchi, pesca, uva, anguria, arancia",
      "22 ml per flacone",
      "Formato tascabile, ideale da portare sempre con sé",
      "Azione rinfrescante istantanea per l'alito",
    ],
    badge: "Novità",
    variantLabel: "Confezione",
    variants: [
      {
        id: "5pz",
        label: "5pz",
        price: 19.99,
        oldPrice: 29.99,
        note: "Risparmi 10,00 €",
        image: sprayCover,
      },
    ],
  },
  {
    slug: "dentifricio-sbiancante-viola",
    name: "Dentifricio Sbiancante Viola EELHOE",
    price: 11.99,
    image: dentifricioCover,
    gallery: [dentifricioGallery01, dentifricioGallery02, dentifricioGallery03],
    category: "Cura della persona",
    tagline: "Gel sbiancante viola da 30 ml per denti più luminosi e alito fresco",
    description:
      "Dentifricio in gel sbiancante dalla formula viola, ispirato ai prodotti di bellezza coreani per la cura dei denti. Aiuta a rimuovere le macchie superficiali e a ridare luminosità al sorriso, lasciando una sensazione di freschezza. Il flacone con erogatore da 30 ml è pratico da usare e comodo da portare con sé. I risultati possono variare da persona a persona.",
    specs: [
      "Formula in gel viola per l'igiene e la cura dei denti",
      "Aiuta a rimuovere le macchie superficiali",
      "Lascia l'alito fresco",
      "Flacone con erogatore da 30 ml",
      "Ingredienti principali: acqua, niacinamide, fitato di sodio, xilitolo",
    ],
    badge: "Novità",
    variantLabel: "Confezione",
    variants: [
      {
        id: "1pz",
        label: "1 pz",
        price: 11.99,
        oldPrice: 19.99,
        note: "Risparmi 8,00 €",
        image: dentifricioCover,
      },
    ],
  },
];

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function findVariant(product: Product, variantId?: string) {
  if (!product.variants?.length) return undefined;
  return product.variants.find((v) => v.id === variantId) ?? product.variants[0];
}

export function priceOf(product: Product, variantId?: string) {
  return findVariant(product, variantId)?.price ?? product.price;
}

/** Prezzo barrato (precedente) della variante selezionata, se presente. */
export function oldPriceOf(product: Product, variantId?: string) {
  return findVariant(product, variantId)?.oldPrice;
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(value);
