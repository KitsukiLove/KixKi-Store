/* Estilo XP 2027, «Isla KixKi» (Frutiger Aero): isla, ciudad de cristal, peces, burbujas, iconos de vidrio y letrero brillante. */
import { $, rnd, reducirMovimiento } from "../../core/util.js";

const R = document.documentElement;
const xp = () => R.dataset.style === "xp" && !R.classList.contains("ny-fondo");

/* ---------- iconos: carpeta (o esfera) de vidrio con un símbolo blanco ---------- */
const I = {
  tiendas: [145, "M15 23h18l-2 13H17zM19 23a5 6 0 0110 0", 1], importante: [45, "M24 17l3 7h7l-6 5 2 8-6-4-6 4 2-8-6-5h7z", 1],
  control: [215, "M15 24h18M15 33h18M20 20v8M29 29v8", 1], utilidad: [190, "M18 36l10-10a6 6 0 108-7l-4 4-4-4 4-4", 1],
  pantalla: [205, "M14 20h20v13H14zM20 38h8", 1], privacidad: [265, "M17 27h14v10H17zM20 27v-3a4 5 0 018 0v3", 1],
  fotos: [95, "M13 37l8-11 6 7 4-4 5 8zM30 21h1", 1], internet: [200, "M24 18a10 10 0 100 20 10 10 0 100-20M14 28h20M24 18q-9 10 0 20q9-10 0-20", 1],
  dia: [25, "M15 21h18v16H15zM15 26h18M20 18v5M28 18v5", 1], emulacion: [280, "M14 25h20l3 11-6-3H17l-6 3zM18 27v5M16 29h5M30 29h1", 1],
  decoracion: [320, "M31 17L21 29M20 30q-6 0-6 8q9 1 9-5", 1], musica: [335, "M20 36V20l13-3v16M20 36a3 3 0 11-1-3M33 33a3 3 0 11-1-3", 1],
  teclados: [230, "M13 23h22v13H13zM17 27h1M23 27h1M29 27h1M18 32h12", 1], mensajeria: [120, "M14 21h20v12H23l-7 5v-5h-2z", 1],
  sistemas: [220, "M16 20h16v11H16zM12 36h24", 1], folder: [200, "", 1],
  favs: [45, "M24 13l4 8h9l-7 6 3 9-9-5-9 5 3-9-7-6h9z"], home: [145, "M13 25l11-10 11 10M17 23v12h14V23"],
  search: [200, "M21 13a8 8 0 100 16 8 8 0 100-16M27 27l8 8"], more: [215, "M15 24h1M24 24h1M33 24h1"],
  moon: [245, "M28 13a12 12 0 108 17 10 10 0 01-8-17z"], sun: [42, "M24 18a6 6 0 100 12 6 6 0 100-12M24 11v3M24 34v3M11 24h3M34 24h3"],
  download: [145, "M24 13v17M17 24l7 7 7-7M15 36h18"], info: [210, "M24 22v13M24 15h.1"], check: [130, "M14 25l7 7 13-15"],
  news: [25, "M15 16h18v17H15zM19 22h10M19 27h10"], packs: [30, "M14 19l10-5 10 5v12l-10 5-10-5zM14 19l10 5 10-5M24 24v12"],
  trofeo: [45, "M17 14h14v8a7 8 0 01-14 0zM24 30v6M18 36h12"],
};
function icono(h, d, carpeta) {
  const base = carpeta
    ? "<path d='M4 12q0-4 4-4h11l5 5h16q4 0 4 4v22q0 4-4 4H8q-4 0-4-4z' fill='url(#a)'/><rect x='5' y='17' width='38' height='25' rx='5' fill='url(#a)' stroke='white' stroke-opacity='.8'/>"
    : "<circle cx='24' cy='24' r='21' fill='url(#a)' stroke='white' stroke-opacity='.8'/>";
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><linearGradient id='a' x1='0' y1='0' x2='0' y2='1'><stop stop-color='hsl(${h},95%,80%)'/><stop offset='.55' stop-color='hsl(${h},85%,48%)'/><stop offset='1' stop-color='hsl(${h},90%,64%)'/></linearGradient>${base}<path d='${d}' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/><ellipse cx='24' cy='${carpeta ? 22 : 13}' rx='${carpeta ? 17 : 14}' ry='5.5' fill='white' opacity='.4'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* ---------- letrero de vidrio ---------- */
function letrero() {
  const logo = $(".lw");
  if (!logo || $(".al", logo)) return;
  const letras = (t, x, y, paso, c) => [...t].map((l, i) => `<text class="${c}" x="${x + i * paso[i % paso.length]}" y="${y}">${l}</text>`).join("");
  logo.insertAdjacentHTML("beforeend", `<svg class="al" viewBox="0 0 320 170" role="img" aria-label="KixKi Store">
  <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e9ffb8"/><stop offset=".48" stop-color="#6fdc2c"/><stop offset=".52" stop-color="#2fae12"/><stop offset="1" stop-color="#9af25a"/></linearGradient>
  <linearGradient id="az" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e6fbff"/><stop offset=".48" stop-color="#52c8ff"/><stop offset=".52" stop-color="#0a84e0"/><stop offset="1" stop-color="#6fe6ff"/></linearGradient></defs>
  ${[["K",22],["i",84],["x",114],["K",170],["i",232]].map(([l, x]) => `<text class="k" x="${x}" y="98">${l}</text>`).join("")}
  ${letras("Store", 92, 152, [30], "s")}
  <path d="M236 22q34-26 52-6q-22 28-52 6z" fill="url(#ag)" stroke="#fff" stroke-width="3"/>
  ${[[14,30,11],[300,92,14],[46,140,8],[268,146,6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#bfefff55" stroke="#fff"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 4}" fill="#fff"/>`).join("")}</svg>`);
}

/* ---------- escena ---------- */
let cv, g, W, H, raf, ultimo = 0;
const burbujas = Array.from({ length: 24 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(6, 24), v: rnd(0.0004, 0.0013) }));
const peces = Array.from({ length: 5 }, (_, i) => ({ y: 0.79 + i * 0.04, v: rnd(20, 45) * (i % 2 ? 1 : -1), c: ["#ff8a1e", "#ffd21e", "#ff6fb0", "#ffb020", "#9be83a"][i], e: rnd(0.7, 1.2), d: rnd(0, 900) }));
const degradado = (y0, y1, ...c) => {
  const d = g.createLinearGradient(0, y0, 0, y1);
  c.forEach((k, i) => d.addColorStop(i / (c.length - 1), k));
  return d;
};
const ovalo = (x, y, rx, ry, c) => ((g.fillStyle = c), g.beginPath(), g.ellipse(x, y, rx, ry, 0, 0, 7), g.fill());
const burbuja = (x, y, r) => {
  ovalo(x, y, r, r, "rgba(210,245,255,.18)");
  g.strokeStyle = "rgba(255,255,255,.75)";
  g.stroke();
  ovalo(x - r * 0.35, y - r * 0.4, r * 0.28, r * 0.17, "#fff");
};

function pintar(s) {
  const noche = R.dataset.theme === "dark", mar = H * 0.74, cx = W / 2, ancho = Math.min(W * 0.72, 620);
  g.fillStyle = degradado(0, mar, ...(noche ? ["#020b2e", "#0b3a7a", "#1e86b8"] : ["#0a5fd0", "#3fb6f5", "#d9fbff"]));
  g.fillRect(0, 0, W, H);
  /* estelas de aurora */
  for (let i = 0; i < 3; i++) {
    g.strokeStyle = ["rgba(255,255,255,.22)", "rgba(140,255,170,.22)", "rgba(255,160,220,.18)"][i];
    g.lineWidth = 34 - i * 8;
    g.beginPath();
    g.moveTo(-40, H * (0.24 + i * 0.07));
    g.bezierCurveTo(W * 0.3, H * 0.05 + Math.sin(s / 4 + i) * 30, W * 0.6, H * 0.45, W + 40, H * (0.1 + i * 0.05));
    g.stroke();
  }
  /* ciudad de cristal con el 2027 */
  [46, 80, 118, 96, 140, 72, 52].forEach((h, i) => {
    const x = cx - 147 + i * 42;
    g.fillStyle = degradado(mar - 60 - h, mar - 30, "rgba(235,255,255,.95)", "rgba(70,170,235,.55)");
    g.beginPath();
    g.roundRect(x, mar - 50 - h, 32, h + 20, [14, 14, 0, 0]);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.6)";
    g.fillRect(x + 5, mar - 40 - h, 5, h);
  });
  g.fillStyle = "#fff";
  g.font = "bold 16px 'Segoe UI',sans-serif";
  g.textAlign = "center";
  g.fillText("2027", cx + 21, mar - 196);
  /* isla flotante */
  ovalo(cx, mar + 10, ancho / 2, 46, degradado(mar - 30, mar + 60, "#a8743c", "#4a2c14"));
  ovalo(cx, mar - 12, ancho / 2 + 8, 44, degradado(mar - 60, mar + 30, noche ? "#5fbf5a" : "#d6ff6a", "#2f9a1c", "#14600f"));
  ovalo(cx - ancho * 0.16, mar - 36, ancho * 0.2, 9, "rgba(255,255,255,.28)");
  /* mar */
  for (let k = 0; k < 3; k++) {
    const y = mar + 30 + k * 26;
    g.fillStyle = degradado(y, H, ["rgba(90,225,240,.75)", "rgba(20,160,220,.8)", "rgba(5,100,190,.9)"][k], "#03407a");
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, y + Math.sin(x / 70 + s * (1 + k * 0.4) + k) * 7);
    g.lineTo(W, H);
    g.fill();
  }
  peces.forEach((p) => {
    const x = ((((s * p.v + p.d) % (W + 120)) + W + 120) % (W + 120)) - 60, y = H * p.y + Math.sin(s * 2 + p.d) * 6, d = Math.sign(p.v), e = p.e;
    ovalo(x, y, 20 * e, 11 * e, p.c);
    g.beginPath();
    g.moveTo(x - d * 16 * e, y);
    g.lineTo(x - d * 32 * e, y - 11 * e);
    g.lineTo(x - d * 32 * e, y + 11 * e);
    g.fill();
    ovalo(x, y, 4 * e, 11 * e, "#fff");
    ovalo(x + d * 11 * e, y - 3 * e, 2.5, 2.5, "#123");
  });
  /* Kixki de paseo en su burbuja */
  const kx = ((s * 14) % (W + 160)) - 80, ky = H * 0.5 + Math.sin(s) * 18;
  [[-10, 0, 13], [0, -6, 14], [10, 0, 13], [0, 5, 14]].forEach(([x, y, r]) => ovalo(kx + x, ky + y, r, r, "#fff"));
  ovalo(kx + 17, ky - 2, 10, 11, "#f3c9a8");
  ovalo(kx + 20, ky - 4, 2.2, 3, "#2b1a5e");
  burbuja(kx + 4, ky, 38);
  burbujas.forEach((b) => {
    if (!reducirMovimiento()) b.y = b.y < -0.05 ? 1.05 : b.y - b.v;
    burbuja(b.x * W + Math.sin(s + b.r) * 9, b.y * H, b.r);
  });
}

function cuadro(t) {
  raf = requestAnimationFrame(cuadro);
  if (t - ultimo < 33) return;
  ultimo = t;
  if (W !== innerWidth || H !== innerHeight) (W = cv.width = innerWidth), (H = cv.height = innerHeight);
  pintar(t / 1000);
}

let estilo, puesto = false;
function aplicar() {
  if (xp() === puesto) return;
  puesto = xp();
  cancelAnimationFrame(raf);
  R.classList.toggle("aero", puesto);
  if (puesto) {
    letrero();
    W = 0;
    document.body.prepend(cv);
    raf = requestAnimationFrame(cuadro);
  } else cv.remove();
}

let montado = false;
export function iniciar() {
  if (montado) return;
  montado = true;
  const hoja = document.createElement("link");
  hoja.rel = "stylesheet";
  hoja.href = "css/xp/aero.css";
  estilo = document.createElement("style");
  const vars = Object.entries(I).map(([n, a]) => `--xpi-${n}:${icono(...a)}!important`).join(";");
  estilo.textContent = `html.aero,html.aero body{${vars}}`;
  document.head.append(hoja, estilo);
  cv = document.createElement("canvas");
  cv.id = "aero";
  cv.setAttribute("aria-hidden", "true");
  g = cv.getContext("2d");
  /* tocar una burbuja del fondo la revienta */
  addEventListener("pointerdown", (e) => {
    if (!puesto || e.target.closest("button,a,input,select,.panel")) return;
    const b = burbujas.find((q) => Math.hypot(q.x * W - e.clientX, q.y * H - e.clientY) < q.r + 12);
    if (b) (b.y = 1.05), (b.x = Math.random());
  });
  new MutationObserver(aplicar).observe(R, { attributeFilter: ["data-style", "class"] });
  aplicar();
}
