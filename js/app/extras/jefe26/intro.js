/*
  La llegada de 2026.exe: la alerta «no pudo borrarse», Kixki inspecciona, te pide cerrarla,
  salen dos ventanas «No me quiero ir» y la segunda se rompe: de ahí sale el monstruo.
*/

import { reducirMovimiento } from "../../../core/util.js";
import {
  azar,
  caminar,
  chispas,
  conDedo,
  crear,
  crearKixki,
  crearMonstruo,
  decirSobre,
  destello,
  gesticular,
  pausa,
  poner,
  sacudir,
  sonar,
  t,
} from "./comun.js";

const AVISO = `<svg viewBox="0 0 12 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffd45e" d="M5 0h2v2h1v2h1v2h1v2h1v2h1v1H0v-1h1V8h1V6h1V4h1V2h1z"/><path fill="#2b1a5e" d="M5 3h2v4H5zM5 8h2v2H5z"/></svg>`;

function ventana(velo, titulo, texto, extra = "") {
  const v = crear(
    velo,
    "div",
    "v26-ventana",
    `<header><span>${titulo}</span><button type="button" class="v26-x" aria-label="${t("Cerrar", "Close")}">✕</button></header>
     <div class="v26-cuerpo">${AVISO}<p>${texto}</p></div>${extra}
     <button type="button" class="v26-boton">${t("Cerrar", "Close")}</button>`
  );
  v.setAttribute("role", "alertdialog");
  v.setAttribute("aria-label", titulo);
  return v;
}

const activar = (v, si) => v.querySelectorAll("button").forEach((b) => (b.disabled = !si));
const tocada = (v) =>
  new Promise((ok) => v.querySelectorAll("button").forEach((b) => (b.onclick = () => ok(v))));

const cerrar = async (v) => {
  sonar("tic");
  v.animate(
    [
      { scale: 1, opacity: 1 },
      { scale: 0.6, opacity: 0 },
    ],
    { duration: 220, easing: "steps(4)", fill: "forwards" }
  );
  await pausa(230);
  v.remove();
};

const temblar = (v, fuerza = 3) =>
  v.animate(
    [
      { transform: "translate(0,0)" },
      { transform: `translate(${fuerza}px,-1px)` },
      { transform: `translate(-${fuerza}px,1px)` },
      { transform: "translate(0,0)" },
    ],
    { duration: 160, iterations: reducirMovimiento() ? 1 : Infinity, easing: "steps(3)" }
  );

/* grietas: líneas quebradas desde la X hacia los bordes */
function agrietar(v, nivel) {
  const r = v.getBoundingClientRect();
  let d = "";
  for (let i = 0; i < 3 + nivel * 2; i++) {
    let x = r.width - 20,
      y = 16;
    const a = azar(1.4, 3.4);
    d += `M${x} ${y}`;
    for (let j = 0; j < 3 + nivel; j++) {
      x += Math.cos(a) * azar(16, 38) + azar(-12, 12);
      y += Math.sin(a) * azar(16, 38) + azar(-12, 12);
      d += `L${x | 0} ${y | 0}`;
    }
  }
  const s = `<svg class="v26-grieta" viewBox="0 0 ${r.width} ${r.height}" aria-hidden="true"><path d="${d}" stroke="#12081f" stroke-width="5"/><path d="${d}" stroke="#3fe8ff" stroke-width="2"/></svg>`;
  v.insertAdjacentHTML("beforeend", s);
}

function romper(velo, v) {
  const r = v.getBoundingClientRect();
  const NX = 5,
    NY = 4;
  for (let y = 0; y < NY; y++)
    for (let x = 0; x < NX; x++) {
      const trozo = v.cloneNode(true);
      trozo.removeAttribute("role");
      trozo.inert = true;
      trozo.classList.add("v26-astilla");
      trozo.style.cssText = `width:${r.width}px;height:${r.height}px;translate:${r.left}px ${r.top}px;clip-path:inset(${(y * 100) / NY}% ${100 - ((x + 1) * 100) / NX}% ${100 - ((y + 1) * 100) / NY}% ${(x * 100) / NX}%)`;
      velo.append(trozo);
      const dx = (x - NX / 2 + 0.5) * azar(40, 110),
        dy = (y - NY / 2 + 0.5) * azar(30, 90) + azar(80, 260);
      trozo.animate(
        [
          { transform: "none", opacity: 1 },
          { transform: `translate(${dx}px,${dy}px) rotate(${azar(-70, 70)}deg)`, opacity: 0 },
        ],
        { duration: 900, easing: "steps(10)", fill: "forwards" }
      ).onfinish = () => trozo.remove();
    }
  v.remove();
}

/* devuelve { kx, jefe } ya colocados para la pelea */
export async function presentar(velo) {
  const telon = crear(velo, "div", "v26-telon");
  sonar("tic");
  const error = ventana(
    velo,
    "2026.exe",
    t("Borrando 2026.exe…", "Deleting 2026.exe…"),
    `<div class="v26-carga"><i></i></div>`
  );
  error.classList.add("v26-centro");
  activar(error, false);
  const barra = error.querySelector(".v26-carga i"),
    texto = error.querySelector("p");
  for (const p of [18, 37, 55, 72, 88, 99]) {
    barra.style.width = `${p}%`;
    await pausa(330);
  }
  await pausa(900);
  error.classList.add("mal");
  texto.textContent = t("2026.exe no pudo borrarse.", "2026.exe could not be deleted.");
  sonar("estallar", 0, 0.8);
  sacudir([error], 10);
  await pausa(1500);

  /* Kixki llega a inspeccionar */
  const kx = crearKixki(velo);
  const r = error.getBoundingClientRect();
  const suelo = Math.min(innerHeight - 70, r.bottom + 70);
  poner(kx, -80, suelo);
  const lupa = crear(kx, "i", "v26-lupa");
  await caminar(kx, Math.max(8, r.left - 20), suelo, 900);
  const habla = async (es, en, ms = 2100) => {
    gesticular(kx, "idle", "talk", Math.min(ms, 1500));
    decirSobre(velo, kx, "Kixki", t(es, en));
    await pausa(ms);
  };
  await habla(
    "¿Eh? ¿Cómo que no se borró? Voy a inspeccionar…",
    "Huh? Why didn't it delete? Let me check…"
  );
  velo.querySelector(".v26-globo")?.remove();
  await caminar(kx, Math.min(innerWidth - 80, r.right - 40), suelo, 1100);
  await habla("Mmm… aquí huele a archivo viejo.", "Hmm… smells like an old file in here.", 1700);
  velo.querySelector(".v26-globo")?.remove();
  await caminar(kx, r.left + r.width / 2 - 30, suelo, 800);
  await habla("Algo lo está agarrando desde adentro.", "Something is holding on from inside.");
  lupa.remove();
  gesticular(kx, "idle", "talk", 1500);
  decirSobre(
    velo,
    kx,
    "Kixki",
    conDedo()
      ? t(
          "¡Oye, tú! Sí, tú, el del dedo. Ciérrala, porfa.",
          "Hey, you! Yes, you with the finger. Close it, please."
        )
      : t(
          "¡Oye, tú! Sí, tú, el del cursor. Ciérrala, porfa.",
          "Hey, you! Yes, you, the cursor. Close it, please."
        )
  );
  activar(error, true);
  const flecha = crear(error, "i", "v26-flecha");
  const equis = error.querySelector(".v26-x");
  equis.focus({ preventScroll: true });
  await tocada(error);
  flecha.remove();
  velo.querySelector(".v26-globo")?.remove();
  await cerrar(error);
  await pausa(600);

  /* ahora son dos */
  const caja = crear(velo, "div", "v26-dos");
  const dos = [
    t("No me quiero ir.", "I don't want to leave."),
    t("¡NO ME QUIERO IR!", "I WON'T LEAVE!"),
  ].map((frase, i) => {
    const v = ventana(caja, i ? "2026 (copia).exe" : "2026.exe", frase);
    v.classList.add("mal");
    v.animate(
      [
        { scale: 0, opacity: 0 },
        { scale: 1.12, opacity: 1, offset: 0.7 },
        { scale: 1, opacity: 1 },
      ],
      {
        duration: 320,
        delay: i * 260,
        easing: "steps(6)",
        fill: "backwards",
      }
    );
    setTimeout(() => sonar("estallar", i ? 0.6 : -0.6, 0.6), i * 260);
    return v;
  });
  await pausa(700);
  await caminar(
    kx,
    innerWidth / 2 - 30,
    Math.min(innerHeight - 70, caja.getBoundingClientRect().bottom + 70),
    400
  );
  await habla("¡¿Ahora son dos?! Ciérralas.", "Now there are two?! Close them.", 100);

  const primera = await Promise.race(dos.map(tocada));
  const otra = dos.find((v) => v !== primera);
  const quieta = otra.getBoundingClientRect();
  /* que la que queda no brinque al centrarse */
  primera.style.visibility = "hidden";
  sonar("tic");
  chispas(velo, primera.getBoundingClientRect().left + 40, quieta.top + 40, 12);
  const miedo = temblar(otra, 2);
  await habla("¡Una menos! Falta la otra.", "One down! One to go.", 100);
  await tocada(otra);
  otra.querySelector(".v26-x").disabled = true;
  otra.querySelector(".v26-boton").disabled = true;
  miedo.cancel();

  /* no se cierra: se rompe */
  velo.querySelector(".v26-globo")?.remove();
  let t2 = null;
  for (let n = 0; n < 3; n++) {
    agrietar(otra, n);
    t2?.cancel();
    t2 = temblar(otra, 3 + n * 3);
    sonar("estallar", azar(-0.5, 0.5), 0.7 - n * 0.25);
    if (n === 1) {
      gesticular(kx, "idle", "talk", 600);
      decirSobre(
        velo,
        kx,
        "Kixki",
        t("Eh… esa no se está cerrando.", "Um… that one isn't closing.")
      );
    }
    await pausa(850);
  }
  t2?.cancel();
  velo.querySelector(".v26-globo")?.remove();
  const c = otra.getBoundingClientRect();
  const cx = c.left + c.width / 2,
    cy = c.top + c.height / 2;
  destello(velo);
  sonar("estallar", 0, 0);
  romper(velo, otra);
  caja.remove();
  chispas(velo, cx, cy, 60, ["#ff3fa4", "#3fe8ff", "#12081f", "#fff"], 260);

  const jefe = crearMonstruo(velo);
  const ancho = jefe.offsetWidth,
    alto = jefe.offsetHeight;
  poner(jefe, cx - ancho / 2, Math.max(20, cy - alto / 2));
  jefe.animate([{ scale: 0 }, { scale: 1.9, offset: 0.65 }, { scale: 1.5 }], {
    duration: 900,
    easing: "steps(9)",
    fill: "forwards",
  });
  sacudir(
    [
      velo.querySelector(".v26-telon"),
      document.getElementById("desk"),
      document.querySelector(".hero"),
    ],
    14,
    600
  );
  kx.dataset.g = "jump";
  kx.animate(
    [
      { transform: "translateY(0)" },
      { transform: "translateY(-50px)" },
      { transform: "translateY(0)" },
    ],
    { duration: 500, easing: "steps(8)" }
  );
  await caminar(kx, Math.max(8, cx - ancho - 110), Math.min(innerHeight - 70, cy + alto), 350);
  await pausa(700);

  const titulo = crear(
    velo,
    "div",
    "v26-titulo",
    `<b>2026.exe</b><em>${t("ARCHIVO CORRUPTO", "CORRUPTED FILE")}</em>`
  );
  sonar("ding");
  gesticular(jefe, "a", "b", 1600);
  decirSobre(velo, jefe, "2026.exe", t("¡NO. ME. QUIERO. IR!", "I. WILL. NOT. LEAVE!"));
  await pausa(2400);
  titulo.remove();
  velo.querySelector(".v26-globo")?.remove();
  jefe.getAnimations().forEach((a) => a.cancel());
  telon.remove();
  return { kx, jefe };
}
