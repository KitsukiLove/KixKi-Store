/* Cabina del ascensor en perspectiva: acero cepillado, madera, espejo, barandal y botonera. */
export function pintarAscensor(cv, W, H) {
  cv.width = W;
  cv.height = H;
  const g = cv.getContext("2d");
  const cw = Math.min(W, H * 1.05), x0 = (W - cw) / 2, x1 = x0 + cw;
  const a = x0 + cw * 0.14, b = x1 - cw * 0.14, t = H * 0.11, s = H * 0.78;
  const grad = (ax, ay, bx, by, ...c) => {
    const l = g.createLinearGradient(ax, ay, bx, by);
    c.forEach((v, i) => l.addColorStop(i / (c.length - 1), v));
    return l;
  };
  const poli = (color, ...p) => {
    g.fillStyle = color;
    g.beginPath();
    p.forEach(([x, y]) => g.lineTo(x, y));
    g.fill();
  };
  const linea = (color, ancho, ...p) => {
    g.strokeStyle = color;
    g.lineWidth = ancho;
    g.beginPath();
    p.forEach(([x, y]) => g.lineTo(x, y));
    g.stroke();
  };
  /* vetas finas: metal cepillado o madera */
  const vetas = (x, y, w, h, n, c1, c2) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = Math.random() < 0.5 ? c1 : c2;
      g.fillRect(x + Math.random() * w, y, Math.random() * 1.6 + 0.4, h);
    }
  };
  g.fillStyle = "#0d0d11";
  g.fillRect(0, 0, W, H);
  /* paredes laterales con juntas */
  for (const [fx, bx] of [[x0, a], [x1, b]]) {
    g.save();
    poli(grad(fx, 0, bx, 0, "#55585f", "#c9ccd2", "#83868e"), [fx, 0], [bx, t], [bx, s], [fx, H]);
    g.clip();
    vetas(Math.min(fx, bx), 0, Math.abs(bx - fx), H, 160, "#ffffff14", "#00000014");
    g.restore();
    for (const u of [0.45, 0.8]) linea("#3c3f45", 2, [fx + (bx - fx) * u, t * u], [fx + (bx - fx) * u, H + (s - H) * u]);
  }
  /* techo con focos */
  poli(grad(0, 0, 0, t, "#aeb1b7", "#eef0f2"), [x0, 0], [x1, 0], [b, t], [a, t]);
  for (const k of [0.25, 0.5, 0.75]) {
    const x = a + (b - a) * k;
    const halo = g.createRadialGradient(x, t * 0.55, 0, x, t * 0.55, cw * 0.14);
    halo.addColorStop(0, "#fff8e6cc");
    halo.addColorStop(1, "#fff8e600");
    g.fillStyle = halo;
    g.fillRect(x - cw * 0.14, 0, cw * 0.28, H * 0.3);
    g.fillStyle = "#fff";
    g.beginPath();
    g.ellipse(x, t * 0.55, cw * 0.03, t * 0.14, 0, 0, 7);
    g.fill();
  }
  /* fondo: madera arriba, espejo abajo */
  const medio = H * 0.5;
  g.fillStyle = grad(a, t, b, medio, "#6d4128", "#a96c42", "#70432a");
  g.fillRect(a, t, b - a, medio - t);
  vetas(a, t, b - a, medio - t, 220, "#3a1f1233", "#ffd2a01c");
  g.fillStyle = grad(a, medio, b, s, "#6f7b86", "#c3ced6", "#7c8893", "#a9b4be", "#66717c");
  g.fillRect(a, medio, b - a, s - medio);
  poli("#ffffff2a", [a + (b - a) * 0.15, s], [a + (b - a) * 0.38, medio], [a + (b - a) * 0.48, medio], [a + (b - a) * 0.25, s]);
  for (const x of [a, a + (b - a) / 3, a + ((b - a) * 2) / 3, b]) linea("#d9dce0", 3, [x, t], [x, s]);
  linea("#e8eaed", 6, [a, medio], [b, medio]);
  /* suelo de granito */
  poli(grad(0, s, 0, H, "#1d1d22", "#4a4a52"), [a, s], [b, s], [x1, H], [x0, H]);
  for (let i = 0; i < cw * 1.5; i++) {
    const v = Math.random(), y = s + (H - s) * v, izq = a + (x0 - a) * v;
    g.fillStyle = Math.random() < 0.5 ? "#ffffff38" : "#c9a98a44";
    g.fillRect(izq + Math.random() * (b + (x1 - b) * v - izq), y, 2, 2);
  }
  linea("#c9ccd2", 3, [x0, H], [a, s], [b, s], [x1, H]);
  /* barandal cromado */
  const r = H * 0.62;
  for (const [color, ancho, dy] of [["#0006", 9, 9], ["#8b9098", 11, 0], ["#fff", 3, -3]])
    linea(color, ancho, [x0, r + H * 0.09 + dy], [a, r + dy], [b, r + dy], [x1, r + H * 0.09 + dy]);
  /* botonera en la pared derecha */
  const P = (u, v) => {
    const x = x1 + (b - x1) * u, arriba = t * u, abajo = H + (s - H) * u;
    return [x, arriba + (abajo - arriba) * v];
  };
  poli(grad(P(0.75, 0)[0], 0, P(0.3, 0)[0], 0, "#e3e5e8", "#9a9ea6"), P(0.3, 0.28), P(0.75, 0.3), P(0.75, 0.66), P(0.3, 0.7));
  for (let f = 0; f < 6; f++)
    for (const u of [0.43, 0.62]) {
      const [x, y] = P(u, 0.34 + f * 0.055);
      const luz = f === 0 && u === 0.43;
      g.fillStyle = luz ? "#ffb02e" : "#e9ebee";
      g.strokeStyle = luz ? "#fff0c0" : "#4b4f56";
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(x, y, cw * 0.011, cw * 0.015, 0, 0, 7);
      g.fill();
      g.stroke();
    }
  return { izq: a, ancho: b - a, arriba: t, cab: cw };
}
