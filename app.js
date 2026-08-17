"use strict";

const STORAGE = {
  AUTH: "fll_unearthed_auth_v1",
  DATA: "fll_unearthed_data_v1",
  THEME: "fll_unearthed_theme_v1",
  SESSION_LOCAL: "fll_unearthed_session_local_v1",
  SESSION_TAB: "fll_unearthed_session_tab_v1",
};

const APP_VERSION = "1.3";
const MATCH_SECONDS = 150;
const PRECISION_POINTS = { 0: 0, 1: 10, 2: 15, 3: 25, 4: 35, 5: 50, 6: 50 };

const MISSION_DEFS = [
  {
    id: "m01", number: "01", name: "Cepillado de superficie", max: 30, noEquipment: true,
    controls: [
      { key: "m01_sediment_1", label: "Sedimento 1 retirado completamente y tocando el tapete", points: 10 },
      { key: "m01_sediment_2", label: "Sedimento 2 retirado completamente y tocando el tapete", points: 10 },
      { key: "m01_brush", label: "El cepillo no toca el sitio de excavación", points: 10 },
    ],
  },
  {
    id: "m02", number: "02", name: "Revelación de mapa", max: 30,
    controls: [
      { key: "m02_topsoil_1", label: "Sección con loop completamente retirada", points: 10 },
      { key: "m02_topsoil_2", label: "Sección deslizada hasta que el pestillo baje completamente", points: 10 },
      { key: "m02_topsoil_3", label: "Sección rotada completamente más allá de la línea", points: 10 },
    ],
    update: "Actualización 03: cada una de las tres secciones tiene un criterio de despeje diferente.",
  },
  {
    id: "m03", number: "03", name: "Exploración de minas", max: 40,
    controls: [
      { key: "m03_cart", label: "El carro de mina de tu equipo está en el terreno del oponente", points: 30 },
      { key: "m03_bonus", label: "Bono: el carro del oponente está en tu terreno", points: 10, requires: "m03_cart" },
    ],
    update: "Actualización 04: si la entrega fue válida y una interrupción del equipo oponente hace que el árbitro retire el carro, la entrega sigue contando.",
  },
  {
    id: "m04", number: "04", name: "Recuperación cuidadosa", max: 40, noEquipment: true,
    controls: [
      { key: "m04_artifact", label: "El artefacto valioso no toca la mina", points: 30 },
      { key: "m04_supports", label: "Las dos estructuras de soporte están de pie", points: 10 },
    ],
  },
  {
    id: "m05", number: "05", name: "¿Quiénes vivieron aquí?", max: 30, noEquipment: true,
    controls: [{ key: "m05_floor", label: "El suelo de la estructura está completamente horizontal", points: 30 }],
  },
  {
    id: "m06", number: "06", name: "Forja", max: 30,
    controls: [
      { key: "m06_ore_1", label: "Bloque de mineral 1 no toca la forja", points: 10 },
      { key: "m06_ore_2", label: "Bloque de mineral 2 no toca la forja", points: 10 },
      { key: "m06_ore_3", label: "Bloque de mineral 3 no toca la forja", points: 10 },
    ],
  },
  {
    id: "m07", number: "07", name: "Levantamiento de cargas pesadas", max: 30,
    controls: [{ key: "m07_millstone", label: "La piedra de molino ya no toca su base", points: 30 }],
  },
  {
    id: "m08", number: "08", name: "Silo", max: 30,
    controls: [
      { key: "m08_piece_1", label: "Pieza preservada 1 fuera del silo", points: 10 },
      { key: "m08_piece_2", label: "Pieza preservada 2 fuera del silo", points: 10 },
      { key: "m08_piece_3", label: "Pieza preservada 3 fuera del silo", points: 10 },
    ],
  },
  {
    id: "m09", number: "09", name: "¿Qué hay a la venta?", max: 30, noEquipment: true,
    controls: [
      { key: "m09_roof", label: "El techo está completamente levantado", points: 20 },
      { key: "m09_wares", label: "Los artículos del mercado están completamente levantados", points: 10 },
    ],
  },
  {
    id: "m10", number: "10", name: "Inclinación de balanza", max: 30,
    controls: [
      { key: "m10_scale", label: "La balanza está inclinada hacia el otro lado y toca el tapete", points: 20 },
      { key: "m10_pan", label: "El platillo con loop fue retirado completamente", points: 10 },
    ],
  },
  {
    id: "m11", number: "11", name: "Artefactos para pesca", max: 30, noEquipment: true,
    controls: [
      { key: "m11_artifacts", label: "Los artefactos están por encima del cúmulo de tierra", points: 20 },
      { key: "m11_bonus", label: "Bono: banderín azul al menos parcialmente hacia abajo", points: 10, requires: "m11_artifacts" },
    ],
  },
  {
    id: "m12", number: "12", name: "Operación de salvamento", max: 30, noEquipment: true,
    controls: [
      { key: "m12_sand", label: "La arena fue removida completamente", points: 20 },
      { key: "m12_raft", label: "La balsa está completamente levantada", points: 10 },
    ],
  },
  {
    id: "m13", number: "13", name: "Reconstrucción de estatua", max: 30, noEquipment: true,
    controls: [{ key: "m13_statue", label: "La estatua está completamente levantada", points: 30 }],
  },
  {
    id: "m14", number: "14", name: "Foro", max: 35, noEquipment: true,
    controls: [
      { key: "m14_brush", label: "Cepillo en el foro y tocando el tapete", points: 5 },
      { key: "m14_topsoil", label: "Capa superficial de suelo en el foro y tocando el tapete", points: 5 },
      { key: "m14_artifact", label: "Artefacto valioso en el foro y tocando el tapete", points: 5 },
      { key: "m14_cart", label: "Carro de mina del oponente en el foro y tocando el tapete", points: 5 },
      { key: "m14_ore", label: "Mineral con artefacto fosilizado en el foro y tocando el tapete", points: 5 },
      { key: "m14_millstone", label: "Piedra de molino en el foro y tocando el tapete", points: 5 },
      { key: "m14_pan", label: "Platillo de balanza en el foro y tocando el tapete", points: 5 },
    ],
  },
  {
    id: "m15", number: "15", name: "Banderines de sitio", max: 30,
    controls: [
      { key: "m15_flag_1", label: "Sitio 1: banderín al menos parcialmente dentro y tocando el tapete", points: 10 },
      { key: "m15_flag_2", label: "Sitio 2: banderín al menos parcialmente dentro y tocando el tapete", points: 10 },
      { key: "m15_flag_3", label: "Sitio 3: banderín al menos parcialmente dentro y tocando el tapete", points: 10 },
    ],
  },
];

const NO_EQUIPMENT_MISSIONS = new Set(MISSION_DEFS.filter(m => m.noEquipment).map(m => m.id));
const MAX_SCORE = 545;

let appData = loadData();
let currentView = "dashboard";
let pairBeingEdited = null;
let timerInterval = null;
let dragState = null;
let audioCtx = null;

let match = freshMatch();

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function freshMatch() {
  return {
    redPairId: null,
    bluePairId: null,
    phase: "setup",
    secondsLeft: MATCH_SECONDS,
    roundState: null,
  };
}

function defaultData() {
  return { version: APP_VERSION, pairs: [], rounds: [] };
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE.DATA);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.pairs) || !Array.isArray(parsed.rounds)) return defaultData();
    return { version: APP_VERSION, pairs: parsed.pairs, rounds: parsed.rounds };
  } catch {
    return defaultData();
  }
}

function saveData() {
  localStorage.setItem(STORAGE.DATA, JSON.stringify(appData));
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function uuid() {
  if (crypto?.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(iso, withTime = true) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("es-CO", withTime
    ? { dateStyle: "medium", timeStyle: "short" }
    : { dateStyle: "medium" }).format(d);
}

function initials(text) {
  const parts = String(text || "?").trim().split(/\s+/).filter(Boolean);
  return (parts[0]?.[0] || "?") + (parts[1]?.[0] || "");
}

function average(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function stdDev(values) {
  if (values.length < 2) return null;
  const avg = average(values);
  return Math.sqrt(values.reduce((sum, x) => sum + ((x - avg) ** 2), 0) / values.length);
}

function toast(message, type = "success") {
  const host = $("#toastHost");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

/* ---------------- Theme ---------------- */
function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0f1512" : "#f4f1ea");
  localStorage.setItem(STORAGE.THEME, next);
  const icon = next === "dark" ? "☀" : "☾";
  if ($("#themeToggle")) $("#themeToggle").textContent = icon;
  if ($("#authThemeToggle")) $("#authThemeToggle").textContent = icon;
}

function initTheme() {
  const stored = localStorage.getItem(STORAGE.THEME);
  const preferred = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light";
  applyTheme(stored || preferred);
}

function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

/* ---------------- Local auth ---------------- */
function bytesToBase64(bytes) {
  let binary = "";
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary);
}

function base64ToBytes(str) {
  const binary = atob(str);
  return Uint8Array.from(binary, ch => ch.charCodeAt(0));
}

async function derivePassword(password, saltB64) {
  if (!crypto?.subtle) {
    let h = 2166136261;
    const text = `${saltB64}|${password}`;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return `fallback-${(h >>> 0).toString(16)}`;
  }
  const keyMaterial = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), { name: "PBKDF2" }, false, ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: base64ToBytes(saltB64), iterations: 120000, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return bytesToBase64(new Uint8Array(bits));
}

function getAuth() {
  try { return JSON.parse(localStorage.getItem(STORAGE.AUTH) || "null"); }
  catch { return null; }
}

async function createLocalAuth(username, password) {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const saltB64 = bytesToBase64(salt);
  const hash = await derivePassword(password, saltB64);
  const record = { username: username.trim(), usernameKey: username.trim().toLowerCase(), salt: saltB64, hash };
  localStorage.setItem(STORAGE.AUTH, JSON.stringify(record));
  return record;
}

async function verifyLocalAuth(username, password) {
  const auth = getAuth();
  if (!auth) return false;
  if (username.trim().toLowerCase() !== auth.usernameKey) return false;
  return (await derivePassword(password, auth.salt)) === auth.hash;
}

function setSession(remember) {
  sessionStorage.removeItem(STORAGE.SESSION_TAB);
  localStorage.removeItem(STORAGE.SESSION_LOCAL);
  if (remember) localStorage.setItem(STORAGE.SESSION_LOCAL, "1");
  else sessionStorage.setItem(STORAGE.SESSION_TAB, "1");
}

function isSessionActive() {
  return localStorage.getItem(STORAGE.SESSION_LOCAL) === "1" || sessionStorage.getItem(STORAGE.SESSION_TAB) === "1";
}

function clearSession() {
  localStorage.removeItem(STORAGE.SESSION_LOCAL);
  sessionStorage.removeItem(STORAGE.SESSION_TAB);
}

function configureAuthForm() {
  const exists = !!getAuth();
  $("#authEyebrow").textContent = exists ? "ACCESO LOCAL" : "PRIMERA CONFIGURACIÓN";
  $("#authTitle").textContent = exists ? "Iniciar sesión" : "Crea tu acceso";
  $("#authSubtitle").textContent = exists
    ? "Ingresa al monitor de rendimiento de tu equipo."
    : "Crea un usuario y una contraseña. Se guardarán únicamente en este navegador.";
  $("#authSubmit").textContent = exists ? "Entrar" : "Crear acceso y entrar";
  $("#confirmPasswordGroup").classList.toggle("hidden", exists);
  $("#resetAccessBtn").classList.toggle("hidden", !exists);
  $("#authPassword").setAttribute("autocomplete", exists ? "current-password" : "new-password");
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const username = $("#authUsername").value.trim();
  const password = $("#authPassword").value;
  if (!username || password.length < 4) {
    toast("Usa un usuario y una contraseña de al menos 4 caracteres.", "error");
    return;
  }

  const button = $("#authSubmit");
  button.disabled = true;
  button.textContent = "Verificando…";
  try {
    if (!getAuth()) {
      const confirmPassword = $("#authPasswordConfirm").value;
      if (password !== confirmPassword) {
        toast("Las contraseñas no coinciden.", "error");
        return;
      }
      await createLocalAuth(username, password);
      setSession($("#rememberSession").checked);
      toast("Acceso local creado.");
      showApp();
    } else {
      const valid = await verifyLocalAuth(username, password);
      if (!valid) {
        toast("Usuario o contraseña incorrectos.", "error");
        return;
      }
      setSession($("#rememberSession").checked);
      showApp();
    }
  } catch (err) {
    console.error(err);
    toast("No fue posible procesar el acceso local.", "error");
  } finally {
    configureAuthForm();
    button.disabled = false;
  }
}

function resetAccessOnly() {
  if (!confirm("Esto eliminará el usuario y la contraseña locales, pero conservará las parejas y el historial. ¿Continuar?")) return;
  localStorage.removeItem(STORAGE.AUTH);
  clearSession();
  $("#authForm").reset();
  configureAuthForm();
  toast("Acceso restablecido. Crea uno nuevo.");
}

function showApp() {
  $("#authScreen").classList.add("hidden");
  $("#appShell").classList.remove("hidden");
  const auth = getAuth();
  $("#currentUser").textContent = auth?.username || "Usuario";
  $(".user-avatar").textContent = initials(auth?.username || "U").slice(0, 2).toUpperCase();
  navigate("dashboard");
}

function logout() {
  clearSession();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  match = freshMatch();
  $("#appShell").classList.add("hidden");
  $("#authScreen").classList.remove("hidden");
  $("#authPassword").value = "";
  configureAuthForm();
}

/* ---------------- Navigation ---------------- */
const VIEW_META = {
  dashboard: ["CENTRO DE CONTROL", "Resumen"],
  pairs: ["CONFIGURACIÓN DEL EQUIPO", "Parejas"],
  match: ["ENTRENAMIENTO", "Mesa y partida"],
  history: ["REGISTRO DE SESIONES", "Historial"],
  stats: ["ANÁLISIS DE RENDIMIENTO", "Estadísticas"],
  data: ["RESPALDO Y PORTABILIDAD", "Datos"],
};

function navigate(view) {
  currentView = VIEW_META[view] ? view : "dashboard";
  $$(".view").forEach(el => el.classList.remove("active"));
  $(`#${currentView}View`)?.classList.add("active");
  $$(".nav-item").forEach(btn => btn.classList.toggle("active", btn.dataset.view === currentView));
  $("#viewEyebrow").textContent = VIEW_META[currentView][0];
  $("#viewTitle").textContent = VIEW_META[currentView][1];
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCurrentView() {
  if (currentView === "dashboard") renderDashboard();
  if (currentView === "pairs") renderPairs();
  if (currentView === "match") renderMatch();
  if (currentView === "history") renderHistory();
  if (currentView === "stats") renderStats();
  if (currentView === "data") renderData();
}

/* ---------------- Pair management ---------------- */
function handlePairSubmit(event) {
  event.preventDefault();
  const id = $("#pairEditId").value;
  const name = $("#pairName").value.trim();
  const memberOne = $("#memberOne").value.trim();
  const memberTwo = $("#memberTwo").value.trim();
  if (!name || !memberOne || !memberTwo) return;

  const duplicate = appData.pairs.find(p => p.name.toLowerCase() === name.toLowerCase() && p.id !== id);
  if (duplicate) {
    toast("Ya existe una pareja con ese nombre.", "error");
    return;
  }

  if (id) {
    const pair = appData.pairs.find(p => p.id === id);
    if (pair) Object.assign(pair, { name, memberOne, memberTwo, updatedAt: new Date().toISOString() });
    toast("Pareja actualizada.");
  } else {
    appData.pairs.push({ id: uuid(), name, memberOne, memberTwo, createdAt: new Date().toISOString() });
    toast("Pareja creada.");
  }
  saveData();
  resetPairForm();
  renderPairs();
}

function resetPairForm() {
  pairBeingEdited = null;
  $("#pairForm").reset();
  $("#pairEditId").value = "";
  $("#pairFormTitle").textContent = "Nueva pareja";
  $("#pairSubmitBtn").textContent = "Crear pareja";
  $("#pairCancelEdit").classList.add("hidden");
}

function editPair(id) {
  const pair = appData.pairs.find(p => p.id === id);
  if (!pair) return;
  pairBeingEdited = id;
  $("#pairEditId").value = pair.id;
  $("#pairName").value = pair.name;
  $("#memberOne").value = pair.memberOne;
  $("#memberTwo").value = pair.memberTwo;
  $("#pairFormTitle").textContent = "Editar pareja";
  $("#pairSubmitBtn").textContent = "Guardar cambios";
  $("#pairCancelEdit").classList.remove("hidden");
  $("#pairName").focus();
}

function deletePair(id) {
  const pair = appData.pairs.find(p => p.id === id);
  if (!pair) return;
  if (!confirm(`¿Eliminar la pareja “${pair.name}”? El historial ya guardado conservará sus datos.`)) return;
  appData.pairs = appData.pairs.filter(p => p.id !== id);
  if (match.redPairId === id) match.redPairId = null;
  if (match.bluePairId === id) match.bluePairId = null;
  saveData();
  renderPairs();
  toast("Pareja eliminada.");
}

function renderPairs() {
  $("#pairCountBadge").textContent = `${appData.pairs.length} ${appData.pairs.length === 1 ? "pareja" : "parejas"}`;
  const host = $("#pairCards");
  if (!appData.pairs.length) {
    host.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">♟</div><h4>Aún no hay parejas</h4><p>Crea la primera pareja indicando su nombre y los dos integrantes.</p></div>`;
    return;
  }
  host.innerHTML = appData.pairs.map(pair => `
    <article class="pair-card">
      <div class="pair-card-head">
        <div class="pair-avatar">${esc(initials(pair.name).toUpperCase())}</div>
        <div><h4>${esc(pair.name)}</h4><p>${esc(pair.memberOne)} · ${esc(pair.memberTwo)}</p></div>
      </div>
      <div class="pair-card-actions">
        <button class="small-button" type="button" data-edit-pair="${esc(pair.id)}">Editar</button>
        <button class="small-button danger" type="button" data-delete-pair="${esc(pair.id)}">Eliminar</button>
      </div>
    </article>`).join("");
}

/* ---------------- Performance aggregates ---------------- */
function pairSnapshot(pair) {
  return pair ? { id: pair.id, name: pair.name, memberOne: pair.memberOne, memberTwo: pair.memberTwo } : null;
}

function getRoundScore(round) {
  if (round && Number.isFinite(Number(round.score))) return Number(round.score);
  // Compatibilidad con lanzadas antiguas: conserva el mayor puntaje registrado.
  const legacy = [round?.red?.score, round?.blue?.score].map(Number).filter(Number.isFinite);
  return legacy.length ? Math.max(...legacy) : 0;
}

function getRoundState(round) {
  if (round?.state) return round.state;
  // Compatibilidad con registros de la versión anterior: usa el estado
  // correspondiente al puntaje más alto, ya que la base no diligenciada
  // normalmente quedaba en 50 puntos por las fichas de precisión.
  const redScore = Number(round?.red?.score);
  const blueScore = Number(round?.blue?.score);
  if (Number.isFinite(redScore) || Number.isFinite(blueScore)) {
    if (Number.isFinite(blueScore) && (!Number.isFinite(redScore) || blueScore > redScore)) {
      return round?.blue?.state || round?.red?.state || null;
    }
    return round?.red?.state || round?.blue?.state || null;
  }
  return round?.red?.state || round?.blue?.state || null;
}

function getParticipations() {
  const rows = [];
  appData.rounds.forEach(round => {
    const score = getRoundScore(round);
    const state = getRoundState(round);
    if (round.red?.pair) rows.push({ roundId: round.id, roundNumber: round.number, date: round.date, base: "Roja", score, pair: round.red.pair, state });
    if (round.blue?.pair) rows.push({ roundId: round.id, roundNumber: round.number, date: round.date, base: "Azul", score, pair: round.blue.pair, state });
  });
  return rows;
}

function aggregatePairs() {
  const map = new Map();
  getParticipations().forEach(row => {
    const key = row.pair.id || `${row.pair.name}|${row.pair.memberOne}|${row.pair.memberTwo}`;
    if (!map.has(key)) map.set(key, { pair: row.pair, records: [] });
    map.get(key).records.push(row);
  });
  return [...map.values()].map(entry => {
    const scores = entry.records.map(r => Number(r.score) || 0);
    return {
      pair: entry.pair,
      records: entry.records.sort((a, b) => new Date(a.date) - new Date(b.date)),
      runs: scores.length,
      best: scores.length ? Math.max(...scores) : 0,
      avg: average(scores),
      sd: stdDev(scores),
      last: scores.length ? scores[scores.length - 1] : 0,
    };
  });
}

function bestPairStats() {
  return aggregatePairs().sort((a, b) => b.best - a.best || b.avg - a.avg)[0] || null;
}

function mostConsistent() {
  return aggregatePairs().filter(x => x.runs >= 2 && x.avg > 0).sort((a, b) => (a.sd ?? Infinity) - (b.sd ?? Infinity))[0] || null;
}

/* ---------------- Dashboard ---------------- */
function renderDashboard() {
  const host = $("#dashboardView");
  const aggs = aggregatePairs().sort((a, b) => b.best - a.best || b.avg - a.avg);
  const consistent = mostConsistent();
  const allScores = appData.rounds.map(getRoundScore);
  const avg = allScores.length ? Math.round(average(allScores)) : 0;
  const bestRound = appData.rounds.reduce((best, round) => {
    if (!best) return round;
    const roundScore = getRoundScore(round);
    const bestScore = getRoundScore(best);
    if (roundScore > bestScore) return round;
    if (roundScore === bestScore && new Date(round.date) > new Date(best.date)) return round;
    return best;
  }, null);
  const bestScore = bestRound ? getRoundScore(bestRound) : 0;
  const recent = [...appData.rounds].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0,5);

  host.innerHTML = `
    <div class="hero-row">
      <article class="hero-card">
        <span class="eyebrow">ENTRENAMIENTO UNEARTHED</span>
        <h3>Convierte cada ronda en información útil.</h3>
        <p>Asigna las parejas a las dos bases inferiores, ejecuta el cronómetro oficial de 2:30 y registra las misiones para comparar rendimiento y consistencia.</p>
        <div class="hero-actions">
          <button class="primary-button" type="button" data-go="match">Preparar nueva partida</button>
          <button class="ghost-button" type="button" data-go="pairs">Gestionar parejas</button>
        </div>
      </article>
      <article class="quick-card">
        <div><span class="eyebrow">MEJOR REGISTRO</span><div class="big-number">${bestScore}</div><h4>${bestRound ? `${esc(bestRound.red.pair.name)} + ${esc(bestRound.blue.pair.name)}` : "Sin registros"}</h4></div>
        <p>${bestRound ? `🔴 ${esc(bestRound.red.pair.name)} · 🔵 ${esc(bestRound.blue.pair.name)} · Lanzada #${bestRound.number}` : "Completa tu primera ronda para empezar a medir el desempeño."}</p>
      </article>
    </div>

    <div class="metric-grid">
      <article class="metric-card"><span class="metric-label">Parejas activas</span><strong>${appData.pairs.length}</strong><small>configuradas</small></article>
      <article class="metric-card"><span class="metric-label">Lanzadas guardadas</span><strong>${appData.rounds.length}</strong><small>sesiones de 2:30</small></article>
      <article class="metric-card"><span class="metric-label">Promedio de rondas</span><strong>${avg}</strong><small>puntaje de la cuadrilla</small></article>
      <article class="metric-card"><span class="metric-label">Más consistente</span><strong style="font-size:1.08rem;margin-top:12px">${consistent ? esc(consistent.pair.name) : "—"}</strong><small>${consistent ? `σ ${consistent.sd.toFixed(1)} pts` : "requiere ≥ 2 registros"}</small></article>
    </div>

    <div class="section-grid dashboard-grid">
      <article class="panel">
        <div class="panel-heading"><div><span class="eyebrow">ÚLTIMAS SESIONES</span><h3>Historial reciente de cuadrillas</h3></div><button class="small-button" data-go="history" type="button">Ver todo</button></div>
        ${recent.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Fecha</th><th>Base roja</th><th>Base azul</th><th>Puntos totales</th></tr></thead><tbody>${recent.map(r => `
          <tr><td>${esc(formatDate(r.date))}</td><td>${esc(r.red.pair.name)}</td><td>${esc(r.blue.pair.name)}</td><td class="score-number">${getRoundScore(r)}</td></tr>`).join("")}</tbody></table></div>`
          : `<div class="empty-state"><div class="empty-icon">⏱</div><h4>Sin lanzadas guardadas</h4><p>Tu historial aparecerá aquí después de registrar la primera partida.</p><button class="primary-button" data-go="match" type="button">Ir a la mesa</button></div>`}
      </article>
      <article class="panel">
        <div class="panel-heading"><div><span class="eyebrow">LEADERBOARD</span><h3>Mejor desempeño por pareja</h3></div><span class="badge green">Rondas participadas</span></div>
        ${aggs.length ? `<div class="leader-list">${aggs.slice(0,6).map((x,i) => `
          <div class="leader-row"><div class="rank-medal">${i+1}</div><div><h4>${esc(x.pair.name)}</h4><p>${x.runs} ${x.runs===1?"ronda":"rondas"} · prom. ${Math.round(x.avg)} pts en rondas donde participó</p></div><div class="leader-score"><strong>${x.best}</strong><small>pts</small></div></div>`).join("")}</div>`
          : `<div class="empty-state"><p>El ranking se construirá automáticamente con las lanzadas guardadas.</p></div>`}
      </article>
    </div>`;
}

/* ---------------- Match drag & drop ---------------- */
function getPair(id) { return appData.pairs.find(p => p.id === id) || null; }

function assignPair(pairId, zone) {
  if (match.phase !== "setup") return;
  if (!getPair(pairId)) return;
  if (zone === "red") {
    if (match.bluePairId === pairId) match.bluePairId = null;
    match.redPairId = pairId;
  } else if (zone === "blue") {
    if (match.redPairId === pairId) match.redPairId = null;
    match.bluePairId = pairId;
  } else if (zone === "pool") {
    if (match.redPairId === pairId) match.redPairId = null;
    if (match.bluePairId === pairId) match.bluePairId = null;
  }
  renderMatch();
}

function pairDragCard(pair, inPool = true) {
  return `<div class="pair-drag-card" data-pair-drag="${esc(pair.id)}" tabindex="0" role="button" aria-label="Arrastrar ${esc(pair.name)}">
    <strong>${esc(pair.name)}</strong><span>${esc(pair.memberOne)} · ${esc(pair.memberTwo)}</span>
    ${inPool ? `<div class="assign-shortcuts"><button class="assign-red" type="button" data-quick-assign="red" data-pair="${esc(pair.id)}">Base roja</button><button class="assign-blue" type="button" data-quick-assign="blue" data-pair="${esc(pair.id)}">Base azul</button></div>` : ""}
  </div>`;
}

function assignedSlot(pair, zone) {
  const colorLabel = zone === "red" ? "Base roja · Home izquierda" : "Base azul · Home derecha";
  return `<div class="home-assigned" data-pair-drag="${esc(pair.id)}">
      <span class="base-label">${colorLabel}</span><h4>${esc(pair.name)}</h4><p>${esc(pair.memberOne)} · ${esc(pair.memberTwo)}</p>
      <button type="button" data-unassign="${esc(pair.id)}">Quitar</button>
    </div>`;
}

function renderMatch() {
  const host = $("#matchView");
  if (match.phase === "running") { renderTimer(); return; }
  if (match.phase === "scoring") { renderScoring(); return; }

  const redPair = getPair(match.redPairId);
  const bluePair = getPair(match.bluePairId);
  const assigned = new Set([match.redPairId, match.bluePairId].filter(Boolean));
  const pool = appData.pairs.filter(p => !assigned.has(p.id));
  const canStart = !!redPair && !!bluePair;

  host.innerHTML = `
    <div class="match-toolbar">
      <div><span class="eyebrow">PASO 1 · ASIGNACIÓN</span><h3 style="margin:0">Arrastra una pareja a cada esquina inferior</h3><p>La base roja corresponde a Home izquierda y la azul a Home derecha. Cada cuadrilla conservará completo el puntaje total que logre en esa ronda.</p></div>
      <span class="badge ${canStart ? "green" : ""}">${canStart ? "Mesa lista" : "Faltan asignaciones"}</span>
    </div>

    ${appData.pairs.length < 2 ? `<div class="panel" style="margin-bottom:15px"><div class="empty-state"><div class="empty-icon">♟</div><h4>Necesitas al menos dos parejas</h4><p>Crea dos parejas antes de iniciar una partida con ambas bases.</p><button class="primary-button" type="button" data-go="pairs">Crear parejas</button></div></div>` : `
      <div class="pair-pool ${pool.length ? "" : "empty"}" data-dropzone="pool">${pool.map(p => pairDragCard(p, true)).join("")}</div>
      <div class="game-table-shell">
        <div class="game-table training-table" aria-label="Mesa visual de entrenamiento UNEARTHED">
          <div class="field-mat" aria-hidden="true">
            <div class="terrain-river"></div>
            <div class="terrain-dig dig-a"></div>
            <div class="terrain-dig dig-b"></div>
            <div class="terrain-dig dig-c"></div>
            <div class="terrain-ruin ruin-a"></div>
            <div class="terrain-ruin ruin-b"></div>
            <div class="terrain-path path-a"></div>
            <div class="terrain-path path-b"></div>
            <div class="field-logo"><strong>UNEARTHED</strong><span>TRAINING TABLE</span></div>
          </div>
          <div class="table-badge">Mesa UNEARTHED · entrenamiento</div>
          <div class="table-hint-banner">Arrastra cada pareja a su base</div>
          <div class="home-zone home-red" data-dropzone="red"><div class="home-slot">${redPair ? assignedSlot(redPair, "red") : `<div class="slot-placeholder"><strong>🔴 Base roja</strong><span>Arrastra una pareja aquí</span></div>`}</div></div>
          <div class="home-zone home-blue" data-dropzone="blue"><div class="home-slot">${bluePair ? assignedSlot(bluePair, "blue") : `<div class="slot-placeholder"><strong>🔵 Base azul</strong><span>Arrastra una pareja aquí</span></div>`}</div></div>
        </div>
      </div>
      <div class="match-actions"><span class="match-hint">También puedes usar los botones “Base roja / Base azul” de cada tarjeta en celular o tablet.</span><div class="match-actions-right"><button class="ghost-button" type="button" data-clear-table>Limpiar mesa</button><button class="primary-button" type="button" data-start-match ${canStart ? "" : "disabled"}>Iniciar partida · 2:30</button></div></div>
    `}`;
}

function beginPointerDrag(event) {
  if (match.phase !== "setup") return;
  if (event.target.closest("button")) return;
  const card = event.target.closest("[data-pair-drag]");
  if (!card) return;
  const pairId = card.dataset.pairDrag;
  if (!getPair(pairId)) return;
  event.preventDefault();
  const rect = card.getBoundingClientRect();
  const ghost = card.cloneNode(true);
  ghost.classList.add("drag-ghost");
  ghost.style.left = `${rect.left}px`;
  ghost.style.top = `${rect.top}px`;
  ghost.querySelectorAll("button").forEach(b => b.remove());
  document.body.appendChild(ghost);
  dragState = { pairId, ghost, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
  movePointerDrag(event);
}

function movePointerDrag(event) {
  if (!dragState) return;
  dragState.ghost.style.left = `${event.clientX - dragState.offsetX}px`;
  dragState.ghost.style.top = `${event.clientY - dragState.offsetY}px`;
  $$("[data-dropzone]").forEach(z => z.classList.remove("drag-over"));
  const under = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-dropzone]");
  under?.classList.add("drag-over");
}

function endPointerDrag(event) {
  if (!dragState) return;
  const under = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-dropzone]");
  const zone = under?.dataset.dropzone;
  const pairId = dragState.pairId;
  dragState.ghost.remove();
  dragState = null;
  $$("[data-dropzone]").forEach(z => z.classList.remove("drag-over"));
  if (zone) assignPair(pairId, zone);
}

/* ---------------- Timer & audio ---------------- */
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(frequency = 500, duration = .1, type = "sine", gainValue = .16) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) { console.warn("Audio no disponible", err); }
}

function horn() {
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    [220, 277, 330].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * .92, now + 1.05);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(.11 / (i + 1), now + .04);
      gain.gain.setValueAtTime(.11 / (i + 1), now + .72);
      gain.gain.exponentialRampToValueAtTime(.0001, now + 1.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.22);
    });
  } catch (err) { console.warn("Audio no disponible", err); }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function startMatch() {
  if (!match.redPairId || !match.bluePairId || match.phase !== "setup") return;
  getAudioCtx();
  match.phase = "countdown";
  const overlay = document.createElement("div");
  overlay.className = "countdown-overlay";
  overlay.innerHTML = `<div class="countdown-value">3</div>`;
  document.body.appendChild(overlay);
  const value = $(".countdown-value", overlay);
  for (const step of [3,2,1]) {
    value.className = "countdown-value";
    value.textContent = step;
    value.style.animation = "none";
    void value.offsetHeight;
    value.style.animation = "";
    tone(step === 1 ? 650 : 520, .12, "sine", .18);
    await sleep(780);
  }
  value.className = "countdown-value lego";
  value.textContent = "LEGO!";
  value.style.animation = "none";
  void value.offsetHeight;
  value.style.animation = "";
  tone(900, .26, "square", .12);
  await sleep(720);
  overlay.remove();

  match.phase = "running";
  match.secondsLeft = MATCH_SECONDS;
  renderTimer();
  const endAt = Date.now() + MATCH_SECONDS * 1000;
  timerInterval = setInterval(() => {
    const remaining = Math.max(0, endAt - Date.now());
    match.secondsLeft = remaining / 1000;
    updateTimerDisplay();
    if (remaining <= 0) finishMatch();
  }, 100);
}

function formatTimer(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const min = Math.floor(total / 60);
  const sec = total % 60;
  return `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
}

function renderTimer() {
  const host = $("#matchView");
  const red = getPair(match.redPairId);
  const blue = getPair(match.bluePairId);
  host.innerHTML = `<div class="timer-stage"><article class="timer-card">
    <span class="eyebrow">PARTIDA EN CURSO</span>
    <div class="timer-pairs"><div class="timer-pair red">🔴 Home izquierda<strong>${esc(red?.name || "—")}</strong></div><div class="timer-pair blue">🔵 Home derecha<strong>${esc(blue?.name || "—")}</strong></div></div>
    <div id="timerRing" class="timer-ring"><div class="timer-ring-inner"><div id="timerDisplay" class="timer-display">${formatTimer(match.secondsLeft)}</div><div class="timer-state-label">Tiempo de partida</div></div></div>
    <div class="form-actions" style="justify-content:center;margin-top:24px"><button class="danger-button" type="button" data-finish-now>Finalizar ahora</button></div>
  </article></div>`;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const display = $("#timerDisplay");
  const ring = $("#timerRing");
  if (display) display.textContent = formatTimer(match.secondsLeft);
  if (ring) ring.style.setProperty("--progress", `${Math.max(0, Math.min(100, (match.secondsLeft / MATCH_SECONDS) * 100))}%`);
}

function finishMatch(force = false) {
  if (match.phase !== "running" && !force) return;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  match.secondsLeft = 0;
  match.phase = "scoring";
  match.roundState = defaultScoreState();
  horn();
  renderScoring();
  toast("Tiempo finalizado. Registra ahora las misiones de toda la ronda.");
}

function cancelScoring() {
  if (!confirm("¿Cancelar esta partida? Las puntuaciones actuales no se guardarán.")) return;
  match = freshMatch();
  renderMatch();
}

/* ---------------- Scoring ---------------- */
function defaultScoreState() {
  const state = { inspection: false, precision: 6 };
  MISSION_DEFS.forEach(m => {
    if (m.noEquipment) state[`${m.id}_noeq`] = true;
    m.controls.forEach(c => state[c.key] = false);
  });
  return state;
}

function missionScore(mission, state) {
  if (!state) return 0;
  if (mission.noEquipment && state[`${mission.id}_noeq`] === false) return 0;
  return mission.controls.reduce((sum, c) => {
    if (c.requires && !state[c.requires]) return sum;
    return sum + (state[c.key] ? c.points : 0);
  }, 0);
}

function totalScore(state) {
  if (!state) return 0;
  const missions = MISSION_DEFS.reduce((sum, m) => sum + missionScore(m, state), 0);
  return missions + (state.inspection ? 20 : 0) + (PRECISION_POINTS[state.precision] ?? 0);
}

function scoreOption(control, state) {
  const active = !!state[control.key];
  const disabled = control.requires && !state[control.requires];
  return `<button class="score-option ${active ? "active" : ""}" type="button" data-score-key="${control.key}" ${disabled ? "disabled" : ""}>
    <span class="score-check">${active ? "✓" : ""}</span><span class="option-label">${esc(control.label)}</span><b>+${control.points}</b>
  </button>`;
}

function missionCard(mission, state) {
  const value = missionScore(mission, state);
  const noeq = mission.noEquipment ? state[`${mission.id}_noeq`] !== false : true;
  return `<article class="mission-card ${noeq ? "" : "invalid"}">
    <div class="mission-head"><div><span class="mission-number">MISIÓN ${mission.number}</span><h4>${esc(mission.name)}</h4></div><div class="mission-points"><strong>${value}</strong><span>de ${mission.max}</span></div></div>
    ${mission.noEquipment ? `<button type="button" class="no-equipment-toggle ${noeq ? "good" : "bad"}" data-noeq-key="${mission.id}_noeq"><span>⚠ Restricción de no equipamiento</span><strong>${noeq ? "Cumplida" : "No cumplida · 0 pts"}</strong></button>` : ""}
    <div class="score-options">${mission.controls.map(c => scoreOption(c, state)).join("")}</div>
    ${mission.update ? `<div class="update-note"><strong>Actualización oficial:</strong> ${esc(mission.update.replace(/^Actualización \d+: /, ""))}</div>` : ""}
  </article>`;
}

function scoreSheet(state) {
  const total = totalScore(state);
  return `<div class="score-intro"><div><span class="eyebrow">PUNTAJE DE LA CUADRILLA</span><h3>Resultado de la ronda</h3><p>Las misiones se califican una sola vez para toda la ronda. El puntaje no se divide entre las parejas ni entre sus integrantes.</p></div><div class="current-total"><span>PUNTAJE ACTUAL</span><strong>${total}</strong></div></div>
    <div class="scoring-grid">
      <article class="mission-card special-card"><div class="mission-head"><div><span class="mission-number">INSPECCIÓN</span><h4>Inspección de equipamiento</h4></div><div class="mission-points"><strong>${state.inspection ? 20 : 0}</strong><span>de 20</span></div></div>
        <div class="score-options"><button class="score-option ${state.inspection ? "active" : ""}" type="button" data-score-key="inspection"><span class="score-check">${state.inspection ? "✓" : ""}</span><span class="option-label">Robot y todo el equipamiento caben completamente en una sola área de lanzamiento y bajo 305 mm</span><b>+20</b></button></div>
      </article>
      ${MISSION_DEFS.map(m => missionCard(m, state)).join("")}
      <article class="mission-card special-card"><div class="mission-head"><div><span class="mission-number">PRECISIÓN</span><h4>Fichas de precisión restantes</h4></div><div class="mission-points"><strong>${PRECISION_POINTS[state.precision] ?? 0}</strong><span>de 50</span></div></div>
        <div class="token-selector">${[0,1,2,3,4,5,6].map(n => `<button type="button" class="token-btn ${state.precision === n ? "active" : ""}" data-token="${n}" title="${PRECISION_POINTS[n]} puntos">${n}</button>`).join("")}</div>
        <p class="tiny-note">Puntos: 0=0 · 1=10 · 2=15 · 3=25 · 4=35 · 5=50 · 6=50. La partida comienza con seis fichas.</p>
      </article>
    </div>`;
}

function renderScoring(preserveScroll = false) {
  const y = preserveScroll ? window.scrollY : 0;
  const host = $("#matchView");
  const redPair = getPair(match.redPairId);
  const bluePair = getPair(match.bluePairId);
  const state = match.roundState || defaultScoreState();
  match.roundState = state;
  const score = totalScore(state);

  host.innerHTML = `<div class="score-top"><div class="score-summary unified">
      <div class="score-side-tab red static"><b>🔴</b><strong>${esc(redPair?.name || "Base roja")}</strong><span>${esc(redPair ? `${redPair.memberOne} · ${redPair.memberTwo}` : "Home izquierda")}</span></div>
      <div class="combined-score"><span>PUNTAJE DE LA RONDA</span><strong>${score}</strong><small>Un único resultado para toda la cuadrilla</small></div>
      <div class="score-side-tab blue static"><b>🔵</b><strong>${esc(bluePair?.name || "Base azul")}</strong><span>${esc(bluePair ? `${bluePair.memberOne} · ${bluePair.memberTwo}` : "Home derecha")}</span></div>
    </div></div>
    ${scoreSheet(state)}
    <div class="score-save-bar"><p>Al guardar, se registra <strong>un solo puntaje total de la ronda</strong> junto con la pareja de la base roja y la pareja de la base azul. No se suman puntajes por base y no se reparte el resultado entre las parejas.</p><div class="score-save-actions"><button class="ghost-button" type="button" data-cancel-scoring>Cancelar</button><button class="primary-button" type="button" data-save-round>Guardar lanzada</button></div></div>`;

  if (preserveScroll) requestAnimationFrame(() => window.scrollTo(0, y));
}

function toggleScore(key) {
  const state = match.roundState;
  if (!state || !(key in state)) return;
  state[key] = !state[key];
  MISSION_DEFS.forEach(m => m.controls.forEach(c => {
    if (c.requires === key && !state[key]) state[c.key] = false;
  }));
  renderScoring(true);
}

function toggleNoEquipment(key) {
  const state = match.roundState;
  if (!state || !(key in state)) return;
  state[key] = !state[key];
  renderScoring(true);
}

function setPrecision(value) {
  const state = match.roundState;
  if (!state) return;
  state.precision = Math.max(0, Math.min(6, Number(value)));
  renderScoring(true);
}

function saveRound() {
  const redPair = getPair(match.redPairId);
  const bluePair = getPair(match.bluePairId);
  if (!redPair || !bluePair || !match.roundState) {
    toast("La partida no tiene información completa.", "error");
    return;
  }
  const round = {
    id: uuid(),
    number: appData.rounds.length ? Math.max(...appData.rounds.map(r => Number(r.number) || 0)) + 1 : 1,
    date: new Date().toISOString(),
    durationSeconds: MATCH_SECONDS,
    score: totalScore(match.roundState),
    state: structuredClone(match.roundState),
    red: { pair: pairSnapshot(redPair) },
    blue: { pair: pairSnapshot(bluePair) },
  };
  appData.rounds.push(round);
  saveData();
  match = freshMatch();
  toast(`Lanzada #${round.number} guardada con ${round.score} puntos.`);
  navigate("dashboard");
}

/* ---------------- History ---------------- */
function renderHistory() {
  const host = $("#historyView");
  const rounds = [...appData.rounds].sort((a,b) => new Date(b.date) - new Date(a.date));
  host.innerHTML = `<div class="panel"><div class="panel-heading"><div><span class="eyebrow">LANZADAS GUARDADAS</span><h3>Historial completo</h3></div><span class="badge">${rounds.length} ${rounds.length===1?"lanzada":"lanzadas"}</span></div>
    ${rounds.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Fecha</th><th>Base roja</th><th>Base azul</th><th>Puntos totales</th><th></th></tr></thead><tbody>${rounds.map(r => `<tr>
      <td>${esc(formatDate(r.date))}</td><td><strong>${esc(r.red.pair.name)}</strong><br><small class="muted">${esc(r.red.pair.memberOne)} · ${esc(r.red.pair.memberTwo)}</small></td><td><strong>${esc(r.blue.pair.name)}</strong><br><small class="muted">${esc(r.blue.pair.memberOne)} · ${esc(r.blue.pair.memberTwo)}</small></td><td class="score-number">${getRoundScore(r)}</td><td><button class="small-button danger" type="button" data-delete-round="${esc(r.id)}">Eliminar</button></td>
    </tr>`).join("")}</tbody></table></div>` : `<div class="empty-state"><div class="empty-icon">▤</div><h4>El historial está vacío</h4><p>Las partidas aparecerán aquí cuando guardes sus puntuaciones.</p><button class="primary-button" data-go="match" type="button">Preparar partida</button></div>`}
  </div>`;
}

function deleteRound(id) {
  const round = appData.rounds.find(r => r.id === id);
  if (!round) return;
  if (!confirm(`¿Eliminar la lanzada #${round.number}? Esta acción no se puede deshacer.`)) return;
  appData.rounds = appData.rounds.filter(r => r.id !== id);
  saveData();
  renderHistory();
  toast("Lanzada eliminada.");
}

/* ---------------- Statistics ---------------- */
function makeLineChart(records) {
  if (!records.length) return `<div class="empty-state"><p>Sin datos para graficar.</p></div>`;
  const w = 760, h = 260, left = 46, right = 18, top = 18, bottom = 36;
  const innerW = w-left-right, innerH = h-top-bottom;
  const maxY = Math.max(100, Math.ceil(Math.max(...records.map(r => r.score)) / 50) * 50);
  const minY = 0;
  const x = i => records.length === 1 ? left + innerW/2 : left + (i/(records.length-1))*innerW;
  const y = val => top + innerH - ((val-minY)/(maxY-minY))*innerH;
  const pts = records.map((r,i) => `${x(i)},${y(r.score)}`).join(" ");
  const gridVals = [0, .25, .5, .75, 1].map(f => Math.round(maxY*f));
  return `<svg class="score-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolución de puntajes">
    ${gridVals.map(v => `<line class="chart-grid" x1="${left}" x2="${w-right}" y1="${y(v)}" y2="${y(v)}"></line><text class="chart-label" x="${left-8}" y="${y(v)+4}" text-anchor="end">${v}</text>`).join("")}
    <line class="chart-axis" x1="${left}" x2="${w-right}" y1="${top+innerH}" y2="${top+innerH}"></line>
    <polyline class="chart-line" points="${pts}"></polyline>
    ${records.map((r,i) => `<circle class="chart-point" cx="${x(i)}" cy="${y(r.score)}" r="5"><title>Lanzada #${r.roundNumber}: ${r.score} puntos</title></circle>`).join("")}
    <text class="chart-label" x="${left}" y="${h-9}">#${records[0].roundNumber}</text>
    <text class="chart-label" x="${w-right}" y="${h-9}" text-anchor="end">#${records[records.length-1].roundNumber}</text>
  </svg>`;
}

function missionPerformance(records) {
  return MISSION_DEFS.map(m => {
    const ratios = records.map(r => missionScore(m, r.state) / m.max);
    return { mission: m, pct: ratios.length ? Math.round(average(ratios) * 100) : 0 };
  });
}

function renderStats(selectedPairId = null) {
  const host = $("#statsView");
  const aggs = aggregatePairs().sort((a,b) => b.best - a.best || b.avg - a.avg);
  const selected = aggs.find(x => x.pair.id === selectedPairId) || aggs[0] || null;
  const perf = selected ? missionPerformance(selected.records) : [];

  host.innerHTML = `
    <div class="metric-grid">
      <article class="metric-card"><span class="metric-label">Cuadrillas con registros</span><strong>${aggs.length}</strong><small>en el historial</small></article>
      <article class="metric-card"><span class="metric-label">Mejor puntuación</span><strong>${aggs.length ? Math.max(...aggs.map(x=>x.best)) : 0}</strong><small>puntos</small></article>
      <article class="metric-card"><span class="metric-label">Participaciones</span><strong>${getParticipations().length}</strong><small>registros de cuadrillas</small></article>
      <article class="metric-card"><span class="metric-label">Máximo teórico</span><strong>${MAX_SCORE}</strong><small>por hoja de puntuación</small></article>
    </div>

    <div class="panel" style="margin-bottom:18px"><div class="panel-heading"><div><span class="eyebrow">COMPARATIVA</span><h3>Ranking de cuadrillas</h3></div><span class="badge green">σ menor = más consistente</span></div>
      ${aggs.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Cuadrilla</th><th>Registros</th><th>Mejor</th><th>Promedio</th><th>Último</th><th>Desv. estándar</th></tr></thead><tbody>${aggs.map(x => `<tr><td><strong>${esc(x.pair.name)}</strong><br><small class="muted">${esc(x.pair.memberOne)} · ${esc(x.pair.memberTwo)}</small></td><td>${x.runs}</td><td class="score-number">${x.best}</td><td>${Math.round(x.avg)}</td><td>${x.last}</td><td>${x.sd == null ? "—" : x.sd.toFixed(1)}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state"><p>Necesitas al menos una lanzada guardada para generar estadísticas.</p></div>`}
    </div>

    <div class="stats-grid">
      <article class="panel chart-panel"><div class="chart-toolbar"><div><span class="eyebrow">EVOLUCIÓN</span><h3 style="margin:0">Puntaje por ronda</h3></div>${aggs.length ? `<select id="statsPairSelect" class="select-input">${aggs.map(x => `<option value="${esc(x.pair.id)}" ${selected?.pair.id === x.pair.id ? "selected" : ""}>${esc(x.pair.name)}</option>`).join("")}</select>` : ""}</div>${selected ? makeLineChart(selected.records) : `<div class="empty-state"><p>Sin datos.</p></div>`}</article>
      <article class="panel"><div class="panel-heading"><div><span class="eyebrow">POR MISIÓN</span><h3>Rendimiento medio</h3></div>${selected ? `<span class="badge">${esc(selected.pair.name)}</span>` : ""}</div>
        ${selected ? `<div class="mission-performance">${perf.map(x => `<div class="mission-progress-row"><span>M${x.mission.number} · ${esc(x.mission.name)}</span><div class="progress-track"><div class="progress-fill" style="width:${x.pct}%"></div></div><strong>${x.pct}%</strong></div>`).join("")}</div>` : `<div class="empty-state"><p>Completa una partida para ver el rendimiento por misión.</p></div>`}
      </article>
    </div>`;
}

/* ---------------- Export / Import ---------------- */
function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function exportJson() {
  const payload = {
    app: "FLL Performance Lab · UNEARTHED",
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    data: appData,
  };
  downloadBlob(`fll-unearthed-respaldo-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify(payload, null, 2), "application/json");
  toast("Respaldo JSON descargado.");
}

function csvCell(value) {
  const s = String(value ?? "");
  return `"${s.replaceAll('"','""')}"`;
}

function exportCsv() {
  const headers = ["Lanzada","Fecha","Pareja base roja","Integrante rojo 1","Integrante rojo 2","Pareja base azul","Integrante azul 1","Integrante azul 2","Inspección","M01","M02","M03","M04","M05","M06","M07","M08","M09","M10","M11","M12","M13","M14","M15","Fichas precisión","Puntos precisión","Puntaje de la ronda"];
  const rows = [headers];
  appData.rounds.forEach(r => {
    const state = getRoundState(r);
    const missionScores = MISSION_DEFS.map(m => missionScore(m, state));
    rows.push([
      r.number, r.date,
      r.red?.pair?.name || "", r.red?.pair?.memberOne || "", r.red?.pair?.memberTwo || "",
      r.blue?.pair?.name || "", r.blue?.pair?.memberOne || "", r.blue?.pair?.memberTwo || "",
      state?.inspection ? 20 : 0,
      ...missionScores,
      state?.precision ?? "",
      PRECISION_POINTS[state?.precision] ?? 0,
      getRoundScore(r),
    ]);
  });
  const csv = "\ufeff" + rows.map(row => row.map(csvCell).join(";")).join("\r\n");
  downloadBlob(`fll-unearthed-historial-${new Date().toISOString().slice(0,10)}.csv`, csv, "text/csv;charset=utf-8");
  toast("CSV compatible con Excel descargado.");
}

async function importJsonFile(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const incoming = parsed.data || parsed;
    if (!incoming || !Array.isArray(incoming.pairs) || !Array.isArray(incoming.rounds)) throw new Error("Formato inválido");
    if (!confirm(`El archivo contiene ${incoming.pairs.length} parejas y ${incoming.rounds.length} lanzadas. ¿Reemplazar los datos locales actuales?`)) return;
    appData = { version: APP_VERSION, pairs: incoming.pairs, rounds: incoming.rounds };
    saveData();
    match = freshMatch();
    toast("Respaldo importado correctamente.");
    navigate("dashboard");
  } catch (err) {
    console.error(err);
    toast("No se pudo importar el archivo. Verifica que sea un respaldo válido de esta app.", "error");
  } finally {
    $("#importInput").value = "";
  }
}

function estimateStorage() {
  const bytes = new Blob([JSON.stringify(appData)]).size;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024*1024) return `${(bytes/1024).toFixed(1)} KB`;
  return `${(bytes/1024/1024).toFixed(2)} MB`;
}

function renderData() {
  $("#dataContent").innerHTML = `
    <div class="metric-grid">
      <article class="metric-card"><span class="metric-label">Parejas guardadas</span><strong>${appData.pairs.length}</strong><small>en este navegador</small></article>
      <article class="metric-card"><span class="metric-label">Lanzadas</span><strong>${appData.rounds.length}</strong><small>historial local</small></article>
      <article class="metric-card"><span class="metric-label">Tamaño aproximado</span><strong style="font-size:1.35rem">${estimateStorage()}</strong><small>localStorage</small></article>
      <article class="metric-card"><span class="metric-label">Portabilidad</span><strong style="font-size:1.1rem">JSON + CSV</strong><small>respaldo / Excel</small></article>
    </div>
    <div class="data-grid">
      <article class="data-action-card"><h4>Respaldo completo</h4><p>Descarga parejas, lanzadas y desglose de misiones en un archivo JSON que luego puedes importar.</p><button class="primary-button" type="button" data-export-json>Descargar JSON</button></article>
      <article class="data-action-card"><h4>Historial para Excel</h4><p>Exporta una fila por ronda con base roja, base azul, desglose de misiones y el único puntaje total registrado.</p><button class="primary-button" type="button" data-export-csv>Descargar CSV</button></article>
      <article class="data-action-card"><h4>Importar respaldo</h4><p>Restaura un archivo JSON exportado desde esta app. Reemplazará las parejas y lanzadas actuales.</p><button class="ghost-button" type="button" data-import-json>Seleccionar JSON</button></article>
    </div>
    <article class="panel danger-zone"><div class="panel-heading"><div><span class="eyebrow" style="color:var(--red)">ZONA DE RIESGO</span><h3>Reiniciar aplicación</h3></div></div><p class="muted" style="font-size:.82rem;max-width:700px">Elimina el usuario local, las parejas y todo el historial de este navegador. Antes de hacerlo conviene descargar un respaldo JSON.</p><button class="danger-button" type="button" data-reset-all>Eliminar todos los datos</button></article>`;
}

function resetAllData() {
  if (!confirm("¿Eliminar DEFINITIVAMENTE el usuario, las parejas y todas las lanzadas de este navegador?")) return;
  if (!confirm("Última confirmación: esta acción no se puede deshacer si no tienes un respaldo JSON.")) return;
  Object.values(STORAGE).forEach(key => localStorage.removeItem(key));
  sessionStorage.clear();
  location.reload();
}

/* ---------------- Global event delegation ---------------- */
function handleClick(event) {
  const go = event.target.closest("[data-go]");
  if (go) { navigate(go.dataset.go); return; }

  const nav = event.target.closest(".nav-item[data-view]");
  if (nav) { navigate(nav.dataset.view); return; }

  const edit = event.target.closest("[data-edit-pair]");
  if (edit) { editPair(edit.dataset.editPair); return; }
  const delPair = event.target.closest("[data-delete-pair]");
  if (delPair) { deletePair(delPair.dataset.deletePair); return; }

  const quick = event.target.closest("[data-quick-assign]");
  if (quick) { assignPair(quick.dataset.pair, quick.dataset.quickAssign); return; }
  const unassign = event.target.closest("[data-unassign]");
  if (unassign) { assignPair(unassign.dataset.unassign, "pool"); return; }
  if (event.target.closest("[data-clear-table]")) { match.redPairId = null; match.bluePairId = null; renderMatch(); return; }
  if (event.target.closest("[data-start-match]")) { startMatch(); return; }
  if (event.target.closest("[data-finish-now]")) {
    if (confirm("¿Finalizar la partida antes de tiempo y pasar a puntuación?")) finishMatch(true);
    return;
  }

  const scoreKey = event.target.closest("[data-score-key]");
  if (scoreKey) { toggleScore(scoreKey.dataset.scoreKey); return; }
  const noeq = event.target.closest("[data-noeq-key]");
  if (noeq) { toggleNoEquipment(noeq.dataset.noeqKey); return; }
  const token = event.target.closest("[data-token]");
  if (token) { setPrecision(token.dataset.token); return; }
  if (event.target.closest("[data-save-round]")) { saveRound(); return; }
  if (event.target.closest("[data-cancel-scoring]")) { cancelScoring(); return; }

  const delRound = event.target.closest("[data-delete-round]");
  if (delRound) { deleteRound(delRound.dataset.deleteRound); return; }

  if (event.target.closest("[data-export-json]")) { exportJson(); return; }
  if (event.target.closest("[data-export-csv]")) { exportCsv(); return; }
  if (event.target.closest("[data-import-json]")) { $("#importInput").click(); return; }
  if (event.target.closest("[data-reset-all]")) { resetAllData(); return; }
}

function handleChange(event) {
  if (event.target.id === "statsPairSelect") renderStats(event.target.value);
  if (event.target.id === "importInput" && event.target.files?.[0]) importJsonFile(event.target.files[0]);
}

function init() {
  initTheme();
  configureAuthForm();

  $("#authThemeToggle").addEventListener("click", toggleTheme);
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#authForm").addEventListener("submit", handleAuthSubmit);
  $("#resetAccessBtn").addEventListener("click", resetAccessOnly);
  $("#logoutBtn").addEventListener("click", logout);
  $("#pairForm").addEventListener("submit", handlePairSubmit);
  $("#pairCancelEdit").addEventListener("click", resetPairForm);
  document.addEventListener("click", handleClick);
  document.addEventListener("change", handleChange);
  document.addEventListener("pointerdown", beginPointerDrag);
  document.addEventListener("pointermove", movePointerDrag);
  document.addEventListener("pointerup", endPointerDrag);
  document.addEventListener("pointercancel", endPointerDrag);

  if (getAuth() && isSessionActive()) showApp();
}

document.addEventListener("DOMContentLoaded", init);
