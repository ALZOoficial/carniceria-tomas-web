// Hojas ampliadas de fotos concretas: node zoom-sheet.mjs <salida> <foto1> <foto2> ... (sin .jpeg)
import path from "node:path";
import sharp from "sharp";
const [out, ...names] = process.argv.slice(2);
const T = 440, COLS = 3;
const tiles = [];
for (let k = 0; k < names.length; k++) {
  const f = path.join(import.meta.dirname, "../_material-cliente", names[k] + ".jpeg");
  const b = await sharp(f).rotate().resize(T, T, { fit: "contain", background: "#111" }).toBuffer();
  const label = Buffer.from(`<svg width="${T}" height="36"><rect width="${T}" height="36" fill="black" opacity="0.8"/><text x="8" y="26" font-size="24" font-family="Arial" font-weight="bold" fill="yellow">${names[k].slice(0, 16)}</text></svg>`);
  tiles.push({ input: b, left: (k % COLS) * T, top: Math.floor(k / COLS) * T }, { input: label, left: (k % COLS) * T, top: Math.floor(k / COLS) * T });
}
const rows = Math.ceil(names.length / COLS);
await sharp({ create: { width: COLS * T, height: rows * T, channels: 3, background: "#000" } }).composite(tiles).jpeg({ quality: 82 }).toFile(path.join(import.meta.dirname, "../_gen/material", out));
