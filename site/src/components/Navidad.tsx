"use client";
import { useId, useState } from "react";
import { CaretDown, Snowflake } from "@phosphor-icons/react/dist/ssr";
import { navidad, navidadItems, posterSrc, reservaMessage } from "@/data/navidad";
import { photo, photoSet } from "@/data/catalog";
import { whatsappLink } from "@/data/business";
import PhotoCycle from "./PhotoCycle";
import { WhatsAppIcon } from "./Icons";

/**
 * Especial Navidad: franja compacta con acento frío (contrasta con el negro y rojo de la web).
 * Cerrada ocupa poco; al abrirla aparecen todos los productos navideños con su cartel completo.
 */
export default function Navidad() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  if (!navidad.activa) return null;

  return (
    <section
      id="navidad"
      aria-labelledby="navidad-title"
      className="relative overflow-clip border-y border-[#9fd8ff]/20 bg-[linear-gradient(120deg,#0d1620_0%,#132535_45%,#0f1c29_100%)]"
    >
      {/* Brillo frío muy sutil */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-[420px] rounded-full bg-[#9fd8ff]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full flex-wrap items-center gap-x-4 gap-y-4 py-5 text-left sm:flex-nowrap sm:gap-x-6 sm:py-7"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[#9fd8ff]/35 bg-[#9fd8ff]/10 text-[#cdeaff]">
            <Snowflake className="size-6" weight="light" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span id="navidad-title" className="display block text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.04] text-[#eaf6ff]">
              {navidad.titulo}
            </span>
            <span className="mt-1 block text-sm text-[#b9d4e6]">
              <span className="hidden sm:inline">{navidad.subtitulo} </span>
              {navidadItems.length} productos de temporada.
            </span>
          </span>

          {/* Miniaturas de carteles */}
          <span aria-hidden="true" className="hidden shrink-0 -space-x-6 md:flex">
            {navidadItems.slice(0, 4).map((it, i) => (
              <img
                key={it.id}
                src={posterSrc(it.poster)}
                alt=""
                loading="lazy"
                className="h-16 w-12 rounded-[4px] border border-[#9fd8ff]/30 object-cover shadow-lg transition-transform duration-500 group-hover:-translate-y-1"
                style={{ transitionDelay: `${i * 60}ms`, transform: `rotate(${(i - 1.5) * 4}deg)` }}
              />
            ))}
          </span>

          <span className="inline-flex shrink-0 basis-full items-center justify-center gap-2 rounded-full border sm:basis-auto border-[#9fd8ff]/40 px-5 py-2.5 text-sm font-semibold text-[#eaf6ff] transition group-hover:border-[#cdeaff] group-hover:bg-[#9fd8ff]/10">
            {open ? "Ocultar" : "Ver productos"}
            <CaretDown className={`size-4 transition-transform duration-500 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </span>
        </button>

        {/* Panel desplegable */}
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-out)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
          inert={!open}
        >
          <div className="overflow-hidden">
            <ul className="grid grid-cols-2 gap-x-3 gap-y-7 pb-10 pt-2 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
              {navidadItems.map((it) => (
                <li key={it.id} className="flex flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] border border-[#9fd8ff]/15 bg-[#0a121a]">
                    <PhotoCycle
                      srcs={[
                        { src: posterSrc(it.poster, 480), srcSet: `${posterSrc(it.poster, 480)} 480w, ${posterSrc(it.poster, 900)} 900w`, fit: "contain" },
                        ...(it.photos ?? []).map((k) => ({ src: photo(k, 640), srcSet: photoSet(k) })),
                      ]}
                      alt={`Cartel de Navidad: ${it.name}`}
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                      className="size-full"
                      dotsClassName="top-1.5 rounded-full bg-black/50 px-1"
                    />
                  </div>
                  <p className="display mt-3 text-[1.2rem] leading-[1.04] text-[#eaf6ff]">{it.name}</p>
                  <a
                    href={whatsappLink(reservaMessage(it.name))}
                    target="_blank"
                    rel="noopener"
                    className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#cdeaff] px-3 text-[0.85rem] font-semibold text-[#0d1620] transition hover:bg-white"
                    aria-label={`Reservar por WhatsApp: ${it.name}`}
                  >
                    <WhatsAppIcon className="size-4" /> Reservar
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
