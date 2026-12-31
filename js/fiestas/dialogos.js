/* Año Nuevo · lo que dicen Kixki y Ovejita. Kixki es pícara (su lista, su plan de tomar la página);
   Ovejita es dulce, penosa y dormilona. Le hablan a quien está mirando.
   Cada línea: [desde ms, hasta ms, quién (0 Kixki · 1 Ovejita · 2 las dos), [español, English]] */
export function dialogos(anio, cuenta) {
  const viejo = anio - 1;
  return [
    /* en el elevador */
    [5800, 10000, 0, cuenta
      ? ["Kixki: ¡Justo a tiempo! Sube, te guardé un lugar. Estás en mi lista buena. 📝", "Kixki: Just in time! Hop in, I saved you a spot. You're on my good list. 📝"]
      : ["Kixki: ¡Mira quién llegó! Sube, todavía huele a año nuevo. 🐑", "Kixki: Look who's here! Hop in, it still smells like a new year. 🐑"]],
    [10000, 14800, 1,
      [`Ovejita: ¡Beee! ¡Piso 67! Y del ${viejo} al ${anio}, del seis al siete… ¡SIX SEVEEEN!`, `Ovejita: Baaa! Floor 67! And from ${viejo} to ${anio}, six to seven… SIX SEVEEEN!`]],
    [14800, 17800, 0,
      ["Kixki: …¿Quién le enseñó eso? No la mires, que lo repite. 😑", "Kixki: …Who taught her that? Don't look, or she'll do it again. 😑"]],
    [17800, 19800, 1, cuenta
      ? ["Ovejita: Contar me da sueño… ¡cuenta tú fuerte, porfa! 🥱", "Ovejita: Counting makes me sleepy… you count out loud, please! 🥱"]
      : ["Ovejita: Las 12 ya pasaron, pero tu brindis sigue aquí. 🥂", "Ovejita: Midnight's gone, but your toast is still here. 🥂"]],
    /* en la terraza */
    [23500, 28000, 0,
      [`Kixki: ¡Feliz ${anio}! Sí, a ti. Gracias por pasar este ratito con nosotras. 🥂`, `Kixki: Happy ${anio}! Yes, you. Thanks for spending this moment with us. 🥂`]],
    [28000, 32800, 1,
      ["Ovejita: Me puse elegante solo para ti… no me mires tanto, que se me ponen rojas las orejas. 😊", "Ovejita: I dressed up just for you… don't stare, my ears are turning red. 😊"]],
    [32800, 37200, 0,
      ["Kixki: Mi propósito: tomar el control de la pági… ¡digo, enseñarte apps buenas! 😇", "Kixki: My resolution: take over the pa… I mean, show you good apps! 😇"]],
    [37200, 41600, 1,
      ["Ovejita: El mío es saltar mejor que Kixki. Pero primero, mi siesta. 💤", "Ovejita: Mine is to jump better than Kixki. But first, my nap. 💤"]],
    [41600, 46000, 0,
      ["Kixki: Revisé mi lista de venganzas: te perdono todos los toques. Casi todos. 📝", "Kixki: I checked my revenge list: all your pokes are forgiven. Almost all. 📝"]],
    [46000, 50800, 2,
      ["Las dos: ¡Salud! Por ti y por todo lo que viene. ¡Beee! 🥂", "Both: Cheers! To you and everything ahead. Baaa! 🥂"]],
    [53000, 59800, 1,
      ["Ovejita: Gracias por estar en la página justo hoy… de verdad me hiciste muy feliz. 💜", "Ovejita: Thank you for being on the page today of all days… you really made me happy. 💜"]],
    /* despedida, con el título ya formado */
    [60000, 64300, 2,
      ["Las dos: Y no lo olvides: ¡eres muy pro! Nos vemos en la tienda. 💜", "Both: And never forget: you're super pro! See you at the store. 💜"]],
  ];
}
