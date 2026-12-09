/*
  Homenaje a Charles «Chuck» O'Rear (autor de «Bliss»): una margarita en la cresta de la Colina XP.
  Al tocarla (o pasar el ratón / enfocarla con el teclado) se abre una nota breve. Solo se ve con el fondo XP.
  Sin imágenes ni enlaces externos. Para moverla: cambia PX (móvil) o la cuenta de x en poner() (PC).
*/

import { hillY } from "./colina.js";
import { esIngles, isXP } from "./estado.js";

const PX = 0.82; /* móvil: posición horizontal sobre la colina (0 a 1 del ancho) */

const T = {
  es: {
    tip: "En memoria de Charles O’Rear",
    t: "Bliss · Charles “Chuck” O’Rear",
    p1: "Enero de 1996, condado de Sonoma (California): iba a ver a su novia, Larkin, y se detuvo a fotografiar esta colina. Cinco años después, Windows XP la hizo fondo de millones de escritorios.",
    p2: "Falleció el 17 de noviembre de 2026, a los 84 años. Esta colina es un dibujo hecho en su honor. Gracias por el paisaje.",
  },
  en: {
    tip: "In memory of Charles O’Rear",
    t: "Bliss · Charles “Chuck” O’Rear",
    p1: "January 1996, Sonoma County (California): he was on his way to see his girlfriend, Larkin, and stopped to photograph this hill. Five years later, Windows XP made it the backdrop of millions of desktops.",
    p2: "He passed away on November 17, 2026, aged 84. This hill is a drawing made in his honor. Thank you for the view.",
  },
};

const FLOR =
  '<svg viewBox="0 0 12 14" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
  '<path fill="#2f9d4c" d="M5 8h2v6H5zM3 10h2v1H3zM7 11h2v1H7z"/>' +
  '<path fill="#fff" d="M5 0h2v2H5zM5 6h2v2H5zM2 3h2v2H2zM8 3h2v2H8zM3 2h1v1H3zM8 2h1v1H8zM3 5h1v1H3zM8 5h1v1H8zM4 1h4v6H4zM3 3h6v2H3z"/>' +
  '<path fill="#ffd84a" d="M5 3h2v2H5z"/></svg>';

let btn, card, abierto = false;

function texto() {
  const L = esIngles() ? T.en : T.es;
  btn.setAttribute("aria-label", L.tip);
  btn.title = L.tip;
  card.innerHTML = `<b>${L.t}</b><p>${L.p1}</p><p>${L.p2}</p>`;
}

function poner() {
  if (!btn) return;
  /* en PC va en el hueco libre entre los iconos (izquierda) y la cabecera (derecha) */
  const x = Math.round(document.documentElement.classList.contains("dsk") ? (330 + innerWidth - 410) / 2 : innerWidth * PX);
  const y = Math.min(Math.max(hillY(x) - 22, 70), innerHeight - 140);
  for (const e of [btn, card]) {
    e.style.setProperty("--hx", x + "px");
    e.style.setProperty("--hy", Math.round(y) + "px");
  }
  card.classList.toggle("arriba", y > 250);
}

function abrir(v) {
  abierto = v;
  btn.setAttribute("aria-expanded", v ? "true" : "false");
  card.hidden = !v;
}

function sincronizar() {
  if (!btn) return;
  const ver = isXP();
  btn.hidden = !ver;
  if (!ver) abrir(false);
  else (texto(), poner());
}

export function iniciar() {
  btn = document.createElement("button");
  btn.type = "button";
  btn.className = "xp-hom";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "xp-hom-nota");
  btn.innerHTML = FLOR;
  card = document.createElement("div");
  card.id = "xp-hom-nota";
  card.className = "xp-hom-nota";
  card.setAttribute("role", "note");
  card.hidden = true;
  btn.hidden = true;
  document.body.append(btn, card);
  btn.addEventListener("click", (e) => (e.stopPropagation(), abrir(!abierto)));
  document.addEventListener("click", (e) => {
    if (abierto && !card.contains(e.target)) abrir(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && abierto) (abrir(false), btn.focus());
  });
  addEventListener("resize", poner);
  addEventListener("kixki-bg", sincronizar);
  addEventListener("kixki-lang", sincronizar);
  sincronizar();
}
