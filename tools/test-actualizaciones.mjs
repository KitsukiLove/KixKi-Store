/* Prueba de la etiqueta «Nueva actualización».  node tools/test-actualizaciones.mjs [movil] [--capturas carpeta]
   Trabaja sobre una COPIA temporal de la página con fechas inventadas; no toca tus archivos. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { open, sleep } from "./_harness.mjs";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2),
  mobile = args.includes("movil"),
  capt = args.includes("--capturas") ? args[args.indexOf("--capturas") + 1] : "";
let ok = 0,
  bad = 0;
const check = (c, m, x = "") => {
  c ? ok++ : bad++;
  console.log((c ? "  ✓ " : "  ✗ ") + m + (x ? "  " + x : ""));
};
const dias = (n) => new Date(Date.now() - n * 864e5).toISOString();
const slug = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* copia de la página con datos de prueba */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kixki-upd-"));
fs.cpSync(raiz, dir, {
  recursive: true,
  filter: (f) => !/[\\/](node_modules|docs|\.git)([\\/]|$)/.test(f),
});
const meta = JSON.parse(fs.readFileSync(path.join(dir, "data/meta.json"), "utf8"));
meta.upd = {
  [slug("Komi Store")]: { v: "v2.0.0", d: dias(3), src: "github" } /* sí */,
  [slug("F-Droid")]: { v: "1.0", d: dias(20), src: "github" } /* viejo: no */,
  [slug("Droid-ify")]: { v: "5.0", d: dias(13.5), src: "github" } /* justo dentro: sí */,
  [slug("Termux")]: { v: "9", d: dias(-10), src: "github" } /* fecha futura: no */,
  [slug("Aurora Store")]: { v: "4.0", d: dias(0), src: "github" } /* con «Nueva»: no se repite */,
  [slug("Shizuku")]: { v: "1.0", d: null, src: "fdroid" } /* sin fecha: no */,
};
fs.writeFileSync(path.join(dir, "data/meta.json"), JSON.stringify(meta));
const cat = JSON.parse(fs.readFileSync(path.join(dir, "apps.json"), "utf8"));
for (const c of cat.categories)
  for (const a of c.apps) {
    if (a.name === "Obtainium") a.updated = dias(1).slice(0, 10); /* fecha manual: sí */
    if (a.name === "Aurora Store") a.added = dias(0).slice(0, 10);
  }
fs.writeFileSync(path.join(dir, "apps.json"), JSON.stringify(cat, null, 1));
/* Komi Store: el último commit es de hace 150 días pero su release es de hace 3: la tarjeta debe mostrar la release */
const komi = cat.categories.flatMap((c) => c.apps).find((a) => a.name === "Komi Store");
const rk = komi.links.map((l) => l[1].match(/github\.com\/([^/]+)\/([^/?#]+)/)).find(Boolean);
meta.repos[rk[1] + "/" + rk[2]] = { s: 1500, p: dias(150), a: false };
fs.writeFileSync(path.join(dir, "data/meta.json"), JSON.stringify(meta));

const t = await open({ mobile, dir, init: `localStorage.setItem("kixki-fav",'["Komi Store"]');` });
const ev = (f, a) => t.pg.evaluate(f, a);
await sleep(1500);
const marcas = () =>
  ev(() => {
    const o = {};
    document.querySelectorAll("#app .cat:not(#favs):not(#news):not(#packs) .app").forEach((a) => {
      o[a.querySelector("h3").textContent] = {
        upd: a.querySelectorAll(".upd").length,
        nueva: a.querySelectorAll(".new").length,
        titulo: (a.querySelector(".upd") || {}).title || "",
      };
    });
    return o;
  });
let m = await marcas();
check(m["Komi Store"].upd === 1, "release de hace 3 días → etiqueta");
check(
  /Versión v2\.0\.0 · publicada hace 3 días/.test(m["Komi Store"].titulo),
  "el texto de ayuda trae versión y antigüedad",
  m["Komi Store"].titulo
);
check(m["F-Droid"].upd === 0, "release de hace 20 días → sin etiqueta (ya caducó)");
check(m["Droid-ify"].upd === 1, "hace 13,5 días → todavía se muestra");
check(m["Termux"].upd === 0, "fecha futura → se ignora");
check(m["Shizuku"].upd === 0, "versión sin fecha (F-Droid, punto de partida) → sin etiqueta");
check(
  m["Obtainium"].upd === 1 && /Actualizada ayer/.test(m["Obtainium"].titulo),
  'fecha manual "updated" de apps.json funciona',
  m["Obtainium"].titulo
);
check(
  m["Aurora Store"].nueva === 1 && m["Aurora Store"].upd === 0,
  "app recién añadida: solo «Nueva», no las dos"
);
check(
  (await ev(() => document.querySelectorAll("#app .upd").length)) >= 3,
  "las copias en «Favoritas» también la llevan",
  await ev(() => (document.querySelector("#favs .upd") ? "sí" : "no"))
);
check(
  await ev(() => !!document.querySelector("#favs .upd")),
  "tarjeta de Komi Store dentro de Favoritas con etiqueta"
);

const gh = await ev(() => {
  const a = [...document.querySelectorAll("#app .app")].find(
    (x) => x.querySelector("h3").textContent === "Komi Store"
  );
  return (a.querySelector(".gh") || {}).textContent || "";
});
check(
  /Última versión v2\.0\.0 \(hace 3 días\)/.test(gh) && !/hace 5 meses/.test(gh),
  "la línea ★ muestra la fecha de la release, no la del último commit",
  gh
);

/* inglés */
await ev(() => KXI.set("en"));
await sleep(800);
const en = await ev(() => {
  const u = [...document.querySelectorAll(".upd")].find(
    (x) => x.closest(".app").querySelector("h3").textContent === "Komi Store"
  );
  return { txt: u.textContent, title: u.title };
});
check(
  en.txt === "New update" && /^Version v2\.0\.0 · released 3 days ago$/.test(en.title),
  "en inglés: texto y ayuda traducidos",
  JSON.stringify(en)
);
await ev(() => KXI.set("es"));
await sleep(500);

/* si falta meta.json (fuente caída) la página no se rompe */
check(t.errs.length === 0, "sin errores en la consola", t.errs.join(" | ").slice(0, 200));

if (capt) {
  fs.mkdirSync(capt, { recursive: true });
  const ir = async (nombre, js) => {
    await ev(js);
    await sleep(900);
    const el = await t.pg.$('.app:has(h3:text-is("Komi Store"))');
    await el.scrollIntoViewIfNeeded();
    await t.pg.screenshot({ path: path.join(capt, nombre + (mobile ? "-movil" : "") + ".png") });
  };
  await ev(() => document.querySelector('.di[data-id="tiendas"], a[href="#tiendas"]')?.click());
  await sleep(800);
  await ir("pixel-claro", () => {
    document.documentElement.setAttribute("data-theme", "light");
  });
  await ir("pixel-oscuro", () => {
    document.documentElement.setAttribute("data-theme", "dark");
  });
  await ir("xp-claro", () => {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.setAttribute("data-style", "xp");
  });
}
await t.close();
fs.rmSync(dir, { recursive: true, force: true });
console.log(`\n${ok} bien, ${bad} mal`);
process.exit(bad ? 1 : 0);
