/*
  Rediseño 2027: ventana «¡Feliz 2027!» con las apps nuevas y los cambios. Sale una sola vez, al entrar la
  actualización (en ?anonuevo sale siempre, para poder revisarla). Lee data/anonuevo.json.
*/

import { guardar, leer } from "../../core/store.js";
import { $, idioma } from "../../core/util.js";
import { META } from "../catalogo/datos.js";

const VISTA = "kixki-bienvenida27";
const TRAS_RECARGA = "kixki-estrenar"; /* qué buscar al volver de estrenar las apps */

function cerrar(velo, antes) {
  guardar(VISTA, 1);
  velo.remove();
  antes?.focus?.();
}

function buscar(nombre) {
  const q = $("#q");
  q.value = nombre;
  q.dispatchEvent(new Event("input", { bubbles: true }));
  $("#searchbox").scrollIntoView({ block: "start" });
}

/* tras el estreno en vivo las apps nuevas aún no están dibujadas: se recarga para traerlas */
function recargar(nombre) {
  guardar(VISTA, 1);
  try {
    sessionStorage.setItem(TRAS_RECARGA, nombre);
  } catch (e) {
    /* sin almacenamiento: recarga igual */
  }
  location.reload();
}

function mostrar(lote) {
  const vivo = !window.KX_LOTE;
  const en = idioma() === "en";
  const t = (es, ing) => (en ? ing : es);
  const carpetas = Object.entries(lote.apps)
    .map(([id, apps]) => {
      const [nombre, color] = META[id] || [id, "#8b6cf0"];
      const fichas = apps
        .map((a) => `<button type="button" class="bv-app" data-app="${a.name}">${a.name}</button>`)
        .join("");
      return `<section style="--h:${color}"><h3>${nombre} <small>${apps.length}</small></h3><div>${fichas}</div></section>`;
    })
    .join("");
  const cambios = Object.entries(lote.cambios)
    .map(
      ([viejo, a]) =>
        `<p class="bv-cambio">🔁 ${viejo} ${t("ahora se llama", "is now called")} <b>${a.name}</b></p>`
    )
    .join("");
  const total = Object.values(lote.apps).reduce((n, l) => n + l.length, 0);

  const antes = document.activeElement;
  const velo = document.createElement("div");
  velo.id = "bv27";
  velo.innerHTML = `<div class="bv-caja" role="dialog" aria-modal="true" aria-labelledby="bv-t" tabindex="-1">
    <header><h2 id="bv-t">${t("¡Feliz 2027!", "Happy 2027!")} 🎆</h2><button type="button" class="bv-x" aria-label="${t("Cerrar", "Close")}">✕</button></header>
    <div class="bv-cuerpo">
      <p>${t(`Llegaron <b>${total} apps nuevas</b>. Toca una para buscarla.`, `<b>${total} new apps</b> are here. Tap one to find it.`)}</p>
      ${cambios}${carpetas}
      <p class="bv-pista">✨ ${t("Nuevo: toca el letrero KixKi.", "New: tap the KixKi sign.")}</p>
    </div>
    <button type="button" class="btn p bv-ok">${vivo ? t("Estrenar las apps nuevas", "Load the new apps") : t("¡A explorar!", "Let's explore!")}</button>
  </div>`;
  document.body.append(velo);
  $(".bv-caja", velo).focus({ preventScroll: true });
  velo.addEventListener("click", (e) => {
    e.stopPropagation();
    const app = e.target.closest(".bv-app");
    if (vivo && (app || e.target.closest(".bv-ok"))) recargar(app?.dataset.app || "");
    else if (app) {
      cerrar(velo, antes);
      buscar(app.dataset.app);
    } else if (e.target === velo || e.target.closest(".bv-x, .bv-ok")) cerrar(velo, antes);
  });
  velo.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") cerrar(velo, antes);
  });
}

async function traerLote() {
  return (await fetch("data/anonuevo.json")).json();
}

export async function anunciar() {
  if (window.KX_2026) return; /* las apps nuevas siguen bloqueadas */
  try {
    if (!$("#bv27")) mostrar(await traerLote());
  } catch (e) {
    /* sin lote no hay nada que anunciar */
  }
}

export function iniciar() {
  try {
    const nombre = sessionStorage.getItem(TRAS_RECARGA);
    if (nombre !== null) {
      sessionStorage.removeItem(TRAS_RECARGA);
      if (nombre) setTimeout(() => buscar(nombre), 600);
      return;
    }
  } catch (e) {
    /* sin almacenamiento */
  }
  const prueba = new URLSearchParams(location.search).has("anonuevo");
  if (!prueba && leer(VISTA)) return;
  let intentos = 0;
  const ir = async () => {
    const arranque = $("#boot");
    if (arranque && !arranque.hidden && intentos++ < 20) return void setTimeout(ir, 400);
    /* si hay cinemática u otra ventana abierta (p. ej. las preguntas de Kixki), queda para la próxima visita */
    if (!document.querySelector("#ny, #v26") && !$(".ovl:not([hidden])")) anunciar();
  };
  setTimeout(ir, 2500);
}
