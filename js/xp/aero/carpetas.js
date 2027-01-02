/*
  Carpetas Frutiger Aero del escritorio (solo Fondo XP): bloque de cristal 3D con agua del color de la carpeta,
  emblema pixel en relieve y vegetación de la estación. Quietas por defecto (batería); al tocarlas o pasar
  el cursor, el agua se mueve.
*/

import { leer } from "../../core/store.js";
import { reducirMovimiento as RM } from "../../core/util.js";
import { D } from "../../app/extras/estilos-carpeta.js";
import { anochecer, flor, hoja, mata, nieve } from "./plantas.js";
import { mezcla } from "./temas.js";
import { crearCuerpo, destello, lienzo, pintar } from "./vidrio.js";

const EMBLEMAS = {
  tiendas: "..XXXXX../..X...X../XXXXXXXXX/XX.XXX.XX/XXXXXXXXX/XXXXXXXXX/XXXXXXXXX",
  importante: ".XXX...../X...X..../X...XXXXX/X...X..X./.XXX...XX",
  control:
    ".XX....../XXXXXXXXX/.XX....../......XX./XXXXXXXXX/......XX./..XX...../XXXXXXXXX/..XX.....",
  utilidad:
    "......XX./.....X.../.....XXXX/....XXXX./...XXX.../..XXX..../.XXX...../XXX....../XX.......",
  pantalla: "..XXXXX../..X...X../..X...X../..X...X../..X...X../..XXXXX../..XX.XX../..XXXXX..",
  privacidad: "...XXX.../..X...X../..X...X../.XXXXXXX./.XXX.XXX./.XXX.XXX./.XXXXXXX.",
  mensajeria: ".XXXXXXX./XXXXXXXXX/XX.X.X.XX/XXXXXXXXX/.XXXXXXX./..XX...../.X.......",
  fotos: "XXXXXXXXX/X.....XXX/X.X...XXX/X........X/X...X....X/X..XXX.X.X/X.XXXXXXX/XXXXXXXXX",
  internet:
    "...XXX.../..XXXX.X./.XX.XX.XX/XX..X..XX/XXX...XXX/XXXX..XXX/.XXX.XXX./..XX.XX../...XXX...",
  dia: "..X...X../XXXXXXXXX/XXXXXXXXX/X.......X/X.X.X.X.X/X.......X/X.X.XXX.X/XXXXXXXXX",
  emulacion: ".XXXXXXX./XXXXXXXXX/XX.XXXX.X/X...XX.X./XX.XXXX.X/XXXXXXXXX/XXX...XXX/XX.....XX",
  decoracion: "...XXX.../.XX.X.XX./XXXXXXXXX/X.XXXXXXX/XXXXXXX.X/XXXXX..../.XXXX..X./..XXXXXX.",
  musica: "...XXXXXX/...XXXXXX/...X....X/...X....X/...X....X/.XXX..XXX/XXXX.XXXX/.XX...XX.",
  teclados: "XXXXXXXXX/X.X.X.X.X/XXXXXXXXX/XX.X.X.XX/XXXXXXXXX/XX.....XX/XXXXXXXXX",
  sistemas:
    "..XXXXX../.XXXXXXX./XXX.XXXXX/XX.XXXXXX/XXXX.XXXX/XXXXXXXXX/XXXXXXXXX/.XXXXXXX./..XXXXX..",
  pc: "XXXXXXXXX/X.......X/X.......X/X.......X/XXXXXXXXX/....X..../..XXXXX..",
  favs: "....X..../...XXX.../...XXX.../XXXXXXXXX/.XXXXXXX./..XXXXX../..XXXXX../.XXX.XXX./.X.....X.",
  news: "....X..../.X..X..X./..XXXXX../..XXXXX../XXXXXXXXX/..XXXXX../..XXXXX../.X..X..X./....X....",
  packs: "..XX.XX../...XXX.../XXXX.XXXX/XXXX.XXXX/........./.XXX.XXX./.XXX.XXX./.XXX.XXX.",
};

/* medidas en unidades: el lienzo mide 25 × 23 */
const AW = 24,
  AH = 22.5;
const lienzos = new Map(); /* .di → { canvas, g, cuerpo, ... } */
let tema;

/* mismo tono, pero con la saturación de un plástico brillante de 2007 */
function vivo(hex) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const alto = Math.max(...v),
    bajo = Math.min(...v);
  if (alto - bajo < 24) return hex; /* grises: se quedan */
  return (
    "#" +
    v
      .map((c) => Math.round(18 + ((c - bajo) / (alto - bajo)) * 222))
      .map((c) => c.toString(16).padStart(2, "0"))
      .join("")
  );
}

function ruta(g, puntos, r) {
  g.beginPath();
  const n = puntos.length,
    medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  g.moveTo(...medio(puntos[n - 1], puntos[0]));
  for (let i = 0; i < n; i++) g.arcTo(...puntos[i], ...puntos[(i + 1) % n], r);
  g.closePath();
  g.fill();
}

function emblemaPixel(g, mapa, x, y, ancho, alto, hondo) {
  const filas = mapa.split("/"),
    px = Math.max(1, Math.round(Math.min(ancho / 9, alto / filas.length))),
    x0 = Math.round(x + (ancho - px * 9) / 2),
    y0 = Math.round(y + (alto - px * filas.length) / 2);
  const capa = (dx, dy, estilo) => {
    g.fillStyle = estilo;
    filas.forEach((f, j) =>
      [...f].forEach((c, i) => {
        if (c === "X") g.fillRect(x0 + i * px + dx, y0 + j * px + dy, px, px);
      })
    );
  };
  for (let k = Math.round(px * 0.7); k > 0; k--) capa(k * 0.7, k, mezcla(hondo, "#03103a", 0.35));
  const d = g.createLinearGradient(0, y0, 0, y0 + filas.length * px);
  d.addColorStop(0, "#ffffff");
  d.addColorStop(0.55, "#ffffff");
  d.addColorStop(1, "#d4efff");
  capa(0, 0, d);
}

function construir(di) {
  const o = lienzos.get(di);
  const css = o.canvas.clientWidth || 76;
  const dpr = Math.min(2, devicePixelRatio || 1),
    u = (css * dpr) / AW;
  o.canvas.width = Math.round(AW * u);
  o.canvas.height = Math.round(AH * u);
  const color = di.style.getPropertyValue("--h").trim() || "#5b8def";
  const hex = vivo(/^#[0-9a-f]{6}$/i.test(color) ? color : "#5b8def");
  const claro = mezcla(hex, "#ffffff", 0.16),
    hondo = mezcla(hex, "#041858", 0.46);
  const cuerpo = crearCuerpo({
    ancho: Math.round(19 * u),
    alto: Math.round(15 * u),
    fondoX: Math.round(2.4 * u),
    fondoY: Math.round(2 * u),
    margen: Math.round(2 * u),
    color: [claro, hondo],
    noche: tema.noche,
    solido: true,
    forma(g) {
      ruta(
        g,
        [
          [0, 0],
          [8, 0],
          [8, 2.4],
          [19, 2.4],
          [19, 15],
          [0, 15],
        ].map(([x, y]) => [x * u, y * u]),
        0.9 * u
      );
    },
  });
  const x = Math.round(1 * u) - cuerpo.ox + Math.round(0.4 * u),
    y = Math.round(5.6 * u) - cuerpo.oy;

  /* lo que asoma por detrás */
  const [detras, gd] = lienzo(o.canvas.width, o.canvas.height);
  const n = [...di.parentNode.children].indexOf(di);
  hoja(gd, 13.5 * u, 7.5 * u, 6.5 * u, -1.25 + (n % 3) * 0.12, tema.hoja);
  hoja(gd, 13.5 * u, 7.5 * u, 5.5 * u, -0.5, tema.hoja, true);
  flor(
    gd,
    tema.flor,
    (n % 2 ? 15 : 17) * u,
    (n % 2 ? 3.6 : 4.2) * u,
    2.1 * u,
    tema.flores[n % tema.flores.length]
  );
  if (tema.noche) anochecer(gd, 0.24);

  /* tapa delantera, emblema, pasto y nieve */
  const [encima, g] = lienzo(o.canvas.width, o.canvas.height);
  const tx = x + cuerpo.ox,
    ty = y + cuerpo.oy;
  const solapa = g.createLinearGradient(0, ty + 4.6 * u, 0, ty + 15 * u);
  solapa.addColorStop(0, "rgba(255,255,255,.28)");
  solapa.addColorStop(0.35, "rgba(255,255,255,.08)");
  solapa.addColorStop(1, "rgba(255,255,255,.02)");
  g.fillStyle = solapa;
  ruta(
    g,
    [
      [tx, ty + 4.8 * u],
      [tx + 19 * u, ty + 4.8 * u],
      [tx + 19 * u, ty + 15 * u],
      [tx, ty + 15 * u],
    ],
    0.9 * u
  );
  g.fillStyle = "rgba(255,255,255,.9)";
  g.fillRect(tx + 0.9 * u, ty + 4.8 * u, 17.2 * u, Math.max(1, 0.35 * u));

  const id = di.dataset.id,
    look = leer("kixki-escritorio", {}).look?.[id] || {};
  if (D[look.d]) {
    g.font = `${8 * u}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(D[look.d].emo, tx + 9.5 * u, ty + 10 * u);
  } else
    emblemaPixel(
      g,
      EMBLEMAS[id] || EMBLEMAS.favs,
      tx + 3 * u,
      ty + 5.6 * u,
      13 * u,
      8.8 * u,
      hondo
    );

  const [verde, gv] = lienzo(o.canvas.width, o.canvas.height);
  const base = ty + 15.4 * u;
  mata(gv, tx + 1.2 * u, base, 4.6 * u, tema.hoja, n + 1);
  mata(gv, tx + 17.6 * u, base, 3.8 * u, tema.hoja, n + 5);
  hoja(gv, tx + 4 * u, base, 4.4 * u, -0.35, tema.hoja, true);
  hoja(gv, tx + 15 * u, base, 3.6 * u, -2.8, tema.hoja);
  flor(
    gv,
    tema.flor,
    tx + 2.6 * u,
    base - 1.4 * u,
    1.5 * u,
    tema.flores[(n + 1) % tema.flores.length],
    n
  );
  if (tema.nieve) {
    nieve(gv, tx + 8.6 * u, ty + 2.6 * u - cuerpo.dy * 0.4, 10 * u, 1.3 * u);
    nieve(gv, tx + 1.4 * u, ty - cuerpo.dy * 0.4, 6.8 * u, 1.3 * u);
    nieve(gv, tx - 0.5 * u, base + 0.2 * u, 20 * u, 0.9 * u);
  }
  if (tema.noche) anochecer(gv, 0.24);
  g.drawImage(verde, 0, 0);

  Object.assign(o, { cuerpo, detras, encima, x, y, u, n });
  dibujar(o, 0);
}

function dibujar(o, t) {
  const { g, cuerpo, u } = o;
  /* vaivén que se apaga: el agua solo se mueve tras tocar la carpeta */
  const fuerza = o.fin ? Math.max(0, (o.fin - t) / 1800) : 0,
    s = t / 1000;
  g.clearRect(0, 0, o.canvas.width, o.canvas.height);
  g.drawImage(o.detras, 0, 0);
  pintar(g, cuerpo, o.x, o.y, {
    nivel: 0.68,
    ang: -0.05 + Math.sin(s * 7) * 0.17 * fuerza,
    fase: o.n * 1.7 + s * 6 * (fuerza ? 1 : 0),
    ola: 1 + fuerza * 1.3,
    burbujas: [
      { x: 0.14, y: (0.25 + s * 0.5 * (fuerza ? 1 : 0)) % 1, r: 0.75 },
      { x: 0.86, y: (0.55 + s * 0.4 * (fuerza ? 1 : 0)) % 1, r: 0.55 },
      { x: 0.79, y: (0.2 + s * 0.6 * (fuerza ? 1 : 0)) % 1, r: 0.35 },
    ],
  });
  g.drawImage(o.encima, 0, 0);
  destello(g, o.x + cuerpo.ox + 1.6 * u, o.y + cuerpo.oy + 1.3 * u, 2.2 * u, 0.9);
}

function agitar(di) {
  const o = lienzos.get(di);
  if (!o?.cuerpo || RM()) return;
  const ya = o.fin > performance.now();
  o.fin = performance.now() + 1800;
  if (ya) return;
  let previo = 0;
  const paso = (t) => {
    if (t - previo > 32) {
      previo = t;
      dibujar(o, t);
    }
    if (t < o.fin && o.canvas.isConnected) requestAnimationFrame(paso);
    else {
      o.fin = 0;
      dibujar(o, 0);
    }
  };
  requestAnimationFrame(paso);
}

export function vestir(nuevoTema) {
  tema = nuevoTema;
  const desk = document.getElementById("desk");
  if (!desk) return;
  for (const di of desk.querySelectorAll(".di")) {
    let o = lienzos.get(di);
    if (!o) {
      const canvas = document.createElement("canvas");
      canvas.className = "ae-carpeta";
      canvas.setAttribute("aria-hidden", "true");
      di.prepend(canvas);
      o = { canvas, g: canvas.getContext("2d") };
      lienzos.set(di, o);
      for (const ev of ["pointerenter", "pointerdown", "focus"])
        di.addEventListener(ev, () => agitar(di));
      /* si cambian su color o dibujo desde «decorar carpetas», se repinta */
      let antes = di.style.getPropertyValue("--h") + di.style.getPropertyValue("--xpi");
      new MutationObserver(() => {
        const ahora = di.style.getPropertyValue("--h") + di.style.getPropertyValue("--xpi");
        if (ahora !== antes && document.documentElement.classList.contains("aero")) {
          antes = ahora;
          construir(di);
        }
      }).observe(di, { attributeFilter: ["style"] });
    }
    construir(di);
  }
}
