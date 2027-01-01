/* 2026.exe devuelve la página al año pasado. Ganas: se queda 2027. Pierdes: desbloqueas el Estilo 2026 (?2026 repite). */
import { borrar, guardar, leer } from "../../core/store.js";
import { idioma } from "../../core/util.js";
import { FOTOGRAMAS, svg } from "../../kixki/oveja/sprites.js";
import { spr } from "../arte/sprites.js";
import { FLOJA } from "../escritorio/oveja-floja.js";

const HECHO = "kixki-2026";
const t = (es, en) => (idioma() === "en" ? en : es);
const raiz = document.documentElement;
const JEFE = [
  "eeeeeeeeeeeeeeeeee", "eaaaaaaaaaaaayamae", "eeeeeeeeeeeeeeeeee", "ewwwwwwwwwwwwwwwwe",
  "ewweewwwwwwwweewwe", "ewwweewwwwwweewwwe", "ewwwmmwwwwwwmmwwwe", "ewwwmmwwwwwwmmwwwe",
  "ewwwwwwwwwwwwwwwwe", "ewwwweeeeeeeewwwwe", "ewwweyeyeyeyeewwwe", "eeeeeeeeeeeeeeeeee",
  "...ee........ee...", "..eee........eee..",
];
const PERDIDO = "kixki-2026-perdido", ESTILO = "kixki-estilo";
let abierta = false;

async function correr() {
  if (abierta) return;
  abierta = true;
  let cats = [];
  try {
    cats = (await (await fetch("apps.json")).json()).categories; /* sin el lote nuevo: las listas viejas */
  } catch (e) {
    /* sin red quedan solo las tarjetas de logo */
  }
  const velo = document.createElement("div");
  velo.id = "v26";
  velo.innerHTML = `<div class="v26-hud"><b class="v26-hp"></b><div class="v26-vida"><i></i></div><p role="status"></p><button type="button" class="v26-no">${t("Ahora no", "Not now")}</button></div>`;
  document.body.append(velo);
  raiz.classList.add("v26on");
  if (window.KXPET) KXPET.hold = true;
  const $ = (q) => velo.querySelector(q);
  const nuevo = (tag, clase, html = "") => {
    const e = document.createElement(tag);
    if (tag === "button") e.type = "button";
    e.className = clase;
    e.innerHTML = html;
    velo.append(e);
    return e;
  };
  const decir = (es, en) => ($(".v26-hud p").textContent = t(es, en));
  const poner = (e, x, y) => (e.style.translate = `${x}px ${y}px`);
  const azar = (a, b) => a + Math.random() * Math.max(0, b - a);

  const jefe = nuevo("div", "v26-jefe", svg(JEFE, "jefe"));
  poner(jefe, innerWidth / 2 - 45, 180);
  const casa = (i) => [innerWidth * (i ? 0.72 : 0.28) - 40, innerHeight - 160];
  const ovejas = [
    svg(FOTOGRAMAS.idle, "idle"),
    spr(FLOJA.ojos, 4),
  ].map((h, i) => {
    const e = nuevo("div", "v26-o", h);
    poner(e, ...casa(i));
    return e;
  });

  let vidas = 3, jefeVida = 3, carga = 0, turno = 0, reloj = 0, raf = 0;
  const tarjetas = () => velo.querySelectorAll(".v26-card");
  const pintar = () => {
    $(".v26-hp").textContent = `${t("Ovejas", "Sheep")} ${"♥".repeat(vidas)}  2026.exe ${"♥".repeat(jefeVida)}`;
    $(".v26-vida i").style.width = `${carga * 20}%`;
  };
  const restaurar = () => {
    tarjetas().forEach((c) => c.remove());
    raiz.classList.remove("v26-logo");
    document.querySelectorAll(".v26-vieja").forEach((d) => d.classList.remove("v26-vieja"));
  };
  const parar = () => {
    clearInterval(reloj);
    cancelAnimationFrame(raf);
  };
  const salir = () => {
    parar();
    restaurar();
    abierta = false;
    raiz.classList.remove("v26on");
    if (window.KXPET) KXPET.hold = false;
    velo.remove();
  };
  $(".v26-no").onclick = salir;
  const boton = (txt, fn) => {
    const b = nuevo("button", "v26-push", txt);
    b.onclick = fn;
    return b;
  };

  /* paso 1: 2026.exe cambia cosas por las del año pasado; al tocarlas, las ovejas las recuperan */
  const recuperar = () => {
    carga = 0;
    let n = 0;
    pintar();
    decir("¡Está regresando todo a 2026! Toca 5 cosas viejas para cargar el golpe.", "It's turning everything back to 2026! Tap 5 old things to charge your hit.");
    const soltar = () => {
      if (document.hidden) return;
      if (tarjetas().length >= 5) {
        restaurar();
        vidas--;
        pintar();
        if (!vidas) return perder();
        return decir("¡Demasiado 2026! Pierden un corazón.", "Too much 2026! You lose a heart.");
      }
      const c = n++ % 4 && cats.length ? cats[Math.floor(Math.random() * cats.length)] : null;
      const el = nuevo("button", "v26-card", c
        ? `<b>📁 ${c.t} · 2026</b>${c.apps.slice(0, 3).map((a) => `<span>${a.name}</span>`).join("")}`
        : `<b>Kixki Store</b><span>${t("Logo de 2026", "2026 logo")}</span>`);
      const x = azar(6, innerWidth - 156), y = azar(170, innerHeight - 290);
      poner(el, x, y);
      poner(jefe, x + 30, y - 40);
      if (!c) raiz.classList.add("v26-logo");
      else document.querySelector(`#desk .di[data-id="${c.id}"]`)?.classList.add("v26-vieja");
      el.onclick = () => {
        const i = turno++ % 2;
        poner(ovejas[i], x + 35, y + 20);
        setTimeout(() => poner(ovejas[i], ...casa(i)), 250);
        el.remove();
        if (!c) raiz.classList.remove("v26-logo");
        else document.querySelector(`#desk .di[data-id="${c.id}"]`)?.classList.remove("v26-vieja");
        window.KXS?.baa?.();
        carga++;
        pintar();
        if (carga < 5) return;
        clearInterval(reloj);
        golpear();
      };
    };
    reloj = setInterval(soltar, 1400 - (3 - jefeVida) * 250);
    soltar();
  };

  /* paso 2: golpe en equipo, cada oveja detiene la marca en la zona verde */
  const golpear = () => {
    tarjetas().forEach((c) => c.remove());
    poner(jefe, innerWidth / 2 - 45, 180);
    const ronda = 3 - jefeVida;
    const ancho = 34 - ronda * 7;
    const barra = nuevo("div", "v26-tiro", `<u style="left:${50 - ancho / 2}%;width:${ancho}%"></u><i></i>`);
    const nombres = ["Kixki", t("Ovejita", "Little sheep")];
    let quien = 0, pos = 0;
    const inicio = performance.now();
    const mover = (ahora) => {
      const p = ((ahora - inicio) / (1500 - ronda * 300)) % 2;
      pos = (p > 1 ? 2 - p : p) * 100;
      barra.lastElementChild.style.left = `${pos}%`;
      raf = requestAnimationFrame(mover);
    };
    raf = requestAnimationFrame(mover);
    decir("¡Golpe en equipo! Detengan la marca en el verde, una y luego la otra.", "Team hit! Stop the marker in the green, one then the other.");
    const b = boton(`¡${nombres[0]}!`, () => {
      const bien = Math.abs(pos - 50) <= ancho / 2;
      if (bien && !quien) {
        quien = 1;
        poner(ovejas[0], innerWidth / 2 - 80, 230);
        b.textContent = `¡${nombres[1]}!`;
        return;
      }
      parar();
      b.remove();
      barra.remove();
      if (bien) {
        poner(ovejas[1], innerWidth / 2, 230);
        jefeVida--;
        restaurar();
      } else vidas--;
      pintar();
      decir(bien ? "¡PUM! Juntas sí pudieron." : "¡Fallaron! 2026.exe les quita un corazón.", bien ? "BOOM! Together you did it." : "Missed! 2026.exe takes a heart.");
      setTimeout(() => {
        if (!velo.isConnected) return;
        ovejas.forEach((o, i) => poner(o, ...casa(i)));
        if (!jefeVida) ganar();
        else if (!vidas) perder();
        else recuperar();
      }, 1400);
    });
  };

  const ganar = () => {
    guardar(HECHO, 1);
    $(".v26-no").remove();
    jefe.remove();
    decir("¡Ganaron! 2027 se queda. 2026 va a Recuerdos. 💜", "You won! 2027 stays. 2026 goes to Memories. 💜");
    boton(t("¡Feliz 2027!", "Happy 2027!"), () => {
      salir();
      if (leer(ESTILO)) {
        borrar(ESTILO);
        location.replace(location.pathname);
      }
    });
  };
  const perder = () => {
    parar();
    restaurar();
    guardar(PERDIDO, 1);
    menu();
    $(".v26-no").textContent = t("Luego", "Later");
    decir("Atrapadas en el tiempo… Desbloqueaste el Estilo 2026: actívalo en el menú.", "Trapped in time… You unlocked the 2026 Style: turn it on in the menu.");
    boton(t("↻ Revancha", "↻ Rematch"), () => {
      salir();
      correr();
    });
  };

  pintar();
  decir("2026.exe: ¡Nada de año nuevo! Voy a dejar todo como antes.", "2026.exe: No new year! I'm putting everything back.");
  const empezar = boton(t("🐑 ¡Despierta, Ovejita!", "🐑 Wake up, little sheep!"), () => {
    empezar.remove();
    recuperar();
  });
}

/* en el menú, solo si alguna vez perdiste: cambiar de estilo y pedir revancha */
function menu() {
  const m = document.getElementById("sm");
  if (!m || !leer(PERDIDO)) return;
  const poner = (id, texto, fn) => {
    if (document.getElementById(id)) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sm";
    b.id = id;
    b.textContent = texto;
    b.onclick = fn;
    m.append(b);
  };
  poner("s-era", `${t("Estilo", "Style")}: ${leer(ESTILO) ? 2026 : 2027}`, () => {
    leer(ESTILO) ? borrar(ESTILO) : guardar(ESTILO, 2026);
    location.replace(location.pathname);
  });
  if (!leer(HECHO)) poner("s-rev", t("Revancha: 2026.exe", "Rematch: 2026.exe"), correr);
}

export function iniciar() {
  menu();
  if (/[?&]2026\b/.test(location.search)) return void setTimeout(correr, 3000);
  if (leer(HECHO) || leer(PERDIDO)) return;
  let segundos = 0;
  const espera = setInterval(() => {
    if (document.hidden || !raiz.classList.contains("ny27")) return;
    if (++segundos < 60 || document.getElementById("bv27")) return;
    clearInterval(espera);
    correr();
  }, 1000);
}
