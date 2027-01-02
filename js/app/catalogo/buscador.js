/*
  Buscador de apps: filtra mientras escribes y sugiere correcciones.
*/

import { normalizar as nrm } from "../../core/util.js";
import { fit } from "./ajuste-texto.js";
import { fzPick, fzStrict, fzSuggest } from "./busqueda-difusa.js";
import { setState } from "./ventanas-cat.js";
export let cajaBusqueda;

let empty, aviso;
/* «Quiero reemplazar» + sinónimos, de data/guia.json */
let NECESIDADES = [];

const enIngles = () => window.KXI && KXI.lang === "en";
const escapar = (x) =>
  x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const sugerir = () =>
  ` <button type="button" class="dym" data-sug="1">${enIngles() ? "Suggest an app" : "Sugerir una app"}</button>`;

async function cargarNecesidades() {
  try {
    const g = await (await fetch("data/guia.json")).json();
    const reemplazos = Object.entries(g.cambiar).map(([k, apps]) => ({
      alias: k.split(" / "),
      apps,
      titulo: [`En lugar de ${k}:`, `Instead of ${k}:`],
    }));
    NECESIDADES = reemplazos.concat(g.buscar || []);
  } catch (e) {
    /* sin la guía, se busca solo por texto */
  }
}

/* gana la coincidencia más larga: «youtube music» no arrastra lo de «youtube» */
function necesidad(v) {
  let mejor = null,
    largo = 0;
  for (const n of NECESIDADES)
    for (const alias of n.alias.map(nrm)) {
      const dicho = ` ${v} `.includes(` ${alias} `);
      const aMedias = v.length >= 5 && !alias.includes(" ") && alias.startsWith(v);
      if ((dicho || aMedias) && alias.length > largo) {
        mejor = n;
        largo = alias.length;
      }
    }
  return mejor;
}

export function iniciar() {
  cajaBusqueda = document.getElementById("q");
  empty = document.getElementById("empty");
  aviso = document.createElement("p");
  aviso.className = "empty";
  aviso.id = "necesidad";
  aviso.hidden = true;
  document.getElementById("app").before(aviso);
  cargarNecesidades();
  cajaBusqueda.addEventListener("input", () => {
    const v = nrm(cajaBusqueda.value.trim());
    /* un filtro de los chips mira la etiqueta de la tarjeta, no el texto de la descripción */
    const esEtiqueta =
      v && [...document.querySelectorAll(".chips .fl")].some((c) => nrm(c.dataset.f) === v);
    const nec = v && !esEtiqueta ? necesidad(v) : null;
    let F;
    if (esEtiqueta)
      F = (a) =>
        [...a.querySelectorAll(".bdg span")].some(
          (x) => nrm(window.KXI ? KXI.orig(x) : x.textContent) === v
        );
    else if (nec)
      F = (a) =>
        nec.apps.includes(a.querySelector("h3")?.textContent) || (!nec.solo && fzStrict(a, v));
    else F = fzPick([...document.querySelectorAll(".cat .app")], v);
    let any = false;
    document.querySelectorAll(".cat").forEach((s) => {
      let n = 0;
      s.querySelectorAll(".app").forEach((a) => {
        const m = !v || F(a, v);
        a.hidden = !m;
        if (m) n++;
      });
      if (v && n && s.classList.contains("min")) setState(s, "normal");
      s.hidden = !n;
      if (n) any = true;
    });
    empty.hidden = any || !!nec;
    aviso.hidden = !nec;
    if (nec) {
      const i = enIngles() ? 1 : 0;
      const nota = nec.nota ? escapar(nec.nota[i]) : "";
      aviso.innerHTML = any
        ? nota || escapar(nec.titulo[i])
        : (nota || escapar(nec.titulo[i])) + sugerir();
    } else if (!any) {
      const t = cajaBusqueda.value.trim(),
        sg = fzSuggest(v),
        en = enIngles();
      empty.innerHTML =
        (en
          ? `No apps found for «${escapar(t)}». Try another word.`
          : `No encontré apps con «${escapar(t)}». Prueba con otra palabra.`) +
        (sg
          ? ` <button type="button" class="dym" data-q="${escapar(sg)}">${en ? "Did you mean" : "¿Quisiste decir"} «${escapar(sg)}»?</button>`
          : "") +
        sugerir();
    }
    fit();
  });
  const alTocar = (e) => {
    const b = e.target.closest(".dym");
    if (!b) return;
    if (b.dataset.sug) return void document.getElementById("s-sug")?.click();
    cajaBusqueda.value = b.dataset.q;
    cajaBusqueda.dispatchEvent(new Event("input", { bubbles: true }));
  };
  empty.addEventListener("click", alTocar);
  aviso.addEventListener("click", alTocar);
}
