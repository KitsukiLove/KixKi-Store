/*
  Piezas compartidas de la pelea contra 2026.exe: textos, capa #v26, actores (Kixki, Ovejita, monstruo),
  globos de diálogo, chispas, sacudidas y el mosaico de corrupción que tapa o destapa la pantalla.
*/

import { idioma, reducirMovimiento, wait } from "../../../core/util.js";
import { FOTOGRAMAS, svg } from "../../../kixki/oveja/sprites.js";
import { crearSonido } from "../../../fiestas/sonido.js";
import { spr } from "../../arte/sprites.js";
import { FLOJA } from "../../escritorio/oveja-floja.js";
import { cuerpo } from "./monstruo.js";

export const t = (es, en) => (idioma() === "en" ? en : es);
export const azar = (a, b) => a + Math.random() * Math.max(0, b - a);
export const pausa = (ms) => wait(reducirMovimiento() ? Math.min(ms, 350) : ms);
export const conDedo = () => matchMedia("(pointer:coarse)").matches;

let sonido = null;
export function sonar(nombre, ...datos) {
  try {
    sonido = sonido || crearSonido();
    sonido.despertar?.();
    sonido[nombre](...datos);
  } catch (e) {
    /* el sonido es opcional */
  }
}
export function callar() {
  const s = sonido;
  sonido = null;
  if (s) setTimeout(() => s.cerrar(), 2000);
}

export function crear(padre, etiqueta, clase, html = "") {
  const e = document.createElement(etiqueta);
  if (etiqueta === "button") e.type = "button";
  e.className = clase;
  e.innerHTML = html;
  padre.append(e);
  return e;
}

export const poner = (e, x, y) => (e.style.translate = `${Math.round(x)}px ${Math.round(y)}px`);

export function crearKixki(velo) {
  const e = crear(
    velo,
    "div",
    "v26-actor v26-o v26-kx",
    ["idle", "talk", "walkB", "happy", "jump"].map((n) => svg(FOTOGRAMAS[n], n)).join("")
  );
  e.dataset.g = "idle";
  return e;
}

export const crearOvejita = (velo) => crear(velo, "div", "v26-actor v26-o", spr(FLOJA.ojos, 4));

export function crearMonstruo(velo, clase = "v26-actor v26-jefe") {
  const e = crear(velo, "div", clase, cuerpo());
  e.dataset.g = "a";
  return e;
}

/* anima un gesto (boca del monstruo o poses de Kixki) durante un rato */
export function gesticular(actor, a, b, ms) {
  clearInterval(actor.reloj);
  let n = 0;
  actor.reloj = setInterval(() => {
    actor.dataset.g = n++ % 2 ? a : b;
    if (n * 170 > ms) {
      clearInterval(actor.reloj);
      actor.dataset.g = a;
    }
  }, 170);
}

export async function caminar(kx, x, y, ms = 700) {
  const antes = kx.getBoundingClientRect().left;
  kx.classList.toggle("v26-alreves", x < antes);
  kx.style.transition = `translate ${ms}ms steps(12)`;
  gesticular(kx, "idle", "walkB", ms);
  poner(kx, x, y);
  await pausa(ms);
}

/* globo encima de quien habla, siempre dentro de la pantalla */
export function decirSobre(velo, actor, nombre, texto) {
  velo.querySelector(`.v26-globo[data-n="${nombre}"]`)?.remove();
  const g = crear(velo, "div", "v26-globo", `<b>${nombre}</b><span></span>`);
  g.dataset.n = nombre;
  g.setAttribute("role", "status");
  g.lastElementChild.textContent = texto;
  const colocar = () => {
    if (!g.isConnected) return;
    const r = actor.getBoundingClientRect();
    const x = Math.max(
      8,
      Math.min(innerWidth - g.offsetWidth - 8, r.left + r.width / 2 - g.offsetWidth / 2)
    );
    const arriba = r.top - g.offsetHeight - 12;
    g.classList.toggle("abajo", arriba < 8);
    poner(g, x, arriba < 8 ? r.bottom + 12 : arriba);
    g.style.setProperty("--cola", `${r.left + r.width / 2 - x}px`);
  };
  colocar();
  setTimeout(colocar, 750); /* por si quien habla iba caminando */
  return g;
}

export function chispas(
  velo,
  x,
  y,
  n = 16,
  colores = ["#ffd45e", "#fff4d6", "#ff5fb0"],
  lejos = 90
) {
  for (let i = 0; i < n; i++) {
    const c = crear(velo, "i", "v26-px");
    const a = azar(0, 6.283),
      r = azar(lejos * 0.3, lejos);
    c.style.cssText = `left:${x}px;top:${y}px;background:${colores[i % colores.length]}`;
    c.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px)`, opacity: 0 },
      ],
      { duration: azar(400, 800), easing: "steps(8)", fill: "forwards" }
    ).onfinish = () => c.remove();
  }
}

export function sacudir(els, fuerza = 8, ms = 360) {
  if (reducirMovimiento()) return;
  const cuadros = [0, 1, -1, 0.7, -0.7, 0.3, 0].map((k) => ({
    transform: `translate(${k * fuerza}px,${-k * fuerza * 0.4}px)`,
  }));
  els
    .filter(Boolean)
    .forEach((e) => e.animate(cuadros, { duration: ms, easing: "steps(6)", composite: "add" }));
}

export function destello(velo, color = "#fff") {
  const d = crear(velo, "i", "v26-destello");
  d.style.background = color;
  d.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 420, easing: "steps(5)" }).onfinish =
    () => d.remove();
}

/* ---------- mosaico de corrupción ---------- */
const TONOS = [
  "#12081f",
  "#1c0f33",
  "#2a1650",
  "#12081f",
  "#1c0f33",
  "#ff3fa4",
  "#3fe8ff",
  "#6d5a9e",
  "#12081f",
  "#3a1450",
];
const LADO = 20;

/* cubrir: nace en (x,y) y crece. destapar: empieza tapado y se recoge hacia (x,y). */
export function mosaico(x, y, { destapar = false, ms = 1800, alAvanzar } = {}) {
  const lienzo = document.createElement("canvas");
  lienzo.className = "v26-mosaico";
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
  document.body.append(lienzo);
  const g = lienzo.getContext("2d");
  const celdas = [];
  const radio = Math.hypot(innerWidth, innerHeight);
  for (let cy = 0; cy < innerHeight; cy += LADO)
    for (let cx = 0; cx < innerWidth; cx += LADO) {
      const d = Math.hypot(cx - x, cy - y) / radio;
      const orden = Math.min(0.98, (destapar ? 1 - d : d) * 0.8 + Math.random() * 0.2);
      celdas.push({ cx, cy, orden, tono: TONOS[(Math.random() * TONOS.length) | 0] });
    }
  const pintar = (c) => {
    g.fillStyle = c.tono;
    g.fillRect(c.cx, c.cy, LADO, LADO);
  };
  if (destapar) celdas.forEach(pintar);
  celdas.sort((a, b) => a.orden - b.orden);
  const dura = reducirMovimiento() ? 200 : ms;
  const listo = new Promise((fin) => {
    let i = 0,
      ini = null;
    const paso = (ahora) => {
      ini = ini ?? ahora;
      const p = Math.min(1, (ahora - ini) / dura);
      while (i < celdas.length && celdas[i].orden <= p) {
        const c = celdas[i++];
        if (destapar) g.clearRect(c.cx, c.cy, LADO, LADO);
        else pintar(c);
      }
      alAvanzar?.(p);
      if (p < 1) return void requestAnimationFrame(paso);
      if (destapar) lienzo.remove();
      fin();
    };
    requestAnimationFrame(paso);
  });
  return { lienzo, listo };
}
