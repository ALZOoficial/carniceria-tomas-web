// Analiza _material-cliente: duplicados por huella visual (dHash) y hojas de contacto numeradas.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "_material-cliente");
const OUT = path.join(ROOT, "_gen", "material");
fs.mkdirSync(OUT, { recursive: true });

const files = fs.readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

async function dhash(file) {
  const { data } = await sharp(file).rotate().grayscale().resize(17, 16, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) bits += data[y * 17 + x] > data[y * 17 + x + 1] ? "1" : "0";
  return bits;
}
const ham = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; };

const info = [];
for (const f of files) {
  const p = path.join(SRC, f);
  const m = await sharp(p).metadata();
  info.push({ f, w: m.width, h: m.height, kb: Math.round(fs.statSync(p).size / 1024), hash: await dhash(p) });
}

// Grupos de duplicados (distancia de Hamming <= 22 sobre 256 bits)
const groups = [];
const seen = new Set();
for (let i = 0; i < info.length; i++) {
  if (seen.has(i)) continue;
  const g = [i];
  for (let j = i + 1; j < info.length; j++) if (!seen.has(j) && ham(info[i].hash, info[j].hash) <= 22) { g.push(j); seen.add(j); }
  if (g.length > 1) groups.push(g.map((k) => `${info[k].f} (${info[k].w}x${info[k].h}, ${info[k].kb}KB)`));
}
fs.writeFileSync(path.join(OUT, "duplicados.json"), JSON.stringify(groups, null, 2));
fs.writeFileSync(path.join(OUT, "info.json"), JSON.stringify(info.map(({ hash, ...r }) => r), null, 2));
console.log("grupos de duplicados:", groups.length);
for (const g of groups) console.log(" -", g.join("  |  "));

// Hojas de contacto: 4x3 por hoja, etiqueta con el nombre
const T = 380, COLS = 4, ROWS = 3, PER = COLS * ROWS;
for (let s = 0; s * PER < files.length; s++) {
  const slice = files.slice(s * PER, s * PER + PER);
  const tiles = [];
  for (let k = 0; k < slice.length; k++) {
    const buf = await sharp(path.join(SRC, slice[k])).rotate().resize(T, T, { fit: "contain", background: "#111" }).toBuffer();
    const label = Buffer.from(`<svg width="${T}" height="40"><rect width="${T}" height="40" fill="black" opacity="0.75"/><text x="10" y="28" font-size="26" font-family="Arial" font-weight="bold" fill="yellow">${slice[k].replace(/\.jpe?g$/i, "")}</text></svg>`);
    tiles.push({ input: buf, left: (k % COLS) * T, top: Math.floor(k / COLS) * T }, { input: label, left: (k % COLS) * T, top: Math.floor(k / COLS) * T });
  }
  await sharp({ create: { width: COLS * T, height: ROWS * T, channels: 3, background: "#000" } }).composite(tiles).jpeg({ quality: 80 }).toFile(path.join(OUT, `hoja_${String(s + 1).padStart(2, "0")}.jpg`));
}
console.log("hojas:", Math.ceil(files.length / PER));
