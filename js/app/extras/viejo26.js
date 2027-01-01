/* 2026.exe no responde: la ventana del año viejo no quiere cerrarse. Sale una vez tras el estreno (?2026 la repite). */
import { guardar, leer } from "../../core/store.js";
import { idioma } from "../../core/util.js";
import { FOTOGRAMAS, svg } from "../../kixki/oveja/sprites.js";

const HECHO = "kixki-2026";
const t = (es, en) => (idioma() === "en" ? en : es);
const raiz = document.documentElement;

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const azar = (n) => Math.random() * Math.max(0, n);

async function correr() {
  const velo = document.createElement("div");
  velo.id = "v26";
  velo.innerHTML = `<div class="v26-d"><div class="v26-vida"><em></em><i></i></div><p role="status"><b></b> <span></span></p><button type="button" class="v26-no">${t("Ahora no", "Not now")}</button></div>`;
  document.body.append(velo);
  const $v = (q) => velo.querySelector(q);
  const vivo = () => velo.isConnected;
  const pet = document.getElementById("pet");
  const salir = () => {
    if (window.KXPET) KXPET.hold = false;
    pet?.classList.remove("kq-chat");
    raiz.classList.remove("v26on");
    removeEventListener("keydown", tecla);
    velo.remove();
  };
  const tecla = (e) => e.key === "Escape" && salir();
  addEventListener("keydown", tecla);
  $v(".v26-no").onclick = salir;
  raiz.classList.add("v26on");
  pet?.classList.add("kq-chat");
  if (window.KXPET) KXPET.hold = true;

  const decir = (quien, es, en) => {
    if (!vivo()) return;
    $v(".v26-d b").textContent = quien;
    $v(".v26-d span").textContent = t(es, en);
  };
  const charla = async (lineas) => {
    for (const l of lineas) {
      decir(...l);
      await esperar(2800);
      if (!vivo()) return;
    }
  };
  const barra = (fase, parte) => {
    $v(".v26-vida em").textContent = fase;
    $v(".v26-vida i").style.width = `${Math.max(0, parte) * 100}%`;
  };
  const poner = (e, x, y) => (e.style.translate = `${x}px ${y}px`);
  const nuevo = (etiqueta, clase, html) => {
    const e = document.createElement(etiqueta);
    e.className = clase;
    e.innerHTML = html;
    velo.append(e);
    return e;
  };
  const cada = (ms, fn) => {
    const id = setInterval(() => (vivo() ? document.hidden || fn() : clearInterval(id)), ms);
    return () => clearInterval(id);
  };

  const k = document.createElement("div");
  k.className = "v26-k";
  k.innerHTML = svg(FOTOGRAMAS.idle, "idle");
  const casa = () => poner(k, innerWidth / 2 - 36, innerHeight - 340);
  const grito = (x, y, txt) => {
    const g = nuevo("b", "v26-pum", txt);
    poner(g, x, y);
    setTimeout(() => g.remove(), 500);
  };
  const cabezazo = async (v) => {
    const r = v.getBoundingClientRect();
    poner(k, r.left + r.width / 2 - 36, r.bottom - 30);
    await esperar(300);
    if (!vivo()) return;
    grito(r.left + 40, r.top + 20, "¡PUM!");
    window.KXS?.baa?.();
    v.classList.remove("golpe");
    void v.offsetWidth;
    v.classList.add("golpe");
    casa();
  };
  const ventana = (titulo, texto) => nuevo("button", "v26-w", `<header><b>${titulo}</b><span>✕</span></header><p>${texto}</p>`);
  const huir = (v) => poner(v, azar(innerWidth - 220), 70 + azar(innerHeight - 450));

  /* — el error inesperado — */
  velo.classList.add("v26-glitch");
  const jefe = ventana("⚠️ 0x2026", t("Error inesperado: no se pudo eliminar 2026.exe", "Unexpected error: 2026.exe could not be deleted"));
  jefe.type = "button";
  poner(jefe, innerWidth / 2 - 106, 110);
  await esperar(1500);
  velo.classList.remove("v26-glitch");
  velo.append(k);
  casa();
  await charla([
    ["Kixki", "¿Un error? Si yo borré todo como siempre…", "An error? I deleted everything like always…"],
    ["2026.exe", "NO. ME. VOY.", "I. AM. NOT. LEAVING."],
    ["Kixki", "¿Y por qué no te querrías ir?", "And why wouldn't you want to leave?"],
    ["2026.exe", "¡Atrápame y te lo digo!", "Catch me and I'll tell you!"],
  ]);
  if (!vivo()) return;
  jefe.innerHTML = `<header><b>2026.exe</b><span>✕</span></header><p>${t("¡No me borres!", "Don't delete me!")}</p>`;

  /* — fase 1: huye y dispara avisos; si uno llega a Kixki, recupera vida — */
  await new Promise((listo) => {
    let vida = 6, ocupada = false;
    const pintar = () => barra(t("Fase 1", "Phase 1"), vida / 6);
    pintar();
    decir("Kixki", "Tócalo para atacar y rompe los ⚠️ antes de que me den.", "Tap it to attack and break the ⚠️ before they hit me.");
    const mover = cada(1200, () => huir(jefe));
    const tirar = cada(1100, () => {
      const p = nuevo("button", "v26-p", "⚠️");
      const r = jefe.getBoundingClientRect();
      poner(p, r.left + 80, r.top + 40);
      p.onpointerdown = () => p.remove();
      setTimeout(() => poner(p, innerWidth / 2 - 22, innerHeight - 320), 40);
      setTimeout(() => {
        if (!p.isConnected) return;
        p.remove();
        vida = Math.min(6, vida + 1);
        grito(innerWidth / 2 - 30, innerHeight - 340, "¡AY!");
        pintar();
      }, 2100);
    });
    jefe.onclick = async () => {
      if (ocupada) return;
      ocupada = true;
      await cabezazo(jefe);
      ocupada = false;
      vida--;
      pintar();
      if (vida > 0) return huir(jefe);
      mover();
      tirar();
      jefe.onclick = null;
      velo.querySelectorAll(".v26-p").forEach((p) => p.remove());
      listo();
    };
  });
  await charla([
    ["2026.exe", "Si me voy… nadie se va a acordar de mí.", "If I leave… nobody will remember me."],
    ["Kixki", "¿Eso crees?", "Is that what you think?"],
    ["2026.exe", "¡Todos celebran al nuevo! ¡Seremos muchos!", "Everyone cheers for the new one! We'll be many!"],
  ]);
  if (!vivo()) return;

  /* — fase 2: copias; solo la que tiene 💜 es la de verdad — */
  await new Promise((listo) => {
    let vida = 4, ocupada = false;
    const todas = [jefe, ...[1, 2, 3].map(() => ventana("2026.exe", ""))];
    const pintar = () => {
      barra(t("Fase 2", "Phase 2"), vida / 4);
      todas.forEach((v) => {
        v.querySelector("p").textContent = v === jefe ? "💜" : "🖤";
        huir(v);
      });
    };
    pintar();
    decir("Ovejita", "¡Beee! La de verdad tiene el corazón morado.", "Baaa! The real one has the purple heart.");
    const mover = cada(1700, pintar);
    todas.forEach((v) => {
      v.onclick = async () => {
        if (ocupada) return;
        if (v !== jefe) return grito(parseFloat(v.style.translate) || 40, 200, t("¡Copia!", "Copy!"));
        ocupada = true;
        await cabezazo(v);
        ocupada = false;
        if (--vida > 0) return pintar();
        mover();
        todas.slice(1).forEach((c) => c.remove());
        jefe.onclick = null;
        listo();
      };
    });
  });
  if (!vivo()) return;

  /* — fase 3: empujón entre las dos — */
  jefe.classList.add("jefe");
  jefe.querySelector("p").textContent = t("¡No quiero ser olvidado!", "I don't want to be forgotten!");
  poner(jefe, innerWidth / 2 - 106, 110);
  const amiga = nuevo("div", "v26-k", pet?.querySelector(".f-ojos")?.outerHTML || "");
  await new Promise((listo) => {
    let fuerza = 0.2, hecho = false;
    const boton = nuevo("button", "v26-push", t("¡EMPUJEN!", "PUSH!"));
    decir("Kixki", "¡Juntas! ¡Toca muy rápido!", "Together! Tap really fast!");
    const pintar = () => {
      barra(t("Empuje", "Push"), fuerza);
      const y = innerHeight - 340 - fuerza * (innerHeight - 580);
      poner(k, innerWidth / 2 - 80, y);
      poner(amiga, innerWidth / 2 + 8, y);
    };
    const caer = cada(200, () => {
      fuerza = Math.max(0.05, fuerza - 0.025);
      pintar();
    });
    boton.onpointerdown = boton.onkeydown = () => {
      if (hecho) return;
      fuerza += 0.07;
      pintar();
      if (fuerza < 1) return;
      hecho = true;
      caer();
      boton.remove();
      listo();
    };
  });
  grito(innerWidth / 2 - 50, 180, "¡PUUUM!");
  amiga.remove();
  casa();

  /* — final: no se borra, se guarda — */
  jefe.classList.remove("jefe");
  jefe.querySelector("p").textContent = "…";
  barra("", 0);
  await charla([
    ["2026.exe", "Perdón… solo tenía miedo.", "Sorry… I was just scared."],
    ["Kixki", "Con razón no se podía eliminar. Los recuerdos no se borran.", "No wonder it couldn't be deleted. Memories aren't erased."],
    ["Kixki", "No te vamos a borrar. Te vamos a guardar.", "We won't delete you. We'll keep you."],
  ]);
  if (!vivo()) return;
  $v(".v26-no").remove();
  const guarda = nuevo("button", "v26-push", t("📁 Guardar en Recuerdos", "📁 Save to Memories"));
  guarda.onclick = async () => {
    guarda.remove();
    guardar(HECHO, 1);
    jefe.classList.add("guardada");
    decir("2026.exe", "Gracias. Cuiden bien al 2027. 💜", "Thank you. Take good care of 2027. 💜");
    await esperar(3500);
    salir();
  };
}

export function iniciar() {
  const probar = /[?&]2026\b/.test(location.search);
  if (probar) return void setTimeout(correr, 3000);
  if (leer(HECHO)) return;
  let segundos = 0;
  const espera = setInterval(() => {
    if (document.hidden || !raiz.classList.contains("ny27")) return;
    /* un minuto con la tienda ya actualizada y sin la ventana de bienvenida encima */
    if (++segundos < 60 || document.getElementById("bv27")) return;
    clearInterval(espera);
    correr();
  }, 1000);
}
