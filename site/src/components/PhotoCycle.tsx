"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Alterna varias fotos de un mismo producto con un fundido: cada una se queda 4 s y vuelve a empezar.
 * Solo avanza cuando está en pantalla. Con movimiento reducido no cambia sola (se puede cambiar con los puntos).
 */
export default function PhotoCycle({
  srcs,
  alt,
  sizes,
  className = "",
  interval = 4000,
  imgClassName = "",
  dotsClassName = "bottom-2.5",
}: {
  /** Cada elemento: { src, srcSet?, fit? }. fit "contain" muestra la imagen entera (carteles con texto). */
  srcs: { src: string; srcSet?: string; fit?: "cover" | "contain" }[];
  alt: string;
  sizes?: string;
  className?: string;
  interval?: number;
  imgClassName?: string;
  /** Posición de los puntos (por defecto abajo). En carteles con texto abajo, ponlos arriba. */
  dotsClassName?: string;
}) {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const n = srcs.length;

  useEffect(() => {
    if (n < 2 || !box.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.25 });
    io.observe(box.current);
    const t = window.setInterval(() => { if (visible.current && !document.hidden) setI((v) => (v + 1) % n); }, interval);
    return () => { io.disconnect(); window.clearInterval(t); };
  }, [n, interval]);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      {srcs.map((s, k) => (
        <img
          key={s.src}
          src={s.src}
          srcSet={s.srcSet}
          sizes={sizes}
          alt={k === 0 ? alt : ""}
          aria-hidden={k === 0 ? undefined : true}
          loading="lazy"
          className={`absolute inset-0 size-full ${s.fit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-1000 ease-in-out ${k === i ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      ))}
      {n > 1 && (
        <div className={`absolute left-1/2 z-10 flex -translate-x-1/2 gap-1.5 ${dotsClassName}`} role="group" aria-label="Fotos del producto">
          {srcs.map((s, k) => (
            <button
              key={s.src}
              type="button"
              onClick={(e) => { e.stopPropagation(); setI(k); }}
              aria-label={`Ver foto ${k + 1} de ${n}`}
              aria-pressed={k === i}
              className="grid size-6 place-items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
