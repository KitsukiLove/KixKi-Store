// Node 18+. Mantiene al día los datos de cada app para que los visitantes NO hagan peticiones a terceros.
// Uso:  node tools/sync.mjs            -> por cada app: última versión estable y su fecha, estrellas, aviso de repo renombrado/movido;
//                                          baja los logos que faltan y revisa los logos ya bajados cada 30 días.
//                                          Si una fuente no responde, CONSERVA lo anterior (nunca se borra un dato por un fallo de red).
//       node tools/sync.mjs --logos    -> vuelve a bajar TODOS los logos.
//       node tools/sync.mjs --sin-red  -> no consulta nada en internet (solo ordena archivos y crea logos de letras).
//       node tools/sync.mjs --fuentes  -> además vuelve a bajar fuentes y QR (normalmente NO hace falta: ya están en fonts/ y vendor/).
// Variable opcional GITHUB_TOKEN (la Action ya la trae): sin ella GitHub solo permite 60 consultas por hora.
// Añadir una app: pega su bloque en apps.json, corre este script y sube apps.json + data/meta.json + logos/.
// Campos opcionales de cada app en apps.json:  "src": "github:dueño/repo" | "codeberg:dueño/repo" | "fdroid:com.paquete" | false
//                                              "updated": "2026-12-01"  (fecha manual para apps sin fuente automática)
import fs from "node:fs/promises";
import crypto from "node:crypto";
import { BASE, bonito, crearCliente, fuenteDe, lectores, slug } from "./fuentes.mjs";

const ARGS = process.argv.slice(2),
  ALL = ARGS.includes("--logos"),
  FONTS = ARGS.includes("--fuentes"),
  SIN_RED = ARGS.includes("--sin-red");
const AHORA = new Date().toISOString(),
  DIAS_LOGO = 30 /* cada cuánto se revisa un logo ya bajado */,
  DIAS_PENDIENTE = 7; /* desde cuándo se avisa de una app que no logra refrescarse */

const leerJson = async (f, por) => {
  try {
    return JSON.parse(await fs.readFile(f, "utf8"));
  } catch {
    return por; /* no existe o está dañado: se parte de cero */
  }
};
const existe = (f) =>
  fs.access(f).then(
    () => true,
    () => false
  );
/* se escribe en un archivo temporal y se renombra: si el proceso se corta, el archivo bueno queda intacto */
const escribir = async (f, t) => {
  await fs.writeFile(f + ".tmp", t);
  await fs.rename(f + ".tmp", f);
};
const sha = (buf) => crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
const ordenar = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
async function enParalelo(lista, n, fn) {
  const it = lista[Symbol.iterator]();
  await Promise.all(
    Array.from({ length: n }, async () => {
      for (const x of it) await fn(x);
    })
  );
}
const get = async (u, o = {}) => {
  const r = await fetch(u, { headers: { "User-Agent": "kixki-sync" }, ...o });
  if (!r.ok) throw new Error(r.status + " " + u);
  return r;
};

for (const d of ["logos", "data", "vendor", "fonts"]) await fs.mkdir(d, { recursive: true });

const J = JSON.parse(
  await fs.readFile("apps.json", "utf8")
); /* si apps.json está roto, se detiene sin tocar nada */
const apps = J.categories.flatMap((c) => c.apps);
const viejo = Object.assign(
  { logos: {}, repos: {}, upd: {}, logoInfo: {}, pendientes: {} },
  await leerJson("data/meta.json", {})
);
const meta = { built: AHORA, logos: {}, repos: {}, upd: {}, logoInfo: {}, pendientes: {} };
const informe = { cambios: [], avisos: [] };
const renombradas = [];
let appsCambiado = false,
  enCambiado = false;

/* en.json (descripciones en inglés) va por nombre de app: si se renombra una app, se renombra su clave */
let enRaw = "",
  en = null;
try {
  enRaw = await fs.readFile("data/en.json", "utf8");
  en = JSON.parse(enRaw);
  if (JSON.stringify(en) !== enRaw) en = null; /* otro formato: no se reescribe, solo se avisa */
} catch {
  en = null;
}

/* ---------- 1) versión, fecha, estrellas y renombres ---------- */
const cliente = crearCliente({ token: process.env.GITHUB_TOKEN });
let intentos = 0,
  exitos = 0,
  fallidas = 0;

const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Cambia dueño/repo en todos los enlaces de la app (github.com/…, codeberg.org/…, ?repo=…) y en su "src". */
function actualizarEnlaces(a, de, a2) {
  const re = new RegExp(`((?:github\\.com|codeberg\\.org)/|repo=)${esc(de)}(?![\\w.-])`, "gi");
  for (const l of a.links) l[1] = l[1].replace(re, (_, p) => p + a2);
  if (typeof a.src === "string") a.src = a.src.replace(new RegExp(esc(de) + "$", "i"), a2);
}

/**
 * Renombra la app SOLO si su nombre era el del repo (slug igual): así nunca se pisa un nombre elegido a mano
 * (Droid-ify vive en el repo «client»). Guarda el nombre viejo en "old" para no perder favoritas y migra lo atado al nombre.
 */
function renombrar(a, repoViejo, repoNuevo) {
  const s0 = slug(a.name),
    nuevo = bonito(repoNuevo),
    s1 = slug(nuevo);
  if (s0 !== slug(repoViejo) || s1 === s0) return false;
  if (apps.some((x) => x !== a && slug(x.name) === s1)) {
    informe.avisos.push(
      `${a.name}: el repo ahora se llama «${repoNuevo}» pero ya existe otra app con ese nombre.`
    );
    return false;
  }
  const anterior = a.name;
  a.old = [...new Set([...(a.old || []), anterior])];
  a.name = nuevo;
  for (const k of ["logos", "logoInfo", "upd"])
    if (viejo[k][s0] !== undefined && viejo[k][s1] === undefined) viejo[k][s1] = viejo[k][s0];
  if (meta.upd[s0]) {
    meta.upd[s1] = meta.upd[s0];
    delete meta.upd[s0];
  }
  if (en && en[anterior] && !en[nuevo]) {
    en[nuevo] = en[anterior];
    delete en[anterior];
    enCambiado = true;
  } else if (en === null && enRaw)
    informe.avisos.push(`data/en.json: renombra a mano la clave «${anterior}» → «${nuevo}».`);
  renombradas.push({ anterior, nuevo });
  informe.cambios.push(`${anterior} → ${nuevo} (renombrada; el nombre viejo queda en "old")`);
  return true;
}

async function procesar(a) {
  const f = fuenteDe(a);
  if (!f) return;
  let s = slug(a.name);
  const previo = viejo.upd[s];
  /* por defecto se conserva lo anterior: solo se reemplaza si la fuente responde bien */
  if (previo) meta.upd[s] = previo;
  if (f.tipo === "github" && viejo.repos[f.id]) meta.repos[f.id] = viejo.repos[f.id];
  if (SIN_RED) return;
  intentos++;
  let r;
  try {
    r = await lectores[f.tipo](f.id, cliente.get);
  } catch (e) {
    fallidas++;
    meta.pendientes[s] = viejo.pendientes[s] || AHORA;
    if (!e.limite)
      informe.avisos.push(
        e.status === 404
          ? `${a.name}: no se encontró ${f.tipo}:${f.id} (¿borrado, privado o movido sin redirección?)`
          : `${a.name}: ${e.message}`
      );
    return;
  }
  exitos++;

  /* repo renombrado o movido: GitHub redirige y full_name llega distinto */
  if (r.completo && r.completo.toLowerCase() !== f.id.toLowerCase()) {
    actualizarEnlaces(a, f.id, r.completo);
    appsCambiado = true;
    informe.cambios.push(
      `${a.name}: el repositorio ahora es ${r.completo} (antes ${f.id}); enlaces actualizados`
    );
    const [, repoViejo] = f.id.split("/");
    if (!renombrar(a, repoViejo, r.nombre) && repoViejo.toLowerCase() !== r.nombre.toLowerCase())
      informe.avisos.push(
        `${a.name}: el repo cambió de nombre a «${r.nombre}». Revisa si la app también se renombró.`
      );
    s = slug(a.name);
  }
  if (f.tipo === "github")
    meta.repos[r.completo.toLowerCase() === f.id.toLowerCase() ? f.id : r.completo] = r.repo;
  if (f.tipo === "github" && r.completo.toLowerCase() !== f.id.toLowerCase())
    delete meta.repos[f.id];

  const v = r.version;
  if (v === null) delete meta.upd[s];
  else if (v) {
    /* F-Droid no da fecha: se anota el día en que se ve cambiar la versión (la primera vez solo se guarda como punto de partida) */
    let d = v.d;
    if (d == null) d = previo && previo.v === v.v ? previo.d : previo ? AHORA : null;
    meta.upd[s] = { v: v.v.slice(0, 40), d, src: f.tipo };
    if (previo && previo.v !== v.v) informe.cambios.push(`${a.name}: nueva versión ${v.v}`);
  }
}
if (!SIN_RED) await enParalelo(apps, 5, procesar);
else for (const a of apps) await procesar(a);

for (const [s, desde] of Object.entries(meta.pendientes))
  if (Date.now() - Date.parse(desde) > DIAS_PENDIENTE * 864e5)
    informe.avisos.push(
      `«${s}» no se puede refrescar desde ${desde.slice(0, 10)}; se muestran los últimos datos buenos.`
    );
if (cliente.estado.limite)
  informe.avisos.push(
    "Se agotó el límite de la API de GitHub: el resto de apps conserva sus datos anteriores. Con GITHUB_TOKEN el límite es mucho mayor."
  );
if (intentos > 0 && exitos === 0)
  informe.avisos.push(
    "NINGUNA fuente respondió: no se cambió ningún dato (todo queda como estaba)."
  );

/* ---------- 2) logos: bajar los que faltan y revisar los ya bajados cada DIAS_LOGO días ---------- */
const cands = (a) => {
  if (a.logo) return a.logo;
  const f = fuenteDe(a);
  if (!f || f.tipo !== "github") return [];
  const [o, r] = f.id.split("/"),
    b = `${BASE.raw}/${o}/${r}/HEAD/`;
  return [
    b + "fastlane/metadata/android/en-US/images/icon.png",
    b + "metadata/en-US/images/icon.png",
    `${BASE.web}/${o}.png?size=160`,
  ];
};
/** Prueba las URLs en orden (hasta la posición `hasta`) y devuelve la primera imagen válida. */
async function bajarLogo(a, hasta = Infinity) {
  const lista = cands(a);
  for (let i = 0; i < lista.length && i <= hasta; i++) {
    try {
      const r = await fetch(lista[i], {
        headers: { "User-Agent": "kixki-sync" } /* sin token: los logos pueden venir de terceros */,
        signal: AbortSignal.timeout(15000),
      });
      const t = r.headers.get("content-type") || "";
      if (!r.ok || !t.startsWith("image/")) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 100 || buf.length > 2e6) continue;
      const ext = t.includes("svg")
        ? "svg"
        : t.includes("jpeg")
          ? "jpg"
          : t.includes("webp")
            ? "webp"
            : "png";
      return { buf, ext, i };
    } catch {
      /* esta URL falló: se prueba la siguiente */
    }
  }
  return null;
}
for (const a of apps) {
  const s = slug(a.name),
    ruta = viejo.logos[s],
    info = viejo.logoInfo[s];
  if (!ALL && ruta && (await existe(ruta))) {
    meta.logos[s] = ruta;
    let inf = info || { h: sha(await fs.readFile(ruta)), t: AHORA, i: 0 };
    if (info && !SIN_RED && Date.now() - Date.parse(info.t) > DIAS_LOGO * 864e5) {
      /* solo se aceptan fuentes IGUALES o MEJORES que la que se usó (info.i): un fallo de red no cambia el logo por el avatar */
      const n = await bajarLogo(a, info.i);
      if (n) {
        const h = sha(n.buf);
        if (h !== info.h) {
          const nueva = `logos/${s}.${n.ext}`;
          await fs.writeFile(nueva, n.buf);
          if (ruta !== nueva && ruta.startsWith(`logos/${s}.`)) await fs.rm(ruta, { force: true });
          meta.logos[s] = nueva;
          informe.cambios.push(`${a.name}: logo actualizado`);
        }
        inf = { h, t: AHORA, i: n.i };
      }
    }
    meta.logoInfo[s] = inf;
    continue;
  }
  const n = SIN_RED ? null : await bajarLogo(a);
  if (n) {
    const nueva = `logos/${s}.${n.ext}`;
    await fs.writeFile(nueva, n.buf);
    if (ruta && ruta !== nueva && ruta.startsWith(`logos/${s}.`))
      await fs.rm(ruta, { force: true });
    meta.logos[s] = nueva;
    meta.logoInfo[s] = { h: sha(n.buf), t: AHORA, i: n.i };
  } else if (!SIN_RED) console.warn("Sin logo (se mostrará la inicial):", a.name);
}

/* ---------- logos de letras (mismo dibujo que tools/logos-letras.py): para toda app que no tenga logo ---------- */
const PXF = {
  A: "010101111101101",
  B: "110101110101110",
  C: "011100100100011",
  D: "110101101101110",
  E: "111100110100111",
  F: "111100110100100",
  G: "011100101101011",
  H: "101101111101101",
  I: "111010010010111",
  J: "001001001101010",
  K: "101101110101101",
  L: "100100100100111",
  M: "101111111101101",
  N: "110101101101101",
  O: "010101101101010",
  P: "110101110100100",
  Q: "010101101110011",
  R: "110101110101101",
  S: "011100010001110",
  T: "111010010010010",
  U: "101101101101111",
  V: "101101101101010",
  W: "101101111111101",
  X: "101101010101101",
  Y: "101101010010010",
  Z: "111001010100111",
};
const hls = (h, l, s) => {
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s,
    p = 2 * l - q,
    f = (t) => {
      t = (t + 1) % 1;
      return t < 1 / 6
        ? p + (q - p) * 6 * t
        : t < 0.5
          ? q
          : t < 2 / 3
            ? p + (q - p) * (2 / 3 - t) * 6
            : p;
    };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
};
const hexc = (h, s, l) =>
  "#" +
  hls(h, l, s)
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, "0")
    )
    .join("");
function letterSVG(name) {
  const hue =
      (parseInt(crypto.createHash("md5").update(name).digest("hex").slice(0, 4), 16) % 360) / 360,
    bg = hexc(hue, 0.55, 0.62),
    dk = hexc(hue, 0.5, 0.36);
  const words = (name.match(/[A-Za-z0-9]+/g) || [])
    .flatMap((w) => w.replace(/([a-z0-9])(?=[A-Z])/g, "$1 ").split(" "))
    .filter(Boolean);
  const L = words.map((w) => (w.replace(/[^A-Za-z]/g, "")[0] || "").toUpperCase()).filter(Boolean);
  const t =
    L.length >= 2 ? L[0] + L[1] : (name.replace(/[^A-Za-z]/g, "").toUpperCase() + "X").slice(0, 2);
  const on = new Set();
  [...t].forEach((ch, i) => {
    const r = PXF[ch] || PXF.X;
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 3; x++) if (r[y * 3 + x] === "1") on.add(3 + i * 4 + x + "," + (4 + y));
  });
  let tx = "",
    sh = "";
  on.forEach((k) => {
    const [x, y] = k.split(",").map(Number);
    tx += `M${x} ${y}h1v1h-1z`;
    if (!on.has(x + "," + (y + 1))) sh += `M${x} ${y + 1}h1v1h-1z`;
  });
  const rect = (cells) => cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("");
  const tile = [];
  for (let x = 1; x < 12; x++) tile.push([x, 0]);
  for (let x = 1; x < 12; x++) tile.push([x, 12]);
  for (let y = 1; y < 12; y++) for (let x = 0; x < 13; x++) tile.push([x, y]);
  const hl = [];
  for (let x = 1; x < 12; x++) hl.push([x, 0]);
  hl.push([0, 1]);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 13 13" shape-rendering="crispEdges"><path fill="${bg}" d="${rect(tile)}"/><path fill="#fff" fill-opacity=".22" d="${rect(hl)}"/><path fill="${dk}" d="${sh}"/><path fill="#ffffff" d="${tx}"/></svg>`;
}
{
  let n = 0;
  for (const c of J.categories)
    for (const a of c.apps) {
      const s = slug(a.name),
        f = `logos/${s}.svg`;
      if (meta.logos[s]) continue;
      try {
        await fs.access(f);
      } catch {
        await fs.writeFile(f, letterSVG(a.name));
        n++;
      }
    }
  if (n) console.log("Logos de letras creados:", n);
}
/* ---------- 3) escritura: solo si hay algo que guardar, y siempre en archivo temporal + renombrar ---------- */
if (appsCambiado)
  await escribir("apps.json", JSON.stringify(J, null, 1)); /* mismo formato que ya tenía */
if (enCambiado) await escribir("data/en.json", JSON.stringify(en));
meta.repos = ordenar(meta.repos);
meta.upd = ordenar(meta.upd);
meta.pendientes = ordenar(meta.pendientes);
const firma = (m) => JSON.stringify([m.logos, m.repos, m.upd, m.logoInfo, m.pendientes]);
/* si lo único que cambió es la hora, no se reescribe (así la Action no hace un commit vacío cada día) */
if (firma(meta) !== firma(viejo) || !(await existe("data/meta.json")))
  await escribir("data/meta.json", JSON.stringify(meta));

if (FONTS)
  try {
    await fs.writeFile(
      "vendor/qrcode.min.js",
      Buffer.from(
        await (
          await get("https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js")
        ).arrayBuffer()
      )
    );
  } catch (e) {
    console.warn("QR:", e.message);
  }
if (FONTS)
  try {
    // fuentes locales + quita el enlace a Google Fonts del index
    let css = await (
      await get(
        "https://fonts.googleapis.com/css2?family=Jersey+10&family=Pixelify+Sans:wght@400..700&display=swap",
        { headers: { "User-Agent": "Mozilla/5.0 Chrome/124 Safari/537.36" } }
      )
    ).text();
    let n = 0;
    for (const u of new Set(css.match(/https:\/\/fonts\.gstatic\.com[^)]+/g) || [])) {
      const f = `f${n++}.woff2`;
      await fs.writeFile("fonts/" + f, Buffer.from(await (await get(u)).arrayBuffer()));
      css = css.split(u).join(f);
    }
    await fs.writeFile("fonts/fonts.css", css);
    let h = await fs.readFile("index.html", "utf8");
    h = h.replace(
      /<!-- fonts:start -->[\s\S]*?<!-- fonts:end -->/,
      '<!-- fonts:start -->\n<link rel="stylesheet" href="fonts/fonts.css">\n<!-- fonts:end -->'
    );
    await fs.writeFile("index.html", h);
  } catch (e) {
    console.warn("Fuentes:", e.message);
  }

/* ---------- informe ---------- */
/** Archivos .js de una carpeta (para avisar dónde sigue escrito un nombre viejo). */
async function archivosJs(dir) {
  const salida = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = dir + "/" + e.name;
    if (e.isDirectory()) salida.push(...(await archivosJs(p)));
    else if (p.endsWith(".js")) salida.push(p);
  }
  return salida;
}
if (renombradas.length) {
  const archivos = await archivosJs("js").catch(() => []);
  for (const { anterior } of renombradas) {
    const usos = [];
    for (const p of archivos) {
      const t = await fs.readFile(p, "utf8");
      if (t.includes(`"${anterior}"`) || t.includes(`'${anterior}'`)) usos.push(p);
    }
    if (usos.length)
      informe.avisos.push(
        `El nombre viejo «${anterior}» sigue escrito en ${usos.join(", ")}: actualízalo allí.`
      );
  }
}
const lista = (t, xs) => (xs.length ? `\n**${t}**\n` + xs.map((x) => "- " + x).join("\n") : "");
const md = [
  `### Sincronización de datos (${AHORA.slice(0, 16).replace("T", " ")} UTC)`,
  `Apps: ${apps.length} · consultadas: ${intentos} · con datos nuevos: ${exitos} · sin respuesta (se conservan los anteriores): ${fallidas}`,
  `Apps con versión conocida: ${Object.keys(meta.upd).length} · logos: ${Object.keys(meta.logos).length}`,
  lista("Cambios", informe.cambios) || "Sin cambios en nombres, enlaces, versiones ni logos.",
  lista("Avisos", informe.avisos),
].join("\n");
console.log(md);
if (process.env.GITHUB_STEP_SUMMARY)
  await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, md + "\n");
