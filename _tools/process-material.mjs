// Procesa las fotos elegidas de _material-cliente (noviembre 2026) a WebP 640/1280.
// Duplicados descartados tras el análisis (analyze-material.mjs): 75=6, 99=21, n9-n14 = n1-n6, 67/71/74/78/82/93/95/98 = carteles n.
// Descartadas: 33 (marca de agua Adobe Stock), 83 (captura de Facebook), 27 (= 65 con texto).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import ffmpeg from "ffmpeg-static";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "_material-cliente");
const OUT = path.join(ROOT, "site/public/media/photos");
const NAV = path.join(ROOT, "site/public/media/navidad");
fs.mkdirSync(NAV, { recursive: true });

// nombre de salida -> [archivo, recorte superior en % (para quitar el nombre escrito arriba)]
const photos = {
  "wagyu-a": ["2.jpeg"], "wagyu-b": ["3.jpeg"], "wagyu-c": ["50.jpeg"],
  "chuleton-a": ["96.jpeg"], "chuleton-b": ["34.jpeg"], "chuleton-c": ["92.jpeg"],
  "solomillo-a": ["29.jpeg"], "solomillo-b": ["38.jpeg"],
  "lomo-vacuno-a": ["72.jpeg"],
  "osobuco-a": ["54.jpeg"],
  "redondo-ternera": ["65.jpeg"],
  "rollitos-ternera": ["11.jpeg"],
  "cerdo-a": ["30.jpeg"],
  "secreto-iberico": ["37.jpeg"],
  "lomo-iberico-relleno": ["70.jpeg", 17],
  "cordero-a": ["47.jpeg"],
  "pollo-empanado": ["44.jpeg"],
  "brochetas-a": ["60.jpeg"], "brochetas-b": ["42.jpeg"],
  "muslos-pavo": ["32.jpeg"],
  "hamburguesas-b": ["24.jpeg"], "hamburguesas-c": ["41.jpeg"],
  "pastel-tomate-b": ["89.jpeg"],
  "roscon-a": ["87.jpeg"],
  "hojaldres-a": ["102.jpeg"], "hojaldres-b": ["10.jpeg"], "hojaldres-c": ["5.jpeg"],
  "albondigas": ["46.jpeg"],
  "trampantojos-a": ["25.jpeg", 11], "trampantojos-b": ["61.jpeg"], "trampantojos-c": ["51.jpeg"], "trampantojos-d": ["63.jpeg"],
  "sandwiches": ["6.jpeg"],
  "tartas-carne-a": ["16.jpeg"], "tartas-carne-b": ["22.jpeg"],
  "rollos-hojaldre": ["100.jpeg"],
  "rollitos-jamon-a": ["66.jpeg"], "rollitos-jamon-b": ["97.jpeg"],
  "temporada-b": ["64.jpeg"], "temporada-c": ["77.jpeg"], "temporada-d": ["80.jpeg"], "temporada-e": ["52.jpeg"],
  "chorizos-a": ["9.jpeg"],
  "chorizo-fresco-a": ["39.jpeg"],
  "seron-a": ["WhatsApp Image 2026-11-29 at 12.25.59.jpeg"],
  "tomas": ["49.jpeg"],
  // fotos reales de los productos navideños
  "nav-relleno-ternera-real": ["48.jpeg"], "nav-poupietas-real": ["81.jpeg"], "nav-tronco-real": ["103.jpeg"], "nav-bombas-real": ["53.jpeg"],
};

for (const [name, [file, cropTop = 0]] of Object.entries(photos)) {
  let img = sharp(path.join(SRC, file)).rotate();
  if (cropTop) {
    const { width, height } = await sharp(path.join(SRC, file)).rotate().metadata();
    const top = Math.round((height * cropTop) / 100);
    img = sharp(await img.extract({ left: 0, top, width, height: height - top }).toBuffer());
  }
  const buf = await img.toBuffer();
  for (const w of [640, 1280]) {
    await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 700 ? 76 : 72 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
}

// Carteles navideños: completos, con su texto (decisión del cliente)
const posters = { roscon: "n1.jpeg", "relleno-ternera": "n2.jpeg", chuletones: "n3.jpeg", poupietas: "n4.jpeg", cordero: "n5.jpeg", tronco: "n6.jpeg", bombas: "n7.jpeg", "pollo-relleno": "n8.jpeg", wagyu: "55.jpeg" };
for (const [name, file] of Object.entries(posters)) {
  for (const w of [480, 900]) {
    await sharp(path.join(SRC, file)).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(NAV, `${name}-${w}.webp`));
  }
}

// Vídeo del mostrador para «Pasa y mira el mostrador» (sin audio). Se une después con el vídeo de WhatsApp del 29/11 (ver README).
const VID = path.join(ROOT, "site/public/media/video");
fs.mkdirSync(VID, { recursive: true });
execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", path.join(SRC, "mostrador.mp4"), "-an", "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(VID, "presentacion.mp4")]);
execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-ss", "8", "-i", path.join(SRC, "mostrador.mp4"), "-frames:v", "1", "-q:v", "3", path.join(VID, "presentacion-poster.jpg")]);
console.log("ok", Object.keys(photos).length, "fotos,", Object.keys(posters).length, "carteles");
