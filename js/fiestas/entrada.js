/* Año Nuevo · entrada: el escritorio se guarda, anochece, sale una puertita, las dos ovejas suben al
   ascensor y las puertas se abren justo en el segundo LLEGADA (la medianoche, si hay cuenta atrás).
   Easter eggs: pon tus imágenes en img/easter/1.png, 2.png y 3.png (salen en los cuadros del ascensor). */
import { pintarAscensor } from "./ascensor.js";
const traje = (vb, ...r) =>
  `<svg class="ny-traje" viewBox="0 0 ${vb}" shape-rendering="crispEdges">${r.map(([c, x, y, w, h]) => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`).join("")}</svg>`;
const N = "#17121f", B = "#fff", Rj = "#d92552", O = "#ffd45e";
export const TRAJE_KX = traje("20 15", [N, 1, 9, 10, 3], [N, 2, 12, 11, 1], [B, 11, 10, 2, 3], [Rj, 12, 10, 3, 1], [O, 11, 12, 1, 1]);
const TRAJE_OV = traje("18 11", [N, 1, 5, 10, 2], [N, 2, 7, 10, 2], [B, 10, 6, 2, 2], [Rj, 11, 6, 3, 1], [O, 10, 8, 1, 1], [N, 12, 0, 6, 1], [N, 13, -3, 4, 3], [Rj, 13, -1, 4, 1]);

/* ms desde que empieza la escena hasta que se abren las puertas en la terraza */
export const LLEGADA = 11200;

export function otraOveja(extra = "") {
  const s = document.querySelector("#pet .pa svg")?.outerHTML || "";
  return `<div class="ny-ov"><span>${s}${TRAJE_OV}</span>${extra}</div>`;
}

export const CSS_ENTRADA = `#ny .ny-duo{position:absolute;left:calc(50% - 150px);bottom:6%;width:300px;height:96px}
#ny .ny-noche{position:absolute;inset:0;background:radial-gradient(#fff9 1px,#0000 2px) 0 0/97px 83px,radial-gradient(#fff6 1px,#0000 2px) 31px 47px/61px 71px,linear-gradient(#0d0826,#2b1a5e 55%,#6b3f86)}
#ny .ny-noche::after{content:"";position:absolute;left:0;right:0;top:calc(50% + 85px);bottom:0;background:linear-gradient(#4a3578,#1c1240);border-top:4px solid #ffd45e88}
#ny .ny-num.ny-cuenta{min-width:130px;font-size:64px}
#ny .ny-kx .kk-f{display:block;position:static;width:120px;height:90px}#ny .ny-ov{--face:#f0b08a}
#ny .k-w{fill:#fffaf0}#ny .k-s{fill:#d9c9f5}#ny .k-f{fill:#f7b58a}#ny .k-d{fill:#d98f66}#ny .k-e{fill:#2b1a5e}#ny .k-g{fill:#fff}#ny .k-p{fill:#ff8fc7}#ny .k-c{fill:#ff9fb8}#ny .k-m{fill:#b3365e}#ny .k-a{fill:var(--pri)}#ny .k-b{fill:var(--pri-sh)}#ny .k-y{fill:#ffc23a}#ny .k-l{fill:#5a3d7a}
#ny .ny-kx,#ny .ny-ov{position:absolute;bottom:0;width:120px;height:90px}
#ny .ny-ov{left:192px;width:108px;height:66px}#ny .ny-ov span{position:absolute;inset:0}#ny .ny-ov svg{position:absolute;inset:0;width:108px;height:66px;overflow:visible}
#ny .ny-kx .ny-traje{position:absolute;inset:0;width:120px;height:90px}
#ny .ny-cab,#ny .ny-cab *,#ny .ny-marco,#ny .ny-marco *,#ny .ny-mini,#ny .ny-mini i{position:absolute;box-sizing:border-box}
#ny .ny-cab{inset:0;overflow:hidden}#ny .ny-cab canvas{left:0;width:100%;height:100%}
#ny .ny-num{left:50%;translate:-50% 0;top:12%;min-width:110px;padding:2px 14px;text-align:center;white-space:nowrap;background:#08080a;border:3px solid #c9ccd2;border-radius:4px;color:#ff9a1f;text-shadow:0 0 8px #ff7a00;font:30px/1.1 'Jersey 10',monospace}
#ny .ny-cuadros{top:20%;display:flex;gap:4%;padding:0 3%;justify-content:center;align-items:center;height:27%}
#ny .ny-cuadros div{position:relative;flex:1;max-width:150px;aspect-ratio:1;border:3px solid #dfe2e6;outline:1px solid #5b5f66;box-shadow:0 6px 12px #0009;background:#f3ede2;display:grid;place-items:center;color:#a96c42;font:40px 'Jersey 10',monospace}
#ny .ny-cuadros img{inset:0;width:100%;height:100%;object-fit:cover}
#ny .ny-marco{left:50%;translate:-50% 0;top:13%;bottom:5%;width:min(88%,66vh);border:10px solid #b9bdc4;border-bottom-width:6px;box-shadow:0 0 0 3px #4b4f56,0 0 0 200vmax #2a2b31;transform-origin:50% 60%}
#ny .ny-marco .ny-hueco{inset:0;overflow:hidden}
#ny .ny-puerta{top:0;bottom:0;left:0;width:50%;background:repeating-linear-gradient(90deg,#ffffff14 0 1px,#0000 1px 3px,#0000001a 3px 4px,#0000 4px 7px),linear-gradient(100deg,#71757d,#d6d9de 35%,#9ca0a8 60%,#c4c7cd 80%,#6d7179);border-right:3px solid #1c1d21;box-shadow:inset -8px 0 10px #0004,inset 0 -40px 30px #0003}
#ny .ny-puerta.d{left:auto;right:0;border-right:0;border-left:2px solid #f4f5f7}
#ny .ny-marco b{left:50%;translate:-50% 0;bottom:calc(100% + 18px);top:auto}
#ny .ny-mini{left:50%;top:50%;width:140px;height:170px;margin:-85px 0 0 -70px;background:radial-gradient(#fff3c4,#e8a94a);border:8px solid #ffd45e;border-bottom-width:4px;border-radius:70px 70px 0 0;box-shadow:0 0 0 4px #2b1a5e,0 0 40px #ffd45e;overflow:hidden}
#ny .ny-mini i{top:0;bottom:0;left:0;width:50%;background:linear-gradient(90deg,#6b529e,#9d85d6);border-right:2px solid #2b1a5e}
#ny .ny-mini i+i{left:50%}`;

/* rutas escritas enteras para que bump-sw.mjs las guarde sin conexión */
const CUADROS = ["img/easter/1.png", "img/easter/2.png", "img/easter/3.png"];
export const HTML_CAB = `<div class="ny-noche" style="opacity:0"></div><div class="ny-cab" hidden><canvas></canvas><div class="ny-cuadros">${CUADROS.map((ruta) => `<div>?<img src="${ruta}" alt=""></div>`).join("")}</div><b class="ny-num">1</b></div><div class="ny-mini" hidden><i></i><i></i></div>`;

const clamp = (p) => Math.min(1, Math.max(0, p));
const suave = (p) => 1 - (1 - clamp(p)) ** 3;

export function crearEntrada(d, anio, { cuenta, calma }) {
  const q = (s) => d.querySelector(s);
  const cab = q(".ny-cab"), mini = q(".ny-mini"), num = q(".ny-num"), duo = q(".ny-duo");
  const [izq, der] = d.querySelectorAll(".ny-puerta");
  const [hojaI, hojaD] = mini.children;
  const ovejas = [q(".ny-kx"), q(".ny-ov")];
  const noche = q(".ny-noche");
  /* puertas de acero dentro de su marco */
  const marco = document.createElement("div");
  marco.className = "ny-marco";
  marco.innerHTML = `<div class="ny-hueco"></div><b class="ny-num"></b>`;
  marco.firstChild.append(izq, der);
  marco.hidden = true;
  izq.hidden = der.hidden = false;
  d.append(marco);
  const letrero = marco.querySelector(".ny-num");
  const lienzo = cab.querySelector("canvas"), cuadros = q(".ny-cuadros");
  let medida = "";
  d.querySelectorAll(".ny-cuadros img").forEach((i) => i.addEventListener("error", () => i.remove()));
  /* todo lo del escritorio se guarda (también lo que aparezca después) y luego vuelve igual */
  const antes = new Map();
  let devuelto = false;
  const ocultar = (n, p, encoge) => {
    if (!antes.has(n)) antes.set(n, [n.style.opacity, n.style.scale]);
    n.style.opacity = 1 - p;
    if (encoge) n.style.scale = 1 - p * 0.7;
  };
  const restaurar = () => {
    if (devuelto) return;
    devuelto = true;
    antes.forEach(([o, s], n) => Object.assign(n.style, { opacity: o, scale: s }));
  };
  function cuadro(t) {
    if (t > 53500) restaurar();
    if (!devuelto) {
      const iconos = document.querySelectorAll("#desk button");
      iconos.forEach((n, i) => ocultar(n, suave((t - (i / iconos.length) * 1100) / 500), true));
      for (const n of document.body.children)
        if (n !== d && !n.matches(".bub, script, style")) ocultar(n, suave((t - 900) / 800));
    }
    const W = innerWidth, H = innerHeight;
    noche.hidden = t >= 5400;
    noche.style.opacity = suave((t - 800) / 900);
    mini.hidden = t < 1800 || t > 5600;
    mini.style.scale = suave((t - 1800) / 500) * (1 + suave((t - 4900) / 700) * 9);
    const abre = suave((t - 2400) / 500) - suave((t - 4600) / 300);
    hojaI.style.translate = `${-100 * abre}%`;
    hojaD.style.translate = `${100 * abre}%`;
    cab.hidden = t < 5400 || t >= 11100;
    const piso = t < 9800 ? 1 + Math.floor(clamp((t - 5600) / 4000) * 119) : anio;
    /* con cuenta atrás: 6, 5, 4… y el año justo al abrirse; si ya pasó la medianoche, pisos */
    const quedan = Math.ceil((LLEGADA - t) / 1000);
    const texto = cuenta ? (quedan > 0 ? `${quedan}` : `${anio}`) : `▲ ${piso}`;
    for (const n of [num, letrero]) {
      if (n.textContent !== texto) n.textContent = texto;
      n.classList.toggle("ny-cuenta", cuenta);
    }
    if (!cab.hidden && medida !== `${W}x${H}`) {
      medida = `${W}x${H}`;
      const c = pintarAscensor(lienzo, W, H);
      Object.assign(cuadros.style, { left: `${c.izq}px`, width: `${c.ancho}px` });
    }
    cab.querySelector(".ny-num").hidden = t > 10200;
    /* leve vibración mientras sube y sacudida al frenar */
    cab.style.translate = calma ? "0 0" : `0 ${t < 9600 ? Math.sin(t / 45) * 1.2 : Math.sin((t - 9600) / 90) * 5 * (1 - clamp((t - 9600) / 600))}px`;
    /* puertas grandes: se cierran al llegar y se abren en el balcón */
    const tapa =
      t < 10200 ? 0 : t < LLEGADA ? suave((t - 10200) / 800) : 1 - suave((t - LLEGADA) / 1400);
    marco.hidden = t < 10200 || t > 13600;
    izq.style.translate = `${-101 * (1 - tapa)}%`;
    der.style.translate = `${101 * (1 - tapa)}%`;
    /* al abrirse, la cámara sale por la puerta hacia la terraza */
    const salir = clamp((t - 12300) / 1300);
    marco.style.scale = 1 + salir * salir * 3;
    marco.style.opacity = t < 10500 ? clamp((t - 10200) / 300) : 1 - clamp((salir - 0.6) / 0.4);
    /* las ovejas: caminan a la puerta (la de la barra primero), viajan y salen en el balcón */
    const caja = duo.getBoundingClientRect();
    const s = caja.width / duo.offsetWidth || 1;
    ovejas.forEach((o, i) => {
      const centro = caja.left + s * (o.offsetLeft + o.offsetWidth / 2);
      let x = 0, y = 0, ver = 1, tam = 1, brillo = 1;
      if (t < 5400) {
        const p = clamp((t - (i ? 2600 : 3200)) / 1500);
        x = (-80 + (W / 2 + 80) * p - centro) / s;
        y = (H / 2 + 85 - caja.bottom) / s - Math.abs(Math.sin(p * 18)) * 8;
        const entra = clamp((p - 0.75) / 0.25);
        tam = 1 - entra * 0.6;
        /* se funden con la luz de la puerta, sin quedarse «fantasmas» */
        brillo = 1 + entra * 2;
        ver = p > 0 ? 1 - clamp((entra - 0.6) / 0.4) : 0;
      } else if (t < 11100) {
        x = (W / 2 + (i ? 75 : -75) * s - centro) / s;
        y = (H * 0.86 - caja.bottom) / s - (t < 9800 ? Math.abs(Math.sin(t / 260 + i * 2)) * 4 : 0);
      } else {
        /* salen por la puerta y caminan hasta su sitio en la terraza */
        const queda = 1 - clamp((t - 12300) / 1600);
        x = ((W / 2 + (i ? 75 : -75) * s - centro) / s) * queda;
        y = ((H * 0.86 - caja.bottom) / s) * queda - Math.abs(Math.sin(queda * 14)) * 9;
      }
      o.style.translate = `${x}px ${y}px`;
      o.style.scale = i && t >= 11100 ? "-1 1" : tam;
      o.style.opacity = ver;
      o.style.filter = brillo > 1 ? `brightness(${brillo})` : "";
    });
  }
  return { cuadro, restaurar };
}
