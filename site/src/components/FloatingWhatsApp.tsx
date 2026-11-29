"use client";
import { business, generalMessage, whatsappLink } from "@/data/business";
import { WhatsAppIcon } from "./Icons";

/** Botón fijo abajo a la derecha para escribir directamente a la tienda por WhatsApp. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(generalMessage)}
      target="_blank"
      rel="noopener"
      aria-label={`Escribir por WhatsApp a ${business.name}`}
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[70] flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_10px_30px_rgb(0_0_0/0.45)] transition hover:scale-105 hover:bg-[#1fbe5b] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 group-hover:max-w-[12rem] sm:inline">
        Pregunta a Tomás
      </span>
    </a>
  );
}
