/* Año Nuevo · trajes en píxeles, dibujados sobre los sprites (una letra = un píxel; «.» = nada). */
const COLOR = {
  P: "#6d2fd6", Q: "#45188f", G: "#ffd45e", g: "#c98f1c", R: "#ff5fb0", W: "#fffdf2",
  N: "#17121f", J: "#242a63", K: "#4650a3", B: "#ffffff", r: "#e0245e", d: "#8f1238",
};

/* dy = fila del sprite donde empieza el dibujo (negativo: sobresale por arriba, para los gorros) */
function traje(ancho, alto, dy, filas) {
  const rects = [];
  filas.forEach((fila, j) => {
    for (let x = 0, fin; x < fila.length; x = fin) {
      fin = x + 1;
      while (fila[fin] === fila[x]) fin++;
      if (fila[x] === ".") continue;
      const brilla = fila[x] === "W" ? ' class="ny-brillo"' : "";
      rects.push(`<path${brilla} fill="${COLOR[fila[x]]}" d="M${x} ${j + dy}h${fin - x}v1h-${fin - x}z"/>`);
    }
  });
  return `<svg class="ny-traje" viewBox="0 0 ${ancho} ${alto}" shape-rendering="crispEdges">${rects.join("")}</svg>`;
}

/* Kixki: gorrito de fiesta y capa de lentejuelas; la bufanda y la estrella quedan a la vista */
export const TRAJE_KX = traje(20, 15, -3, [
  "............W.......",
  "............G.......",
  "...........RRR......",
  "...........GGG......",
  "..........RRRRR.....",
  "..........GGGGG.....",
  "....................",
  "....................",
  "....................",
  "....................",
  "..gGGGGGGGg.........",
  ".gPPPPPWPPPg........",
  ".PPWPPPPPPP.........",
  ".PPPPPPPPWP.........",
  "..QQQWQQQQQ.........",
  "..G.G.G.G.G.........",
]);

/* Ovejita: chistera con banda dorada, frac con cola, camisa, flor y moño */
export const TRAJE_OV = traje(18, 11, -4, [
  "............NNNNN.",
  "............NKNNN.",
  "............NKNNN.",
  "............GGGGG.",
  "..........NNNNNNNN",
  "..................",
  "..................",
  "..................",
  "..KKKKKKKK........",
  ".KJJJJJJJRJB......",
  "KJJJJJJJJJJBB.....",
  ".JJJJJJJJGJBrdr...",
  "JJ.JJJJJJJJJ......",
  "J.................",
]);
