/* Decorado de Año Nuevo en píxeles: cielo, montañas, ciudad con río y puente, luces vivas y terraza.
   Mismo lenguaje que Kixki y Ovejita: píxeles grandes, colores planos y contornos oscuros; sin
   degradados ni transparencias. La terraza usa EXACTAMENTE el tamaño de píxel de las ovejas y la
   ciudad uno algo menor, para que se vea lejos. */
const R = Math.random;
const entre = (a, b) => a + R() * (b - a);
const azar = (lista) => lista[(R() * lista.length) | 0];
const LUCES = ["#ffd45e", "#ffd45e", "#ffd45e", "#7ee8fa", "#ff8fc7"];
const TINTA = "#160f38";

/* lo que mide en pantalla un píxel de las ovejas (en escritorio van escaladas ×1.5) */
export const pixel = () => (matchMedia("(min-width:900px) and (min-height:560px)").matches ? 9 : 6);

export const caja = (g, color, x, y, w, h) => {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
/* lienzo de «celdas» que se agranda en múltiplos exactos: cada celda mide u píxeles en pantalla */
export function lienzo(cv, W, H, u) {
  cv.width = Math.ceil(W / u);
  cv.height = Math.ceil(H / u);
  cv.style.width = `${cv.width * u}px`;
  cv.style.height = `${cv.height * u}px`;
  cv.style.imageRendering = "pixelated";
  return cv.getContext("2d");
}
const disco = (g, color, cx, cy, r) => {
  for (let y = -r; y <= r; y++) {
    const m = Math.round(Math.sqrt(r * r - y * y + r * 0.8));
    caja(g, color, cx - m, cy + y, m * 2 + 1, 1);
  }
};
const dibujo = (g, filas, colores, x, y) =>
  filas.forEach((fila, j) => {
    for (let i = 0; i < fila.length; i++)
      if (fila[i] !== ".") caja(g, colores[fila[i]], x + i, y + j, 1, 1);
  });

const NUBE = [".....cc.....", "...cccccc...", "..cccccccc..", "cccccccccccc", ".pppppppppp."];

function cielo(g, m) {
  const { w, h, hy, luna } = m;
  /* franjas planas, con una sola fila a cuadritos entre una y otra */
  const franjas = [
    ["#100c30", 0], ["#1c1550", 0.14], ["#2e1e66", 0.26], ["#4a2a7a", 0.35],
    ["#74388a", 0.42], ["#a84a8c", 0.47], ["#d96a90", 0.505],
  ];
  franjas.forEach(([color, desde], n) => {
    const y = Math.round(h * desde);
    caja(g, color, 0, y, w, h - y);
    if (n) for (let x = 0; x < w; x += 2) {
      caja(g, color, x, y - 1, 1, 1);
      caja(g, franjas[n - 1][0], x + 1, y, 1, 1);
    }
  });
  for (let i = 0; i < w * 0.7; i++)
    caja(g, azar(["#fffaf0", "#b9a6ef", "#8a6cc0"]), R() * w, R() ** 1.5 * hy * 0.75, 1, 1);
  const { x, y, r } = luna;
  disco(g, "#e8c98a", x, y, r);
  disco(g, "#fff4d6", x - 1, y - 1, r - 1);
  for (const [dx, dy] of [[-0.45, -0.3], [0.2, 0.1], [-0.2, 0.45]])
    caja(g, "#e8d5b0", x + dx * r, y + dy * r, 2, 2);
  for (const [fx, fy] of [[0.08, 0.62], [0.34, 0.74], [0.66, 0.6], [0.92, 0.72]])
    dibujo(g, NUBE, { c: "#5d3580", p: "#b0588c" }, Math.round(w * fx - 6 + entre(-4, 4)), Math.round(hy * fy));
}

function montanas(g, m) {
  const { w, h, hy } = m;
  for (const [alto, color, borde] of [[0.1, "#74407f", "#b46a9c"], [0.055, "#553572", "#74407f"]]) {
    const tope = Math.round(h * alto);
    let n = R() * tope;
    let dir = 1;
    for (let x = 0; x < w; x += 3) {
      if (n >= tope || R() < 0.12) dir = -1;
      if (n <= 2) dir = 1;
      n += dir;
      const y = hy - Math.round(n);
      caja(g, color, x, y, 3, hy + h * 0.1 - y);
      caja(g, borde, x, y, 3, 1);
    }
  }
}

/* un edificio plano: contorno, azotea clara, sombra a un lado y ventanas en rejilla; devuelve el tope */
function edificio(g, x, base, ancho, alto, tono, luces) {
  x = Math.round(x);
  ancho = Math.round(ancho);
  const y = Math.round(base - alto);
  caja(g, TINTA, x - 1, y - 1, ancho + 2, alto + 1);
  caja(g, tono.frente, x, y, ancho, alto);
  caja(g, tono.lado, x + ancho - 2, y, 2, alto);
  caja(g, tono.techo, x, y, ancho, 1);
  for (let j = y + 2; j < base - 2; j += 3)
    for (let i = x + 1; i < x + ancho - 3; i += 3)
      caja(g, R() < luces ? azar(LUCES) : tono.lado, i, j, 1, 2);
  return y;
}

function ciudad(g, m) {
  const { w, h, hy, rio, puente, torre, noria } = m;
  /* fila lejana, de un solo color */
  for (let x = -2; x < w; ) {
    const ancho = Math.round(entre(4, 8));
    const alto = Math.round(rio.y - hy + entre(-1, h * 0.06));
    caja(g, "#4b2f6e", x, rio.y - alto, ancho, alto);
    caja(g, "#8a5a9c", x, rio.y - alto, ancho, 1);
    for (let j = rio.y - alto + 2; j < rio.y - 2; j += 3)
      for (let i = x + 1; i < x + ancho - 1; i += 2) if (R() < 0.12) caja(g, "#ffd45e", i, j, 1, 1);
    x += ancho + 1;
  }
  /* torre central con antena */
  const azul = { frente: "#35235f", lado: "#241a4e", techo: "#cbb8ff" };
  const t = torre.ancho;
  let y = edificio(g, torre.x - t, rio.y, t * 2 + 1, torre.alto * 0.6, azul, 0.5);
  y = edificio(g, torre.x - t + 2, y, t * 2 - 3, torre.alto * 0.27, azul, 0.6);
  y = edificio(g, torre.x - 2, y, 5, torre.alto * 0.13, azul, 0.8);
  caja(g, "#cbb8ff", torre.x, torre.punta, 1, y - torre.punta);
  /* soporte de la rueda de la fortuna (la rueda gira en la capa viva) */
  for (let j = 0; j <= rio.y - noria.y; j++)
    for (const lado of [-1, 1]) caja(g, "#8a6cc0", noria.x + lado * j * 0.5, noria.y + j, 1, 1);
  /* río */
  caja(g, "#2b2a6c", 0, rio.y, w, rio.h);
  caja(g, "#1c1c54", 0, rio.y + rio.h * 0.55, w, rio.h * 0.45);
  caja(g, "#8a5a9c", 0, rio.y, w, 1);
  for (let i = 0; i < w / 3; i++)
    caja(g, azar(["#ffd45e", "#ff8fc7", "#7ee8fa"]), R() * w, rio.y + 2 + R() * (rio.h - 3), 2, 1);
  for (let j = 2; j < rio.h; j += 2) caja(g, "#cbb8ff", torre.x - 1 + (j % 4 ? 1 : -1), rio.y + j, 3, 1);
  /* puente colgante */
  caja(g, TINTA, puente.x, puente.y, puente.w, 2);
  caja(g, "#cbb8ff", puente.x, puente.y, puente.w, 1);
  const pilar = [puente.x + Math.round(puente.w * 0.25), puente.x + Math.round(puente.w * 0.75)];
  for (const px of pilar) caja(g, "#8a6cc0", px - 1, puente.y - puente.alto, 2, puente.alto + rio.h * 0.4);
  for (let x = 0; x <= puente.w; x++) {
    const px = puente.x + x;
    const d = Math.min(...pilar.map((q) => Math.abs(px - q))) / (puente.w * 0.25);
    caja(g, "#8a6cc0", px, puente.y - puente.alto + Math.min(1, d) ** 0.7 * puente.alto, 1, 1);
    if (x % 5 === 0) caja(g, "#ffd45e", px, puente.y - 1, 1, 1);
  }
  /* barrio cercano: azoteas cada vez más grandes */
  const desde = rio.y + rio.h;
  caja(g, "#0f0a2a", 0, desde, w, h - desde);
  const tonos = [
    { frente: "#4a2f7a", lado: "#35235f", techo: "#a78ee8" },
    { frente: "#5b3a80", lado: "#432a63", techo: "#d98ab8" },
    { frente: "#33307a", lado: "#25235c", techo: "#7f8fe0" },
  ];
  for (let fila = 0, base = desde + 9; base < h * 0.95; fila++, base += 11 + fila * 2) {
    for (let x = entre(-10, 0), n = fila; x < w; n++) {
      const ancho = Math.round(entre(10 + fila, 17 + fila * 3));
      const alto = Math.round(entre(8 + fila, 14 + fila * 3));
      const top = edificio(g, x, base, ancho, alto, tonos[n % 3], 0.28);
      const cosa = R();
      if (cosa < 0.18) dibujo(g, ["ccccc", "aaaaa", "aaaaa", ".k.k."], { a: "#a0607e", c: "#d98ab8", k: TINTA }, Math.round(x) + 2, top - 4);
      else if (cosa < 0.3) dibujo(g, ["r", "a", "a", "a", "a"], { r: "#ff5fb0", a: "#a78ee8" }, Math.round(x + ancho / 2), top - 5);
      else if (cosa < 0.38 && ancho > 12) {
        const color = azar(["#ff5fb0", "#7ee8fa", "#8dffa8"]);
        caja(g, TINTA, x + 2, top - 5, ancho - 4, 5);
        for (let i = 4; i < ancho - 4; i += 3) caja(g, color, x + i, top - 4, 2, 2);
      }
      x += ancho + 2;
    }
  }
}

const HOJAS = [
  "....kkkk....",
  "..kkvvvvkk..",
  ".kvllvvvvvk.",
  "kvllvvvvvvvk",
  "kvlvvvvvvvvk",
  ".kvvvvvvvvk.",
  "..kkvvvvkk..",
  "kkkkkkkkkkkk",
  "kbbbbbbbbbbk",
  ".kkkkkkkkkk.",
  "..kaaaaaak..",
  "..kaaaaaak..",
  "...kkkkkk...",
];

/* terraza en lo alto de nuestra torre, con el mismo píxel que las ovejas */
function terraza(g, w, h, pies) {
  const piso = pies - 3;
  const riel = pies - 11;
  /* suelo de tablas */
  caja(g, "#4a3578", 0, piso, w, h - piso);
  caja(g, "#a78ee8", 0, piso, w, 1);
  for (let y = piso + 4, n = 0; y < h; y += 4, n++) {
    caja(g, "#35235f", 0, y, w, 1);
    for (let x = (n % 2) * 9 + 4; x < w; x += 18) caja(g, "#35235f", x, y - 3, 1, 3);
  }
  /* barandal: balaustres y pasamanos con contorno */
  for (let x = 2; x < w; x += 6) {
    caja(g, TINTA, x - 1, riel + 2, 4, piso - riel - 2);
    caja(g, "#8a6cc0", x, riel + 2, 1, piso - riel - 2);
    caja(g, "#6a4ea8", x + 1, riel + 2, 1, piso - riel - 2);
  }
  caja(g, TINTA, 0, riel - 1, w, 4);
  caja(g, "#cbb8ff", 0, riel, w, 1);
  caja(g, "#8a6cc0", 0, riel + 1, w, 1);
  /* guirnalda de focos, arriba del todo para no tapar el título */
  const n = Math.max(5, Math.round(w / 14));
  const cuelga = (x) => {
    const p = ((x / w) * 3) % 1;
    return 1 + Math.round(4 * p * (1 - p) * 2);
  };
  for (let x = 0; x < w; x++) caja(g, "#6a4ea8", x, cuelga(x), 1, 1);
  for (let i = 0; i < n; i++) {
    const x = Math.round((w * (i + 0.5)) / n);
    const color = ["#ffd45e", "#ff8fc7", "#7ee8fa"][i % 3];
    caja(g, TINTA, x, cuelga(x) + 1, 1, 1);
    caja(g, color, x - 1, cuelga(x) + 2, 3, 2);
    caja(g, color, x, cuelga(x) + 4, 1, 1);
    caja(g, "#fffaf0", x - 1, cuelga(x) + 2, 1, 1);
  }
  /* macetas en las esquinas */
  const colores = { k: TINTA, v: "#3f9c76", l: "#8ee0b0", b: "#f59a86", a: "#d9706a" };
  for (const x of [1, w - 12]) dibujo(g, HOJAS, colores, x, pies - 10);
}

/* todo lo que se mueve: estrellas que titilan, noria, baliza, coches, río y avión */
function vida(g, m) {
  const { w, h, hy, rio, puente, torre, noria } = m;
  const estrellas = Array.from({ length: Math.round(w / 9) }, () => [R() * w, R() * hy * 0.6, R() * 6]);
  const coches = Array.from({ length: Math.round(w / 16) }, (_, i) => ({ x: R() * w, v: entre(2, 5) * (i % 2 ? 1 : -1) }));
  return (t) => {
    const s = t / 1000;
    g.clearRect(0, 0, w, h);
    for (const [x, y, fase] of estrellas)
      if (Math.sin(s * 2.2 + fase * 3) > 0.75) {
        const px = Math.round(x);
        const py = Math.round(y);
        caja(g, "#b9a6ef", px - 1, py, 3, 1);
        caja(g, "#b9a6ef", px, py - 1, 1, 3);
        caja(g, "#fffaf0", px, py, 1, 1);
      }
    const { x, y, r } = noria;
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * 6.283;
      caja(g, "#8a6cc0", x + Math.cos(a) * r, y + Math.sin(a) * r, 1, 1);
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283 + s / 4;
      for (let k = 2; k < r; k++) caja(g, "#6a4ea8", x + Math.cos(a) * k, y + Math.sin(a) * k, 1, 1);
      const cx = Math.round(x + Math.cos(a) * r);
      const cy = Math.round(y + Math.sin(a) * r);
      caja(g, TINTA, cx - 2, cy - 2, 4, 4);
      caja(g, ["#ff5fb0", "#ffd45e", "#7ee8fa", "#8dffa8"][i % 4], cx - 1, cy - 1, 2, 2);
    }
    if (Math.sin(s * 3) > 0) caja(g, "#ff5fb0", torre.x - 1, torre.punta - 2, 3, 3);
    for (const c of coches) {
      const cx = (((c.x + c.v * s) % w) + w) % w;
      caja(g, c.v > 0 ? "#fffaf0" : "#ff5d6e", cx, puente.y - 1, 2, 1);
    }
    for (let i = 0; i < w / 6; i++)
      if ((i * 7 + Math.floor(s * 3)) % 11 < 3)
        caja(g, "#cbb8ff", (i * 37) % w, rio.y + 2 + ((i * 13) % (rio.h - 3)), 3, 1);
    const avion = Math.round(((s * 7) % (w + 60)) - 30);
    caja(g, "#cbb8ff", avion, h * 0.3, 3, 1);
    caja(g, Math.sin(s * 8) > 0 ? "#ff5d6e" : "#8dffa8", avion - 1, h * 0.3, 1, 1);
  };
}

/* lienzos: [cielo, lejos, medio, vivo, frente]. Devuelve la función que anima las luces. */
export function pintar(lienzos, W, H) {
  const u = pixel();
  const c = Math.round((u * 2) / 3); /* la ciudad, un paso más fina: está lejos */
  const [gc, gl, gm, gv] = lienzos.slice(0, 4).map((k) => lienzo(k, W + 40, H, c));
  const gf = lienzo(lienzos[4], W + 40, H, u);
  const w = lienzos[0].width;
  const h = lienzos[0].height;
  const ancha = W > H;
  const hy = Math.round(h * 0.52);
  const rio = { y: Math.round(h * 0.6), h: Math.max(8, Math.round(h * 0.055)) };
  const alto = h * 0.25;
  const torre = {
    x: Math.round(w / 2),
    ancho: Math.max(4, Math.round(Math.min(w, h) * 0.04)),
    alto,
    punta: Math.round(rio.y - alto - h * 0.05),
  };
  const r = Math.max(8, Math.round(Math.min(w, h) * 0.07));
  const noria = { x: Math.round(w * (ancha ? 0.24 : 0.2)), r, y: rio.y - r - 4 };
  const puente = { x: Math.round(w * 0.58), w: Math.round(w * 0.5), y: rio.y + Math.round(rio.h * 0.4), alto: Math.round(h * 0.055) };
  const luna = {
    x: Math.round(w * (ancha ? 0.85 : 0.8)),
    y: Math.round(h * (ancha ? 0.2 : 0.4)),
    r: Math.max(5, Math.round(Math.min(w, h) * 0.06)),
  };
  const m = { w, h, hy, rio, torre, noria, puente, luna };
  cielo(gc, m);
  montanas(gl, m);
  ciudad(gm, m);
  /* los pies de las ovejas quedan a 6 % del borde (más un píxel suyo) */
  terraza(gf, lienzos[4].width, lienzos[4].height, Math.round((H * 0.94 - u) / u));
  return vida(gv, m);
}
