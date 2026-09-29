import proiettoreAsset from "@/assets/proiettore-cielo-stellato.png";
import proiettoreVar3pz from "@/assets/proiettore-var-3pz.png";
import proiettoreGallery01 from "@/assets/proiettore-gallery-01.png";
import proiettoreGallery02 from "@/assets/proiettore-gallery-02.png";
import proiettoreGallery03 from "@/assets/proiettore-gallery-03.png";
import proiettoreGallery04 from "@/assets/proiettore-gallery-04.png";

import cuboLedCover from "@/assets/cubo-led-cover.png";
import cuboLedVarAssemblato from "@/assets/cubo-led-var-assemblato.png";
import cuboLedVarKit from "@/assets/cubo-led-var-kit.png";
import cuboLedGallery01 from "@/assets/cubo-led-gallery-01.png";
import cuboLedGallery02 from "@/assets/cubo-led-gallery-02.png";
import cuboLedGallery03 from "@/assets/cubo-led-gallery-03.png";
import cuboLedGallery04 from "@/assets/cubo-led-gallery-04.png";

import cavoCover from "@/assets/cavo-4in1-cover.png";
import cavoVarNero from "@/assets/cavo-4in1-var-nero.png";
import cavoVarBlu from "@/assets/cavo-4in1-var-blu.png";
import cavoVarVerde from "@/assets/cavo-4in1-var-verde.png";
import cavoVarViola from "@/assets/cavo-4in1-var-viola.png";
import cavoGallery01 from "@/assets/cavo-4in1-gallery-01.png";
import cavoGallery02 from "@/assets/cavo-4in1-gallery-02.png";
import cavoGallery03 from "@/assets/cavo-4in1-gallery-03.png";
import cavoGallery04 from "@/assets/cavo-4in1-gallery-04.png";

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
    slug: "proiettore-cielo-stellato",
    name: "Lampada Cubo Effetto Onde d'Acqua",
    price: 34.99,
    image: proiettoreAsset,
    gallery: [proiettoreGallery01, proiettoreGallery02, proiettoreGallery03, proiettoreGallery04],
    category: "Proiettori",
    tagline: "Proiettore a cubo con effetto onde d'acqua, 16 colori regolabili da telecomando",
    description:
      "Lampada a forma di cubo in cristallo acrilico con texture a onde d'acqua: la luce LED alla base crea riflessi dinamici che sembrano acqua in movimento. 16 colori selezionabili tramite telecomando incluso, con dimmer a regolazione continua da 10% a 100% per adattare l'atmosfera a ogni momento della giornata. Design elegante adatto a comodino, scrivania o soggiorno.",
    specs: [
      "16 colori selezionabili tramite telecomando incluso",
      "Dimmer a regolazione continua, luminosità dal 10% al 100%",
      "Texture 'onde d'acqua', effetto tridimensionale",
      "Design elegante da comodino o scrivania",
      "Dimensioni: 9,5 x 11 x 11 cm",
    ],
    badge: "Novità",
    variantLabel: "Modello",
    variants: [
      {
        id: "cubo-cristallo-rgb",
        label: "Cubo RGB 16 colori",
        price: 34.99,
        oldPrice: 42.99,
        note: "Risparmi 8,00 €",
        image: proiettoreVar3pz,
      },
    ],
  },
  {
    slug: "cavo-dati-4-in-1-portachiavi",
    name: "Cavo Dati 4 in 1 con Display Digitale",
    price: 9.99,
    image: cavoCover,
    video: "/videos/cavo-dati-4-in-1.mp4",
    gallery: [cavoGallery01, cavoGallery02, cavoGallery03, cavoGallery04],
    category: "Cavi",
    tagline: "Cavo 4 in 1 a portachiavi con display digitale, ricarica rapida fino a 65W",
    description:
      "Cavo dati 4 in 1 compatto in formato portachiavi: lo porti sempre con te e ricarichi qualsiasi dispositivo, dallo smartphone al tablet fino al portatile. Ricarica rapida fino a 65W (fino a 27W per iPhone), trasferimento dati, display digitale che mostra la potenza di ricarica in tempo reale e treccia in nylon resistente. Include una porta USB-C femmina integrata per riporre il connettore in modo sicuro.",
    specs: [
      "4 in 1: più connettori in un solo cavo",
      "Ricarica rapida 65W + 27W",
      "Ricarica e trasferimento dati",
      "Display digitale con indicazione della potenza",
      "Treccia in nylon resistente, formato portachiavi",
      "Porta USB-C femmina integrata per uno stoccaggio sicuro",
    ],
    badge: "Novità",
    variantLabel: "Colore",
    variants: [
      { id: "nero", label: "Nero", price: 9.99, oldPrice: 16.39, note: "Risparmi 6,40 €", image: cavoVarNero },
      { id: "blu", label: "Blu", price: 9.99, oldPrice: 16.39, note: "Risparmi 6,40 €", image: cavoVarBlu },
      { id: "verde", label: "Verde", price: 9.99, oldPrice: 16.39, note: "Risparmi 6,40 €", image: cavoVarVerde },
      { id: "viola", label: "Viola", price: 9.99, oldPrice: 16.39, note: "Risparmi 6,40 €", image: cavoVarViola },
    ],
  },
  {
    slug: "cubo-led-infinity-tunnel",
    name: "Cubo LED Infinity Effetto Tunnel 4D",
    price:54.99,
    image: cuboLedCover,
    gallery: [cuboLedGallery01, cuboLedGallery02, cuboLedGallery03, cuboLedGallery04],
    category: "Cubi LED",
    tagline: "Cubo luminoso con effetto tunnel infinito 4D, disponibile assemblato o in kit fai-da-te",
    description:
      "Cubo decorativo con struttura a LED che crea un affascinante effetto tunnel infinito, ideale come lampada d'atmosfera per comodino, scrivania o postazione gaming. Disponibile già assemblato e pronto all'uso, oppure in versione kit fai-da-te per chi ama montare i propri progetti: un'esperienza di assemblaggio semplice e divertente, con tutti i componenti inclusi. Alimentazione tramite USB, luce bianca intensa e design moderno in acrilico trasparente.",
    specs: [
      "Effetto tunnel infinito 4D con struttura a LED",
      "Alimentazione USB, luce bianca",
      "Disponibile assemblato o in kit fai-da-te da montare",
      "Struttura in acrilico trasparente, design moderno",
      "Ottimo come lampada d'atmosfera da comodino o scrivania",
    ],
    badge: "Novità",
    variantLabel: "Versione",
    variants: [
      {
        id: "assemblato",
        label: "Assemblato",
        price: 54.99,
        oldPrice: 79.99,
        note: "Risparmi 25,00 €",
        image: cuboLedVarAssemblato,
        video: "/videos/cubo-led-infinity-tunnel.mp4",
      },
      {
        id: "kit-fai-da-te",
        label: "Kit fai-da-te",
        price: 34.99,
        oldPrice: 54.99,
        note: "Risparmi 20,00 €",
        image: cuboLedVarKit,
        video: "/videos/cubo-led-kit-fai-da-te.mp4",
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
