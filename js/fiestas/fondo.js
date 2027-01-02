/* Fondo desbloqueable de Año Nuevo (PC y celular): la ciudad de la cinemática con fuegos y su sonido.
   De noche las casas están apagadas; de día se encienden (lienzos .luz). */
import { pintar, pixel } from "./escena.js";
import { crearSonido } from "./sonido.js";

const ON = "kixki-ny-fondo"; /* "1" puesto · "0" guardado; sin valor = aún no desbloqueado */
const COLORES = ["#ffd45e", "#ff5fb0", "#7ee8fa", "#8bdc72", "#b39cf0", "#fff4d6"];
const root = document.documentElement;
let estado = null, caja, boton, lienzos, raf, sonido, animar, cohetes = [], chispas = [], proximo = 0, antes = 0, cambio = 0, medida = "";

const css = `#nyf{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#nyf canvas{position:absolute;left:-20px;top:0;image-rendering:pixelated}
#nyf canvas.luz{transition:opacity .6s steps(5)}
.ny-fondo #tg{display:none!important}
#nyf-b{position:fixed;right:12px;bottom:60px;z-index:20;padding:6px 12px;background:#ffd45e;color:#2b1a5e;border:2px solid #2b1a5e;font:15px 'Pixelify Sans',monospace;cursor:pointer}
.ny-fondo #desk button{color:#fffaf0;text-shadow:2px 2px 0 #160f38}`;

function cuadro(t) {
  raf = requestAnimationFrame(cuadro);
  if (document.getElementById("ny")) return; /* durante la cinemática, en pausa */
  const dt = Math.min(3, (t - antes) / 16.7);
  antes = t;
  animar(t);
  if (t > cambio) {
    cambio = t + 180 + Math.random() * 320;
    for (const cv of [lienzos[3], lienzos[7]]) {
      const v = cv.v?.[(Math.random() * cv.v.length) | 0];
      if (!v) continue;
      const g = cv.getContext("2d");
      if (g.getImageData(v[0], v[1], 1, 1).data[3]) g.clearRect(...v);
      else ((g.fillStyle = "#ffd45e"), g.fillRect(...v));
    }
  }
  const fx = lienzos[4];
  const f = fx.getContext("2d");
  const W = fx.width, H = fx.height, p = Math.round((pixel() * 2) / 3);
  const lado = (x) => (x / W) * 2 - 1;
  f.clearRect(0, 0, W, H);
  if (t > proximo) {
    const c = { x: W * (0.08 + Math.random() * 0.84), y: H * 0.82, tope: H * (0.08 + Math.random() * 0.3), color: COLORES[(Math.random() * 6) | 0] };
    cohetes.push(c);
    sonido.subir(lado(c.x), (c.y - c.tope) / 420, 0.4);
    proximo = t + 1200 + Math.random() * 2300;
  }
  cohetes = cohetes.filter((c) => {
    c.y -= 7 * dt;
    f.fillStyle = c.color;
    f.fillRect(c.x, c.y, p, p * 2);
    if (c.y > c.tope) return true;
    sonido.estallar(lado(c.x), 0.4);
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * 6.283, v = 0.5 + Math.random() * 3.2;
      chispas.push({ x: c.x, y: c.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 50 + Math.random() * 40, color: c.color });
    }
    return false;
  });
  chispas = chispas.filter((q) => {
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vx *= 0.97 ** dt;
    q.vy = q.vy * 0.97 ** dt + 0.04 * dt;
    f.fillStyle = q.color;
    f.fillRect(Math.round(q.x / p) * p, Math.round(q.y / p) * p, p, p);
    return (q.t -= dt) > 0;
  });
}

function dibujar() {
  medida = `${innerWidth}x${innerHeight}`;
  const [c, l, m, lm, fx, v, fr, lf] = lienzos;
  /* en celular sobra un poco abajo: la barra del navegador cambia el alto al deslizar */
  const alto = innerHeight + (root.classList.contains("dsk") ? 0 : 90);
  lm.v = [];
  lf.v = [];
  animar = pintar([c, l, m, v, fr], innerWidth, alto, { balcon: false, luces: [lm, lf] });
  fx.width = innerWidth + 40;
  fx.height = alto;
}

/* además del botón flotante, queda en el menú Kixki */
function enMenu() {
  const sm = document.getElementById("sm");
  if (!sm) return;
  let b = document.getElementById("nyf-m");
  if (!b) {
    b = document.createElement("button");
    b.type = "button";
    b.className = "sm";
    b.id = "nyf-m";
    b.addEventListener("click", () => boton.click());
    sm.append(b);
  }
  b.textContent = "Fondo de Año Nuevo: " + (estado === "1" ? "sí" : "no");
}

/* en este fondo siempre es de noche; al quitarlo vuelve el tema que había */
let temaAntes = null;
function noche() {
  const puesto = root.classList.contains("ny-fondo"), tema = root.getAttribute("data-theme");
  if (puesto && tema !== "dark") {
    temaAntes ??= tema;
    root.setAttribute("data-theme", "dark");
  } else if (!puesto && temaAntes) {
    root.setAttribute("data-theme", temaAntes);
    temaAntes = null;
  }
}
new MutationObserver(noche).observe(root, { attributeFilter: ["data-theme", "class"] });

function aplicar() {
  enMenu();
  const ver = estado === "1";
  boton.textContent = estado === "1" ? "🎆 Quitar fondo" : "🎆 Fondo de Año Nuevo";
  if (ver === root.classList.contains("ny-fondo")) return;
  root.classList.toggle("ny-fondo", ver);
  if (ver) {
    caja = document.createElement("div");
    caja.id = "nyf";
    caja.innerHTML =
      "<canvas></canvas>".repeat(3) + '<canvas class="luz"></canvas>' + "<canvas></canvas>".repeat(3) + '<canvas class="luz"></canvas>';
    document.body.append(caja);
    lienzos = [...caja.children];
    sonido = crearSonido();
    dibujar();
    raf = requestAnimationFrame(cuadro);
  } else {
    cancelAnimationFrame(raf);
    sonido.cerrar();
    caja.remove();
    cohetes = [];
    chispas = [];
  }
}

function guardar(v) {
  estado = v;
  try {
    localStorage.setItem(ON, v);
  } catch (e) {
    /* sin almacenamiento: dura hasta recargar */
  }
}

function montar() {
  if (!boton) {
    const s = document.createElement("style");
    s.textContent = css;
    boton = document.createElement("button");
    boton.type = "button";
    boton.id = "nyf-b";
    const alternar = () => {
      guardar(estado === "1" ? "0" : "1");
      aplicar();
      sonido?.despertar();
    };
    boton.addEventListener("click", alternar);
    addEventListener("kixki-fondo27", alternar);
    root.classList.add("ny-fondo-ok");
    document.head.append(s);
    document.body.append(boton);
    new MutationObserver(aplicar).observe(root, { attributeFilter: ["class"] });
    addEventListener("resize", () => {
      if (!root.classList.contains("ny-fondo")) return;
      const [w, h] = medida.split("x").map(Number);
      /* en celular solo se redibuja si cambia el ancho o el alto de verdad */
      if (w !== innerWidth || Math.abs(h - innerHeight) > (root.classList.contains("dsk") ? 0 : 90)) dibujar();
    });
  }
  aplicar();
  setTimeout(enMenu, 4000);
  window.KXQ?.grant?.("fondo27");
}

export function desbloquear() {
  if (window.KX_2026) return;
  if (estado === null) guardar("1");
  montar();
}

try {
  estado = localStorage.getItem(ON);
  if (window.KX_2026) {
    /* en 2026 no hay fuegos */
  } else if (/[?&]ver2027\b/.test(location.search)) desbloquear();
  else if (estado !== null) montar();
  else if (localStorage.getItem("kixki-ny")) desbloquear();
} catch (e) {
  /* sin almacenamiento */
}
