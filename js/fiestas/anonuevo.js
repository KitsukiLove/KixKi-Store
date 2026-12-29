/* KIXKI · Año Nuevo: escena de 1 minuto que solo sale a las 00:00 del 1 de enero (hora del dispositivo).
   Probar sin ganar el logro: añade ?anonuevo a la dirección, o KXNY.probar() en la consola. */
import { FOTOGRAMAS, svg } from "../kixki/oveja/sprites.js";
import { idioma } from "../core/util.js";
import { pintar } from "./escena.js";
import { CSS_ENTRADA, HTML_CAB, TRAJE_KX, otraOveja, crearEntrada } from "./entrada.js";

const KEY = "kixki-ny";
const DURA = 60000;
const DIALOGOS = [
  [13000, 19500, ["Kixki: ¡Feliz Año Nuevo! 🥂 Qué bonito que estés aquí con nosotras.", "Kixki: Happy New Year! 🥂 How lovely that you're here with us."]],
  [20000, 26500, ["La oveja de la barra: ¡Beee! ¡Feliz año! Me puse elegante solo para ti. 🎩", "Taskbar sheep: Baaa! Happy New Year! I dressed up just for you. 🎩"]],
  [27000, 33500, ["Kixki: Brindo por ti y por todo lo que viene. 🐑✨", "Kixki: Here's to you and everything ahead. 🐑✨"]],
  [34000, 40500, ["Las dos: ¡Salud! Gracias por pasar este momento en la KixKi Store. 🎆", "Both: Cheers! Thanks for spending this moment at KixKi Store. 🎆"]],
];
const COLORES = ["#ff6fae", "#ffd45e", "#7ee8fa", "#b79cff", "#8dffa8", "#ff8a5c"];
const COPA = `<svg class="ny-copa" viewBox="0 0 5 8" shape-rendering="crispEdges"><path fill="#cfe8ff" d="M0 0h1v4H0zM4 0h1v4H4zM1 3h3v1H1zM2 4h1v3H2zM1 7h3v1H1z"/><path fill="#a3154a" d="M1 1h3v2H1z"/></svg>`;
const CSS = `#ny{position:fixed;inset:0;z-index:2147483647;overflow:hidden;transition:opacity 1.2s}
#ny:not(.on){opacity:0}
#ny canvas{position:absolute;left:-20px;top:0;width:calc(100% + 40px);height:100%}#ny canvas.ny-fx{left:0;width:100%}
#ny.fin{background:transparent}#ny.fin>:not(.ny-fx){opacity:0!important;transition:opacity 3.5s}
#ny .ny-copa{position:absolute;right:-20px;bottom:14px;width:30px;height:48px}
#ny .ny-bub{position:absolute;left:4%;bottom:calc(6% + 118px);width:min(320px,86%);padding:12px 14px;background:#fffaf0;color:#2b1a5e;border:3px solid #2b1a5e;font:19px/1.25 'Pixelify Sans',monospace;transition:opacity .5s}
@media (min-width:900px) and (min-height:560px){#ny .ny-duo{scale:1.5;transform-origin:0 100%}#ny .ny-bub{left:10%;bottom:calc(6% + 170px);width:420px}}`;

let abierto = false;

function mostrar(real) {
  if (abierto) return;
  abierto = true;
  const en = idioma() === "en" ? 1 : 0;
  const antesFoco = document.activeElement;
  const style = document.createElement("style");
  style.textContent = CSS + CSS_ENTRADA;
  const d = document.createElement("div");
  d.id = "ny";
  d.tabIndex = -1;
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-label", en ? "Happy New Year" : "Feliz Año Nuevo");
  d.innerHTML = `<canvas></canvas><canvas class="ny-fx"></canvas><canvas></canvas><canvas></canvas><canvas></canvas>${HTML_CAB}<div class="ny-duo"><div class="ny-kx">${svg(FOTOGRAMAS.happy, "happy")}${TRAJE_KX}${COPA}</div>${otraOveja()}</div><div class="ny-bub" style="opacity:0" aria-live="polite"></div><i class="ny-puerta" hidden></i><i class="ny-puerta d" hidden></i>`;
  /* todo lo demás queda desactivado */
  const otros = [...document.body.children].filter((n) => !n.inert);
  otros.forEach((n) => (n.inert = true));
  const scroll = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
  document.head.append(style);
  document.body.append(d);
  d.focus();
  d.classList.add("on");

  const [cielo, fx, lejos, medio, frente] = d.querySelectorAll("canvas");
  const f = fx.getContext("2d");
  const bub = d.querySelector(".ny-bub");
  const hoy = new Date();
  const anio = hoy.getFullYear() + (hoy.getMonth() === 11 ? 1 : 0);
  const entrada = crearEntrada(d, anio);
  const wm = document.querySelector("h1 .wm");
  let W, H, raf, letras = null, cohetes = [], chispas = [];

  function fondo() {
    W = fx.width = innerWidth;
    H = fx.height = innerHeight;
    pintar([cielo, lejos, medio, frente], W, H);
  }

  const azar = (a, z) => a + Math.random() * (z - a);
  function explotar(x, y, color) {
    const halo = f.createRadialGradient(x, y, 0, x, y, 130);
    halo.addColorStop(0, color + "44");
    halo.addColorStop(1, color + "00");
    f.fillStyle = halo;
    f.fillRect(x - 130, y - 130, 260, 260);
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * 6.283;
      const v = azar(0.5, 4);
      chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: azar(50, 90), color });
    }
  }

  /* el título de la portada, letra por letra, convertido en puntos */
  function armarTitulo() {
    if (!wm) return [];
    const c = document.createElement("canvas");
    c.width = 108;
    c.height = 56;
    const g = c.getContext("2d", { willReadFrequently: true });
    const color = (n) => (n.classList.contains("sh") ? "#ff7ec3" : n.classList.contains("dt") ? "#ffd45e" : "#d9ccff");
    const sueltos = [...wm.querySelectorAll(":scope > rect")];
    const grupos = [...wm.querySelectorAll(":scope > g")].map((n) => [...n.children]);
    grupos.push(sueltos.filter((r) => +r.getAttribute("x") < 27), sueltos.filter((r) => +r.getAttribute("x") >= 27));
    return grupos.map((partes) => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, 108, 56);
      g.setTransform(2, 0, 0, 2, 2, 2);
      for (const n of partes) {
        g.fillStyle = color(n);
        if (n.tagName === "rect") g.fillRect(...["x", "y", "width", "height"].map((a) => +n.getAttribute(a)));
        else g.fill(new Path2D(n.getAttribute("d")));
      }
      const p = g.getImageData(0, 0, 108, 56).data;
      const pts = [];
      for (let y = 0; y < 56; y++)
        for (let x = 0; x < 108; x++) {
          const i = (y * 108 + x) * 4;
          if (p[i + 3] > 120) pts.push({ ux: (x + 0.5) / 2, uy: (y + 0.5) / 2, color: `rgb(${p[i]},${p[i + 1]},${p[i + 2]})`, a: azar(0, 6.283), r: azar(0.3, 1) });
        }
      const media = (k) => pts.reduce((t, q) => t + q[k], 0) / (pts.length || 1);
      return { pts, ux: media("ux"), uy: media("uy"), ox: azar(0.1, 0.9) };
    });
  }

  const suave = (p) => 1 - (1 - Math.min(1, Math.max(0, p))) ** 3;
  function titulo(t) {
    letras = letras || armarTitulo();
    const S = Math.min(W * 0.9 / 54, (H * 0.32) / 28, 600 / 54);
    const x0 = (W - 54 * S) / 2, y0 = H * 0.06;
    const vuelta = suave((t - 54000) / 4000);
    const r = vuelta ? wm?.getBoundingClientRect() : null;
    const hay = r && r.width && r.bottom > 0 && r.top < H;
    letras.forEach((L, i) => {
      const sale = 41000 + i * 650;
      if (t < sale) return;
      const cx = x0 + L.ux * S, cy = y0 + L.uy * S;
      const sube = (t - sale) / 900;
      if (sube < 1) {
        const x = L.ox * W + (cx - L.ox * W) * sube;
        f.fillStyle = "#fff3c4";
        f.fillRect(x, H * 0.75 + (cy - H * 0.75) * suave(sube), 4, 9);
        return;
      }
      if (!L.boom) {
        L.boom = true;
        explotar(cx, cy, COLORES[i % COLORES.length]);
      }
      const p = (t - sale - 900) / 1500;
      const e = suave(p);
      const abre = Math.sin(Math.PI * Math.min(1, p)) * S * 8;
      for (const q of L.pts) {
        let x = cx + (x0 + q.ux * S - cx) * e + Math.cos(q.a) * abre * q.r;
        let y = cy + (y0 + q.uy * S - cy) * e + Math.sin(q.a) * abre * q.r;
        let lado = S * 0.42;
        if (hay) {
          x += (r.left + (q.ux * r.width) / 54 - x) * vuelta;
          y += (r.top + (q.uy * r.height) / 28 - y) * vuelta;
          lado += (r.width / 108 - lado) * vuelta;
        }
        f.fillStyle = Math.random() < 0.012 ? "#fff" : q.color;
        f.fillRect(x - lado / 2, y - lado / 2, lado, lado);
      }
    });
  }

  const ini = performance.now();
  let proximo = 0;
  const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function cuadro(ahora) {
    const t = ahora - ini;
    f.globalCompositeOperation = "destination-out";
    f.fillStyle = "rgba(0,0,0,.22)";
    f.fillRect(0, 0, W, H);
    f.globalCompositeOperation = "source-over";
    const final = t > 40000;
    entrada.cuadro(t);
    [cielo, fx, lejos, medio, frente].forEach((k) => (k.hidden = t < 11100));
    const llega = suave((t - 11100) / 2600);
    if (!calma)
      [cielo, lejos, medio, frente].forEach((k, i) => {
        const falta = 1 - llega;
        k.style.transform = `translate(${Math.sin(t / 4000) * [2, 6, 11, 17][i]}px, ${falta * [2, 5, 11, 24][i]}%) scale(${1 + falta * [0.05, 0.12, 0.35, 0.6][i]})`;
      });
    if (t > 54000) d.classList.add("fin");
    if (t > 58600) d.classList.remove("on");
    if (ahora > proximo && t > 11500 && t < 52000) {
      cohetes.push({ x: azar(W * 0.08, W * 0.92), y: H * 0.7, tope: azar(H * (final ? 0.05 : 0.1), H * (final ? 0.15 : 0.42)), color: COLORES[(Math.random() * 6) | 0] });
      proximo = ahora + (calma || final ? 1600 : azar(250, 750));
    }
    cohetes = cohetes.filter((c) => {
      c.y -= 7;
      f.fillStyle = c.color;
      f.fillRect(c.x, c.y, 3, 8);
      if (c.y > c.tope) return true;
      explotar(c.x, c.y, c.color);
      return false;
    });
    chispas = chispas.filter((s) => {
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.97;
      s.vy = s.vy * 0.97 + 0.04;
      f.fillStyle = s.color;
      f.fillRect(s.x, s.y, 3, 3);
      return --s.t > 0;
    });
    if (t > 41000) titulo(t);
    const dl = DIALOGOS.find(([a, z]) => t >= a && t < z);
    if (dl && bub.textContent !== dl[2][en]) bub.textContent = dl[2][en];
    bub.style.opacity = dl ? 1 : 0;
    raf = requestAnimationFrame(cuadro);
  }

  function cerrar() {
    clearTimeout(fin);
    cancelAnimationFrame(raf);
    removeEventListener("resize", ajustar);
    removeEventListener("keydown", tecla, true);
    entrada.restaurar();
    d.remove();
    style.remove();
    otros.forEach((n) => (n.inert = false));
    document.documentElement.style.overflow = scroll;
    antesFoco?.focus?.();
    abierto = false;
    /* el logro: si Kixki aún no cargó, se otorga solo más tarde (ver definiciones.js) */
    if (real) window.KXQ?.grant?.("anonuevo");
  }
  const ajustar = () => {
    fondo();
  };
  /* mientras dura, ninguna tecla llega al escritorio; Esc sale antes */
  const tecla = (e) => {
    e.stopImmediatePropagation();
    if (e.key === "Escape") cerrar();
  };
  if (real)
    try {
      localStorage.setItem(KEY, String(new Date().getFullYear()));
    } catch (e) {
      /* sin almacenamiento: la escena sale igual */
    }
  addEventListener("resize", ajustar);
  addEventListener("keydown", tecla, true);
  const fin = setTimeout(cerrar, DURA);
  fondo();
  raf = requestAnimationFrame(cuadro);
}

function vigilar() {
  const h = new Date();
  if (document.hidden || h.getMonth() || h.getDate() !== 1 || h.getHours() || h.getMinutes()) return;
  let visto = null;
  try {
    visto = localStorage.getItem(KEY);
  } catch (e) {
    /* sin almacenamiento */
  }
  /* espera a que la página termine de arrancar */
  if (!document.querySelector("#pet .pa svg") || document.querySelector("#boot:not(.out)")) return;
  if (visto !== String(h.getFullYear())) mostrar(true);
}

setInterval(vigilar, 1000);
window.KXNY = { probar: () => mostrar(false) };
if (new URLSearchParams(location.search).has("anonuevo")) setTimeout(() => mostrar(false), 4000);
