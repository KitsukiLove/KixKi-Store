/* Cabina del ascensor en píxeles (el mismo tamaño que los de las ovejas): acero, madera, espejo,
   barandal y botonera, en colores planos. */
import { caja, lienzo, pixel, suelo } from "./escena.js";

export function pintarAscensor(cv, W, H) {
  const g = lienzo(cv, W, H, pixel());
  const w = cv.width;
  const h = cv.height;
  const cw = Math.round(Math.min(w, h * 1.05));
  const x0 = Math.round((w - cw) / 2);
  const x1 = x0 + cw;
  const a = x0 + Math.round(cw * 0.14);
  const b = x1 - Math.round(cw * 0.14);
  const t = Math.round(h * 0.11);
  const s = Math.round(h * 0.69); /* suelo hondo: las ovejas pisan dentro de la cabina */
  const medio = Math.round(h * 0.5);
  caja(g, "#160f38", 0, 0, w, h);
  /* paredes laterales: columna a columna, así las diagonales salen escalonadas */
  for (const [fuera, dentro] of [[x0, a], [x1 - 1, b]]) {
    const n = Math.abs(dentro - fuera);
    for (let i = 0; i <= n; i++) {
      const x = fuera + Math.sign(dentro - fuera) * i;
      const k = i / n;
      const arriba = Math.round(t * k);
      const abajo = Math.round(h + (s - h) * k);
      const junta = i === Math.round(n * 0.45) || i === Math.round(n * 0.8);
      caja(g, junta ? "#555a78" : i < n / 2 ? "#767c9c" : "#9096b4", x, arriba, 1, abajo - arriba);
      caja(g, "#160f38", x, arriba, 1, 1);
      /* barandal en la pared */
      const r = Math.round(h * 0.71 + (h * 0.62 - h * 0.71) * k);
      caja(g, "#fffaf0", x, r, 1, 1);
      caja(g, "#a9aecb", x, r + 1, 1, 1);
      caja(g, "#d9dcea", x, abajo, 1, 1);
    }
  }
  /* techo con tres focos */
  for (let y = 0; y < t; y++) {
    const k = y / t;
    const izq = Math.round(x0 + (a - x0) * k);
    caja(g, "#d9dcea", izq, y, x1 - izq * 2 + x0 * 2 - x0, 1);
  }
  for (const k of [0.25, 0.5, 0.75]) {
    const x = Math.round(a + (b - a) * k);
    const y = Math.round(t * 0.5);
    caja(g, "#ffd45e", x - 3, y - 2, 6, 4);
    caja(g, "#fff4d6", x - 2, y - 1, 4, 2);
  }
  /* fondo: madera arriba, espejo abajo */
  caja(g, "#a8683f", a, t, b - a, medio - t);
  for (let x = a + 2; x < b; x += 5) caja(g, x % 2 ? "#8f5535" : "#bd7a4c", x, t, 1, medio - t);
  caja(g, "#6e3f2a", a, t, b - a, 2);
  caja(g, "#8fa8c4", a, medio, b - a, s - medio);
  const alto = s - medio;
  for (const [k, ancho] of [[0.18, 4], [0.3, 1], [0.68, 3]])
    for (let j = 0; j < alto; j++)
      caja(g, "#c4d6ea", Math.round(a + (b - a) * k + (alto - j) * 0.6), medio + j, ancho, 1);
  for (const x of [a, a + Math.round((b - a) / 3), a + Math.round(((b - a) * 2) / 3), b - 1])
    caja(g, "#d9dcea", x, t, 1, s - t);
  caja(g, "#d9dcea", a, medio, b - a, 1);
  const riel = Math.round(h * 0.62);
  caja(g, "#160f38", a, riel - 1, b - a, 4);
  caja(g, "#fffaf0", a, riel, b - a, 1);
  caja(g, "#a9aecb", a, riel + 1, b - a, 1);
  /* suelo de baldosas en perspectiva, hacia el mismo punto de fuga que las paredes */
  const borde = (y) => Math.round(a + (x0 - a) * ((y - s) / (h - s)));
  suelo(g, {
    y0: s, y1: h, cx: w / 2, horizonte: s + ((w / 2 - a) * (h - s)) / (x0 - a),
    lados: (y) => [borde(y), x0 + x1 - borde(y)],
    colores: ["#4a4270", "#3a3359"], ancho: 12, alto: 6,
  });
  caja(g, "#241d42", a, s, b - a, 3);
  caja(g, "#d9dcea", a, s, b - a, 1);
  /* botonera en la pared derecha */
  const bx = Math.round(b + (x1 - b) * 0.28);
  const by = Math.round(h * 0.3);
  const pw = Math.min(8, Math.max(6, Math.round((x1 - b) * 0.55)));
  caja(g, "#160f38", bx - 1, by - 1, pw + 2, 22);
  caja(g, "#d9dcea", bx, by, pw, 20);
  for (let f = 0; f < 6; f++)
    for (const dx of [1, pw - 3]) caja(g, f === 0 && dx === 1 ? "#ffb02e" : "#555a78", bx + dx, by + 2 + f * 3, 2, 2);
}
