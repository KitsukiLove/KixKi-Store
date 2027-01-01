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

const revancha = () => {
  try {
    sessionStorage.setItem("kixki-revancha", "1");
  } catch (e) {
    /* sin almacenamiento */
  }
  location.replace(location.pathname);
};

async function correr() {
  if (window.KX_2026) return revancha(); /* la pelea siempre es sobre la página de 2027 */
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
  const fila = (n, h) => `<div class="v26-fila"><span>${n}</span>${h}</div>`;
  velo.innerHTML = `<div class="v26-hud">${fila(t("Ovejas", "Sheep"), '<b class="v26-ov"></b>')}${fila("2026.exe", '<b class="v26-hp"></b>')}${fila(t("Golpe", "Charge"), '<div class="v26-vida"><i></i></div>')}<p role="status"></p><button type="button" class="v26-no">${t("Ahora no", "Not now")}</button></div>`;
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
  const casa = (i) => [innerWidth * (i ? 0.72 : 0.28) - 40, $(".v26-hud").offsetTop - 62];
  const ovejas = [
    svg(FOTOGRAMAS.idle, "idle"),
    spr(FLOJA.ojos, 4),
  ].map((h, i) => {
    const e = nuevo("div", "v26-o", h);
    poner(e, ...casa(i));
    return e;
  });

  let vidas = 3, jefeVida = 3, carga = 0, turno = 0, reloj = 0, raf = 0;
  const logo = document.querySelector("h1 .lw") || document.querySelector("h1");
  const todo = () => [logo, ...document.querySelectorAll("#desk .di")];
  const robadas = () => todo().filter((e) => e.classList.contains("v26-robada"));
  /* la versión nueva se rompe en trozos y cae; debajo ya está la de antes */
  const derrumbar = (el) => {
    const pieza = el === logo ? el : el.querySelector("svg");
    const r = pieza.getBoundingClientRect(), cs = getComputedStyle(pieza);
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const N = 4;
    el.trozos = [];
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const d = nuevo("div", "v26-trozo");
        const copia = pieza.cloneNode(true);
        for (const p of ["background", "outline", "filter"]) copia.style[p] = cs[p];
        d.append(copia);
        d.style.cssText = `width:${r.width}px;height:${r.height}px;translate:${r.left}px ${r.top}px;clip-path:inset(${(y * 100) / N}% ${100 - ((x + 1) * 100) / N}% ${100 - ((y + 1) * 100) / N}% ${(x * 100) / N}%)`;
        d.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${azar(-18, 18)}px,${azar(50, 110)}px) rotate(${azar(-12, 12)}deg)`, opacity: 0 }], { duration: 800, delay: (N - 1 - y) * 350 + azar(0, 300), fill: "forwards", easing: "steps(8)" });
        el.trozos.push(d);
        setTimeout(() => d.remove(), 2400);
      }
  };
  const robar = (el) => {
    derrumbar(el);
    el.classList.add("v26-robada");
    if (el === logo) return raiz.classList.add("v26-logo");
    const n = cats.find((c) => c.id === el.dataset.id)?.apps.length;
    const em = el.querySelector("em");
    if (!em) return;
    em.dataset.ny ??= em.textContent;
    em.textContent = n ? `${n} apps` : t("no existía", "didn't exist");
    el.classList.toggle("v26-sin", !n);
  };
  const devolver = (el) => {
    el.trozos?.forEach((d) => d.remove());
    el.classList.remove("v26-robada", "v26-sin");
    if (el === logo) return raiz.classList.remove("v26-logo");
    const em = el.querySelector("em");
    if (em?.dataset.ny) em.textContent = em.dataset.ny;
  };
  const pintar = () => {
    const vidasTxt = (n) => "♥".repeat(n) + "♡".repeat(3 - n);
    $(".v26-ov").textContent = vidasTxt(vidas);
    $(".v26-hp").textContent = vidasTxt(jefeVida);
    $(".v26-vida i").style.width = `${carga * 25}%`;
  };
  const restaurar = () => robadas().forEach(devolver);
  let gen = 0;
  const parar = () => {
    gen++;
    clearInterval(reloj);
    cancelAnimationFrame(raf);
  };
  /* tocar algo robado lo recupera (y no lo abre) */
  const tocar = (e) => {
    const el = e.target.closest?.(".v26-robada");
    if (!el || carga >= 4) return;
    e.preventDefault();
    e.stopPropagation();
    const r = el.getBoundingClientRect(), i = turno++ % 2;
    poner(ovejas[i], r.left + r.width / 2 - 40, r.top);
    setTimeout(() => poner(ovejas[i], ...casa(i)), 300);
    devolver(el);
    window.KXS?.baa?.();
    carga++;
    pintar();
    if (carga < 4) return;
    parar();
    golpear();
  };
  addEventListener("click", tocar, true);
  const salir = () => {
    parar();
    removeEventListener("click", tocar, true);
    restaurar();
    abierta = false;
    raiz.classList.remove("v26on");
    if (window.KXPET) KXPET.hold = false;
    velo.remove();
  };
  $(".v26-no").onclick = () => {
    salir();
    if (leer(ESTILO)) location.replace(location.pathname);
  };
  const boton = (txt, fn) => {
    const b = nuevo("button", "v26-push", txt);
    b.onclick = fn;
    return b;
  };

  /* paso 1: 2026.exe agarra el logo y las carpetas y los deja como antes */
  const recuperar = () => {
    carga = 0;
    let n = 0;
    pintar();
    decir("¡Está cambiando tu página por la de 2026! Toca 4 cosas cambiadas para recuperarlas.", "It's turning your page into 2026! Tap 4 changed things to take them back.");
    const soltar = () => {
      if (document.hidden) return;
      if (robadas().length >= 4) {
        restaurar();
        vidas--;
        pintar();
        if (!vidas) return perder();
        return decir("¡Demasiado 2026! Pierden un corazón.", "Too much 2026! You lose a heart.");
      }
      const libres = todo().filter((e) => !e.classList.contains("v26-robada") && e.getClientRects().length);
      const aLaVista = libres.filter((e) => {
        const r = e.getBoundingClientRect();
        return r.top >= 0 && r.bottom < $(".v26-hud").offsetTop - 64 && r.left >= 0 && r.right <= innerWidth;
      });
      const grupo = aLaVista.length ? aLaVista : libres;
      const el = !n++ && libres.includes(logo) ? logo : grupo[Math.floor(Math.random() * grupo.length)];
      if (!el) return;
      const lejos = !aLaVista.includes(el), mio = gen;
      if (lejos) el.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
      setTimeout(() => {
        if (mio !== gen) return;
        const r = el.getBoundingClientRect();
        poner(jefe, r.left + r.width / 2 - 45, r.top > 80 ? r.top - 58 : r.bottom - 12);
        setTimeout(() => {
          if (mio !== gen) return;
          jefe.classList.add("come");
          robar(el);
        }, 550);
      }, lejos ? 600 : 0);
    };
    const turnoJefe = () => {
      jefe.classList.remove("come");
      soltar();
    };
    reloj = setInterval(turnoJefe, 3600 - (3 - jefeVida) * 500);
    turnoJefe();
  };

  /* paso 2: golpe en equipo, cada oveja detiene la marca en la zona verde */
  const golpear = () => {
    restaurar();
    jefe.classList.remove("come");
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
    borrar(ESTILO);
    $(".v26-no").remove();
    jefe.remove();
    decir("¡Ganaron! Se quedan el estilo 2027 y las carpetas nuevas. 💜", "You won! The 2027 style and new folders stay. 💜");
    boton(t("¡Feliz 2027!", "Happy 2027!"), () => {
      salir();
      document.getElementById("s-rev")?.remove();
      menu();
    });
  };
  const perder = () => {
    parar();
    todo().forEach(robar);
    $(".v26-hud").style.zIndex = 9;
    guardar(ESTILO, 2026);
    guardar(PERDIDO, 1);
    $(".v26-no").remove();
    jefe.remove();
    decir("Atrapadas en el tiempo… Desbloqueaste el Estilo 2026. Para volver a 2027 hay que vencerlo.", "Trapped in time… You unlocked the 2026 Style. Beat it to get 2027 back.");
    boton(t("Ver mi página de 2026", "See my 2026 page"), () => location.replace(location.pathname));
  };

  pintar();
  decir("2026.exe: ¡Nada de año nuevo! Voy a dejar todo como antes.", "2026.exe: No new year! I'm putting everything back.");
  const empezar = boton(t("🐑 ¡Despierta, Ovejita!", "🐑 Wake up, little sheep!"), () => {
    empezar.remove();
    recuperar();
  });
}

/* en el menú, solo si alguna vez perdiste: en 2026 se pelea por 2027; en 2027 puedes volver al 2026 */
function menu() {
  const m = document.getElementById("sm");
  if (!m || !leer(PERDIDO)) return;
  const id = window.KX_2026 ? "s-rev" : "s-era";
  if (document.getElementById(id)) return;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "sm";
  b.id = id;
  b.textContent = window.KX_2026 ? t("Pelear por 2027", "Fight for 2027") : t("Estilo 2026", "2026 Style");
  b.onclick = window.KX_2026
    ? revancha
    : () => {
        guardar(ESTILO, 2026);
        location.replace(location.pathname);
      };
  m.append(b);
}

export function iniciar() {
  menu();
  let vuelve = false;
  try {
    vuelve = !!sessionStorage.getItem("kixki-revancha");
    sessionStorage.removeItem("kixki-revancha");
  } catch (e) {
    /* sin almacenamiento */
  }
  const prueba = vuelve || /[?&]2026\b/.test(location.search);
  if (!prueba && (leer(HECHO) || leer(PERDIDO))) return;
  let segundos = 0;
  const espera = setInterval(() => {
    if (document.hidden || (!prueba && !raiz.classList.contains("ny27"))) return;
    /* nunca encima de la ventana de bienvenida: primero se cierra */
    if (++segundos < (prueba ? 4 : 60) || document.getElementById("bv27")) return;
    clearInterval(espera);
    correr();
  }, 1000);
}
