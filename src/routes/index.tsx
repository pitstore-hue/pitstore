import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock, ShieldCheck, Sparkles, Tag, Truck } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { formatPrice, priceOf, products } from "@/lib/products";

const DESCRIPTION =
  "Idee smart e gadget a piccoli prezzi. Spedizione gratuita da 25 €, pagamento con carta, Apple Pay, Google Pay e PayPal.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PitStore — Idee smart a piccoli prezzi" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "PitStore — Idee smart a piccoli prezzi" },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Home,
});

const perks = [
  { icon: Truck, title: "Spedizione gratuita", text: "Per ordini da 25€" },
  { icon: ShieldCheck, title: "Reso facile", text: "Reso gratuito entro 14 giorni" },
  { icon: Lock, title: "Pagamenti sicuri", text: "Carta, PayPal, Apple Pay e Google Pay" },
];

const reasons = [
  {
    icon: Tag,
    title: "Prezzi contenuti",
    text: "Selezioniamo prodotti utili e curiosi che costano meno di quanto immagini.",
  },
  {
    icon: Sparkles,
    title: "Scelti con cura",
    text: "Pochi articoli alla volta, descritti in modo chiaro, con foto e dettagli.",
  },
  {
    icon: Truck,
    title: "Arrivano a casa tua",
    text: "Consegna a domicilio con data stimata sempre indicata nella scheda.",
  },
];

// Posizioni delle tre card nel collage della hero.
const collage = [
  "left-0 top-8 w-[56%] -rotate-6",
  "right-0 top-0 w-[50%] rotate-6",
  "bottom-0 left-[24%] w-[52%] rotate-2",
];

function Home() {
  const featured = products.filter((p) => !p.soon).slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-x-clip">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-10 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-10 -right-20 -z-10 size-80 rounded-full bg-accent/25 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 py-14 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold">
              <Sparkles className="size-3.5 text-primary" />
              Nuovi arrivi nel catalogo
            </span>
            <h1 className="mt-5 text-5xl leading-[1.02] md:text-7xl">
              Piccoli prezzi,
              <br />
              <span className="text-gradient">grandi idee.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Gadget utili, accessori e prodotti per la cura di sé, scelti uno ad uno e spediti
              direttamente a casa tua.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/catalogo" className="btn-base btn-primary !px-7 !py-3.5 !text-base">
                Scopri il catalogo
                <ArrowRight className="size-4" />
              </Link>
              <Link to="/contatti" className="btn-base btn-outline !px-7 !py-3.5 !text-base">
                Parla con noi
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Spedizione gratuita da 25€ · Reso entro 14 giorni
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            {featured.map((p, i) => (
              <Link
                key={p.slug}
                to="/prodotto/$slug"
                params={{ slug: p.slug }}
                className={`surface-card absolute overflow-hidden p-2 transition-transform duration-300 hover:z-10 hover:scale-105 ${collage[i]}`}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  width={600}
                  height={600}
                  className="aspect-square w-full rounded-xl object-cover ring-1 ring-border"
                />
                <div className="flex items-center justify-between px-1.5 pb-1 pt-2">
                  <span className="truncate text-xs font-semibold">{p.category}</span>
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
                    {formatPrice(priceOf(p))}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VANTAGGI */}
      <section className="container-page grid gap-4 sm:grid-cols-3">
        {perks.map((f) => (
          <div key={f.title} className="surface-card flex items-start gap-3 p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary">
              <f.icon className="size-5 text-primary" />
            </span>
            <div>
              <p className="text-sm font-bold">{f.title}</p>
              <p className="text-sm text-muted-foreground">{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* PRODOTTI */}
      <section className="container-page mt-20">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl">I prodotti</h2>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Vedi tutto <ArrowRight className="size-4" />
          </Link>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Sfoglia i prodotti: per acquistare vai alla scheda prodotto o al catalogo.
        </p>
        <div className="mt-8 flex items-stretch gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <div key={p.slug} className="flex w-[80%] flex-shrink-0 sm:w-auto sm:flex-shrink">
              <ProductCard product={p} readOnly />
            </div>
          ))}
        </div>
      </section>

      {/* PERCHÉ PITSTORE */}
      <section className="container-page mt-24">
        <h2 className="text-3xl md:text-4xl">Perché PitStore</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="surface-card p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand text-primary-foreground">
                <r.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-xl">{r.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BANNER FINALE */}
      <section className="container-page mb-10 mt-20">
        <div className="bg-brand relative overflow-hidden rounded-[2rem] px-6 py-12 text-center text-primary-foreground md:px-12 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full bg-white/15 blur-2xl"
          />
          <h2 className="relative text-3xl md:text-5xl">Trova il tuo prossimo preferito</h2>
          <p className="relative mx-auto mt-3 max-w-md text-primary-foreground/90">
            Dai un'occhiata al catalogo: spedizione gratuita da 25€.
          </p>
          <Link
            to="/catalogo"
            className="btn-base relative mt-7 bg-white !px-7 !py-3.5 !text-base text-foreground hover:scale-105"
          >
            Vai al catalogo
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
