/*
  2026.exe · el archivo corrupto. Se dibuja por código (40×36 px) para tener varios gestos con un solo molde:
  "a" boca cerrada · "b" boca abierta · "golpe" aturdido.
*/

const ANCHO = 40,
  ALTO = 36;
const TINTA = {
  k: "#150c26",
  p: "#e4ddf2",
  q: "#a99cc8",
  r: "#e0344a",
  x: "#8f1730",
  y: "#ffd45e",
  m: "#ff3fa4",
  c: "#3fe8ff",
  d: "#3a1450",
  w: "#ffffff",
  g: "#6d5a9e",
};
const NUMEROS = {
  2: ["###", "..#", "###", "#..", "###"],
  0: ["###", "#.#", "#.#", "#.#", "###"],
  6: ["###", "#..", "###", "#.#", "###"],
};

function molde(gesto) {
  const g = Array.from({ length: ALTO }, () => Array(ANCHO).fill("."));
  const p = (x, y, c) => {
    if (x >= 0 && x < ANCHO && y >= 0 && y < ALTO) g[y][x] = c;
  };
  const caja = (x, y, w, h, c) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) p(x + i, y + j, c);
  };
  const trazo = (puntos, c, grosor) => puntos.forEach(([x, y]) => caja(x, y, grosor, grosor, c));

  /* brazos de datos con garras (detrás de la hoja) */
  const brazo = [
    [8, 19],
    [6, 20],
    [5, 21],
    [4, 23],
    [3, 25],
  ];
  for (const espejo of [false, true]) {
    const pts = brazo.map(([x, y]) => [espejo ? ANCHO - 2 - x : x, y]);
    pts.forEach(([x, y]) => caja(x - 1, y - 1, 4, 4, "k"));
    trazo(pts, "g", 2);
    const bx = espejo ? 35 : 1;
    caja(bx, 26, 4, 3, "k");
    for (const dx of [0, 2, 4]) {
      caja(bx + dx - (espejo ? 0 : 1), 28, 2, 3, "k");
      p(bx + dx - (espejo ? 0 : 1), 29, "y");
    }
  }

  /* patas */
  for (const x of [12, 24]) {
    caja(x, 31, 5, 4, "k");
    caja(x + 1, 31, 3, 3, "g");
  }

  /* la hoja: un archivo con la esquina doblada */
  caja(8, 2, 24, 30, "k");
  caja(9, 3, 22, 28, "p");
  caja(27, 3, 4, 28, "q");
  for (let i = 0; i < 6; i++) {
    caja(26 + i, 2, 1, i + 1, ".");
    p(25 + i, 2 + i, "k");
  }
  caja(25, 3, 1, 5, "k");
  caja(26, 4, 1, 3, "q");
  caja(27, 5, 1, 2, "q");
  caja(26, 7, 5, 1, "k");

  /* barra de título rota */
  caja(9, 3, 16, 4, "r");
  caja(9, 6, 16, 1, "x");
  for (const x of [11, 14, 17]) caja(x, 4, 2, 2, x === 17 ? "y" : "w");

  /* cejas y ojos */
  trazo(
    [
      [11, 9],
      [12, 9],
      [13, 10],
      [14, 10],
      [15, 11],
      [16, 11],
    ],
    "k",
    1
  );
  trazo(
    [
      [28, 9],
      [27, 9],
      [26, 10],
      [25, 10],
      [24, 11],
      [23, 11],
    ],
    "k",
    1
  );
  if (gesto === "golpe") {
    for (const x of [12, 23])
      trazo(
        [
          [x, 12],
          [x + 1, 13],
          [x + 2, 14],
          [x + 3, 14],
          [x + 1, 15],
          [x, 16],
        ],
        "k",
        1
      );
  } else {
    caja(11, 12, 7, 6, "k");
    caja(12, 13, 5, 4, "r");
    caja(13, 13, 3, 3, "y");
    p(14, 14, "k");
    p(14, 15, "k");
    p(12, 13, "w");
    /* el otro ojo se quedó sin imagen */
    trazo(
      [
        [23, 12],
        [24, 13],
        [25, 14],
        [26, 15],
        [27, 16],
      ],
      "k",
      2
    );
    trazo(
      [
        [27, 12],
        [26, 13],
        [24, 15],
        [23, 16],
      ],
      "k",
      2
    );
    p(25, 14, "r");
  }

  /* boca dentada */
  const alta = gesto === "b" ? 6 : gesto === "golpe" ? 3 : 4;
  const y0 = 19;
  caja(12, y0, 16, alta, "d");
  caja(11, y0 - 1, 18, 1, "k");
  caja(11, y0 + alta, 18, 1, "k");
  caja(11, y0, 1, alta, "k");
  caja(28, y0, 1, alta, "k");
  for (let x = 12; x < 28; x += 4) {
    caja(x, y0, 3, 1, "w");
    p(x + 1, y0 + 1, "w");
    caja(x + 2, y0 + alta - 1, 2, 1, "w");
  }
  if (alta > 5) caja(16, y0 + alta - 3, 8, 2, "m");

  /* «2026» en la panza */
  [..."2026"].forEach((n, i) =>
    NUMEROS[n].forEach((fila, y) =>
      [...fila].forEach((v, x) => v === "#" && p(12 + i * 4 + x, 25 + y + (alta > 5 ? 1 : 0), "x"))
    )
  );

  /* corrupción: filas corridas y píxeles sueltos */
  const correr = (y, n) => {
    const fila = g[y].slice();
    for (let x = 0; x < ANCHO; x++) g[y][x] = fila[x - n] || ".";
  };
  correr(8, 2);
  correr(18, -2);
  correr(30, 3);
  for (const [x, y, c, w] of [
    [6, 8, "c", 3],
    [32, 8, "m", 3],
    [5, 18, "m", 2],
    [31, 18, "c", 4],
    [33, 30, "c", 2],
    [4, 4, "m", 2],
    [2, 13, "c", 2],
    [35, 6, "c", 2],
    [37, 16, "m", 2],
    [20, 0, "m", 3],
  ])
    caja(x, y, w, 1, c);
  return g;
}

export function monstruo(gesto = "a") {
  const trazos = {};
  molde(gesto).forEach((fila, y) => {
    let x = 0;
    while (x < fila.length) {
      const c = fila[x];
      if (c === ".") {
        x++;
        continue;
      }
      let x2 = x + 1;
      while (x2 < fila.length && fila[x2] === c) x2++;
      (trazos[c] = trazos[c] || []).push(`M${x} ${y}h${x2 - x}v1h-${x2 - x}z`);
      x = x2;
    }
  });
  const dibujo = Object.entries(trazos)
    .map(([c, d]) => `<path fill="${TINTA[c]}" d="${d.join("")}"/>`)
    .join("");
  return `<svg class="v26-m m-${gesto}" viewBox="0 0 ${ANCHO} ${ALTO}" shape-rendering="crispEdges" aria-hidden="true">${dibujo}</svg>`;
}

/* los tres gestos apilados: se cambia con data-g */
export const cuerpo = () => monstruo("a") + monstruo("b") + monstruo("golpe");
