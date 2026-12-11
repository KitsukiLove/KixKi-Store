// Node 18+. Lectores de «última versión» de cada fuente. Los usa tools/sync.mjs (la página NUNCA los llama).
// Cada lector devuelve un objeto con:
//   version: { v, d }  -> última versión ESTABLE y su fecha (d = null si la fuente no da fecha, p. ej. F-Droid)
//            null      -> la fuente respondió pero no tiene versiones estables
//            undefined -> no se pudo consultar (el llamador conserva lo anterior)
// Si la red falla, lanzan un Error: con .status (404, 403…) o con .limite = true si se agotó el límite de la API.

/* Las URLs base se pueden cambiar con variables de entorno: así tools/test-sync.mjs usa un servidor falso. */
export const BASE = {
  github: process.env.KIXKI_API_GITHUB || "https://api.github.com",
  codeberg: process.env.KIXKI_API_CODEBERG || "https://codeberg.org/api/v1",
  fdroid: process.env.KIXKI_API_FDROID || "https://f-droid.org/api/v1",
  raw: process.env.KIXKI_RAW || "https://raw.githubusercontent.com",
  web: process.env.KIXKI_WEB || "https://github.com",
};

export const slug = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** «komi-store» -> «Komi Store». Si el nombre ya trae mayúsculas se deja tal cual (Droid-ify, GifWidgets). */
export const bonito = (n) =>
  n !== n.toLowerCase() || !/[-_]/.test(n)
    ? n
    : n
        .split(/[-_]+/)
        .filter(Boolean)
        .map((p) => p[0].toUpperCase() + p.slice(1))
        .join(" ");

const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

/** Cliente HTTP con tiempo máximo, reintentos (solo red y 5xx) y detección del límite de GitHub. */
export function crearCliente({
  token = "",
  intentos = 3,
  espera = Number(process.env.KIXKI_ESPERA ?? 1000) /* ms; las pruebas lo bajan a 1 */,
  tiempo = 15000,
} = {}) {
  const estado = { limite: false };
  async function get(url) {
    const esGithub = url.startsWith(BASE.github);
    if (esGithub && estado.limite)
      throw Object.assign(new Error("límite de la API"), { limite: true });
    const cabeceras = { "User-Agent": "kixki-sync", Accept: "application/vnd.github+json" };
    if (token && esGithub) cabeceras.Authorization = "Bearer " + token;
    let ultimo;
    for (let i = 0; i < intentos; i++) {
      try {
        const r = await fetch(url, { headers: cabeceras, signal: AbortSignal.timeout(tiempo) });
        if (
          esGithub &&
          (r.status === 403 || r.status === 429) &&
          (r.headers.get("x-ratelimit-remaining") === "0" || r.headers.has("retry-after"))
        ) {
          estado.limite = true;
          throw Object.assign(new Error("límite de la API (" + r.status + ")"), { limite: true });
        }
        if (r.status >= 500) throw new Error("error del servidor " + r.status);
        if (!r.ok) throw Object.assign(new Error(r.status + " " + url), { status: r.status });
        return r;
      } catch (e) {
        ultimo = e;
        if (e.limite || e.status) throw e; /* esto no se arregla reintentando */
        if (i < intentos - 1) await pausa(espera * 2 ** i);
      }
    }
    throw ultimo;
  }
  return { get, estado };
}

const json = async (get, url) => (await get(url)).json();
const masReciente = (lista) =>
  (Array.isArray(lista) ? lista : [])
    .filter((x) => x && !x.draft && !x.prerelease && Number.isFinite(Date.parse(x.published_at)))
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))[0];

export const lectores = {
  /** GitHub: datos del repo (estrellas, archivado, si se renombró) + última release estable. */
  async github(ruta, get) {
    const r = await json(
      get,
      `${BASE.github}/repos/${ruta}`
    ); /* si el repo se renombró, GitHub redirige y full_name viene nuevo */
    const completo = r.full_name || ruta;
    const salida = {
      completo,
      nombre: r.name || completo.split("/")[1],
      repo: { s: r.stargazers_count, p: r.pushed_at, a: !!r.archived },
      version: undefined,
    };
    try {
      const rel = masReciente(
        await json(get, `${BASE.github}/repos/${completo}/releases?per_page=20`)
      );
      salida.version = rel
        ? { v: String(rel.tag_name || rel.name || ""), d: rel.published_at }
        : null;
    } catch (e) {
      if (e.limite) throw e; /* sin releases no se rompe nada: se conserva lo anterior */
    }
    return salida;
  },
  /** Codeberg (y cualquier Forgejo/Gitea): misma idea con su API. */
  async codeberg(ruta, get) {
    const r = await json(get, `${BASE.codeberg}/repos/${ruta}`);
    const rel = masReciente(await json(get, `${BASE.codeberg}/repos/${ruta}/releases?limit=20`));
    return {
      completo: r.full_name || ruta,
      nombre: r.name || ruta.split("/")[1],
      version: rel ? { v: String(rel.tag_name || rel.name || ""), d: rel.published_at } : null,
    };
  },
  /** F-Droid: da la versión sugerida pero no la fecha; sync.mjs anota el día en que la ve cambiar. */
  async fdroid(paquete, get) {
    const j = await json(get, `${BASE.fdroid}/packages/${paquete}`);
    const lista = Array.isArray(j.packages) ? j.packages : [];
    const p = lista.find((x) => x.versionCode === j.suggestedVersionCode) || lista[0];
    return { version: p && p.versionName ? { v: String(p.versionName), d: null } : undefined };
  },
};

/** Repo de GitHub a partir de un enlace (github.com/o/r o ?repo=o/r). Devuelve "o/r" o null. */
export function repoDeEnlace(u) {
  const m =
    u.match(/^https:\/\/github\.com\/([^\/]+)\/([^\/?#]+)/) ||
    u.match(/[?&]repo=([^\/&]+)\/([^&]+)/);
  return m ? m[1] + "/" + m[2].replace(/\.git$/, "") : null;
}

/**
 * De dónde sale la versión de una app. Orden:
 *   1) "src" en apps.json: "github:dueño/repo" · "codeberg:dueño/repo" · "fdroid:com.paquete" · false (sin seguimiento)
 *   2) automático desde sus enlaces: GitHub, luego Codeberg, luego F-Droid.
 * Devuelve { tipo, id } o null.
 */
export function fuenteDe(a) {
  if (a.src === false) return null;
  if (typeof a.src === "string") {
    const m = a.src.match(/^(github|codeberg|fdroid):(.+)$/);
    if (m) return { tipo: m[1], id: m[2].trim() };
  }
  const urls = (a.links || []).map((l) => l[1]);
  for (const u of urls) {
    const r = repoDeEnlace(u);
    if (r) return { tipo: "github", id: r };
  }
  for (const u of urls) {
    const m = u.match(/^https:\/\/codeberg\.org\/([^\/]+)\/([^\/?#]+)/);
    if (m) return { tipo: "codeberg", id: m[1] + "/" + m[2].replace(/\.git$/, "") };
  }
  for (const u of urls) {
    const m = u.match(
      /^https:\/\/f-droid\.org\/(?:[a-z]{2}(?:-[A-Z]{2})?\/)?packages\/([A-Za-z0-9._]+)/
    );
    if (m) return { tipo: "fdroid", id: m[1] };
  }
  return null;
}
