/*
  El estreno de 2027: la página cambia EN VIVO, sin recargar (así no se pierde el sonido).
  Un «2026» gigante pasa a «2027» y una onda de fuegos repinta la página desde ahí; después las carpetas saltan una por una.
  Las apps nuevas entran al tocar «Estrenar las apps nuevas» en la ventana de bienvenida.
  Probar: añade ?anonuevo a la dirección, o KXNY.estreno() en la consola.
*/

import { guardarTexto } from "../../core/store.js";
import { $, $$, idioma, reducirMovimiento, rnd, temaAutomatico, wait } from "../../core/util.js";
import { crearSonido } from "../../fiestas/sonido.js";
import { desbloquear } from "../../fiestas/fondo.js";
import { estrenarLogo } from "./nuevo.js";
import { anunciar } from "./bienvenida27.js";

const raiz = document.documentElement;
const COLORES = ["#ffd45e", "#ff5fb0", "#7ee8fa", "#8bdc72", "#b39cf0", "#fff4d6"];
const DURA_ONDA = 2600;
const P = 5;
let enMarcha = false;

/* chispas propias del estreno, en un lienzo encima de todo */
function fuegos() {
  const lienzo = document.createElement("canvas");
  lienzo.id = "es27-fx";
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
  document.body.append(lienzo);
  const g = lienzo.getContext("2d");
  let chispas = [],
    aro = null,
    raf;
  const nueva = (x, y, a, v, t) =>
    chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t, color: COLORES[(Math.random() * 6) | 0] });
  function cuadro(ahora) {
    g.clearRect(0, 0, lienzo.width, lienzo.height);
    if (aro) {
      /* el borde de la onda va soltando chispas */
      const p = (ahora - aro.ini) / DURA_ONDA;
      if (p >= 1) aro = null;
      else if (p > 0)
        for (let i = 0; i < 16; i++) {
          const a = rnd(0, 6.283),
            r = p * aro.radio;
          nueva(aro.x + Math.cos(a) * r, aro.y + Math.sin(a) * r, a, rnd(0.2, 2), rnd(14, 34));
        }
    }
    chispas = chispas.filter((q) => {
      q.x += q.vx;
      q.y += q.vy;
      q.vx *= 0.96;
      q.vy = q.vy * 0.96 + 0.06;
      g.fillStyle = q.color;
      g.fillRect(Math.round(q.x / P) * P, Math.round(q.y / P) * P, P, P);
      return --q.t > 0;
    });
    raf = requestAnimationFrame(cuadro);
  }
  raf = requestAnimationFrame(cuadro);
  return {
    estallar(x, y, cuantas = 60, fuerza = 7) {
      for (let i = 0; i < cuantas; i++) nueva(x, y, rnd(0, 6.283), rnd(1, fuerza), rnd(30, 65));
    },
    onda(x, y, radio) {
      aro = { x, y, radio, ini: performance.now() };
    },
    cerrar() {
      cancelAnimationFrame(raf);
      lienzo.remove();
    },
  };
}

function vestir(velo) {
  velo.classList.add("fuera");
  raiz.classList.remove("c27-tarde", "c27-noche");
  $("#cr27")?.remove();
  raiz.classList.add("ny27");
  temaAutomatico("dark");
  $("#tc")?.setAttribute("content", "#0a0622");
  guardarTexto("kixki-theme", "dark");
  guardarTexto("kixki-medianoche", "1");
  estrenarLogo();
  desbloquear(); /* en PC, el fondo de fuegos */
}

/* la onda: la página nueva aparece en un círculo que crece sobre la vieja */
async function ondear(velo, fx, x, y) {
  const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
  raiz.style.setProperty("--ox", `${x}px`);
  raiz.style.setProperty("--oy", `${y}px`);
  raiz.style.setProperty("--or", `${radio}px`);
  raiz.style.setProperty("--od", `${DURA_ONDA}ms`);
  if (!document.startViewTransition || reducirMovimiento()) return vestir(velo);
  raiz.classList.add("es27-onda");
  try {
    const paso = document.startViewTransition(() => vestir(velo));
    await paso.ready;
    fx.onda(x, y, radio);
    await paso.finished;
  } catch (e) {
    if (!raiz.classList.contains("ny27")) vestir(velo);
  }
  raiz.classList.remove("es27-onda");
}

/* carpeta por carpeta: cada una salta y suelta sus chispas; en el celular primero baja hasta ellas */
async function saltar(fx, sonido) {
  const movil = !raiz.classList.contains("dsk");
  if (movil && $("#desk .di")) {
    $("#desk").scrollIntoView({ block: "center", behavior: reducirMovimiento() ? "instant" : "smooth" });
    await wait(700);
  }
  const visibles = $$("#desk .di").filter((n) => {
    const r = n.getBoundingClientRect();
    return r.width && r.top < innerHeight && r.left < innerWidth;
  });
  const piezas = [...(visibles.length ? visibles : $$("#searchbox, .nb-btns .tg"))];
  piezas.forEach((n, i) =>
    setTimeout(() => {
      n.animate(
        [{ scale: "1" }, { scale: "1.3", filter: "brightness(1.8)" }, { scale: "1" }],
        { duration: 420, easing: "steps(6)" }
      );
      const r = n.getBoundingClientRect();
      fx.estallar(r.left + r.width / 2, r.top + r.height / 2, 14, 4);
      if (i % 4 === 0) sonido.tic();
    }, i * 90)
  );
  await wait(piezas.length * 90 + 900);
  if (movil) scrollTo({ top: 0, behavior: reducirMovimiento() ? "instant" : "smooth" });
}

export async function estrenar() {
  if (window.KX_2026) return; /* 2027 sigue secuestrado por 2026.exe */
  if (enMarcha || raiz.classList.contains("ny27")) return desbloquear();
  enMarcha = true;
  const en = idioma() === "en";
  scrollTo({ top: 0, behavior: "instant" });
  const sonido = crearSonido();
  const velo = document.createElement("div");
  velo.id = "es27";
  velo.setAttribute("role", "status");
  velo.innerHTML = `<b aria-label="2027">202<span><i>6</i><i>7</i></span></b><em>${en ? "A new store begins" : "Estrena tienda nueva"}</em>`;
  document.body.append(velo);
  const fx = fuegos();
  const calma = reducirMovimiento();
  await wait(calma ? 100 : 1300);
  velo.classList.add("cambia"); /* el 6 sale y entra el 7 */
  await wait(calma ? 100 : 500);
  const r = $("b", velo).getBoundingClientRect();
  const x = r.left + r.width / 2,
    y = r.top + r.height / 2;
  sonido.estallar(0, 0);
  sonido.ding();
  if (!calma) {
    fx.estallar(x, y, 150, 9);
    setTimeout(() => (sonido.estallar(-0.7, 0.3), fx.estallar(innerWidth * 0.18, innerHeight * 0.28)), 500);
    setTimeout(() => (sonido.estallar(0.7, 0.3), fx.estallar(innerWidth * 0.82, innerHeight * 0.22)), 950);
  }
  await wait(calma ? 100 : 450);
  await ondear(velo, fx, x, y);
  if (!calma) await saltar(fx, sonido);
  await wait(600);
  velo.remove();
  fx.cerrar();
  setTimeout(() => sonido.cerrar(), 2500);
  enMarcha = false;
  anunciar();
}
