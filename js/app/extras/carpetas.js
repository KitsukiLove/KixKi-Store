/* Escritorio de PC: mover y decorar carpetas, y Kixki metiéndose dentro. Todo queda en este navegador. */
import { idioma } from "../../core/util.js";
import { guardar, leer } from "../../core/store.js";
import { DSK } from "../escritorio/vista.js";
import { aplicar, selector } from "./estilos-carpeta.js";

const t = (es, en) => (idioma() === "en" ? en : es);
const CLAVE = "kixki-escritorio";
const FILA = 106,
  COL = 102;
let est, desk, ventana;
const salvar = () => guardar(CLAVE, est);
const el = (tag, clase, texto) => {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto) n.textContent = texto;
  return n;
};
const boton = (texto, clic, clase = "cp-b") => {
  const b = el("button", clase, texto);
  b.type = "button";
  b.onclick = clic;
  return b;
};
const carpetas = () => [...desk.querySelectorAll(".di")];
const idDe = (d) => d.dataset.id;
const filas = () => Math.max(3, Math.floor((innerHeight - 130) / FILA));

/* cada carpeta en su celda: la guardada si cabe y está libre; si no, el primer hueco */
function colocar() {
  const n = filas(),
    usadas = new Set(),
    celdas = new Map();
  desk.style.setProperty("--filas", n);
  carpetas().forEach((d) => {
    const p = est.pos[idDe(d)];
    if (p && p[1] < n && !usadas.has(p.join())) {
      usadas.add(p.join());
      celdas.set(d, p);
    }
  });
  let i = 0;
  carpetas().forEach((d) => {
    let p = celdas.get(d);
    while (!p) {
      const q = [Math.floor(i / n), i % n];
      i++;
      if (!usadas.has(q.join())) {
        usadas.add(q.join());
        p = q;
      }
    }
    d.dataset.c = p.join();
    d.style.gridColumn = DSK() ? p[0] + 1 : "";
    d.style.gridRow = DSK() ? p[1] + 1 : "";
  });
}

function arrastrar() {
  let a = null,
    movido = false;
  desk.addEventListener("pointerdown", (e) => {
    const d = e.target.closest(".di");
    if (!DSK() || !d || e.button) return;
    a = { d, x: e.clientX, y: e.clientY };
    movido = false;
  });
  addEventListener("pointermove", (e) => {
    if (!a) return;
    const dx = e.clientX - a.x,
      dy = e.clientY - a.y;
    if (!movido && Math.hypot(dx, dy) < 7) return;
    movido = true;
    a.d.classList.add("cp-arrastre");
    a.d.style.translate = `${dx}px ${dy}px`;
    dispatchEvent(new Event("resize")); /* Kixki viaja encima */
  });
  const soltar = (e) => {
    if (!a) return;
    const { d } = a;
    a = null;
    d.classList.remove("cp-arrastre");
    d.style.translate = "";
    if (!movido || e.type === "pointercancel") return;
    const r = desk.getBoundingClientRect(),
      col = Math.max(0, Math.min(Math.floor((innerWidth - 500) / COL), Math.floor((e.clientX - r.left) / COL))),
      fila = Math.max(0, Math.min(filas() - 1, Math.floor((e.clientY - r.top - 52) / FILA)));
    const otra = carpetas().find((o) => o !== d && o.dataset.c === `${col},${fila}`);
    carpetas().forEach((o) => (est.pos[idDe(o)] = o.dataset.c.split(",").map(Number)));
    if (otra) est.pos[idDe(otra)] = est.pos[idDe(d)];
    est.pos[idDe(d)] = [col, fila];
    salvar();
    colocar();
    dispatchEvent(new Event("resize"));
  };
  addEventListener("pointerup", soltar);
  addEventListener("pointercancel", soltar);
  desk.addEventListener("dragstart", (e) => e.preventDefault());
  /* soltar una carpeta no debe abrirla */
  document.addEventListener(
    "click",
    (e) => {
      if (movido && e.target.closest("#desk .di")) e.stopPropagation();
      movido = false;
    },
    true
  );
}

const cerrar = () => {
  ventana?.remove();
  ventana = null;
};

function personalizar(d) {
  cerrar();
  const id = d.dataset.id;
  ventana = selector(id, d.querySelector("span").textContent, est, () => {
    salvar();
    aplicar(desk, est);
  }, cerrar);
  document.body.append(ventana);
}

const FRASES = [
  ["¡Qué buenas apps!", "Great apps in here!"],
  ["Mmm… ¿cuál instalo?", "Hmm… which one do I install?"],
  ["Aquí se está calientito ♡", "So cozy in here ♡"],
  ["¡Bee! No me has visto.", "Baa! You didn't see me."],
  ["Estoy ordenando, eh.", "Just tidying up."],
];
const PROPIAS = {
  musica: ["¡Temazo! ♪", "What a tune! ♪"],
  emulacion: ["Solo una partidita…", "Just one quick game…"],
  privacidad: ["Shh… es privado.", "Shh… it's private."],
  fotos: ["¡Salgo guapa! ✨", "I look cute! ✨"],
  decoracion: ["¡Qué bonito todo! ✿", "So pretty! ✿"],
  tiendas: ["¡De compras gratis!", "Free shopping!"],
};

/* Kixki: de vez en cuando se mete en la carpeta donde está parada */
async function kixki() {
  const [{ K }, mov, { el: cuerpo }, cerebro, spr] = await Promise.all([
    import("../../kixki/oveja/estado.js"),
    import("../../kixki/oveja/movimiento.js"),
    import("../../kixki/oveja/elemento.js"),
    import("../../kixki/oveja/cerebro.js"),
    import("../../kixki/oveja/sprites.js"),
  ]).then(([a, b, c, d, e]) => [a, b, c, d, e]);
  let dentro = null,
    copia = null,
    vista = false,
    salir = 0,
    ultima = Date.now(),
    asomo = null,
    reloj = 0,
    turno = 0;
  const frase = () => {
    const p = PROPIAS[dentro];
    return t(...(p && turno % 3 === 0 ? p : FRASES[turno % FRASES.length]));
  };
  /* se asoma por arriba de la carpeta 2,6 s y vuelve a esconderse */
  const asomar = () => {
    const d = desk.querySelector(`.di[data-id="${dentro}"]`);
    if (!d) return;
    const r = d.getBoundingClientRect();
    asomo?.remove();
    const yo = (asomo = el("div", "cp-asoma"));
    const hueco = el("div", "cp-hueco");
    hueco.innerHTML = spr.svg(spr.FOTOGRAMAS.happy, "happy");
    yo.append(el("span", "cp-globo", frase()), hueco);
    yo.style.left = Math.max(84, r.left + r.width / 2) + "px";
    yo.style.top = r.top + 14 + "px";
    document.body.append(yo);
    d.classList.add("cp-tiembla");
    setTimeout(() => d.classList.remove("cp-tiembla"), 500);
    setTimeout(() => yo.remove(), 2600);
    turno++;
  };
  const caja = () =>
    document.querySelector(`section.cat#${CSS.escape(dentro)}:not(.min) .panel`);
  const ocultar = (si) => {
    const e = cuerpo || document.querySelector("#kxk");
    if (!e) return;
    e.classList.toggle("cp-metida", si);
  };
  const afuera = async (cae) => {
    ocultar(false);
    asomo?.remove();
    asomo = null;
    copia?.remove();
    dentro = copia = null;
    ultima = Date.now();
    K.off = false;
    if (cae) {
      await mov.hop("suelo", K.x);
      await new Promise((r) => setTimeout(r, 2200));
    }
    const c = mov.candidates().filter((i) => i.startsWith("desk:"));
    if (c.length) await mov.hop(c[Math.floor(Math.random() * c.length)]);
    cerebro.brain(5000);
  };
  const meter = () => {
    if (dentro || K.off || !K.ready || !K.stage?.startsWith("desk:")) return false;
    dentro = K.stage.slice(5);
    if (caja()) return !!(dentro = null);
    K.off = true;
    vista = false;
    ocultar(true);
    salir = Date.now() + 18000;
    reloj = Date.now() + 900;
    turno = Math.floor(Math.random() * 15);
    return true;
  };
  window.KXCARP = { meter };
  setInterval(() => {
    if (document.hidden) return;
    if (!dentro) {
      if (DSK() && K.mode === "idle" && !K.talking && !K.tour && Date.now() - ultima > 45000 && Math.random() < 0.02)
        meter();
      return;
    }
    const w = DSK() && caja();
    if (w) {
      vista = true;
      asomo?.remove();
      if (!copia || !w.contains(copia)) {
        copia?.remove();
        copia = el("span", "cp-dentro");
        copia.innerHTML = spr.svg(spr.FOTOGRAMAS.happy, "happy");
        if (getComputedStyle(w).position === "static") w.style.position = "relative";
        w.append(copia);
        copia.prepend(el("span", "cp-globo", frase()));
      }
    } else if (vista) afuera(true);
    else if (Date.now() > salir || !DSK()) afuera(false);
    else if (Date.now() > reloj) {
      reloj = Date.now() + 5000;
      asomar();
    }
  }, 300);
}

export function iniciar() {
  desk = document.getElementById("desk");
  if (!desk) return;
  est = Object.assign({ pos: {} }, leer(CLAVE));
  /* las carpetas propias se quitaron: se limpian las que quedaran guardadas */
  (est.mias || []).forEach((c) => delete est.pos[c.id]);
  delete est.mias;
  delete est.pos.mas;
  aplicar(desk, est);
  colocar();
  arrastrar();
  /* clic derecho sobre una carpeta: dibujo y color */
  desk.addEventListener("contextmenu", (e) => {
    const d = e.target.closest(".di");
    if (!d || !DSK()) return;
    e.preventDefault();
    e.stopPropagation();
    personalizar(d);
  });
  let previo = "";
  addEventListener("resize", () => {
    const ahora = `${innerWidth},${innerHeight},${DSK()}`;
    if (ahora === previo) return;
    previo = ahora;
    if (!DSK()) cerrar();
    colocar();
  });
  const sm = document.getElementById("sm");
  if (sm)
    sm.append(
      boton(t("Ordenar carpetas", "Reset folders"), () => {
        est.pos = {};
        salvar();
        colocar();
      }, "sm"),
      el("p", "cp-pista", t("Clic derecho en una carpeta para decorarla", "Right-click a folder to decorate it"))
    );
  /* Kixki carga aparte: se espera a que exista */
  const espera = setInterval(async () => {
    const { K } = await import("../../kixki/oveja/estado.js");
    if (!K.ready) return;
    clearInterval(espera);
    if (!window.KXCARP) {
      window.KXCARP = {};
      kixki();
    }
  }, 1000);
}
