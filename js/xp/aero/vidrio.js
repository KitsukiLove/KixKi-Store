/*
  Motor de «bloque de cristal con agua» en canvas 2D. Lo usan el logo y las carpetas.
  Las capas fijas (sombra, costados 3D, brillos) se dibujan UNA vez; por fotograma solo se repinta el agua.
*/

import { alfa, mezcla } from "./temas.js";

export function lienzo(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return [c, c.getContext("2d")];
}

/* rellena lo ya dibujado (solo los píxeles opacos) con un degradado vertical */
function teñir(g, paradas, y0, y1) {
  const d = g.createLinearGradient(0, y0, 0, y1);
  paradas.forEach(([p, c]) => d.addColorStop(p, c));
  g.globalCompositeOperation = "source-in";
  g.fillStyle = d;
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.globalCompositeOperation = "source-over";
}

/* máscara menos ella misma desplazada: deja solo el borde del lado contrario */
function borde(mask, dx, dy, color, difuso = 0) {
  const [c, g] = lienzo(mask.width, mask.height);
  g.drawImage(mask, 0, 0);
  g.globalCompositeOperation = "destination-out";
  if (difuso) {
    g.shadowColor = "#000";
    g.shadowBlur = difuso;
    g.shadowOffsetX = mask.width * 2;
    g.drawImage(mask, dx - mask.width * 2, dy);
    g.shadowColor = "transparent";
  } else g.drawImage(mask, dx, dy);
  teñir(
    g,
    [
      [0, color],
      [1, color],
    ],
    0,
    mask.height
  );
  return c;
}

/* parte interior (erosionada m píxeles) de la máscara */
function interior(mask, m) {
  const [c, g] = lienzo(mask.width, mask.height);
  g.drawImage(mask, 0, 0);
  g.globalCompositeOperation = "destination-in";
  [
    [m, 0],
    [-m, 0],
    [0, m],
    [0, -m],
  ].forEach(([x, y]) => g.drawImage(mask, x, y));
  return [c, g];
}

/*
  crearCuerpo({ ancho, alto, fondoX, fondoY, margen, forma(g), color:[arriba,abajo], noche, nieve })
  Medidas en píxeles de dispositivo. forma(g) dibuja la silueta delantera con fill(), con (0,0) arriba a la izquierda.
*/
export function crearCuerpo(o) {
  const m = o.margen,
    dx = o.fondoX,
    dy = o.fondoY,
    W = o.ancho + dx + m * 2,
    H = o.alto + dy + m * 2;
  const ox = m,
    oy = m + dy;
  const [claro, hondo] = o.color;
  const u = o.alto / 14;
  const [mask, gm] = lienzo(W, H);
  gm.translate(ox, oy);
  gm.fillStyle = "#000";
  o.forma(gm);

  /* volumen = silueta barrida hacia arriba a la derecha */
  const pasos = Math.max(dx, dy);
  const barrer = (img, g) => {
    for (let i = pasos; i >= 0; i--) g.drawImage(img, (dx * i) / pasos, (-dy * i) / pasos);
  };
  const [volumen, gv] = lienzo(W, H);
  barrer(mask, gv);

  /* costados: derecha más oscura, tapas (borde superior barrido) claras */
  const [lados, gl] = lienzo(W, H);
  barrer(mask, gl);
  teñir(
    gl,
    [
      [0, alfa(mezcla(claro, hondo, 0.35), 0.7)],
      [1, alfa(mezcla(hondo, "#04123a", 0.45), 0.9)],
    ],
    m,
    H - m
  );
  const tira = borde(mask, 0, Math.max(2, u * 0.7), "#000");
  const [tapas, gt] = lienzo(W, H);
  barrer(tira, gt);
  teñir(
    gt,
    [
      [0, o.noche ? "rgba(190,230,255,.75)" : "rgba(255,255,255,.95)"],
      [1, alfa(mezcla(claro, "#ffffff", 0.45), 0.85)],
    ],
    m,
    H - m
  );
  gl.drawImage(tapas, 0, 0);
  gl.globalCompositeOperation = "destination-out";
  gl.drawImage(mask, 0, 0);
  /* aristas blancas donde la cara delantera se une con los costados */
  gl.globalCompositeOperation = "source-over";
  gl.globalAlpha = 0.75;
  gl.drawImage(borde(volumen, 0, 0, "#000"), 0, 0);
  const s = Math.max(1, u * 0.14);
  const [arista, ga] = lienzo(W, H);
  ga.drawImage(mask, s, -s);
  ga.globalCompositeOperation = "destination-out";
  ga.drawImage(mask, 0, 0);
  teñir(
    ga,
    [
      [0, "#fff"],
      [1, "#cfeaff"],
    ],
    0,
    H
  );
  gl.drawImage(arista, 0, 0);
  gl.globalAlpha = 1;

  /* atrás: sombra de color y reflejo de la cara trasera */
  const [atras, gb] = lienzo(W, H);
  gb.shadowColor = o.noche ? alfa(claro, 0.85) : "rgba(6,45,100,.38)";
  gb.shadowBlur = u * (o.noche ? 2.4 : 1.6);
  gb.shadowOffsetX = W * 2;
  gb.shadowOffsetY = o.noche ? 0 : u * 1.1;
  gb.drawImage(volumen, -W * 2, 0);
  gb.shadowColor = "transparent";
  const [vidrio, gi] = lienzo(W, H);
  gi.drawImage(volumen, 0, 0);
  teñir(
    gi,
    o.solido
      ? [
          [0, alfa(mezcla(claro, "#ffffff", 0.25), 0.92)],
          [1, alfa(claro, 0.95)],
        ]
      : o.noche
        ? [
            [0, "rgba(120,170,255,.30)"],
            [1, alfa(hondo, 0.45)],
          ]
        : [
            [0, "rgba(240,252,255,.80)"],
            [1, alfa(claro, 0.5)],
          ],
    m,
    H - m
  );
  gb.drawImage(vidrio, 0, 0);

  /* cara delantera: tinte, bordes de luz y sombra, brillo curvo y reflejo verde del prado */
  const [frente, gf] = lienzo(W, H);
  const [tinte, gn] = lienzo(W, H);
  gn.drawImage(mask, 0, 0);
  teñir(
    gn,
    [
      [0, "rgba(255,255,255,.34)"],
      [0.45, "rgba(255,255,255,.02)"],
      [1, alfa(claro, 0.2)],
    ],
    oy,
    oy + o.alto
  );
  gf.drawImage(tinte, 0, 0);
  const e = u * 0.55;
  gf.drawImage(borde(mask, -e, -e, alfa(mezcla(hondo, "#021040", 0.3), 0.55), u * 0.5), 0, 0);
  gf.drawImage(borde(mask, e, e, "rgba(255,255,255,.95)", u * 0.35), 0, 0);
  const [brillo, gs] = interior(mask, u * 0.42);
  gs.globalCompositeOperation = "destination-in";
  gs.beginPath();
  gs.moveTo(0, 0);
  gs.lineTo(W, 0);
  gs.lineTo(W, oy + o.alto * 0.34);
  gs.quadraticCurveTo(ox + o.ancho * 0.5, oy + o.alto * 0.58, 0, oy + o.alto * 0.42);
  gs.fill();
  teñir(
    gs,
    [
      [0, o.noche || o.solido ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.88)"],
      [1, "rgba(255,255,255,.06)"],
    ],
    oy,
    oy + o.alto * 0.55
  );
  gf.drawImage(brillo, 0, 0);
  const [suelo, gr] = interior(mask, u * 0.5);
  teñir(
    gr,
    [
      [0.8, "rgba(190,255,190,0)"],
      [1, o.noche ? "rgba(120,240,255,.45)" : "rgba(225,255,200,.62)"],
    ],
    oy,
    oy + o.alto
  );
  gf.drawImage(suelo, 0, 0);

  const [tapa, gt2] = lienzo(W, H);
  gt2.globalAlpha = 0.6;
  gt2.drawImage(lados, 0, 0);
  gt2.globalAlpha = 1;
  gt2.drawImage(frente, 0, 0);
  const [agua, gw] = lienzo(W, H);
  return { W, H, ox, oy, dx, dy, u, o, volumen, atras, tapa, gt2, agua, gw };
}

/*
  Dibuja el cuerpo en g (esquina en x,y). nivel 0..1, ang = inclinación del agua (radianes),
  fase = avance de las olas, burbujas = [{x:0..1, y:0..1, r}]
*/
export function pintar(
  g,
  c,
  x,
  y,
  { nivel = 0.68, ang = 0, fase = 0, ola = 1, burbujas = [] } = {}
) {
  const { W, H, oy, ox, u, o, gw, dx, dy } = c;
  const [claro, hondo] = o.color;
  const ys = oy + o.alto * (1 - nivel),
    cx = ox + o.ancho / 2,
    pend = Math.tan(ang),
    amp = u * 0.38 * ola;
  const alto = (px, f, k) => ys + (px - cx) * pend + Math.sin(px / (u * 2.2) + fase + f) * amp * k;
  const paso = Math.max(2, u * 0.5);
  const trazar = (f, k, mx, my) => {
    for (let px = 0; px <= W + paso; px += paso) gw.lineTo(px + mx, alto(px, f, k) + my);
  };

  gw.globalCompositeOperation = "source-over";
  gw.clearRect(0, 0, W, H);
  /* ola trasera (da profundidad) */
  gw.fillStyle = alfa(mezcla(claro, "#ffffff", 0.35), 0.7);
  gw.beginPath();
  trazar(2.4, 1, dx * 0.6, -dy * 0.75);
  gw.lineTo(W, H);
  gw.lineTo(0, H);
  gw.fill();
  /* cuerpo de agua */
  const d = gw.createLinearGradient(0, ys - u, 0, oy + o.alto);
  d.addColorStop(0, claro);
  d.addColorStop(0.45, mezcla(claro, hondo, 0.62));
  d.addColorStop(1, hondo);
  gw.fillStyle = d;
  gw.beginPath();
  trazar(0, 1, 0, 0);
  gw.lineTo(W, H);
  gw.lineTo(0, H);
  gw.fill();
  /* línea de superficie */
  gw.strokeStyle = "rgba(255,255,255,.95)";
  gw.lineWidth = Math.max(1, u * 0.2);
  gw.beginPath();
  trazar(0, 1, 0, 0);
  gw.stroke();
  /* cáusticas y burbujas, solo dentro del agua */
  gw.globalCompositeOperation = "source-atop";
  gw.fillStyle = "rgba(255,255,255,.16)";
  for (let i = 0; i < 3; i++) {
    gw.beginPath();
    gw.ellipse(
      ox + o.ancho * (0.2 + i * 0.32) + Math.sin(fase * 0.5 + i * 2) * u,
      oy + o.alto * (0.82 + 0.06 * Math.sin(fase * 0.7 + i)),
      u * 1.5,
      u * 0.4,
      -0.35,
      0,
      7
    );
    gw.fill();
  }
  for (const b of burbujas) {
    const bx = ox + o.ancho * b.x,
      by = oy + o.alto - (oy + o.alto - ys) * b.y,
      r = b.r * u;
    gw.strokeStyle = "rgba(255,255,255,.85)";
    gw.lineWidth = Math.max(1, r * 0.28);
    gw.fillStyle = "rgba(255,255,255,.22)";
    gw.beginPath();
    gw.arc(bx, by, r, 0, 7);
    gw.fill();
    gw.stroke();
    gw.fillStyle = "#fff";
    gw.beginPath();
    gw.arc(bx - r * 0.34, by - r * 0.34, r * 0.28, 0, 7);
    gw.fill();
  }
  gw.globalCompositeOperation = "destination-in";
  gw.drawImage(c.volumen, 0, 0);
  gw.globalCompositeOperation = "source-over";

  g.drawImage(c.atras, x, y);
  g.drawImage(c.agua, x, y);
  g.drawImage(c.tapa, x, y);
}

/* destello en estrella (reflejo del sol en el cristal) */
export function destello(g, x, y, r, a = 1) {
  g.save();
  g.translate(x, y);
  g.globalAlpha = a;
  const d = g.createRadialGradient(0, 0, 0, 0, 0, r);
  d.addColorStop(0, "#fff");
  d.addColorStop(0.25, "rgba(255,255,255,.65)");
  d.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = d;
  for (const [sx, sy] of [
    [1, 0.13],
    [0.13, 1],
    [0.32, 0.32],
  ]) {
    g.beginPath();
    g.ellipse(0, 0, r * sx, r * sy, 0, 0, 7);
    g.fill();
  }
  g.restore();
}
