import { BASE } from "@/lib/base";
/**
 * CATÁLOGO (sin precios).
 *
 * Cómo editar:
 *  - Añadir un producto: copia un bloque de `products`, cambia `id` (único, sin espacios) y rellena los campos.
 *  - Fotos: lista en `images` los nombres de archivo de /public/media/photos (sin "-640.webp"/"-1280.webp").
 *    Si hay más de una, la ficha las va alternando cada 4 segundos. Lista vacía = sin foto.
 *  - Procedencia / proveedor: escribe el dato confirmado; deja `null` si está pendiente.
 *    En la web aparecerá «Pendiente de confirmar». NO inventar.
 *  - `whatsapp`: número distinto al general solo si un producto se consulta en otro número (normalmente vacío).
 */

export type CategoryId = "vacuno" | "cerdo" | "cordero" | "aves" | "elaborados" | "embutidos";

export type Category = {
  id: CategoryId;
  name: string;
  /** Línea corta bajo el nombre. */
  tagline: string;
  /** Foto de portada de la categoría. */
  cover: string | null;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  /** Fotos del producto, en orden. Se alternan cada 4 s si hay varias. */
  images: string[];
  /** true si TODAS las fotos son de banco (Unsplash) y no de la tienda: se muestra «Imagen ilustrativa». */
  stockImage?: boolean;
  description?: string;
  /** Procedencia confirmada (región, país, granja…). null = pendiente. */
  origin: string | null;
  /** De dónde sale el dato de procedencia, si conviene aclararlo. */
  originNote?: string;
  /** Proveedor o marca confirmada. null = pendiente. */
  supplier: string | null;
  supplierNote?: string;
  /** Etiqueta informativa opcional. No es stock en tiempo real. */
  status?: "temporada" | "encargo";
  /** Número de WhatsApp propio para este producto (opcional). */
  whatsapp?: string;
};

export const categories: Category[] = [
  { id: "vacuno", name: "Vacuno", tagline: "Ternera, cortes nobles y wagyu", cover: "chuleton-a" },
  { id: "cerdo", name: "Cerdo", tagline: "Fresco e ibérico", cover: "secreto-iberico" },
  { id: "cordero", name: "Cordero", tagline: "Pierna, canal y despiece", cover: "cordero-a" },
  { id: "aves", name: "Pollo y aves", tagline: "Pollo, pavo, brochetas y rellenos", cover: "pollo-relleno" },
  { id: "elaborados", name: "Elaborados", tagline: "Hechos en la tienda", cover: "trampantojos-a" },
  { id: "embutidos", name: "Embutidos", tagline: "Chorizos de la casa y morcillas", cover: "chorizos-a" },
];

const HOUSE = "Elaboración propia en la tienda";
const HOUSE_SUPPLIER = "La Carnicería de Tomás";

export const products: Product[] = [
  // ---------------- VACUNO ----------------
  {
    id: "ternera-guadarrama",
    name: "Ternera de la Sierra de Guadarrama",
    category: "vacuno",
    images: ["ternera-guadarrama"],
    description: "Ternera natural de la sierra, la que la casa anuncia en el mostrador.",
    origin: "Sierra de Guadarrama y Ávila",
    originNote: "Según el cartel del mostrador",
    supplier: null,
  },
  {
    id: "chuleton",
    name: "Chuletón de vacuno",
    category: "vacuno",
    images: ["chuleton-a", "chuleton-b", "chuleton-c", "chuleton-d"],
    description: "Pieza con hueso para brasa o plancha.",
    origin: null,
    supplier: null,
  },
  {
    id: "wagyu",
    name: "Wagyu japonés",
    category: "vacuno",
    images: ["wagyu-a", "wagyu-b", "wagyu-c"],
    description: "Raza de origen japonés, de veteado muy marcado.",
    origin: "Japón",
    originNote: "Según la etiqueta del producto",
    supplier: null,
  },
  {
    id: "solomillo",
    name: "Solomillo de vacuno",
    category: "vacuno",
    images: ["solomillo-a", "solomillo-b"],
    description: "El corte más tierno de la res.",
    origin: null,
    supplier: null,
  },
  {
    id: "lomo-alto",
    name: "Lomo alto",
    category: "vacuno",
    images: ["lomo-alto"],
    description: "Corte con buena infiltración de grasa, para chuletas o asado en pieza.",
    origin: null,
    supplier: null,
  },
  {
    id: "lomo-vacuno",
    name: "Lomo de vacuno",
    category: "vacuno",
    images: ["lomo-vacuno-a", "lomo-vacuno"],
    description: "En pieza o fileteado al momento.",
    origin: null,
    supplier: null,
  },
  {
    id: "redondo-ternera",
    name: "Redondo de ternera",
    category: "vacuno",
    images: ["redondo-ternera"],
    description: "Atado y listo para el horno.",
    origin: null,
    supplier: null,
  },
  {
    id: "rollitos-ternera",
    name: "Rollitos de ternera con verduras",
    category: "vacuno",
    images: ["rollitos-ternera"],
    description: "Filetes enrollados con verduras, preparados en la casa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "black-angus",
    name: "Black Angus Yerbas Bajas",
    category: "vacuno",
    images: ["black-angus"],
    description: "Vacuno de raza Black Angus.",
    origin: null,
    supplier: "Yerbas Bajas",
    supplierNote: "Marca visible en el producto",
  },
  {
    id: "carne-madurada",
    name: "Carnes maduradas (dry aged)",
    category: "vacuno",
    images: ["stock-madurada"],
    stockImage: true,
    description: "Vacuno madurado en cámara. Pregunta qué piezas hay ahora mismo.",
    origin: null,
    supplier: null,
  },
  {
    id: "osobuco",
    name: "Osobuco",
    category: "vacuno",
    images: ["osobuco-a", "osobuco"],
    description: "Jarrete con hueso y tuétano, para guisos lentos.",
    origin: null,
    supplier: null,
  },
  {
    id: "osobuco-adobado",
    name: "Osobuco adobado",
    category: "vacuno",
    images: ["osobuco-adobado"],
    description: "Adobado en la casa, listo para el horno o la cazuela.",
    origin: HOUSE,
    supplier: null,
  },
  {
    id: "chuletones-vacio",
    name: "Chuletones envasados al vacío",
    category: "vacuno",
    images: ["chuletones-vacio-a", "chuletones-vacio-b"],
    description: "Piezas envasadas al vacío. Pregunta qué hay en cámara.",
    origin: null,
    supplier: null,
  },

  // ---------------- CERDO ----------------
  {
    id: "secreto-iberico",
    name: "Secreto ibérico",
    category: "cerdo",
    images: ["secreto-iberico"],
    description: "Corte ibérico jugoso, para la plancha o la brasa.",
    origin: null,
    supplier: null,
  },
  {
    id: "lomo-iberico-relleno",
    name: "Lomo de cerdo ibérico relleno",
    category: "cerdo",
    images: ["lomo-iberico-relleno"],
    description: "Relleno y preparado en la casa, listo para el horno.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "cerdo-fresco",
    name: "Cerdo fresco",
    category: "cerdo",
    images: ["cerdo-a"],
    description: "Piezas y despiece de cerdo.",
    origin: null,
    supplier: null,
  },
  {
    id: "cerdo-iberico",
    name: "Otros cortes ibéricos",
    category: "cerdo",
    images: ["stock-iberico"],
    stockImage: true,
    description: "Pregunta qué cortes de ibérico hay esta semana.",
    origin: null,
    supplier: null,
  },

  // ---------------- CORDERO ----------------
  {
    id: "cordero",
    name: "Cordero",
    category: "cordero",
    images: ["cordero-a", "cordero"],
    description: "Pierna, canal y despiece para horno, guiso o parrilla.",
    origin: null,
    supplier: null,
  },

  // ---------------- POLLO Y AVES ----------------
  {
    id: "pollo-relleno",
    name: "Pollo relleno",
    category: "aves",
    images: ["pollo-relleno"],
    description: "Relleno y atado en la casa, listo para el horno.",
    origin: HOUSE,
    supplier: null,
  },
  {
    id: "brochetas",
    name: "Brochetas y pinchitos",
    category: "aves",
    images: ["brochetas-a", "brochetas-b"],
    description: "Con verduras, preparados en la casa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "pollo-empanado",
    name: "Tiras de pollo empanado",
    category: "aves",
    images: ["pollo-empanado"],
    description: "Listas para freír u hornear.",
    origin: null,
    supplier: null,
  },
  {
    id: "muslos-pavo",
    name: "Muslos de pavo",
    category: "aves",
    images: ["muslos-pavo"],
    description: "Para asar al horno.",
    origin: null,
    supplier: null,
  },
  {
    id: "pollo",
    name: "Pollo fresco",
    category: "aves",
    images: ["stock-pollo"],
    stockImage: true,
    description: "Entero o en piezas.",
    origin: null,
    supplier: null,
  },
  {
    id: "hamburguesa-pavo",
    name: "Hamburguesas de pavo",
    category: "aves",
    images: ["stock-hamburguesas"],
    stockImage: true,
    description: "De la casa, como el resto de hamburguesas.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },

  // ---------------- ELABORADOS ----------------
  {
    id: "hamburguesas-casa",
    name: "Hamburguesas con nombre propio",
    category: "elaborados",
    images: ["hamburguesas", "hamburguesas-b", "hamburguesas-c", "hamburguesas-d"],
    description: "«Te la tienes que ganar», «La locura», «Legendario»… Y las clásicas de ternera, cerdo, pavo o espinacas.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "trampantojos",
    name: "Trampantojos de carne",
    category: "elaborados",
    images: ["trampantojos-a", "trampantojos-b", "trampantojos-c", "trampantojos-d", "trampantojos-e"],
    description: "Parecen pasteles, piruletas o corazones, y son de carne.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "pastel-tomate",
    name: "Pastel de carne «tomate»",
    category: "elaborados",
    images: ["pastel-tomate", "pastel-tomate-b", "pastel-tomate-c"],
    description: "El trampantojo de la casa: parece un tomate y es un pastel de carne.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "hojaldres",
    name: "Hojaldres rellenos",
    category: "elaborados",
    images: ["hojaldres-a", "hojaldres-b", "hojaldres-c"],
    description: "Listos para hornear.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "rollos-hojaldre",
    name: "Rollos de hojaldre",
    category: "elaborados",
    images: ["rollos-hojaldre"],
    description: "Rellenos de carne y gratinados.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "tartas-carne",
    name: "Tartas de carne picada",
    category: "elaborados",
    images: ["tartas-carne-a", "tartas-carne-b"],
    description: "Con tomate y queso, listas para el horno.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "rollitos-jamon",
    name: "Rollitos de jamón y verduras",
    category: "elaborados",
    images: ["rollitos-jamon-a", "rollitos-jamon-b"],
    description: "Preparados en la casa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "sandwiches",
    name: "Sándwiches de la casa",
    category: "elaborados",
    images: ["sandwiches", "sandwiches-b"],
    description: "Preparados en el mostrador.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "roscon-salado",
    name: "Roscón de Reyes salado",
    category: "elaborados",
    images: ["roscon-a", "roscon-salado"],
    description: "Carne picada, jamón, queso, crema de galleta, bacon y hojaldre.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
    status: "temporada",
  },
  {
    id: "wraps",
    name: "Wraps y burritos de la casa",
    category: "elaborados",
    images: ["wraps-a", "wraps-b", "wraps-c", "wraps-d", "wraps-e"],
    description: "Rellenos de carne y listos para calentar.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "rollos-queso",
    name: "Rollos de carne con queso",
    category: "elaborados",
    images: ["rollos-queso-a", "rollos-queso-b", "rollos-queso-c"],
    description: "Cubiertos de queso rallado, para gratinar al horno.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "bacon-queso",
    name: "Bocados de bacon y queso",
    category: "elaborados",
    images: ["bacon-queso"],
    description: "Envueltos en bacon y coronados con queso.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "cestas-bacon",
    name: "Cestas de bacon rellenas",
    category: "elaborados",
    images: ["cestas-bacon"],
    description: "Montadas a mano en el obrador.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "milhojas-carne",
    name: "Milhojas de carne",
    category: "elaborados",
    images: ["milhojas-carne"],
    description: "Capas de carne con hierbas y pimienta rosa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "asado-adobado",
    name: "Asado adobado",
    category: "elaborados",
    images: ["asado-adobado"],
    description: "Pieza adobada y marcada, lista para el horno.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "solomillo-verduras",
    name: "Solomillo con verduras y espárragos",
    category: "elaborados",
    images: ["solomillo-verduras"],
    description: "Preparado en la casa, listo para el horno.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "lazos-hojaldre",
    name: "Lazos de hojaldre con jamón",
    category: "elaborados",
    images: ["lazos-hojaldre"],
    description: "Para hornear y servir.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "saquitos-filo",
    name: "Saquitos de pasta filo",
    category: "elaborados",
    images: ["saquitos-filo"],
    description: "Rellenos y cerrados a mano.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "cucuruchos",
    name: "Cucuruchos rellenos",
    category: "elaborados",
    images: ["cucuruchos"],
    description: "Conos de masa rellenos y gratinados.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "figuras-hojaldre",
    name: "Figuras de hojaldre",
    category: "elaborados",
    images: ["figuras-hojaldre-a", "figuras-hojaldre-b"],
    description: "Cochinillos, erizos y otros animalitos rellenos de carne.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "bombones-carne",
    name: "Bombones de carne",
    category: "elaborados",
    images: ["bombones-carne-a", "bombones-carne-b"],
    description: "Parecen dulces y son de carne.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "tarta-carne",
    name: "Tartas de carne decoradas",
    category: "elaborados",
    images: ["tarta-carne-a", "tarta-carne-b"],
    description: "Decoradas a mano en el obrador.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "pastelitos-navidad",
    name: "Pastelitos navideños de carne",
    category: "elaborados",
    images: ["pastelitos-navidad-a", "pastelitos-navidad-b", "pastelitos-navidad-c", "pastelitos-navidad-d", "pastelitos-navidad-e", "pastelitos-navidad-f"],
    description: "Las piezas de fiesta de la casa, en formato individual.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
    status: "temporada",
  },
  {
    id: "troncos-salados",
    name: "Troncos salados de fiesta",
    category: "elaborados",
    images: ["troncos-salados-a", "troncos-salados-b", "troncos-salados-c"],
    description: "Rollos salados decorados para la mesa de Navidad.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
    status: "temporada",
  },
  {
    id: "albondigas",
    name: "Albóndigas",
    category: "elaborados",
    images: ["albondigas"],
    description: "Preparadas en la casa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "berenjena-rellena",
    name: "Berenjena rellena",
    category: "elaborados",
    images: ["stock-berenjena"],
    stockImage: true,
    description: "Una de las favoritas de las reseñas.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "platos-cocinados",
    name: "Platos cocinados",
    category: "elaborados",
    images: ["cocinado", "cocinado-b"],
    description: "También te lo llevas cocinado: platos listos para la mesa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "temporada",
    name: "Creaciones de temporada",
    category: "elaborados",
    images: ["halloween", "temporada-b", "temporada-c", "temporada-d", "temporada-e", "temporada-f"],
    description: "Halloween, Navidad… Cada fecha trae sus piezas: calabazas, fantasmas, momias, sombreros de bruja y más.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
    status: "temporada",
  },

  // ---------------- EMBUTIDOS ----------------
  {
    id: "chorizos-casa",
    name: "Chorizos de la casa",
    category: "embutidos",
    images: ["chorizos-a", "chorizos"],
    description: "Elaboración artesanal.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "chorizo-salchichas",
    name: "Chorizo fresco y salchichas",
    category: "embutidos",
    images: ["chorizo-fresco-a", "chorizos-colgados", "chorizo-fresco-b"],
    description: "Para la plancha o la barbacoa.",
    origin: HOUSE,
    supplier: HOUSE_SUPPLIER,
  },
  {
    id: "morcilla-burgos",
    name: "Morcilla de Burgos Mágnum",
    category: "embutidos",
    images: ["morcilla-burgos"],
    origin: "Burgos",
    originNote: "Según la etiqueta",
    supplier: "Ríos",
    supplierNote: "Marca en la etiqueta",
  },
  {
    id: "morcilla-sotillo",
    name: "Morcillas De Sotillo",
    category: "embutidos",
    images: [],
    description: "La tienda es punto de venta autorizado.",
    origin: null,
    supplier: "De Sotillo",
    supplierNote: "Cartel de punto de venta autorizado en la tienda",
  },
  {
    id: "relleno-seron",
    name: "Relleno de huevo de Serón",
    category: "embutidos",
    images: ["seron-a", "relleno-seron"],
    description: "Embutido tradicional. Sin gluten, según su etiqueta.",
    origin: "Serón (Almería)",
    originNote: "Según la etiqueta",
    supplier: "Peña Cruz",
    supplierNote: "Marca en la etiqueta",
  },
];

export const productsByCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const photo = (key: string, w: 640 | 1280 = 640) => `${BASE}/media/photos/${key}-${w}.webp`;
export const photoSet = (key: string) => `${photo(key, 640)} 640w, ${photo(key, 1280)} 1280w`;
