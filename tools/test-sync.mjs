// Prueba de tools/sync.mjs con un GitHub / Codeberg / F-Droid FALSOS (no usa internet):  node tools/test-sync.mjs
// Cubre: versión y fecha, renombre de repo, nombre elegido a mano, F-Droid sin fecha, repo borrado, solo prerelease,
// caída total, límite de la API, recuperación y cambio de logo.
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const dias = (n) => new Date(Date.now() - n * 864e5).toISOString();
const png = (n) => Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), Buffer.alloc(200, n)]);

/* ---------- servidor falso ---------- */
const modo = { caido: false, limite: false, fdroid: "1.0.0", logo: 1 };
const rel = (tag, d, extra = {}) => ({
  tag_name: tag,
  name: tag,
  published_at: d,
  draft: false,
  prerelease: false,
  ...extra,
});
const repos = {
  "komi-store/komi-store": {
    full_name: "komi-store/komi-store",
    name: "komi-store",
    stargazers_count: 100,
    pushed_at: dias(1),
    archived: false,
  },
  "acme/new-tool": {
    full_name: "acme/new-tool",
    name: "new-tool",
    stargazers_count: 5,
    pushed_at: dias(2),
    archived: false,
  },
  "droid/droid-client": {
    full_name: "droid/droid-client",
    name: "droid-client",
    stargazers_count: 7,
    pushed_at: dias(2),
    archived: false,
  },
  "beta/only-pre": {
    full_name: "beta/only-pre",
    name: "only-pre",
    stargazers_count: 1,
    pushed_at: dias(2),
    archived: false,
  },
};
const releases = {
  "komi-store/komi-store": () => [
    rel("v2.0.0", dias(3)),
    rel("v1.9", dias(40)),
    rel("v3-beta", dias(1), { prerelease: true }),
    rel("v9", dias(0), { draft: true }),
  ],
  "acme/new-tool": () => [rel("1.0", dias(60))],
  "droid/droid-client": () => [rel("5.0", dias(100))],
  "beta/only-pre": () => [rel("0.1-beta", dias(1), { prerelease: true })],
};
/* las fechas se calculan UNA vez: si cambiaran en cada petición, meta.json cambiaría solo por eso */
const fijas = {};
const fijo = (k) => (fijas[k] ||= (releases[k] || (() => []))());
const servidor = http.createServer((rq, rs) => {
  const u = new URL(rq.url, "http://x"),
    p = u.pathname;
  const ok = (o) => (
    rs.writeHead(200, { "content-type": "application/json" }),
    rs.end(JSON.stringify(o))
  );
  const no = (c, h = {}) => (rs.writeHead(c, h), rs.end("{}"));
  if (p.startsWith("/logo/")) {
    rs.writeHead(200, { "content-type": "image/png" });
    return rs.end(png(p.endsWith("komi") ? modo.logo : 9));
  }
  if (modo.caido) return no(503);
  if (p.startsWith("/gh/") && modo.limite) return no(403, { "x-ratelimit-remaining": "0" });
  let m;
  if (p === "/gh/repos/acme/old-tool") return no(301, { location: "/gh/repositories/1" });
  if (p === "/gh/repositories/1") return ok(repos["acme/new-tool"]);
  if (p === "/gh/repos/Droid-ify/client") return no(301, { location: "/gh/repositories/2" });
  if (p === "/gh/repositories/2") return ok(repos["droid/droid-client"]);
  if (p === "/gh/repos/ghost/gone") return no(404);
  if ((m = p.match(/^\/gh\/repos\/([^/]+\/[^/]+)\/releases$/))) return ok(fijo(m[1]));
  if ((m = p.match(/^\/gh\/repos\/([^/]+\/[^/]+)$/)) && repos[m[1]]) return ok(repos[m[1]]);
  if (p === "/cb/repos/comaps/comaps") return ok({ full_name: "comaps/comaps", name: "comaps" });
  if (p === "/cb/repos/comaps/comaps/releases") return ok((fijas.cb ||= [rel("v2026.1", dias(5))]));
  if (p === "/fd/packages/com.termux")
    return ok({
      packageName: "com.termux",
      suggestedVersionCode: 2,
      packages: [
        { versionName: modo.fdroid, versionCode: 2 },
        { versionName: "0.0.1", versionCode: 1 },
      ],
    });
  no(404);
});
await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
const URL0 = "http://127.0.0.1:" + servidor.address().port;

/* ---------- proyecto de prueba ---------- */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kixki-sync-"));
fs.mkdirSync(path.join(dir, "data"));
fs.mkdirSync(path.join(dir, "js"));
const app = (name, link, extra = {}) => ({
  name,
  tag: "t",
  desc: "d",
  links: [["GitHub", link]],
  ...extra,
});
const catalogo = {
  categories: [
    {
      id: "tiendas",
      e: "x",
      t: "T",
      s: "s",
      apps: [
        app("Komi Store", "https://github.com/komi-store/komi-store", {
          logo: [URL0 + "/logo/komi"],
        }),
        app("Old Tool", "https://github.com/acme/old-tool"),
        app("Droid-ify", "https://github.com/Droid-ify/client"),
        app("Termux", "https://f-droid.org/packages/com.termux"),
        app("CoMaps", "https://codeberg.org/comaps/comaps"),
        app("Gone", "https://github.com/ghost/gone"),
        app("Only Pre", "https://github.com/beta/only-pre"),
        app("Sin Fuente", "https://example.org/", { updated: "2026-12-10" }),
      ],
    },
  ],
};
fs.writeFileSync(path.join(dir, "apps.json"), JSON.stringify(catalogo, null, 1));
fs.writeFileSync(
  path.join(dir, "data/en.json"),
  JSON.stringify({ "Old Tool": { tag: "t", desc: "en" } })
);
fs.writeFileSync(path.join(dir, "js/packs.js"), 'const x = ["Old Tool"];');

/* spawn ASYNC: el servidor falso vive en este mismo proceso y debe seguir contestando mientras corre sync.mjs */
const sync = (...args) =>
  new Promise((res, rej) => {
    const p = spawn("node", [path.join(aqui, "sync.mjs"), ...args], {
      cwd: dir,
      env: {
        ...process.env,
        KIXKI_API_GITHUB: URL0 + "/gh",
        KIXKI_API_CODEBERG: URL0 + "/cb",
        KIXKI_API_FDROID: URL0 + "/fd",
        KIXKI_RAW: URL0 + "/raw",
        KIXKI_WEB: URL0 + "/web",
        KIXKI_ESPERA: "1",
        GITHUB_STEP_SUMMARY: "",
      },
    });
    let out = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => {
      if (code !== 0) return rej(new Error("sync debe terminar bien:\n" + out));
      res({ out, meta: JSON.parse(fs.readFileSync(path.join(dir, "data/meta.json"), "utf8")) });
    });
  });
const leer = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
const nombres = () => leer("apps.json").categories[0].apps.map((a) => a.name);
let n = 0;
const paso = (t) => console.log(`✔ ${++n}. ${t}`);

/* 1) primera pasada */
let r = await sync();
const d1 = r.meta.upd;
assert.equal(d1["komi-store"].v, "v2.0.0", "ignora prerelease y borradores");
assert.equal(d1["komi-store"].d.slice(0, 10), dias(3).slice(0, 10));
assert.equal(r.meta.repos["komi-store/komi-store"].s, 100);
paso("versión estable más reciente y estrellas");
assert.equal(d1["only-pre"], undefined, "solo prerelease: sin etiqueta");
paso("un repo con solo prereleases no genera etiqueta");
assert.deepEqual(d1["termux"], { v: "1.0.0", d: null, src: "fdroid" });
paso("F-Droid: primera vez solo guarda el punto de partida (sin fecha)");
assert.equal(d1["comaps"].v, "v2026.1");
paso("Codeberg");
assert.ok(r.meta.pendientes["gone"], "repo borrado queda pendiente");
assert.match(r.out, /no se encontró github:ghost\/gone/);
paso("repo borrado: aviso y no se rompe nada");
const a1 = leer("apps.json").categories[0].apps;
assert.ok(
  a1.find((a) => a.name === "New Tool"),
  "renombrada por seguir el nombre del repo"
);
assert.deepEqual(a1.find((a) => a.name === "New Tool").old, ["Old Tool"]);
assert.equal(a1.find((a) => a.name === "New Tool").links[0][1], "https://github.com/acme/new-tool");
assert.ok(
  leer("data/en.json")["New Tool"] && !leer("data/en.json")["Old Tool"],
  "en.json migra su clave"
);
assert.match(r.out, /sigue escrito en js\/packs\.js/);
assert.equal(d1["new-tool"].v, "1.0");
paso('repo renombrado: enlace, nombre, "old", en.json y aviso de referencias');
const dr = a1.find((a) => a.name === "Droid-ify");
assert.equal(dr.links[0][1], "https://github.com/droid/droid-client");
assert.match(r.out, /Droid-ify: el repo cambió de nombre a «droid-client»/);
paso("nombre elegido a mano (Droid-ify) NO se pisa: solo cambia el enlace y avisa");
assert.ok(fs.existsSync(path.join(dir, "logos/komi-store.png")) && r.meta.logoInfo["komi-store"].h);
paso("logo descargado y registrado");

/* 2) cambia F-Droid y el logo; ya pasaron 40 días desde la última revisión del logo */
modo.fdroid = "1.1.0";
modo.logo = 2;
const m2 = leer("data/meta.json");
m2.logoInfo["komi-store"].t = dias(40);
fs.writeFileSync(path.join(dir, "data/meta.json"), JSON.stringify(m2));
const antes = fs.readFileSync(path.join(dir, "logos/komi-store.png"));
r = await sync();
assert.equal(r.meta.upd["termux"].v, "1.1.0");
assert.ok(Date.now() - Date.parse(r.meta.upd["termux"].d) < 6e4, "fecha = hoy");
paso("F-Droid: al cambiar la versión se anota el día");
assert.notDeepEqual(fs.readFileSync(path.join(dir, "logos/komi-store.png")), antes);
assert.match(r.out, /Komi Store: logo actualizado/);
paso("el logo cambió en el origen y se refrescó");

/* 3) caída total: nada se pierde */
modo.caido = true;
const antes3 = leer("data/meta.json");
r = await sync();
assert.deepEqual(r.meta.upd, antes3.upd);
assert.deepEqual(r.meta.repos, antes3.repos);
assert.ok(r.meta.pendientes["komi-store"], "queda marcada como pendiente");
assert.match(r.out, /NINGUNA fuente respondió/);
paso("caída total: se conservan versiones, fechas y estrellas");

/* 4) límite de la API de GitHub */
modo.caido = false;
modo.limite = true;
r = await sync();
assert.deepEqual(r.meta.upd["komi-store"], antes3.upd["komi-store"]);
assert.match(r.out, /límite de la API/);
paso("límite de GitHub: se conservan los datos y se avisa");

/* 5) recuperación */
modo.limite = false;
r = await sync();
assert.equal(r.meta.pendientes["komi-store"], undefined);
assert.equal(r.meta.upd["komi-store"].v, "v2.0.0");
paso("al volver la fuente, desaparece lo pendiente");

/* 6) sin cambios no se reescribe meta.json (evita commits vacíos) */
const t0 = fs.readFileSync(path.join(dir, "data/meta.json"), "utf8");
r = await sync();
assert.equal(fs.readFileSync(path.join(dir, "data/meta.json"), "utf8"), t0);
paso("sin cambios reales, meta.json queda idéntico (sin commits vacíos)");

servidor.close();
fs.rmSync(dir, { recursive: true, force: true });
console.log(`\nTodo bien: ${n} comprobaciones.`);
