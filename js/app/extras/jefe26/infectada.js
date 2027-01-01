/*
  Después de perder: la página queda como 2026.exe la dejó (cicatrices, carpetas chuecas, píxeles rotos)
  y el monstruo vive en una esquina. Tocarlo es la revancha. Nada de esto sale si el Estilo 2026 se eligió a gusto.
*/

import { $, reducirMovimiento } from "../../../core/util.js";
import { crear, crearMonstruo, decirSobre, mosaico, pausa, t } from "./comun.js";

const raiz = document.documentElement;
const ENTRA = "kixki-v26-entra";

function parches(capa) {
  const colores = ["#ff3fa4", "#3fe8ff", "#12081f", "#6d5a9e"];
  for (const [x, y] of [
    [0, 18],
    [96, 9],
    [1, 63],
    [94, 52],
    [38, 0],
    [57, 91],
  ]) {
    let r = "";
    for (let i = 0; i < 22; i++)
      r += `<rect x="${(Math.random() * 14) | 0}" y="${(Math.random() * 8) | 0}" width="${1 + ((Math.random() * 3) | 0)}" height="1" fill="${colores[i % 4]}"/>`;
    const p = crear(
      capa,
      "span",
      "v26-parche",
      `<svg viewBox="0 0 16 8" shape-rendering="crispEdges">${r}</svg>`
    );
    p.style.cssText = `left:min(${x}%, calc(100% - 66px));top:${y}%`;
  }
  /* zarpazos */
  for (const [x, y] of [
    [71, 6],
    [22, 74],
  ]) {
    const z = crear(
      capa,
      "span",
      "v26-zarpazo",
      `<svg viewBox="0 0 24 24" shape-rendering="crispEdges">${[0, 7, 14]
        .map((d) => {
          let s = "";
          for (let i = 0; i < 11; i++)
            s += `<rect x="${d + i * 0.8}" y="${i * 2 + (d ? 1 : 0)}" width="${i < 2 || i > 8 ? 1 : 2}" height="2"/>`;
          return s;
        })
        .join("")}</svg>`
    );
    z.style.cssText = `left:${x}%;top:${y}%`;
  }
}

export function infectar(revancha) {
  if ($("#v26-guarida")) return;
  raiz.classList.add("v26-inf");
  const capa = crear(document.body, "div", "v26-dano");
  capa.id = "v26-dano";
  capa.setAttribute("aria-hidden", "true");
  parches(capa);
  document.title = `⚠ 2026.exe · ${document.title.replace(/^⚠ 2026\.exe · /, "")}`;

  const guarida = crear(document.body, "button", "v26-guarida");
  guarida.id = "v26-guarida";
  guarida.setAttribute("aria-label", t("Pelear por 2027", "Fight for 2027"));
  const jefe = crearMonstruo(guarida, "v26-mini");
  crear(guarida, "span", "v26-reto", t("⚔ Recuperar 2027", "⚔ Take back 2027"));
  guarida.addEventListener("click", revancha);
  /* de vez en cuando abre la boca y el logo falla: sin animaciones infinitas */
  let n = 0;
  setInterval(() => {
    if (document.hidden || reducirMovimiento()) return;
    n++;
    jefe.dataset.g = n % 2 ? "b" : "a";
    if (!(n % 3)) {
      raiz.classList.add("v26-falla");
      setTimeout(() => raiz.classList.remove("v26-falla"), 360);
    }
  }, 1800);
}

/* justo después de perder: la corrupción se recoge y deja ver lo que el monstruo hizo */
export async function llegar(revancha) {
  if (!raiz.classList.contains("v26-tapado")) return void infectar(revancha);
  try {
    sessionStorage.removeItem(ENTRA);
  } catch (e) {
    /* sin almacenamiento */
  }
  scrollTo({ top: 0, behavior: "instant" });
  infectar(revancha);
  const guarida = $("#v26-guarida");
  const r = guarida.getBoundingClientRect();
  const telon = mosaico(r.left + r.width / 2, r.top + r.height / 2, { destapar: true, ms: 2600 });
  raiz.classList.remove("v26-tapado");
  await telon.listo;
  guarida.animate(
    [
      {
        translate: `${innerWidth / 2 - r.left - r.width / 2}px ${innerHeight / 2 - r.top}px`,
        scale: 2.4,
      },
      { translate: "0 0", scale: 1 },
    ],
    { duration: 900, delay: 1900, easing: "steps(10)", fill: "backwards" }
  );
  const globo = decirSobre(
    document.body,
    guarida,
    "2026.exe",
    t("Así me gusta. Todo como en 2026.", "Much better. Just like 2026.")
  );
  await pausa(1900);
  globo.remove();
  await pausa(1000);
  const reto = decirSobre(
    document.body,
    guarida,
    "2026.exe",
    t("¿Quieres 2027 y tus apps nuevas? Véncenme.", "Want 2027 and your new apps back? Beat me.")
  );
  await pausa(4200);
  reto.remove();
}
