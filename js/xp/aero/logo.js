/*
  Logo «KixKi Store» de bloques de cristal 3D con agua (solo Fondo XP).
  Cada letra es un cuerpo aparte: flota, se mece y el agua de dentro se queda a nivel y chapotea.
  Toca o pasa el cursor por una letra para agitarla.
*/

import { reducirMovimiento as RM } from "../../core/util.js";
import { anochecer, asta, burbuja, esfera, flor, gota, hoja, mata, nieve } from "./plantas.js";
import { alfa } from "./temas.js";
import { crearCuerpo, destello, lienzo, pintar } from "./vidrio.js";

const K = "X...X/X..X./X.X../XX.../X.X../X..X./X...X";
const I = ".X./.../XX./.X./.X./.X./XXX";
const LETRAS = [
  /* [forma, x, y, tamaño de bloque, palabra]  (unidades del logo) */
  [K, 0, 0, 2, 0],
  [I, 12, 0, 2, 0],
  ["...../...../X...X/.X.X./..X../.X.X./X...X", 20, 0, 2, 0],
  [K, 32, 0, 2, 0],
  [I, 44, 0, 2, 0],
  [".XXXX/X..../X..../.XXX./....X/....X/XXXX.", 5.4, 17.6, 1.42, 1],
  [".X../XXX./.X../.X../.X../.X.X/..X.", 14.3, 17.6, 1.42, 1],
  ["...../...../.XXX./X...X/X...X/X...X/.XXX.", 21.8, 17.6, 1.42, 1],
  ["..../..../X.XX/XX../X.../X.../X...", 30.7, 17.6, 1.42, 1],
  ["...../...../.XXX./X...X/XXXXX/X..../.XXXX", 38.2, 17.6, 1.42, 1],
];
/* zona visible alrededor de las letras (unidades) */
const VX = -11,
  VY = -8,
  VW = 74,
  VH = 46;

let lienzoLogo, g, tema, u, letras, fondo, delante, sprites, burbujas, raf, previo, t, visible;

function bloques(filas, s) {
  const b = [];
  filas.split("/").forEach((f, j) =>
    [...f].forEach((c, i) => {
      if (c === "X") b.push([i * s, j * s, i, j]);
    })
  );
  return b;
}

function crearLetra([filas, x, y, s, palabra], n) {
  const b = bloques(filas, s),
    inf = (s === 2 ? 0.26 : 0.22) * u,
    ancho = (Math.max(...b.map((p) => p[0])) + s) * u + inf * 2,
    alto = 7 * s * u + inf * 2;
  const cuerpo = crearCuerpo({
    ancho,
    alto,
    fondoX: Math.round(s * u * 0.62),
    fondoY: Math.round(s * u * 0.52),
    margen: Math.round(u * 3.2),
    color: palabra ? tema.agua2 : tema.agua1,
    noche: tema.noche,
    forma(gm) {
      for (const [bx, by] of b) {
        gm.beginPath();
        const r = s * u * 0.2,
          px = bx * u,
          py = by * u,
          l = s * u + inf * 2;
        gm.moveTo(px + r, py);
        gm.arcTo(px + l, py, px + l, py + l, r);
        gm.arcTo(px + l, py + l, px, py + l, r);
        gm.arcTo(px, py + l, px, py, r);
        gm.arcTo(px, py, px + l, py, r);
        gm.fill();
      }
    },
  });
  /* nieve o brotes apoyados en las caras de arriba */
  const topes = b.filter(([, , i, j]) => !b.some((q) => q[2] === i && q[3] === j - 1));
  const [encima, ge] = lienzo(cuerpo.W, cuerpo.H);
  ge.translate(cuerpo.ox + cuerpo.dx * 0.45, cuerpo.oy - cuerpo.dy * 0.45);
  if (tema.nieve)
    for (const [bx, by, i, j] of topes)
      if (!b.some((q) => q[2] === i && q[3] < j))
        nieve(ge, bx * u, by * u, s * u + inf * 2, s * u * 0.26);
  const brote = topes[(n * 3 + 1) % topes.length];
  const bx = brote[0] * u + s * u * 0.6,
    by = brote[1] * u - (tema.nieve ? s * u * 0.14 : 0);
  if (n % 2 === 0) {
    hoja(ge, bx, by + u * 0.2, u * 2, -2.3, tema.hoja);
    hoja(ge, bx, by + u * 0.2, u * 2.4, -0.9, tema.hoja, true);
  } else if (tema.flor !== "calabaza" && tema.flor !== "arce") {
    hoja(ge, bx, by + u * 0.2, u * 1.7, -0.5, tema.hoja);
    flor(ge, tema.flor, bx, by - u * 0.5, u * 0.95, tema.flores[n % tema.flores.length]);
  } else gota(ge, bx, by + u * 0.4, u * 0.55);
  if (tema.fiesta && (n === 0 || n === 3)) {
    asta(ge, u * 2.4, u * 1.1, u * 4, 1);
    asta(ge, u * 7.4, u * 1.1, u * 4, -1);
  }
  ge.setTransform(1, 0, 0, 1, 0, 0);
  if (tema.noche) anochecer(ge, 0.22);
  cuerpo.gt2.drawImage(encima, 0, 0);

  return {
    cuerpo,
    x: (x - VX) * u - cuerpo.ox - inf,
    y: (y - VY) * u - cuerpo.oy - inf,
    cx: cuerpo.ox + ancho / 2,
    cy: cuerpo.oy + alto / 2,
    n,
    /* resortes: salto, vaivén de la letra y ola del agua */
    sy: 0,
    vy: 0,
    giro: 0,
    vg: 0,
    ang: 0,
    va: 0,
    ola: 1,
    burbujas: Array.from({ length: 3 }, (_, i) => ({
      x: 0.12 + ((n * 0.37 + i * 0.31) % 0.76),
      y: (n * 0.23 + i * 0.41) % 1,
      r: 0.24 + ((n + i) % 3) * 0.13,
      v: 0.07 + ((n * 2 + i) % 4) * 0.025,
    })),
  };
}

/* guirnalda que abraza el logo (detrás) y pasto al pie de «Store» (delante) */
function jardin(W, H) {
  const P = (x, y) => [(x - VX) * u, (y - VY) * u];
  const curva = [
    [-4, 10],
    [-8, 34],
    [24, 30.5],
    [27, 30.5],
    [30, 30.5],
    [61, 34],
    [55, 9],
  ];
  const bez = (a, b, c, d, k) =>
    a.map(
      (_, i) =>
        (1 - k) ** 3 * a[i] +
        3 * (1 - k) ** 2 * k * b[i] +
        3 * (1 - k) * k * k * c[i] +
        k ** 3 * d[i]
    );
  const puntos = [];
  for (let s = 0; s < 2; s++)
    for (let i = 0; i <= 15; i++)
      puntos.push(bez(curva[s * 3], curva[s * 3 + 1], curva[s * 3 + 2], curva[s * 3 + 3], i / 15));

  const [atras, a] = lienzo(W, H);
  /* halo suave para despegar el cristal del cielo */
  const halo = a.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, W * 0.5);
  halo.addColorStop(0, tema.noche ? "rgba(90,170,255,.22)" : "rgba(255,255,255,.55)");
  halo.addColorStop(1, "rgba(255,255,255,0)");
  a.save();
  a.translate(0, H * 0.45);
  a.scale(1, 0.62);
  a.translate(0, -H * 0.45);
  a.fillStyle = halo;
  a.fillRect(0, -H, W, H * 3);
  a.restore();

  const [verde, v] = lienzo(W, H);
  v.strokeStyle = tema.hoja[1];
  v.lineWidth = u * 0.55;
  v.lineCap = "round";
  v.beginPath();
  puntos.forEach((p, i) => v[i ? "lineTo" : "moveTo"](...P(...p)));
  v.stroke();
  v.strokeStyle = alfa(tema.hoja[0], 0.9);
  v.lineWidth = u * 0.18;
  v.stroke();
  puntos.forEach((p, i) => {
    if (i === 0) return;
    const q = puntos[i - 1];
    const dir = Math.atan2(p[1] - q[1], p[0] - q[0]);
    const lado = i % 2 ? 1 : -1;
    hoja(v, ...P(...p), u * (3 + (i % 3) * 0.8), dir + lado * 0.9, tema.hoja, i % 5 === 0);
  });
  [2, 6, 11, 20, 25, 29].forEach((i, k) => {
    const [x, y] = P(...puntos[i]);
    flor(v, tema.flor, x, y, u * (1.5 + (k % 2) * 0.35), tema.flores[k % tema.flores.length], k);
  });
  if (tema.fiesta)
    [
      [5, "#ff2d55"],
      [13, "#ffc21a"],
      [19, "#1fa2ff"],
      [27, "#c13cff"],
    ].forEach(([i, c]) => {
      const [x, y] = P(...puntos[i]);
      esfera(v, x, y + u * 2.6, u * 1.35, c);
    });
  if (tema.noche) anochecer(v);
  a.drawImage(verde, 0, 0);

  const [frente, f] = lienzo(W, H);
  [
    [3.5, 28.6, 3],
    [13, 29.2, 2.4],
    [30, 29.4, 2.6],
    [47, 28.8, 3.1],
  ].forEach(([x, y, s], i) => {
    mata(f, ...P(x, y + 0.6), u * s, tema.hoja, i + 2);
    const [px, py] = P(x + 0.9, y - 0.2);
    flor(f, tema.flor, px, py, u * 0.85, tema.flores[(i + 1) % tema.flores.length], i);
  });
  if (tema.noche) anochecer(f);
  return [atras, frente];
}

/* burbujas y luciérnagas que flotan alrededor */
function crearSprites() {
  const [b, gb] = lienzo(u * 4, u * 4);
  burbuja(gb, u * 2, u * 2, u * 1.9);
  const [l, gl] = lienzo(u * 3, u * 3);
  const d = gl.createRadialGradient(u * 1.5, u * 1.5, 0, u * 1.5, u * 1.5, u * 1.5);
  d.addColorStop(0, "#fffde0");
  d.addColorStop(0.2, "rgba(215,255,120,.9)");
  d.addColorStop(1, "rgba(215,255,120,0)");
  gl.fillStyle = d;
  gl.fillRect(0, 0, u * 3, u * 3);
  sprites = { b, l };
  burbujas = Array.from({ length: 11 }, (_, i) => ({
    x: ((i * 0.618) % 1) * VW,
    y: ((i * 0.377 + 0.1) % 1) * VH,
    s: 0.3 + ((i * 7) % 5) * 0.14,
    v: 0.6 + ((i * 3) % 4) * 0.3,
    luz: tema.noche && i % 2 === 0,
  }));
}

export function vestir(nuevoTema) {
  tema = nuevoTema;
  if (!lienzoLogo) return;
  const ancho = lienzoLogo.clientWidth;
  if (!ancho) return;
  const dpr = Math.min(1.6, devicePixelRatio || 1);
  u = (ancho * dpr) / VW;
  lienzoLogo.width = Math.round(ancho * dpr);
  lienzoLogo.height = Math.round(VH * u);
  letras = LETRAS.map(crearLetra);
  [fondo, delante] = jardin(lienzoLogo.width, lienzoLogo.height);
  crearSprites();
  dibujar(0);
}

function dibujar(dt) {
  const W = lienzoLogo.width;
  g.clearRect(0, 0, W, lienzoLogo.height);
  g.drawImage(fondo, 0, 0);
  for (const L of letras) {
    /* flotación en ola: cada letra a su tiempo */
    const fase = t * 1.5 - L.n * 0.62,
      flota = RM() ? 0 : Math.sin(fase) * u * 0.34,
      mece = RM() ? 0 : Math.cos(fase * 0.8) * 0.018 + L.giro;
    L.vy += (-L.sy * 90 - L.vy * 7) * dt;
    L.sy += L.vy * dt;
    L.vg += (-L.giro * 60 - L.vg * 4.5) * dt;
    L.giro += L.vg * dt;
    /* el agua persigue la horizontal con inercia: por eso chapotea */
    L.va += ((-mece * 1.6 - L.ang) * 38 - L.va * 2.2) * dt;
    L.ang += L.va * dt;
    L.ola += (1 - L.ola) * dt * 1.4;
    for (const b of L.burbujas) b.y = (b.y + b.v * dt * (0.6 + L.ola * 0.4)) % 1;
    g.save();
    g.translate(L.x + L.cx, L.y + L.cy + flota + L.sy * u);
    g.rotate(mece);
    g.translate(-L.cx, -L.cy);
    /* dentro de la letra girada, el agua se inclina al revés para quedar a nivel */
    pintar(g, L.cuerpo, 0, 0, {
      nivel: 0.64,
      ang: L.ang - mece * 1.4 + Math.sin(fase * 1.3) * 0.05,
      fase: t * 3.1 + L.n,
      ola: L.ola,
      burbujas: L.burbujas,
    });
    const brilla = Math.max(0, Math.sin(t * 0.9 - L.n * 1.7)) ** 8;
    destello(
      g,
      L.cuerpo.ox + u * 0.9,
      L.cuerpo.oy + u * 0.8,
      u * (1 + brilla * 1.8),
      0.55 + brilla * 0.45
    );
    g.restore();
  }
  g.drawImage(delante, 0, 0);
  for (const b of burbujas) {
    const y = ((((b.y - t * b.v) % VH) + VH) % VH) * u,
      x = (b.x + Math.sin(t * 0.8 + b.y) * 1.2) * u,
      img = b.luz ? sprites.l : sprites.b,
      s = img.width * b.s * (b.luz ? 0.6 + 0.4 * Math.sin(t * 2 + b.x) : 1);
    g.globalAlpha = Math.min(1, y / (u * 6), (lienzoLogo.height - y) / (u * 6));
    g.drawImage(img, x - s / 2, y - s / 2, s, s);
  }
  g.globalAlpha = 1;
}

/* 30 fotogramas por segundo como máximo, y solo si se ve */
function ciclo(ahora) {
  raf = requestAnimationFrame(ciclo);
  const agitado = letras.some((L) => L.ola > 1.15);
  if (ahora - previo < (agitado ? 31 : 48)) return;
  const dt = Math.min(0.06, (ahora - previo) / 1000);
  previo = ahora;
  t += dt;
  dibujar(dt);
}

export function animar(si) {
  const debe = si && visible && !document.hidden && !RM() && !!letras;
  if (debe && !raf) {
    previo = performance.now();
    raf = requestAnimationFrame(ciclo);
  } else if (!debe && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

function agitar(e) {
  if (!letras || RM()) return;
  const r = lienzoLogo.getBoundingClientRect(),
    px = ((e.clientX - r.left) / r.width) * lienzoLogo.width,
    py = ((e.clientY - r.top) / r.height) * lienzoLogo.height;
  for (const L of letras) {
    const dx = px - (L.x + L.cx),
      dy = py - (L.y + L.cy);
    if (Math.abs(dx) < L.cuerpo.o.ancho / 2 + u && Math.abs(dy) < L.cuerpo.o.alto / 2 + u) {
      const fuerte = e.type === "pointerdown";
      if (!fuerte && t - (L.toque || 0) < 0.7) continue;
      L.toque = t;
      L.vy -= fuerte ? 11 : 4;
      L.vg += (dx > 0 ? -1 : 1) * (fuerte ? 1.3 : 0.55);
      L.va += (dx > 0 ? 1 : -1) * (fuerte ? 3.2 : 1.5);
      L.ola = fuerte ? 3 : 2;
    }
  }
}

export function montar(caja, alCambiar) {
  lienzoLogo = document.createElement("canvas");
  lienzoLogo.className = "ae-logo";
  lienzoLogo.setAttribute("aria-hidden", "true");
  caja.append(lienzoLogo);
  g = lienzoLogo.getContext("2d");
  t = 0;
  raf = 0;
  visible = true;
  lienzoLogo.addEventListener("pointerdown", agitar);
  lienzoLogo.addEventListener("pointermove", agitar);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    alCambiar();
  }).observe(lienzoLogo);
  let ultimo = 0;
  new ResizeObserver(([e]) => {
    const w = Math.round(e.contentRect.width);
    if (w && w !== ultimo) {
      ultimo = w;
      vestir(tema);
      alCambiar();
    }
  }).observe(lienzoLogo);
}
