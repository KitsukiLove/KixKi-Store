/* Año Nuevo · sonidos sintetizados (sin archivos). Respeta el interruptor de sonido de la página y,
   como manda el navegador, solo suena si la persona ya tocó algo. */
import { leer } from "../core/store.js";
import { MUESTRAS, silbido, explosion, crepitar } from "./fuegos-audio.js";

export function crearSonido() {
  let ctx = null;
  let salida = null;
  let banco = null;
  const activada = () => !navigator.userActivation || navigator.userActivation.hasBeenActive;
  function audio() {
    if (!leer("kixki-snd", true) || document.hidden || !activada()) return null;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        salida = ctx.createDynamicsCompressor(); /* varios cohetes a la vez sin saturar */
        salida.connect(ctx.destination);
        const bufer = (datos) => {
          const b = ctx.createBuffer(1, datos.length, MUESTRAS);
          b.getChannelData(0).set(datos);
          return b;
        };
        banco = {
          silbido: bufer(silbido()),
          booms: [1, 0.8, 1.25].map((tono) => bufer(explosion(tono))),
          crepitar: bufer(crepitar()),
        };
      }
      if (ctx.state === "suspended") ctx.resume();
    } catch (e) {
      return null; /* sin audio: la escena sigue igual */
    }
    return ctx;
  }
  /* lado: -1 izquierda … 1 derecha · lejos: 0 cerca … 1 lejos */
  function tocar(cual, { volumen, lado = 0, lejos = 0, velocidad = 1, espera = 0 }) {
    const a = audio();
    if (!a) return;
    const fuente = a.createBufferSource();
    fuente.buffer = typeof cual === "function" ? cual(banco) : banco[cual];
    fuente.playbackRate.value = velocidad;
    const filtro = a.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.value = 9000 - lejos * 7600;
    const g = a.createGain();
    g.gain.value = volumen * (1 - lejos * 0.55);
    let fin = fuente.connect(filtro).connect(g);
    if (a.createStereoPanner) {
      const pan = a.createStereoPanner();
      pan.pan.value = lado * 0.8;
      fin = fin.connect(pan);
    }
    fin.connect(salida);
    fuente.start(a.currentTime + espera + lejos * 0.12);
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
    o.connect(g).connect(salida);
    o.start(t);
    o.stop(t + dura);
  }
  return {
    /* ¿falta que toque la pantalla para poder sonar? */
    bloqueado: () => leer("kixki-snd", true) && !activada(),
    despertar: () => audio(),
    subir: (lado, dura, lejos) =>
      tocar("silbido", { volumen: 0.22, lado, lejos, velocidad: Math.min(2, 0.8 / dura) }),
    estallar(lado, lejos) {
      const i = (Math.random() * 3) | 0;
      tocar((b) => b.booms[i], { volumen: 0.5, lado, lejos });
      if (Math.random() < 0.45) tocar("crepitar", { volumen: 0.2, lado, lejos, espera: 0.25 });
    },
    tic: () => nota(880, 0.12, 0.06, "square"),
    ding: () => [1046, 1318, 1568, 2093].forEach((hz, i) => nota(hz, 1.2, 0.07, "sine", i * 0.09)),
    clink: () => [2637, 3520].forEach((hz, i) => nota(hz, 0.5, 0.05, "triangle", i * 0.04)),
    cerrar() {
      ctx?.close().catch(() => {});
      ctx = null;
    },
  };
}
