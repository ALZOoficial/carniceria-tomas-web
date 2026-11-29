"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { photo, photoSet } from "@/data/catalog";

/** Lo que sale del obrador de la tienda (fotos reales del cliente). */
const pieces = [
  { img: "trampantojos-a", name: "Trampantojos de carne", note: "Parecen pasteles y son de carne." },
  { img: "pastel-tomate-b", name: "Pastel de carne «tomate»", note: "El trampantojo de la casa." },
  { img: "hojaldres-a", name: "Hojaldres rellenos", note: "Listos para el horno." },
  { img: "roscon-a", name: "Roscón salado", note: "Carne picada, jamón, queso y hojaldre." },
  { img: "lomo-iberico-relleno", name: "Lomo ibérico relleno", note: "Preparado en la casa." },
  { img: "chorizos-a", name: "Chorizos de la casa", note: "Elaboración artesanal, a la vista." },
  { img: "temporada-b", name: "Creaciones de temporada", note: "Cada fecha trae sus piezas." },
];

/**
 * Carrusel horizontal estático: NO depende del scroll vertical de la página (no se fija ni secuestra el scroll).
 * Se pasa de lado deslizando (móvil), con el trackpad, arrastrando con el ratón o con las flechas (escritorio).
 */
export default function HechoEnCasa() {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState<{ start: boolean; end: boolean }>({ start: true, end: false });
  const [touched, setTouched] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const p = max > 0 ? t.scrollLeft / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${0.15 + p * 0.85})`;
    const start = t.scrollLeft < 8, end = t.scrollLeft > max - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    if (t.scrollLeft > 24 && !touched) setTouched(true);
  };

  const step = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>("figure");
    const gap = parseFloat(getComputedStyle(t).columnGap || "16");
    const w = card ? card.offsetWidth + gap : t.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
  };

  // Arrastrar con el ratón (escritorio). En táctil se usa el desplazamiento nativo.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current, t = track.current;
    if (!d || !t) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      t.style.scrollSnapType = "none";
      t.scrollLeft = d.left - dx;
    }
  };
  const endDrag = () => {
    if (track.current) track.current.style.scrollSnapType = "";
    setTimeout(() => (drag.current = null), 0);
  };

  return (
    <section aria-labelledby="casa-title" className="relative overflow-clip border-y border-line bg-[#0a0a0b] py-20 sm:py-28">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <div>
          <h2 id="casa-title" className="display text-[clamp(3rem,7vw,5.5rem)] leading-[1.04]">
            Hecho <span className="led-text">en casa.</span>
          </h2>
          <p className="mt-4 max-w-[38ch] text-lg text-bone/75">Casi todo lo que ves en el mostrador sale del obrador de la tienda.</p>
        </div>
        {/* Flechas (escritorio) */}
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label="Ver anteriores" className="grid size-12 place-items-center rounded-full border border-white/15 text-bone transition hover:border-led disabled:opacity-30 disabled:hover:border-white/15">
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label="Ver siguientes" className="grid size-12 place-items-center rounded-full border border-white/15 text-bone transition hover:border-led disabled:opacity-30 disabled:hover:border-white/15">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => { if (drag.current?.moved) e.preventDefault(); }}
        tabIndex={0}
        aria-label="Galería de elaborados: desliza o usa las flechas"
        className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 outline-none sm:scroll-px-8 sm:px-8 md:cursor-grab md:active:cursor-grabbing lg:scroll-px-12 lg:gap-6 lg:px-12"
      >
        {pieces.map((p) => (
          <figure key={p.img} className="w-[78vw] shrink-0 snap-start select-none sm:w-[360px] lg:w-[calc((100vw-6rem-3rem)/3.3)] lg:max-w-[420px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-ink-3">
              <img
                src={photo(p.img, 1280)}
                srcSet={photoSet(p.img)}
                sizes="(min-width: 1024px) 30vw, 78vw"
                alt={p.name}
                loading="lazy"
                draggable={false}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-out)] hover:scale-[1.03]"
              />
            </div>
            <figcaption className="display mt-4 text-2xl">{p.name}</figcaption>
            <p className="mt-1 text-sm text-mute">{p.note}</p>
          </figure>
        ))}
        <div className="w-1 shrink-0 lg:w-6" aria-hidden="true" />
      </div>

      {/* Progreso y aviso para deslizar */}
      <div className="mx-auto max-w-[1400px] px-5 pt-6 sm:px-8 lg:px-12" aria-hidden="true">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          {/* Solo transform (no la clase scale-x de Tailwind, que usa la propiedad `scale` y se multiplicaría) */}
          <div ref={bar} style={{ transform: "scaleX(0.15)" }} className="h-full w-full origin-left rounded-full bg-led shadow-[0_0_8px_var(--led)] transition-transform duration-150" />
        </div>
        <p className={`mt-4 flex items-center gap-2 text-sm text-bone/75 transition-opacity duration-500 md:hidden ${touched ? "opacity-0" : "opacity-100"}`}>
          Desliza para ver más
          <ArrowRight className="size-4 animate-[nudge_1.4s_ease-in-out_infinite] text-led" />
        </p>
      </div>
      <style>{`@keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}@media (prefers-reduced-motion:reduce){[class*="nudge"]{animation:none}}`}</style>
    </section>
  );
}
