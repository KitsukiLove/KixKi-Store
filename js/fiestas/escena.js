/* Decorado de Año Nuevo en «pixel 3D»: dibujado en 2D, con caras de frente, costado y techo.
   Pocas formas y colores planos, como los fondos de la portada. Todo usa el píxel de las ovejas.
   El fondo puede ser "ciudad" o "campo": cambia FONDO, o prueba con ?anonuevo&fondo=campo. */
const FONDO = "ciudad";
const R = Math.random;
const entre = (a, b) => a + R() * (b - a);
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

/* suelo de baldosas en perspectiva: las juntas se van al punto de fuga (cx, horizonte).
   `lados(y)` devuelve [desde, hasta] de cada fila. */
export function suelo(g, { y0, y1, cx, horizonte, lados, colores, ancho = 12, alto = 6 }) {
  const a = (y1 - horizonte) / ancho;
  const medio = (y0 + y1) / 2 - horizonte;
  const b = (medio * medio) / alto;
  for (let y = y0; y < y1; y++) {
    const d = y + 0.5 - horizonte;
    const fila = Math.floor(b / d);
    const [desde, hasta] = lados(y);
    for (let x = Math.round(desde); x < hasta; x++) {
      const col = Math.floor(((x + 0.5 - cx) / d) * a);
      caja(g, colores[(((col + fila) % 2) + 2) % 2], x, y, 1, 1);
    }
  }
}

/* bloque en 3D: frente, costado (el que mira al centro) y techo, con contorno.
   (x, y) = esquina de arriba del frente; (dx, dy) = hacia dónde se va el fondo del bloque */
function bloque(g, x, y, w, base, dx, dy, tono) {
  x = Math.round(x);
  y = Math.round(y);
  w = Math.round(w);
  dx = Math.round(dx);
  dy = Math.round(dy);
  const n = Math.abs(dx);
  const alza = (i) => Math.round((dy * (i + 1)) / n);
  const costado = (i) => (dx > 0 ? x + w + i : x - 1 - i);
  const caras = (ox, oy, techo, lado, frente) => {
    for (let k = 1; k <= dy; k++) caja(g, techo, x + Math.round((dx * k) / dy) + ox, y - k + oy, w, 1);
    for (let i = 0; i < n; i++) caja(g, lado, costado(i) + ox, y - alza(i) + oy, 1, base - y + alza(i));
    caja(g, frente, x + ox, y + oy, w, base - y);
  };
  for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) caras(ox, oy, TINTA, TINTA, TINTA);
  caras(0, 0, tono.techo, tono.lado, tono.frente);
  caja(g, tono.borde, x, y, w, 1);
  return { costado, alza, n };
}

const estrella = (g, x, y, color) => {
  caja(g, color, x - 1, y, 3, 1);
  caja(g, color, x, y - 1, 1, 3);
};

function cielo(g, m) {
  const { w, h, luna } = m;
  /* franjas planas, como el cielo de noche de la portada */
  for (const [color, desde] of [["#130b30", 0], ["#1b1143", 0.26], ["#261858", 0.4], ["#34236e", 0.5]])
    caja(g, color, 0, h * desde, w, h);
  for (let i = 0; i < w / 3; i++)
    caja(g, i % 3 ? "#7a66b8" : "#fff4d6", R() * w, R() * h * 0.46, 1, 1);
  /* luna en cuarto, como la de la portada */
  const { x, y, r } = luna;
  for (let j = -r; j <= r; j++) {
    const m1 = Math.round(Math.sqrt(r * r - j * j));
    for (let i = -m1; i <= m1; i++)
      if ((i - r * 0.55) ** 2 + (j + r * 0.3) ** 2 > r * r * 0.8) caja(g, "#ffe08a", x + i, y + j, 1, 1);
  }
}

/* montañas escalonadas, igual que las de la portada */
function montanas(g, m) {
  const { w, h } = m;
  const base = Math.round(h * (0.61 - m.sube));
  for (const [cx, alto, color] of [[0.16, 0.19, "#2b1d66"], [0.86, 0.15, "#2b1d66"], [0.52, 0.12, "#392879"]]) {
    const n = Math.round(h * alto);
    for (let j = 0; j < n; j++) {
      const medio = 2 + Math.floor(j / 2) * 2;
      caja(g, color, w * cx - medio, base - n + j, medio * 2, 1);
    }
  }
  caja(g, "#2b1d66", 0, base, w, h - base);
}

const TONOS = [
  { frente: "#47359a", lado: "#2f2274", techo: "#8069d6", borde: "#a996ee" },
  { frente: "#3d418f", lado: "#292c6c", techo: "#6c7ccc", borde: "#97a8ea" },
  { frente: "#5a3892", lado: "#3d2570", techo: "#9a68c4", borde: "#c592e0" },
];

/* Sin capa de luces, la ventana encendida se pinta en el mismo dibujo. Con capa (fondo de la tienda),
   se pinta aparte para poder apagar las casas, y hay más encendidas para que se note. */
function ventana(g, capa, apagada, x, y, w, h) {
  const encendida = R() < (capa ? 0.55 : 0.21);
  caja(g, encendida && !capa ? "#ffd45e" : apagada, x, y, w, h);
  if (capa) (capa.canvas.v ||= []).push([x, y, w, h]);
  if (encendida && capa) caja(capa, "#ffd45e", x, y, w, h);
}

function ciudad(g, m) {
  const { w, h, sube } = m;
  const base = h;
  /* fila de atrás: solo siluetas */
  for (let x = -3, n = 0; x < w; n++) {
    const ancho = Math.round(entre(9, 14));
    const y = Math.round(h * (0.62 - sube + 0.03 * ((n * 2) % 3)));
    caja(g, "#3a2a7c", x, y, ancho, base - y);
    caja(g, "#5543a0", x, y, ancho, 1);
    x += ancho + Math.round(entre(1, 4));
  }
  /* fila de delante: pocos edificios grandes, separados, en 3D */
  const cuantos = Math.max(4, Math.round(w / 21));
  const paso = w / cuantos;
  const alturas = [0.65, 0.61, 0.58, 0.67, 0.63, 0.69];
  const lista = Array.from({ length: cuantos }, (_, i) => {
    const ancho = Math.round(paso * 0.55);
    const x = Math.round(paso * i + (paso - ancho) / 2);
    const lejos = (x + ancho / 2 - w / 2) / (w / 2);
    return { x, ancho, lejos, y: Math.round(h * (alturas[(i + 1) % alturas.length] - sube)), tono: TONOS[i % TONOS.length], i };
  });
  /* de las orillas hacia el centro, para que se tapen como deben */
  lista.sort((a, b) => Math.abs(b.lejos) - Math.abs(a.lejos));
  for (const e of lista) {
    const dx = (e.lejos < 0 ? 1 : -1) * Math.max(2, Math.round(2 + Math.abs(e.lejos) * 4));
    const c = bloque(g, e.x, e.y, e.ancho, base, dx, 5, e.tono);
    /* ventanas grandes y pocas */
    for (let j = e.y + 4; j < base - 3; j += 6) {
      for (let i = e.x + 2; i <= e.x + e.ancho - 4; i += 5) ventana(g, m.luzMedio, e.tono.lado, i, j, 2, 3);
      for (let k = 1; k < c.n - 1; k += 3) caja(g, "#221860", c.costado(k), j - c.alza(k), 1, 3);
    }
    /* un detalle en la azotea, solo en algunos */
    const mx = Math.round(e.x + e.ancho / 2 + dx / 2);
    if (e.i % 3 === 0) bloque(g, mx - 2, e.y - 6, 4, e.y - 2, Math.sign(dx) * 2, 2, e.tono);
    else if (e.i % 3 === 2) {
      caja(g, "#a996ee", mx, e.y - 9, 1, 7);
      m.balizas.push([mx, e.y - 10]);
    }
  }
}

/* casita 3D con tejado */
function casa(g, x, suelo_, w, alto, lado) {
  const y = suelo_ - alto;
  bloque(g, x, y, w, suelo_, lado * 4, 3, { frente: "#8069d6", lado: "#4d3a9e", techo: "#4d3a9e", borde: "#a996ee" });
  /* tejado a dos aguas visto de frente, con su largo hacia atrás */
  const medio = Math.ceil(w / 2) + 1;
  const cx = x + w / 2;
  const tri = (ox, oy, color) => {
    for (let j = 0; j < medio; j++) caja(g, color, cx - j - 1 + ox, y - medio + j + 1 + oy, j * 2 + 2, 1);
  };
  for (let k = 4; k >= 1; k--) tri(lado * k, -Math.round(k * 0.75), k === 4 ? TINTA : "#a8476f");
  tri(0, -1, TINTA);
  tri(0, 0, "#e0709a");
  caja(g, "#ffd45e", x + 2, y + 2, 3, 3);
  caja(g, TINTA, x + w - 5, y + 2, 3, alto - 2);
}

function pino(g, x, base, alto) {
  caja(g, "#160f38", x - 1, base - 2, 3, 2);
  for (let j = 0; j < alto; j++) {
    const k = 1 + Math.floor(j / 2);
    caja(g, "#2f9c86", x - k, base - 2 - alto + j, k, 1);
    caja(g, "#1f6f68", x, base - 2 - alto + j, k + 1, 1);
  }
}

function campo(g, m) {
  const { w, h, sube } = m;
  /* colinas escalonadas con orilla verde, como en la portada */
  const loma = (alto, amp, periodo, fase) => (x) => Math.round((h * alto + amp * Math.sin(x / periodo + fase)) / 2) * 2;
  const capa = (f, orilla, relleno) => {
    for (let x = 0; x < w; x += 2) {
      const y = f(x);
      caja(g, relleno, x, y, 2, h - y);
      caja(g, orilla, x, y, 2, 2);
    }
  };
  const atras = loma(0.57 - sube, 5, 13, 1);
  capa(atras, "#2f9c86", "#1d4f5e");
  for (const k of [0.08, 0.13, 0.9]) pino(g, Math.round(w * k), atras(w * k) + 2, 12);
  casa(g, Math.round(w * 0.26), atras(w * 0.3) + 5, 12, 9, 1);
  casa(g, Math.round(w * 0.66), atras(w * 0.7) + 7, 10, 8, -1);
  const delante = loma(0.66 - sube, 4, 17, 4);
  capa(delante, "#3fb598", "#1b3f55");
  for (const k of [0.19, 0.8, 0.94]) pino(g, Math.round(w * k), delante(w * k) + 2, 15);
}

/* nochebuena en maceta, dibujada píxel a píxel (15 × 19) */
const PLANTA = [
  "......OOO......", ".....OLMDO.....", "..OO.OLMDO.OO..", ".OLMOOLMDOOMDO.", ".OLMMOLMDOMMDO.",
  "..OLMMOMDOMDO..", "OOOOLMMMDMDOOOO", "OLMMOOMMDDOOMDO", "OLMMMMOMDOMMDDO", ".OOLMMMMMDDDOO.",
  "...OOOMMDOOO...", ".OOOOOOOOOOOOO.", ".OBBBBBBBBBBSO.", ".OOOOOOOOOOOOO.", "..OTTTTTTTSSO..",
  "..OYYYYYYYYYO..", "..OTTTTTTTSSO..", "...OTTTTTSSO...", "...OOOOOOOOO...",
];
const COLOR = { O: TINTA, L: "#8ee6a8", M: "#3fb57f", D: "#23786a", B: "#ffb29a", T: "#e07a66", S: "#a84d5c", Y: "#ffd45e" };
function maceta(g, x, base, lado) {
  const y = base - PLANTA.length;
  caja(g, "#2a1c5c", x, base - 1, 15, 3); /* sombra en el suelo */
  PLANTA.forEach((fila, j) => {
    for (let i = 0; i < 15; i++) {
      const c = fila[lado > 0 ? i : 14 - i];
      if (c !== ".") caja(g, COLOR[c], x + i, y + j, 1, 1);
    }
  });
  /* flores */
  for (const [fx, fy] of [[4, 4], [10, 7], [3, 8]]) {
    const px = x + (lado > 0 ? fx : 14 - fx);
    estrella(g, px, y + fy, "#ff5f8f");
    caja(g, "#ffd45e", px, y + fy, 1, 1);
  }
}

/* primera línea para el fondo de la tienda: edificios bajos y pegados que llenan donde iba el balcón */
function primeraLinea(g, m) {
  const { w, h } = m;
  const tonos = [
    { frente: "#35267c", lado: "#211860", techo: "#5f4cb4", borde: "#8a74d8" },
    { frente: "#2e3274", lado: "#1d2055", techo: "#53619f", borde: "#7f91d0" },
    { frente: "#452a78", lado: "#2c195a", techo: "#7c509f", borde: "#ab77c8" },
  ];
  /* dos hileras: la de atrás más alta, la de delante tapa las juntas */
  for (const [altura, corrido] of [[0.76, 0], [0.87, 9]]) {
    for (let x = -corrido, n = 0; x < w; n++) {
      const ancho = Math.round(entre(13, 21));
      const y = Math.round(h * (altura + entre(-0.04, 0.04)));
      const dx = x + ancho / 2 < w / 2 ? 3 : -3;
      const tono = tonos[(n + (corrido ? 1 : 0)) % tonos.length];
      bloque(g, x, y, ancho, h + 2, dx, 3, tono);
      /* este edificio tapa las luces de los que quedan detrás */
      if (m.luzFrente?.canvas.v)
        m.luzFrente.canvas.v = m.luzFrente.canvas.v.filter(([a, b]) => a < x + ancho && a > x - 2 && b < y - 4 ? false : true);
      m.luzFrente?.clearRect(Math.round(x) + Math.min(dx, 0) - 1, y - 4, Math.round(ancho) + Math.abs(dx) + 2, h);
      for (let j = y + 3; j < h - 2; j += 5)
        for (let i = x + 2; i <= x + ancho - 4; i += 4) ventana(g, m.luzFrente, tono.lado, i, j, 2, 2);
      x += ancho;
    }
  }
}

/* balcón en 3D con el mismo píxel que las ovejas. `pies` = fila donde pisan */
function balcon(g, m, w, h, pies, margen) {
  const fondo = pies - 13; /* orilla de atrás del suelo: las ovejas pisan bien dentro */
  const cx = w / 2;
  const izq = margen + 4;
  const der = w - margen - 5;
  const abre = (y) => Math.round((y - fondo) * 0.45);
  /* suelo */
  suelo(g, {
    y0: fondo, y1: h, cx, horizonte: fondo - 34,
    lados: (y) => [izq - abre(y), der + 1 + abre(y)],
    colores: ["#6d55b8", "#5f49a6"], ancho: 13, alto: 5,
  });
  caja(g, "#43327f", izq, fondo, der - izq + 1, 2);
  /* alfombra, también en perspectiva */
  for (let y = fondo + 5; y <= pies + 7; y++) {
    const medio = 26 + Math.round((y - fondo - 5) * 0.3);
    const orilla = y < fondo + 7 || y > pies + 5;
    caja(g, TINTA, cx - medio - 1, y, medio * 2 + 2, 1);
    caja(g, "#ffc95a", cx - medio, y, medio * 2, 1);
    if (!orilla) caja(g, "#b14c88", cx - medio + 2, y, medio * 2 - 4, 1);
  }
  caja(g, TINTA, cx - 30, pies + 8, 60, 1);
  /* barandal de atrás: balaustres y pasamanos con grosor */
  const poste = (x, y, alto) => {
    caja(g, TINTA, x - 2, y - alto - 1, 5, alto + 2);
    caja(g, "#b39cf0", x - 1, y - alto, 2, alto);
    caja(g, "#7459c0", x + 1, y - alto, 1, alto);
  };
  for (let x = izq + 8; x < der - 4; x += 8) poste(x, fondo, 8);
  const riel = fondo - 9;
  caja(g, TINTA, izq, riel - 2, der - izq, 6);
  caja(g, "#e4d8ff", izq, riel - 1, der - izq, 2);
  caja(g, "#9a80dc", izq, riel + 1, der - izq, 2);
  /* barandales de los lados, que se vienen hacia ti */
  for (const [x, lado] of [[izq, -1], [der, 1]]) {
    for (let y = fondo + 11; y < h + 9; y += 11) poste(x + lado * abre(y), y, 8 + Math.round((y - fondo) / 6));
    for (let y = fondo; y < h + 9; y++) {
      const px = x + lado * abre(y);
      const ry = y - 9 - Math.round((y - fondo) / 6);
      caja(g, TINTA, px - 2, ry - 1, 5, 4);
      caja(g, "#e4d8ff", px - 1, ry, 3, 1);
      caja(g, "#9a80dc", px - 1, ry + 1, 3, 1);
    }
  }
  /* postes altos en las esquinas, con farol, y la guirnalda entre ellos */
  const punta = fondo - (w > h ? 44 : 36); /* en pantallas anchas, por encima de los edificios */
  const cuelga = (x) => {
    const p = (x - izq) / (der - izq);
    return Math.round(punta + 4 + 24 * p * (1 - p));
  };
  for (let x = izq; x <= der; x++) caja(g, "#8a72d0", x, cuelga(x), 1, 1);
  const focos = Math.round((der - izq) / 11);
  for (let i = 1; i < focos; i++) {
    const x = Math.round(izq + ((der - izq) * i) / focos);
    const y = cuelga(x) + 1;
    caja(g, TINTA, x - 2, y, 5, 4);
    caja(g, ["#ffd45e", "#ff8fc7", "#7ee8fa"][i % 3], x - 1, y + 1, 3, 2);
  }
  for (const x of [izq, der]) {
    poste(x, fondo, fondo - punta - 1);
    caja(g, TINTA, x - 4, punta - 7, 9, 9);
    caja(g, "#ffd45e", x - 3, punta - 5, 7, 6);
    caja(g, "#fff4d6", x - 1, punta - 4, 3, 4);
    caja(g, "#e4d8ff", x - 3, punta - 6, 7, 1);
  }
  maceta(g, izq - 3, fondo + 5, 1);
  maceta(g, der - 11, fondo + 5, -1);
}

/* lo poco que se mueve: estrellas que titilan y balizas o luciérnagas */
function vida(g, m) {
  const { w, h } = m;
  const estrellas = Array.from({ length: Math.round(w / 9) }, () => [Math.round(R() * w), Math.round(R() * h * 0.45), R() * 6]);
  const bichos = m.fondo === "campo" ? Array.from({ length: 9 }, () => [R() * w, entre(0.55, 0.68) * h, R() * 6]) : [];
  return (t) => {
    const s = t / 1000;
    g.clearRect(0, 0, w, h);
    for (const [x, y, fase] of estrellas)
      if (Math.sin(s * 1.6 + fase * 3) > 0.55) estrella(g, x, y, "#fff4d6");
      else caja(g, "#7a66b8", x, y, 1, 1);
    if (Math.sin(s * 3) > 0) for (const [x, y] of m.balizas) caja(g, "#ff5fb0", x - 1, y - 1, 3, 2);
    for (const [x, y, fase] of bichos)
      if (Math.sin(s * 2 + fase * 4) > 0.2)
        caja(g, "#ffe08a", x + Math.sin(s * 0.7 + fase) * 3, y + Math.cos(s + fase) * 2, 1, 1);
  };
}

/* lienzos: [cielo, lejos, medio, vivo, frente]. Devuelve la función que anima las luces. */
export function pintar(lienzos, W, H, { balcon: conBalcon = true, luces = [] } = {}) {
  const u = pixel();
  const [gc, gl, gm, gv, gf] = lienzos.map((k) => lienzo(k, W + 40, H, u));
  const w = lienzos[0].width;
  const h = lienzos[0].height;
  const ancha = W > H;
  const fondo = new URLSearchParams(location.search).get("fondo") === "campo" ? "campo" : FONDO;
  const luna = {
    /* como fondo de PC va al centro: a la derecha quedaba detrás del letrero */
    x: Math.round(w * (!conBalcon && ancha ? 0.5 : ancha ? 0.83 : 0.78)),
    y: Math.round(h * (ancha ? 0.2 : 0.38)),
    r: Math.max(6, Math.round(Math.min(w, h) * 0.075)),
  };
  const [luzMedio, luzFrente] = luces.map((k) => lienzo(k, W + 40, H, u));
  const m = { w, h, luna, fondo, sube: ancha ? 0.1 : 0, balizas: [], luzMedio, luzFrente };
  cielo(gc, m);
  montanas(gl, m);
  (fondo === "campo" ? campo : ciudad)(gm, m);
  /* los pies de las ovejas quedan a 6 % del borde */
  if (conBalcon) balcon(gf, m, w, h, Math.round((H * 0.94) / u), Math.round(20 / u));
  else if (fondo === "ciudad") primeraLinea(gf, m);
  return vida(gv, m);
}
