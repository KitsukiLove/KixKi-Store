/* Carpetas a tu gusto (PC): dibujo y color, en estilo pixel y en estilo XP. */
import { idioma } from "../../core/util.js";
import { ICF, spr } from "../arte/sprites.js";

const t = (es, en) => (idioma() === "en" ? en : es);
/* nombre | inglés | emoji para XP | pixel 10x9 */
export const D = Object.fromEntries([
  "bolsa|Bolsa|Bag|🛍️|...kkkk.../...k..k.../.wwwwwwww./.wwpwwpww./.wwwwwwww./.wwwppwww./.wwwwwwww./.wwwwwwww.",
  "carrito|Carrito|Cart|🛒|kk......../.kwwwwwww./.kwpwpwpw./..wwwwwww./..wpwpwp../...wwwww../...k....../..kk..kk..",
  "puesto|Puesto|Stall|🏪|.pwpwpwpw./pwpwpwpwpw/pwpwpwpwpw/.wwwwwwww./.wkkwwyyw./.wkkwwyyw./.wkkwwwww.",
  "llave|Llave|Key|🔑|.yyy....../y...y...../y...yyyyyy/y...y..y.y/.yyy......",
  "alerta|Alerta|Alert|🚨|....yy..../...yyyy.../...ykky.../..yykkyy../..yykkyy../.yyyyyyyy./.yyykkyyy./yyyyyyyyyy",
  "escudo|Escudo|Shield|🛡️|wwwwwwwwww/wmmmmmmmmw/wmmmmmmwmw/wmwmmmwmmw/.wmwmwmmw./.wmmwmmmw./..wmmmmw../...wwww...",
  "engrane|Engrane|Gear|⚙️|....ww..../.ww.ww.ww./.wwwwwwww./..ww..ww../wwww..wwww/..wwwwww../.wwwwwwww./.ww.ww.ww./....ww....",
  "switch|Interruptores|Toggles|🎛️|.mmmmww.../.mmmmww.../........../..wwpppp../..wwpppp../........../.yyyyww.../.yyyyww...",
  "herramienta|Herramienta|Wrench|🔧|.......ww./......ww../.....wwwww/.....wwww./....wwww../...www..../..www...../wwww....../ww........",
  "bombilla|Idea|Idea|💡|...yyyy.../..ywyyyy../..ywyyyy../..yyyyyy../...yyyy.../...wwww.../....ww....",
  "candado|Candado|Lock|🔒|...wwww.../..w....w../..w....w../.yyyyyyyy./.yyykkyyy./.yyykkyyy./.yyyykyyy./.yyyyyyyy.",
  "ojo|Ojo|Eye|👁️|...wwww.../.wwwwwwww./wwwmkkwwww/wwwkkkwwww/.wwwkkwww./...wwww...",
  "mando|Mando|Gamepad|🎮|..wwwwww../.wwwwwwww./wwkwwwwpww/wkkkwwpwmw/wwkwwwwyww/wwwwwwwwww/www....www/.w......w.",
  "cartucho|Cartucho|Cartridge|🕹️|.wwwwwwww./.wppppppw./.wpyyyypw./.wppppppw./.wwwwwwww./.wkwwwwkw./.wwwwwwww./..wkwkww..",
  "flor|Flor|Flower|🌸|...pppp.../.pppppppp./.pppyypppp/.ppyyyypp./..ppyypp../.pp.pp.pp./....mm..../..mmmm....",
  "mono|Moño|Bow|🎀|pp......pp/pwpp..pppp/pppppppppp/pppwwwpppp/pppp..pppp/pp.p..p.pp/...p..p.../..pp..pp..",
  "paleta|Paleta|Palette|🎨|...wwww.../.wwppwwww./wwwppwwyyw/wwwwwwwyyw/wmmwwkkwww/wmmwwkkww./.wwwwwww../..wwww....",
  "marco|Cuadro|Picture|🖼️|yyyyyyyyyy/ywwwwwwwwy/ywwwwwppwy/ywwmwwppwy/ywmmmwwwwy/ymmmmmwmwy/ymmmmmmmmy/yyyyyyyyyy",
  "nota|Nota|Note|🎵|...wwwwwww/...wwwwwww/...w.....w/...w.....w/...w.....w/.www...www/wwww..wwww/.ww....ww.",
  "audifonos|Audífonos|Headphones|🎧|..wwwwww../.w......w./w........w/w........w/pp......pp/ppp....ppp/ppp....ppp/pp......pp",
  "disco|Vinilo|Vinyl|💿|...kkkk.../.kkkkkkkk./.kkwkkkkk./kkkkppkkkk/kkkpwwpkkk/kkkkppkkkk/.kkkkkwkk./...kkkk...",
  "chat|Chat|Chat|💬|.wwwwwwww./wwwwwwwwww/wwkwwkwwkw/wwwwwwwwww/.wwwwwwww./..www...../..ww....../..w.......",
  "sobre|Sobre|Mail|💌|wwwwwwwwww/wkwwwwwwkw/wwkwwwwkww/wwwkppkwww/wwwppppwww/wwwwppwwww/wwwwwwwwww",
  "camara|Cámara|Camera|📷|..www...../.wwwwwwwp./wwwkkkkwww/wwkmmmmkww/wwkmwmmkww/wwkmmmmkww/wwwkkkkwww/wwwwwwwwww",
  "teclado|Teclado|Keyboard|⌨️|wwwwwwwwww/wkwkwkwkww/wwwwwwwwww/wwkwkwkwkw/wwwwwwwwww/wkwkkkkwkw/wwwwwwwwww",
  "letras|Letras|Letters|🔤|...ww...../..w..w..../..w..w..../..wwww..yy/..w..w..y./..w..w..yy/........y./........yy",
  "planeta|Planeta|Planet|🌍|...mmww.../.mmmmwwww./.wmmmwwmw./wwwmwwmmmw/wwwwwwmmmw/.wwmmwwmw./.wmmmwwww./...wmww...",
  "wifi|Wifi|Wi-Fi|📶|..wwwwww../ww......ww/...wwww.../.ww....ww./....ww..../...w..w.../....ww..../....ww....",
  "calendario|Calendario|Calendar|📅|..k....k../pppppppppp/pppppppppp/wwwwwwwwww/wkwkwkwkww/wwwwwwwwww/wkwkwppwww/wwwwwwwwww",
  "reloj|Reloj|Clock|⏰|pp......pp/p.wwwwww.p/.wwwkwwww./.wwwkwwww./.wwwkkkww./.wwwwwwww./..wwwwww../..k....k..",
  "taza|Taza|Mug|☕|..w..w..../...w..w.../........../wwwwwwww../wwwwwwwwww/wwppppww.w/wwwppwwwww/.wwwwww...",
  "chip|Chip|Chip|💾|..y.yy.y../.kkkkkkkk./ykkmmmmkky/.kkmwwmkk./ykkmwwmkky/.kkmmmmkk./.kkkkkkkk./..y.yy.y..",
  "monitor|Monitor|Monitor|🖥️|wwwwwwwwww/wmmmmmmmmw/wmwmmmmmmw/wmmmmmmmmw/wmmmmmmmmw/wwwwwwwwww/....ww..../..wwwwww..",
  "laptop|Laptop|Laptop|💻|.wwwwwwww./.wmmmmmmw./.wmmmmmmw./.wmmmmmmw./.wwwwwwww./wwwwwwwwww/wwwwkkwwww",
  "estrella|Estrella|Star|⭐|....yy..../....yy..../...yyyy.../yyyyyyyyyy/.yykyykyy./..yyyyyy../..yyyyyy../.yyy..yyy./.y......y.",
  "corazon|Corazón|Heart|💖|.pp....pp./pwwp..pppp/pwpppppppp/pppppppppp/.pppppppp./..pppppp../...pppp.../....pp....",
  "corona|Corona|Crown|👑|y...yy...y/yy..yy..yy/yyy.yy.yyy/yyyyyyyyyy/ypyymmyypy/yyyyyyyyyy/wwwwwwwwww",
  "cohete|Cohete|Rocket|🚀|....ww..../...wwww.../...wmmw.../...wwww.../..pwwwwp../.ppwwwwpp./.p.yyyy.p./....yy....",
  "regalo|Regalo|Gift|🎁|..yy..yy../...yyyy.../wwwwyywwww/wwwwyywwww/.pppyyppp./.pppyyppp./.pppyyppp.",
  "chispa|Chispas|Sparkles|✨|...w....../...w....y./..www..yyy/wwwwwww.y./..www...../...w..p.../...w.ppp../......p...",
].map((l) => {
  const [id, es, en, emo, g] = l.split("|");
  return [id, { es, en, emo, g: g.split("/") }];
}));
const TEMA = { tiendas: "bolsa carrito puesto", importante: "llave alerta escudo", control: "switch engrane bombilla", utilidad: "herramienta engrane chispa", privacidad: "candado escudo ojo", emulacion: "mando cartucho monitor", pantalla: "monitor chispa marco", mensajeria: "chat sobre corazon", fotos: "camara marco flor", decoracion: "flor mono paleta marco", musica: "nota audifonos disco", teclados: "teclado letras chat", internet: "planeta wifi cohete", dia: "calendario reloj taza", sistemas: "chip monitor laptop", pc: "laptop monitor chip", favoritas: "estrella corazon corona", novedades: "cohete chispa regalo", packs: "regalo bolsa corona" };
export const COLORES = ["#ff6fb5", "#a67cff", "#5b8def", "#3fc6a8", "#8bc34a", "#ffc83d", "#ff8a4c", "#ef5b6b"];
/* formas: [nombre, inglés, tres filas de arriba en pixel, adorno XP] */
const F = {
  clasica: ["Clásica", "Classic", [".kkkkkk.........", "kllllllk........", "khhhhhhhkkkkkkk."], "M3 13q0-5 3-5h11l5 5z"],
  gatito: ["Gatito", "Kitty", ["..k..........k..", "..khk......khk..", ".khwhkkkkkkhwhk."], "M5 14L9 2l9 11zM43 14L39 2l-9 11z"],
  corazon: ["Corazón", "Heart", ["..kk.kk.........", ".kwwkwwk........", "kkwwwwwkkkkkkkk."], "M13 14C2 7 7 0 13 5c6-5 11 2 0 9z"],
  mono: ["Moño", "Bow", ["...kk......kk...", "...kwwkkkkwwk...", ".kkkkwwwwwwkkkk."], "M24 11C14 1 9 7 13 11s7 2 11 0c4 2 7 4 11 0s-1-10-11 0z"],
  maletin: ["Maletín", "Briefcase", [".....kkkkkk.....", ".....k....k.....", ".kkkkkkkkkkkkkk."], "M15 13V7q0-3 3-3h12q3 0 3 3v6h-4V8H19v5z"],
  nube: ["Nube", "Cloud", ["...kk....kkk....", "..kllk..klllk...", ".kllllkkklllllk."], "M4 14c0-9 12-9 13-4 2-10 18-9 17 0 6-4 12 0 10 4z"],
};

const pixel = (id, d, f) => {
  const base = ICF[id] || ICF.decoracion;
  const filas = base.map((fila, y) => {
    if (y < 3) return F[f || "clasica"][2][y];
    if (y > 11 || (!d && ICF[id])) return fila;
    const c = [...fila],
      g = (d && D[d].g[y - 3]) || "";
    for (let x = 3; x < 13; x++) c[x] = g[x - 3] && g[x - 3] !== "." ? g[x - 3] : "h";
    return c.join("");
  });
  if (!d) return filas;
  /* contorno oscuro: el icono se ve aunque sea del color de la carpeta */
  const hay = (x, y) => x >= 3 && x < 13 && (D[d].g[y - 3]?.[x - 3] || ".") !== ".";
  return filas.map((fila, y) =>
    y < 3 || y > 11
      ? fila
      : [...fila]
          .map((c, x) =>
            x > 1 && x < 14 && !hay(x, y) && (hay(x - 1, y) || hay(x + 1, y) || hay(x, y - 1) || hay(x, y + 1)) ? "k" : c
          )
          .join("")
  );
};
const xp = (d, f, color) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${color}"/><stop offset="1" stop-color="${color}"/></linearGradient></defs><path d="${F[f || "clasica"][3]}" fill="${color}" stroke="#5a4a32"/><rect x="3" y="12" width="42" height="30" rx="4" fill="${color}" stroke="#5a4a32"/><rect x="3" y="18" width="42" height="27" rx="4" fill="url(#g)" stroke="#5a4a32"/><text x="24" y="40" font-size="21" text-anchor="middle" font-family="Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji">${D[d].emo}</text></svg>`
  )}")`;

const originales = new Map();
export function aplicar(desk, est) {
  document.querySelectorAll("#desk .di, #taskbar .tk").forEach((n) => {
    const id = n.dataset.id,
      look = est.look?.[id] || {},
      d = D[look.d] ? look.d : "",
      cambiada = d || look.f || look.c,
      svg = n.querySelector("svg");
    if (!originales.has(n)) originales.set(n, [svg?.outerHTML, n.style.getPropertyValue("--h")]);
    const [dibujo, h] = originales.get(n);
    n.style.setProperty("--h", look.c || h || "#5b8def");
    const nuevo = d || look.f ? spr(pixel(id, d, look.f), n.classList.contains("tk") ? 2 : 4) : dibujo;
    if (nuevo) {
      if (svg) svg.outerHTML = nuevo;
      else n.insertAdjacentHTML("afterbegin", nuevo);
    }
    const sinXP = id === "pc"; /* esa carpeta no tiene icono propio en el kit XP */
    if (cambiada || sinXP)
      n.style.setProperty("--xpi", xp(d || (TEMA[id] || "estrella").split(" ")[0], look.f, look.c || h || "#ffd75e"));
    else n.style.removeProperty("--xpi");
  });
}
/* ventana para elegir; devuelve el nodo */
export function selector(id, nombre, est, cambio, cerrar) {
  const el = (tag, clase, texto) => Object.assign(document.createElement(tag), { className: clase, textContent: texto || "" });
  const w = el("div", "cp-win");
  const boton = (texto, clic, clase = "cp-b") => {
    const b = el("button", clase, texto);
    b.type = "button";
    b.onclick = clic;
    return b;
  };
  let pintar;
  const poner = (k, v) => {
    est.look ||= {};
    est.look[id] = { ...est.look[id], [k]: v };
    cambio();
    pintar?.();
  };
  const cab = el("div", "cp-cab");
  cab.append(el("strong", "cp-nombre", nombre), boton("×", cerrar));
  const grupo = (titulo, claves, nombreDe, dibujoDe, k) => {
    const g = el("div", "cp-dibujos");
    claves.forEach((v) => {
      const bt = boton("", () => poner(k, v));
      bt.innerHTML = spr(dibujoDe(v), 4);
      bt.append(el("span", "", nombreDe(v)));
      g.append(bt);
    });
    return [el("b", "", titulo), g];
  };
  const look = () => est.look?.[id] || {};
  const dibujos = el("div", "cp-grupos");
  pintar = () => {
    dibujos.style.setProperty("--h", look().c || "#a67cff");
    dibujos.replaceChildren(
      ...grupo(t("Icono", "Icon"), (TEMA[id] || "estrella corazon chispa").split(" "), (v) => t(D[v].es, D[v].en), (v) => pixel(id, v, look().f), "d"),
      ...grupo(t("Forma de la carpeta", "Folder shape"), Object.keys(F), (v) => t(F[v][0], F[v][1]), (v) => pixel(id, D[look().d] ? look().d : "", v), "f")
    );
  };
  pintar();
  const colores = el("div", "cp-colores");
  COLORES.forEach((c) => {
    const b = boton("", () => poner("c", c), "cp-color");
    b.style.background = c;
    b.setAttribute("aria-label", "Color " + c);
    colores.append(b);
  });
  const pie = el("div", "cp-pie");
  pie.append(
    boton(t("Volver al original", "Restore original"), () => {
      delete est.look?.[id];
      cambio();
      pintar();
    })
  );
  w.append(cab, dibujos, colores, pie);
  return w;
}
