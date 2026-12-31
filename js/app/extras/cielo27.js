/*
  Medianoche 2027: fuegos pequeños y lejanos detrás de la página, solo arriba, para que no estorben al texto.
  Se pausa con la pestaña oculta, fuera del tema nocturno y con el fondo de fuegos de PC (ese ya tiene los suyos).
*/

import { reducirMovimiento, rnd } from "../../core/util.js";

const COLORES = ["#ffd45e", "#ff5fb0", "#7ee8fa", "#b39cf0"];
const P = 3;
let montado = false;

export function iniciar() {
  if (montado || reducirMovimiento()) return;
  montado = true;
  const raiz = document.documentElement;
  const lienzo = document.createElement("canvas");
  lienzo.id = "cielo27";
  lienzo.setAttribute("aria-hidden", "true");
  document.body.prepend(lienzo);
  const g = lienzo.getContext("2d");
  let chispas = [],
    raf = 0;
  const visible = () =>
    !document.hidden &&
    raiz.getAttribute("data-theme") === "dark" &&
    !raiz.classList.contains("ny-fondo") &&
    !raiz.hasAttribute("data-style");

  function cuadro() {
    g.clearRect(0, 0, lienzo.width, lienzo.height);
    chispas = chispas.filter((q) => {
      q.x += q.vx;
      q.y += q.vy;
      q.vx *= 0.96;
      q.vy = q.vy * 0.96 + 0.025;
      g.globalAlpha = Math.min(1, q.t / 25);
      g.fillStyle = q.color;
      g.fillRect(Math.round(q.x / P) * P, Math.round(q.y / P) * P, P, P);
      return --q.t > 0;
    });
    raf = chispas.length ? requestAnimationFrame(cuadro) : 0;
  }

  function estallar() {
    if (!visible()) return;
    lienzo.width = innerWidth;
    lienzo.height = innerHeight;
    const x = rnd(0.08, 0.92) * innerWidth,
      y = rnd(0.06, 0.34) * innerHeight,
      color = COLORES[(Math.random() * COLORES.length) | 0];
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * 6.283,
        v = i % 2 ? rnd(1.8, 2.3) : rnd(0.7, 1.1);
      chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: rnd(40, 70), color });
    }
    if (!raf) raf = requestAnimationFrame(cuadro);
  }

  const seguir = () => {
    estallar();
    setTimeout(seguir, rnd(1800, 4200));
  };
  setTimeout(seguir, 1200);
}
