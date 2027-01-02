/* Tocar el logo: una escena propia por fondo, con las letras como protagonistas. */
import { $, rnd, reducirMovimiento } from "../../core/util.js";

const P = 4, META = ["fiesta27", "primavera", "valle", "verano", "otono", "invierno", "halloween", "navidad"];
const C = { k: "#2b1a5e", w: "#fff8ee", y: "#ffd45e", r: "#f0455a", p: "#ff8fc7", b: "#6fb2ff", v: "#5cc46a", o: "#ff9b2f", l: "#b79bff", c: "#9a5a2c" };
const S = {
  oveja: [".wwww...", "wwwwwkk.", "wwwwwkwk", "wwwwwkk.", ".k..k..."],
  trineo: ["r......", "rr..yyy", "rrrrrrr", ".k...k.", "kkkkkkk"],
  regalo: [".y.y.", "rryrr", "yyyyy", "rryrr"],
  flor: [".p.", "pyp", ".p."],
  pato: [".yy..", ".ykoo", "yyyy.", "yyyyy"],
  hoja: [".oo", "oor", "c.."],
  ojo: ["y.y", "y.y"],
  murci: ["k.....k", "kk.k.kk", "kkkkkkk", "..k.k.."],
  corona: ["y.y.y", "yryby", "yyyyy"],
  estrella: ["..y..", ".yyy.", "yywyy", ".yyy.", "y...y"],
  flecha: ["p......c.", "ppcccccccw", "p......c."],
  corazon: [".r.r.", "rwrrr", "rrrrr", ".rrr.", "..r.."],
  calavera: [".www.", "wkwkw", "wwwww", ".wkw."],
  corcho: ["cc", "cc", "cc"],
};
const pinta = (g, n, x, y, e = P) =>
  S[n].forEach((f, j) => [...f].forEach((c, i) => {
    if (c === ".") return;
    g.fillStyle = C[c];
    g.fillRect(Math.round(x + i * e), Math.round(y + j * e), e, e);
  }));
const caja = (g, c, x, y, w = P, h = P) => ((g.fillStyle = c), g.fillRect(Math.round(x), Math.round(y), w, h));
const n = (i, k = 1) => Math.abs(Math.sin(i * 91.7 * k)) % 1; /* azar repetible */
const salto = (a) => [{ translate: "0 0" }, { translate: `0 ${-a}px` }, { translate: "0 0" }];

/* g: lienzo; s: segundos; b: caja del logo. letra: [fotogramas, duración, retraso entre letras] */
const ESCENAS = {
  navidad: { letra: [[{ filter: "none" }, { filter: "drop-shadow(0 0 3px #ffd45e) hue-rotate(110deg)" }, { filter: "none" }], 700, 110],
    pinta(g, s, b) { /* la oveja reparte regalos en trineo y se apilan bajo el letrero */
      const x = b.left - 90 + s * (b.width + 180) / 2.6, y = b.top - 28 + Math.sin(s * 5) * 6;
      pinta(g, "trineo", x, y); pinta(g, "oveja", x + 6, y - 14);
      for (let i = 0; i < 5; i++) { const t = s - 0.45 - i * 0.32; if (t > 0) pinta(g, "regalo", b.left + (i + 0.5) * b.width / 5.4, Math.min(b.bottom - 6, y + 300 * t * t)); }
    } },
  invierno: { letra: [[{ filter: "none" }, { filter: "brightness(1.6) saturate(.35)", offset: 0.15 }, { filter: "brightness(1.6) saturate(.35)", offset: 0.75 }, { filter: "none" }], 2600, 60],
    pinta(g, s, b) { /* se congela y el hielo se quiebra */
      for (let i = 0; i < 70; i++) { const x = b.left + n(i) * b.width, y = b.top + n(i, 2) * b.height, t = Math.max(0, s - 1.8);
        if (s * 45 > i) caja(g, i % 3 ? "#cdefff" : C.b, x + (n(i, 3) - 0.5) * 220 * t, y + 420 * t * t, P * (1 + (i % 3 === 0)), P); }
    } },
  primavera: { letra: [salto(5), 600, 90],
    pinta(g, s, b) { /* enredaderas que trepan y florecen */
      for (let v = 0; v < 6; v++) for (let i = 0; i < Math.min(16, s * 14 - v); i++) { const x = b.left + (v + 0.3) * b.width / 6 + Math.sin(i * 0.8 + v) * 9, y = b.bottom - i * b.height / 15;
        caja(g, C.v, x, y); if (i % 5 === 4) pinta(g, "flor", x - 4, y - 4, 3); }
    } },
  valle: { letra: [salto(-4), 260, 300],
    pinta(g, s, b) { /* contar ovejas: saltan el letrero una por una */
      for (let i = 0; i < 4; i++) { const t = (s - i * 0.5) / 1.4; if (t < 0 || t > 1) continue;
        const x = b.left - 40 + t * (b.width + 60), y = b.bottom - 20 - Math.sin(t * Math.PI) * (b.height + 30);
        pinta(g, "oveja", x, y); g.fillStyle = C.y; g.font = "bold 20px 'Pixelify Sans',monospace"; g.fillText(i + 1, x + 10, y - 6); }
    } },
  verano: { letra: [salto(9), 800, 100],
    pinta(g, s, b) { /* marea que sube con un patito y vuelve a bajar */
      const alto = Math.sin(Math.min(1, s / 3) * Math.PI) * b.height * 0.75;
      g.globalAlpha = 0.65;
      for (let x = 0; x < b.width; x += P) { const y = b.bottom - alto + Math.round(Math.sin(x / 18 + s * 7)) * P; caja(g, C.b, b.left + x, y, P, b.bottom - y); caja(g, C.w, b.left + x, y); }
      g.globalAlpha = 1; pinta(g, "pato", b.left + (s / 3) * (b.width - 20), b.bottom - alto - 12);
    } },
  otono: { letra: [[{ rotate: "0deg" }, { rotate: "-9deg" }, { rotate: "7deg" }, { rotate: "0deg" }], 900, 80],
    pinta(g, s, b) { /* ráfaga: las hojas hacen un remolino y Kixki sale del montón */
      for (let i = 0; i < 46; i++) { const a = s * 5 + i, r = Math.max(8, (2.2 - s) * b.width * 0.35 * n(i));
        const junta = s > 2; pinta(g, "hoja", b.left + b.width / 2 + (junta ? (n(i) - 0.5) * 90 : Math.cos(a) * r), junta ? b.bottom - n(i, 2) * 26 : b.top + b.height / 2 + Math.sin(a) * r * 0.45, 3); }
      if (s > 2.3) pinta(g, "oveja", b.left + b.width / 2 - 16, b.bottom - 20 - Math.min(24, (s - 2.3) * 90));
    } },
  halloween: { letra: [[{ opacity: 1 }, { opacity: 0.08, offset: 0.1 }, { opacity: 0.08, offset: 0.8 }, { opacity: 1 }], 2800, 0],
    pinta(g, s, b) { /* apagón: ojos en lo oscuro y estampida de murciélagos */
      if (s < 2.2) for (let i = 0; i < 6; i++) if (s > i * 0.2 && Math.sin(s * 9 + i) > -0.8) pinta(g, "ojo", b.left + n(i) * b.width, b.top + n(i, 2) * b.height);
      for (let i = 0; i < 14 && s > 2.2; i++) pinta(g, "murci", b.left + b.width / 2 + (n(i) - 0.5) * 520 * (s - 2.2), b.top + 30 - 200 * n(i, 2) * (s - 2.2) + Math.sin(s * 20 + i) * 6, 3);
    } },
  anonuevo: { letra: [salto(6), 300, 40],
    pinta(g, s, b) { /* brindis: salta el corcho y sube la espuma */
      const x = b.left + b.width / 2;
      pinta(g, "corcho", x + s * 90, b.top - 260 * s + 190 * s * s);
      for (let i = 0; i < 80; i++) { const t = s - n(i) * 1.2; if (t > 0) caja(g, i % 2 ? C.y : C.w, x + (n(i, 2) - 0.5) * 240 * t, b.top - 190 * t + 150 * t * t); }
    } },
  reyes: { letra: [salto(4), 900, 150],
    pinta(g, s, b) { /* la estrella guía cruza y quedan tres coronas */
      const t = Math.min(1, s / 1.8), x = b.left - 30 + t * (b.width + 20), y = b.top - 10 - Math.sin(t * Math.PI) * 60;
      for (let i = 1; i < 12; i++) caja(g, C.y, x - i * 7 * (1 - t), y + 8 + i * 2 * (1 - t));
      pinta(g, "estrella", x, y);
      for (let i = 0; i < 3; i++) if (s > 1.8 + i * 0.25) pinta(g, "corona", b.left + (i + 0.5) * b.width / 3.4, b.top - 12);
    } },
  amor: { letra: [[{ scale: "1" }, { scale: "1.14" }, { scale: "1" }, { scale: "1.09" }, { scale: "1" }], 800, 0],
    pinta(g, s, b) { /* flechazo y el letrero late */
      const y = b.top + b.height / 2;
      if (s < 0.7) pinta(g, "flecha", b.left - 220 + (s / 0.7) * 260, y);
      else for (let i = 0; i < 16; i++) pinta(g, "corazon", b.left + n(i) * b.width, y - (s - 0.7) * (50 + 90 * n(i, 2)), 3);
    } },
  muertos: { letra: [salto(7), 500, 130],
    pinta(g, s, b) { /* camino de cempasúchil y una calaverita que visita */
      for (let i = 0; i < Math.min(60, s * 30); i++) caja(g, i % 3 ? C.o : C.y, b.left - 20 + i * (b.width + 40) / 60, b.bottom - 4 + Math.sin(i) * 5, 6, 6);
      if (s > 1) pinta(g, "calavera", b.left - 20 + Math.min(1, (s - 1) / 2) * b.width, b.bottom - 26 - Math.abs(Math.sin(s * 7)) * 10);
    } },
};

let activo = false;
function escena(logo, k) {
  const e = ESCENAS[k];
  if (!e || activo || reducirMovimiento()) return;
  activo = true;
  const [fotos, dur, paso] = e.letra;
  logo.querySelectorAll(".wm g.gl, .al text").forEach((l, i) => l.animate(fotos, { duration: dur, delay: i * paso }));
  const cv = document.createElement("canvas");
  cv.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none";
  cv.width = innerWidth;
  cv.height = innerHeight;
  document.body.append(cv);
  const g = cv.getContext("2d"), t0 = performance.now();
  const cuadro = (t) => {
    const s = (t - t0) / 1000;
    g.clearRect(0, 0, cv.width, cv.height);
    if (s > 3.4) return void (cv.remove(), (activo = false));
    e.pinta(g, s, logo.getBoundingClientRect());
    requestAnimationFrame(cuadro);
  };
  requestAnimationFrame(cuadro);
}

function anotar(k) {
  try {
    const v = new Set(JSON.parse(localStorage.getItem("kixki-toques") || "[]")).add(k);
    localStorage.setItem("kixki-toques", JSON.stringify([...v]));
    if (META.every((m) => v.has(m))) window.KXQ?.grant?.("toques");
  } catch (e) {
    /* sin almacenamiento no se guarda el avance */
  }
}

export function iniciar() {
  const logo = $(".lw");
  logo.addEventListener("click", () => {
    const k = logo.dataset.k;
    anotar(k);
    escena(logo, k); /* fiesta27 usa los fuegos de fuegos-logo.js */
  });
}
