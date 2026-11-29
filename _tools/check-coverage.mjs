// Comprueba que TODAS las fotos únicas de _material-cliente aparecen en la web.
// Lee qué archivo de origen genera cada foto (process-material*.mjs) y si ese nombre se usa en el código.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "_material-cliente");
const code = ["site/src/data", "site/src/components"].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).map((f) => fs.readFileSync(path.join(ROOT, d, f), "utf8"))).join("\n");

// nombre de salida -> archivo de origen
const map = {};
for (const s of ["process-material.mjs", "process-material-2.mjs"]) {
  const t = fs.readFileSync(path.join(import.meta.dirname, s), "utf8");
  for (const m of t.matchAll(/"([a-z0-9-]+)":\s*\["([^"]+)"/g)) map[m[1]] = m[2];
  // carteles navideños: { roscon: "n1.jpeg", ... }
  const p = t.match(/const posters = \{([^}]*)\}/);
  if (p) for (const m of p[1].matchAll(/"?([a-z-]+)"?:\s*"([^"]+)"/g)) map["poster:" + m[1]] = m[2];
}
const usedSource = new Set();
for (const [out, src] of Object.entries(map)) {
  const key = out.startsWith("poster:") ? out.slice(7) : out;
  const re = new RegExp(`["'\`]${key}["'\`]`);
  if (re.test(code)) usedSource.add(src);
}
if (/presentacion\.mp4/.test(code)) { usedSource.add("mostrador.mp4"); usedSource.add("WhatsApp Video 2026-11-29 at 12.25.58.mp4"); }

const dups = JSON.parse(fs.readFileSync(path.join(ROOT, "_gen/material/duplicados.json"), "utf8")).map((g) => g.map((s) => s.split(" (")[0]));
const coveredByDup = (f) => dups.some((g) => g.includes(f) && g.some((x) => usedSource.has(x)));
const special = { "27.jpeg": "misma foto que la 65 (con texto encima): usada la 65", "33.jpeg": "EXCLUIDA: marca de agua de Adobe Stock" };

const all = fs.readdirSync(SRC).filter((f) => !f.startsWith("."));
const missing = [];
let ok = 0;
for (const f of all) {
  if (usedSource.has(f)) ok++;
  else if (coveredByDup(f)) ok++;
  else if (special[f]) console.log(` · ${f}: ${special[f]}`);
  else missing.push(f);
}
console.log(`Archivos: ${all.length} · en la web (directa o como duplicado): ${ok} · sin usar: ${missing.length}`);
if (missing.length) console.log("SIN USAR:", missing.join(", "));
