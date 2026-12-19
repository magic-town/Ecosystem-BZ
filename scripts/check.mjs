// Pruebas del sitio con Chrome headless vía CDP (Node 22, sin dependencias).
// Uso: node scripts/check.mjs [url] [--reduced] [-v]
// Sin url prueba todas las páginas construidas; con url, solo esa (HOME o Catálogos según la ruta).
// Requiere Google Chrome instalado y el sitio servido (p. ej. python3 -m http.server 8000).
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const arg = process.argv.slice(2).find((a) => !a.startsWith("-"));
const origin = "http://127.0.0.1:8000";
// El servidor local de Python no aplica cleanUrls: las páginas se piden con .html
const pages = arg ? [arg] : [`${origin}/`, `${origin}/catalogos.html`];
const reduced = process.argv.includes("--reduced");
const profile = mkdtempSync(join(tmpdir(), "bz-check-"));
const port = 9300 + Math.floor(Math.random() * 500);

const chrome = spawn("google-chrome", [
  "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
  "--autoplay-policy=no-user-gesture-required",
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  ...(reduced ? ["--force-prefers-reduced-motion"] : []),
  "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch {}
}
if (!wsUrl) { console.error("No se pudo conectar a Chrome"); chrome.kill(); process.exit(2); }

const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
const errors = [];
const failed = [];
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
  if (msg.method === "Runtime.exceptionThrown") errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
  if (msg.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(msg.params.type))
    errors.push(`${msg.params.type}: ` + msg.params.args.map((a) => a.value ?? a.description).join(" "));
  if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") errors.push("log: " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
  if (msg.method === "Network.responseReceived" && msg.params.response.status >= 400) failed.push(`${msg.params.response.status} ${msg.params.response.url}`);
  if (msg.method === "Network.loadingFailed" && !msg.params.canceled) failed.push(`FAILED ${msg.params.errorText} ${msg.params.requestId}`);
});
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expr) => {
  const res = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (res.result?.exceptionDetails) throw new Error(res.result.exceptionDetails.exception?.description);
  return res.result?.result?.value;
};

const results = [];
let url;
const check = (name, ok, detail = "") => results.push({ url, name, ok: !!ok, detail });

await send("Runtime.enable"); await send("Log.enable"); await send("Network.enable"); await send("Page.enable");

async function load(width, height = 900) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  await send("Page.navigate", { url });
  await sleep(3500);
}

// ================= HOME =================
async function homeChecks() {
  await load(1440);

  const videos = await evaluate(`[...document.querySelectorAll("video")].map(v => ({paused: v.paused, muted: v.muted, loop: v.loop, t: v.currentTime, ready: v.readyState}))`);
  if (reduced) {
    check("videos en pausa (movimiento reducido)", videos.every((v) => v.paused), JSON.stringify(videos));
  } else {
    check("videos reproduciéndose, mudos y en loop", videos.length === 2 && videos.every((v) => !v.paused && v.muted && v.loop), JSON.stringify(videos));
  }

  // Muestras durante 3.5 s (más que la pausa de 2.4 s con la frase completa)
  const samples = [];
  for (let i = 0; i < 12; i++) {
    samples.push(await evaluate(`document.querySelector(".typewriter__text").textContent`));
    await sleep(300);
  }
  const distinct = [...new Set(samples)];
  if (reduced) check("texto dinámico fijo en el primer slogan", distinct.length === 1 && distinct[0] === "Renueva tu imagen, estrena felicidad.", JSON.stringify(distinct));
  else check("texto dinámico cambia", distinct.length > 1, JSON.stringify(distinct.slice(0, 4)));

  // Recorrer varios slogans
  if (!reduced) {
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      const t = await evaluate(`document.querySelector(".typewriter__text").textContent`);
      if (t.endsWith(".")) seen.add(t);
      await sleep(500);
    }
    check("texto dinámico completa varios slogans", seen.size >= 2, [...seen].join(" | "));
  }

  await evaluate(`document.querySelector(".brands").scrollIntoView({block: "center"})`);
  await sleep(500);
  const m1 = await evaluate(`getComputedStyle(document.querySelector(".marquee__track")).transform`);
  await sleep(1200);
  const m2 = await evaluate(`getComputedStyle(document.querySelector(".marquee__track")).transform`);
  const dx = (m) => (m === "none" ? 0 : Number(m.split(",")[4]));
  if (reduced) check("marquesina detenida", m1 === m2, `${m1} / ${m2}`);
  else check("marquesina avanza de derecha a izquierda", dx(m2) < dx(m1), `${dx(m1)} → ${dx(m2)}`);

  const imgs = await evaluate(`[...document.querySelectorAll("img")].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)`);
  check("todas las imágenes cargan", imgs.length === 0, imgs.join(", "));

  const reveal = await evaluate(`[...document.querySelectorAll(".reveal")].map(e => e.classList.contains("is-visible"))`);
  await evaluate(`document.querySelector(".brand").scrollIntoView({block: "center"})`);
  await sleep(1800);
  const brandOpacity = await evaluate(`getComputedStyle(document.querySelector(".brand__title")).opacity`);
  check("título de marca visible tras aparecer", brandOpacity === "1", `opacity=${brandOpacity}; reveal=${JSON.stringify(reveal)}`);

  // Escritorio ancho: la marquesina no deja hueco
  await load(1920);
  const mq = await evaluate(`(() => { const t = document.querySelector(".marquee__track"); const shift = parseFloat(t.style.getPropertyValue("--marquee-shift")); return {track: Math.round(t.getBoundingClientRect().width), view: t.parentElement.clientWidth, shift, hidden: t.querySelectorAll('[aria-hidden="true"] img[alt=""]').length, visible: t.querySelectorAll(':scope > :not([aria-hidden])').length}; })()`);
  check("marquesina sin hueco a 1920 px", mq.shift < 0 && mq.track + mq.shift >= mq.view && mq.visible === 7 && mq.hidden >= 7, JSON.stringify(mq));
}

// ================= Catálogos =================
async function catalogChecks() {
  await load(1440);
  const data = await (await fetch(new URL("/CATALOGOS/catalogos.json", url))).json();
  const groups = await evaluate(`[...document.querySelectorAll(".catalog-group")].map(g => [g.id, g.querySelectorAll(".catalog-card").length, g.hidden])`);
  const expectedGroups = [["price-shoes", "Price Shoes"], ["pakar", "Pakar"], ["cklass", "Cklass"]].map(([id, p]) => {
    const n = data.catalogos.filter((c) => c.proveedor === p).length;
    return [id, n, n === 0];
  });
  check("tarjetas agrupadas por proveedor", JSON.stringify(groups) === JSON.stringify(expectedGroups), JSON.stringify(groups));

  const cards = await evaluate(`[...document.querySelectorAll(".catalog-card")].map(c => ({t: c.querySelector(".catalog-card__title")?.textContent, s: c.querySelector(".catalog-card__season")?.textContent, alt: c.querySelector("img")?.alt, btn: c.querySelector(".catalog-card__btn")?.textContent, href: c.querySelector(".catalog-card__btn")?.getAttribute("href")}))`);
  check("cada tarjeta muestra categoría, temporada y portada con alt", cards.length > 0 && cards.every((c) => c.t && c.s && c.alt?.startsWith("Catálogo ")), JSON.stringify(cards.slice(0, 2)));
  const order = ["Price Shoes", "Pakar", "Cklass"].flatMap((p) => data.catalogos.filter((c) => c.proveedor === p));
  const buttonOk = (c, i) => (data.descargas && order[i].pdf
    ? c.btn === "Descargar PDF" && c.href === data.descargas + order[i].pdf
    : c.btn === "Próximamente" && c.href === null);
  check("botones según el JSON: con PDF descargan, sin PDF \"Próximamente\"", cards.length === order.length && cards.every(buttonOk), JSON.stringify(cards.map((c) => [c.btn, c.href])));

  // Recorrer la página para cargar las portadas diferidas y mostrar las tarjetas
  for (const id of ["price-shoes", "pakar", "cklass"]) {
    await evaluate(`document.getElementById("${id}").scrollIntoView({block: "center", behavior: "instant"})`);
    await sleep(900);
  }
  const covers = await evaluate(`[...document.querySelectorAll(".catalog-card img")].filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.src)`);
  check("las portadas cargan", covers.length === 0, covers.join(", "));
  const hidden = await evaluate(`[...document.querySelectorAll(".catalog-card")].filter(c => getComputedStyle(c).opacity !== "1").length`);
  check("tarjetas visibles tras aparecer", hidden === 0, `ocultas=${hidden}`);

  const footer = await evaluate(`document.querySelectorAll("footer").length`);
  check("sin pie de página", footer === 0, `footer=${footer}`);

  // El ancla de un proveedor no queda bajo el encabezado fijo
  await evaluate(`window.scrollTo({top: 0, behavior: "instant"}); document.querySelector('.catalogs-nav a[href="#pakar"]').click()`);
  await sleep(1500);
  const anchor = await evaluate(`(() => ({title: Math.round(document.getElementById("titulo-pakar").getBoundingClientRect().top), header: Math.round(document.querySelector(".site-header").getBoundingClientRect().bottom)}))()`);
  check("ancla de proveedor visible bajo el encabezado", anchor.title >= anchor.header, JSON.stringify(anchor));

  await load(390, 844);
  const cols = await evaluate(`getComputedStyle(document.querySelector(".catalog-grid")).gridTemplateColumns.split(" ").length`);
  check("2 columnas en 390 px", cols === 2, `columnas=${cols}`);
}

// ================= Comunes a todas las páginas =================
async function commonChecks(label) {
  await load(1440);
  const active = await evaluate(`[...document.querySelectorAll(".site-nav__link[aria-current=page]")].map(a => a.textContent)`);
  check(`enlace activo = ${label}`, active.length === 1 && active[0] === label, JSON.stringify(active));

  const social = await evaluate(`[...document.querySelectorAll(".social-rail a")].map(a => [a.getAttribute("aria-label"), a.href, a.target, a.rel])`);
  const expected = [
    ["WhatsApp", "https://wa.me/527151201476"],
    ["Facebook", "https://www.facebook.com/boutiquezepeda17"],
    ["Instagram", "https://www.instagram.com/boutiquezepeda17/"],
  ];
  check("enlaces de redes correctos", expected.every(([l, h], i) => social[i]?.[0] === l && social[i]?.[1] === h && social[i]?.[2] === "_blank" && social[i]?.[3] === "noopener"), JSON.stringify(social));

  const rail = await evaluate(`(() => { const r = document.querySelector(".social-rail").getBoundingClientRect(); return {right: Math.round(window.innerWidth - r.right), pos: getComputedStyle(document.querySelector(".social-rail")).position}; })()`);
  check("redes fijas pegadas al borde derecho", rail.right === 0 && rail.pos === "fixed", JSON.stringify(rail));

  await evaluate(`window.scrollTo({top: 300, behavior: "instant"})`);
  await sleep(500);
  const scrolled = await evaluate(`document.querySelector(".site-header").classList.contains("is-scrolled")`);
  check("encabezado compacto al hacer scroll", scrolled);

  // El encabezado fijo no debe entrar en bucle de compactar/expandir cerca del umbral
  await evaluate(`window.scrollTo({top: 30, behavior: "instant"})`);
  await sleep(600);
  const headerSamples = [];
  for (let i = 0; i < 10; i++) {
    headerSamples.push(await evaluate(`[Math.round(scrollY), document.querySelector(".site-header").classList.contains("is-scrolled")].join(":")`));
    await sleep(100);
  }
  const headerPos = await evaluate(`getComputedStyle(document.querySelector(".site-header")).position`);
  check("encabezado fijo y estable junto al umbral (sin temblor)", headerPos === "fixed" && new Set(headerSamples).size === 1 && headerSamples[0] === "30:true", `${headerPos} ${headerSamples.join(" ")}`);

  await load(390, 844);
  await load(390, 844);
  const before = await evaluate(`({vis: getComputedStyle(document.getElementById("menu-principal")).visibility, toggle: getComputedStyle(document.querySelector(".nav-toggle")).display})`);
  await evaluate(`document.querySelector(".nav-toggle").click()`);
  await sleep(700);
  const after = await evaluate(`({vis: getComputedStyle(document.getElementById("menu-principal")).visibility, exp: document.querySelector(".nav-toggle").getAttribute("aria-expanded"), links: [...document.querySelectorAll(".site-nav__link")].map(a => Math.round(a.getBoundingClientRect().height))})`);
  check("menú hamburguesa abre en 390 px", before.toggle === "block" && before.vis === "hidden" && after.vis === "visible" && after.exp === "true", JSON.stringify({ before, after }));
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await sleep(600);
  const closed = await evaluate(`document.querySelector(".nav-toggle").getAttribute("aria-expanded")`);
  check("Escape cierra el menú", closed === "false", closed);

  const overflow = await evaluate(`document.documentElement.scrollWidth - window.innerWidth`);
  check("sin desbordamiento horizontal en móvil", overflow <= 0, `overflow=${overflow}px`);
}

for (url of pages) {
  errors.length = 0;
  failed.length = 0;
  const isCatalog = new URL(url).pathname.startsWith("/catalogos");
  if (isCatalog) await catalogChecks();
  else await homeChecks();
  await commonChecks(isCatalog ? "Catálogos" : "HOME");
  check("sin errores de consola", errors.length === 0, errors.join("\n"));
  check("sin recursos con error (4xx/5xx)", failed.length === 0, failed.join("\n"));
}

ws.close();
chrome.kill();
await sleep(500);
try { rmSync(profile, { recursive: true, force: true }); } catch {}

for (const page of pages) {
  console.log(`\n== ${page}${reduced ? " (prefers-reduced-motion)" : ""}`);
  for (const r of results.filter((x) => x.url === page)) console.log(`${r.ok ? "OK  " : "FAIL"} ${r.name}${r.detail && (!r.ok || process.argv.includes("-v")) ? "\n       " + r.detail : ""}`);
}
process.exit(results.every((r) => r.ok) ? 0 : 1);
