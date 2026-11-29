# La Carnicería de Tomás — web

Web estática (Next.js 15 + TypeScript + Tailwind 4 + GSAP) para **La Carnicería de Tomás**, C/ Real, 40 · Ceuta.

**▶ Ver la web en vivo: https://alzooficial.github.io/carniceria-tomas-web/**

Cada push a `main` la vuelve a compilar y publicar automáticamente (GitHub Actions → Pages, 1–2 min).

```
site/        proyecto Next.js (código de la web)
_tools/      scripts de preparación de medios (ffmpeg + sharp)
_gen/        material de generación del vídeo de portada (Higgsfield)
```

## Publicar en Hostinger

```powershell
cd site
npm install
npm run build
```

Sube **el contenido** de `site/out/` (no la carpeta) a `public_html` por el Administrador de archivos o FTP. Incluye un `.htaccess` con caché y compresión.

Antes de publicar, cambia `SITE_URL` en `site/src/data/business.ts` por el dominio real.

## Editar contenido (sin tocar el diseño)

| Qué | Dónde |
|---|---|
| Productos, procedencias, proveedores | `site/src/data/catalog.ts` |
| Teléfono, WhatsApp, horario, dirección, valoración | `site/src/data/business.ts` |
| Prensa, vídeos, reseñas, vídeo de presentación | `site/src/data/content.ts` |
| Fotos | `site/public/media/photos/<nombre>-640.webp` y `-1280.webp` |

En cada producto, `origin` (procedencia) y `supplier` (proveedor) a `null` se muestran como «Pendiente de confirmar». Para añadir una foto nueva: añade la entrada en `_tools/build-assets.mjs` y ejecuta `node build-assets.mjs` dentro de `_tools/`.

**Vídeo de presentación:** cuando esté disponible, cópialo optimizado a `site/public/media/video/presentacion.mp4` y pon `src: "/media/video/presentacion.mp4"` en `presentationVideo` (`content.ts`). También vale un enlace de Instagram en `instagramUrl`.

## Portada con scroll (Higgsfield)

**«Abrimos la persiana»:** la fachada real de la calle Real, de noche y con la persiana bajada. Con el scroll se enciende el neón del rótulo, sube la persiana y la cámara entra hasta el mostrador real.

- **Fotogramas:** GPT Image 2.5, a partir de la foto real de la fachada (Instagram) y del interior (Google).
- **Vídeo:** dos tomas de Kling 4.0, image-to-video con fotograma inicial y final, 1080p y sin audio. Coste: unos 45 créditos.
- **Por qué Kling 4.0:** Seedance 2.5 cuesta lo mismo con audio que sin él (96 créditos por toma).
- **Pasos y prompts:** en `_gen/v2/prompts.txt`.
- **Alternativa ligera:** con movimiento reducido o ahorro de datos se muestra una imagen fija del interior.

## Datos pendientes de confirmar con Tomás

1. **Número de WhatsApp nuevo:** el cliente enviará un número distinto. Se cambia en un único sitio, `whatsapp` en `site/src/data/business.ts`, y afecta a las fichas, a Navidad, al botón flotante y al contacto.
2. **Procedencia y proveedor** de los productos que aparecen como «Pendiente de confirmar»: la mayoría del vacuno, el cerdo, el cordero y las aves. Ya confirmados: wagyu (Japón, según la etiqueta), ternera de Guadarrama, morcilla de Burgos (Ríos) y relleno de Serón (Peña Cruz).
3. **Fotos reales** que aún faltan (ahora con imagen de banco «Imagen ilustrativa»): carnes maduradas, otros cortes ibéricos, pollo fresco, hamburguesas de pavo y berenjena rellena. Las morcillas De Sotillo siguen sin foto.
4. **Material de noviembre de 2026:** están en la web todas las fotos únicas.
   - **La 33 (tomahawk)** se ha excluido por llevar la marca de agua de Adobe Stock.
   - **La 27** es la misma foto que la 65, con texto encima.
   - **La 83** (post de Facebook) se ha recortado para quitar la cabecera.
   - **Los dos vídeos del mostrador** se han unido en el vídeo de presentación.
   - **Nombres provisionales:** muchos productos nuevos se han nombrado por lo que se ve en la foto («Wraps y burritos de la casa», «Bocados de bacon y queso», «Figuras de hojaldre»…) y hay que confirmar los nombres reales con el cliente. Comprobación: `node _tools/check-coverage.mjs`.

   Algunas fotos de producto (hamburguesas, solomillos, secreto, pierna de cordero, tiras de pollo, albóndigas…) parecen de banco. Confirmar que el cliente tiene derecho a usarlas.
5. **Navidad:** al acabar la campaña, `navidad.activa = false` en `site/src/data/navidad.ts`. El cartel de Wagyu (foto 55) no venía marcado con N, pero es «Especial Navidad» y se ha incluido.
6. **Productos halal:** El Faro (2021) dice que venden productos «100 % halal». No se ha puesto en la web hasta confirmar que sigue vigente.
7. **Reparto a domicilio:** sin confirmar; no aparece en la web.
8. **Hora de apertura:** Google indica 10:00 y El Pueblo (2023) habla de las 9:30. La web usa el horario de Google.
9. **Dominio** definitivo (ver `SITE_URL`).
10. **Aviso legal y política de privacidad** (LSSI/RGPD): hacen falta el titular, el NIF y el correo de contacto.
11. **Vídeo de presentación:** ahora se usa el vídeo del mostrador que envió el cliente (848×478, baja resolución). Si hay uno de mayor calidad (el de Instagram), se sustituye en `site/public/media/video/presentacion.mp4`.
## Fuentes de los datos

- Google Business: dirección, teléfono, horario, valoración 4,4 con 26 reseñas y las reseñas citadas.
- El Pueblo de Ceuta, 21/10/2023: nombre de Tomás, 35 años de oficio, la música de primera hora, los elaborados y la carne de Madrid.
- El Faro de Ceuta, 27/04/2021: oficio desde los 16 años, siete carnicerías en Madrid y carnes maduradas.
- Fachada y fotos de Instagram @lacarniceriadetomas: carteles, etiquetas y productos.
