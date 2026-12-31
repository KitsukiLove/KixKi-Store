/*
  Cuenta regresiva del 31 de diciembre: «Faltan 03:12:45 para 2027», con la página cayendo poco a poco hacia la noche.
  De día a las 22:00 el fondo se va tiñendo de atardecer; desde las 22:00 es de noche. No cambia el tema guardado.
  Probar cualquier hora: añade ?cuenta=22:30 a la dirección.
*/

import { $, clamp, idioma, temaAutomatico } from "../../core/util.js";

const raiz = document.documentElement;
const META = new Date(2027, 0, 1).getTime();
const EMPIEZA = new Date(2026, 11, 31).getTime();
/* fondo de día → fondo de atardecer (los textos oscuros se siguen leyendo en todo el camino) */
const ATARDECER = {
  "--bg": ["#efe6ff", "#ffe0d6"],
  "--b1": ["#e8dcff", "#b9a0f0"],
  "--b2": ["#ecdfff", "#d7a8ea"],
  "--b3": ["#f1e4ff", "#f7b0d4"],
  "--b4": ["#f7e6fb", "#ffc0b4"],
  "--b5": ["#fde9f0", "#ffd9a0"],
};
const mezcla = (a, b, p) => `color-mix(in srgb, ${b} ${Math.round(p * 100)}%, ${a})`;

/* reloj de prueba: ?cuenta=HH:MM */
function desfase() {
  const m = /^(\d{1,2}):(\d\d)(?::(\d\d))?$/.exec(new URLSearchParams(location.search).get("cuenta") || "");
  return m ? new Date(2026, 11, 31, +m[1], +m[2], +(m[3] || 0)).getTime() - Date.now() : 0;
}

export function iniciar() {
  const salto = desfase();
  const ahora = () => Date.now() + salto;
  if (ahora() < EMPIEZA || ahora() >= META) return;
  const en = idioma() === "en";
  const caja = document.createElement("div");
  caja.id = "cr27";
  caja.setAttribute("role", "timer");
  caja.innerHTML = `<span>${en ? "Countdown to 2027" : "Faltan para 2027"}</span><b></b><small>${en ? "Keep this page open at midnight ✨" : "Deja la página abierta a las 12 ✨"}</small>`;
  $("h1").after(caja);
  const reloj = $("b", caja);
  let noche = false;
  let temaAntes = null;

  const quitar = () => {
    clearInterval(id);
    caja.remove();
    raiz.classList.remove("c27-noche", "c27-tarde");
    Object.keys(ATARDECER).forEach((k) => raiz.style.removeProperty(k));
    /* la cinemática se encarga del resto; si no hubo estreno, vuelve el tema de antes */
    if (temaAntes && !raiz.classList.contains("ny27")) temaAutomatico(temaAntes);
  };

  function tic() {
    if (raiz.classList.contains("ny27")) return quitar();
    const t = ahora();
    const resta = Math.max(0, Math.ceil((META - t) / 1000));
    if (!resta) return quitar();
    const dos = (n) => String(n).padStart(2, "0");
    reloj.textContent = `${dos((resta / 3600) | 0)}:${dos(((resta / 60) | 0) % 60)}:${dos(resta % 60)}`;
    caja.classList.toggle("ya-casi", resta <= 600);

    const horas = (t - EMPIEZA) / 36e5;
    if (horas >= 22) {
      if (!noche) {
        noche = true;
        temaAntes = raiz.getAttribute("data-theme");
        temaAutomatico("dark");
        raiz.classList.add("c27-noche");
        raiz.classList.remove("c27-tarde");
      }
    } else if (raiz.getAttribute("data-theme") === "light") {
      raiz.classList.add("c27-tarde");
    } else raiz.classList.remove("c27-tarde");

    const p = clamp((horas - 12) / 10, 0, 1);
    const tarde = raiz.classList.contains("c27-tarde");
    for (const [k, [dia, ocaso]] of Object.entries(ATARDECER))
      if (tarde) raiz.style.setProperty(k, mezcla(dia, ocaso, p));
      else raiz.style.removeProperty(k);
  }

  const id = setInterval(tic, 500);
  tic();
}
