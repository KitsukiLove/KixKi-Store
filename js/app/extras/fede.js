/* Estilo XP: de vez en cuando «fede p» saluda por el Messenger y Kixki no sabe quién es. Prueba: ?fede */
import { petSay } from "../../kixki/logros/charla.js";

const raiz = document.documentElement;
const css = `#fede{position:fixed;right:8px;bottom:70px;z-index:10000;width:244px;padding:8px 10px 10px;border:1px solid #6f8fb4;border-radius:8px;
background:linear-gradient(#fff,#eef6ff 45%,#cfe3f7);box-shadow:0 6px 18px rgb(0 30 70/.35),inset 0 0 0 1px #fff;color:#334;font:13px 'Segoe UI',Tahoma,sans-serif;cursor:pointer;animation:fede-sube .5s ease-out}
#fede b{display:block;font-size:12px;margin-bottom:7px;color:#1d4f85}
#fede div{display:flex;gap:10px;align-items:center;font-size:15px;line-height:1.35}
#fede svg{flex:none;width:54px;height:54px;border-radius:8px;border:3px solid #6fd13c;background:linear-gradient(#f4f8fb,#c9d6e2);box-shadow:0 0 6px #8be35a}
@keyframes fede-sube{from{transform:translateY(130%);opacity:0}}
@media (prefers-reduced-motion:reduce){#fede{animation:none}}`;

/* los dos tonos del aviso; si el navegador bloquea el audio, llega en silencio */
function tono() {
  try {
    const a = new AudioContext();
    [660, 990].forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * 0.12;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.connect(g).connect(a.destination);
      o.start(t);
      o.stop(t + 0.36);
    });
    setTimeout(() => a.close(), 900);
  } catch (e) {
    /* sin audio */
  }
}

function llegar() {
  if (document.getElementById("fede")) return;
  const n = document.createElement("div");
  n.id = "fede";
  n.setAttribute("role", "status");
  n.innerHTML = `<b>Windows Live Messenger</b><div><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="13" r="8" fill="#9aa7b5"/><path d="M7 37c0-20 26-20 26 0z" fill="#9aa7b5"/></svg><span>fede p dice:<br>hola</span></div>`;
  n.onclick = () => n.remove();
  document.body.append(n);
  tono();
  setTimeout(() => {
    if (!window.KXQ) return;
    petSay(["¿Quién coño es Fede?", "Who the hell is Fede?"]);
    window.KXQ.grant?.("fede");
  }, 1800);
  setTimeout(() => n.remove(), 8000);
}

let montado = false;
export function iniciar() {
  if (montado) return;
  montado = true;
  const s = document.createElement("style");
  s.textContent = css;
  document.head.append(s);
  /* primera vez entre 20 y 60 s en XP; después, cada 3 a 7 minutos */
  let espera = 20 + Math.random() * 40;
  setInterval(() => {
    if (document.hidden || !raiz.matches('[data-style="xp"]') || --espera > 0) return;
    espera = 180 + Math.random() * 240;
    llegar();
  }, 1000);
  if (/[?&]fede\b/.test(location.search)) setTimeout(llegar, 3000);
}
