// Segunda tanda: TODAS las fotos únicas restantes de _material-cliente (noviembre 2026).
// Única excluida: 33 (tomahawk con marca de agua de Adobe Stock). La 27 es la 65 con texto (ya usada).
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "_material-cliente");
const OUT = path.join(ROOT, "site/public/media/photos");

// nombre de salida -> [archivo, recorte superior %]
const photos = {
  "rollos-queso-a": ["13.jpeg"], "rollos-queso-b": ["1.jpeg"], "rollos-queso-c": ["8.jpeg"],
  "bacon-queso": ["7.jpeg"],
  "asado-adobado": ["12.jpeg"],
  "trampantojos-e": ["86.jpeg"],
  "wraps-a": ["58.jpeg"], "wraps-b": ["76.jpeg"], "wraps-c": ["21.jpeg"], "wraps-d": ["15.jpeg"], "wraps-e": ["17.jpeg"],
  "cucuruchos": ["56.jpeg"],
  "lazos-hojaldre": ["85.jpeg"],
  "cestas-bacon": ["19.jpeg"],
  "milhojas-carne": ["WhatsApp Image 2026-11-27 at 12.19.03.jpeg"],
  "saquitos-filo": ["14.jpeg"],
  "figuras-hojaldre-a": ["36.jpeg"], "figuras-hojaldre-b": ["79.jpeg"],
  "troncos-salados-a": ["28.jpeg"], "troncos-salados-b": ["45.jpeg"], "troncos-salados-c": ["94.jpeg"],
  "pastelitos-navidad-a": ["31.jpeg"], "pastelitos-navidad-b": ["91.jpeg"], "pastelitos-navidad-c": ["40.jpeg"],
  "pastelitos-navidad-d": ["43.jpeg"], "pastelitos-navidad-e": ["90.jpeg"], "pastelitos-navidad-f": ["73.jpeg"],
  "tarta-carne-a": ["20.jpeg"], "tarta-carne-b": ["62.jpeg"],
  "bombones-carne-a": ["57.jpeg"], "bombones-carne-b": ["88.jpeg"],
  "solomillo-verduras": ["69.jpeg"],
  "osobuco-adobado": ["59.jpeg"],
  "chuletones-vacio-a": ["84.jpeg"], "chuletones-vacio-b": ["101.jpeg"],
  // fotos extra de productos existentes
  "chuleton-d": ["4.jpeg"],
  "pastel-tomate-c": ["18.jpeg"],
  "hamburguesas-d": ["23.jpeg"],
  "sandwiches-b": ["35.jpeg"],
  "cocinado-b": ["26.jpeg"],
  "chorizo-fresco-b": ["68.jpeg"],
  "temporada-f": ["83.jpeg", 27], // post de Facebook: se recorta la cabecera con el texto
};

for (const [name, [file, cropTop = 0]] of Object.entries(photos)) {
  const src = path.join(SRC, file);
  let buf = await sharp(src).rotate().toBuffer();
  if (cropTop) {
    const { width, height } = await sharp(buf).metadata();
    const top = Math.round((height * cropTop) / 100);
    buf = await sharp(buf).extract({ left: 0, top, width, height: height - top }).toBuffer();
  }
  for (const w of [640, 1280]) {
    await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 700 ? 76 : 72 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
}
console.log("ok", Object.keys(photos).length, "fotos");
