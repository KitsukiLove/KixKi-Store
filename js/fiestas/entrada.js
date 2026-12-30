/* Año Nuevo · entrada: el escritorio se guarda, anochece, sale una puertita, las dos ovejas suben al
   ascensor (piso 67) y las puertas se abren justo en LLEGADA (la medianoche, si hay cuenta atrás). */
import { pintarAscensor } from "./ascensor.js";
import { TRAJE_OV } from "./trajes.js";
/* ms desde que empieza la escena hasta que se abren las puertas en la terraza */
export const LLEGADA = 21000;

export function otraOveja(extra = "") {
  const s = document.querySelector("#pet .pa svg")?.outerHTML || "";
  return `<div class="ny-ov"><i class="ny-sombra"></i><span>${s}${TRAJE_OV}</span>${extra}</div>`;
}

export const CSS_ENTRADA = `#ny .ny-sombra{position:absolute;left:6px;width:96px;bottom:-12px;height:18px;background:#160f38e6;translate:0 var(--alza,0);clip-path:polygon(0 33%,8px 33%,8px 16%,20px 16%,20px 0,calc(100% - 20px) 0,calc(100% - 20px) 16%,calc(100% - 8px) 16%,calc(100% - 8px) 33%,100% 33%,100% 67%,calc(100% - 8px) 67%,calc(100% - 8px) 84%,calc(100% - 20px) 84%,calc(100% - 20px) 100%,20px 100%,20px 84%,8px 84%,8px 67%,0 67%)}
#ny .ny-ov .ny-sombra{left:8px;width:92px}
#ny .ny-duo{position:absolute;left:calc(50% - 150px);bottom:6%;width:300px;height:96px}
#ny .ny-noche{position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='144' shape-rendering='crispEdges'%3E%3Cpath fill='%23b9a6ef' d='M12 18h6v6h-6zM96 6h6v6h-6zM150 60h6v6h-6zM54 84h6v6h-6zM120 114h6v6h-6z'/%3E%3Cpath fill='%23fffaf0' d='M72 36h6v6h-6zM24 126h6v6h-6z'/%3E%3C/svg%3E"),linear-gradient(#100c30 0 22%,#1c1550 0 40%,#2e1e66 0 54%,#4a2a7a 0)}
#ny .ny-noche::after{content:"";position:absolute;left:0;right:0;top:calc(50% + 85px);bottom:0;background:repeating-linear-gradient(#4a3578 0 calc(var(--u)*3),#35235f 0 calc(var(--u)*4));border-top:var(--u) solid #a78ee8}
#ny .ny-num.ny-cuenta{min-width:130px;font-size:64px}
#ny .ny-num.ny-67{color:#ffd45e;border-color:#ffd45e;animation:ny-titila .5s steps(2) infinite}
#ny .ny-traje{overflow:visible}#ny .ny-brillo{animation:ny-titila .9s steps(2) infinite}
@keyframes ny-titila{50%{opacity:.55}}
#ny>canvas:not(.ny-fx):not(.ny-conf){image-rendering:pixelated}
#ny .ny-kx .kk-f{display:block;position:static;width:120px;height:90px}#ny .ny-ov{--face:#f0b08a}
#ny .k-w{fill:#fffaf0}#ny .k-s{fill:#d9c9f5}#ny .k-f{fill:#f7b58a}#ny .k-d{fill:#d98f66}#ny .k-e{fill:#2b1a5e}#ny .k-g{fill:#fff}#ny .k-p{fill:#ff8fc7}#ny .k-c{fill:#ff9fb8}#ny .k-m{fill:#b3365e}#ny .k-a{fill:var(--pri)}#ny .k-b{fill:var(--pri-sh)}#ny .k-y{fill:#ffc23a}#ny .k-l{fill:#241650}
#ny .ny-kx>.kk-f,#ny .ny-ov>span{filter:drop-shadow(3px 0 0 #160f38) drop-shadow(-3px 0 0 #160f38) drop-shadow(0 -3px 0 #160f38)}
#ny .ny-kx,#ny .ny-ov{position:absolute;bottom:0;width:120px;height:90px}
#ny .ny-ov{left:192px;width:108px;height:66px}#ny .ny-ov span{position:absolute;inset:0}#ny .ny-ov svg{position:absolute;inset:0;width:108px;height:66px;overflow:visible}
#ny .ny-kx .ny-traje{position:absolute;inset:0;width:120px;height:90px}
#ny .ny-cab,#ny .ny-cab *,#ny .ny-marco,#ny .ny-marco *,#ny .ny-mini,#ny .ny-mini i{position:absolute;box-sizing:border-box}
#ny .ny-cab{inset:0;overflow:hidden}#ny .ny-cab canvas{left:0;width:100%;height:100%}
#ny .ny-num{left:50%;translate:-50% 0;top:12%;min-width:110px;padding:2px 14px;text-align:center;white-space:nowrap;background:#160f38;border:var(--u) solid #d9dcea;box-shadow:0 0 0 3px #160f38;color:#ffb02e;font:30px/1.1 'Jersey 10',monospace}
#ny .ny-marco{left:50%;translate:-50% 0;top:13%;bottom:5%;width:min(88%,66vh);border:var(--u) solid #d9dcea;box-shadow:0 0 0 var(--u) #160f38,0 0 0 200vmax #2b2545;transform-origin:50% 60%}
#ny .ny-marco .ny-hueco{inset:0;overflow:hidden}
#ny .ny-puerta{top:0;bottom:0;left:0;width:50%;background:linear-gradient(90deg,#767c9c 0 var(--u),#a9aecb 0 calc(var(--u)*3),#d9dcea 0 calc(var(--u)*5),#a9aecb 0 calc(100% - var(--u)*3),#9096b4 0);border-right:calc(var(--u)/2) solid #160f38}
#ny .ny-puerta.d{left:auto;right:0;border-right:0;border-left:calc(var(--u)/2) solid #160f38}
#ny .ny-marco b{left:50%;translate:-50% 0;bottom:calc(100% + 18px);top:auto}
#ny .ny-mini{left:50%;top:50%;width:144px;height:174px;margin:-89px 0 0 -72px;background:#ffd45e;clip-path:polygon(0 100%,0 48px,12px 48px,12px 30px,24px 30px,24px 18px,36px 18px,36px 6px,54px 6px,54px 0,90px 0,90px 6px,108px 6px,108px 18px,120px 18px,120px 30px,132px 30px,132px 48px,100% 48px,100% 100%);overflow:hidden}#ny .ny-mini::before{content:"";position:absolute;inset:12px 12px 0;background:#fff4d6}
#ny .ny-mini::after{content:"";position:absolute;inset:0;z-index:1;background:#ffd45e;clip-path:polygon(0 100%,0 48px,12px 48px,12px 30px,24px 30px,24px 18px,36px 18px,36px 6px,54px 6px,54px 0,90px 0,90px 6px,108px 6px,108px 18px,120px 18px,120px 30px,132px 30px,132px 48px,144px 48px,144px 100%,132px 100%,132px 54px,120px 54px,120px 36px,108px 36px,108px 24px,96px 24px,96px 18px,84px 18px,84px 12px,60px 12px,60px 18px,48px 18px,48px 24px,36px 24px,36px 36px,24px 36px,24px 54px,12px 54px,12px 100%)}
#ny .ny-mini i{top:12px;bottom:0;left:12px;width:60px;background:linear-gradient(90deg,#8a6cc0 0 48px,#6a4ea8 0);border-right:3px solid #160f38}
#ny .ny-mini i+i{left:72px}`;

export const HTML_CAB = `<div class="ny-noche" style="opacity:0"></div><div class="ny-cab" hidden><canvas></canvas><b class="ny-num">1</b></div><div class="ny-mini" hidden><i></i><i></i></div>`;

const clamp = (p) => Math.min(1, Math.max(0, p));
const suave = (p) => 1 - (1 - clamp(p)) ** 3;

export function crearEntrada(d, anio, { cuenta, calma, vuelta }) {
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
  const lienzo = cab.querySelector("canvas");
  let medida = "";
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
    if (t > vuelta - 500) restaurar();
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
    cab.hidden = t < 5400 || t >= LLEGADA - 100;
    const piso = 1 + Math.floor(clamp((t - 5600) / 4000) * 66);
    /* sube hasta el 67; con cuenta atrás: 5, 4, 3… y el año justo al abrirse las puertas */
    const quedan = Math.ceil((LLEGADA - t) / 1000);
    const contando = cuenta && quedan <= 5;
    const enAnio = contando ? quedan <= 0 : !cuenta && t >= LLEGADA - 1000;
    const texto = enAnio ? `${anio}` : contando ? `${quedan}` : `▲ ${piso}`;
    for (const n of [num, letrero]) {
      if (n.textContent !== texto) n.textContent = texto;
      n.classList.toggle("ny-cuenta", contando || enAnio);
      n.classList.toggle("ny-67", !contando && !enAnio && piso === 67);
    }
    if (!cab.hidden && medida !== `${W}x${H}`) {
      medida = `${W}x${H}`;
      pintarAscensor(lienzo, W, H);
    }
    num.hidden = t > LLEGADA - 1000;
    /* leve vibración mientras sube y sacudida al frenar */
    cab.style.translate = calma ? "0 0" : `0 ${t < 9600 ? Math.sin(t / 45) * 1.2 : Math.sin((t - 9600) / 90) * 5 * (1 - clamp((t - 9600) / 600))}px`;
    /* puertas grandes: se cierran al llegar y se abren en el balcón */
    const tapa =
      t < LLEGADA - 1000 ? 0 : t < LLEGADA ? suave((t - LLEGADA + 1000) / 800) : 1 - suave((t - LLEGADA) / 1400);
    marco.hidden = t < LLEGADA - 1000 || t > LLEGADA + 2400;
    izq.style.translate = `${-101 * (1 - tapa)}%`;
    der.style.translate = `${101 * (1 - tapa)}%`;
    /* al abrirse, la cámara sale por la puerta hacia la terraza */
    const salir = clamp((t - LLEGADA - 1100) / 1300);
    marco.style.scale = 1 + salir * salir * 3;
    marco.style.opacity =
      t < LLEGADA - 700 ? clamp((t - LLEGADA + 1000) / 300) : 1 - clamp((salir - 0.6) / 0.4);
    /* las ovejas: caminan a la puerta (la de la barra primero), viajan y salen en el balcón */
    const caja = duo.getBoundingClientRect();
    const s = caja.width / duo.offsetWidth || 1;
    ovejas.forEach((o, i) => {
      const centro = caja.left + s * (o.offsetLeft + o.offsetWidth / 2);
      let x = 0, y = 0, ver = 1, tam = 1, brillo = 1, salto = 0;
      if (t < 5400) {
        const p = clamp((t - (i ? 2600 : 3200)) / 1500);
        x = (-80 + (W / 2 + 80) * p - centro) / s;
        salto = Math.abs(Math.sin(p * 18)) * 8;
        y = (H / 2 + 85 - caja.bottom) / s - salto;
        const entra = clamp((p - 0.75) / 0.25);
        tam = 1 - entra * 0.6;
        /* se funden con la luz de la puerta, sin quedarse «fantasmas» */
        brillo = 1 + entra * 2;
        ver = p > 0 ? 1 - clamp((entra - 0.6) / 0.4) : 0;
      } else if (t < LLEGADA - 100) {
        x = (W / 2 + (i ? 93 : -93) * s - centro) / s;
        salto = t < 9800 ? Math.abs(Math.sin(t / 260 + i * 2)) * 4 : 0;
        y = (H * 0.86 - caja.bottom) / s - salto;
      } else {
        /* salen por la puerta y caminan hasta su sitio en la terraza */
        const queda = 1 - clamp((t - LLEGADA - 1100) / 1600);
        x = ((W / 2 + (i ? 93 : -93) * s - centro) / s) * queda;
        salto = Math.abs(Math.sin(queda * 14)) * 9;
        y = ((H * 0.86 - caja.bottom) / s) * queda - salto;
      }
      o.style.translate = `${x}px ${y}px`;
      o.style.setProperty("--alza", `${salto}px`); /* la sombra se queda en el suelo */
      /* dentro del ascensor y en la terraza, Ovejita voltea a ver a Kixki */
      o.style.scale = i && t >= 5400 ? "-1 1" : tam;
      o.style.opacity = ver;
      o.style.filter = brillo > 1 ? `brightness(${brillo})` : "";
    });
  }
  return { cuadro, restaurar };
}
