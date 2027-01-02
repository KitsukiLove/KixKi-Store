/*
  Estilo XP: «fede p» saluda por el Messenger UNA sola vez (se recuerda en este navegador). Suena, dura 10 s y
  Kixki se acerca a mirar: «¿Quién CoÑ# es fede??». Para repetirlo: ?fede y toca la página.
*/

import { guardar, leer } from "../../core/store.js";
import { idioma, reducirMovimiento as RM } from "../../core/util.js";
import { FOTOGRAMAS, svg } from "../../kixki/oveja/sprites.js";

/* ¿tienes el mp3 del aviso? súbelo y pon aquí su ruta (p. ej. "sfx/msn.mp3"); vacío = sonido sintetizado */
const ARCHIVO = "";
const CLAVE = "kixki-fede";
const DURA = 10000;

const raiz = document.documentElement;
const prueba = /[?&]fede\b/.test(location.search);
let audio, mp3;

const css = `
#fede,#fede *{box-sizing:border-box;font-family:"Segoe UI",Tahoma,Verdana,sans-serif;letter-spacing:0;text-shadow:none}
#fede{position:fixed;right:10px;z-index:10000;width:264px;color:#1e2b3c;text-align:left;overflow:hidden;border:1px solid #6d87a6;border-radius:7px 7px 3px 3px;background:linear-gradient(#fff,#eef4fb 45%,#d3e2f2);box-shadow:inset 0 0 0 1px #fff,0 8px 24px rgba(4,20,60,.42);animation:fede-sube .45s cubic-bezier(.2,.9,.3,1) both}
#fede.fuera{animation:fede-baja .45s ease-in both}
#fede .f-cab{display:flex;align-items:center;gap:6px;padding:4px 5px 4px 8px;font-size:11.5px;color:#33506f;background:linear-gradient(#ffffff,#dbe9f8 50%,#c6daf0 51%,#d9e8f8);border-bottom:1px solid #a9bfd8}
#fede .f-cab span{flex:1}
#fede .f-x{width:17px;height:16px;min-width:0;min-height:0;padding:0;margin:0;font-size:12px;line-height:13px;color:#fff;cursor:pointer;border:1px solid #8a2a14;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.55);background:linear-gradient(#f3a58f,#d9532f 50%,#b83210)}
#fede .f-cuerpo{display:flex;gap:11px;align-items:center;padding:10px 12px 8px}
#fede .f-cuerpo p{margin:0;font-size:13px;line-height:1.45}
#fede .f-foto{width:56px;height:56px;flex:none;padding:3px;border-radius:7px;border:1px solid #3d8f1f;background:linear-gradient(145deg,#d8ffb0,#6fc83a 55%,#3f9a1c);box-shadow:0 0 7px rgba(120,220,70,.6)}
#fede .f-foto svg{display:block;width:100%;height:100%;border-radius:4px}
#fede .f-pie{padding:0 10px 6px;text-align:right;font-size:11px;color:#1b5cb0}
@keyframes fede-sube{from{transform:translateY(105%);opacity:0}}
@keyframes fede-baja{to{transform:translateY(105%);opacity:0}}
html.fede-on #kixki{visibility:hidden}
#fede-kk{position:fixed;left:0;z-index:10001;width:90px;height:68px;pointer-events:none;will-change:transform}
#fede-kk .pose{position:absolute;inset:0;transform-origin:50% 100%;transition:transform .22s cubic-bezier(.3,1.7,.6,1)}
#fede-kk svg{position:absolute;inset:0;width:100%;height:100%;display:none;overflow:visible}
#fede-kk[data-f="idle"] .f-idle,#fede-kk[data-f="blink"] .f-blink,#fede-kk[data-f="talk"] .f-talk,#fede-kk[data-f="walkB"] .f-walkB,#fede-kk[data-f="walkC"] .f-walkC,#fede-kk[data-f="jump"] .f-jump{display:block}
#fede-globo{position:fixed;z-index:10002;max-width:min(250px,calc(100vw - 16px));padding:7px 14px 10px;font:600 18px/1.3 "Pixelify Sans",monospace;color:var(--ink);background:var(--surface);border:3px solid var(--line);box-shadow:0 4px 0 var(--sh);pointer-events:none}
#fede-globo b{display:block;font-size:11px;color:var(--acc);letter-spacing:1px}
#fede-globo::after{content:"";position:absolute;left:var(--pico,50%);top:100%;margin-top:7px;width:6px;height:6px;background:var(--line);box-shadow:-6px -6px 0 var(--line),0 -6px 0 var(--surface),6px -6px 0 var(--line)}
#fede-globo.grito{font-size:21px;animation:fede-grito .45s steps(6) 1}
@keyframes fede-grito{0%,100%{translate:0}20%{translate:-5px 2px;scale:1.12}40%{translate:5px -2px;scale:1.12}60%{translate:-4px -1px}80%{translate:3px 1px}}
@media (prefers-reduced-motion:reduce){#fede,#fede.fuera,#fede-globo.grito{animation:none}#fede-kk .pose{transition:none}}`;

const muñeco = (fondo, cuerpo) =>
  `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${fondo}"/><circle cx="24" cy="16" r="9" fill="${cuerpo}"/><path d="M9 43c0-13 6-17 15-17s15 4 15 17q-15 5-30 0z" fill="${cuerpo}"/><ellipse cx="21" cy="12" rx="4" ry="2.6" fill="#fff" opacity=".65"/></svg>`;

const ICONO = `<svg viewBox="0 0 20 16" width="18" height="15" aria-hidden="true"><g fill="#2f86d6"><circle cx="13" cy="4" r="3"/><path d="M8 13c0-5 2-6 5-6s6 1 6 6q-6 2-11 0z"/></g><g fill="#58b52e" stroke="#fff" stroke-width=".7"><circle cx="6" cy="5" r="3.3"/><path d="M.6 15c0-5 2-6.6 5.4-6.6s5.6 1.6 5.6 6.6q-5.5 2-11 0z"/></g></svg>`;

/* el navegador solo deja sonar si el audio se preparó durante un toque o una tecla */
function preparar() {
  try {
    if (ARCHIVO && !mp3) {
      mp3 = new Audio(ARCHIVO);
      mp3.load();
    }
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
  } catch (e) {
    /* sin audio */
  }
}

/* campanita de mensajería de 2007: dos golpes cortos y uno largo */
function campana() {
  if (!audio) return;
  [
    [784, 0, 0.18],
    [1047, 0.11, 0.2],
    [1568, 0.25, 0.75],
  ].forEach(([f, cuando, largo]) => {
    const t = audio.currentTime + 0.03 + cuando;
    [
      [1, 0.2],
      [2.01, 0.06],
      [3, 0.025],
    ].forEach(([armonico, fuerza]) => {
      const o = audio.createOscillator(),
        g = audio.createGain();
      o.frequency.value = f * armonico;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(fuerza, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + largo);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + largo + 0.02);
    });
  });
}

function sonar() {
  if (!leer("kixki-snd", true)) return; /* la persona apagó los sonidos */
  if (mp3) mp3.play().catch(campana);
  else campana();
}

/* distancia al borde inferior para no tapar la barra de tareas (PC) ni el dock (móvil) */
function pisoLibre() {
  for (const id of ["taskbar", "dock"]) {
    const r = document.getElementById(id)?.getBoundingClientRect();
    if (r && r.height && r.top < innerHeight) return innerHeight - r.top + 8;
  }
  return 10;
}

function llegar() {
  if (document.getElementById("fede") || document.getElementById("fede-kk")) return;
  const en = idioma() === "en";
  if (!prueba) guardar(CLAVE, 1);

  const aviso = document.createElement("div");
  aviso.id = "fede";
  aviso.setAttribute("role", "status");
  aviso.innerHTML =
    `<div class="f-cab">${ICONO}<span>Windows Live Messenger</span><button type="button" class="f-x" aria-label="${en ? "Close" : "Cerrar"}">×</button></div>` +
    `<div class="f-cuerpo"><div class="f-foto">${muñeco("#eef1f4", "#9aa5b1")}</div><p><b>fede p</b> ${en ? "says" : "dice"}:<br>${en ? "hi" : "hola"}</p></div>` +
    `<div class="f-pie">${en ? "Options" : "Opciones"}</div>`;
  const piso = pisoLibre();
  aviso.style.bottom = piso + "px";
  aviso.querySelector(".f-x").onclick = () => aviso.remove();
  document.body.append(aviso);
  sonar();
  actuar(aviso, piso, en);
}

function actuar(aviso, piso, en) {
  const kk = document.createElement("div");
  kk.id = "fede-kk";
  kk.setAttribute("aria-hidden", "true");
  kk.innerHTML = `<div class="pose">${["idle", "blink", "talk", "walkB", "walkC", "jump"].map((f) => svg(FOTOGRAMAS[f], f)).join("")}</div>`;
  kk.style.bottom = piso - 6 + "px";
  kk.dataset.f = "idle";
  const pose = kk.firstElementChild;

  /* su hocico queda justo en el borde de la notificación */
  const meta = Math.max(2, innerWidth - 10 - aviso.offsetWidth - 82);
  const salida = Math.max(-96, meta - 340);
  let x = salida,
    mira = 1,
    gesto = "",
    paso,
    globo;
  const poner = () => {
    kk.style.transform = `translateX(${x}px)`;
    pose.style.transform = `scaleX(${mira}) ${gesto}`;
  };
  const posar = (g, f = "idle") => {
    gesto = g;
    kk.dataset.f = f;
    poner();
  };

  function caminar(hasta, ms, listo) {
    mira = hasta >= x ? 1 : -1;
    gesto = "";
    if (RM()) {
      x = hasta;
      poner();
      listo?.();
      return;
    }
    const de = x,
      inicio = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - inicio) / ms);
      x = de + (hasta - de) * k;
      kk.dataset.f =
        k < 1 ? ["walkB", "idle", "walkC", "idle"][Math.floor((t - inicio) / 130) % 4] : "idle";
      poner();
      if (k < 1) paso = requestAnimationFrame(tick);
      else listo?.();
    };
    paso = requestAnimationFrame(tick);
  }

  function decir(texto, clase = "") {
    globo?.remove();
    globo = document.createElement("div");
    globo.id = "fede-globo";
    globo.className = clase;
    globo.setAttribute("role", "status");
    globo.innerHTML = "<b>KIXKI</b>";
    globo.append(texto);
    document.body.append(globo);
    const centro = x + 58,
      izq = Math.max(
        8,
        Math.min(innerWidth - globo.offsetWidth - 8, centro - globo.offsetWidth / 2)
      );
    globo.style.left = izq + "px";
    /* por encima de Kixki y de la notificación, para no tapar a fede */
    globo.style.bottom =
      piso + Math.max(76, aviso.isConnected ? aviso.offsetHeight : 0) + 14 + "px";
    globo.style.setProperty(
      "--pico",
      Math.max(14, Math.min(globo.offsetWidth - 20, centro - izq)) + "px"
    );
  }

  function hablar(veces) {
    let i = 0;
    const id = setInterval(() => {
      kk.dataset.f = i % 2 ? "idle" : "talk";
      if (++i >= veces) clearInterval(id);
    }, 120);
  }

  raiz.classList.add("fede-on");
  poner();
  kk.style.visibility = "hidden";
  document.body.append(kk);

  const guion = [
    [800, () => ((kk.style.visibility = ""), caminar(meta, 2200))],
    [3150, () => posar("translateY(-22px)", "jump")],
    [3450, () => posar("")],
    /* se asoma a leer la notificación */
    [3800, () => (posar("rotate(13deg) translateX(5px)"), decir("…"))],
    [4500, () => posar("rotate(13deg) translateX(5px)", "blink")],
    [4700, () => posar("rotate(13deg) translateX(5px)")],
    [
      5300,
      () => {
        posar("rotate(-7deg) translateY(-6px)", "talk");
        decir(en ? "Who the F#%K is fede??" : "¿Quién CoÑ# es fede??", "grito");
        window.KXS?.baa?.();
        hablar(14);
      },
    ],
    [7200, () => posar("")],
    [8900, () => (globo?.remove(), caminar(salida, 1500))],
    [DURA, () => aviso.classList.add("fuera")],
    [
      DURA + 600,
      () => {
        cancelAnimationFrame(paso);
        aviso.remove();
        kk.remove();
        globo?.remove();
        raiz.classList.remove("fede-on");
        window.KXQ?.grant?.("fede");
      },
    ],
  ];
  guion.forEach(([ms, fn]) => setTimeout(fn, ms));
}

/* no interrumpe ventanas emergentes (bienvenida, ajustes, minijuegos…) */
const ocupado = () =>
  document.hidden ||
  !!document.getElementById("v26") /* pelea contra 2026.exe */ ||
  [...document.querySelectorAll('[aria-modal="true"], [role="dialog"]')].some((n) =>
    n.checkVisibility ? n.checkVisibility({ visibilityProperty: true }) : n.getClientRects().length
  );

let montado = false;
export function iniciar() {
  if (montado) return;
  montado = true;
  if (!prueba && leer(CLAVE)) return; /* ya vino: nunca más */
  const s = document.createElement("style");
  s.textContent = css;
  document.head.append(s);
  let tocado = false;
  const gesto = () => {
    tocado = true;
    preparar();
  };
  addEventListener("pointerdown", gesto, { capture: true, passive: true });
  addEventListener("keydown", gesto, { capture: true });
  /* evento aleatorio: entre 20 y 60 s usando la página en XP */
  let espera = prueba ? 2 : 20 + Math.random() * 40;
  const reloj = setInterval(() => {
    if (!tocado || !raiz.matches('[data-style="xp"]') || ocupado() || --espera > 0) return;
    clearInterval(reloj);
    llegar();
  }, 1000);
}
