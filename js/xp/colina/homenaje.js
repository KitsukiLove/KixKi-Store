/*
  Homenaje a Charles «Chuck» O'Rear (autor de «Bliss»): una margarita en la cresta de la Colina XP.
  Al tocarla (o pasar el ratón / enfocarla con el teclado) se abre una nota breve. Solo se ve con el fondo XP.
  Sin imágenes ni enlaces externos; sus estilos van aquí mismo (no dependen de xpbg.css). Para moverla: cambia PX (móvil) o la cuenta de x en poner() (PC).
*/

import { hillY } from "./colina.js";
import { esIngles, isXP } from "./estado.js";

const PX = 0.9; /* móvil: posición horizontal sobre la colina (0 a 1 del ancho) */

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

const CSS = `
.xp-hom{position:fixed;left:var(--hx,70%);top:var(--hy,60%);z-index:4;width:48px;height:52px;margin:0 0 0 -24px;padding:0;border:0;border-radius:10px;background:none;
  -webkit-tap-highlight-color:transparent;cursor:pointer;display:grid;place-items:center;opacity:.95;transition:opacity .2s}
.xp-hom:hover,.xp-hom:focus-visible,.xp-hom[aria-expanded="true"]{opacity:1}
.xp-hom:focus-visible{outline:2px solid #fff;outline-offset:1px}
.xp-hom svg{display:block;width:26px;height:31px;filter:drop-shadow(1px 0 0 #4a3a7a) drop-shadow(-1px 0 0 #4a3a7a) drop-shadow(0 1px 0 #4a3a7a) drop-shadow(0 -1px 0 #4a3a7a);transform-origin:50% 100%;animation:xphom 5s ease-in-out infinite alternate}
@keyframes xphom{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.xp-hom.lejos{opacity:0;pointer-events:none}
.xp-hom[hidden],.xp-hom-nota[hidden]{display:none}
.xp-hom-nota{position:fixed;left:clamp(12px,calc(var(--hx,70%) - 140px),calc(100vw - 292px));top:calc(var(--hy,60%) + 54px);z-index:7400;width:min(280px,calc(100vw - 24px));
  box-sizing:border-box;padding:10px 12px;background:#ffffe1;color:#1d1d1d;border:1px solid #000;border-radius:8px;box-shadow:3px 3px 6px rgba(0,0,0,.4);
  font:13px/1.45 Tahoma,Verdana,"Segoe UI",sans-serif}
.xp-hom-nota.arriba{top:auto;bottom:calc(100vh - var(--hy,60%) + 6px)}
.xp-hom-nota b{display:block;margin-bottom:4px;font-size:13.5px}
.xp-hom-nota p{margin:0 0 6px}.xp-hom-nota p:last-child{margin:0}
@media (prefers-reduced-motion:reduce){.xp-hom svg{animation:none}}
`;

let btn, card, abierto = false;

function texto() {
  const L = esIngles() ? T.en : T.es;
  btn.setAttribute("aria-label", L.tip);
  btn.title = L.tip;
  card.innerHTML = `<b>${L.t}</b><p>${L.p1}</p><p>${L.p2}</p>`;
}

const esPC = () => document.documentElement.classList.contains("dsk");

function poner() {
  if (!btn) return;
  /* PC: en el hueco libre entre los iconos y la cabecera, sobre la cresta. Móvil: abajo a la derecha, sobre la colina del pie de página */
  const x = Math.round(esPC() ? (330 + innerWidth - 410) / 2 : innerWidth * PX);
  const y = esPC() ? Math.min(Math.max(hillY(x) - 22, 70), innerHeight - 140) : innerHeight - 150;
  for (const e of [btn, card]) {
    e.style.setProperty("--hx", x + "px");
    e.style.setProperty("--hy", Math.round(y) + "px");
  }
  card.classList.toggle("arriba", y > 250);
  lejos();
}

/* en móvil solo asoma al llegar al final de la página (donde se ve la colina); en PC siempre */
function lejos() {
  const fin = esPC() || scrollY + innerHeight >= document.documentElement.scrollHeight - 160;
  btn.classList.toggle("lejos", !fin);
  if (!fin) abrir(false);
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
  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.append(st);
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
  addEventListener("scroll", lejos, { passive: true });
  addEventListener("kixki-bg", sincronizar);
  addEventListener("kixki-lang", sincronizar);
  sincronizar();
}
