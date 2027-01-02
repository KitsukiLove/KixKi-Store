/*
  Frutiger Aero (solo Fondo XP): colores del agua y vegetación de cada estación, de día y de noche.
  Cambia aquí un color y se actualizan el logo y el adorno de las carpetas.
*/

/* agua1 = «KixKi», agua2 = «Store»: [arriba, abajo]. hoja: [claro, oscuro]. flores: colores de pétalo. */
export const TEMAS = {
  clasica: {
    agua1: ["#6fe4ff", "#0657c9"],
    agua2: ["#ff9fdc", "#c0157f"],
    hoja: ["#b6f04a", "#157a2e"],
    flores: ["#ffffff", "#ff8fd0"],
    flor: "margarita",
  },
  primavera: {
    agua1: ["#7ff5e4", "#0a7fb6"],
    agua2: ["#ffb7e0", "#d9418e"],
    hoja: ["#c4f55a", "#1f8a34"],
    flores: ["#ffb3d9", "#ffffff", "#d9b3ff"],
    flor: "margarita",
  },
  verano: {
    agua1: ["#72f0ff", "#0069d6"],
    agua2: ["#ffd76b", "#ee5a12"],
    hoja: ["#a8ee3a", "#0f7a3a"],
    flores: ["#ffd21f", "#ff5f7e"],
    flor: "girasol",
  },
  otono: {
    agua1: ["#ffd97a", "#d2560a"],
    agua2: ["#ff9a86", "#9c1438"],
    hoja: ["#ffc53d", "#b8400c"],
    flores: ["#ff7a1f", "#d9341c", "#ffb52e"],
    flor: "arce",
  },
  invierno: {
    agua1: ["#aeeaff", "#1a62c4"],
    agua2: ["#e6c9ff", "#7341c9"],
    hoja: ["#c8f3e4", "#2c7a7e"],
    flores: ["#ffffff", "#bfe6ff"],
    flor: "copo",
    nieve: true,
  },
  halloween: {
    agua1: ["#d39bff", "#47118f"],
    agua2: ["#ffc24d", "#df4700"],
    hoja: ["#a77be0", "#2e1659"],
    flores: ["#ff9b1f", "#ff7a00"],
    flor: "calabaza",
  },
  navidad: {
    agua1: ["#72deff", "#0a55c4"],
    agua2: ["#ff9fd8", "#c31377"],
    hoja: ["#7fdd6a", "#0b5a36"],
    flores: ["#ff3b4e", "#ffd45e", "#4fc3ff"],
    flor: "baya",
    nieve: true,
    fiesta: true,
  },
};

const raiz = document.documentElement;

/* { k, noche, ...tema } según lo que el fondo XP está mostrando ahora */
export function temaActual() {
  const prueba = new URLSearchParams(location.search).get("temp");
  const k = TEMAS[prueba] ? prueba : raiz.getAttribute("data-xps") || "clasica";
  return { k, noche: raiz.getAttribute("data-theme") === "dark", ...(TEMAS[k] || TEMAS.clasica) };
}

/* mezcla dos colores #rrggbb (t=0 → a, t=1 → b) */
export function mezcla(a, b, t) {
  const n = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return (
    "#" +
    [0, 1, 2]
      .map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

export const alfa = (hex, a) =>
  `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",")},${a})`;
