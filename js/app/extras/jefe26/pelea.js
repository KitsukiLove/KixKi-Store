/*
  La pelea: 2026.exe corrompe el logo y las carpetas; tocarlas las recupera y carga el golpe.
  Con el golpe cargado, cada oveja detiene la marca en la zona verde. Resuelve true (ganan) o false (pierden).
*/

import { reducirMovimiento } from "../../../core/util.js";
import {
  azar,
  chispas,
  crear,
  crearOvejita,
  decirSobre,
  destello,
  gesticular,
  mosaico,
  pausa,
  poner,
  sacudir,
  sonar,
  t,
} from "./comun.js";

const raiz = document.documentElement;
const GRITOS = [
  ["¡NO ME BORREN!", "DON'T DELETE ME!"],
  ["¡Todavía me quedan archivos!", "I still have files left!"],
  ["¡Todo vuelve a 2026!", "Everything goes back to 2026!"],
];

export function pelear(velo, { jefe, kx, cats, facil }) {
  return new Promise((resolver) => combate(velo, jefe, kx, cats, facil, resolver));
}

function combate(velo, jefe, kx, cats, facil, resolver) {
  let fallosFinal = 0; /* golpes fallados en la última vida del jefe */
  const hud = crear(velo, "div", "v26-hud");
  const fila = (n, h) => `<div class="v26-fila"><span>${n}</span>${h}</div>`;
  hud.innerHTML = `${fila(t("Ovejas", "Sheep"), '<b class="v26-ov"></b>')}${fila("2026.exe", `<div class="v26-hp"><i></i><i></i><i></i></div>`)}${fila(t("Golpe", "Charge"), '<div class="v26-vida"><i></i><i></i><i></i><i></i></div>')}<p role="status"></p><button type="button" class="v26-no">${t("Rendirme", "Give up")}</button>`;
  const decir = (es, en) => (hud.querySelector("p").textContent = t(es, en));
  const ovejas = [kx, crearOvejita(velo)];
  /* a los lados del marcador; en pantallas angostas, encima de él */
  const casa = (i) => {
    const h = hud.getBoundingClientRect();
    return innerWidth > 700
      ? [i ? h.right + 16 : h.left - 92, h.bottom - 52]
      : [i ? innerWidth - 74 : 12, h.top - 52];
  };
  const irACasa = (i) => {
    ovejas[i].style.transition = "";
    ovejas[i].classList.toggle("v26-alreves", !!i);
    poner(ovejas[i], ...casa(i));
  };
  poner(ovejas[1], innerWidth + 60, casa(1)[1]);
  kx.dataset.g = "idle";
  requestAnimationFrame(() => [0, 1].forEach(irACasa));

  let vidas = 3,
    hp = 3,
    carga = 0,
    turno = 0,
    reloj = 0,
    raf = 0,
    gen = 0,
    activa = true;
  const logo = document.querySelector("h1 .lw") || document.querySelector("h1");
  const todo = () => [logo, ...document.querySelectorAll("#desk .di")];
  const robadas = () => todo().filter((e) => e.classList.contains("v26-robada"));
  const ancho = () => jefe.offsetWidth;
  const centroJefe = () => [innerWidth / 2 - ancho() / 2, Math.min(170, innerHeight * 0.2)];
  const irJefe = (x, y) =>
    poner(jefe, Math.max(4, Math.min(innerWidth - ancho() - 4, x)), Math.max(8, y));
  irJefe(...centroJefe());

  /* la versión nueva se la comen cuadro por cuadro; debajo queda la de 2026 */
  /* el logo se parte en 6 tiras que solo se mueven y desvanecen: sin filtros, no traba el celular */
  const devorarLogo = (el) => {
    const pieza = el.querySelector(".wm") || el;
    const r = pieza.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const originales = [...pieza.querySelectorAll("path")].map((p) => getComputedStyle(p));
    const molde = pieza.cloneNode(true);
    molde.querySelectorAll("path").forEach((p, i) => {
      p.style.fill = originales[i].fill;
      p.style.display = originales[i].display;
    });
    molde.querySelectorAll("g, g *").forEach((g) => (g.style.animation = "none"));
    el.trozos = [];
    for (let i = 0; i < 6; i++) {
      const d = crear(velo, "div", "v26-trozo");
      d.append(molde.cloneNode(true));
      d.style.cssText = `width:${r.width}px;height:${r.height}px;translate:${r.left}px ${r.top}px;clip-path:inset(${(i * 100) / 6}% 0 ${((5 - i) * 100) / 6}% 0)`;
      const lado = i % 2 ? 1 : -1;
      d.animate(
        [
          { opacity: 1, transform: "none" },
          { opacity: 1, transform: `translateX(${lado * 22}px)`, offset: 0.35 },
          { opacity: 1, transform: `translateX(${-lado * 14}px)`, offset: 0.65 },
          { opacity: 0, transform: `translateX(${lado * 60}px)` },
        ],
        { duration: 700, delay: i * 60, fill: "both", easing: "steps(3)" }
      );
      el.trozos.push(d);
      setTimeout(() => d.remove(), 1100);
    }
  };
  const devorar = (el) => {
    if (el === logo) return devorarLogo(el);
    const pieza = el.querySelector("svg");
    const r = pieza.getBoundingClientRect(),
      cs = getComputedStyle(pieza);
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const N = 4;
    el.trozos = [];
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const d = crear(velo, "div", "v26-trozo");
        const copia = pieza.cloneNode(true);
        for (const p of ["background", "outline", "filter", "boxShadow"]) copia.style[p] = cs[p];
        d.append(copia);
        d.style.cssText = `width:${r.width}px;height:${r.height}px;translate:${r.left}px ${r.top}px;clip-path:inset(${(y * 100) / N}% ${100 - ((x + 1) * 100) / N}% ${100 - ((y + 1) * 100) / N}% ${(x * 100) / N}%)`;
        d.animate(
          [
            { opacity: 1, filter: "none", transform: "none" },
            {
              opacity: 1,
              filter: "hue-rotate(140deg) saturate(3)",
              transform: `translate(${azar(-7, 7)}px,0)`,
              offset: 0.6,
            },
            { opacity: 0, filter: "brightness(0)", transform: "none" },
          ],
          { duration: 420, delay: azar(0, 900), fill: "both", easing: "steps(3)" }
        );
        el.trozos.push(d);
        setTimeout(() => d.remove(), 1350);
      }
  };
  const robar = (el) => {
    devorar(el);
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
  const restaurar = () => robadas().forEach(devolver);

  /* rayo de datos entre la boca y lo que va a corromper */
  const rayo = (x, y) => {
    const r = jefe.getBoundingClientRect();
    const x0 = r.left + r.width / 2,
      y0 = r.top + r.height * 0.62;
    for (let i = 1; i <= 14; i++) {
      const p = crear(velo, "i", "v26-px v26-rayo");
      p.style.cssText = `left:${x0 + ((x - x0) * i) / 14 + azar(-5, 5)}px;top:${y0 + ((y - y0) * i) / 14 + azar(-5, 5)}px;background:${i % 2 ? "#ff3fa4" : "#3fe8ff"};animation-delay:${i * 30}ms`;
      setTimeout(() => p.remove(), 900);
    }
  };

  const pintar = () => {
    hud.querySelector(".v26-ov").textContent = "♥".repeat(vidas) + "♡".repeat(3 - vidas);
    [...hud.querySelectorAll(".v26-hp i")].forEach((e, i) => e.classList.toggle("no", i >= hp));
    [...hud.querySelectorAll(".v26-vida i")].forEach((e, i) => e.classList.toggle("si", i < carga));
    jefe.dataset.hp = hp;
  };
  const parar = () => {
    gen++;
    clearInterval(reloj);
    cancelAnimationFrame(raf);
  };

  const perderCorazon = (es, en) => {
    vidas--;
    pintar();
    destello(velo, "#ff3fa4");
    sonar("estallar", 0, 0.5);
    sacudir([document.getElementById("desk"), document.querySelector(".hero"), hud], 10);
    decir(es, en);
  };

  /* tocar algo corrompido lo recupera (y no lo abre) */
  const tocar = (e) => {
    const el = e.target.closest?.(".v26-robada");
    if (!el) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (carga >= 4 || !activa) return;
    const r = el.getBoundingClientRect(),
      i = turno++ % 2,
      x = r.left + r.width / 2;
    ovejas[i].style.transition = "translate .25s steps(6)";
    ovejas[i].classList.toggle("v26-alreves", x < ovejas[i].getBoundingClientRect().left);
    poner(ovejas[i], x - 36, r.top + r.height / 2 - 30);
    setTimeout(() => activa && irACasa(i), 420);
    devolver(el);
    chispas(velo, x, r.top + r.height / 2, 18);
    window.KXS?.baa?.();
    carga++;
    pintar();
    if (carga < 4) return;
    parar();
    golpear();
  };

  /* fase 1: el monstruo corrompe cosas de una en una */
  const recuperar = () => {
    carga = 0;
    let n = 0;
    pintar();
    decir(
      "¡Está dejando tu página como en 2026! Toca 4 cosas corrompidas para cargar el golpe.",
      "It's turning your page into 2026! Tap 4 corrupted things to charge a hit."
    );
    const soltar = () => {
      if (document.hidden) return;
      if (robadas().length >= 4) {
        restaurar();
        perderCorazon("¡Demasiado 2026! Pierden un corazón.", "Too much 2026! You lose a heart.");
        if (!vidas) terminar(false);
        return;
      }
      const libres = todo().filter(
        (e) => !e.classList.contains("v26-robada") && e.getClientRects().length
      );
      const aLaVista = libres.filter((e) => {
        const r = e.getBoundingClientRect();
        return r.top >= 0 && r.bottom < hud.offsetTop - 40 && r.left >= 0 && r.right <= innerWidth;
      });
      const grupo = aLaVista.length ? aLaVista : libres;
      const el =
        !n++ && libres.includes(logo) ? logo : grupo[Math.floor(Math.random() * grupo.length)];
      if (!el) return;
      const lejos = !aLaVista.includes(el),
        mio = gen;
      if (lejos) el.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
      setTimeout(
        () => {
          if (mio !== gen) return;
          const r = el.getBoundingClientRect();
          /* se pone al lado (en pantallas angostas, arriba o abajo), nunca encima de lo que ataca */
          const a = ancho();
          if (innerWidth < 600) {
            const arriba = r.top - a - 12;
            irJefe(r.left + r.width / 2 - a / 2, arriba > 8 ? arriba : r.bottom + 12);
          } else {
            const derecha = r.right + a + 30 < innerWidth;
            irJefe(derecha ? r.right + 30 : r.left - a - 30, r.top + r.height / 2 - a / 2);
          }
          setTimeout(() => {
            if (mio !== gen) return;
            const q = el.getBoundingClientRect();
            gesticular(jefe, "a", "b", 700);
            rayo(q.left + q.width / 2, q.top + q.height / 2);
            sonar("subir", 0, 0.35, 0.3);
            setTimeout(() => mio === gen && robar(el), 420);
          }, 520);
        },
        lejos ? 600 : 0
      );
    };
    reloj = setInterval(soltar, 3500 - (3 - hp) * 450);
    soltar();
  };

  /* fase 2: golpe en equipo */
  const golpear = () => {
    restaurar();
    irJefe(...centroJefe());
    const ronda = 3 - hp;
    /* última vida: más fácil tras fallarla una vez o en la revancha */
    const ayuda = ronda === 2 && (facil || fallosFinal > 0);
    const zona = 34 - ronda * 7 + (ayuda ? 6 : 0);
    const vaiven = 1500 - ronda * 300 + (ayuda ? 200 : 0);
    const golpe = crear(
      velo,
      "div",
      "v26-golpe",
      `<header>Golpe.exe</header><div class="v26-tiro"><u style="left:${50 - zona / 2}%;width:${zona}%"></u><i></i></div><button type="button" class="v26-boton"></button>`
    );
    const marca = golpe.querySelector(".v26-tiro i"),
      b = golpe.querySelector("button");
    const nombres = ["Kixki", t("Ovejita", "Little sheep")];
    let quien = 0,
      pos = 0;
    const inicio = performance.now();
    const mover = (ahora) => {
      const p = ((ahora - inicio) / vaiven) % 2;
      pos = (p > 1 ? 2 - p : p) * 100;
      marca.style.left = `${pos}%`;
      raf = requestAnimationFrame(mover);
    };
    raf = requestAnimationFrame(mover);
    decir(
      "¡Golpe en equipo! Detengan la marca en el verde, una y luego la otra.",
      "Team hit! Stop the marker in the green, one then the other."
    );
    b.textContent = `¡${nombres[0]}!`;
    b.focus({ preventScroll: true });
    b.onclick = async () => {
      const bien = Math.abs(pos - 50) <= zona / 2;
      if (bien && !quien) {
        quien = 1;
        sonar("tic");
        ovejas[0].dataset.g = "jump";
        b.textContent = `¡${nombres[1]}!`;
        return;
      }
      parar();
      golpe.remove();
      if (!bien && hp === 1) fallosFinal++;
      await (bien ? acertar() : fallar());
      if (!activa) return;
      ovejas[0].dataset.g = "idle";
      [0, 1].forEach(irACasa);
      if (!hp) return terminar(true);
      if (!vidas) return terminar(false);
      jefe.classList.remove("aturdido");
      jefe.dataset.g = "a";
      decirSobre(velo, jefe, "2026.exe", t(...GRITOS[hp - 1]));
      await pausa(1500);
      velo.querySelector(".v26-globo")?.remove();
      if (activa) recuperar();
    };
  };

  const acertar = async () => {
    const r = jefe.getBoundingClientRect();
    const x = r.left + r.width / 2,
      y = r.top + r.height / 2;
    ovejas.forEach((o, i) => {
      o.classList.toggle("v26-alreves", !!i);
      o.style.transition = "translate .35s steps(8)";
      poner(o, x + (i ? 5 : -75), y - 30);
    });
    ovejas[0].dataset.g = "jump";
    await pausa(360);
    hp--;
    pintar();
    jefe.classList.add("aturdido");
    jefe.dataset.g = "golpe";
    destello(velo);
    sonar("estallar", 0, 0);
    chispas(velo, x, y, 50, ["#ffd45e", "#fff", "#ff3fa4", "#3fe8ff"], 200);
    const pum = crear(velo, "b", "v26-pum", t("¡PUM!", "BOOM!"));
    poner(pum, x - 60, y - r.height / 2 - 30);
    setTimeout(() => pum.remove(), 900);
    sacudir([jefe, document.getElementById("desk"), document.querySelector(".hero"), hud], 16, 500);
    decir("¡PUM! Juntas sí pudieron.", "BOOM! Together you did it.");
    await pausa(1100);
  };

  const fallar = async () => {
    const [x, y] = casa(0);
    jefe.style.transition = "translate .3s steps(6)";
    gesticular(jefe, "a", "b", 900);
    irJefe(x - 10, y - ancho() * 0.5);
    await pausa(320);
    ovejas[0].dataset.g = "jump";
    perderCorazon("¡Fallaron! 2026.exe les quita un corazón.", "Missed! 2026.exe takes a heart.");
    await pausa(1100);
    jefe.style.transition = "";
    irJefe(...centroJefe());
  };

  const terminar = async (ganaron) => {
    if (!activa) return;
    activa = false;
    parar();
    removeEventListener("click", tocar, true);
    velo.querySelector(".v26-golpe")?.remove();
    velo.querySelector(".v26-globo")?.remove();
    hud.remove();
    jefe.style.transition = "";
    irJefe(...centroJefe());
    if (ganaron) await victoria();
    else await derrota();
    resolver(ganaron);
  };

  const victoria = async () => {
    restaurar();
    jefe.classList.add("aturdido");
    jefe.dataset.g = "golpe";
    decirSobre(velo, jefe, "2026.exe", t("N-no… m-me… quiero…", "I d-don't… w-want…"));
    for (let i = 0; i < 5; i++) {
      const r = jefe.getBoundingClientRect();
      chispas(velo, r.left + azar(0, r.width), r.top + azar(0, r.height), 14, [
        "#ff3fa4",
        "#3fe8ff",
        "#e4ddf2",
      ]);
      sonar("estallar", azar(-0.7, 0.7), 0.5);
      sacudir([jefe], 6 + i * 3);
      await pausa(420);
    }
    velo.querySelector(".v26-globo")?.remove();
    const r = jefe.getBoundingClientRect();
    destello(velo);
    sonar("estallar", 0, 0);
    sonar("ding");
    chispas(
      velo,
      r.left + r.width / 2,
      r.top + r.height / 2,
      90,
      ["#ff3fa4", "#3fe8ff", "#ffd45e", "#fff"],
      320
    );
    jefe.remove();
    ovejas.forEach((o) => {
      o.dataset.g = "happy";
      o.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(-28px)" },
          { transform: "translateY(0)" },
        ],
        { duration: 500, iterations: reducirMovimiento() ? 1 : 4, easing: "steps(6)" }
      );
    });
  };

  /* pierden: el monstruo se come todo, una cosa tras otra, y la pantalla entera se corrompe */
  const derrota = async () => {
    ovejas.forEach((o) => (o.dataset.g = "idle"));
    jefe.animate([{ scale: 1 }, { scale: 1.6 }], {
      duration: 500,
      easing: "steps(5)",
      fill: "forwards",
    });
    gesticular(jefe, "a", "b", 1400);
    decirSobre(
      velo,
      jefe,
      "2026.exe",
      t("¡Ahora me toca a mí! Lo dejo todo como estaba.", "My turn! I'm putting it all back.")
    );
    await pausa(1700);
    velo.querySelector(".v26-globo")?.remove();
    jefe.style.transition = "translate .18s steps(4)";
    const quedan = todo().filter((e) => {
      const r = e.getBoundingClientRect();
      return !e.classList.contains("v26-robada") && r.width && r.bottom > 0 && r.top < innerHeight;
    });
    for (const el of quedan) {
      const r = el.getBoundingClientRect();
      irJefe(r.right + 8, r.top - 20);
      robar(el);
      sonar("tic");
      await pausa(170);
    }
    await pausa(700);
    jefe.style.transition = "translate .5s steps(8)";
    irJefe(innerWidth / 2 - ancho() / 2, innerHeight * 0.28);
    await pausa(550);
    const r = jefe.getBoundingClientRect();
    gesticular(jefe, "a", "b", 2400);
    const aviso = crear(
      document.body,
      "div",
      "v26-reescribe",
      `<p>${t("2026.exe está reescribiendo tu página…", "2026.exe is rewriting your page…")}</p><b>0%</b>`
    );
    aviso.setAttribute("role", "status");
    const num = aviso.querySelector("b");
    sonar("subir", 0, 2.2, 0);
    await mosaico(r.left + r.width / 2, r.top + r.height / 2, {
      ms: 2400,
      alAvanzar: (p) => (num.textContent = `${(p * 100) | 0}%`),
    }).listo;
    destello(document.body, "#ff3fa4");
    await pausa(500);
  };

  addEventListener("click", tocar, true);
  hud.querySelector(".v26-no").onclick = () => terminar(false);
  pintar();
  recuperar();
}
