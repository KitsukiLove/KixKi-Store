/* 2026.exe no responde: la ventana del año viejo no quiere cerrarse. Sale una vez tras el estreno (?2026 la repite). */
import { guardar, leer } from "../../core/store.js";
import { idioma } from "../../core/util.js";
import { FOTOGRAMAS, svg } from "../../kixki/oveja/sprites.js";

const HECHO = "kixki-2026";
const t = (es, en) => (idioma() === "en" ? en : es);
const raiz = document.documentElement;

const OLAS = () => [
  [1, t("¿Eh? El año viejo sigue abierto… ¡Vamos a cerrarlo!", "Huh? The old year is still open… Let's close it!"),
    t("Beee… dice que no responde.", "Baaa… it says it's not responding.")],
  [3, t("¡Se está copiando! Ayúdame, cierra todas.", "It's copying itself! Help me close them all."),
    t("Una me está quitando el pasto. ¡Beee!", "One is stealing my grass. Baaa!")],
  [5, t("Es terco… casi como yo. ¡No pares!", "It's stubborn… almost like me. Keep going!"),
    t("Yo las cuento: esto da más sueño que contar ovejas.", "I'm counting them: sleepier than counting sheep.")],
];

function correr() {
  const velo = document.createElement("div");
  velo.id = "v26";
  velo.innerHTML = `<div class="v26-d" role="status"><div class="v26-vida">2026.exe <i></i></div><p><b>Kixki</b> <span></span></p><p><b>${t("Ovejita", "Little sheep")}</b> <span></span></p><button type="button" class="v26-no">${t("Ahora no", "Not now")}</button></div>`;
  document.body.append(velo);
  const [dk, dp] = velo.querySelectorAll("span");
  const decir = (k, p) => {
    dk.textContent = k;
    dp.textContent = p;
  };
  const pet = document.getElementById("pet");
  const charlar = (si) => {
    if (window.KXPET) KXPET.hold = si;
    pet?.classList.toggle("kq-chat", si);
  };
  const salir = () => {
    charlar(false);
    raiz.classList.remove("v26on");
    velo.remove();
    removeEventListener("keydown", tecla);
  };
  const tecla = (e) => e.key === "Escape" && salir();
  addEventListener("keydown", tecla);
  velo.querySelector(".v26-no").onclick = salir;

  /* Kixki peleadora: corre hacia la ventana y le da un cabezazo */
  const k = document.createElement("div");
  k.className = "v26-k";
  k.innerHTML = svg(FOTOGRAMAS.idle, "idle");
  const ir = (x, y) => (k.style.translate = `${x}px ${y}px`);
  const casa = () => ir(20, innerHeight - 320);
  let golpes = 0;
  const embestir = (v, despues) => {
    if (velo.dataset.ocupada) return;
    velo.dataset.ocupada = 1;
    const r = v.getBoundingClientRect();
    ir(r.left + r.width / 2 - 36, r.bottom - 30);
    setTimeout(() => {
      delete velo.dataset.ocupada;
      if (!velo.isConnected) return;
      velo.querySelector(".v26-vida i").style.width = `${100 - (++golpes / 12) * 100}%`;
      const pum = document.createElement("b");
      pum.className = "v26-pum";
      pum.textContent = "¡PUM!";
      pum.style.cssText = `left:${r.left + 70}px;top:${r.top + 30}px`;
      velo.append(pum);
      setTimeout(() => pum.remove(), 500);
      despues();
      casa();
    }, 380);
  };

  const ventana = (texto, boton, alPulsar, i = 0, n = 1) => {
    const v = document.createElement("div");
    v.className = "v26-w";
    const ancho = Math.max(0, innerWidth - 252);
    const alto = Math.max(0, innerHeight - 390);
    v.style.left = (n === 1 ? ancho / 2 : (ancho * ((i * 2) % n)) / (n - 1)) + "px";
    v.style.top = 16 + (n === 1 ? alto / 2 : (alto * i) / (n - 1)) + "px";
    v.innerHTML = `<header><b>2026.exe</b><button type="button" aria-label="${t("Cerrar", "Close")}">✕</button></header><p>${texto}</p><button type="button" class="v26-b">${boton}</button>`;
    v.querySelectorAll("button").forEach((b) => (b.onclick = () => alPulsar(v)));
    velo.append(v);
  };

  const olas = OLAS();
  let ola = 0;
  const siguiente = () => {
    if (ola === olas.length) return jefe();
    const [n, k, p] = olas[ola++];
    decir(k, p);
    for (let i = 0; i < n; i++)
      ventana(t("2026.exe no responde.", "2026.exe is not responding."), t("¡Kixki, ataca!", "Kixki, attack!"), (v) =>
        embestir(v, () => {
          v.remove();
          window.KXS?.baa?.();
          if (!velo.querySelector(".v26-w")) siguiente();
        }), i, n);
  };

  const jefe = () => {
    let vida = 3;
    decir(t("¡Es la original! Tres cabezazos más.", "That's the original! Three more headbutts."),
      t("¡Juntas! ¡Beee!", "Together! Baaa!"));
    ventana(t("«¡No me quiero ir!»", "“I don't want to leave!”"), `${t("Finalizar tarea", "End task")} ▮▮▮`, (v) => embestir(v, () => {
      vida--;
      if (vida) {
        v.querySelector(".v26-b").textContent = `${t("Finalizar tarea", "End task")} ${"▮".repeat(vida)}`;
        v.classList.remove("golpe");
        void v.offsetWidth;
        v.classList.add("golpe");
        return;
      }
      v.remove();
      fin();
    }));
    velo.querySelector(".v26-w").classList.add("jefe");
  };

  const fin = () => {
    guardar(HECHO, 1);
    velo.querySelector(".v26-no").remove();
    decir(t("¡Cerrado! Ahora sí: ¡feliz 2027! 🎆", "Closed! Now for real: happy 2027! 🎆"),
      t("Beee… gracias por quedarte con nosotras.", "Baaa… thanks for staying with us."));
    ventana(t("2026 se cerró correctamente. 💜", "2026 closed successfully. 💜"), t("¡Adiós, 2026!", "Bye, 2026!"), salir);
  };

  /* primero el error; Kixki va a ver y empieza la pelea */
  charlar(true);
  raiz.classList.add("v26on");
  decir(t("¿Y ese ruido?", "What's that noise?"), t("Beee… salió un error.", "Baaa… an error popped up."));
  let empezo = false;
  const revisar = (v) => {
    if (empezo || !velo.isConnected) return;
    empezo = true;
    velo.append(k);
    casa();
    decir(t("Voy a ver…", "Let me check…"), t("Ten cuidado…", "Be careful…"));
    setTimeout(() => {
      const r = v.getBoundingClientRect();
      ir(r.left - 40, r.bottom - 30);
    }, 100);
    setTimeout(() => {
      v.remove();
      if (velo.isConnected) siguiente();
    }, 2200);
  };
  ventana(t("⚠️ Error: no se pudo eliminar 2026.exe", "⚠️ Error: 2026.exe could not be deleted"), t("Reintentar", "Retry"), revisar);
  const error = velo.querySelector(".v26-w");
  setTimeout(() => revisar(error), 3500);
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
