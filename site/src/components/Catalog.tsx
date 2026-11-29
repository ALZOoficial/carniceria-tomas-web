"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { categories, photo, photoSet, productsByCategory, type Category, type CategoryId, type Product } from "@/data/catalog";
import { productMessage, whatsappLink } from "@/data/business";
import { ArrowIcon, WhatsAppIcon } from "./Icons";
import PhotoCycle from "./PhotoCycle";

const HASH = "#catalogo/";
const parseHash = (): CategoryId | null => {
  if (typeof window === "undefined" || !window.location.hash.startsWith(HASH)) return null;
  const id = window.location.hash.slice(HASH.length) as CategoryId;
  return categories.some((c) => c.id === id) ? id : null;
};
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Catalog() {
  const [open, setOpen] = useState<CategoryId | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lastTile = useRef<CategoryId | null>(null);

  const animateIn = useCallback((sel: string) => {
    if (reduced() || !stage.current) return;
    const els = stage.current.querySelectorAll(sel);
    gsap.fromTo(els, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" });
  }, []);

  const scrollToStage = () => {
    const top = stage.current!.getBoundingClientRect().top + window.scrollY - 64 - 16;
    if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top, behavior: reduced() ? "auto" : "smooth" });
  };

  const show = useCallback((id: CategoryId | null, push = true) => {
    if (id) lastTile.current = id;
    if (push) {
      const url = id ? `${HASH}${id}` : "#catalogo";
      if (window.location.hash !== url) history.pushState({ cat: id }, "", url);
    }
    setOpen(id);
  }, []);

  // Enlace directo y botón Atrás del navegador.
  useEffect(() => {
    const fromUrl = parseHash();
    if (fromUrl) setOpen(fromUrl);
    const onPop = () => setOpen(parseHash());
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => { window.removeEventListener("popstate", onPop); window.removeEventListener("hashchange", onPop); };
  }, []);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) {
      stage.current?.querySelector<HTMLElement>("#cat-panel-title")?.focus({ preventScroll: true });
      scrollToStage();
      animateIn("[data-anim]");
    } else {
      const t = lastTile.current;
      const tile = t ? stage.current?.querySelector<HTMLElement>(`[data-tile="${t}"]`) : null;
      tile?.focus({ preventScroll: true });
      scrollToStage();
      animateIn("[data-tile]");
    }
  }, [open, animateIn]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("[aria-modal='true']:not([inert])")) show(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, show]);

  const current = open ? categories.find((c) => c.id === open)! : null;

  return (
    <section id="catalogo" aria-labelledby="catalog-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="kicker" data-reveal>Catálogo y stock</p>
        <h2 id="catalog-title" className="display mt-4 text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.04]" data-reveal>
          Elige por <span className="led-text">categoría.</span>
        </h2>
        <p className="mt-5 max-w-[52ch] text-bone/75" data-reveal>
          Sin precios: el mostrador cambia cada día. Pulsa <strong className="font-semibold text-bone">Preguntar</strong> en
          cualquier producto y te confirmamos por WhatsApp si lo hay.
        </p>

        <div ref={stage} className="mt-12">
          {!current ? (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3" aria-label="Categorías">
              {categories.map((c) => (
                <CategoryTile key={c.id} c={c} onOpen={() => show(c.id)} />
              ))}
            </ul>
          ) : (
            <CategoryPanel c={current} onBack={() => show(null)} onSwitch={(id) => show(id)} />
          )}
        </div>
      </div>
    </section>
  );
}


/** Categoría: foto, nombre y número de productos siempre visibles. */
function CategoryTile({ c, onOpen }: { c: Category; onOpen: () => void }) {
  const count = productsByCategory(c.id).length;
  return (
    <li>
      <button
        type="button"
        data-tile={c.id}
        onClick={onOpen}
        aria-label={`${c.name}: ver ${count} productos`}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[6px] text-left sm:aspect-[4/3]"
      >
        {c.cover && (
          <img
            src={photo(c.cover, 1280)}
            srcSet={photoSet(c.cover)}
            sizes="(min-width: 1024px) 33vw, 50vw"
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
        <span className="pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] transition group-hover:shadow-[inset_0_0_0_2px_var(--led)] group-focus-visible:shadow-[inset_0_0_0_2px_var(--led)]" />
        <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-5 sm:bottom-5">
          <span className="min-w-0">
            <span className="display block text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.04] text-bone">{c.name}</span>
            <span className="mt-1 hidden text-sm text-bone/75 sm:block">{c.tagline}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-xs font-semibold text-bone backdrop-blur transition group-hover:bg-brand sm:text-sm">
            {count} <ArrowIcon className="size-3.5" />
          </span>
        </span>
      </button>
    </li>
  );
}

function CategoryPanel({ c, onBack, onSwitch }: { c: Category; onBack: () => void; onSwitch: (id: CategoryId) => void }) {
  const items = productsByCategory(c.id);
  return (
    <div role="region" aria-labelledby="cat-panel-title">
      <div className="sticky top-[var(--header-h)] z-20 -mx-5 border-b border-line bg-ink/90 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12" data-anim>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onBack} className="btn btn-ghost h-11 min-h-11 shrink-0 px-4">
            <ArrowIcon className="size-4 rotate-180" /> <span className="hidden sm:inline">Categorías</span>
          </button>
          <nav aria-label="Cambiar de categoría" className="no-scrollbar -mr-5 flex gap-2 overflow-x-auto pr-5">
            {categories.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => onSwitch(k.id)}
                aria-current={k.id === c.id ? "true" : undefined}
                className={`h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition ${
                  k.id === c.id ? "border-led bg-led/15 text-bone" : "border-white/12 text-mute hover:border-white/30 hover:text-bone"
                }`}
              >
                {k.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3" data-anim>
        <h3 id="cat-panel-title" tabIndex={-1} className="display text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] outline-none">
          {c.name}
        </h3>
        <p className="text-sm text-mute">{items.length} productos</p>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <li key={p.id} data-anim>
            <ProductCard p={p} />
          </li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center" data-anim>
        <button type="button" onClick={onBack} className="btn btn-ghost">
          <ArrowIcon className="size-4 rotate-180" /> Volver a las categorías
        </button>
      </div>
    </div>
  );
}

function Field({ label, value, note }: { label: string; value: string | null; note?: string }) {
  return (
    <div className="min-w-0" title={note}>
      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-led">{label}</dt>
      <dd className={`mt-0.5 text-[0.85rem] leading-snug ${value ? "font-medium text-bone" : "text-mute"}`}>{value ?? "Pendiente de confirmar"}</dd>
    </div>
  );
}

/** Ficha limpia: foto grande (alterna si hay varias), nombre, procedencia y proveedor, y WhatsApp. */
export function ProductCard({ p }: { p: Product }) {
  const wa = whatsappLink(productMessage(p.name), p.whatsapp);
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-ink-3">
        {p.images.length ? (
          <PhotoCycle
            srcs={p.images.map((k) => ({ src: photo(k, 640), srcSet: photoSet(k) }))}
            alt={p.name}
            sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 50vw"
            className="size-full"
            imgClassName="transition-[opacity,transform] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="ledboard grid size-full place-items-center p-4 text-center">
            <p className="dot led-text text-xl leading-tight">{p.name}</p>
          </div>
        )}
        {p.status && (
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-black/70 px-2.5 py-1 text-[0.7rem] font-medium text-bone backdrop-blur">
            {p.status === "temporada" ? "De temporada" : "Por encargo"}
          </span>
        )}
        {p.stockImage && (
          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-black/60 px-2 py-0.5 text-[0.65rem] text-bone/80 backdrop-blur">Imagen ilustrativa</span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <h4 className="display text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.04]">{p.name}</h4>
        {p.description && <p className="mt-1.5 line-clamp-2 text-[0.85rem] text-bone/65">{p.description}</p>}
        <dl className="mt-3 grid gap-2 sm:grid-cols-2">
          <Field label="Procedencia" value={p.origin} note={p.originNote} />
          <Field label="Proveedor" value={p.supplier} note={p.supplierNote} />
        </dl>
        <div className="mt-auto pt-4">
          <a
            href={wa}
            target="_blank"
            rel="noopener"
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 px-3 text-[0.85rem] font-semibold text-bone transition hover:border-[#25d366] hover:bg-[#25d366]/10"
            aria-label={`Preguntar por WhatsApp si hay ${p.name}`}
          >
            <WhatsAppIcon className="size-4.5 text-[#25d366]" />
            <span className="hidden sm:inline">Preguntar disponibilidad</span>
            <span className="sm:hidden">Preguntar</span>
          </a>
        </div>
      </div>
    </article>
  );
}
