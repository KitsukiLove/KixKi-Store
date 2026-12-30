/* Año Nuevo · sonidos sintetizados (sin archivos). Respeta el interruptor de sonido de la página y,
   como manda el navegador, solo suena si la persona ya había tocado algo. */
import { leer } from "../core/store.js";

export function crearSonido() {
  let ctx = null;
  function audio() {
    if (!leer("kixki-snd", true) || document.hidden) return null;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return null;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
    } catch (e) {
      return null; /* sin audio: la escena sigue igual */
    }
    return ctx;
  }
  function nota(hz, dura, volumen, tipo = "sine", espera = 0) {
    const a = audio();
    if (!a) return;
    const t = a.currentTime + espera;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = tipo;
    o.frequency.value = hz;
    g.gain.setValueAtTime(volumen, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + dura);
  }
  return {
    tic: () => nota(880, 0.12, 0.06, "square"),
    ding: () => [1046, 1318, 1568, 2093].forEach((hz, i) => nota(hz, 1.2, 0.07, "sine", i * 0.09)),
    clink: () => [2637, 3520].forEach((hz, i) => nota(hz, 0.5, 0.05, "triangle", i * 0.04)),
    /* cohete lejano: un golpe grave y un par de chispitas */
    pum() {
      nota(70 + Math.random() * 40, 0.35, 0.09, "triangle");
      for (let i = 1; i < 4; i++) nota(900 + Math.random() * 1600, 0.08, 0.012, "square", i * 0.07);
    },
    cerrar() {
      ctx?.close().catch(() => {});
      ctx = null;
    },
  };
}
