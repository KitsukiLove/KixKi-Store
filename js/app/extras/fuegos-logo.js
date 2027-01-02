/*
  Rediseño 2027: al tocar el letrero KixKi salen fuegos artificiales en pixel art (con sonido si está activado).
*/

import { $, reducirMovimiento, rnd } from "../../core/util.js";
import { crearSonido } from "../../fiestas/sonido.js";

const COLORES = ["#ffd45e", "#ff5fb0", "#7ee8fa", "#8bdc72", "#b39cf0", "#fff4d6"];
const P = 4; /* tamaño del píxel */
let lienzo, sonido, raf, antes, cohetes = [], chispas = [];

function cuadro(t) {
  const dt = Math.min(3, (t - antes) / 16.7);
  antes = t;
  const f = lienzo.getContext("2d");
  const W = lienzo.width;
  const lado = (x) => (x / W) * 2 - 1;
  const punto = (q, alto) => {
    f.fillStyle = q.color;
    f.fillRect(Math.round(q.x / P) * P, Math.round(q.y / P) * P, P, alto);
  };
  f.clearRect(0, 0, W, lienzo.height);
  cohetes = cohetes.filter((c) => {
    if ((c.espera -= dt) > 0) return true;
    c.y -= 8 * dt;
    punto(c, P * 3);
    if (c.y > c.tope) return true;
    sonido.estallar(lado(c.x), 0.3);
    for (let i = 0; i < 46; i++) {
      const a = rnd(0, 6.283),
        v = rnd(0.6, 3.6);
      chispas.push({ x: c.x, y: c.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: rnd(35, 70), color: c.color });
    }
    return false;
  });
  chispas = chispas.filter((q) => {
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vx *= 0.97 ** dt;
    q.vy = q.vy * 0.97 ** dt + 0.05 * dt;
    punto(q, P);
    return (q.t -= dt) > 0;
  });
  if (cohetes.length || chispas.length) raf = requestAnimationFrame(cuadro);
  else terminar();
}

function terminar() {
  cancelAnimationFrame(raf);
  lienzo.remove();
  lienzo = null;
  const s = sonido;
  setTimeout(() => s.cerrar(), 2500); /* que acabe de sonar el último estallido */
}

function lanzar(logo) {
  if (reducirMovimiento() || cohetes.length > 8) return;
  if (!lienzo) {
    lienzo = document.createElement("canvas");
    lienzo.id = "fl27";
    lienzo.width = innerWidth;
    lienzo.height = innerHeight;
    document.body.append(lienzo);
    sonido = crearSonido();
    antes = performance.now();
    raf = requestAnimationFrame(cuadro);
  }
  const caja = logo.getBoundingClientRect();
  for (let i = 0; i < 4; i++)
    cohetes.push({
      x: caja.left + rnd(0, caja.width),
      y: caja.bottom,
      tope: Math.max(24, caja.top + rnd(-90, 50)),
      espera: i * 14,
      color: COLORES[(Math.random() * COLORES.length) | 0],
    });
  sonido.subir(0, 0.3, 0.3);
}

export function iniciar() {
  const logo = $(".lw");
  logo.addEventListener("click", () => logo.dataset.k === "fiesta27" && lanzar(logo));
}
