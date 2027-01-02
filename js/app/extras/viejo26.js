/*
  2026.exe no quiere irse. Ganas: se queda 2027. Pierdes: la página queda como él la dejó (2026, sin las apps
  nuevas) hasta que lo venzas. Probar: ?anonuevo&2026 (la pelea sale a los 8 s).
*/

import { borrar, guardar, leer } from "../../core/store.js";
import {
  mosaico,
  callar,
  crear,
  crearKixki,
  crearMonstruo,
  decirSobre,
  gesticular,
  pausa,
  poner,
  t,
} from "./jefe26/comun.js";
import { presentar } from "./jefe26/intro.js";
import { pelear } from "./jefe26/pelea.js";
import { llegar } from "./jefe26/infectada.js";

const HECHO = "kixki-2026",
  PERDIDO = "kixki-2026-perdido",
  ESTILO = "kixki-estilo",
  REVANCHA = "kixki-revancha",
  ENTRA = "kixki-v26-entra";
const ESPERA = 15; /* segundos de página 2027 antes de la alerta */
const raiz = document.documentElement;
let abierta = false;

const sesion = (clave, valor) => {
  try {
    sessionStorage.setItem(clave, valor);
  } catch (e) {
    /* sin almacenamiento */
  }
};

const recargar = () => location.replace(location.pathname);

/* la revancha se pelea sobre la página de 2027: la corrupción tapa, se recarga y se abre allí */
async function revancha() {
  if (abierta) return;
  abierta = true;
  sesion(REVANCHA, "1");
  sesion(ENTRA, "1");
  await mosaico(innerWidth / 2, innerHeight / 2, { ms: 900 }).listo;
  recargar();
}

/* mientras dura, nada de la página se abre (salvo tocar lo corrompido, que lo atiende la pelea) */
function bloquear(velo) {
  const frenar = (e) => {
    if (velo.contains(e.target)) return;
    if (e.type === "click" && e.target.closest?.(".v26-robada")) return;
    if (e.type === "keydown" && ["Tab", "Enter", " "].includes(e.key)) return;
    if (e.type !== "pointerdown") e.preventDefault();
    e.stopImmediatePropagation();
  };
  const tipos = ["click", "dblclick", "pointerdown", "keydown"];
  tipos.forEach((n) => addEventListener(n, frenar, true));
  return () => tipos.forEach((n) => removeEventListener(n, frenar, true));
}

async function regreso(velo, cubierto) {
  const kx = crearKixki(velo);
  const jefe = crearMonstruo(velo);
  poner(jefe, innerWidth / 2 - jefe.offsetWidth / 2, Math.min(170, innerHeight * 0.2));
  poner(kx, 20, innerHeight - 160);
  if (cubierto) {
    const m = mosaico(innerWidth / 2, innerHeight * 0.3, { destapar: true, ms: 1300 });
    m.lienzo.style.zIndex = 2147483600;
    raiz.classList.remove("v26-tapado");
    await m.listo;
  }
  gesticular(jefe, "a", "b", 1400);
  decirSobre(
    velo,
    jefe,
    "2026.exe",
    t("¿Otra vez ustedes? 2027 no va a pasar.", "You again? 2027 is not happening.")
  );
  await pausa(2200);
  velo.querySelector(".v26-globo")?.remove();
  return { kx, jefe };
}

async function correr(esRevancha) {
  if (abierta) return;
  abierta = true;
  let cats = [];
  try {
    cats = (await (await fetch("apps.json")).json())
      .categories; /* sin el lote nuevo: las listas viejas */
  } catch (e) {
    /* sin red quedan solo las tarjetas de logo */
  }
  const cubierto = raiz.classList.contains("v26-tapado");
  const velo = crear(document.body, "div", "v26");
  velo.id = "v26";
  raiz.classList.add("v26on");
  if (window.KXPET) KXPET.hold = true;
  scrollTo({ top: 0, behavior: "instant" });
  const soltar = bloquear(velo);
  document.activeElement?.blur?.();
  const salir = () => {
    soltar();
    velo.remove();
    raiz.classList.remove("v26on");
    if (window.KXPET) KXPET.hold = false;
    callar();
    abierta = false;
  };

  const actores = esRevancha ? await regreso(velo, cubierto) : await presentar(velo);
  const ganaron = await pelear(velo, { ...actores, cats, facil: !!leer(PERDIDO) });

  if (!ganaron) {
    guardar(ESTILO, 2026);
    guardar(PERDIDO, 1);
    borrar(HECHO);
    sesion(ENTRA, "1");
    return recargar();
  }
  guardar(HECHO, 1);
  borrar(ESTILO);
  const fin = crear(
    velo,
    "div",
    "v26-ventana v26-centro bien",
    `<header><span>2026.exe</span></header><div class="v26-cuerpo"><p>${t("2026.exe se eliminó correctamente.<br>¡2027 y las apps nuevas se quedan!", "2026.exe was deleted successfully.<br>2027 and the new apps stay!")}<br><br>${t("Estilo 2026 sin daños disponible en el menú.", "Clean 2026 Style is now in the menu.")}</p></div><button type="button" class="v26-boton">${t("¡Feliz 2027!", "Happy 2027!")}</button>`
  );
  const b = fin.querySelector("button");
  b.focus({ preventScroll: true });
  b.onclick = () => {
    salir();
    window.KXQ?.grant?.("adios26");
    document.getElementById("s-rev")?.remove();
    menu();
  };
}

/* en el menú, después de ganar o perder; si ganaste, el Estilo 2026 sale sin daños */
function menu() {
  const m = document.getElementById("sm");
  if (!m || (!leer(PERDIDO) && !leer(HECHO))) return;
  const infectada = window.KX_2026 && !leer(HECHO);
  const id = window.KX_2026 ? "s-rev" : "s-era";
  if (document.getElementById(id)) return;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "sm";
  b.id = id;
  b.textContent = !window.KX_2026
    ? t("Estilo 2026", "2026 Style")
    : infectada
      ? t("Pelear por 2027", "Fight for 2027")
      : t("Estilo 2027", "2027 Style");
  b.onclick = infectada
    ? revancha
    : () => {
        if (window.KX_2026) borrar(ESTILO);
        else guardar(ESTILO, 2026);
        recargar();
      };
  m.append(b);
}

/* La pelea ya no arranca sola: se ofrece un botón en cuanto está el diseño 2027
   (que puede llegar en vivo, al terminar la cinemática). */
function invitar() {
  const poner = () => {
    if (!raiz.classList.contains("ny27")) return false;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "g-abrir";
    b.textContent = t("⚔️ Jugar contra 2026.exe", "⚔️ Play against 2026.exe");
    b.onclick = () => {
      b.remove();
      correr(false);
    };
    document.getElementById("searchbox")?.after(b);
    return true;
  };
  if (poner()) return;
  const mira = new MutationObserver(() => poner() && mira.disconnect());
  mira.observe(raiz, { attributes: true, attributeFilter: ["class"] });
}

export function iniciar() {
  menu();
  let vuelve = false;
  try {
    vuelve = !!sessionStorage.getItem(REVANCHA);
    sessionStorage.removeItem(REVANCHA);
    if (vuelve) sessionStorage.removeItem(ENTRA);
  } catch (e) {
    /* sin almacenamiento */
  }
  const prueba = /[?&]2026\b/.test(location.search);
  if (vuelve) return void correr(true);
  if (window.KX_2026 && !leer(HECHO)) {
    if (prueba) return void revancha();
    return void llegar(revancha);
  }
  raiz.classList.remove("v26-tapado");
  if (!prueba && (leer(HECHO) || leer(PERDIDO))) return;
  if (!prueba) return void invitar();
  let segundos = 0;
  const espera = setInterval(() => {
    if (document.hidden || (!prueba && !raiz.classList.contains("ny27"))) return;
    /* la cuenta no corre con la cinemática, el estreno o la bienvenida encima */
    if (document.querySelector("#ny, #es27, #bv27")) return void (segundos = 0);
    if (++segundos < (prueba ? 8 : ESPERA)) return;
    clearInterval(espera);
    correr(false);
  }, 1000);
}
