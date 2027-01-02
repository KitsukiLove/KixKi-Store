/*
  Logo por estación: adornos distintos de día y de noche, y los dorados del fondo exclusivo 2027.
  Los colores de las letras están en css/base/logo-temporada.css.
*/

const F = {
  sol: ["...y...", ".y...y.", "..aaa..", "y.awa.y", "..aaa..", ".y...y.", "...y..."],
  luna: ["..yyy", ".yy..", "yy...", "yy...", ".yy..", "..yyy"],
  nube: ["...ww....", ".wwwww.w.", "wwwwwwwww", ".sssssss."],
  chispa: [".a.", "awa", ".a."],
  baston: [".aw.", "a..a", "...w", "...a", "...w", "...a"],
  campana: ["..y..", ".aaa.", ".awa.", ".aaa.", "aaaaa", "..y.."],
  copo: ["w.a.w", ".waw.", "aawaa", ".waw.", "w.a.w"],
  mariposa: ["aa...aa", "awa.awa", ".aakaa.", "ssaksss", ".s...s."],
  pajaro: ["a.....a", ".aa.aa.", "...a..."],
  hoja: ["...a", ".aaa", "aas.", "s..."],
  murci: ["a.....a", "aa.a.aa", "aaaaaaa", "a.awa.a"],
  arana: ["..w..", "..w..", "a.a.a", ".aaa.", "awawa", ".aaa.", "a.a.a"],
  vela: ["..y..", ".yay.", "..a..", ".www.", ".www.", ".www.", ".wws."],
  corazon: [".a.a.", "awaaa", "aaaaa", ".aas.", "..s.."],
  corona: ["y.y.y", "yayay", "yyyyy"],
  estallido: ["a..a..a", ".a.a.a.", "..aaa..", "aaawaaa", "..aaa..", ".a.a.a.", "a..a..a"],
  confeti: ["a...y", "..w..", ".y..a", "a.a..", "...y."],
};

/* sitios: 0 esquina izquierda (sol o luna), 1 arriba al centro, 2 derecha, 3 y 4 a los lados de «Store» */
const SITIOS = [[-8, -5, 0.9], [21.5, -6.6, 0.75], [54, 1, 0.85], [0.5, 16.8, 0.75], [48, 16.4, 0.75]];
const EXTRA = [[-6.5, 10], [17, -4], [45, -6.5], [55.5, 16], [10, -6.4], [30.5, -5], [-5, 19], [52.5, -6]];

/* [sprite, color, movimiento] para los sitios 1 a 4; los de noche añaden puntos de luz */
const DIA = {
  navidad: [["campana", "r", "mece"], ["nube", "w", "vuela"], ["baston", "r", "mece"], ["baston", "m", "mece"]],
  invierno: [["nube", "w", "vuela"], ["copo", "b", "vuela"], ["copo", "b", "vuela"], ["copo", "l", "vuela"]],
  primavera: [["mariposa", "p", "vuela"], ["nube", "w", "vuela"], ["mariposa", "y", "vuela"], ["mariposa", "b", "vuela"]],
  valle: [["pajaro", "l", "vuela"], ["nube", "w", "vuela"], ["mariposa", "o", "vuela"], ["mariposa", "p", "vuela"]],
  verano: [["pajaro", "b", "vuela"], ["nube", "w", "vuela"], ["mariposa", "o", "vuela"], ["pajaro", "b", "vuela"]],
  otono: [["nube", "w", "vuela"], ["hoja", "o", "cae"], ["hoja", "r", "cae"], ["hoja", "y", "cae"]],
  halloween: [["arana", "l", "mece"], ["nube", "w", "vuela"], ["hoja", "o", "cae"], ["arana", "o", "mece"]],
  anonuevo: [["confeti", "p", "cae"], ["confeti", "b", "cae"], ["confeti", "m", "cae"], ["confeti", "l", "cae"]],
  reyes: [["corona", "r", "vuela"], ["nube", "w", "vuela"], ["confeti", "b", "cae"], ["confeti", "l", "cae"]],
  amor: [["corazon", "r", "vuela"], ["nube", "w", "vuela"], ["corazon", "p", "vuela"], ["corazon", "r", "vuela"]],
  muertos: [["mariposa", "o", "vuela"], ["mariposa", "o", "vuela"], ["mariposa", "y", "vuela"], ["mariposa", "o", "vuela"]],
};
const NOCHE = {
  navidad: { piezas: [["chispa", "y", "titila"], ["copo", "w", "vuela"], ["campana", "y", "mece"], ["campana", "y", "mece"]], luz: "#ffd45e" },
  invierno: { piezas: [["copo", "w", "vuela"], ["copo", "b", "vuela"], ["copo", "w", "cae"], ["copo", "b", "cae"]], luz: "#e6f6ff" },
  primavera: { piezas: [["chispa", "p", "titila"], ["mariposa", "l", "vuela"], ["chispa", "m", "titila"], ["chispa", "p", "titila"]], luz: "#c8ff7a" },
  valle: { piezas: [["chispa", "y", "titila"], ["chispa", "m", "titila"], ["chispa", "y", "titila"], ["chispa", "m", "titila"]], luz: "#c8ff7a" },
  verano: { piezas: [["estallido", "y", "titila"], ["estallido", "m", "titila"], ["chispa", "o", "titila"], ["chispa", "b", "titila"]], luz: "#ffe27a" },
  otono: { piezas: [["chispa", "o", "titila"], ["hoja", "o", "cae"], ["vela", "o", "titila"], ["vela", "o", "titila"]], luz: "#ffb13d" },
  halloween: { piezas: [["murci", "l", "vuela"], ["murci", "o", "vuela"], ["vela", "o", "titila"], ["vela", "o", "titila"]], luz: "#ff9b2f" },
  anonuevo: { piezas: [["estallido", "y", "titila"], ["estallido", "p", "titila"], ["estallido", "m", "titila"], ["estallido", "b", "titila"]], luz: "#ffd45e" },
  reyes: { piezas: [["estallido", "y", "titila"], ["chispa", "y", "titila"], ["corona", "y", "vuela"], ["corona", "y", "vuela"]], luz: "#fff4c2" },
  amor: { piezas: [["corazon", "p", "titila"], ["corazon", "r", "vuela"], ["corazon", "r", "titila"], ["corazon", "p", "titila"]], luz: "#ff9fd0" },
  muertos: { piezas: [["mariposa", "o", "vuela"], ["mariposa", "y", "vuela"], ["vela", "o", "titila"], ["vela", "o", "titila"]], luz: "#ff9b2f" },
};

export function diaNoche(k, pieza) {
  const dia = DIA[k], noche = NOCHE[k];
  if (!dia) return "";
  const poner = (nombre, color, i, mov, borde) => {
    const [x, y, e] = SITIOS[i];
    const p = (dx, dy) => pieza(F[nombre], x + dx, y + dy, color, e);
    const contorno = borde
      ? `<g class="ol">${p(-0.35, 0)}${p(0.35, 0)}${p(0, -0.35)}${p(0, 0.35)}</g>`
      : "";
    return `<g class="${mov}" style="animation-delay:-${i * 0.7}s">${contorno}${p(0, 0)}</g>`;
  };
  const luces = EXTRA.map(
    ([x, y], i) =>
      `<rect class="titila" style="animation-delay:-${i * 0.37}s" fill="${noche.luz}" x="${x}" y="${y}" width=".8" height=".8"/>`
  ).join("");
  return (
    `<g class="dia">${poner("sol", "o", 0, "late", true)}${dia.map(([n, c, m], i) => poner(n, c, i + 1, m, true)).join("")}</g>` +
    `<g class="noche">${poner("luna", "y", 0, "late")}${noche.piezas.map(([n, c, m], i) => poner(n, c, i + 1, m)).join("")}${luces}</g>`
  );
}

/* fondo exclusivo 2027: todo amarillo, sin versión de día */
export function dorados(pieza) {
  const p = (nombre, x, y, e, mov, i) =>
    `<g class="${mov}" style="animation-delay:-${i * 0.5}s">${pieza(F[nombre], x, y, "y", e)}</g>`;
  return (
    p("luna", -8, -5, 0.9, "late", 0) +
    p("estallido", 21.5, -7, 0.8, "titila", 1) +
    p("estallido", 54, 1, 0.9, "titila", 2) +
    p("chispa", 1, 18, 1, "titila", 3) +
    p("chispa", 49, 17, 1, "titila", 4) +
    EXTRA.map(([x, y], i) => p("chispa", x, y, 0.45, "titila", i)).join("")
  );
}
