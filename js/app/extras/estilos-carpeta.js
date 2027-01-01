/* Carpetas a tu gusto (PC): dibujo y color, en estilo pixel y en estilo XP. */
import { idioma } from "../../core/util.js";
import { ICF, spr } from "../arte/sprites.js";

const t = (es, en) => (idioma() === "en" ? en : es);
/* id: [nombre, nombre en inglés, pixel de 8x8, trazo XP en 24x24] */
const D = {
  flor: ["Flor", "Flower", "...pp...|.pp..pp.|.ppyypp.|...yy...|.ppyypp.|.pp..pp.|...pp...|........", "M12 2a4 4 0 0 1 2 7 4 4 0 1 1 0 6 4 4 0 1 1-4 0 4 4 0 1 1 0-6 4 4 0 0 1 2-7z"],
  corazon: ["Corazón", "Heart", "........|.mm..mm.|mwmmmmmm|mmmmmmmm|.mmmmmm.|..mmmm..|...mm...|........", "M12 21C3 15 2 9 5 6s6-2 7 1c1-3 4-4 7-1s2 9-7 15z"],
  estrella: ["Estrella", "Star", "...yy...|...yy...|yyyyyyyy|.yyyyyy.|..yyyy..|.yyyyyy.|.yy..yy.|........", "M12 2l3 7h7l-6 4 3 8-7-5-7 5 3-8-6-4h7z"],
  mono: ["Moño", "Bow", "........|pp....pp|pppmmppp|ppppmmpp|pppmmppp|pp.pp.pp|..p..p..|........", "M12 10C8 4 2 4 2 9s6 7 10 3c4 4 10 2 10-3s-6-5-10 1zm-1 4l-4 7 4-1 1-5 1 5 4 1-4-7z"],
  mariposa: ["Mariposa", "Butterfly", "........|pp.kk.pp|ppp..ppp|pmpkkpmp|.ppkkpp.|.ypkkpy.|.yy..yy.|........", "M11 12C8 3 2 3 3 9c0 3 3 4 6 4-5 1-4 8 0 7 2-1 2-4 3-6 1 2 1 5 3 6 4 1 5-6 0-7 3 0 6-1 6-4 1-6-5-6-8 3z"],
  cuadro: ["Cuadro", "Picture", "yyyyyyyy|ywwwwwwy|ywwwmmwy|ywwwmmwy|ywpwwwwy|ypppwpwy|yppppppy|yyyyyyyy", "M2 3h20v18H2zm3 3v12h14V6zm1 11l4-6 3 4 2-2 3 4z"],
  gema: ["Gema", "Gem", "........|..wwww..|.wppppp.|wpppppmm|.ppppmm.|..ppmm..|...mm...|........", "M6 4h12l4 6-10 11L2 10z"],
  gato: ["Gatito", "Kitty", "w......w|ww....ww|wwwwwwww|wkwwwwkw|wwwppwww|wwwwwwww|.wwwwww.|........", "M4 3l5 4h6l5-4v11c0 10-16 10-16 0zm4 9v2h2v-2zm6 0v2h2v-2z"],
  luna: ["Luna", "Moon", "..yyy...|.yyy....|yyy.....|yyy...w.|yyy.....|.yyy..y.|..yyyyy.|........", "M15 2a10 10 0 1 0 7 15A9 9 0 0 1 15 2z"],
  nota: ["Nota", "Note", "...wwwww|...wwwww|...w...w|...w...w|.www.www|wwwwwwww|.ww..ww.|........", "M9 3h12v13a3 3 0 1 1-2-3V7h-8v12a3 3 0 1 1-2-3z"],
  rayo: ["Rayo", "Bolt", "....yyy.|...yyy..|..yyy...|.yyyyyy.|...yyy..|..yy....|.yy.....|........", "M14 2L4 14h7l-2 8 11-13h-7z"],
  hoja: ["Hoja", "Leaf", "......ww|...wwwww|..wwwkww|.wwwkwww|.wwkwww.|.wkwww..|.k......|k.......", "M21 3C8 3 3 10 6 18l-3 3 2 1 3-3c9 3 14-5 13-16z"],
};
/* lo relacionado con cada carpeta sale primero */
const TEMA = {
  decoracion: "flor mono mariposa cuadro gema corazon",
  musica: "nota estrella luna",
  fotos: "cuadro flor mariposa",
  favoritas: "corazon estrella gema",
  novedades: "estrella rayo",
  privacidad: "gato luna gema",
};
export const COLORES = ["#ff6fb5", "#a67cff", "#5b8def", "#3fc6a8", "#8bc34a", "#ffc83d", "#ff8a4c", "#ef5b6b"];

const pixel = (d) => {
  const g = D[d][2].split("|");
  return ICF.decoracion.map((fila, y) => {
    if (y < 4 || y > 11) return fila;
    const c = [...fila];
    for (let x = 3; x < 13; x++) c[x] = g[y - 4][x - 4] && g[y - 4][x - 4] !== "." ? g[y - 4][x - 4] : "h";
    return c.join("");
  });
};
const xp = (d, color) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${color}"/><stop offset="1" stop-color="${color}"/></linearGradient></defs><path d="M3 10q0-3 3-3h11l5 5h20q3 0 3 3v25q0 3-3 3H6q-3 0-3-3z" fill="${color}" stroke="#5a4a32"/><path d="M3 18q0-2 2-2h38q2 0 2 2v22q0 3-3 3H6q-3 0-3-3z" fill="url(#g)" stroke="#5a4a32"/>${d ? `<path transform="translate(13 18)" d="${D[d][3]}" fill="#fff" fill-rule="evenodd" stroke="#33415c" stroke-width="1.2"/>` : ""}</svg>`
  )}")`;

const originales = new Map();
export function aplicar(desk, est) {
  document.querySelectorAll("#desk .di, #taskbar .tk").forEach((n) => {
    const id = n.dataset.id,
      mia = id.startsWith("mia-"),
      look = est.look?.[id] || {};
    let svg = n.querySelector("svg");
    if (!originales.has(n)) originales.set(n, [svg?.outerHTML, n.style.getPropertyValue("--h")]);
    const [dibujo, h] = originales.get(n),
      color = look.c || h || "#5b8def",
      d = look.d || (mia ? "estrella" : "");
    n.style.setProperty("--h", color);
    const nuevo = d ? spr(pixel(d), n.classList.contains("tk") ? 2 : 4) : dibujo;
    if (nuevo) {
      if (svg) svg.outerHTML = nuevo;
      else n.insertAdjacentHTML("afterbegin", nuevo);
    }
    const sinXP = id === "pc"; /* esa carpeta no tiene icono propio en el kit XP */
    if (look.d || look.c || mia || sinXP)
      n.style.setProperty("--xpi", xp(look.d || (mia ? "estrella" : sinXP ? "cuadro" : ""), look.c || (mia || sinXP ? "#5b8def" : "#ffd75e")));
    else n.style.removeProperty("--xpi");
  });
}

/* ventana para elegir; devuelve el nodo */
export function selector(id, nombre, est, cambio, cerrar) {
  const el = (tag, clase, texto) => Object.assign(document.createElement(tag), { className: clase, textContent: texto || "" });
  const w = el("div", "cp-win");
  const boton = (texto, clic, clase = "cp-b") => {
    const b = el("button", clase, texto);
    b.type = "button";
    b.onclick = clic;
    return b;
  };
  const poner = (k, v) => {
    est.look ||= {};
    est.look[id] = { ...est.look[id], [k]: v };
    cambio();
  };
  const cab = el("div", "cp-cab");
  cab.append(el("strong", "cp-nombre", nombre), boton("×", cerrar));
  const dibujos = el("div", "cp-dibujos");
  const primero = (TEMA[id] || "").split(" ").filter(Boolean);
  [...new Set([...primero, ...Object.keys(D)])].forEach((d) => {
    const b = boton("", () => poner("d", d));
    b.innerHTML = spr(pixel(d), 3);
    b.append(el("span", "", t(D[d][0], D[d][1])));
    dibujos.append(b);
  });
  const colores = el("div", "cp-colores");
  COLORES.forEach((c) => {
    const b = boton("", () => poner("c", c), "cp-color");
    b.style.background = c;
    b.setAttribute("aria-label", "Color " + c);
    colores.append(b);
  });
  const pie = el("div", "cp-pie");
  pie.append(
    boton(t("Volver al original", "Restore original"), () => {
      delete est.look?.[id];
      cambio();
    })
  );
  w.append(cab, dibujos, colores, pie);
  w.style.setProperty("--h", est.look?.[id]?.c || "#a67cff");
  return w;
}
