/* 2026.exe: pelea en el escritorio. La Ovejita lo duerme y Kixki remata. Se gana o se pierde (?2026 la repite). */
import { guardar, leer } from "../../core/store.js";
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
let abierta = false;

function correr() {
  if (abierta) return;
  abierta = true;
  const velo = document.createElement("div");
  velo.id = "v26";
  velo.innerHTML = `<div class="v26-hud"><b>2026.exe <span class="v26-hp"></span></b><div class="v26-vida"><i></i></div><p role="status"></p><button type="button" class="v26-no">${t("Ahora no", "Not now")}</button></div>`;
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
  const fx = (x, y, txt) => {
    const e = nuevo("b", "v26-pum", txt);
    poner(e, x - 30, y - 40);
    setTimeout(() => e.remove(), 600);
  };

  const jefe = nuevo("div", "v26-jefe", svg(JEFE, "jefe"));
  const j = { x: innerWidth / 2, y: 190, tx: innerWidth / 2, ty: 190, meta: null, come: 0, dormido: 0 };
  let vida = 5, creep = 0, reloj = 3, antes = 0, raf = 0, jugando = false;
  const viejas = new Set(), balas = new Set();

  const oveja = (nombre, lado, html) => {
    const el = nuevo("button", "v26-o", html);
    el.setAttribute("aria-label", nombre);
    return { el, lado, x: 0, y: 0, vx: 0, vy: 0, vuela: false, sueno: 0, tira: null };
  };
  const kixki = oveja("Kixki", 0.27, svg(FOTOGRAMAS.idle, "idle") + svg(FOTOGRAMAS.sleep, "sleep"));
  const ovejita = oveja(t("Ovejita", "Little sheep"), 0.73, spr(FLOJA.ojos, 4, "o-a") + spr(FLOJA.echada, 4, "o-z"));
  const ovejas = [kixki, ovejita];
  const casa = (o) => [innerWidth * o.lado, innerHeight - 160];
  const volver = (o) => {
    o.vuela = false;
    [o.x, o.y] = casa(o);
    poner(o.el, o.x - 40, o.y - 30);
  };
  const dormir = (o, n) => {
    o.sueno = n;
    o.el.classList.toggle("zz", n > 0);
  };

  const pintar = () => {
    const p = Math.min(100, Math.round(viejas.size * 8 + creep));
    $(".v26-hp").textContent = "♥".repeat(vida) + "♡".repeat(5 - vida);
    $(".v26-vida i").style.width = `${p}%`;
    $(".v26-vida").setAttribute("aria-label", t(`Escritorio en 2026: ${p}%`, `Desktop stuck in 2026: ${p}%`));
    return p;
  };
  const limpiar = (n) => {
    [...viejas].slice(0, n).forEach((d) => {
      d.classList.remove("v26-vieja");
      viejas.delete(d);
    });
  };

  const salir = () => {
    cancelAnimationFrame(raf);
    jugando = false;
    abierta = false;
    limpiar(99);
    raiz.classList.remove("v26on");
    if (window.KXPET) KXPET.hold = false;
    removeEventListener("keydown", tecla);
    velo.remove();
  };
  const tecla = (e) => e.key === "Escape" && salir();
  addEventListener("keydown", tecla);
  $(".v26-no").onclick = salir;

  const final = (gano) => {
    jugando = false;
    cancelAnimationFrame(raf);
    balas.forEach((b) => b.el.remove());
    ovejas.forEach((o) => {
      dormir(o, gano ? 0 : 2);
      volver(o);
    });
    $(".v26-no").textContent = t("Luego", "Later");
    const b = nuevo("button", "v26-push", gano ? t("📁 Guardar en Recuerdos", "📁 Save to Memories") : t("↻ Revancha", "↻ Rematch"));
    if (!gano) {
      decir("2026.exe: ¡Feliz 2026… otra vez!", "2026.exe: Happy 2026… again!");
      b.onclick = () => {
        salir();
        correr();
      };
      return;
    }
    limpiar(99);
    jefe.classList.add("ganado");
    $(".v26-no").remove();
    decir("2026.exe: Solo tenía miedo de que me olvidaran…", "2026.exe: I was just scared of being forgotten…");
    b.onclick = () => {
      guardar(HECHO, 1);
      decir("Kixki: No te borramos. Te guardamos. 💜", "Kixki: We won't delete you. We'll keep you. 💜");
      b.remove();
      setTimeout(salir, 2500);
    };
  };

  const golpe = (o) => {
    if (o === ovejita) {
      if (j.dormido > 0) return;
      j.dormido = 3.5;
      jefe.classList.add("dormido");
      fx(j.x, j.y, "zZ");
      decir("¡Lo durmió! ¡Ahora Kixki!", "Asleep! Now Kixki!");
    } else if (j.dormido > 0) {
      vida--;
      j.dormido = 0;
      jefe.classList.remove("dormido");
      fx(j.x, j.y, "¡PUM!");
      limpiar(2);
      j.x = 60 + Math.random() * (innerWidth - 120);
      j.meta = null;
      pintar();
      if (!vida) return final(true);
      decir(vida < 3 ? "2026.exe se enfureció. ¡Cuidado!" : "¡Bien! Otra vez: primero la Ovejita.", vida < 3 ? "2026.exe is furious. Careful!" : "Nice! Again: little sheep first.");
    } else {
      fx(j.x, j.y, t("¡Rebota!", "Boing!"));
      decir("Está despierto. Que la Ovejita lo duerma primero.", "It's awake. The little sheep must put it to sleep first.");
    }
    window.KXS?.baa?.();
    volver(o);
  };

  const disparar = () => {
    const vivas = ovejas.filter((o) => !o.sueno && !o.vuela);
    if (!vivas.length) return;
    const o = vivas[Math.floor(Math.random() * vivas.length)];
    const el = nuevo("button", "v26-p", "⌛");
    el.setAttribute("aria-label", t("Romper reloj", "Break hourglass"));
    const b = { el, o, x: j.x, y: j.y, s: 0 };
    el.onpointerdown = el.onclick = () => {
      balas.delete(b);
      el.remove();
    };
    poner(el, b.x - 24, b.y - 24);
    balas.add(b);
  };

  const cuadro = (ahora) => {
    if (!jugando) return;
    const dt = Math.min(0.05, (ahora - antes) / 1000);
    antes = ahora;
    const furia = vida < 3;
    const carpetas = [...document.querySelectorAll("#desk .di")].filter((d) => {
      const r = d.getBoundingClientRect();
      return r.width && r.top > 110 && r.bottom < innerHeight - 200;
    });
    if (j.dormido > 0) {
      if ((j.dormido -= dt) <= 0) jefe.classList.remove("dormido");
    } else {
      creep += dt * (carpetas.length ? 0.3 : 1.6);
      if (!j.meta) {
        const libres = carpetas.filter((d) => !viejas.has(d));
        j.meta = libres[Math.floor(Math.random() * libres.length)] || null;
        const r = j.meta?.getBoundingClientRect();
        j.tx = r ? r.left + r.width / 2 : 60 + Math.random() * (innerWidth - 120);
        j.ty = r ? r.top + r.height / 2 : 150 + Math.random() * Math.max(1, innerHeight - 450);
        j.come = 1;
      }
      const dx = j.tx - j.x, dy = j.ty - j.y, d = Math.hypot(dx, dy);
      const paso = (furia ? 170 : 110) * dt;
      if (d > paso) {
        j.x += (dx / d) * paso;
        j.y += (dy / d) * paso;
      } else if ((j.come -= dt) <= 0) {
        if (j.meta) {
          j.meta.classList.add("v26-vieja");
          viejas.add(j.meta);
        }
        j.meta = null;
      }
      if ((reloj -= dt) <= 0) {
        reloj = furia ? 2.8 : 4.5;
        disparar();
      }
    }
    poner(jefe, j.x - 45, j.y - 35);
    balas.forEach((b) => {
      b.s += dt / 2.2;
      const [cx, cy] = casa(b.o);
      poner(b.el, b.x + (cx - b.x) * b.s - 24, b.y + (cy - b.y) * b.s - 24);
      if (b.s < 1) return;
      balas.delete(b);
      b.el.remove();
      if (b.o.vuela) return;
      b.o.tira = null;
      dormir(b.o, 2);
      volver(b.o);
      decir("¡Se durmió! Tócala 2 veces para despertarla.", "She fell asleep! Tap her twice to wake her.");
    });
    for (const o of ovejas) {
      if (!o.vuela) continue;
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      poner(o.el, o.x - 40, o.y - 30);
      if (Math.hypot(o.x - j.x, o.y - j.y) < 62) golpe(o);
      else if (o.x < -60 || o.x > innerWidth + 60 || o.y < -60 || o.y > innerHeight + 60) volver(o);
      if (!jugando) return;
    }
    if (pintar() >= 100 || ovejas.every((o) => o.sueno)) return final(false);
    raf = requestAnimationFrame(cuadro);
  };

  const lanzar = (o, vx, vy) => {
    o.vx = vx;
    o.vy = vy;
    o.vuela = true;
  };
  const despertar = (o) => {
    dormir(o, o.sueno - 1);
    window.KXS?.baa?.();
    if (jugando || o !== ovejita || o.sueno) return;
    if (!vida) return;
    jugando = true;
    antes = performance.now();
    raf = requestAnimationFrame(cuadro);
    decir("Jala una oveja hacia atrás y suelta. Ovejita duerme, Kixki pega. Rompe los ⌛.", "Pull a sheep back and let go. Little sheep sleeps it, Kixki hits. Break the ⌛.");
  };

  ovejas.forEach((o) => {
    volver(o);
    o.el.onpointerdown = (e) => {
      if (o.sueno) return despertar(o);
      if (!jugando || o.vuela) return;
      o.el.setPointerCapture(e.pointerId);
      o.tira = [e.clientX, e.clientY];
    };
    o.el.onpointermove = (e) => {
      if (!o.tira) return;
      const dx = e.clientX - o.tira[0], dy = e.clientY - o.tira[1];
      const k = Math.min(1, 110 / (Math.hypot(dx, dy) || 1));
      [o.x, o.y] = casa(o);
      o.x += dx * k;
      o.y += dy * k;
      poner(o.el, o.x - 40, o.y - 30);
    };
    o.el.onpointerup = o.el.onpointercancel = () => {
      if (!o.tira) return;
      o.tira = null;
      const [cx, cy] = casa(o);
      if (Math.hypot(cx - o.x, cy - o.y) < 25) return volver(o);
      lanzar(o, (cx - o.x) * 11, (cy - o.y) * 11);
    };
    /* teclado: Enter despierta o lanza directo al jefe */
    o.el.onclick = (e) => {
      if (e.detail) return;
      if (o.sueno) return despertar(o);
      if (jugando && !o.vuela) lanzar(o, (j.x - o.x) * 3, (j.y - o.y) * 3);
    };
  });

  dormir(ovejita, 2);
  poner(jefe, j.x - 45, j.y - 35);
  pintar();
  decir("2026.exe: NO. ME. VOY. (Toca 2 veces a la Ovejita para despertarla)", "2026.exe: I. AM. NOT. LEAVING. (Tap the little sheep twice to wake her)");
}

export function iniciar() {
  if (/[?&]2026\b/.test(location.search)) return void setTimeout(correr, 3000);
  if (leer(HECHO)) return;
  let segundos = 0;
  const espera = setInterval(() => {
    if (document.hidden || !raiz.classList.contains("ny27")) return;
    if (++segundos < 60 || document.getElementById("bv27")) return;
    clearInterval(espera);
    correr();
  }, 1000);
}
