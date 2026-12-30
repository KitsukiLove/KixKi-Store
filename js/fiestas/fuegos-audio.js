/* Año Nuevo · fuegos artificiales sintetizados: forma realista (silbido, golpe, eco, crepitar) con textura
   de consola de 8 bits (ruido escalonado y pocos niveles). Solo números: no necesita AudioContext. */
export const MUESTRAS = 22050;

const nuevo = (seg) => new Float32Array(Math.ceil(seg * MUESTRAS));
/* menos niveles de volumen = grano «pixel» */
const grano = (v, niveles = 24) => Math.round(v * niveles) / niveles;

export function silbido(azar = Math.random) {
  const dura = 0.8;
  const s = nuevo(dura);
  let fase = 0;
  let ruido = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / MUESTRAS;
    const p = t / dura;
    const hz = 620 + 1500 * p ** 0.7 + Math.sin(t * 6.283 * 27) * 45;
    fase = (fase + hz / MUESTRAS) % 1;
    if (i % 3 === 0) ruido = azar() * 2 - 1;
    const tono = fase < 0.5 ? 1 - fase * 4 : fase * 4 - 3; /* triangular */
    const volumen = Math.min(1, t / 0.08) * (1 - p ** 3) * (0.55 + 0.45 * p);
    s[i] = grano((tono * 0.32 + ruido * 0.12) * volumen);
  }
  return s;
}

export function explosion(tono = 1, azar = Math.random) {
  const seco = nuevo(1.4);
  let ruido = 0;
  let filtrado = 0;
  let fase = 0;
  for (let i = 0; i < seco.length; i++) {
    const t = i / MUESTRAS;
    /* el ruido cambia cada vez más despacio: de chasquido brillante a retumbo grave */
    if (i % (1 + Math.floor((t * 14) / tono)) === 0) ruido = azar() * 2 - 1;
    const corte = 0.04 + 0.8 * Math.exp(-t * 7);
    filtrado += (ruido - filtrado) * corte;
    fase += ((48 + 90 * Math.exp(-t * 9)) * tono) / MUESTRAS;
    const golpe = Math.sin(fase * 6.283) * Math.exp(-t * 6);
    const cuerpo = filtrado * (Math.exp(-t * 3.4) + 0.6 * Math.exp(-t * 40));
    seco[i] = golpe * 0.55 + cuerpo * 0.75;
  }
  /* dos ecos, como rebotando entre edificios */
  const s = nuevo(2.1);
  for (const [espera, fuerza] of [[0, 1], [0.23, 0.3], [0.51, 0.16]]) {
    const d = Math.floor(espera * MUESTRAS);
    for (let i = 0; i < seco.length && i + d < s.length; i++) s[i + d] += seco[i] * fuerza;
  }
  for (let i = 0; i < s.length; i++) s[i] = grano(Math.max(-1, Math.min(1, s[i])), 32);
  return s;
}

export function crepitar(azar = Math.random) {
  const s = nuevo(1.3);
  for (let n = 0; n < 90; n++) {
    const inicio = Math.floor(azar() ** 1.4 * (s.length - 300));
    const fuerza = (0.25 + azar() * 0.5) * (1 - inicio / s.length);
    let v = 1;
    for (let i = 0; i < 90 + azar() * 130; i++) {
      if (i % 3 === 0) v = azar() < 0.5 ? -1 : 1;
      s[inicio + i] = grano(v * fuerza * Math.exp(-i / 40), 12);
    }
  }
  return s;
}
