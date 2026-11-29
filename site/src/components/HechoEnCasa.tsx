"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { photo, photoSet } from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

/** Lo que sale del obrador de la tienda (todas son fotos reales de Instagram @lacarniceriadetomas). */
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
 * Galería horizontal fijada: el scroll vertical desplaza las piezas en horizontal (desde 1024 px).
 * En móvil y con movimiento reducido es un carrusel con scroll-snap.
 */
export default function HechoEnCasa() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);

  // Móvil: la barra avanza con el carrusel y el aviso se apaga en cuanto se desliza.
  const onTrackScroll = () => {
    const t = track.current;
    if (!t || window.innerWidth >= 1024) return;
    const max = t.scrollWidth - t.clientWidth;
    const p = max > 0 ? t.scrollLeft / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${0.17 + p * 0.83})`;
    if (hint.current && t.scrollLeft > 24) hint.current.style.opacity = "0";
  };

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      // Ligero desplazamiento interno de cada foto: sensación de profundidad.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={wrap} aria-labelledby="casa-title casa-title-m" className="relative overflow-clip border-y border-line bg-[#0a0a0b]">
      {/* Título en móvil: fuera del carrusel, con su margen */}
      <div className="px-5 pb-10 pt-20 sm:px-8 lg:hidden">
        <h2 id="casa-title-m" className="display text-[clamp(3rem,13vw,4.5rem)] leading-[1.04]">
          Hecho <span className="led-text">en casa.</span>
        </h2>
        <p className="mt-5 max-w-[34ch] text-lg text-bone/75">
          Casi todo lo que ves en el mostrador sale del obrador de la tienda.
        </p>
      </div>
      <div
        ref={track}
        onScroll={onTrackScroll}
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:h-[100dvh] lg:w-max lg:snap-none lg:items-center lg:gap-8 lg:overflow-visible lg:px-12 lg:pb-0"
      >
        {/* Título dentro de la galería solo en escritorio */}
        <div className="hidden w-[34vw] shrink-0 flex-col justify-center pr-8 lg:flex">
          <h2 id="casa-title" className="display text-[clamp(3rem,7vw,6.5rem)] leading-[1.04]">
            Hecho <span className="led-text">en casa.</span>
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg text-bone/75">
            Casi todo lo que ves en el mostrador sale del obrador de la tienda.
          </p>
        </div>
        {pieces.map((p, i) => (
          <figure key={p.img} className={`w-[78vw] shrink-0 snap-start sm:w-[420px] ${i % 2 ? "lg:w-[30vw] lg:self-end lg:pb-[10vh]" : "lg:w-[34vw] lg:self-start lg:pt-[12vh]"}`}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-ink-3">
              <img
                data-parallax
                src={photo(p.img, 1280)}
                srcSet={photoSet(p.img)}
                sizes="(min-width: 1024px) 34vw, 78vw"
                alt={p.name}
                loading="lazy"
                className="absolute inset-y-0 -left-[10%] h-full w-[120%] max-w-none object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="display text-2xl">{p.name}</span>
            </figcaption>
            <p className="mt-1 text-sm text-mute">{p.note}</p>
          </figure>
        ))}
        <div className="w-1 shrink-0 lg:w-[8vw]" aria-hidden="true" />
      </div>

      {/* Móvil: progreso del carrusel y aviso para deslizar */}
      <div className="px-5 pb-20 pt-6 sm:px-8 lg:hidden" aria-hidden="true">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div ref={bar} className="h-full w-full origin-left scale-x-[0.17] rounded-full bg-led shadow-[0_0_8px_var(--led)] transition-transform duration-150" />
        </div>
        <p ref={hint} className="mt-4 flex items-center gap-2 text-sm text-bone/75 transition-opacity duration-500">
          Desliza para ver más
          <ArrowRight className="size-4 animate-[nudge_1.4s_ease-in-out_infinite] text-led" />
        </p>
      </div>
      <style>{`@keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}@media (prefers-reduced-motion:reduce){[class*="nudge"]{animation:none}}`}</style>
    </section>
  );
}
