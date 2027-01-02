/*
  Vegetación y adornos Frutiger Aero dibujados en canvas (sin imágenes): hojas brillantes, pasto, flores de cada estación,
  rocío, burbujas y nieve. Todas las medidas en píxeles del canvas.
*/

import { alfa, mezcla } from "./temas.js";

const grad = (g, x0, y0, x1, y1, ...c) => {
  const d = g.createLinearGradient(x0, y0, x1, y1);
  c.forEach((col, i) => d.addColorStop(i / (c.length - 1), col));
  return d;
};
const radial = (g, x, y, r, ...c) => {
  const d = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
  c.forEach((col, i) => d.addColorStop(i / (c.length - 1), col));
  return d;
};
const disco = (g, x, y, r, estilo) => {
  g.fillStyle = estilo;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
};
function en(g, x, y, ang, fn) {
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  fn();
  g.restore();
}

export function gota(g, x, y, r) {
  disco(g, x, y + r * 0.25, r, "rgba(0,60,40,.22)");
  disco(
    g,
    x,
    y,
    r,
    radial(g, x, y, r, "rgba(255,255,255,.95)", "rgba(190,240,255,.45)", "rgba(255,255,255,.75)")
  );
  disco(g, x - r * 0.35, y - r * 0.38, r * 0.26, "#fff");
}

export function burbuja(g, x, y, r) {
  const d = g.createRadialGradient(x, y, r * 0.55, x, y, r);
  d.addColorStop(0, "rgba(255,255,255,.04)");
  d.addColorStop(0.82, "rgba(140,220,255,.28)");
  d.addColorStop(1, "rgba(255,255,255,.9)");
  disco(g, x, y, r, d);
  en(g, x - r * 0.38, y - r * 0.42, -0.7, () => {
    g.fillStyle = "rgba(255,255,255,.95)";
    g.beginPath();
    g.ellipse(0, 0, r * 0.3, r * 0.16, 0, 0, 7);
    g.fill();
  });
}

/* hoja brillante: nace en (x,y), apunta hacia ang */
export function hoja(g, x, y, largo, ang, [claro, hondo], rocio = false) {
  en(g, x, y, ang, () => {
    const a = largo * 0.34;
    const forma = () => {
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(largo * 0.2, -a * 1.25, largo * 0.7, -a, largo, 0);
      g.bezierCurveTo(largo * 0.7, a, largo * 0.2, a * 1.25, 0, 0);
    };
    g.fillStyle = "rgba(0,40,30,.18)";
    g.translate(0, a * 0.35);
    forma();
    g.fill();
    g.translate(0, -a * 0.35);
    forma();
    g.fillStyle = grad(g, 0, -a, largo * 0.4, a, claro, mezcla(claro, hondo, 0.55), hondo);
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = grad(g, 0, -a, 0, 0, "rgba(255,255,255,.72)", "rgba(255,255,255,.08)");
    g.fillRect(0, -a * 1.3, largo, a * 1.22);
    g.restore();
    g.strokeStyle = "rgba(240,255,200,.75)";
    g.lineWidth = Math.max(1, largo * 0.035);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(largo * 0.5, a * 0.14, largo * 0.88, 0);
    g.stroke();
    if (rocio) gota(g, largo * 0.55, -a * 0.18, a * 0.3);
  });
}

export function brizna(g, x, y, alto, curva, [claro, hondo]) {
  const a = alto * 0.11;
  g.fillStyle = grad(g, x, y, x + curva, y - alto, hondo, mezcla(hondo, claro, 0.7), claro);
  g.beginPath();
  g.moveTo(x - a, y);
  g.quadraticCurveTo(x - a * 0.4 + curva * 0.2, y - alto * 0.65, x + curva, y - alto);
  g.quadraticCurveTo(x + a * 0.9 + curva * 0.15, y - alto * 0.55, x + a, y);
  g.fill();
}

/* mata de pasto: siempre igual para la misma semilla */
export function mata(g, x, y, t, hojas, semilla = 1) {
  for (let i = 0; i < 7; i++) {
    const r = Math.abs(Math.sin(semilla * 37.7 + i * 12.9));
    brizna(
      g,
      x + (i - 3) * t * 0.16,
      y,
      t * (0.55 + r * 0.55),
      (i - 3) * t * 0.14 + (r - 0.5) * t * 0.3,
      hojas
    );
  }
}

function petalo(g, x, y, largo, ancho, ang, claro, hondo) {
  en(g, x, y, ang, () => {
    g.fillStyle = grad(g, 0, 0, largo, 0, hondo, claro);
    g.beginPath();
    g.ellipse(largo * 0.55, 0, largo * 0.55, ancho, 0, 0, 7);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.55)";
    g.beginPath();
    g.ellipse(largo * 0.62, -ancho * 0.38, largo * 0.3, ancho * 0.32, 0, 0, 7);
    g.fill();
  });
}

const FLORES = {
  margarita(g, r, c) {
    for (let i = 0; i < 7; i++)
      petalo(g, 0, 0, r, r * 0.3, (i * Math.PI * 2) / 7 - 0.3, mezcla(c, "#ffffff", 0.55), c);
    disco(g, 0, 0, r * 0.36, radial(g, 0, 0, r * 0.36, "#fff7a8", "#ffc21a", "#e07800"));
  },
  girasol(g, r, c) {
    if (c !== "#ffd21f") return FLORES.margarita(g, r, c); /* hibiscos entre los girasoles */
    for (let i = 0; i < 13; i++)
      petalo(g, 0, 0, r * 1.15, r * 0.2, (i * Math.PI * 2) / 13, "#fff27a", "#f59a00");
    disco(g, 0, 0, r * 0.5, radial(g, 0, 0, r * 0.5, "#c9802f", "#6b3a12", "#3d1f08"));
    for (let i = 0; i < 9; i++)
      disco(
        g,
        Math.cos(i * 2.4) * r * 0.04 * i,
        Math.sin(i * 2.4) * r * 0.04 * i,
        r * 0.045,
        "#e0a03a"
      );
  },
  arce(g, r, c) {
    const p = [1, 0.45, 0.82, 0.38, 0.62, 0.2, 0.62, 0.38, 0.82, 0.45];
    g.beginPath();
    p.forEach((k, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / p.length;
      g[i ? "lineTo" : "moveTo"](Math.cos(a) * r * k * 1.25, Math.sin(a) * r * k * 1.25);
    });
    g.closePath();
    g.fillStyle = radial(g, 0, 0, r * 1.2, mezcla(c, "#ffffff", 0.5), c, mezcla(c, "#4a1200", 0.4));
    g.fill();
    g.strokeStyle = "rgba(255,240,190,.8)";
    g.lineWidth = r * 0.07;
    for (const i of [0, 2, 8]) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / p.length;
      g.beginPath();
      g.moveTo(0, r * 0.3);
      g.lineTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8);
      g.stroke();
    }
  },
  copo(g, r, c) {
    g.strokeStyle = c;
    g.shadowColor = "#3aa0e0";
    g.shadowBlur = r * 0.4;
    g.lineWidth = Math.max(1, r * 0.17);
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.rotate(Math.PI / 3);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -r);
      g.moveTo(-r * 0.28, -r * 0.85);
      g.lineTo(0, -r * 0.55);
      g.lineTo(r * 0.28, -r * 0.85);
      g.stroke();
    }
  },
  calabaza(g, r, c) {
    g.fillStyle = "#3f7d2a";
    g.fillRect(-r * 0.12, -r * 1.05, r * 0.24, r * 0.45);
    for (const [x, rx] of [
      [-0.48, 0.55],
      [0.48, 0.55],
      [-0.2, 0.58],
      [0.2, 0.58],
      [0, 0.52],
    ]) {
      g.fillStyle = radial(g, x * r, 0, r, "#ffe08a", c, mezcla(c, "#5a1200", 0.45));
      g.beginPath();
      g.ellipse(x * r, 0, rx * r, r * 0.72, 0, 0, 7);
      g.fill();
    }
    g.fillStyle = "#3a1200";
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(s * r * 0.46, 0);
      g.lineTo(s * r * 0.3, -r * 0.28);
      g.lineTo(s * r * 0.12, 0);
      g.fill();
    }
    g.beginPath();
    g.moveTo(-r * 0.4, r * 0.2);
    g.quadraticCurveTo(0, r * 0.62, r * 0.4, r * 0.2);
    g.quadraticCurveTo(0, r * 0.36, -r * 0.4, r * 0.2);
    g.fill();
  },
  baya(g, r, c) {
    for (const [x, y] of [
      [-0.42, 0.1],
      [0.42, 0.14],
      [0, -0.38],
    ])
      disco(
        g,
        x * r,
        y * r,
        r * 0.46,
        radial(g, x * r, y * r, r * 0.46, "#ffd0d0", "#ff2a42", "#7a0018")
      );
  },
};

export function flor(g, tipo, x, y, r, color, ang = 0) {
  en(g, x, y, ang, () => FLORES[tipo](g, r, color));
}

/* esfera de vidrio colgante (Navidad) */
export function esfera(g, x, y, r, color) {
  g.fillStyle = grad(g, x - r, 0, x + r, 0, "#b8860b", "#fff1a8", "#a8740a");
  g.fillRect(x - r * 0.25, y - r * 1.32, r * 0.5, r * 0.42);
  disco(
    g,
    x,
    y,
    r,
    radial(
      g,
      x,
      y,
      r,
      "#ffffff",
      mezcla(color, "#ffffff", 0.35),
      color,
      mezcla(color, "#04123a", 0.5)
    )
  );
  g.strokeStyle = "rgba(255,255,255,.75)";
  g.lineWidth = r * 0.12;
  g.beginPath();
  g.arc(x, y, r * 0.72, 0.35, 1.5);
  g.stroke();
  disco(g, x - r * 0.38, y - r * 0.4, r * 0.18, "#fff");
}

/* montoncito de nieve apoyado sobre una arista superior */
export function nieve(g, x, y, ancho, alto) {
  g.fillStyle = grad(g, 0, y - alto, 0, y + alto * 0.5, "#ffffff", "#ffffff", "#c4e2ff");
  g.beginPath();
  g.moveTo(x, y + alto * 0.15);
  g.bezierCurveTo(
    x - alto * 0.25,
    y - alto,
    x + ancho * 0.25,
    y - alto * 0.85,
    x + ancho * 0.5,
    y - alto * 0.8
  );
  g.bezierCurveTo(
    x + ancho * 0.75,
    y - alto * 1.1,
    x + ancho + alto * 0.25,
    y - alto * 0.8,
    x + ancho,
    y + alto * 0.15
  );
  g.quadraticCurveTo(x + ancho * 0.86, y + alto * 0.75, x + ancho * 0.72, y + alto * 0.2);
  g.quadraticCurveTo(x + ancho * 0.52, y - alto * 0.05, x + ancho * 0.36, y + alto * 0.28);
  g.quadraticCurveTo(x + ancho * 0.22, y + alto * 0.6, x, y + alto * 0.15);
  g.fill();
}

/* asta de reno (espejo con lado = -1) */
export function asta(g, x, y, t, lado) {
  g.save();
  g.translate(x, y);
  g.scale(lado, 1);
  g.lineCap = "round";
  for (const [color, w] of [
    ["#6b3a14", 0.25],
    ["#c98a45", 0.17],
    ["rgba(255,236,200,.85)", 0.05],
  ]) {
    g.strokeStyle = color;
    g.lineWidth = t * w;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-t * 0.1, -t * 0.6, -t * 0.55, -t * 0.95);
    g.moveTo(-t * 0.08, -t * 0.4);
    g.lineTo(t * 0.25, -t * 0.82);
    g.moveTo(-t * 0.28, -t * 0.7);
    g.lineTo(-t * 0.72, -t * 0.62);
    g.stroke();
  }
  g.restore();
}

/* oscurece y enfría todo lo pintado (para la noche) */
export function anochecer(g, fuerza = 0.34) {
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = alfa("#0a1660", fuerza);
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.globalCompositeOperation = "source-over";
}
