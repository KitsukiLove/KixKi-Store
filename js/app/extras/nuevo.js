/*
  Rediseño 2027 (solo con <html class="ny27">, ver js/fiestas/nuevo.js):
  logo vivo con adornos según el fondo y botones junto al logo.
*/

import { $, idioma } from "../../core/util.js";
import { seasonKey } from "../../modos/escenas/estaciones.js";
import { rects } from "../arte/sprites.js";
import { iniciar as iniciar_fuegos } from "./fuegos-logo.js";
import { iniciar as iniciar_bienvenida } from "./bienvenida27.js";
import { iniciar as iniciar_cielo } from "./cielo27.js";
import { iniciar as iniciar_cuenta } from "./cuenta27.js";
import { iniciar as iniciar_toques } from "./toques-logo.js";
import { iniciar as iniciar_fede } from "./fede.js";
import { iniciar as iniciar_aero } from "./aero.js";
import { diaNoche, dorados } from "./logo-temporada.js";

const raiz = document.documentElement;

/* ---------- adornos (mismas unidades que el título: 1 = un píxel del logo) ---------- */
const CUERNO = ["d...d", ".d.d.", "d.d..", ".dd..", "..dd."];
const CUERVO = ["..xxx...", "..xwxyy.", "..xxx...", "xxxxx...", ".xxxxx..", "..xxx...", "..y.y..."];
const CUERNITOS = ["d.d..d.d", ".dd..dd.", "..d..d.."];
const GIRASOL = [".yyy.", "yycyy", "ycccy", "yycyy", ".yyy.", "..v..", ".vv.."];
const CALABAZA = ["..v..", ".ooo.", "okoko", "ooooo", ".okk."];

const dibujo = (filas, x, y, clases, escala = 1) => {
  const m = rects(filas).replace(/class="c-(\w)"/g, (_, c) => `class="${clases[c]}"`);
  return `<g transform="translate(${x} ${y}) scale(${escala})">${m}</g>`;
};

/* celdas de 1×1 que ocupan los rectángulos de unos trazos */
function celdas(paths) {
  const c = new Set();
  paths.forEach((p) => {
    for (const [, x, y, w, h] of p.getAttribute("d").matchAll(/M(\d+) (\d+)h(\d+)v(\d+)/g))
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) c.add(`${+x + i},${+y + j}`);
  });
  return c;
}

const fondo = (y) => (y < 16 ? 1.4 : 0.7); /* «Store» es más fino: menos relieve */
const xy = (celda) => celda.split(",").map(Number);
const tapa = (x, y, d) => `M${x} ${y}l${d} ${-d}h1l${-d} ${d}z`;

/* relieve: cara de arriba y cara derecha de cada borde, dentro de cada letra para que floten con ella */
function relieve() {
  document.querySelectorAll("h1 .wm g.gl").forEach((g) => {
    for (const [sel, tipo] of [["path.m", ""], ["path.dt", " rosa"]]) {
      const c = celdas(g.querySelectorAll(sel));
      let arriba = "", lado = "";
      for (const celda of c) {
        const [x, y] = xy(celda),
          d = fondo(y);
        if (!c.has(`${x},${y - 1}`)) arriba += tapa(x, y, d);
        if (!c.has(`${x + 1},${y}`)) lado += `M${x + 1} ${y}l${d} ${-d}v1l${-d} ${d}z`;
      }
      if (c.size)
        g.querySelector("path.m").insertAdjacentHTML(
          "beforebegin",
          `<path class="c-lado${tipo}" d="${lado}"/><path class="c-arriba${tipo}" d="${arriba}"/>`
        );
    }
  });
}

/* lo que cae y se queda encima de las letras según la estación */
const ENCIMA = {
  navidad: "nieve", invierno: "nieve", otono: "hojas", primavera: "petalos",
  valle: "pasto", verano: "brillos", halloween: "baba",
  anonuevo: "petalos", reyes: "brillos", amor: "petalos", muertos: "hojas",
};

function encima(k) {
  document.querySelectorAll("h1 .wm .top3d").forEach((n) => n.remove());
  const tipo = ENCIMA[k];
  if (!tipo) return;
  document.querySelectorAll("h1 .wm g.gl").forEach((g) => {
    const c = celdas(g.querySelectorAll("path.m, path.dt"));
    let s = "";
    for (const celda of c) {
      const [x, y] = xy(celda);
      /* solo lo más alto de cada columna, para que el título se siga leyendo */
      if ([1, 2, 3, 4, 5].some((n) => c.has(`${x},${y - n}`))) continue;
      const d = fondo(y),
        n = (x * 7 + y * 3) % 9,
        espera = `style="animation-delay:${n * 0.7}s"`;
      if (tipo === "nieve" || tipo === "pasto" || tipo === "baba") {
        const alto = n % 3 ? 0.35 : 0.65;
        let p = `<path d="${tapa(x, y - alto, d)}"/><rect x="${x}" y="${y - alto}" width="1" height="${alto + 0.15}"/>`;
        if (tipo === "baba" && n % 3 === 0) p += `<rect x="${x + 0.25}" y="${y}" width=".5" height="${1 + (n % 2)}"/>`;
        if (tipo === "pasto" && n % 4 === 0)
          p += `<rect class="d-p" x="${x + 0.2}" y="${y - 1.2}" width=".6" height=".6"/>`;
        s += `<g class="posa" ${espera}>${p}</g>`;
      } else if (n % 2 === 0) {
        s += `<rect class="posa" ${espera} x="${x + 0.3}" y="${y - 0.7}" width=".9" height=".6"/>`;
      }
      if (n % 4 === 1 && (tipo === "nieve" || tipo === "hojas" || tipo === "petalos"))
        s += `<rect class="cae" style="animation-delay:-${n * 0.6 + (x % 5) * 0.4}s" x="${x + 0.4}" y="${y - 0.9}" width=".7" height=".7"/>`;
    }
    g.insertAdjacentHTML("beforeend", `<g class="top3d t-${tipo}">${s}</g>`);
  });
}

/* sprites: a = color de la pieza, s = su sombra, w = brillo, y = dorado, k = contorno, v = verde */
const BOLA = ["..yyy..","..kyk..",".kaaak.","kawwaak","kawaaak","kyyyyyk","kaaaask",".kassk.","..kkk.."];
const S = {
  copo: ["w.w.w",".www.","wwwww",".www.","w.w.w"],
  corazon: [".a.a.","awaaa","aaaaa",".aas.","..s.."],
  foco: [".y.","awa","aaa",".a."],
  murci: ["a.....a","aa.a.aa","aaaaaaa",".a.a.a."],
  picado: ["aaaaa","a.a.a","aa.aa","a.a.a",".a.a."],
  regalo: [".y.y.","..y..","aayaa","yyyyy","aayss","aayss"],
  corona: ["y.y.y","yyyyy","yayay"],
  gorro: ["..w..","..a..",".aya.",".aaa.","ayaya"],
  calavera: [".www.","wkwkw","wwwww",".wkw."],
  cempa: [".a.a.","aayaa",".aaa.","..v.."],
  mariposa: ["a...a","awkwa",".aka.","s.k.s"],
  estrella: ["..y..",".yyy.","yywyy",".y.y."],
  flor: [".a.","aya",".a.",".v."],
  hoja: ["..a.",".aaa","aas.","s..."],
};
const COLOR = {
  r: ["#f0455a","#a8203a"], m: ["#4fdcae","#1f8f70"], y: ["#ffc94a","#c98a12"], p: ["#ff8fc7","#c2468a"],
  b: ["#6fb2ff","#2f62b8"], l: ["#b79bff","#6a35d9"], o: ["#ff9b2f","#c4560f"], w: ["#eef4ff","#9db8f0"],
};
const pieza = (filas, x, y, c = "r", escala = 0.7) =>
  `<g transform="translate(${x} ${y}) scale(${escala})" style="--a:${COLOR[c][0]};--s:${COLOR[c][1]}">` +
  rects(filas).replace(/class="c-(\w)"/g, 'class="s-$1"') + `</g>`;

const colgar = (filas, colores) =>
  [[1.6, 23.5, 1.6], [8.6, 24, 3], [39.6, 24, 2.2], [47, 23.5, 2.6]]
    .map(([x, y, largo], i) =>
      `<g class="colgante" style="animation-delay:-${i * 0.6}s"><rect class="d-hilo" x="${x + 1.9}" y="${y}" width=".25" height="${largo}"/>` +
      pieza(filas, x, y + largo - 0.2, colores[i % colores.length], 0.58) + `</g>`)
    .join("");

/* guirnalda en dos ondas bajo «Store» */
function guirnalda(filas, colores) {
  let s = "", hilo = "";
  for (let i = 0; i <= 26; i++) {
    const x = i * 2, y = 28.6 + 2.6 * Math.abs(Math.sin((Math.PI * i) / 13));
    hilo += `${i ? "L" : "M"}${x} ${y}`;
    if (i % 2) s += pieza(filas, x - 1.3, y - 0.1, colores[((i - 1) / 2) % colores.length], filas[0].length > 5 ? 0.4 : 0.55);
  }
  return `<path class="d-cuerda" d="${hilo}"/>${s}`;
}

const cuervo = (cuernos) =>
  `<g class="cuervito">${dibujo(CUERVO, 36, -4.4, { x: "d-cuervo", w: "d-w", y: "d-y" }, 0.9)}` +
  (cuernos ? dibujo(CUERNITOS, 36.6, -6, { d: "d-cuerno" }, 0.7) : "") +
  `</g>`;

/* eventos con fecha propia; solo mandan cuando el fondo es el de la temporada actual */
function evento(d) {
  const m = d.getMonth() + 1, y = d.getDate();
  if (m === 1 && y === 1) return "anonuevo";
  if (m === 1 && (y === 5 || y === 6)) return "reyes";
  if (m === 2 && y >= 7 && y <= 14) return "amor";
  if (m === 11 && y <= 2) return "muertos";
}

function temporada() {
  let k = raiz.getAttribute("data-bg");
  if (k === "xp") k = raiz.getAttribute("data-xps");
  const hoy = seasonKey(new Date());
  if (!k || k === "clasica") k = hoy;
  const prueba = new URLSearchParams(location.search).get("temp");
  if (raiz.classList.contains("ny-fondo")) return "fiesta27";
  return prueba || (k === hoy && evento(new Date())) || k;
}

const arriba = (filas, c, sitios = [[0, -3.8], [20, 0], [40, -3.8]]) =>
  sitios.map(([x, y]) => pieza(filas, x, y, c)).join("");

const ADORNOS = {
  navidad: () =>
    guirnalda(S.foco, ["r", "y", "m", "b"]) + colgar(BOLA, ["r", "m", "y", "p"]) +
    dibujo(CUERNO, -1.6, -4.6, { d: "d-cuerno" }) +
    dibujo(CUERNO.map((f) => [...f].reverse().join("")), 6.6, -4.6, { d: "d-cuerno" }) +
    pieza(S.estrella, 46, -5, "y") + pieza(S.regalo, -2, 24.5, "r", 0.8) + pieza(S.regalo, 50, 25, "m", 0.7) + cuervo(true),
  invierno: () => guirnalda(S.copo, ["w", "b"]) + colgar(BOLA, ["b", "w", "l", "b"]),
  anonuevo: () =>
    guirnalda(S.estrella, ["y", "p", "m"]) + colgar(BOLA, ["y", "w", "y", "w"]) +
    arriba(S.gorro, "p", [[0, -3.6], [46, -3.6]]) + arriba(S.estrella, "y", [[20, -1], [34, -5]]),
  reyes: () => guirnalda(S.estrella, ["y"]) + colgar(S.regalo, ["r", "b", "m", "l"]) + arriba(S.corona, "r"),
  amor: () => guirnalda(S.corazon, ["r", "p"]) + colgar(S.corazon, ["r", "p"]) + arriba(S.corazon, "r"),
  muertos: () => guirnalda(S.picado, ["p", "o", "l", "m", "y"]) + colgar(S.cempa, ["o", "y"]) + arriba(S.calavera, "w"),
  halloween: () =>
    guirnalda(S.murci, ["l", "o"]) +
    dibujo(CALABAZA, 46.5, 20.5, { o: "d-o", v: "d-v", k: "d-k" }) +
    dibujo(CALABAZA, -0.5, 24.5, { o: "d-o", v: "d-v", k: "d-k" }, 0.8) + cuervo(false),
  primavera: () => guirnalda(S.flor, ["p", "w", "y"]) + colgar(S.mariposa, ["p", "b", "y", "l"]) + arriba(S.flor, "p"),
  verano: () =>
    guirnalda(S.flor, ["y", "o"]) +
    [[-1.5, -6], [19, -2], [48, 11]].map(([x, y]) => dibujo(GIRASOL, x, y, { y: "d-y", c: "d-c", v: "d-v" })).join(""),
  otono: () => guirnalda(S.hoja, ["o", "y", "r"]) + colgar(S.hoja, ["o", "r", "y", "o"]) + cuervo(false),
  valle: () => guirnalda(S.flor, ["w", "l", "p"]) + arriba(S.flor, "w") + cuervo(false),
};

ADORNOS.fiesta27 = () => guirnalda(S.estrella, ["y"]) + colgar(BOLA, ["y"]) + dorados(pieza);
ENCIMA.fiesta27 = "brillos";

const adornos = (k) => (ADORNOS[k]?.() || "") + diaNoche(k, pieza);

function logoVivo() {
  const wm = $("h1 .wm");
  const caja = document.createElement("span");
  caja.className = "lw";
  wm.before(caja);
  caja.append(wm);
  caja.insertAdjacentHTML("beforeend", `<svg class="deco" viewBox="-1 -7 54 40" aria-hidden="true"></svg>`);
  const deco = $(".deco", caja);
  const vestir = () => {
    const k = temporada();
    caja.dataset.k = k;
    deco.innerHTML = adornos(k);
    encima(k);
  };
  relieve();
  vestir();
  addEventListener("kixki-bg", vestir);
  /* el fondo exclusivo cambia el letrero a dorado */
  new MutationObserver(() => {
    if (temporada() !== caja.dataset.k) vestir();
  }).observe(raiz, { attributeFilter: ["class"] });
  let t;
  caja.addEventListener("click", () => {
    clearTimeout(t);
    caja.classList.add("toque");
    window.KXS?.baa?.();
    t = setTimeout(() => caja.classList.remove("toque"), 1400);
  });
  /* los tres botones de la escena pasan debajo del logo */
  const fila = document.createElement("div");
  fila.className = "nb-btns";
  fila.append($("#tg"), $("#rd"), $("#bgb"));
  /* en celular, botón para poner o quitar el fondo exclusivo */
  fila.insertAdjacentHTML(
    "beforeend",
    `<button type="button" class="tg" id="fondo27-b" title="Fondo de Año Nuevo" aria-label="Fondo de Año Nuevo"><svg viewBox="0 0 7 7" width="21" height="21" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M0 0h1v1H0zM3 0h1v1H3zM6 0h1v1H6zM1 1h1v1H1zM3 1h1v1H3zM5 1h1v1H5zM2 2h3v1H2zM0 3h7v1H0zM2 4h3v1H2zM1 5h1v1H1zM3 5h1v1H3zM5 5h1v1H5zM0 6h1v1H0zM3 6h1v1H3zM6 6h1v1H6z"/></svg></button>`
  );
  $("#fondo27-b", fila).addEventListener("click", () => dispatchEvent(new Event("kixki-fondo27")));
  $("h1").after(fila);
}

/* lo que cambia de la portada; también lo llama el estreno en vivo */
export function estrenarLogo() {
  if ($(".lw")) return;
  logoVivo();
  iniciar_fuegos();
  iniciar_toques();
  iniciar_fede();
  iniciar_aero();
  iniciar_cielo();
}

export function iniciar() {
  if (!raiz.classList.contains("ny27")) return void iniciar_cuenta();
  estrenarLogo();
  iniciar_bienvenida();
}
