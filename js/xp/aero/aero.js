/*
  Frutiger Aero: se enciende SOLO con el estilo XP y el Fondo XP (data-bg="xp"). Pone el logo de cristal y las
  carpetas, y los repinta al cambiar estación, día/noche o vista. Prueba de estaciones: ?temp=otono
*/

import * as carpetas from "./carpetas.js";
import * as logo from "./logo.js";
import { temaActual } from "./temas.js";

const raiz = document.documentElement;
let puesto, hecho, pendiente;

/* si 2026.exe rompió la página, se respeta su aspecto dañado */
const toca = () => raiz.matches('[data-style="xp"][data-bg="xp"]') && !raiz.matches(".v26-inf");

function revisar() {
  pendiente = 0;
  const activo = toca();
  raiz.classList.toggle("aero", activo);
  if (!activo) {
    hecho = "";
    if (puesto) logo.animar(false);
    return;
  }
  const h1 = document.querySelector(".hero h1");
  if (!h1) return;
  if (!puesto) {
    puesto = true;
    logo.montar(h1, () => logo.animar(raiz.classList.contains("aero")));
  }
  const tema = temaActual();
  const clave = [
    tema.k,
    tema.noche,
    raiz.classList.contains("dsk"),
    !!document.getElementById("desk"),
  ].join();
  if (clave !== hecho) {
    hecho = clave;
    logo.vestir(tema);
    carpetas.vestir(tema);
  }
  logo.animar(true);
}

const programar = () => {
  if (!pendiente) pendiente = requestAnimationFrame(revisar);
};

new MutationObserver(programar).observe(raiz, {
  attributeFilter: ["data-style", "data-bg", "data-xps", "data-theme", "class"],
});
addEventListener("kixki-ready", programar);
addEventListener("resize", programar);
document.addEventListener("visibilitychange", () => logo.animar(raiz.classList.contains("aero")));
programar();
