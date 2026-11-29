import { BASE } from "@/lib/base";

/**
 * NAVIDAD: productos de la campaña de Navidad (carteles del cliente marcados como N1-N8, más el de Wagyu).
 * Los carteles se muestran completos, con su texto. Si hay foto real del producto, la ficha alterna cartel y foto cada 4 s.
 * Para quitar la sección al acabar la campaña: `navidad.activa = false`.
 */
export const navidad = {
  activa: true,
  titulo: "Especial Navidad",
  subtitulo: "Reserva con tiempo los productos de estas fiestas.",
};

export type NavidadItem = {
  id: string;
  name: string;
  /** Cartel (carpeta /media/navidad, sin -480/-900.webp). */
  poster: string;
  /** Fotos reales opcionales (carpeta /media/photos). */
  photos?: string[];
};

export const navidadItems: NavidadItem[] = [
  { id: "roscon", name: "Roscón navideño", poster: "roscon", photos: ["roscon-a"] },
  { id: "tronco", name: "Tronco navideño", poster: "tronco", photos: ["nav-tronco-real"] },
  { id: "relleno-ternera", name: "Relleno de ternera", poster: "relleno-ternera", photos: ["nav-relleno-ternera-real"] },
  { id: "chuletones", name: "Chuletones", poster: "chuletones" },
  { id: "wagyu", name: "Wagyu japonés", poster: "wagyu", photos: ["wagyu-a"] },
  { id: "cordero", name: "Cordero y cabrito de Candeleda", poster: "cordero" },
  { id: "pollo-relleno", name: "Pollo relleno", poster: "pollo-relleno" },
  { id: "bombas", name: "Bombas de pollo", poster: "bombas", photos: ["nav-bombas-real"] },
  { id: "poupietas", name: "Poupietas de pollo", poster: "poupietas", photos: ["nav-poupietas-real"] },
];

export const posterSrc = (key: string, w: 480 | 900 = 480) => `${BASE}/media/navidad/${key}-${w}.webp`;

export function reservaMessage(name: string) {
  return `¡Hola, buenas! Quería reservar «${name}» para Navidad. ¿Me podéis decir cómo hacerlo? ¡Muchas gracias!`;
}
