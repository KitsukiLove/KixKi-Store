/*
  La oveja de la barra pasea de día y duerme de noche. Publica window.KXPET (x, dirección, hold) para Kixki.
*/

import { DSK, root } from "./vista.js";
let pet, imagenOveja, posicionX, direccion;

/* Rediseño 2027: camina sin prisa y de vez en cuando se echa una siestecita */
let paso = 0,
  siesta = 0,
  ganas = 90;
function andarFloja() {
  if (siesta > 0) {
    if (--siesta === 0) ganas = 90 + Math.floor(Math.random() * 110);
    else return false;
  } else if (--ganas <= 0) {
    siesta = 55; /* pasos de 120 ms: unos 7 s */
    pet.dataset.f = "echada";
    return false;
  }
  pet.dataset.f = ["b", "a", "c", "a"][Math.floor(++paso / 3) % 4];
  return true;
}

export function iniciar() {
  pet = document.getElementById("pet");
  imagenOveja = pet.firstElementChild;
  pet.dataset.f = "a";
  /* de noche no camina: que no se quede dormida encima de las carpetas */
  posicionX = 260;
  direccion = 1;
  pet.style.transform = `translateX(${posicionX}px)`;
  setInterval(() => {
    const floja = root.classList.contains("ny27"); /* puede cambiar sin recargar */
    if (document.hidden || !DSK()) return;
    if (window.KXPET && KXPET.hold) {
      /* KXPET.hold: Kixki está charlando con ella (kixki2.js): se queda de pie */
      pet.dataset.f = pet.classList.contains("kq-chat") ? "ojos" : "a"; /* ojos abiertos solo al hablar con Kixki */
      siesta = 0;
      return;
    }
    if (root.getAttribute("data-theme") === "dark") {
      imagenOveja.style.transform = "";
      return;
    }
    if (floja && !andarFloja()) return;
    posicionX += direccion * (floja ? 2 : 3);
    const mx = innerWidth - 130;
    if (posicionX > mx) {
      posicionX = mx;
      direccion = -1;
    }
    if (posicionX < 120) {
      posicionX = 120;
      direccion = 1;
    }
    pet.style.transform = `translateX(${posicionX}px)`;
    imagenOveja.style.transform = direccion < 0 ? "scaleX(-1)" : "";
  }, 120);
  /* (kixki2.js) x y dirección de la ovejita, para que pueda correr cuando se incendia */
  Object.defineProperties((window.KXPET = window.KXPET || { hold: false }), {
    x: {
      get: () => posicionX,
      set: (v) => {
        posicionX = v;
      },
      configurable: true,
    },
    dir: {
      get: () => direccion,
      set: (v) => {
        direccion = v;
      },
      configurable: true,
    },
  });
}
