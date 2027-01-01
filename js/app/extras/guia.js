/* Guía de la tienda: nivel de instalación, «Combina con» y «Quiero reemplazar…». Datos en data/guia.json. */
import { idioma } from "../../core/util.js";

const t = (es, en) => (idioma() === "en" ? en : es);
const el = (tag, clase, texto) => {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto) n.textContent = texto;
  return n;
};
const boton = (texto, clic, clase = "g-chip") => {
  const b = el("button", clase, texto);
  b.type = "button";
  b.onclick = clic;
  return b;
};

export async function iniciar() {
  let g;
  try {
    g = await (await fetch("data/guia.json")).json();
  } catch (e) {
    return; /* sin la guía, la tienda sigue igual */
  }
  /* solo las tarjetas completas: hay otras article.app sin nombre o sin enlaces */
  const apps = new Map();
  document.querySelectorAll("section.cat:not(#packs) article.app").forEach((a) => {
    const h = a.querySelector("h3");
    if (h && a.querySelector(".links") && a.querySelector(".desc") && !apps.has(h.textContent))
      apps.set(h.textContent, a);
  });

  const NIVEL = { 1: t("Fácil", "Easy"), 2: t("Media", "Medium"), 3: t("Avanzada", "Advanced") };
  const nivel = (nombre) => g.niveles[nombre] || [1, ""];
  /* si pide Shizuku, Shizuku combina; solo se sugieren apps que estén en el catálogo visible */
  const parejas = (nombre) => {
    const lista = [...(g.combina[nombre] || [])];
    Object.entries(g.combina).forEach(([k, v]) => v.includes(nombre) && lista.push(k));
    if (/^Necesita Shizuku/.test(nivel(nombre)[1])) lista.push("Shizuku");
    return [...new Set(lista)].filter((n) => n !== nombre && apps.has(n));
  };

  let dlg;
  const abrir = (titulo, ...cosas) => {
    if (!dlg) {
      dlg = el("dialog", "g-dlg");
      document.body.append(dlg);
      dlg.onclick = (e) => e.target === dlg && dlg.close();
    }
    const cab = el("div", "g-cab");
    cab.append(el("h2", "", titulo), boton("×", () => dlg.close(), "g-x"));
    cab.lastChild.setAttribute("aria-label", t("Cerrar", "Close"));
    dlg.replaceChildren(cab, ...cosas);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  };

  const etiqueta = (nombre) => {
    const [n, nota] = nivel(nombre);
    const p = el("p", "g-nivel");
    p.append(el("b", "n" + n, t("Instalación ", "Install: ") + NIVEL[n].toLowerCase()));
    if (nota) p.append(" · " + nota);
    return p;
  };
  const combinaCon = (nombre) => {
    const lista = parejas(nombre);
    if (!lista.length) return "";
    const d = el("div", "g-combina");
    d.append(el("span", "", t("Combina con:", "Goes well with:")), ...lista.map((n) => boton(n, () => ficha(n))));
    return d;
  };
  /* copia breve de la tarjeta, para verla sin salir de donde estás */
  const resumen = (nombre) => {
    const a = apps.get(nombre);
    const d = el("div", "g-app");
    const enlaces = el("div", "links");
    a.querySelectorAll(".links a").forEach((x) => enlaces.append(x.cloneNode(true)));
    const tip = a.querySelector(".tip");
    d.append(el("h3", "", nombre), etiqueta(nombre), el("p", "", a.querySelector(".desc").textContent));
    if (tip) d.append(el("p", "g-aviso", "⚠ " + tip.textContent.trim()));
    d.append(enlaces, combinaCon(nombre));
    return d;
  };
  const ficha = (nombre) => abrir(nombre, resumen(nombre));

  apps.forEach((a, nombre) => {
    a.querySelector(".links").before(etiqueta(nombre), combinaCon(nombre));
  });

  const reemplazar = () => {
    const opciones = Object.entries(g.cambiar)
      .map(([k, v]) => [k, v.filter((n) => apps.has(n))])
      .filter(([, v]) => v.length);
    const rejilla = el("div", "g-rejilla");
    rejilla.append(
      ...opciones.map(([k, v]) =>
        boton(k, () => abrir(t("En lugar de ", "Instead of ") + k, boton("← " + t("Volver", "Back"), reemplazar), ...v.map(resumen)))
      )
    );
    abrir(t("Quiero reemplazar…", "I want to replace…"), rejilla);
  };
  const q = document.getElementById("q");
  q.closest("div, label").after(boton("⇄ " + t("Quiero reemplazar…", "I want to replace…"), reemplazar, "g-abrir"));
}
