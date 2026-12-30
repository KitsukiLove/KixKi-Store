/* KIXKI · Año Nuevo: escena de 1 minuto para la medianoche del 1 de enero (hora del dispositivo).
   Si la página ya está abierta, empieza 11 s antes, hace la cuenta atrás en el ascensor y las puertas
   se abren a las 00:00 en punto. Si alguien llega dentro del primer minuto, la ve sin cuenta atrás.
   Probar sin ganar el logro: añade ?anonuevo a la dirección, o KXNY.probar() en la consola. */
import { FOTOGRAMAS, svg } from "../kixki/oveja/sprites.js";
import { idioma } from "../core/util.js";
import { pintar } from "./escena.js";
import { CSS_ENTRADA, HTML_CAB, TRAJE_KX, LLEGADA, otraOveja, crearEntrada } from "./entrada.js";
import { crearSonido } from "./sonido.js";

const KEY = "kixki-ny";
const DURA = 60000;
/* [desde, hasta, quién habla (0 Kixki · 1 Ovejita · 2 las dos), [es, en]] */
const DIALOGOS = [
  [13000, 19500, 0, ["Kixki: ¡Feliz Año Nuevo! 🥂 Qué bonito que estés aquí con nosotras.", "Kixki: Happy New Year! 🥂 How lovely that you're here with us."]],
  [20000, 26500, 1, ["Ovejita: ¡Beee! ¡Feliz año! Me puse elegante solo para ti. 🎩", "Ovejita: Baaa! Happy New Year! I dressed up just for you. 🎩"]],
  [27000, 33500, 0, ["Kixki: Brindo por ti y por todo lo que viene. 🐑✨", "Kixki: Here's to you and everything ahead. 🐑✨"]],
  [34000, 40500, 2, ["Las dos: ¡Salud! Gracias por pasar este momento en la KixKi Store. 🎆", "Both: Cheers! Thanks for spending this moment at KixKi Store. 🎆"]],
];
const COLORES = ["#ff6fae", "#ffd45e", "#7ee8fa", "#b79cff", "#8dffa8", "#ff8a5c"];
const COPA = `<svg class="ny-copa" viewBox="0 0 5 8" shape-rendering="crispEdges"><path fill="#cfe8ff" d="M0 0h1v4H0zM4 0h1v4H4zM1 3h3v1H1zM2 4h1v3H2zM1 7h3v1H1z"/><path fill="#a3154a" d="M1 1h3v2H1z"/></svg>`;
const CSS = `#ny{position:fixed;inset:0;z-index:2147483647;overflow:hidden;transition:opacity 1.2s}
#ny:not(.on){opacity:0}
#ny canvas{position:absolute;left:-20px;top:0;width:calc(100% + 40px);height:100%}#ny canvas.ny-fx{left:0;width:100%}
#ny.fin{background:transparent}#ny.fin>:not(.ny-fx){opacity:0!important;transition:opacity 3.5s}
#ny .ny-kx .ny-copa{position:absolute;right:-30px;bottom:6px;width:26px;height:42px}
#ny .ny-ov svg.ny-copa{inset:auto;right:-20px;bottom:6px;width:22px;height:35px}
#ny .ny-conf{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#ny .ny-bub{position:absolute;left:8px;bottom:180px;width:min(320px,calc(100% - 16px));box-sizing:border-box;padding:12px 14px;background:#fffaf0;color:#2b1a5e;border:3px solid #2b1a5e;box-shadow:5px 5px 0 #0006;font:19px/1.25 'Pixelify Sans',monospace;transition:opacity .5s}
#ny .ny-bub::after{content:"";position:absolute;top:100%;left:var(--cola,50%);margin-left:-9px;border:9px solid transparent;border-top-color:#2b1a5e}
#ny .ny-feliz{position:absolute;left:0;right:0;text-align:center;color:#ffd45e;font:clamp(40px,9vw,88px)/1 'Jersey 10',monospace;text-shadow:4px 4px 0 #7a1f5c,0 0 18px #150c33,0 0 30px #150c33;opacity:0;scale:.6;transition:opacity .5s,scale .5s cubic-bezier(.3,1.8,.5,1)}
#ny .ny-feliz.ya{opacity:1;scale:1}
#ny .ny-saltar{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(10px + env(safe-area-inset-top));z-index:2;padding:8px 14px;background:#150c33cc;color:#fffaf0;border:2px solid #fffaf088;font:16px 'Pixelify Sans',monospace;cursor:pointer}
#ny .ny-saltar:focus-visible{outline:3px solid #ffd45e}
#ny .ny-vive{animation:ny-respira 2.4s steps(2,jump-none) infinite}
#ny .ny-habla{animation:ny-brinco .55s ease-in-out infinite}
#ny .ny-kx,#ny .ny-ov{transition:transform .45s}
#ny .ny-brindis .ny-kx{transform:translateX(18px) rotate(4deg)}#ny .ny-brindis .ny-ov{transform:translateX(-18px) rotate(-4deg)}
@keyframes ny-respira{50%{transform:translateY(-3px)}}
@keyframes ny-brinco{50%{transform:translateY(-9px)}}
@media (min-width:900px) and (min-height:560px){#ny .ny-duo{scale:1.5;transform-origin:50% 100%}#ny .ny-bub{width:400px}}
@media (prefers-reduced-motion:reduce){#ny .ny-vive,#ny .ny-habla{animation:none}}`;

let abierto = false;
let intentado = 0; /* año ya mostrado (o saltado) en esta visita */

function guardarAsistencia(anio) {
  try {
    localStorage.setItem(KEY, String(anio));
  } catch (e) {
    /* sin almacenamiento: la escena sale igual */
  }
  /* el logro: si Kixki aún no cargó, se otorga solo más tarde (ver definiciones.js) */
  window.KXQ?.grant?.("anonuevo");
}

/* faltan: ms hasta la medianoche (cuenta atrás) o null si ya pasó */
function mostrar(real, faltan) {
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
  d.innerHTML = `<canvas></canvas><canvas class="ny-fx"></canvas><canvas></canvas><canvas></canvas><canvas></canvas>${HTML_CAB}<div class="ny-duo"><div class="ny-kx">${svg(FOTOGRAMAS.happy, "happy")}${svg(FOTOGRAMAS.idle, "idle")}${TRAJE_KX}${COPA}</div>${otraOveja(COPA)}</div><canvas class="ny-conf"></canvas><b class="ny-feliz"></b><div class="ny-bub" style="opacity:0" aria-live="polite"></div><button type="button" class="ny-saltar">${en ? "Skip ✕" : "Saltar ✕"}</button><i class="ny-puerta" hidden></i><i class="ny-puerta d" hidden></i>`;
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
  const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cuenta = faltan !== null;
  const t0 = cuenta ? Math.max(0, LLEGADA - faltan) : 0;
  const entrada = crearEntrada(d, anio, { cuenta, calma });
  const sonido = crearSonido();
  const wm = document.querySelector("h1 .wm");
  const conf = d.querySelector(".ny-conf");
  const k = conf.getContext("2d");
  const duo = d.querySelector(".ny-duo");
  const ovejas = [d.querySelector(".ny-kx"), d.querySelector(".ny-ov")];
  const [kxFeliz, kxCallada] = ovejas[0].querySelectorAll(".kk-f");
  const feliz = d.querySelector(".ny-feliz");
  feliz.textContent = en ? `Happy ${anio}!` : `¡Feliz ${anio}!`;
  if (real) intentado = anio;
  let W, H, raf, letras = null, cohetes = [], chispas = [], papeles = [];
  let ultimoTic = 0, llego = false, brindo = false, wmOpacidad = null;

  function fondo() {
    W = fx.width = conf.width = innerWidth;
    H = fx.height = conf.height = innerHeight;
    pintar([cielo, lejos, medio, frente], W, H);
  }

  const azar = (a, z) => a + Math.random() * (z - a);
  function explotar(x, y, color) {
    const halo = f.createRadialGradient(x, y, 0, x, y, 130);
    halo.addColorStop(0, color + "44");
    halo.addColorStop(1, color + "00");
    f.fillStyle = halo;
    f.fillRect(x - 130, y - 130, 260, 260);
    sonido.pum();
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
    /* de noche brillan más; al volver a la portada toman el color real del título */
    const color = (n) => (n.classList.contains("sh") ? "#ff5fb0" : n.classList.contains("dt") ? "#ffd45e" : "#ffffff");
    const sueltos = [...wm.querySelectorAll(":scope > rect")];
    const grupos = [...wm.querySelectorAll(":scope > g")].map((n) => [...n.children]);
    grupos.push(sueltos.filter((r) => +r.getAttribute("x") < 27), sueltos.filter((r) => +r.getAttribute("x") >= 27));
    const pintarPartes = (partes, de) => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, 108, 56);
      g.setTransform(2, 0, 0, 2, 2, 2);
      for (const n of partes) {
        g.fillStyle = de(n);
        if (n.tagName === "rect") g.fillRect(...["x", "y", "width", "height"].map((a) => +n.getAttribute(a)));
        else g.fill(new Path2D(n.getAttribute("d")));
      }
      return g.getImageData(0, 0, 108, 56).data;
    };
    return grupos.map((partes) => {
      const real = pintarPartes(partes, (n) => getComputedStyle(n).fill);
      const p = pintarPartes(partes, color);
      const pts = [];
      for (let y = 0; y < 56; y++)
        for (let x = 0; x < 108; x++) {
          const i = (y * 108 + x) * 4;
          if (p[i + 3] > 120) pts.push({ ux: (x + 0.5) / 2, uy: (y + 0.5) / 2, color: `rgb(${p[i]},${p[i + 1]},${p[i + 2]})`, real: `rgb(${real[i]},${real[i + 1]},${real[i + 2]})`, a: azar(0, 6.283), r: azar(0.3, 1) });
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
      const puntos = L.pts.map((q) => {
        let x = cx + (x0 + q.ux * S - cx) * e + Math.cos(q.a) * abre * q.r;
        let y = cy + (y0 + q.uy * S - cy) * e + Math.sin(q.a) * abre * q.r;
        let lado = S * 0.5;
        if (hay) {
          x += (r.left + (q.ux * r.width) / 54 - x) * vuelta;
          y += (r.top + (q.uy * r.height) / 28 - y) * vuelta;
          lado += (r.width / 108 - lado) * vuelta;
        }
        return [x, y, lado, vuelta > 0.5 ? q.real : q.color];
      });
      /* contorno oscuro para que se lea contra el cielo */
      f.fillStyle = `rgba(21,12,51,${1 - vuelta})`;
      for (const [x, y, lado] of puntos) f.fillRect(x - lado, y - lado, lado * 2, lado * 2);
      for (const [x, y, lado, tono] of puntos) {
        f.fillStyle = Math.random() < 0.012 ? "#fff" : tono;
        f.fillRect(x - lado / 2, y - lado / 2, lado, lado);
      }
    });
    feliz.style.top = `${y0 + 28 * S + 8}px`;
  }

  /* bocadillo sobre quien habla, con su colita */
  function colocar(quien) {
    const cajas = ovejas.map((o) => o.getBoundingClientRect());
    const usan = quien === 2 ? cajas : [cajas[quien]];
    const x = usan.reduce((s, c) => s + c.left + c.width / 2, 0) / usan.length;
    const izq = Math.max(8, Math.min(W - bub.offsetWidth - 8, x - bub.offsetWidth / 2));
    bub.style.left = `${izq}px`;
    bub.style.bottom = `${H - Math.min(...usan.map((c) => c.top)) + 26}px`;
    bub.style.setProperty("--cola", `${x - izq}px`);
  }

  function actuar(t, dl) {
    const quien = dl ? dl[2] : -1;
    const terraza = t > 13800 && t < 54000;
    ovejas.forEach((o, i) => {
      const habla = terraza && (quien === i || quien === 2);
      o.classList.toggle("ny-habla", habla);
      o.classList.toggle("ny-vive", terraza && !habla);
    });
    /* la boca de Kixki se mueve mientras habla */
    const cierra = (quien === 0 || quien === 2) && Math.floor(t / 220) % 2;
    kxFeliz.style.display = cierra ? "none" : "";
    kxCallada.style.display = cierra ? "" : "none";
    duo.classList.toggle("ny-brindis", t > 34300 && t < 40500);
    if (!brindo && t > 34750 && t < 40500) {
      brindo = true;
      sonido.clink();
      window.KXS?.baa?.();
      const a = ovejas[0].querySelector(".ny-copa").getBoundingClientRect();
      const b = ovejas[1].querySelector(".ny-copa").getBoundingClientRect();
      explotar((a.left + b.right) / 2, a.top, "#ffd45e");
      if (!calma)
        papeles = Array.from({ length: 110 }, (_, i) => ({
          x: azar(0, W), y: azar(-H * 0.8, -10), v: azar(1, 2.6), f: azar(0, 6.283),
          color: COLORES[i % COLORES.length],
        }));
    }
    k.clearRect(0, 0, W, H);
    papeles = papeles.filter((p) => {
      p.y += p.v;
      p.f += 0.09;
      k.fillStyle = p.color;
      k.fillRect(p.x + Math.sin(p.f) * 14, p.y, 7, Math.abs(Math.cos(p.f)) * 7 + 2);
      return p.y < H;
    });
  }

  const ini = performance.now() - t0;
  let proximo = 0;
  function cuadro(ahora) {
    const t = ahora - ini;
    f.globalCompositeOperation = "destination-out";
    f.fillStyle = "rgba(0,0,0,.22)";
    f.fillRect(0, 0, W, H);
    f.globalCompositeOperation = "source-over";
    const final = t > 40000;
    entrada.cuadro(t);
    const quedan = Math.ceil((LLEGADA - t) / 1000);
    if (cuenta && t > 5400 && quedan > 0 && quedan !== ultimoTic) {
      ultimoTic = quedan;
      sonido.tic();
    }
    if (!llego && t >= LLEGADA) {
      llego = true;
      sonido.ding();
      /* ya son las 12 (o más): queda apuntado aunque cierre la página a mitad de la escena */
      if (real)
        try {
          localStorage.setItem(KEY, String(anio));
        } catch (e) {
          /* sin almacenamiento */
        }
    }
    [cielo, fx, lejos, medio, frente].forEach((capa) => (capa.hidden = t < 11100));
    const llega = suave((t - 11100) / 2600);
    if (!calma)
      [cielo, lejos, medio, frente].forEach((capa, i) => {
        const falta = 1 - llega;
        capa.style.transform = `translate(${Math.sin(t / 4000) * [2, 6, 11, 17][i]}px, ${falta * [2, 5, 8, 7][i]}%) scale(${1 + falta * [0.05, 0.12, 0.25, 0.15][i]})`;
      });
    /* el título real se esconde hasta que los puntos aterrizan encima (sin doble imagen) */
    if (wm && t > 53000 && t < 57900 && wmOpacidad === null) {
      wmOpacidad = wm.style.opacity;
      wm.style.opacity = "0";
    }
    if (wm && t >= 57900 && wmOpacidad !== null) wm.style.opacity = wmOpacidad;
    feliz.classList.toggle("ya", t > 48500 && t < 54000);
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
    if (dl) {
      if (bub.textContent !== dl[3][en]) bub.textContent = dl[3][en];
      colocar(dl[2]);
    }
    bub.style.opacity = dl ? 1 : 0;
    actuar(t, dl);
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
    sonido.cerrar();
    if (wm && wmOpacidad !== null) wm.style.opacity = wmOpacidad;
    otros.forEach((n) => (n.inert = false));
    document.documentElement.style.overflow = scroll;
    antesFoco?.focus?.();
    abierto = false;
    /* si la saltó antes de las 12, el logro llega a las 12 en punto */
    if (real) {
      const resta = cuenta ? faltan - (performance.now() - ini - t0) : 0;
      if (resta > 0) setTimeout(() => guardarAsistencia(anio), resta);
      else guardarAsistencia(anio);
    }
  }
  /* la barra del navegador en el móvil cambia el alto: no vale la pena redibujar la ciudad */
  const ajustar = () => {
    if (innerWidth !== W || Math.abs(innerHeight - H) > 120) fondo();
  };
  /* mientras dura, ninguna tecla llega al escritorio; Esc sale antes */
  const tecla = (e) => {
    e.stopImmediatePropagation();
    if (e.key === "Escape") cerrar();
  };
  d.querySelector(".ny-saltar").addEventListener("click", cerrar);
  addEventListener("resize", ajustar);
  addEventListener("keydown", tecla, true);
  const fin = setTimeout(cerrar, DURA - t0);
  fondo();
  raf = requestAnimationFrame(cuadro);
}

function vigilar() {
  if (document.hidden || abierto) return;
  const h = new Date();
  const anio = h.getFullYear() + (h.getMonth() === 11 ? 1 : 0);
  /* positivo antes de la medianoche; hasta -60000 durante el primer minuto del año */
  const faltan = new Date(anio, 0, 1) - h;
  if (faltan > LLEGADA || faltan <= -60000 || intentado === anio) return;
  let visto = null;
  try {
    visto = localStorage.getItem(KEY);
  } catch (e) {
    /* sin almacenamiento */
  }
  /* espera a que la página termine de arrancar (#boot oculto = no hubo pantalla de arranque) */
  const arrancando = document.querySelector("#boot:not([hidden]):not(.out)");
  if (!document.querySelector("#pet .pa svg") || arrancando) return;
  if (visto !== String(anio)) mostrar(true, faltan > 0 ? faltan : null);
}

setInterval(vigilar, 250);
window.KXNY = { probar: () => mostrar(false, LLEGADA) };
if (new URLSearchParams(location.search).has("anonuevo"))
  setTimeout(() => mostrar(false, LLEGADA), 4000);
