/* Rezando el Rosario — lógica de la aplicación (Vanilla JS, ES Modules) */
import { Prayers, Textos, MEDITANDO, KYRIE, INVOCACIONES, CORDERO, GRUPOS, FAMILIA_PASOS, MAPA_PASOS } from "./data-rosario.js";
import { NAVIDAD_DATA } from "./data-navidad.js";
import { VILLANCICOS_EXTRA, VILLANCICOS_OCULTOS } from "./villancicos-extra.js";
const BASE_SONGS = [...NAVIDAD_DATA.villancicos, ...VILLANCICOS_EXTRA];
const singable = () => allSongs().filter((v) => v.secciones && v.secciones.length);
const DEFAULT_SONGS = ["campana-sobre-campana", "los-peces-en-el-rio", "noche-de-paz", "venid-fieles-todos", "a-la-rorro-nino"];

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const app = $("#app");
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const md = (s) => s.split("\n\n").map((p) =>
  "<p>" + esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>") + "</p>").join("");
const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const rise = (i) => `class="rise" style="--i:${i}"`;

const COLORS = { gozosos: "#D9B44A", luminosos: "#5B9BD5", dolorosos: "#B5483F", gloriosos: "#8A78C2" };
const IC = {
  moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  belen: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 1l1.9 8.1L22 12l-8.1 1.9L12 23l-1.9-9.1L2 12l8.1-1.9z"/><path d="M4.9 4.9l3.6 3.6M19.1 4.9l-3.6 3.6M4.9 19.1l3.6-3.6M19.1 19.1l-3.6-3.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17l-6.1 3.6 1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
};

/* ---------- ajustes: tema y tamaño de letra ---------- */
const SIZES = [15, 16, 17, 18, 20, 22, 24, 27, 30];
let sizeIdx = Math.min(Math.max(parseInt(store.get("fs", "3"), 10) || 3, 0), SIZES.length - 1);
let theme = store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
function applySettings() {
  document.documentElement.style.fontSize = SIZES[sizeIdx] + "px";
  document.documentElement.dataset.theme = theme;
  const m = $('meta[name="theme-color"]'); if (m) m.content = theme === "dark" ? "#141923" : "#2C3A47";
  $$('[data-act="theme"]').forEach((b) => { b.innerHTML = theme === "dark" ? IC.sun : IC.moon; });
}
const controls = () => `<div class="ctl">
  <button class="ib" data-act="fs-" aria-label="Reducir tamaño de letra">A<small>−</small></button>
  <button class="ib" data-act="fs+" aria-label="Aumentar tamaño de letra">A<small>+</small></button>
  <button class="ib" data-act="theme" aria-label="Modo nocturno">${theme === "dark" ? IC.sun : IC.moon}</button></div>`;
const topbar = (title) => `<header class="topbar"><button class="ib" data-act="back" aria-label="Volver">${IC.back}</button><h2>${esc(title)}</h2>${controls()}</header>`;

/* ---------- REPRODUCTOR DE AUDIO (un solo audio a la vez) ---------- */
const AUDIO = new Audio(); AUDIO.preload = "metadata";
const AUDIO_CACHE = "rosario-audio-v1";
let apOwner = null, apPending = null;
const apProbed = {}, apCached = new Set();
const songSrc = (v) => v.audio || `./audio/${v.id}.mp3`;
const fmtT = (s) => (isFinite(s) && s > 0 ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00");
const AP_ICON = {
  play: '<svg class="i-play" viewBox="0 0 24 24"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>',
  pause: '<svg class="i-pause" viewBox="0 0 24 24"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
  restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4v4.5H8"/></svg>'
};
function playerHtml(src, sticky) {
  return `<div class="aplayer${sticky ? " sticky" : ""}" data-src="${esc(src)}" hidden>
    <button class="ap-play" data-act="ap-play" aria-label="Reproducir o pausar">${AP_ICON.play}${AP_ICON.pause}</button>
    <div class="ap-mid"><input class="ap-seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Progreso del audio">
      <div class="ap-time"><span class="ap-cur">0:00</span><span class="ap-dur">0:00</span></div></div>
    <button class="ap-restart" data-act="ap-restart" aria-label="Reiniciar audio">${AP_ICON.restart}</button></div>`;
}
/* Comprueba si el MP3 existe (sin mostrar errores): resuelve con la duración o false */
function apProbe(src) {
  const url = new URL(src, location.href).href;
  if (apProbed[url]) return apProbed[url];
  const attempt = () => new Promise((res) => {
    const a = new Audio(); a.preload = "metadata";
    let end = false;
    const done = (v) => { if (end) return; end = true; clearTimeout(t); a.removeAttribute("src"); res(v); };
    const t = setTimeout(() => done(false), 8000);
    a.addEventListener("loadedmetadata", () => done(isFinite(a.duration) && a.duration > 0 ? a.duration : 1), { once: true });
    a.addEventListener("error", () => done(false), { once: true });
    a.src = url;
  });
  /* un reintento corto por si la primera lectura falla de forma pasajera */
  const p = attempt().then((v) => v || new Promise((r) => setTimeout(r, 350)).then(attempt)).then((v) => { if (!v) delete apProbed[url]; return v; });
  return (apProbed[url] = p);
}
function apInit(root) {
  $$(".aplayer", root || document).forEach((el) => {
    if (el.dataset.ready || el.closest("details:not([open])")) return;
    el.dataset.ready = "1";
    apProbe(el.dataset.src).then((dur) => {
      if (dur && el.isConnected) { el.dataset.dur = dur; $(".ap-dur", el).textContent = fmtT(dur); el.hidden = false; }
      else if (!dur) delete el.dataset.ready;
    });
  });
}
function apRender(el, cur, dur) {
  const d = isFinite(dur) && dur > 0 ? dur : +el.dataset.dur || 0, seek = $(".ap-seek", el);
  const v = d ? Math.min(1000, (cur / d) * 1000) : 0;
  seek.value = v; seek.style.setProperty("--p", v / 10 + "%");
  $(".ap-cur", el).textContent = fmtT(cur); $(".ap-dur", el).textContent = fmtT(d);
}
function apRelease() {
  if (!apOwner) return;
  AUDIO.pause(); const o = apOwner; apOwner = null; apPending = null;
  o.classList.remove("playing"); delete o.dataset.drag; apRender(o, 0, 0);
}
function apStop() { apRelease(); if (AUDIO.getAttribute("src")) { AUDIO.removeAttribute("src"); AUDIO.load(); } }
function apGC() { if (apOwner && !apOwner.isConnected) apStop(); }
function apClaim(el) {
  if (apOwner === el) return;
  apRelease(); apOwner = el; apPending = null;
  AUDIO.src = new URL(el.dataset.src, location.href).href; AUDIO.load();
}
function apPlay(el) {
  if (!el) return;
  apClaim(el);
  if (AUDIO.paused) AUDIO.play().catch(() => {}); else AUDIO.pause();
}
function apRestart(el) {
  if (!el) return;
  apClaim(el); AUDIO.currentTime = 0; AUDIO.play().catch(() => {}); buzz(8);
}
function apSeekInput(inp) {
  const el = inp.closest(".aplayer"); el.dataset.drag = "1";
  const d = el === apOwner && isFinite(AUDIO.duration) ? AUDIO.duration : +el.dataset.dur || 0;
  inp.style.setProperty("--p", inp.value / 10 + "%"); $(".ap-cur", el).textContent = fmtT((inp.value / 1000) * d);
}
function apSeekCommit(inp) {
  const el = inp.closest(".aplayer"); delete el.dataset.drag;
  apClaim(el);
  if (isFinite(AUDIO.duration) && AUDIO.duration > 0) AUDIO.currentTime = (inp.value / 1000) * AUDIO.duration;
  else apPending = inp.value / 1000;
}
function apCacheOnce(url) {
  if (apCached.has(url)) return; apCached.add(url);
  const sw = navigator.serviceWorker && navigator.serviceWorker.controller;
  if (sw) sw.postMessage({ type: "cache-audio", url });
  else if ("caches" in window) caches.open(AUDIO_CACHE).then((c) => c.match(url).then((h) => h || fetch(url).then((r) => { if (r.ok && r.status === 200) c.put(url, r); }))).catch(() => {});
}
AUDIO.addEventListener("loadedmetadata", () => {
  if (!apOwner) return;
  apOwner.dataset.dur = AUDIO.duration;
  if (apPending != null) { AUDIO.currentTime = apPending * AUDIO.duration; apPending = null; }
  apRender(apOwner, AUDIO.currentTime, AUDIO.duration);
});
AUDIO.addEventListener("timeupdate", () => { if (apOwner && !apOwner.dataset.drag) apRender(apOwner, AUDIO.currentTime, AUDIO.duration); });
AUDIO.addEventListener("play", () => { if (apOwner) apOwner.classList.add("playing"); });
AUDIO.addEventListener("playing", () => { if (apOwner) apCacheOnce(AUDIO.src); });
AUDIO.addEventListener("pause", () => { if (apOwner) apOwner.classList.remove("playing"); });
AUDIO.addEventListener("ended", () => {
  if (!apOwner) return;
  apOwner.classList.remove("playing"); AUDIO.currentTime = 0; apRender(apOwner, 0, AUDIO.duration);
});
AUDIO.addEventListener("error", () => {
  if (!apOwner) return;
  const o = apOwner; apOwner = null; o.classList.remove("playing"); o.hidden = true;   /* si falla, se oculta sin mostrar errores */
});
document.addEventListener("toggle", (e) => {
  const d = e.target; if (!(d instanceof HTMLDetailsElement)) return;
  if (d.open) apInit(d); else if (apOwner && d.contains(apOwner)) apStop();
}, true);

/* ---------- piezas de interfaz ---------- */
function stars(n) {
  let h = "";
  for (let i = 0; i < n; i++) {
    const x = (i * 37.7 + 13) % 100, y = (i * 53.3 + 7) % 100, d = (i * 0.37) % 3, s = 1 + (i % 3);
    h += `<i class="star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${d}s"></i>`;
  }
  return `<div class="stars" aria-hidden="true">${h}</div>`;
}
function garland() {
  const cols = ["#E8CF7A", "#D9534F", "#5B9BD5", "#5FB878"], n = 16; let h = "";
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1), top = 3 + 9 * (1 - Math.pow(2 * x - 1, 2));
    h += `<i style="--c:${cols[i % 4]};--d:${(i * 0.23).toFixed(2)}s;top:${top.toFixed(1)}px"></i>`;
  }
  return `<div class="lights" aria-hidden="true">${h}</div>`;
}
let autoSpeed = 0, autoRaf = 0, autoLast = 0, autoAcc = 0;
const AUTO = [[0, "▶ Desplazar"], [22, "⏸ Lento"], [40, "⏸ Medio"], [65, "⏸ Rápido"]];
function autoLabel() { const b = $("#autoscroll"); if (b) b.textContent = AUTO.find((x) => x[0] === autoSpeed)[1]; }
function autoStop() { autoSpeed = 0; cancelAnimationFrame(autoRaf); autoLabel(); }
function autoStep(t) {
  if (!autoSpeed) return;
  if (autoLast) { autoAcc += autoSpeed * (t - autoLast) / 1000; const px = Math.floor(autoAcc); if (px >= 1) { window.scrollBy(0, px); autoAcc -= px; } }
  autoLast = t;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) return autoStop();
  autoRaf = requestAnimationFrame(autoStep);
}
function autoCycle() {
  const i = (AUTO.findIndex((x) => x[0] === autoSpeed) + 1) % AUTO.length;
  autoSpeed = AUTO[i][0]; autoLabel(); cancelAnimationFrame(autoRaf);
  if (autoSpeed) { autoLast = 0; autoAcc = 0; autoRaf = requestAnimationFrame(autoStep); }
}
["touchstart", "wheel"].forEach((ev) => window.addEventListener(ev, (e) => { if (autoSpeed && !(e.target.closest && e.target.closest("#autoscroll"))) autoStop(); }, { passive: true }));
function snow(n) {
  let h = "";
  for (let i = 0; i < n; i++) {
    const x = (i * 47.3 + 9) % 100, s = 3 + (i % 4) * 1.3, d = 9 + (i * 1.7) % 9, dl = -((i * 2.3) % d), sx = ((i % 5) - 2) * 18;
    h += `<i style="left:${x}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${dl}s;--sx:${sx}px"></i>`;
  }
  return `<div class="snow" aria-hidden="true">${h}</div>`;
}
function burst(el) {
  if (!el) return;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, r = 70 + (i % 3) * 22, sp = document.createElement("i");
    sp.className = "spark";
    sp.style.setProperty("--dx", Math.cos(a) * r + "px"); sp.style.setProperty("--dy", Math.sin(a) * r + "px");
    el.appendChild(sp); setTimeout(() => sp.remove(), 1000);
  }
}
function setupReveal() {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove("reveal"); e.target.classList.add("revealed"); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  $$(".rise").forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); } });
}
function ringDeco(n) {
  let c = "";
  for (let k = 0; k < n; k++) {
    const a = 2 * Math.PI * k / n;
    c += `<circle cx="${50 + 44 * Math.cos(a)}" cy="${50 + 44 * Math.sin(a)}" r="${k % 10 === 0 ? 3.2 : 1.9}" fill="#E8CF7A"/>`;
  }
  return `<svg class="ring-deco" viewBox="0 0 100 100" aria-hidden="true">${c}</svg>`;
}
const quote = (text, label) => `<blockquote class="quote">${label ? `<span class="qlabel">${esc(label)}</span>` : ""}${md(text)}</blockquote>`;
const badge = (t, big) => `<span class="badge${big ? " big" : ""}">${esc(t)}</span>`;
const pageHead = (b, section, title, instr) =>
  `<div><div class="phead">${badge(b, true)}<div><span class="label">${esc(section)}</span><h2>${esc(title)}</h2></div></div>${instr ? `<p class="sub">${esc(instr)}</p>` : ""}</div>`;
function litany(lines) {
  return `<div class="litany">` + lines.map((l) => l.inline
    ? `<p class="ll"><span>${esc(l.leader)}</span> <span class="d">—</span> <span class="r">${esc(l.response)}</span></p>`
    : `<p class="ll two"><span>${esc(l.leader)}</span><span class="r">${esc(l.response)}</span></p>`).join("") + `</div>`;
}
const LETANIAS = KYRIE.map((k) => ({ leader: k.leader, response: k.response, inline: false }))
  .concat(INVOCACIONES.map((i) => ({ leader: i, response: "Ruega por nosotros.", inline: true })));
const CORDERO_L = CORDERO.map((k) => ({ leader: k.leader, response: k.response, inline: false }));
const xcard = (title, sub, body, i, open) =>
  `<details class="xcard rise" style="--i:${i}"${open ? " open" : ""}><summary><span><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span>${IC.chev}</summary><div class="xbody">${body}</div></details>`;

/* ---------- INICIO ---------- */
function viewHome() {
  const now = new Date();
  const today = GRUPOS.find((g) => g.weekdays.includes(now.getDay()));
  const dayName = cap(now.toLocaleDateString("es-MX", { weekday: "long" }));
  const hr = now.getHours();
  const greet = hr < 12 ? "Buenos días" : hr < 19 ? "Buenas tardes" : "Buenas noches";
  const mys = today.mysteries.map((m) =>
    `<div class="mrow">${badge(m.number)}<div><b>${esc(m.title)}</b><small>Fruto: ${esc(m.fruit)}</small></div></div>`).join("");
  const groups = GRUPOS.map((g) => `<a class="gcard${g.id === today.id ? " today" : ""}" href="#/pray/${g.id}">
      <i style="background:${COLORS[g.id]}"></i><div><span class="t"><span>MISTERIOS</span>${g.id === today.id ? "<em>HOY</em>" : ""}</span>
      <b>${esc(g.name.replace("Misterios ", ""))}</b><small>${esc(g.days)}</small></div></a>`).join("");
  const ql = (href, ic, t, s) => `<a class="qlink" href="${href}"><span class="ic">${IC[ic]}</span><span><b>${t}</b><small>${s}</small></span></a>`;
  return { html: `<div class="view">
    <div class="toprow">${controls()}</div>
    <section class="hero-img rise" style="--i:0"><div class="halo"></div>${stars(16)}
      <img src="icons/icon-512.png" alt="Virgen María con el rosario" width="190" height="190"></section>
    <div class="center rise" style="--i:1"><span class="label">${greet}</span><h1>Rezando el Rosario</h1><div class="gdiv"></div>
      <p class="phrase">${esc(Textos.frasePortada)}</p><p class="by">— ${esc(Textos.autor)}</p></div>
    <section class="herocard rise" style="--i:2">${stars(24)}${ringDeco(30)}
      <span class="label">${IC.star} MISTERIOS DE HOY</span>
      <p class="day">${esc(dayName)}</p><h2>${esc(today.name)}</h2>
      <p class="meta">${esc(today.days)} · Cinco misterios con meditación, cita bíblica y fruto.</p>
      <a class="btn gold shimmer" href="#/pray/${today.id}" data-fresh>${IC.play} Comenzar a Rezar</a></section>
    <section class="xmascard rise" style="--i:3">${stars(14)}<span class="xi">${IC.belen}</span>
      <div><span class="label">Tiempo de Navidad</span><h3>Rosario Navideño y Posadas</h3>
        <p>Rosario de Posada · Pedir Posada · Villancicos · Niño Dios</p></div>
      <a class="btn navy shimmer" href="#/navidad">${IC.belen} Entrar a Navidad</a></section>
    ${xcard("Los 5 misterios de hoy", today.name, mys, 4)}
    <div class="sec rise" style="--i:5"><span class="label">Elegir otros misterios</span></div>
    <div class="grid2 rise" style="--i:6">${groups}</div>
    <div class="sec rise" style="--i:7"><span class="label">Accesos rápidos</span></div>
    <div class="rise" style="--i:8">
      ${ql("#/guide", "heart", "Cómo rezar en familia", "Meditando el Rosario y 5 pasos para rezar juntos")}
      ${ql("#/prayers", "list", "Oraciones y Letanías", "Todas las oraciones del tríptico")}
      ${ql("#/map", "pin", "Mapa del Rosario", "Toca cada cuenta y descubre qué se reza")}</div>
    <div class="credits rise" style="--i:9"><div class="gdiv"></div>Aplicación realizada por<b>Enrique Ochoa</b></div>
  </div>` };
}

/* ---------- REZAR PASO A PASO ---------- */
let P = null, keepIdx = 0;
function buildSteps(g, posada) {
  const T = (badge, label, section, title, instr, text) => ({ type: "text", badge, label, section, title, instr, text });
  const s = [
    T("1", "Señal de la Santa Cruz", "Inicio", "La Señal de la Santa Cruz", "Haz la señal de la cruz.", Prayers.senal),
    T("1", "Credo Niceno-Constantinopolitano", "Inicio", "Credo", "Reza el Credo.", Prayers.credo),
    T("1", "Abre, Señor, mis labios", "Inicio", "Abre, Señor, mis labios", Prayers.abreInstruccion, Prayers.abreSenor)
  ];
  g.mysteries.forEach((m) => {
    s.push({ type: "mystery", badge: String(2 * m.number), label: `${m.number}. ${m.title}`, section: `Misterio ${m.number} de 5 · Anuncio`, m, g });
    s.push({ type: "decade", badge: String(2 * m.number + 1), label: `Decena ${m.number}: 10 Ave Marías`, section: `Misterio ${m.number} de 5 · Decena`, m });
    if (posada) s.push({ type: "song", n: m.number, badge: "♪", label: "Canto", section: `Canto después del misterio ${m.number}` });
  });
  s.push(
    T("12", "Padre Nuestro", "Oraciones finales", "Padre Nuestro", "Rezar un Padre Nuestro.", Prayers.padreNuestro),
    T("13", "Ave María por la Fe", "Oraciones finales", "Ave María por la Fe", "Primera de las tres Ave Marías.", Prayers.finalFe),
    T("13", "Ave María por la Esperanza", "Oraciones finales", "Ave María por la Esperanza", "Segunda de las tres Ave Marías.", Prayers.finalEsperanza),
    T("13", "Ave María por la Caridad", "Oraciones finales", "Ave María por la Caridad", "Tercera de las tres Ave Marías.", Prayers.finalCaridad),
    T("13", "Templo y Sagrario", "Oraciones finales", "Templo y Sagrario", null, Prayers.templo),
    T("14", "La Salve", "Oraciones finales", "Salve", "Rezar La Salve.", Prayers.salve),
    { type: "litany", badge: "L", label: "Letanías", section: "Letanías", title: "Letanías", instr: "Llamada y respuesta. Todos responden lo resaltado.", lines: LETANIAS },
    { type: "litany", badge: "L", label: "Cordero de Dios", section: "Letanías", title: "Cordero de Dios", instr: null, lines: CORDERO_L },
    T("L", "Bajo tu amparo", "Letanías", "Bajo tu amparo", null, Prayers.bajoTuAmparo + "\n\n" + Prayers.rueganos)
  );
  return s;
}

function viewPray(gid, fresh, posada) {
  const g = GRUPOS.find((x) => x.id === gid) || GRUPOS[0];
  if (fresh || !P || P.g.id !== g.id || !!P.posada !== !!posada) { P = { g, steps: buildSteps(g, posada), i: Math.min(keepIdx, 99), counts: {}, dir: 1, posada: !!posada, songs: {} }; P.i = Math.min(keepIdx, P.steps.length - 1); }
  keepIdx = 0;
  return {
    html: `<div class="view">${posada ? snow(18) : ""}
      <header class="topbar"><button class="ib" data-act="exit" aria-label="Salir">${IC.back}</button>
        <button class="stepmenu" data-act="menu" aria-label="Menú de pasos"><i class="dot" id="p-dot"></i>
          <span class="sm"><small id="p-grp"></small><b id="p-lbl"></b></span>${IC.chev}</button>${controls()}</header>${posada ? garland() : ""}
      ${posada ? `<div class="pbanner rise">${IC.belen} Modo Rosario de Posada</div>` : ""}
      <main id="stage"></main>
      <button id="autoscroll" class="autobtn pray" data-act="auto" hidden>▶ Desplazar</button>
      <footer class="pbar"><div class="prog"><i id="p-fill"></i></div><div class="beads5" id="p-beads"></div>
        <div class="nav"><button class="btn outline" id="p-prev" data-act="prev">${IC.back} Anterior</button>
          <span class="n" id="p-n"></span>
          <button class="btn navy" id="p-next" data-act="next"><span id="p-nl">Siguiente</span> ${IC.next}</button></div></footer>
    </div>`,
    mount() { renderStep(false); }
  };
}

const songBody = (v) => playerHtml(songSrc(v), true) + songHtml(v);
function songFor(n) {
  const id = P.songs[n] || DEFAULT_SONGS[n - 1];
  return allSongs().find((v) => v.id === id) || singable()[0] ||
    { id: "-", titulo: "Sin villancicos", secciones: [{ tipo: "estrofa", texto: "No hay villancicos disponibles. Restáuralos o agrega uno desde el Cancionero." }] };
}
const stepLabel = (s) => (s.type === "song" ? "♪ " + songFor(s.n).titulo : s.label);

function stepHtml(s) {
  if (s.type === "song") {
    const v = songFor(s.n);
    return pageHead("♪", s.section, "Hora de cantar", "Canten un villancico antes de seguir con el siguiente misterio.") +
      `<div class="songpick"><label for="songsel">Villancico</label><select id="songsel">${singable().map((x) =>
        `<option value="${esc(x.id)}"${x.id === v.id ? " selected" : ""}>${esc(x.titulo)}</option>`).join("")}</select></div>
       <div id="songbody" class="songbody">${songBody(v)}</div>`;
  }
  if (s.type === "text") return pageHead(s.badge, s.section, s.title, s.instr) + quote(s.text);
  if (s.type === "litany") return pageHead(s.badge, s.section, s.title, s.instr) + litany(s.lines);
  if (s.type === "mystery") {
    const m = s.m;
    return pageHead(s.badge, `${s.g.name} · Misterio ${m.number} de 5`, `${m.number}. ${m.title}`, "Anuncia el misterio y reza un Padre Nuestro.") +
      `<div class="card"><p style="font-size:1.08rem;margin:0">${esc(m.meditation)}</p><p class="cite">(${esc(m.citation)})</p></div>
       <div class="card fruit"><span class="label">Fruto del Misterio</span><h3>${esc(m.fruit)}</h3></div>` +
      quote(Prayers.padreNuestro, "Padre Nuestro");
  }
  /* decena */
  const m = s.m;
  return pageHead(s.badge, `${m.number}. ${m.title}`, `Decena ${m.number}`, "Reza 10 Ave Marías y finaliza con el Gloria.") +
    `<div class="ringwrap"><button class="ring" id="ring" aria-label="Contar Ave María"><svg viewBox="0 0 200 200">
        <circle class="rtrack" cx="100" cy="100" r="76"/>${Array.from({ length: 10 }, (_, k) => {
          const a = 2 * Math.PI * k / 10 - Math.PI / 2;
          return `<circle class="rb" data-k="${k}" cx="${(100 + 76 * Math.cos(a)).toFixed(1)}" cy="${(100 + 76 * Math.sin(a)).toFixed(1)}" r="9"/>`;
        }).join("")}
        <g class="rcenter"><text id="rnum" x="100" y="106">0</text><text class="rof" x="100" y="132">DE 10</text></g></svg></button>
      <p class="hint" id="hint"></p>
      <div class="row"><button class="btn outline" id="undo" data-act="undo">Deshacer</button><button class="btn outline" id="reset" data-act="reset">Reiniciar</button></div></div>` +
    quote(Prayers.aveMaria, "Ave María") + quote(Prayers.gloria, "Gloria") +
    quote(Prayers.jaculatoriaMaria + "\n\n" + Prayers.jaculatoriaJesus, "Jaculatorias");
}

function renderStep(animate) {
  const s = P.steps[P.i], st = $("#stage");
  if (!st) return;
  apStop();
  $("#p-grp").textContent = P.g.name; $("#p-lbl").textContent = stepLabel(s);
  $("#p-dot").style.background = COLORS[P.g.id];
  const end = P.posada && P.i === P.steps.length - 1
    ? `<div class="card gold posada-go"><span class="label">${IC.belen} Rosario de Posada concluido</span>
        <p style="margin:.4rem 0 .9rem">Ahora que han terminado de rezar, ¡es hora de pedir posada!</p>
        <a class="btn gold shimmer" href="#/posada" style="width:100%">${IC.pin} Pedir Posada</a></div>` : "";
  st.innerHTML = `<div class="page${animate ? (P.dir > 0 ? " in-r" : " in-l") : ""}">${stepHtml(s)}${end}</div>`;
  apInit(st);
  autoStop(); const ab = $("#autoscroll"); if (ab) ab.hidden = s.type !== "song";
  window.scrollTo(0, 0);
  syncBar();
  if (s.type === "decade") { syncDecade(false); $("#ring").addEventListener("click", tapAve); }
}

function syncBar() {
  const n = P.steps.length;
  $("#p-fill").style.width = ((P.i + 1) / n * 100) + "%";
  $("#p-n").textContent = `${P.i + 1} / ${n}`;
  $("#p-prev").disabled = P.i === 0;
  const last = P.i === n - 1;
  $("#p-nl").textContent = last ? (P.posada ? "Pedir Posada" : "Finalizar") : "Siguiente";
  const decs = P.steps.map((s, i) => [s, i]).filter(([s]) => s.type === "decade");
  $("#p-beads").innerHTML = decs.map(([, i]) => {
    const c = P.counts[i] || 0; return `<i class="${c >= 10 ? "on" : c > 0 ? "part" : ""}"></i>`;
  }).join("");
  const done = P.steps[P.i].type === "decade" && (P.counts[P.i] || 0) >= 10;
  const nx = $("#p-next");
  nx.className = "btn " + (done ? "gold shimmer" : "navy");
}

function syncDecade(popIdx) {
  const c = P.counts[P.i] || 0, done = c >= 10;
  $$(".rb").forEach((b, k) => {
    b.classList.toggle("on", k < c);
    b.classList.remove("pop");
    if (popIdx !== false && k === popIdx) { void b.getBoundingClientRect(); b.classList.add("pop"); }
  });
  $("#rnum").textContent = done ? "✓" : c;
  $("#ring").classList.toggle("done", done);
  const h = $("#hint");
  h.className = "hint" + (done ? " ok" : "");
  h.textContent = done ? "¡Decena completada! Reza el Gloria y las Jaculatorias." : "Toca el círculo para contar cada Ave María";
  if (popIdx !== false) { const w = document.createElement("i"); w.className = "wave"; $("#ring").appendChild(w); setTimeout(() => w.remove(), 800); }
  if (done && popIdx !== false) burst($("#ring"));
  $("#undo").disabled = c === 0; $("#reset").disabled = c === 0;
  syncBar();
}
function tapAve() {
  const c = P.counts[P.i] || 0;
  if (c >= 10) return;
  P.counts[P.i] = c + 1;
  buzz(c + 1 >= 10 ? [30, 40, 70] : 12);
  syncDecade(c);
}

function goTo(i, dir) {
  if (i < 0 || i >= P.steps.length) return;
  P.dir = dir || (i >= P.i ? 1 : -1); P.i = i; renderStep(true); buzz(8);
}
function openMenu() {
  if ($("#menu")) return closeMenu();
  const cur = P.i;
  const groupsHtml = P.posada ? "" : `<h4>CAMBIAR MISTERIOS</h4>` + GRUPOS.map((g) => `<button class="mi${g.id === P.g.id ? " cur" : ""}" data-group="${g.id}"><i style="background:${COLORS[g.id]}"></i>
      <span><b>${esc(g.name)}</b><small>${esc(g.days)}</small></span></button>`).join("") + `<hr>`;
  const html = `<div class="scrim" data-act="menu-close"></div><div class="menu" id="menu">${groupsHtml}<h4>IR A…</h4>` +
    P.steps.map((s, i) => `<button class="mi${i === cur ? " cur" : ""}" data-goto="${i}"><span><b>${esc(stepLabel(s))}</b><small>${esc(s.section)}</small></span></button>`).join("") + `</div>`;
  $(".view").insertAdjacentHTML("beforeend", html);
  const c = $(".mi.cur[data-goto]"); if (c) c.scrollIntoView({ block: "center" });
}
function closeMenu() { $$("#menu, .scrim").forEach((e) => e.remove()); }

/* ---------- ORACIONES Y LETANÍAS ---------- */
function viewPrayers() {
  const S = [
    ["Oraciones del Rosario", [
      ["La Señal de la Santa Cruz", null, quote(Prayers.senal)],
      ["Credo", null, quote(Prayers.credo)],
      ["Abre, Señor mis labios", null, quote(Prayers.abreSenor) + `<p class="sub">${esc(Prayers.abreInstruccion)}</p>`],
      ["Padre Nuestro", null, quote(Prayers.padreNuestro)],
      ["Ave María", null, quote(Prayers.aveMaria)],
      ["Gloria", null, quote(Prayers.gloria)],
      ["Jaculatorias", null, quote(Prayers.jaculatoriaMaria) + quote(Prayers.jaculatoriaJesus)]]],
    ["Oraciones finales", [
      ["Rezar un Padre Nuestro", null, quote(Prayers.padreNuestro)],
      ["Por la Fe", "Hija de Dios Padre", quote(Prayers.finalFe)],
      ["Por la Esperanza", "Madre de Dios Hijo", quote(Prayers.finalEsperanza)],
      ["Por la Caridad", "Esposa de Dios Espíritu Santo", quote(Prayers.finalCaridad)],
      ["Templo y Sagrario", null, quote(Prayers.templo)],
      ["Salve", null, quote(Prayers.salve)]]],
    ["Letanías", [
      ["Letanías", "Llamada y respuesta", litany(LETANIAS)],
      ["Cordero de Dios", null, litany(CORDERO_L)],
      ["Bajo tu amparo", null, quote(Prayers.bajoTuAmparo) + quote(Prayers.rueganos)]]]
  ];
  let n = 0, out = "";
  S.forEach(([h, es]) => {
    out += `<div class="sec rise" style="--i:${Math.min(n++, 8)}"><span class="label">${esc(h)}</span></div>`;
    es.forEach(([t, sub, body]) => { out += xcard(t, sub, body, Math.min(n++, 8)); });
  });
  return { html: `<div class="view">${topbar("Oraciones y Letanías")}<div style="padding-top:.6rem">${out}</div></div>` };
}

/* ---------- GUÍA FAMILIAR ---------- */
function viewGuide() {
  const steps = FAMILIA_PASOS.map((p, i) => `<button class="fstep rise" style="--i:${i + 3}" data-fstep>${badge(p.number)}
    <span class="tx"><span>${esc(p.text)}</span>${p.sub.map((x) => `<span class="s">${esc(x)}</span>`).join("")}</span>
    <svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button>`).join("");
  return { html: `<div class="view">${topbar("Guía y Familia")}<div style="padding-top:.6rem">
    ${xcard("Meditando el Rosario", "Una manera de meditar sobre la vida de Cristo", MEDITANDO.map((t) => `<p>${esc(t)}</p>`).join(""), 0, true)}
    <div class="rise" style="--i:1"><span class="label">Cómo rezar el Rosario en familia</span><p class="hint2" style="margin-top:.3rem">Toca cada paso para marcarlo como realizado.</p></div>
    ${steps}
    <a class="card gold rise" style="--i:8;display:block" href="#/map"><h3 style="font-size:1.1rem">Diagrama interactivo del Rosario</h3>
      <p style="margin:.2rem 0 0;color:var(--tx2)">Toca cada zona y descubre qué se reza ahí (14 pasos).</p></a>
    <div class="card rise" style="--i:9"><p>${esc(Textos.invitacion)}</p><p><b style="font-family:var(--serif);font-size:1.1rem">${esc(Textos.facebook)}</b></p>
      <div class="gdiv" style="width:100%"></div><p class="italic" style="margin:0">${esc(Textos.lemaPeyton)}</p><p class="by">${esc(Textos.autor)}</p></div>
    <div class="card gold credits rise" style="--i:10"><span class="label">Créditos</span><div class="gdiv" style="margin-top:.7rem"></div>Aplicación realizada por<b>Enrique Ochoa</b></div>
  </div></div>` };
}

/* ---------- MAPA DEL ROSARIO ---------- */
function mapBeads() {
  const cx = 50, cy = 60, rx = 38, ry = 52, L = [];
  for (let k = 0; k < 55; k++) {
    const th = 2 * Math.PI * k / 55, d = Math.floor(k / 11), w = k % 11;
    L.push({ zone: w === 0 ? 2 + 2 * d : 3 + 2 * d, x: cx + rx * Math.sin(th), y: cy + ry * Math.cos(th), big: w === 0 });
  }
  L.push({ zone: 12, x: cx, y: 117.5, big: true });
  [122.5, 126.5, 130.5].forEach((y) => L.push({ zone: 13, x: cx, y, big: false }));
  L.push({ zone: 14, x: cx, y: 136, big: true });
  return L;
}
let mapSel = 1;
function mapSvg() {
  const sel = mapSel, gold = "var(--gold)", ac = "var(--ac)", str = "var(--tx2)";
  let s = `<svg class="mapsvg" viewBox="0 0 100 158" role="img" aria-label="Diagrama del Rosario">
    <ellipse cx="50" cy="60" rx="38" ry="52" fill="none" stroke="${str}" stroke-opacity=".55" stroke-width=".6"/>
    <line x1="50" y1="112" x2="50" y2="140" stroke="${str}" stroke-opacity=".55" stroke-width=".6"/>`;
  const cc = sel === 1 ? gold : ac;
  if (sel === 1) s += `<circle class="pr" cx="50" cy="147" r="5"/>`;
  s += `<g stroke="${cc}" stroke-width="2.6" stroke-linecap="round"><line x1="50" y1="140" x2="50" y2="154"/><line x1="45" y1="144" x2="55" y2="144"/></g>`;
  const beads = mapBeads();
  beads.forEach((b) => {
    const on = b.zone === sel, r = b.big ? 2.4 : 1.55;
    if (on) s += `<circle class="pr" cx="${b.x.toFixed(2)}" cy="${b.y.toFixed(2)}" r="${r}"/>`;
    s += `<circle cx="${b.x.toFixed(2)}" cy="${b.y.toFixed(2)}" r="${r}" fill="${on ? gold : ac}"${b.big || on ? ` stroke="${on ? ac : gold}" stroke-width=".4"` : ""}/>`;
  });
  beads.forEach((b) => { s += `<circle class="hit" data-zone="${b.zone}" cx="${b.x.toFixed(2)}" cy="${b.y.toFixed(2)}" r="2.9"/>`; });
  s += `<rect class="hit" data-zone="1" x="42" y="139" width="16" height="17"/></svg>`;
  return s;
}
function mapDetail() {
  const p = MAPA_PASOS[mapSel - 1];
  return `<div class="card gold" style="animation:fade .4s"><div class="phead">${badge(p.number, true)}<div><span class="label">Paso ${p.number} de 14</span>
    <h3 style="font-size:1.1rem;margin-top:.15rem">${esc(p.text)}</h3></div></div>${quote(p.p, p.t)}</div>`;
}
function viewMap() {
  mapSel = 1;
  return {
    html: `<div class="view">${topbar("Mapa del Rosario")}<div style="padding-top:.6rem">
      <p class="sub">Toca cualquier cuenta o la cruz para ver qué se reza en cada zona del Rosario.</p>
      <div class="mapwrap" id="mapwrap">${mapSvg()}</div>
      <div class="chips" id="chips">${Array.from({ length: 14 }, (_, i) => `<button class="chip${i === 0 ? " on" : ""}" data-zone="${i + 1}">${i + 1}</button>`).join("")}</div>
      <div id="mapdet">${mapDetail()}</div></div></div>`
  };
}
function selectZone(z) {
  if (!z || z === mapSel) return;
  mapSel = z; buzz(8);
  $("#mapwrap").innerHTML = mapSvg();
  $$(".chip").forEach((c) => c.classList.toggle("on", +c.dataset.zone === z));
  const c = $(".chip.on"); if (c) c.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  $("#mapdet").innerHTML = mapDetail();
}


/* ---------- ROSARIO NAVIDEÑO: POSADAS Y VILLANCICOS ---------- */
const nl = (s) => esc(s).replace(/\n/g, "<br>");
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function viewNavidad() {
  const D = NAVIDAD_DATA;
  const big = (href, ic, n, t, s, extra) => `<a class="qlink big" href="${href}"${extra || ""}><span class="ic">${ic}</span><span><b>${n}. ${t}</b><small>${s}</small></span></a>`;
  return { html: `<div class="view">${snow(22)}${topbar("Rosario Navideño")}${garland()}
    <section class="herocard xmas-hero rise" style="--i:0">${stars(26)}${ringDeco(30)}
      <span class="label">${IC.belen} TIEMPO DE NAVIDAD</span><h2>Rosario Navideño y Posadas</h2>
      <p class="meta" style="margin:0">${esc(D.posada.subtitulo)}</p></section>
    <div class="rise" style="--i:1">
      ${big("#/rosario-posada", IC.play, 1, "Rezar Rosario Navideño", "Misterios Gozosos con un villancico entre cada misterio", " data-fresh")}
      ${big("#/posada", IC.pin, 2, "Pedir Posada", "Peregrinos afuera, caseros adentro")}
      ${big("#/villancicos", IC.note, 3, "Cancionero de Villancicos", allSongs().length + " villancicos con buscador")}
      ${big("#/acostar", IC.heart, 4, "Acostar al Niño Dios", esc(D.acostadaNino.subtitulo))}
    </div></div>` };
}

function viewPosada() {
  const p = NAVIDAD_DATA.posada;
  const legend = [["afuera", "Afuera / Peregrinos"], ["adentro", "Adentro / Caseros"], ["todos", "Todos — Al abrir las puertas"]]
    .map(([r, t]) => `<span class="ptag ${r}">${t}</span>`).join("");
  const cards = p.estrofas.map((e, i) => `<div class="pos ${esc(e.rol)} rise" style="--i:${Math.min(i + 2, 9)}" role="button" tabindex="0">
    ${e.rol === "todos" ? `<span class="pstar">${IC.belen}</span>` : ""}<span class="ptag ${esc(e.rol)}">${esc(e.etiqueta)}</span><p>${nl(e.texto)}</p></div>`).join("");
  return {
    html: `<div class="view">${snow(22)}${topbar("Pedir Posada")}${garland()}<div style="padding-top:.6rem">
    <div class="rise" style="--i:0"><h2 style="margin-bottom:.2rem">${esc(p.titulo)}</h2><span class="label">${esc(p.subtitulo)}</span></div>
    <div class="card rise" style="--i:1;margin-top:.9rem"><p style="margin:0 0 .7rem">${esc(p.instrucciones)}</p><div class="legend">${legend}</div></div>
    ${playerHtml(p.audio || "./audio/posada.mp3", true)}
    <div class="posbar rise" style="--i:2"><span class="hint2" style="margin:0">Toca cada estrofa al cantarla.</span><button class="btn outline" data-act="pos-reset" style="padding:.4rem .9rem;font-size:.82rem">Reiniciar</button></div>
    ${cards}</div></div>`,
    mount() { syncPos(false); apInit(app); }
  };
}
function syncPos(scroll) {
  let now = null;
  $$(".pos").forEach((c) => { c.classList.remove("now"); if (!now && !c.classList.contains("done")) now = c; });
  if (now) { now.classList.add("now"); if (scroll) now.scrollIntoView({ block: "center", behavior: "smooth" }); }
}
function togglePos(c) { c.classList.toggle("done"); buzz(8); if (c.classList.contains("done")) burst(c); syncPos(c.classList.contains("done")); }

/* ---------- VILLANCICOS PROPIOS (se guardan en el dispositivo) ---------- */
const loadCustom = () => { try { return JSON.parse(store.get("songs-custom", "{}")) || {}; } catch (e) { return {}; } };
const saveCustom = (o) => store.set("songs-custom", JSON.stringify(o));
const loadHidden = () => { try { const raw = store.get("songs-hidden", null); if (raw === null) return (VILLANCICOS_OCULTOS || []).slice(); const h = JSON.parse(raw); return Array.isArray(h) ? h : []; } catch (e) { return []; } };
const saveHidden = (h) => store.set("songs-hidden", JSON.stringify(h));
function allSongs(all) {
  const c = loadCustom(), ids = new Set(BASE_SONGS.map((v) => v.id));
  const base = BASE_SONGS.map((v) => (c[v.id] ? { ...v, secciones: c[v.id].secciones, custom: true } : v));
  const own = Object.values(c).filter((v) => !ids.has(v.id)).map((v) => ({ ...v, custom: true, categoria: v.categoria || "Mis villancicos" }));
  const hid = new Set(loadHidden());
  const list = base.concat(own).map((v) => (hid.has(v.id) ? { ...v, hidden: true } : v));
  return all ? list : list.filter((v) => !v.hidden);
}
function parseLyrics(t) {
  return t.replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const m = b.match(/^coro[ \t]*:[ \t]*\n?([\s\S]*)$/i) || b.match(/^coro[ \t]*\n([\s\S]+)$/i);
    return m && m[1].trim() ? { tipo: "coro", texto: m[1].trim() } : { tipo: "estrofa", texto: b };
  });
}
const lyricsToText = (sec) => sec.map((s) => (s.tipo === "coro" ? "Coro:\n" + s.texto : s.texto)).join("\n\n");
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.classList.add("out"), 2200); setTimeout(() => t.remove(), 2700);
}
let sheetCtx = null;
function closeSheet() { $$("#sheet, .sheet-scrim").forEach((e) => e.remove()); sheetCtx = null; }
function refreshSongs(openId) { const s = $("#songs"); if (s) { s.innerHTML = songList(($("#q") || {}).value || "", openId); apGC(); apInit(s); } }
function sheetShell(inner) {
  closeSheet();
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-scrim" data-act="sheet-close"></div><div class="sheet" id="sheet" role="dialog">${inner}</div>`);
}
function openConfirm(id) {
  const v = allSongs(true).find((x) => x.id === id); if (!v) return;
  const own = !BASE_SONGS.some((b) => b.id === id);
  sheetShell(`<h3>¿Quitar «${esc(v.titulo)}»?</h3>
    <p>${own ? "Se borrará de este dispositivo junto con la letra que guardaste." : "Dejará de aparecer en el cancionero y en el selector de «Hora de cantar». Puedes restaurarlo cuando quieras."}</p>
    <div class="sheet-btns"><button class="btn danger-fill" data-act="song-hide-ok" data-id="${esc(id)}">Quitar</button><button class="btn outline" data-act="sheet-close">Cancelar</button></div>`);
}
function hideSong(id) {
  if (!BASE_SONGS.some((b) => b.id === id)) { const c = loadCustom(); delete c[id]; saveCustom(c); }
  else { const h = loadHidden(); if (!h.includes(id)) { h.push(id); saveHidden(h); } }
  closeSheet(); refreshSongs(); toast("Villancico quitado"); buzz(10);
}
const restoreRows = () => allSongs(true).filter((v) => v.hidden).map((v) =>
  `<div class="rrow"><span>${esc(v.titulo)}</span><button class="btn outline" data-act="song-restore" data-id="${esc(v.id)}">Restaurar</button></div>`).join("");
function openRestore() {
  if (!allSongs(true).some((v) => v.hidden)) return;
  sheetShell(`<h3>Villancicos quitados</h3><div id="restore-list">${restoreRows()}</div>
    <div class="sheet-btns" style="margin-top:.8rem"><button class="btn gold" data-act="song-restore-all">Restaurar todos</button><button class="btn outline" data-act="sheet-close">Cerrar</button></div>`);
}
function restoreSong(id) {
  saveHidden(loadHidden().filter((x) => x !== id)); refreshSongs(id); toast("Villancico restaurado ✓");
  if (allSongs(true).some((v) => v.hidden)) { const l = $("#restore-list"); if (l) l.innerHTML = restoreRows(); } else closeSheet();
}
function restoreAll() { saveHidden([]); closeSheet(); refreshSongs(); toast("Villancicos restaurados ✓"); }
/* ---------- RESPALDO Y COMPARTIR ENTRE DISPOSITIVOS ---------- */
const b64u = (u8) => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
async function streamBytes(bytes, Ctor) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new Ctor("deflate-raw"))).arrayBuffer()); }
async function packBackup() {
  const json = JSON.stringify({ v: 1, custom: loadCustom(), hidden: loadHidden() });
  let bytes = new TextEncoder().encode(json), tag = "j";
  if ("CompressionStream" in window) { try { bytes = await streamBytes(bytes, CompressionStream); tag = "z"; } catch (e) {} }
  return tag + "." + b64u(bytes);
}
async function unpackBackup(str) {
  str = String(str).trim();
  const m = str.match(/#\/importar\/([^\s]+)/); if (m) str = m[1];
  if (str.startsWith("{")) return JSON.parse(str);
  let bytes = unb64u(str.slice(2));
  if (str[0] === "z") bytes = await streamBytes(bytes, DecompressionStream);
  return JSON.parse(new TextDecoder().decode(bytes));
}
function cleanSong(o) {
  if (!o || typeof o.id !== "string" || typeof o.titulo !== "string" || !Array.isArray(o.secciones)) return null;
  const sec = o.secciones.filter((s) => s && typeof s.texto === "string" && s.texto.trim()).map((s) => ({ tipo: s.tipo === "coro" ? "coro" : "estrofa", texto: s.texto }));
  return sec.length ? { id: o.id.slice(0, 80), titulo: o.titulo.slice(0, 120), categoria: typeof o.categoria === "string" ? o.categoria.slice(0, 40) : "Mis villancicos", secciones: sec } : null;
}
function applyBackup(d) {
  const c = loadCustom(); let n = 0;
  Object.values((d && d.custom) || {}).forEach((s) => { const cs = cleanSong(s); if (cs) { c[cs.id] = cs; n++; } });
  saveCustom(c);
  if (d && Array.isArray(d.hidden)) saveHidden(d.hidden.filter((x) => typeof x === "string"));
  return n;
}
const backupLink = async () => location.origin + location.pathname + "#/importar/" + (await packBackup());
const hasChanges = () => Object.keys(loadCustom()).length || loadHidden().length;
function repoFileText() {
  const c = loadCustom(), extraIds = new Set(VILLANCICOS_EXTRA.map((v) => v.id));
  const baseIds = new Set(NAVIDAD_DATA.villancicos.map((v) => v.id));
  const list = VILLANCICOS_EXTRA.map((v) => (c[v.id] ? { id: v.id, titulo: v.titulo, categoria: v.categoria, secciones: c[v.id].secciones } : v))
    .concat(Object.values(c).filter((v) => !extraIds.has(v.id) && !baseIds.has(v.id)).map((v) => ({ id: v.id, titulo: v.titulo, categoria: v.categoria || "Mis villancicos", secciones: v.secciones })));
  const body = list.map((v) => "  " + JSON.stringify(v, null, 2).replace(/\n/g, "\n  ")).join(",\n");
  return `// villancicos-extra.js — generado desde la app (Respaldo → Copiar para GitHub)
// Formato: { id, titulo, categoria, secciones: [ { tipo: "estrofa" | "coro", texto } ] }
// El audio de cada uno se busca en ./audio/<id>.mp3 (si no existe, el reproductor se oculta).
// Después de editar este archivo, sube la versión en sw.js (CACHE_NAME).

export const VILLANCICOS_EXTRA = [
${body}
];

// Villancicos que NO se muestran (ids). Puedes quitar o agregar ids aquí.
export const VILLANCICOS_OCULTOS = ${JSON.stringify(loadHidden())};
`;
}
async function backupRepo() {
  if (!hasChanges()) return toast("Aún no tienes cambios guardados");
  try { await navigator.clipboard.writeText(repoFileText()); toast("Copiado. Pégalo en villancicos-extra.js"); } catch (e) { toast("No se pudo copiar"); }
}
let pendingImport = null;
function openBackup() {
  sheetShell(`<h3>Respaldo y compartir</h3>
    <p>Tus letras y los villancicos que quitas se guardan solo en este dispositivo. Para verlos en otro, comparte el enlace y ábrelo allá.</p>
    <div class="sheet-btns" style="margin-bottom:1rem"><button class="btn gold" data-act="bk-share">Compartir enlace</button><button class="btn outline" data-act="bk-copy">Copiar respaldo</button><button class="btn outline" data-act="bk-repo">Copiar para GitHub</button></div>
    <textarea id="bk-in" style="min-height:7rem" placeholder="Para importar: pega aquí el enlace o el respaldo del otro dispositivo…" spellcheck="false"></textarea>
    <div class="sheet-btns"><button class="btn navy" data-act="bk-import">Importar</button><button class="btn outline" data-act="sheet-close">Cerrar</button></div>
    <p class="hint2" style="margin:.8rem 0 0"><b>Copiar para GitHub</b> genera el archivo <b>villancicos-extra.js</b> completo con tus letras y los villancicos quitados. Pégalo en tu repositorio (reemplazando todo el contenido) y los verán todos los dispositivos.</p>`);
}
async function backupShare() {
  if (!hasChanges()) return toast("Aún no tienes cambios guardados");
  const url = await backupLink();
  if (navigator.share) { try { await navigator.share({ title: "Mis villancicos", text: "Abre este enlace para importar mis villancicos:", url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(url); toast("Enlace copiado. Ábrelo en el otro dispositivo"); } catch (e) { toast("No se pudo copiar el enlace"); }
}
async function backupCopy() {
  if (!hasChanges()) return toast("Aún no tienes cambios guardados");
  try { await navigator.clipboard.writeText(await backupLink()); toast("Respaldo copiado ✓"); } catch (e) { toast("No se pudo copiar"); }
}
async function backupImportText() {
  const t = ($("#bk-in") || {}).value || "";
  if (!t.trim()) return toast("Pega primero el enlace o el respaldo");
  try { const d = await unpackBackup(t); const n = applyBackup(d); closeSheet(); refreshSongs(); toast(n ? `${n} villancico${n > 1 ? "s" : ""} importado${n > 1 ? "s" : ""} ✓` : "Respaldo aplicado ✓"); }
  catch (e) { toast("El respaldo no es válido"); }
}
function startImport(payload) {
  unpackBackup(payload).then((d) => {
    history.replaceState(null, "", "#/villancicos");
    const n = Object.values(d.custom || {}).map(cleanSong).filter(Boolean).length, h = Array.isArray(d.hidden) ? d.hidden.length : 0;
    if (!n && !h) return toast("El enlace no tiene villancicos");
    pendingImport = d;
    sheetShell(`<h3>Importar villancicos</h3><p>Este enlace trae ${n} villancico${n === 1 ? "" : "s"} guardado${n === 1 ? "" : "s"}${h ? ` y ${h} quitado${h === 1 ? "" : "s"} de la lista` : ""}. Se agregarán o actualizarán en este dispositivo.</p>
      <div class="sheet-btns"><button class="btn gold" data-act="bk-import-ok">Importar</button><button class="btn outline" data-act="sheet-close">Cancelar</button></div>`);
  }).catch(() => { history.replaceState(null, "", "#/villancicos"); toast("El enlace no es válido"); });
}
function openSheet(id) {
  closeSheet();
  const v = id ? allSongs().find((x) => x.id === id) : null;
  sheetCtx = { id: id || null, cat: v ? v.categoria : "Mis villancicos", base: !!(v && BASE_SONGS.some((b) => b.id === v.id)), custom: !!(v && v.custom) };
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-scrim" data-act="sheet-close"></div>
    <div class="sheet" id="sheet" role="dialog" aria-label="Letra del villancico">
      <h3>${v ? "Letra de " + esc(v.titulo) : "Agregar villancico"}</h3>
      <input id="sh-title" type="text" placeholder="Título del villancico" value="${v ? esc(v.titulo) : ""}"${v ? " disabled" : ""} autocomplete="off">
      <textarea id="sh-text" placeholder="Pega aquí la letra…" spellcheck="false">${v && v.secciones && v.secciones.length ? esc(lyricsToText(v.secciones)) : ""}</textarea>
      <p class="hint2">Separa las estrofas con una línea en blanco. Si un bloque es el coro, escribe <b>Coro:</b> al inicio.</p>
      <div class="sheet-btns"><button class="btn gold" data-act="song-save">Guardar</button>
        <button class="btn outline" data-act="song-copy">Copiar código</button>
        <button class="btn outline" data-act="sheet-close">Cancelar</button>
        ${sheetCtx.custom ? '<button class="btn outline danger" data-act="song-del">Quitar letra guardada</button>' : ""}</div>
    </div>`);
  setTimeout(() => { const f = v ? $("#sh-text") : $("#sh-title"); if (f) f.focus(); }, 350);
}
function sheetData() {
  const titulo = $("#sh-title").value.trim(), secciones = parseLyrics($("#sh-text").value);
  const id = sheetCtx.id || (titulo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36));
  return { id, titulo, categoria: sheetCtx.cat, secciones };
}
function saveSheet() {
  const d = sheetData();
  if (!d.titulo) return toast("Escribe el título");
  if (!d.secciones.length) return toast("Pega la letra del villancico");
  const c = loadCustom(); c[d.id] = d; saveCustom(c);
  closeSheet(); refreshSongs(d.id); toast("Villancico guardado ✓"); buzz(12);
  setTimeout(() => { const o = $(`details[data-id="${d.id}"]`); if (o) o.scrollIntoView({ block: "start", behavior: "smooth" }); }, 300);
}
function copySheet() {
  const d = sheetData();
  if (!d.titulo || !d.secciones.length) return toast("Falta el título o la letra");
  const txt = JSON.stringify(d, null, 2);
  const ok = () => toast("Código copiado. Pégalo en villancicos-extra.js");
  try { navigator.clipboard.writeText(txt).then(ok, () => toast("No se pudo copiar")); } catch (e) { toast("No se pudo copiar"); }
}
function delSheet() {
  const c = loadCustom(); if (sheetCtx && c[sheetCtx.id]) { delete c[sheetCtx.id]; saveCustom(c); }
  closeSheet(); refreshSongs(); toast("Letra quitada");
}

function songHtml(v) {
  if (!v.secciones || !v.secciones.length)
    return `<div class="sec-estrofa"><p class="hint" style="text-align:left">Letra pendiente.</p><button class="btn gold" data-act="song-edit" data-id="${esc(v.id)}">Pegar letra</button></div>`;
  return v.secciones.map((s, k) => s.tipo === "coro"
    ? `<div class="sec-coro" style="--k:${k}"><span class="qlabel">Coro</span><p>${nl(s.texto)}</p></div>`
    : `<div class="sec-estrofa" style="--k:${k}"><p>${nl(s.texto)}</p></div>`).join("");
}
function songList(q, openId) {
  const nq = norm(q.trim());
  const list = allSongs().filter((v) => !nq ||
    norm(v.titulo + " " + v.categoria + " " + v.secciones.map((s) => s.texto).join(" ")).includes(nq));
  const nh = allSongs(true).filter((v) => v.hidden).length;
  const foot = nh ? `<button class="btn outline" style="width:100%;margin-top:.4rem" data-act="song-restore-open">Restaurar villancicos quitados (${nh})</button>` : "";
  if (!list.length) return `<p class="hint" style="padding:1.5rem 0">${nq ? `No se encontraron villancicos para «${esc(q)}».` : "No hay villancicos en la lista."}</p>` + foot;
  return list.map((v, i) => `<details class="xcard rise" style="--i:${Math.min(i, 8)}" data-id="${esc(v.id)}"${(nq || v.id === openId) ? " open" : ""}>
    <summary><span><b>${esc(v.titulo)}</b><small>${esc(v.categoria)}${v.custom ? " · Guardado en tu dispositivo" : ""}</small></span>${IC.chev}</summary><div class="xbody">${playerHtml(songSrc(v))}${songHtml(v)}<div class="songtools">${v.secciones && v.secciones.length ? `<button class="btn outline" data-act="song-edit" data-id="${esc(v.id)}">Editar letra</button>` : ""}<button class="btn outline danger" data-act="song-hide" data-id="${esc(v.id)}">Quitar de la lista</button></div></div></details>`).join("") + foot;
}
function viewVillancicos(openId) {
  return {
    html: `<div class="view">${snow(22)}${topbar("Villancicos")}${garland()}<div style="padding-top:.6rem">
    <div class="searchbox rise" style="--i:0"><input id="q" type="search" placeholder="Buscar villancico o letra…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Buscar villancico"></div>
    <div class="row rise" style="--i:1;margin-bottom:.9rem"><button class="btn outline" style="flex:1" data-act="song-add">＋ Agregar villancico</button><button class="btn outline" style="flex:1" data-act="backup">⇄ Respaldo</button></div>
    <div id="songs">${songList("", openId)}</div></div>
    <button id="autoscroll" class="autobtn" data-act="auto">▶ Desplazar</button></div>`,
    mount() {
      apInit(app);
      const o = $("details[open][data-id]");
      if (o && openId) setTimeout(() => o.scrollIntoView({ block: "start", behavior: "smooth" }), 400);
    }
  };
}
function viewAcostar() {
  const a = NAVIDAD_DATA.acostadaNino;
  const rorro = allSongs().find((v) => v.id === "a-la-rorro-nino");
  return { html: `<div class="view">${snow(22)}${topbar("Acostar al Niño Dios")}${garland()}<div style="padding-top:.6rem">
    <div class="rise" style="--i:0"><h2 style="margin-bottom:.2rem">${esc(a.titulo)}</h2><span class="label">${esc(a.subtitulo)}</span></div>
    <div style="margin-top:1rem">${a.pasos.map((t, i) => `<div class="fstep rise" style="--i:${i + 1};cursor:default">${badge(i + 1)}<span class="tx"><span>${esc(t)}</span></span></div>`).join("")}</div>
    <div class="rise" style="--i:3">${quote(a.oracion, "Oración de Nochebuena")}</div>
    <div class="card gold rise" style="--i:4"><p class="italic" style="margin:0">${esc(a.notaFinal)}</p></div>
    ${rorro ? `<a class="btn gold shimmer rise" style="--i:5;width:100%" href="#/villancicos/${esc(rorro.id)}">${IC.note} Cantar A la Rorro Niño</a>` : ""}
  </div></div>` };
}

/* ---------- enrutador ---------- */
function route() {
  closeMenu(); closeSheet(); autoStop(); apStop();
  const [name, arg] = location.hash.replace(/^#\/?/, "").split("/");
  const fresh = sessionStorage.getItem("fresh") === "1"; sessionStorage.removeItem("fresh");
  let v;
  if (name === "pray") v = viewPray(arg, fresh);
  else if (name === "prayers") v = viewPrayers();
  else if (name === "guide") v = viewGuide();
  else if (name === "map") v = viewMap();
  else if (name === "navidad") v = viewNavidad();
  else if (name === "posada") v = viewPosada();
  else if (name === "villancicos") v = viewVillancicos(arg);
  else if (name === "importar") { v = viewVillancicos(); const m0 = v.mount; v.mount = () => { if (m0) m0(); startImport(arg); }; }
  else if (name === "rosario-posada") v = viewPray("gozosos", fresh, true);
  else if (name === "acostar") v = viewAcostar();
  else v = viewHome();
  app.innerHTML = v.html;
  if (v.mount) v.mount();
  setupReveal();
  if (name !== "pray" && name !== "rosario-posada" && !(name === "villancicos" && arg)) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ---------- eventos globales ---------- */
let navs = 0;
window.addEventListener("hashchange", () => { navs++; });
const goBack = () => { if (navs > 0) { navs--; history.back(); } else location.hash = "#/"; };
document.addEventListener("click", (e) => {
  const t = e.target;
  const rb = t.closest(".btn");
  if (rb) { const r = rb.getBoundingClientRect(), sp = document.createElement("span"); sp.className = "ripple";
    sp.style.left = (e.clientX - r.left) + "px"; sp.style.top = (e.clientY - r.top) + "px"; rb.appendChild(sp); setTimeout(() => sp.remove(), 650); }
  const fresh = t.closest("[data-fresh]"); if (fresh) sessionStorage.setItem("fresh", "1");
  const zone = t.closest("[data-zone]"); if (zone) return selectZone(+zone.dataset.zone);
  const ps = t.closest(".pos"); if (ps) return togglePos(ps);
  const fs = t.closest("[data-fstep]"); if (fs) return fs.classList.toggle("done"), buzz(10);
  const grp = t.closest("[data-group]"); if (grp) { keepIdx = P ? P.i : 0; closeMenu(); location.replace("#/pray/" + grp.dataset.group); if (P && P.g.id === grp.dataset.group) route(); return; }
  const go = t.closest("[data-goto]"); if (go) { closeMenu(); return goTo(+go.dataset.goto); }
  const b = t.closest("[data-act]"); if (!b) return;
  switch (b.dataset.act) {
    case "fs-": sizeIdx = Math.max(0, sizeIdx - 1); store.set("fs", sizeIdx); applySettings(); break;
    case "fs+": sizeIdx = Math.min(SIZES.length - 1, sizeIdx + 1); store.set("fs", sizeIdx); applySettings(); break;
    case "theme": theme = theme === "dark" ? "light" : "dark"; store.set("theme", theme); applySettings(); break;
    case "back": goBack(); break;
    case "exit": goBack(); break;
    case "auto": autoCycle(); break;
    case "ap-play": apPlay(b.closest(".aplayer")); break;
    case "ap-restart": apRestart(b.closest(".aplayer")); break;
    case "backup": openBackup(); break;
    case "bk-share": backupShare(); break;
    case "bk-copy": backupCopy(); break;
    case "bk-repo": backupRepo(); break;
    case "bk-import": backupImportText(); break;
    case "bk-import-ok": { const n = applyBackup(pendingImport); pendingImport = null; closeSheet(); refreshSongs(); toast(`${n} villancico${n === 1 ? "" : "s"} importado${n === 1 ? "" : "s"} ✓`); break; }
    case "song-hide": openConfirm(b.dataset.id); break;
    case "song-hide-ok": hideSong(b.dataset.id); break;
    case "song-restore-open": openRestore(); break;
    case "song-restore": restoreSong(b.dataset.id); break;
    case "song-restore-all": restoreAll(); break;
    case "song-add": openSheet(null); break;
    case "song-edit": openSheet(b.dataset.id); break;
    case "song-save": saveSheet(); break;
    case "song-copy": copySheet(); break;
    case "song-del": delSheet(); break;
    case "sheet-close": closeSheet(); break;
    case "pos-reset": $$(".pos").forEach((c) => c.classList.remove("done")); syncPos(true); break;
    case "menu": openMenu(); break;
    case "menu-close": closeMenu(); break;
    case "prev": goTo(P.i - 1, -1); break;
    case "next": if (P.i === P.steps.length - 1) { const pos = P.posada; P = null; location.hash = pos ? "#/posada" : "#/"; } else goTo(P.i + 1, 1); break;
    case "undo": if ((P.counts[P.i] || 0) > 0) { P.counts[P.i]--; buzz(8); syncDecade(false); } break;
    case "reset": P.counts[P.i] = 0; buzz(8); syncDecade(false); break;
  }
});
document.addEventListener("change", (e) => {
  if (e.target.classList.contains("ap-seek")) return apSeekCommit(e.target);
  if (e.target.id !== "songsel" || !P) return;
  const s = P.steps[P.i]; if (s.type !== "song") return;
  autoStop(); apStop(); P.songs[s.n] = e.target.value;
  $("#songbody").innerHTML = songBody(songFor(s.n)); apInit($("#songbody")); $("#p-lbl").textContent = stepLabel(s); buzz(8);
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") { $("#songs").innerHTML = songList(e.target.value); apGC(); apInit($("#songs")); }
  else if (e.target.classList.contains("ap-seek")) apSeekInput(e.target);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSheet();
  if (!P || !$("#stage") || ["SELECT", "INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
  if (e.key === "ArrowRight") goTo(P.i + 1, 1);
  else if (e.key === "ArrowLeft") goTo(P.i - 1, -1);
  else if (e.key === "Escape") { closeMenu(); closeSheet(); }
});

/* ---------- arranque ---------- */
applySettings();
route();

const splash = $("#splash");
if (splash) {
  if (sessionStorage.getItem("splash")) splash.remove();
  else {
    sessionStorage.setItem("splash", "1");
    splash.insertAdjacentHTML("afterbegin", stars(40));
    setTimeout(() => { splash.classList.add("out"); setTimeout(() => splash.remove(), 800); }, 2600);
  }
}

if ("serviceWorker" in navigator) {
  /* Si ya había una versión instalada, recarga una vez cuando la nueva tome el control */
  const had = !!navigator.serviceWorker.controller; let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !reloading) { reloading = true; location.reload(); } });
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((r) => r.update()).catch(() => {}));
}
