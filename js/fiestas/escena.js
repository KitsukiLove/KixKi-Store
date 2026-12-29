/* Decorado 2.5D de Año Nuevo: cielo, ciudad lejana, ciudad con río y balcón. Cada capa es un lienzo. */
const R = Math.random;
const grad = (g, x0, y0, x1, y1, ...c) => {
  const l = g.createLinearGradient(x0, y0, x1, y1);
  c.forEach((v, i) => l.addColorStop(i / (c.length - 1), v));
  return l;
};
const cara = (g, color, ...p) => {
  g.fillStyle = color;
  g.beginPath();
  p.forEach(([x, y]) => g.lineTo(x, y));
  g.fill();
};
const luz = (g, x, y, r, color) => {
  const l = g.createRadialGradient(x, y, 0, x, y, r);
  l.addColorStop(0, color);
  l.addColorStop(1, "#0000");
  g.fillStyle = l;
  g.fillRect(x - r, y - r, r * 2, r * 2);
};

const mezcla = (a, b, k) => `rgb(${a.map((v, i) => (v + (b[i] - v) * k) | 0)})`;
const BRUMA = [132, 78, 140];
const linea = (g, color, ancho, ...p) => {
  g.strokeStyle = color;
  g.lineWidth = ancho;
  g.beginPath();
  p.forEach(([x, y]) => g.lineTo(x, y));
  g.stroke();
};

/* ciudad vista desde arriba: cajas 3D proyectadas, de lejos a cerca */
function ciudad(g, W, H, hy) {
  const F = H * 0.9, C = 60;
  const P = (x, y, z) => [W / 2 + (F * x) / z, hy + (F * (C - y)) / z];
  const suelo = hy + (F * C) / 1800;
  g.fillStyle = grad(g, 0, suelo, 0, H, "#6b3f78", "#1a1240", "#080620");
  g.fillRect(-20, suelo, W + 40, H - suelo);
  const calle = (x) => Math.abs((((x + 22) % 110) + 110) % 110 - 55) < 11;
  /* avenidas con faros y luces traseras */
  for (let x = -1463; x < 1500; x += 110) {
    linea(g, "#ffb45e55", 5, P(x, 0, 1800), P(x, 0, 90));
    for (let z = 100; z < 1500; z *= 1.045)
      for (const [dx, col] of [[-4, "#fff3c4"], [4, "#ff5d6e"]])
        if (R() < 0.6) linea(g, col, Math.min(3, 500 / z), P(x + dx, 0, z), P(x + dx, 0, z * 1.015));
  }
  const rio = [330, 440];
  let puente = false, torre = false;
  const caja = (x, z, w, d, h, luces) => {
    const k = Math.min(1, z / 1700);
    const lx = x > 0 ? x : x + w;
    cara(g, mezcla([22, 15, 54], BRUMA, k), P(lx, h, z), P(lx, h, z + d), P(lx, 0, z + d), P(lx, 0, z));
    cara(g, mezcla([104, 82, 168], BRUMA, k), P(x, h, z), P(x + w, h, z), P(x + w, h, z + d), P(x, h, z + d));
    const [a, t] = P(x, h, z), [b, base] = P(x + w, 0, z);
    g.fillStyle = mezcla([44, 29, 92], BRUMA, k);
    g.fillRect(a, t, b - a, base - t);
    linea(g, "#c9b6ff55", 1, [a, t], [b, t]);
    const paso = z < 260 ? 7 : 5, tam = Math.max(1.2, Math.min(3.5, 420 / z));
    for (let i = a + 2; i < b - tam; i += paso)
      for (let j = t + 3; j < Math.min(base - 2, H); j += paso)
        if (R() < luces) {
          g.fillStyle = R() < 0.75 ? "#ffd98a" : R() < 0.5 ? "#9fe8ff" : "#ff9ec8";
          g.fillRect(i, j, tam, tam);
        }
  };
  for (let z = 1700; z > 95; z *= 0.925) {
    if (!torre && z < 560) {
      torre = true;
      const x = -70;
      caja(x, z, 26, 24, 75, 0.5);
      caja(x + 5, z + 4, 16, 16, 100, 0.55);
      linea(g, "#e9ddff", 2, P(x + 13, 100, z + 4), P(x + 13, 128, z + 4));
      luz(g, ...P(x + 13, 128, z + 4), 14, "#ff5d8f");
    }
    if (z < rio[1] && z > rio[0]) {
      if (!puente) {
        puente = true;
        const [, y0] = P(0, 0, rio[1]), [, y1] = P(0, 0, rio[0]);
        g.fillStyle = grad(g, 0, y0, 0, y1, "#8a5aa0", "#17245a");
        g.fillRect(-20, y0, W + 40, y1 - y0);
        for (let i = 0; i < W / 3; i++) {
          g.fillStyle = ["#ffd98a88", "#ff9ec866", "#9fe8ff66"][i % 3];
          g.fillRect(R() * W, y0 + R() * (y1 - y0), 2 + R() * 10, 1.5);
        }
        const x = 40;
        cara(g, "#1b1145", P(x, 6, rio[1]), P(x + 16, 6, rio[1]), P(x + 16, 6, rio[0]), P(x, 6, rio[0]));
        for (const lado of [x, x + 16])
          for (let q = rio[0]; q <= rio[1]; q += 9) luz(g, ...P(lado, 8, q), 5, "#ffd45e");
      }
      continue;
    }
    const medio = ((W / 2 + 40) * z) / F;
    for (let x = -Math.ceil(medio / 22) * 22; x < medio; x += 22) {
      if (calle(x + 8) || R() < 0.08) continue;
      const alto = R() < 0.05 && z > 220 ? 50 + R() * 30 : 5 + R() * R() * (z < 200 ? 24 : 36);
      caja(x, z, 11 + R() * 6, z * 0.045, alto, 0.12 + R() * 0.3);
    }
  }
}

/* terraza en lo alto de nuestra torre: suelo, fachada que cae, barandal de cristal y luces */
function balcon(g, W, H) {
  const riel = H * 0.79, piso = H * 0.89, fin = W + 14;
  g.fillStyle = grad(g, 0, piso, 0, H, "#6b529e", "#33235f");
  g.fillRect(-20, piso, W + 40, H - piso);
  for (let i = -8; i <= 8; i++) linea(g, "#2a1c55", 2, [W / 2 + i * W * 0.11, piso], [W / 2 + i * W * 0.2, H]);
  linea(g, "#e9ddff", 4, [-20, piso], [W + 20, piso]);
  /* cristal */
  g.fillStyle = grad(g, 0, riel, 0, piso, "#bfe4ff30", "#bfe4ff0a");
  g.fillRect(-20, riel, fin + 20, piso - riel);
  for (let x = 6; x <= fin; x += (fin - 6) / 4) {
    linea(g, "#ffffff2e", 9, [x + 46, riel + 8], [x + 20, piso - 6]);
    g.fillStyle = grad(g, x - 4, 0, x + 4, 0, "#f4edff", "#5f46a0");
    g.fillRect(x - 4, riel, 8, piso - riel);
  }
  linea(g, "#f4edff", 9, [-20, riel], [fin, riel], [fin + 4, riel + 3]);
  linea(g, "#6b529e", 4, [-20, riel + 7], [fin, riel + 7]);
  /* guirnalda de luces */
  linea(g, "#150d33", 2, ...Array.from({ length: 21 }, (_, i) => [-20 + ((W + 40) * i) / 20, 8 + (i / 20) * (1 - i / 20) * H * 0.22]));
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, x = -20 + (W + 40) * t, y = 13 + t * (1 - t) * H * 0.22;
    luz(g, x, y, 16, "#ffd45e99");
    g.fillStyle = "#fff3c4";
    g.fillRect(x - 3, y - 3, 6, 7);
  }
}

export function pintar([cielo, lejos, medio, frente], W, H) {
  const [c, l, m, f] = [cielo, lejos, medio, frente].map((k) => {
    k.width = W + 40;
    k.height = H;
    const g = k.getContext("2d");
    g.translate(20, 0);
    return g;
  });
  const hy = H * 0.48;
  c.fillStyle = grad(c, 0, 0, 0, H * 0.56, "#07061f", "#231856", "#7a3f8c", "#f08aa8");
  c.fillRect(-20, 0, W + 40, H);
  for (let i = 0; i < W * 0.3; i++) {
    c.fillStyle = `rgba(255,255,255,${R()})`;
    c.fillRect(R() * W, R() * H * 0.4, 1.5, 1.5);
  }
  luz(c, W * 0.82, H * 0.11, 80, "#cdbbff66");
  c.fillStyle = "#fff4d6";
  c.beginPath();
  c.arc(W * 0.82, H * 0.11, 22, 0, 7);
  c.fill();
  /* montañas y horizonte */
  for (const [alto, color] of [[0.09, "#8d5591"], [0.05, "#6c427f"]])
    cara(l, color, [-20, H * 0.56], ...Array.from({ length: 13 }, (_, i) => [-20 + ((W + 40) * i) / 12, hy - R() * H * alto]), [W + 20, H * 0.56]);
  ciudad(m, W, H, hy);
  luz(l, W / 2, hy, W * 0.7, "#ffb0c866");
  balcon(f, W, H);
}
