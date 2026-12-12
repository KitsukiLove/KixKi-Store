/*
  Etiqueta «Nueva actualización» en las tarjetas de las apps.

  REGLA (todo se decide aquí; para cambiarla basta con DIAS_ETIQUETA):
   · SE MUESTRA mientras la última versión estable de la app tenga menos de 14 días.
   · DESAPARECE sola al cumplirse los 14 días. Una versión nueva vuelve a encenderla (la fecha es la de esa versión).
   · La fecha sale de data/meta.json → "upd" (la rellena tools/sync.mjs desde GitHub, Codeberg o F-Droid)
     o del campo "updated" de apps.json (manual, para apps sin fuente automática). Si hay las dos, gana la más reciente.
   · Una fecha futura (más de 1 día) o ilegible se ignora. Si la app ya muestra «Nueva» (recién añadida) no se repite.
   · No depende de cuándo corrió la sincronización: si la Action falla un mes, las etiquetas viejas igual se apagan solas.
*/

import { $$ } from "../../core/util.js";
import { catalogoJson, metaApps } from "../catalogo/datos.js";
import { slug } from "../catalogo/logos.js";

export const DIAS_ETIQUETA = 14;
const DIA = 864e5;

/** Fecha (ms) de la última actualización conocida de una app, o 0. Función pura: se puede probar sin la página. */
export function fechaActualizacion(nombre, meta, manual) {
  const auto = meta && meta.upd && meta.upd[slug(nombre)];
  const fechas = [auto && auto.d, manual].map((d) => (d ? Date.parse(d) : NaN));
  const buenas = fechas.filter(Number.isFinite);
  return buenas.length ? Math.max(...buenas) : 0;
}

/** ¿Toca mostrar la etiqueta? Devuelve { dias, version } o null. */
export function evaluar(nombre, meta, manual, ahora = Date.now()) {
  const t = fechaActualizacion(nombre, meta, manual);
  if (!t) return null;
  const edad = (ahora - t) / DIA;
  if (edad < -1 || edad >= DIAS_ETIQUETA) return null;
  const auto = meta && meta.upd && meta.upd[slug(nombre)];
  return { dias: Math.max(0, Math.floor(edad)), version: (auto && auto.v) || "" };
}

const cuando = (n) => (n < 1 ? "hoy" : n < 2 ? "ayer" : `hace ${n} días`);
const esc = (t) =>
  String(t).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]
  );

export function iniciar() {
  const manual = {};
  catalogoJson.categories.forEach((c) =>
    c.apps.forEach((a) => {
      if (a.updated) manual[a.name] = a.updated;
    })
  );
  /* también las copias de «Favoritas» y «Novedades»: se buscan por el nombre de cada tarjeta */
  $$("#app .app").forEach((card) => {
    const h = card.querySelector("h3"),
      ln = card.querySelector(".line");
    if (!h || !ln || ln.querySelector(".upd")) return;
    const nombre = h.textContent.trim(),
      r = evaluar(nombre, metaApps, manual[nombre]);
    if (!r || ln.querySelector(".new")) return;
    const ayuda = r.version
      ? `Versión ${r.version} · publicada ${cuando(r.dias)}`
      : `Actualizada ${cuando(r.dias)}`;
    const marca = `<span class="upd" title="${esc(ayuda)}">Nueva actualización</span>`;
    const estrella = ln.querySelector(".star");
    estrella
      ? estrella.insertAdjacentHTML("beforebegin", marca)
      : ln.insertAdjacentHTML("beforeend", marca);
  });
}
