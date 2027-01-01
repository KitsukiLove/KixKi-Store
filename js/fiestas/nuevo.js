/* KIXKI · Rediseño 2027. Va en el <head> (sin defer) para que no haya parpadeo.
   Se activa al terminar la cinemática de Año Nuevo, desde el 2 de enero, o probando con ?anonuevo.
   Es la misma condición que usa el lote de apps (js/app/catalogo/datos.js). */
(function () {
  try {
    /* para repetir pruebas: ?reset2026 olvida el resultado de la pelea contra 2026.exe */
    if (/[?&]reset2026\b/.test(location.search))
      ["kixki-2026", "kixki-2026-perdido", "kixki-estilo"].forEach((k) =>
        localStorage.removeItem(k)
      );
    window.KX_2026 =
      !!localStorage.getItem("kixki-estilo") && !sessionStorage.getItem("kixki-revancha");
  } catch (e) {
    /* sin almacenamiento */
  }
  try {
    /* venimos de la corrupción de 2026.exe: la pantalla nace tapada para que no se note la recarga */
    if (sessionStorage.getItem("kixki-v26-entra"))
      document.documentElement.classList.add("v26-tapado");
  } catch (e) {
    /* sin almacenamiento */
  }
  if (window.KX_2026) return; /* perdiste contra 2026.exe */
  var ver = /[?&]ver2027\b/.test(location.search);
  var si = ver || Date.now() >= new Date(2027, 0, 2).getTime();
  try {
    si =
      si ||
      localStorage.getItem("kixki-ny") === "2027" ||
      !!sessionStorage.getItem("kixki-revancha") ||
      (/[?&]anonuevo\b/.test(location.search) && !!sessionStorage.getItem("kixki-lote"));
  } catch (e) {
    /* sin almacenamiento: queda el diseño de siempre hasta el 2 de enero */
  }
  if (!si) return;
  var raiz = document.documentElement;
  raiz.classList.add("ny27");
  if (ver) return void raiz.setAttribute("data-theme", "dark");
  /* la primera vez se estrena el tema Medianoche; después manda el botón de claro/oscuro */
  try {
    if (!localStorage.getItem("kixki-medianoche")) {
      localStorage.setItem("kixki-medianoche", "1");
      localStorage.setItem("kixki-theme", "dark");
      raiz.setAttribute("data-theme", "dark");
    }
  } catch (e) {
    raiz.setAttribute("data-theme", "dark");
  }
})();
