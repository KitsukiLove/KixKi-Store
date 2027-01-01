/* Escritorio de PC: mover carpetas, crear las propias y Kixki metiéndose dentro. Todo queda en este navegador. */
import { idioma } from "../../core/util.js";
import { guardar, leer } from "../../core/store.js";
import { DSK } from "../escritorio/vista.js";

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
const carpetas = () => [...desk.querySelectorAll(".di, .cp-mas")];
const idDe = (d) => d.dataset.id || "mas";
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
  /* soltar no debe abrir la carpeta; las propias y «Nueva» no pasan por las ventanas de categorías */
  document.addEventListener(
    "click",
    (e) => {
      const d = e.target.closest("#desk .di, #desk .cp-mas");
      if (!d) return;
      if (movido) {
        movido = false;
        return e.stopPropagation();
      }
      if (d.classList.contains("cp-mas")) {
        e.stopPropagation();
        nueva();
      } else if (d.classList.contains("di-mia")) {
        e.stopPropagation();
        abrir(d.dataset.id);
      }
    },
    true
  );
}

const apps = () => {
  const m = new Map();
  document.querySelectorAll("section.cat:not(#packs) article.app").forEach((a) => {
    const h = a.querySelector("h3");
    if (h && a.querySelector(".links")) m.set(h.textContent, a);
  });
  return m;
};

function pintar() {
  desk.querySelectorAll(".di-mia, .cp-mas").forEach((n) => n.remove());
  const icono = desk.querySelector(".di svg");
  est.mias.forEach((c) => {
    const b = el("button", "di di-mia");
    b.type = "button";
    b.dataset.id = c.id;
    b.style.setProperty("--h", "#5b8def");
    if (icono) b.append(icono.cloneNode(true));
    b.append(el("span", "", c.n));
    desk.append(b);
  });
  const mas = el("button", "cp-mas");
  mas.type = "button";
  mas.append(el("b", "", "+"), el("span", "", t("Nueva carpeta", "New folder")));
  desk.append(mas);
  colocar();
}

function nueva() {
  const c = { id: "mia-" + Date.now().toString(36), n: t("Nueva carpeta", "New folder"), apps: [] };
  est.mias.push(c);
  salvar();
  pintar();
  abrir(c.id, true);
}

const cerrar = () => {
  ventana?.remove();
  ventana = null;
};

function abrir(id, elegir) {
  cerrar();
  const c = est.mias.find((x) => x.id === id);
  if (!c) return;
  const todas = apps();
  ventana = el("div", "cp-win");
  ventana.dataset.id = id;
  const nombre = el("input", "cp-nombre");
  nombre.value = c.n;
  nombre.maxLength = 24;
  nombre.setAttribute("aria-label", t("Nombre de la carpeta", "Folder name"));
  nombre.oninput = () => {
    c.n = nombre.value.trim() || t("Carpeta", "Folder");
    salvar();
    desk.querySelector(`.di[data-id="${id}"] span`).textContent = c.n;
  };
  const cab = el("div", "cp-cab");
  cab.append(nombre, boton("×", cerrar));
  const lista = el("div", "cp-lista");
  if (elegir) {
    todas.forEach((_, n) => {
      const l = el("label", "cp-op"),
        ch = el("input");
      ch.type = "checkbox";
      ch.checked = c.apps.includes(n);
      ch.onchange = () => {
        c.apps = ch.checked ? [...c.apps, n] : c.apps.filter((x) => x !== n);
        salvar();
      };
      l.append(ch, n);
      lista.append(l);
    });
  } else {
    c.apps.forEach((n) => {
      const a = todas.get(n);
      if (!a) return;
      const fila = el("div", "cp-app");
      fila.append(el("strong", "", n));
      a.querySelectorAll(".links a").forEach((x) => fila.append(x.cloneNode(true)));
      lista.append(fila);
    });
    if (!lista.children.length) lista.append(el("p", "", t("Carpeta vacía.", "Empty folder.")));
  }
  const pie = el("div", "cp-pie");
  pie.append(
    elegir
      ? boton(t("Listo", "Done"), () => abrir(id))
      : boton(t("Elegir apps", "Choose apps"), () => abrir(id, true)),
    boton(t("Borrar carpeta", "Delete folder"), (e) => {
      const b = e.currentTarget;
      if (!b.dataset.ok) {
        b.dataset.ok = 1;
        b.textContent = t("Toca otra vez para borrar", "Click again to delete");
        return;
      }
      est.mias = est.mias.filter((x) => x.id !== id);
      delete est.pos[id];
      salvar();
      cerrar();
      pintar();
    })
  );
  ventana.append(cab, lista, pie);
  document.body.append(ventana);
}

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
    ultima = Date.now();
  const caja = () =>
    ventana?.dataset.id === dentro
      ? ventana
      : document.querySelector(`section.cat#${CSS.escape(dentro)}:not(.min) .panel`);
  const ocultar = (si) => {
    const e = cuerpo || document.querySelector("#kxk");
    if (!e) return;
    e.classList.toggle("cp-metida", si);
  };
  const afuera = async (cae) => {
    ocultar(false);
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
    salir = Date.now() + 15000;
    return true;
  };
  window.KXCARP = { meter };
  setInterval(() => {
    if (document.hidden) return;
    if (!dentro) {
      if (DSK() && K.mode === "idle" && !K.talking && !K.tour && Date.now() - ultima > 60000 && Math.random() < 0.02)
        meter();
      return;
    }
    const w = DSK() && caja();
    if (w) {
      vista = true;
      if (!copia || !w.contains(copia)) {
        copia?.remove();
        copia = el("span", "cp-dentro");
        copia.innerHTML = spr.svg(spr.FOTOGRAMAS.happy, "happy");
        if (getComputedStyle(w).position === "static") w.style.position = "relative";
        w.append(copia);
      }
    } else if (vista) afuera(true);
    else if (Date.now() > salir || !DSK()) afuera(false);
  }, 300);
}

export function iniciar() {
  desk = document.getElementById("desk");
  if (!desk) return;
  est = Object.assign({ pos: {}, mias: [] }, leer(CLAVE));
  pintar();
  arrastrar();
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
      }, "sm")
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
