(() => {
"use strict";

/* =========================================================
   STORAGE KEYS
   ========================================================= */
const K_PLANS = "mca_plans_v2";
const K_PROGRESS_PREFIX = "mca_progress_";
const K_LAST_PLAN = "mca_last_plan";
const K_GOALS = "mca_goals_v1";
const K_CALENDAR = "mca_calendar_v2";
const K_JOURNAL = "mca_journal_v1";
const K_TECH_NOTES = "mca_tech_notes_v1";
const K_MAX_LIFTS = "mca_max_lifts_v1";
const K_MAX_LIFT_ORDER = "mca_max_lift_order_v1";
const K_PLAN_GROUP_ORDER = "mca_plan_group_order_v1";
const K_WEEKLY_SCHEDULE = "mca_weekly_schedule_v1";
const K_EXERCISE_HISTORY = "mca_exercise_history_v1";
const K_SESSIONS = "mca_sessions_v1";
const K_SESSION_START_PREFIX = "mca_session_started_";
const K_FOCUS_MODE = "mca_focus_mode";
const K_REST_SOUND = "mca_rest_sound";
const K_REST_VIBRATION = "mca_rest_vibration";
const K_PRESET_CONFIG = "mca_preset_config_v1";
const K_PRESET_STATE = "mca_preset_state_v1";
const K_THEME = "mca_theme";
const K_AUTO_BACKUP_ENABLED = "mca_auto_backup_enabled";
const K_AUTO_BACKUP_LAST = "mca_auto_backup_last";
const K_AUTO_BACKUP_FOLDER = "mca_auto_backup_folder";
const K_AUTO_BACKUP_SNOOZE = "mca_auto_backup_snooze";
const K_AI_DRAFT_TEXT = "mca_ai_builder_text";
const K_AI_DRAFT_JSON = "mca_ai_builder_json";
const K_AI_PANEL_OPEN = "mca_ai_builder_open";
const K_SETTINGS_ACC = "mca_settings_acc_v1";
const K_REM_SETTINGS = "mca_reminder_settings_v1";
const K_REM_STATE = "mca_reminder_state_v1";
const K_PUSH_CONFIG = "mca_push_cloud_v1";

/* =========================================================
   MOTIVATIONAL QUOTES
   ========================================================= */
const QUOTES = [
  { text: "La forza non viene da ciò che puoi fare, ma dal superare ciò che pensavi di non poter fare.", author: "Rikki Rogers" },
  { text: "Il dolore che senti oggi sarà la forza che sentirai domani.", author: "Arnold Schwarzenegger" },
  { text: "Non contare i giorni, fai che i giorni contino.", author: "Muhammad Ali" },
  { text: "La disciplina è la scelta tra ciò che vuoi ora e ciò che vuoi davvero.", author: "Abraham Lincoln" },
  { text: "Un campione si allena quando nessuno lo sta guardando.", author: "Stephen Curry" },
  { text: "Il corpo raggiunge ciò che la mente crede.", author: "Napoleon Hill" },
  { text: "Non smettere quando fa male. Smetti quando hai finito.", author: "David Goggins" },
  { text: "Ogni ripetizione è un mattone. Costruisci con pazienza.", author: "Anonimo" },
  { text: "La costanza batte il talento quando il talento non è costante.", author: "Anonimo" },
  { text: "Datti oggi ciò per cui domani ringrazierai te stesso.", author: "Anonimo" },
  { text: "Il corpo fa quello che la mente gli dice di fare.", author: "Arnold Schwarzenegger" },
  { text: "Non è la forza del corpo che conta, ma la forza dello spirito.", author: "Jiddu Krishnamurti" },
  { text: "Se vuoi qualcosa che non hai mai avuto, devi fare qualcosa che non hai mai fatto.", author: "Thomas Jefferson" },
  { text: "Nel calisthenics non combatti contro la gravità, impari a dominarla.", author: "Anonimo" },
  { text: "Il dolore è temporaneo, l'orgoglio è per sempre.", author: "Lance Armstrong" },
  { text: "La gravità è solo un'opinione finché non decidi di sollevare il tuo stesso peso.", author: "Anonimo" },
  { text: "La disciplina è fare ciò che odi, ma farlo come se lo amassi.", author: "Mike Tyson" },
  { text: "Il ferro non mente mai. Duecento chili saranno sempre duecento chili.", author: "Henry Rollins" },
  { text: "Il successo non è l'altezza che hai raggiunto, ma come ti rialzi quando cadi.", author: "Anonimo" }
];
function randomQuote() { return QUOTES[Math.floor(Math.random() * QUOTES.length)]; }

/* =========================================================
   SEED DATA
   ========================================================= */
function uid(prefix) { return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

function seedPlans() {
  return [
    {
      id: uid("plan"),
      title: "Scheda Statici (90° / HSPU)",
      group: "Skills",
      phases: [
        {
          name: "Riscaldamento articolare / Equilibrio",
          restAfter: 60,
          exercises: [
            { id: uid("ex"), name: "Mobilità spalle e polsi", sets: 2, reps: "10 rip.", restSeconds: 30, restAfter: 30, note: "" },
            { id: uid("ex"), name: "Verticale pancia al muro", sets: 3, reps: "20-30s", restSeconds: 45, restAfter: 0, note: "concentrati sull'allineamento" }
          ]
        },
        {
          name: "Forza massima",
          restAfter: 90,
          exercises: [
            { id: uid("ex"), name: "90° hold", sets: 5, reps: "max hold", restSeconds: 120, restAfter: 60, note: "" },
            { id: uid("ex"), name: "HSPU negative", sets: 4, reps: "3-5 rip.", restSeconds: 150, restAfter: 0, note: "scendi lentamente, 3-4s" }
          ]
        },
        {
          name: "Volume di spinta",
          restAfter: 60,
          exercises: [
            { id: uid("ex"), name: "PPPU (pseudo planche push up)", sets: 4, reps: "8-10 rip.", restSeconds: 90, restAfter: 0, note: "" }
          ]
        },
        {
          name: "Defaticamento",
          restAfter: 0,
          exercises: [
            { id: uid("ex"), name: "Russian Twist", sets: 3, reps: "20 rip.", restSeconds: 45, restAfter: 30, note: "" },
            { id: uid("ex"), name: "Woodchopper", sets: 3, reps: "12 per lato", restSeconds: 45, restAfter: 30, note: "" },
            { id: uid("ex"), name: "Stretching generale", sets: 1, reps: "5 min", restSeconds: 0, restAfter: 0, note: "" }
          ]
        }
      ]
    }
  ];
}

/* =========================================================
   STATE
   ========================================================= */
const state = {
  plans: [], goals: [], calendar: {}, journal: [], techNotes: [], maxLifts: [], maxLiftOrder: [],
  planGroupOrder: [], exerciseHistory: {}, sessions: [],
  weeklySchedule: { days: {}, skip: {} },
  currentPlanId: null, progress: {},
  currentView: "workout",
  celebratedSession: false,
  focusMode: localStorage.getItem(K_FOCUS_MODE) === "1"
};

function loadState() {
  state.plans = JSON.parse(localStorage.getItem(K_PLANS) || "null") || seedPlans();
  state.plans.forEach(p => { if (!p.group) p.group = "Generale"; if (p.estimatedMinutes === undefined) p.estimatedMinutes = 0; if (p.archived === undefined) p.archived = false; p.phases.forEach(ph => { if (ph.restAfter === undefined) ph.restAfter = 0; ph.exercises.forEach(e => { if (e.restAfter === undefined) e.restAfter = 0; if (e.repScheme === undefined) e.repScheme = null; }); }); });
  backfillPlanPatterns(state.plans);
  // Music player was removed: drop its old local data if still present.
  localStorage.removeItem("mca_tracks_v2");
  localStorage.removeItem("mca_tracks_v1");
  localStorage.removeItem("mca_music_sections_v1");
  state.goals = JSON.parse(localStorage.getItem(K_GOALS) || "[]");

  // Calendar: migrate from the old "one entry per day" shape to "array of entries per day",
  // and from the old storage key, without losing anything already saved.
  const rawCalV2 = localStorage.getItem(K_CALENDAR);
  if (rawCalV2) {
    state.calendar = JSON.parse(rawCalV2);
  } else {
    const legacy = JSON.parse(localStorage.getItem("mca_calendar_v1") || "{}");
    state.calendar = {};
    Object.keys(legacy).forEach(ds => { state.calendar[ds] = [legacy[ds]]; });
  }
  Object.keys(state.calendar).forEach(ds => {
    if (!Array.isArray(state.calendar[ds])) state.calendar[ds] = [state.calendar[ds]];
    state.calendar[ds].forEach(entry => { if (entry.completed === undefined) entry.completed = false; if (!entry.id) entry.id = uid("cal"); });
  });

  state.journal = JSON.parse(localStorage.getItem(K_JOURNAL) || "[]");
  state.journal.forEach((n, i) => { if (!n.createdAt) n.createdAt = i; if (n.photos !== undefined) { const ph = sanitizePhotos(n.photos); if (ph.length) n.photos = ph; else delete n.photos; } });
  state.techNotes = JSON.parse(localStorage.getItem(K_TECH_NOTES) || "[]");
  state.maxLifts = JSON.parse(localStorage.getItem(K_MAX_LIFTS) || "[]");
  state.maxLifts.forEach((e, i) => { if (!e.createdAt) e.createdAt = i; if (e.unit === undefined) e.unit = ""; if (e.note === undefined) e.note = ""; });
  state.exerciseHistory = JSON.parse(localStorage.getItem(K_EXERCISE_HISTORY) || "{}") || {};
  if (!state.exerciseHistory || typeof state.exerciseHistory !== "object" || Array.isArray(state.exerciseHistory)) state.exerciseHistory = {};
  state.sessions = sanitizeSessionsList(JSON.parse(localStorage.getItem(K_SESSIONS) || "[]"));
  state.sessions.forEach(s => { if (!s.id) s.id = uid("ses"); });
  backfillSessionPatterns(state.sessions, state.plans);
  state.maxLiftOrder = JSON.parse(localStorage.getItem(K_MAX_LIFT_ORDER) || "null") || [];
  state.maxLifts.forEach(e => { if (!state.maxLiftOrder.includes(e.exercise)) state.maxLiftOrder.push(e.exercise); });

  const groups = [];
  state.plans.forEach(p => { if (!groups.includes(p.group)) groups.push(p.group); });
  state.planGroupOrder = JSON.parse(localStorage.getItem(K_PLAN_GROUP_ORDER) || "null") || groups.slice();
  groups.forEach(g => { if (!state.planGroupOrder.includes(g)) state.planGroupOrder.push(g); });
  state.weeklySchedule = sanitizeWeeklySchedule(JSON.parse(localStorage.getItem(K_WEEKLY_SCHEDULE) || "null"));
  saveWeeklySchedule();

  savePlans(); saveCalendar(); savePlanGroupOrder(); saveSessions();
  state.currentPlanId = localStorage.getItem(K_LAST_PLAN) || (state.plans[0] && state.plans[0].id) || null;
  const cp = state.plans.find(p => p.id === state.currentPlanId);
  if (!cp || cp.archived) {
    const firstActive = state.plans.find(p => !p.archived);
    state.currentPlanId = firstActive ? firstActive.id : null;
  }
  loadProgressForCurrentPlan();
}
function savePlans() { localStorage.setItem(K_PLANS, JSON.stringify(state.plans)); }
function saveWeeklySchedule() { localStorage.setItem(K_WEEKLY_SCHEDULE, JSON.stringify(sanitizeWeeklySchedule(state.weeklySchedule))); }
function saveGoals() { localStorage.setItem(K_GOALS, JSON.stringify(state.goals)); }
function saveCalendar() { localStorage.setItem(K_CALENDAR, JSON.stringify(state.calendar)); onCalendarChangedForReminders(); }
function saveJournal() {
  try { localStorage.setItem(K_JOURNAL, JSON.stringify(state.journal)); return true; }
  catch (e) { return false; }
}
function saveTechNotes() { localStorage.setItem(K_TECH_NOTES, JSON.stringify(state.techNotes)); }
function saveExerciseHistory() { localStorage.setItem(K_EXERCISE_HISTORY, JSON.stringify(state.exerciseHistory)); }
function saveSessions() { localStorage.setItem(K_SESSIONS, JSON.stringify(state.sessions)); }
function saveMaxLifts() { localStorage.setItem(K_MAX_LIFTS, JSON.stringify(state.maxLifts)); }
function saveMaxLiftOrder() { localStorage.setItem(K_MAX_LIFT_ORDER, JSON.stringify(state.maxLiftOrder)); }
function savePlanGroupOrder() { localStorage.setItem(K_PLAN_GROUP_ORDER, JSON.stringify(state.planGroupOrder)); }
function ensureGroupInOrder(name) { if (name && !state.planGroupOrder.includes(name)) { state.planGroupOrder.push(name); savePlanGroupOrder(); } }
function orderedGroups() {
  const present = [];
  state.plans.filter(p => !p.archived).forEach(p => { if (!present.includes(p.group)) present.push(p.group); });
  const ordered = state.planGroupOrder.filter(g => present.includes(g));
  present.forEach(g => { if (!ordered.includes(g)) ordered.push(g); });
  return ordered;
}

const K_AUTO_REST = "mca_auto_rest";
const K_NOTIFY = "mca_notify_rest";
const K_NOTIFY_PROMPTED = "mca_notify_prompted_v1";
/* New installs (key never set) default both switches to ON; anyone who
   already saved a choice keeps it. */
function getAutoRestSetting() { const v = localStorage.getItem(K_AUTO_REST); return v === null ? true : v === "1"; }
function setAutoRestSetting(on) { localStorage.setItem(K_AUTO_REST, on ? "1" : "0"); }
function syncAutoRestToggleUI() {
  const btn = $("#autoRestToggle");
  if (!btn) return;
  const on = getAutoRestSetting();
  btn.classList.toggle("on", on);
  btn.setAttribute("aria-checked", on ? "true" : "false");
}
function getNotifyWantedSetting() { const v = localStorage.getItem(K_NOTIFY); return v === null ? true : v === "1"; }
function getNotifySetting() { return getNotifyWantedSetting() && "Notification" in window && Notification.permission === "granted"; }
function syncNotifyToggleUI() {
  const btn = $("#notifyToggle");
  if (!btn) return;
  const wanted = getNotifyWantedSetting();
  const supported = "Notification" in window;
  const perm = supported ? Notification.permission : "denied";
  const on = wanted && perm !== "denied";
  btn.classList.toggle("on", on);
  btn.setAttribute("aria-checked", on ? "true" : "false");
  btn.title = !supported ? "Le notifiche non sono supportate su questo browser." : (perm === "denied" ? "Notifiche bloccate dal browser." : (wanted && perm === "default" ? "Il permesso verrà chiesto al primo utilizzo." : ""));
}
function maybeRequestNotifyPermission() {
  if (!getNotifyWantedSetting()) return;
  if (!("Notification" in window)) return;
  if (Notification.permission !== "default") return;
  if (localStorage.getItem(K_NOTIFY_PROMPTED) === "1") return;
  try {
    localStorage.setItem(K_NOTIFY_PROMPTED, "1");
    const res = Notification.requestPermission(() => syncNotifyToggleUI());
    if (res && typeof res.then === "function") res.then(() => syncNotifyToggleUI()).catch(() => {});
    else syncNotifyToggleUI();
  } catch (e) {}
}
function notifyRestFinished() {
  if (!getNotifySetting() || !document.hidden || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker.getRegistration().then(reg => {
    if (!reg) return;
    reg.showNotification("⏱ Recupero terminato", {
      body: restTimer.label || "Torna alla scheda per la serie successiva.",
      vibrate: [200, 100, 200],
      tag: "mca-rest-timer",
      renotify: true,
      icon: "icons/icon-192.png"
    });
  }).catch(() => {});
}

/* Undo/redo for accidental double-taps on the exercise check button.
   Tracks set-completion toggles (plain exercises and circuits) for the plan
   currently open. Persisted to localStorage because Android can reload the
   app while it sits in the background — losing the history exactly when you
   come back from the camera/gallery wanting to fix a stray tap. */
const K_UNDO_PREFIX = "mca_undo_";
let undoStack = [];
let redoStack = [];
function clearUndoStacks() {
  undoStack = []; redoStack = [];
  if (state.currentPlanId) localStorage.removeItem(K_UNDO_PREFIX + state.currentPlanId);
}
function saveUndoStacks() {
  if (!state.currentPlanId) return;
  localStorage.setItem(K_UNDO_PREFIX + state.currentPlanId, JSON.stringify({ undo: undoStack, redo: redoStack }));
}
function loadUndoStacks() {
  undoStack = []; redoStack = [];
  if (!state.currentPlanId) return;
  const saved = JSON.parse(localStorage.getItem(K_UNDO_PREFIX + state.currentPlanId) || "null");
  if (saved) { undoStack = saved.undo || []; redoStack = saved.redo || []; }
}
function pushUndoAction(exerciseId, previousValue, previousSets) {
  undoStack.push({ exerciseId, previousValue, previousSets });
  if (undoStack.length > 30) undoStack.shift();
  redoStack = [];
  saveUndoStacks();
}
function applyProgressValue(exerciseId, value) {
  if (value === undefined || value === null || value === 0) delete state.progress[exerciseId];
  else state.progress[exerciseId] = value;
}
function undoLastAction() {
  const entry = undoStack.pop();
  if (!entry) { toast("Niente da annullare."); return; }
  redoStack.push({ exerciseId: entry.exerciseId, previousValue: state.progress[entry.exerciseId], previousSets: entry.previousSets !== undefined ? snapshotSetsLog(entry.exerciseId) : undefined });
  applyProgressValue(entry.exerciseId, entry.previousValue);
  if (entry.previousSets !== undefined) setExerciseSetsLog(entry.exerciseId, entry.previousSets);
  saveProgress(); saveUndoStacks();
}
function redoLastAction() {
  const entry = redoStack.pop();
  if (!entry) { toast("Niente da ripristinare."); return; }
  undoStack.push({ exerciseId: entry.exerciseId, previousValue: state.progress[entry.exerciseId], previousSets: entry.previousSets !== undefined ? snapshotSetsLog(entry.exerciseId) : undefined });
  applyProgressValue(entry.exerciseId, entry.previousValue);
  if (entry.previousSets !== undefined) setExerciseSetsLog(entry.exerciseId, entry.previousSets);
  saveProgress(); saveUndoStacks();
}

function loadProgressForCurrentPlan() {
  state.celebratedSession = false;
  progressionPrompted.clear();
  prPromptDeclined.clear();
  if (!state.currentPlanId) { state.progress = {}; undoStack = []; redoStack = []; releaseWakeLock(); return; }
  loadUndoStacks();
  const parsed = JSON.parse(localStorage.getItem(K_PROGRESS_PREFIX + state.currentPlanId) || "{}");
  state.progress = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  // A session already in progress from before this update has no start time yet:
  // start counting from now so the duration is not lost.
  const cp = getCurrentPlan();
  if (cp && !getSessionStart(cp.id) && progressHasActivity(cp)) markSessionStarted(cp);
  syncWakeLock();
}
function saveProgress() { if (state.currentPlanId) localStorage.setItem(K_PROGRESS_PREFIX + state.currentPlanId, JSON.stringify(state.progress)); }
function getCurrentPlan() { return state.plans.find(p => p.id === state.currentPlanId) || null; }

/* =========================================================
   DOM HELPERS
   ========================================================= */
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function toast(msg, durationMs) {
  let t = document.getElementById("mcaToast");
  if (!t) {
    t = el("div", "toast"); t.id = "mcaToast";
    t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);
  }
  t.textContent = msg; t.style.opacity = "1";
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = "0"; }, durationMs || 2200);
}

function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric" });
}
function fmtDateTime(ts) {
  const d = new Date(ts);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric" }) + ", " + d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
}
function todayIso() {
  // Build the date from local parts, not toISOString(): that returns UTC,
  // so in Italy (UTC+1/+2) anything saved between midnight and 1-2am would
  // be filed under the previous day.
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/* =========================================================
   THEME — light/dark mode switch + colour palettes
   Colors live in CSS variables; charts read them at render time.
   Saved in mca_theme as JSON: {"mode":"dark"|"light","color":"blu"|"rosso"|"bosco"|"giallo"|"viola"|"rosa"}.
   Old single values (dark, light, auto, red) are migrated on read.
   Each colour has a dark and a light variant picked by the mode switch;
   the blocks below only change the palette, never the mode.
   ========================================================= */
const THEME_COLORS = ["blu", "rosso", "bosco", "giallo", "viola", "rosa"];
const THEME_META_COLORS = {
  blu: "#080F1C", light: "#EFF1F4", rosso: "#14130F", "rosso-light": "#F7F3EC",
  bosco: "#07130E", "bosco-light": "#F2F4EF", giallo: "#15130A", "giallo-light": "#F7F6F0",
  viola: "#0B0812", "viola-light": "#F3F0F8", rosa: "#1A1013", "rosa-light": "#FAF4F2"
};
const THEME_LIGHT_MQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
function themeAttrFor(mode, color) {
  if (color === "blu") return mode === "light" ? "light" : "";
  return mode === "light" ? color + "-light" : color;
}
function sanitizeThemePrefs(p) {
  return {
    mode: p && p.mode === "light" ? "light" : "dark",
    color: p && THEME_COLORS.includes(p.color) ? p.color : "blu"
  };
}
function getThemePrefs() {
  let raw = null;
  try { raw = localStorage.getItem(K_THEME); } catch (e) {}
  if (raw) {
    if (raw.charAt(0) === "{") { try { return sanitizeThemePrefs(JSON.parse(raw)); } catch (e) {} }
    if (raw === "light") return { mode: "light", color: "blu" };
    if (raw === "red") return { mode: "dark", color: "rosso" };
    if (raw === "auto") return { mode: THEME_LIGHT_MQ && THEME_LIGHT_MQ.matches ? "light" : "dark", color: "blu" };
  }
  return { mode: "dark", color: "blu" };
}
function saveThemePrefs(prefs) {
  const p = sanitizeThemePrefs(prefs);
  try { localStorage.setItem(K_THEME, JSON.stringify(p)); } catch (e) {}
  return p;
}
function applyTheme(prefs) {
  const p = sanitizeThemePrefs(prefs || getThemePrefs());
  const attr = themeAttrFor(p.mode, p.color);
  const root = document.documentElement;
  if (attr) root.dataset.theme = attr; else delete root.dataset.theme;
  root.dataset.mode = p.mode;
  root.dataset.color = p.color;
  const meta = $("#metaThemeColor") || document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_META_COLORS[attr || "blu"]);
}
function syncThemeUI() {
  const p = getThemePrefs();
  const dark = p.mode === "dark";
  const modeToggle = $("#themeModeToggle");
  if (modeToggle) { modeToggle.classList.toggle("on", dark); modeToggle.setAttribute("aria-checked", dark ? "true" : "false"); }
  const modeSub = $("#themeModeSub");
  if (modeSub) modeSub.textContent = dark ? "interruttore acceso: modalità scura" : "interruttore spento: modalità chiara";
  document.querySelectorAll(".theme-option[data-theme-color]").forEach(btn => {
    const on = btn.dataset.themeColor === p.color;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-checked", on ? "true" : "false");
    btn.tabIndex = on ? 0 : -1;
  });
}
function applyThemeAndRefresh() {
  applyTheme(getThemePrefs());
  syncThemeUI();
  // Re-render the current view so charts and inline accents pick up the new colors.
  if (state.currentView !== "settings") switchView(state.currentView, true);
}
function setThemeMode(dark) {
  const p = getThemePrefs();
  p.mode = dark ? "dark" : "light";
  saveThemePrefs(p);
  applyThemeAndRefresh();
}
function setThemeColor(color) {
  if (!THEME_COLORS.includes(color)) return;
  const p = getThemePrefs();
  p.color = color;
  saveThemePrefs(p);
  applyThemeAndRefresh();
}
function wireThemeSystem() {
  const modeToggle = $("#themeModeToggle");
  if (modeToggle) modeToggle.addEventListener("click", () => setThemeMode(getThemePrefs().mode !== "dark"));
  document.querySelectorAll(".theme-option[data-theme-color]").forEach(btn => btn.addEventListener("click", () => setThemeColor(btn.dataset.themeColor)));
  applyTheme(getThemePrefs());
  syncThemeUI();
}
function cssVar(name, fallback) {
  try { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fallback || ""; }
  catch (e) { return fallback || ""; }
}
function chartColor(i) {
  const fallback = ["#5B93FF", "#FFD23F", "#9DB9FF", "#FF9E5E", "#3F7DFF", "#6FCF97", "#C39BFF", "#F07AA8"];
  return cssVar("--chart-" + ((i % 8) + 1), fallback[i % 8]);
}

/* =========================================================
   VIEW SWITCHING
   ========================================================= */
const VIEW_TITLES = { workout: "MyCalisthenicsApp", goals: "Obiettivi", calendar: "Calendario", history: "Storico", journal: "Diario e note", technotes: "Diario e note", maxlifts: "Massimali", settings: "Impostazioni", timer: "Timer" };
const HASH_VIEWS = ["workout", "goals", "calendar", "history", "journal", "technotes", "maxlifts", "settings", "timer"];
const K_LAST_VIEW_STATE = "mca_last_view_state_v1";
const RESUME_MAX_AGE_MS = 4 * 60 * 60 * 1000; // only resume if the app was left less than 4h ago

function viewFromHash() {
  const raw = String(location.hash || "").replace(/^#\/?/, "").split(/[?&]/)[0].trim().toLowerCase();
  return HASH_VIEWS.includes(raw) ? raw : null;
}
function syncNavState(view) {
  document.querySelectorAll(".nav-tab").forEach(b => {
    const on = b.dataset.view === view || (b.dataset.view === "journal" && view === "technotes");
    b.classList.toggle("active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  document.querySelectorAll(".subview-tab").forEach(b => {
    const on = b.dataset.subview === view;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
}
function switchView(view, isRestoring) {
  if (!HASH_VIEWS.includes(view)) view = "workout";
  state.currentView = view;
  HASH_VIEWS.forEach(v => {
    $("#view-" + v).classList.toggle("hidden", v !== view);
  });
  $("#drawerAddPlanWrap").classList.toggle("hidden", view !== "workout");
  if (view === "workout") { $("#topbarTitle").innerHTML = "MyCalisthenics<span>App</span>"; renderWorkout(); if (isRestoring) restoreWorkoutScroll(); }
  else { $("#topbarTitle").textContent = VIEW_TITLES[view]; }
  if (view === "goals") renderGoals();
  if (view === "calendar") renderCalendar();
  if (view === "history") renderHistory();
  if (view === "journal") renderJournal();
  if (view === "technotes") renderTechNotes();
  if (view === "maxlifts") renderMaxLifts();
  if (view === "timer") refreshPresetUI();
  if (view === "settings") { renderSettingsPlans(); renderSettingsArchive(); syncAutoRestToggleUI(); syncNotifyToggleUI(); syncRestAlertTogglesUI(); syncThemeUI(); renderBackupStatus(); renderAutoBackupUI(); renderReminderUI(); }
  closeDrawer();
  syncNavState(view);
  if (!isRestoring) {
    const targetHash = "#/" + view;
    if (location.hash !== targetHash) {
      try { history.pushState({ view }, "", targetHash); }
      catch (e) { location.hash = targetHash; }
    }
    saveLastViewState();
  }
}
function applyHashRoute() {
  if (handleShareUrl()) return;
  const hv = viewFromHash() || "workout";
  if (hv !== state.currentView) switchView(hv, true);
  saveLastViewState();
}

function saveLastViewState() {
  const scrollEl = $("#view-workout");
  localStorage.setItem(K_LAST_VIEW_STATE, JSON.stringify({
    view: state.currentView,
    planId: state.currentPlanId,
    scrollTop: scrollEl ? scrollEl.scrollTop : 0,
    savedAt: Date.now()
  }));
}
function restoreWorkoutScroll() {
  const saved = JSON.parse(localStorage.getItem(K_LAST_VIEW_STATE) || "null");
  if (!saved || saved.planId !== state.currentPlanId) return;
  requestAnimationFrame(() => { const el2 = $("#view-workout"); if (el2) el2.scrollTop = saved.scrollTop || 0; });
}
function restoreLastViewOnLoad() {
  const saved = JSON.parse(localStorage.getItem(K_LAST_VIEW_STATE) || "null");
  if (!saved || !saved.view) return;
  if (Date.now() - (saved.savedAt || 0) > RESUME_MAX_AGE_MS) return;
  if (saved.view !== "workout" && (!$("#view-" + saved.view) )) return;
  switchView(saved.view, true);
}

/* =========================================================
   DRAWER
   ========================================================= */
function renderDrawer() {
  const list = $("#drawerList");
  list.innerHTML = "";
  orderedGroups().forEach(g => {
    list.appendChild(el("div", "group-header", escapeHtml(g)));
    state.plans.filter(p => p.group === g && !p.archived).forEach(p => {
      const totalEx = p.phases.reduce((s, ph) => s + ph.exercises.length, 0);
      const btn = el("button", "drawer-item" + (p.id === state.currentPlanId && state.currentView === "workout" ? " active" : ""));
      btn.innerHTML = `<span>${escapeHtml(p.title)}</span><small>${totalEx} es.</small>`;
      btn.addEventListener("click", () => {
        state.currentPlanId = p.id;
        localStorage.setItem(K_LAST_PLAN, p.id);
        loadProgressForCurrentPlan();
        switchView("workout");
        renderDrawer();
      });
      list.appendChild(btn);
    });
  });
  if (!state.plans.length) list.appendChild(el("div", "playlist-empty", "Nessuna scheda. Aggiungine una."));
}
function openDrawer() { $("#drawer").classList.add("open"); $("#drawerOverlay").classList.add("open"); }
function closeDrawer() { $("#drawer").classList.remove("open"); $("#drawerOverlay").classList.remove("open"); }

/* =========================================================
   WORKOUT VIEW
   ========================================================= */
function isItemDone(item) {
  if (item.type === "circuit") {
    const p = state.progress[item.id] || { completedRounds: 0, currentStepIndex: 0 };
    return p.completedRounds >= item.rounds;
  }
  return (state.progress[item.id] || 0) >= item.sets;
}

function fmtRest(sec) {
  if (!sec) return null;
  if (sec < 60) return sec + "s";
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* =========================================================
   SET LOGGING — optional per-set values (reps/seconds, load,
   assistance, RIR, note). The set counts stay in state.progress
   as before; extra values live in progress._sets so old progress
   and old backups keep working unchanged.
   ========================================================= */
function normalizeSetLog(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  let rir = r.rir;
  if (rir === "" || rir === undefined || rir === null) rir = null;
  else { const n = parseInt(rir, 10); rir = (!isNaN(n) && n >= 0 && n <= 4) ? n : null; }
  const clean = (v, max) => v === undefined || v === null ? "" : String(v).trim().slice(0, max);
  return {
    reps: clean(r.reps, 24),
    loadKg: clean(r.loadKg, 16),
    assistance: clean(r.assistance, 40),
    rir,
    note: clean(r.note, 120)
  };
}
function getExerciseSetsLog(exerciseId) {
  const bucket = state.progress && state.progress._sets;
  if (!bucket || typeof bucket !== "object" || Array.isArray(bucket) || !Array.isArray(bucket[exerciseId])) return [];
  return bucket[exerciseId].filter(s => s && typeof s === "object").map(normalizeSetLog);
}
function snapshotSetsLog(exerciseId) { return JSON.parse(JSON.stringify(getExerciseSetsLog(exerciseId))); }
function setExerciseSetsLog(exerciseId, sets) {
  if (!state.progress || typeof state.progress !== "object" || Array.isArray(state.progress)) state.progress = {};
  let bucket = state.progress._sets;
  if (!bucket || typeof bucket !== "object" || Array.isArray(bucket)) bucket = {};
  const clean = (sets || []).filter(s => s && typeof s === "object").map(normalizeSetLog);
  if (clean.length) bucket[exerciseId] = clean; else delete bucket[exerciseId];
  if (Object.keys(bucket).length) state.progress._sets = bucket; else delete state.progress._sets;
}
function parseTargetNumber(text) {
  if (text === undefined || text === null) return "";
  const m = String(text).replace(",", ".").match(/\d+(?:\.\d+)?/);
  return m ? m[0] : "";
}
function targetForSet(ex, setIndex) {
  if (Array.isArray(ex.repScheme) && ex.repScheme.length && ex.repScheme[setIndex] !== undefined) {
    return parseTargetNumber(ex.repScheme[setIndex]);
  }
  return parseTargetNumber(ex.reps);
}
function exerciseValueUnit(ex) {
  const r = String(ex && ex.reps || "").toLowerCase();
  if (r.includes("min")) return "min";
  if (r.includes("sec") || r.includes("second") || /hold|tenuta|isometr|\d\s*s\b/.test(r)) return "s";
  return "";
}
function formatLoggedValue(value, ex) {
  const v = String(value === undefined || value === null ? "" : value).trim();
  if (!v) return "—";
  if (/[a-z°]/i.test(v)) return v;
  const unit = exerciseValueUnit(ex);
  return unit ? v + unit : v;
}
function formatSetLogSummary(setLog, ex) {
  const s = normalizeSetLog(setLog);
  const parts = [formatLoggedValue(s.reps, ex)];
  if (s.loadKg) parts.push(s.loadKg + " kg");
  if (s.assistance) parts.push(/elastic/i.test(s.assistance) ? s.assistance : "elastico " + s.assistance);
  if (s.rir !== null) parts.push("RIR " + s.rir);
  if (s.note) parts.push("“" + s.note + "”");
  return parts.length === 1 ? parts[0] : parts[0] + " (" + parts.slice(1).join(", ") + ")";
}
function formatSetsSummary(sets, ex) {
  return (sets || []).map(s => formatSetLogSummary(s, ex)).join(" · ");
}
function buildDefaultSetValues(ex, setIndex, logs) {
  const prev = logs && logs.length ? normalizeSetLog(logs[logs.length - 1]) : null;
  return normalizeSetLog({
    reps: targetForSet(ex, setIndex),
    loadKg: prev ? prev.loadKg : "",
    assistance: prev ? prev.assistance : "",
    rir: prev ? prev.rir : null,
    note: ""
  });
}
function ensureSetLogsCover(ex, count, logs) {
  const src = Array.isArray(logs) ? logs : [];
  const out = [];
  for (let i = 0; i < count; i++) {
    out[i] = src[i] && typeof src[i] === "object" ? normalizeSetLog(src[i]) : buildDefaultSetValues(ex, i, out);
  }
  return out;
}
function exerciseHistoryKey(name) {
  return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
}
function getExerciseHistory(name) {
  const key = exerciseHistoryKey(name);
  if (!key) return null;
  const rec = state.exerciseHistory[key];
  return rec && Array.isArray(rec.sets) && rec.sets.length ? rec : null;
}
function archiveExerciseLog(ex, sets) {
  const key = exerciseHistoryKey(ex && ex.name);
  const clean = (sets || []).filter(s => s && typeof s === "object").map(normalizeSetLog);
  if (!key || !clean.length) return;
  state.exerciseHistory[key] = { name: ex.name, date: todayIso(), sets: clean };
  saveExerciseHistory();
}
function archiveAllLoggedSets(plan) {
  if (!plan) return;
  let changed = false;
  plan.phases.forEach(ph => ph.exercises.forEach(ex => {
    if (ex.type === "circuit") return;
    const sets = getExerciseSetsLog(ex.id);
    const key = exerciseHistoryKey(ex.name);
    if (!sets.length || !key) return;
    state.exerciseHistory[key] = { name: ex.name, date: todayIso(), sets: sets.map(normalizeSetLog) };
    changed = true;
  }));
  if (changed) saveExerciseHistory();
}
function findCurrentWorkoutItem(plan) {
  if (!plan) return null;
  for (const phase of plan.phases) {
    for (const ex of phase.exercises) {
      if (!isItemDone(ex)) return ex;
    }
  }
  return null;
}
function scrollToCurrentExercise() {
  if (state.currentView !== "workout") return;
  const target = document.querySelector("#view-workout [data-current='1']");
  if (!target || !target.scrollIntoView) return;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
}
function maybeAutoStartRestAfterSet(ex, phase, exIdxInPhase, nowDone) {
  if (!getAutoRestSetting()) return;
  if (!nowDone) {
    if (ex.restSeconds) startRestTimer(ex.restSeconds, "Recupero — " + ex.name);
  } else {
    const isLastExInPhase = exIdxInPhase === phase.exercises.length - 1;
    if (isLastExInPhase) { if (phase.restAfter) startRestTimer(phase.restAfter, "Recupero tra fasi"); }
    else if (ex.restAfter) startRestTimer(ex.restAfter, "Recupero tra esercizi");
  }
}
function openSetEditor(plan, phase, ex, exIdxInPhase, setIndex, existingLog, isLogged) {
  if (!isLogged) markSessionStarted(plan);
  const completedRaw = Number(state.progress[ex.id]) || 0;
  const doneCount = Math.max(0, Math.min(ex.sets, completedRaw));
  const currentLogs = snapshotSetsLog(ex.id);
  let base;
  if (existingLog) base = normalizeSetLog(existingLog);
  else {
    const covered = ensureSetLogsCover(ex, doneCount, currentLogs);
    base = covered[setIndex] || buildDefaultSetValues(ex, setIndex, covered);
  }

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", (isLogged ? "Modifica serie " : "Serie ") + (setIndex + 1) + (isLogged ? "" : " di " + ex.sets) + " · " + ex.name));

  const valueF = el("div", "field", "<label>Ripetizioni o secondi</label>");
  const valueI = el("input"); valueI.type = "text"; valueI.setAttribute("inputmode", "decimal"); valueI.value = base.reps; valueI.placeholder = targetForSet(ex, setIndex) || "es. 12";
  valueF.appendChild(valueI); content.appendChild(valueF);

  const loadF = el("div", "field", "<label>Carico / zavorra (kg)</label>");
  const loadI = el("input"); loadI.type = "text"; loadI.setAttribute("inputmode", "decimal"); loadI.value = base.loadKg; loadI.placeholder = "es. 10"; loadI.maxLength = 16;
  loadF.appendChild(loadI); content.appendChild(loadF);

  const assistF = el("div", "field", "<label>Assistenza (elastico)</label>");
  const assistI = el("input"); assistI.type = "text"; assistI.value = base.assistance; assistI.placeholder = "es. elastico rosso"; assistI.maxLength = 40;
  assistF.appendChild(assistI); content.appendChild(assistF);

  const rirF = el("div", "field", "<label>RIR (ripetizioni in riserva)</label>");
  const rirRow = el("div", "rir-row");
  let selectedRir = base.rir;
  const rirBtns = [];
  for (let n = 0; n <= 4; n++) {
    const b = el("button", "rir-btn", String(n)); b.type = "button";
    b.classList.toggle("on", selectedRir === n);
    b.setAttribute("aria-pressed", selectedRir === n ? "true" : "false");
    b.addEventListener("click", () => {
      selectedRir = selectedRir === n ? null : n;
      rirBtns.forEach(x => { const val = parseInt(x.textContent, 10); x.classList.toggle("on", selectedRir === val); x.setAttribute("aria-pressed", selectedRir === val ? "true" : "false"); });
    });
    rirBtns.push(b); rirRow.appendChild(b);
  }
  rirF.appendChild(rirRow); content.appendChild(rirF);

  const noteF = el("div", "field", "<label>Nota breve (opzionale)</label>");
  const noteI = el("input"); noteI.type = "text"; noteI.value = base.note; noteI.placeholder = "es. ultima serie dura"; noteI.maxLength = 120;
  noteF.appendChild(noteI); content.appendChild(noteF);

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.addEventListener("click", closeSheet);
  const saveBtn = el("button", "btn-primary", isLogged ? "Salva modifiche" : "Salva serie");
  saveBtn.addEventListener("click", () => {
    const values = normalizeSetLog({ reps: valueI.value, loadKg: loadI.value, assistance: assistI.value, rir: selectedRir, note: noteI.value });
    const cur = Number(state.progress[ex.id]) || 0;
    const done = Math.max(0, Math.min(ex.sets, cur));
    const logsBefore = snapshotSetsLog(ex.id);
    const baseLogs = ensureSetLogsCover(ex, done, logsBefore);
    const recBefore = exerciseRecordBefore(ex, baseLogs);
    if (isLogged) {
      pushUndoAction(ex.id, cur, logsBefore);
      const newLogs = baseLogs.slice();
      newLogs[setIndex] = values;
      setExerciseSetsLog(ex.id, newLogs);
      saveProgress();
      if (cur >= ex.sets) archiveExerciseLog(ex, newLogs);
      renderWorkout();
      closeSheet();
      const progShown = cur >= ex.sets ? maybeSuggestProgression(plan, ex) === true : false;
      const prShown = !progShown && checkMaxLiftAfterSet(ex, values) === true;
      if (!prShown) toast("Serie aggiornata.");
      return;
    }
    if (cur >= ex.sets) { closeSheet(); return; }
    markSessionStarted(plan);
    pushUndoAction(ex.id, cur, logsBefore);
    const newLogs = baseLogs.slice();
    newLogs[setIndex] = values;
    state.progress[ex.id] = cur + 1;
    setExerciseSetsLog(ex.id, newLogs);
    saveProgress();
    const nowDone = cur + 1 >= ex.sets;
    if (nowDone) archiveExerciseLog(ex, newLogs);
    renderWorkout();
    closeSheet();
    maybeRequestNotifyPermission();
    maybeCelebrate(plan);
    maybeAutoStartRestAfterSet(ex, phase, exIdxInPhase, nowDone);
    const progShown = nowDone ? maybeSuggestProgression(plan, ex) === true : false;
    if (!progShown) {
      const prShown = checkMaxLiftAfterSet(ex, values) === true;
      if (!prShown) checkExerciseRecordAfterSet(ex, values, recBefore);
    }
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn); content.appendChild(actions);
  openSheet();
  setTimeout(() => { try { valueI.focus(); valueI.select(); } catch (e) {} }, 60);
}

function buildCircuitCard(circuit, phase, exIdxInPhase, plan, isCurrent) {
  const p = state.progress[circuit.id] || { completedRounds: 0, currentStepIndex: 0 };
  const steps = circuit.steps || [];
  const fullyDone = steps.length > 0 && p.completedRounds >= circuit.rounds;
  const card = el("div", "circuit-card" + (fullyDone ? " done" : "") + (isCurrent && !fullyDone ? " current" : ""));
  if (isCurrent && !fullyDone) card.dataset.current = "1";

  const head = el("div", "circuit-head");
  head.innerHTML = `<div class="circuit-title">${escapeHtml(circuit.name || "Circuito")}</div>`;
  const check = el("button", "exercise-check circuit-check", fullyDone ? "✓" : "");
  check.setAttribute("aria-label", fullyDone ? `${circuit.name}: azzera il circuito` : `${circuit.name}: segna l'esercizio corrente come fatto`);
  check.addEventListener("click", () => {
    if (!steps.length) { toast("Aggiungi almeno un esercizio al circuito dalle impostazioni."); return; }
    const prevSnapshot = state.progress[circuit.id] ? JSON.parse(JSON.stringify(state.progress[circuit.id])) : undefined;
    pushUndoAction(circuit.id, prevSnapshot);

    if (fullyDone) { delete state.progress[circuit.id]; saveProgress(); renderWorkout(); maybeCelebrate(plan); return; }

    markSessionStarted(plan);
    p.currentStepIndex += 1;
    let justFinishedRound = false, justFinishedCircuit = false;
    if (p.currentStepIndex >= steps.length) {
      p.completedRounds += 1; p.currentStepIndex = 0; justFinishedRound = true;
      if (p.completedRounds >= circuit.rounds) justFinishedCircuit = true;
    }
    state.progress[circuit.id] = p;
    saveProgress();
    renderWorkout();
    maybeCelebrate(plan);

    if (getAutoRestSetting()) {
      if (justFinishedCircuit) {
        const isLastInPhase = exIdxInPhase === phase.exercises.length - 1;
        if (isLastInPhase) { if (phase.restAfter) startRestTimer(phase.restAfter, "Recupero tra fasi"); }
        else if (circuit.restAfter) startRestTimer(circuit.restAfter, "Recupero tra esercizi");
      } else if (justFinishedRound) {
        if (circuit.restBetweenRounds) startRestTimer(circuit.restBetweenRounds, "Recupero tra giri — " + circuit.name);
      } else if (circuit.restBetweenExercises) {
        startRestTimer(circuit.restBetweenExercises, "Recupero — " + circuit.name);
      }
    }
  });
  head.appendChild(check);
  card.appendChild(head);

  const roundLabel = fullyDone ? circuit.rounds : p.completedRounds + 1;
  const stepLabel = fullyDone ? steps.length : p.currentStepIndex;
  card.appendChild(el("div", "circuit-progress",
    `Giro ${Math.min(roundLabel, circuit.rounds)}/${circuit.rounds} · Esercizio ${stepLabel}/${steps.length} in questo giro`));

  if (steps.length) {
    const stepsRow = el("div", "circuit-steps-row");
    let currentChipEl = null;
    steps.forEach((st, sIdx) => {
      const stepDoneInThisRound = !fullyDone && sIdx < p.currentStepIndex;
      const isCurrent = !fullyDone && sIdx === p.currentStepIndex;
      const chip = el("div", "circuit-step-chip" + (isCurrent ? " current" : "") + (stepDoneInThisRound || fullyDone ? " step-done" : ""));
      chip.innerHTML = `${escapeHtml(st.name || "Esercizio")}${st.reps ? `<span>${escapeHtml(st.reps)}</span>` : ""}`;
      if (isCurrent) currentChipEl = chip;
      stepsRow.appendChild(chip);
    });
    card.appendChild(stepsRow);
    // Keep the current exercise in view automatically as you progress
    // through the circuit, instead of making people hunt for it by hand.
    requestAnimationFrame(() => {
      const target = currentChipEl || stepsRow.lastElementChild;
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  } else {
    card.appendChild(el("div", "playlist-empty", "Nessun esercizio nel circuito."));
  }

  if (circuit.restBetweenExercises || circuit.restBetweenRounds) {
    const chipsWrap = el("div", "circuit-rest-chips");
    if (circuit.restBetweenExercises) {
      const chip = el("button", "rest-chip", "⏱ " + fmtRest(circuit.restBetweenExercises) + " tra esercizi");
      chip.addEventListener("click", () => startRestTimer(circuit.restBetweenExercises, "Recupero — " + circuit.name));
      chipsWrap.appendChild(chip);
    }
    if (circuit.restBetweenRounds) {
      const chip = el("button", "rest-chip", "⏱ " + fmtRest(circuit.restBetweenRounds) + " tra giri");
      chip.addEventListener("click", () => startRestTimer(circuit.restBetweenRounds, "Recupero tra giri — " + circuit.name));
      chipsWrap.appendChild(chip);
    }
    card.appendChild(chipsWrap);
  }
  if (circuit.note) card.appendChild(el("div", "exercise-note", escapeHtml(circuit.note)));

  return card;
}

function setFocusMode(on) {
  state.focusMode = !!on;
  localStorage.setItem(K_FOCUS_MODE, state.focusMode ? "1" : "0");
  if (state.currentView === "workout") renderWorkout();
}

function buildTodayPlanBanner(plan) {
  const today = todayIso();
  const idx = weekdayIndexFromIso(today);
  const scheduledId = getWeeklyPlanIdForDay(idx);
  if (!scheduledId || scheduledId === plan.id) return null;
  if (state.weeklySchedule.skip && state.weeklySchedule.skip[today]) return null;
  const sp = state.plans.find(p => p.id === scheduledId);
  if (!sp) return null;
  const todayEntries = calendarEntriesFor(state.calendar[today] || []);
  if (todayEntries.some(e => e && e.type === "plan" && e.planId === scheduledId && e.completed)) return null;
  const banner = el("div", "today-plan-banner");
  const info = el("div", "tp-info");
  info.appendChild(el("div", "tp-label", "Scheda di oggi"));
  info.appendChild(el("div", "tp-title", escapeHtml(sp.title)));
  banner.appendChild(info);
  const btn = el("button", "tp-btn", "Apri");
  btn.type = "button";
  btn.setAttribute("aria-label", "Apri la scheda di oggi: " + sp.title);
  btn.addEventListener("click", () => {
    state.currentPlanId = sp.id;
    localStorage.setItem(K_LAST_PLAN, sp.id);
    loadProgressForCurrentPlan();
    renderDrawer();
    renderWorkout();
    const v = $("#view-workout"); if (v) v.scrollTop = 0;
  });
  banner.appendChild(btn);
  return banner;
}
function renderWorkout() {
  const main = $("#view-workout");
  main.innerHTML = "";
  const focusOn = !!state.focusMode;
  const plan = getCurrentPlan();
  if (!plan) {
    main.classList.remove("focus-mode");
    main.appendChild(el("div", "empty-state", "<h3>Nessuna scheda selezionata</h3><p>Apri il menu per crearne una.</p>"));
    return;
  }
  main.classList.toggle("focus-mode", focusOn);
  const currentItem = findCurrentWorkoutItem(plan);
  if (focusOn) {
    const focusBar = el("div", "focus-bar");
    const focusLabel = el("span", "focus-bar-label");
    focusLabel.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-target"></use></svg><span>Modalità focus</span>';
    focusBar.appendChild(focusLabel);
    const exitBtn = el("button", "focus-exit-btn", "Esci dal focus");
    exitBtn.type = "button";
    exitBtn.setAttribute("aria-label", "Esci dalla modalità focus");
    exitBtn.addEventListener("click", () => setFocusMode(false));
    focusBar.appendChild(exitBtn);
    main.appendChild(focusBar);
    const quietNote = el("div", "focus-quiet-note");
    quietNote.setAttribute("role", "note");
    quietNote.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-bell-off"></use></svg><span>Per silenziare le notifiche delle altre app serve la modalità Non disturbare del telefono. Le notifiche, i suoni e gli avvisi di questa app restano attivi.</span>';
    main.appendChild(quietNote);
  }

  const titleBlock = el("div", "plan-title-block");
  const totalEx = plan.phases.reduce((s, ph) => s + ph.exercises.length, 0);
  const doneEx = plan.phases.reduce((s, ph) => s + ph.exercises.filter(e => isItemDone(e)).length, 0);
  const estStr = plan.estimatedMinutes ? ` · tempo stimato: ${fmtClock(plan.estimatedMinutes * 60)}` : "";
  titleBlock.innerHTML = `<h1>${escapeHtml(plan.title)}</h1><div class="plan-meta">${escapeHtml(plan.group)} · ${doneEx}/${totalEx} esercizi completati${estStr}</div>`;
  const toolbar = el("div", "workout-toolbar");
  const resetBtn = el("button", "plan-reset-btn", "↺ Reset progresso sessione");
  resetBtn.title = "Azzera il progresso della sessione in corso";
  resetBtn.addEventListener("click", () => {
    archiveAllLoggedSets(plan);
    clearPlanProgress(plan);
    renderWorkout();
    toast("Progresso sessione azzerato.");
  });
  toolbar.appendChild(resetBtn);
  const undoBtn = el("button", "undo-redo-btn", "↩"); undoBtn.title = "Annulla ultima azione"; undoBtn.setAttribute("aria-label", "Annulla ultima azione");
  undoBtn.addEventListener("click", () => { undoLastAction(); renderWorkout(); });
  const redoBtn = el("button", "undo-redo-btn", "↪"); redoBtn.title = "Ripristina azione annullata"; redoBtn.setAttribute("aria-label", "Ripristina azione annullata");
  redoBtn.addEventListener("click", () => { redoLastAction(); renderWorkout(); });
  toolbar.appendChild(undoBtn); toolbar.appendChild(redoBtn);
  if (!focusOn) {
    const focusBtn = el("button", "focus-toggle-btn");
    focusBtn.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-target"></use></svg><span>Focus allenamento</span>';
    focusBtn.type = "button";
    focusBtn.title = "Mostra solo l'esercizio corrente a schermo intero";
    focusBtn.setAttribute("aria-pressed", "false");
    focusBtn.addEventListener("click", () => setFocusMode(true));
    const editPlanBtn = el("button", "edit-plan-btn");
    editPlanBtn.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-pencil"></use></svg>';
    editPlanBtn.type = "button";
    editPlanBtn.title = "Modifica scheda";
    editPlanBtn.setAttribute("aria-label", "Modifica scheda " + plan.title);
    editPlanBtn.addEventListener("click", () => openPlanForm(plan.id));
    const focusGroup = el("div", "workout-toolbar-group");
    focusGroup.appendChild(focusBtn);
    focusGroup.appendChild(editPlanBtn);
    toolbar.appendChild(focusGroup);
  }
  titleBlock.appendChild(toolbar);
  main.appendChild(titleBlock);
  if (!focusOn) {
    const backupBanner = buildBackupReminderBanner();
    if (backupBanner) main.appendChild(backupBanner);
    const todayBanner = buildTodayPlanBanner(plan);
    if (todayBanner) main.appendChild(todayBanner);
  }

  const reducedItems = [];
  plan.phases.forEach((phase, phIdx) => {
    const phaseHasCurrent = !focusOn || !!(currentItem && phase.exercises.some(e => e.id === currentItem.id));
    if (!phaseHasCurrent) {
      phase.exercises.forEach(e => { if (!isItemDone(e)) reducedItems.push(e); });
      return;
    }
    const phaseEl = el("div", "phase");
    const header = el("div", "phase-header");
    header.appendChild(el("h2", "", escapeHtml(phase.name)));
    phaseEl.appendChild(header);

    phase.exercises.forEach((ex, exIdxInPhase) => {
      if (ex.type === "circuit") {
        if (focusOn && (!currentItem || currentItem.id !== ex.id)) { if (!isItemDone(ex)) reducedItems.push(ex); return; }
        const circuitCard = buildCircuitCard(ex, phase, exIdxInPhase, plan, !!currentItem && currentItem.id === ex.id);
        if (focusOn) circuitCard.classList.add("focus-current");
        phaseEl.appendChild(circuitCard);
        if (!focusOn && ex.restAfter) {
          const div = el("div", "rest-divider");
          div.innerHTML = `<div class="line"></div>`;
          const btn = el("button", "", "⏱ " + fmtRest(ex.restAfter) + " prima del prossimo esercizio");
          btn.addEventListener("click", () => startRestTimer(ex.restAfter, "Recupero tra esercizi"));
          div.appendChild(btn);
          div.appendChild(el("div", "line"));
          phaseEl.appendChild(div);
        }
        return;
      }

      if (focusOn && (!currentItem || currentItem.id !== ex.id)) { if (!isItemDone(ex)) reducedItems.push(ex); return; }
      const completedRaw = Number(state.progress[ex.id]) || 0;
      const completed = Math.max(0, Math.min(ex.sets, completedRaw));
      const isDone = completedRaw >= ex.sets;
      const isCurrent = !!currentItem && currentItem.id === ex.id && !isDone;
      const row = el("div", "exercise" + (isDone ? " done" : "") + (isCurrent ? " current" : "") + (focusOn ? " focus-current" : ""));
      row.dataset.exId = ex.id;
      if (isCurrent) row.dataset.current = "1";

      const info = el("div", "exercise-info");
      let html;
      if (Array.isArray(ex.repScheme) && ex.repScheme.length) {
        const nextTarget = completed < ex.repScheme.length ? ex.repScheme[completed] : null;
        const schemeStr = ex.repScheme.join("-");
        html = `<div class="exercise-name">${escapeHtml(ex.name)}</div><div class="exercise-detail">${ex.sets} serie · schema ${escapeHtml(schemeStr)}</div>`;
        html += `<div class="exercise-next-target">${nextTarget !== null ? `Prossima: <strong>${nextTarget}</strong> ripetizioni` : "Schema completato ✓"}</div>`;
      } else {
        const detail = `${ex.sets} serie × ${escapeHtml(ex.reps)}`;
        html = `<div class="exercise-name">${escapeHtml(ex.name)}</div><div class="exercise-detail">${detail}</div>`;
      }
      const prog = getExerciseProgression(ex);
      if (prog) {
        const curStep = prog.steps[prog.current] || "";
        const nextStep = prog.steps[prog.current + 1] || "";
        html += `<div class="exercise-progression"><span class="ep-tag">Variante</span> <strong>${escapeHtml(curStep)}</strong> <span class="ep-count">${prog.current + 1}/${prog.steps.length}</span>${nextStep ? ` <span class="ep-next">→ ${escapeHtml(nextStep)}</span>` : ""}</div>`;
        if (prog.criterion && prog.criterion.value !== null) html += `<div class="exercise-criterion">Criterio: ${escapeHtml(formatCriterion(prog.criterion, ex))}</div>`;
      }
      if (ex.note) html += `<div class="exercise-note">${escapeHtml(ex.note)}</div>`;
      info.innerHTML = html;

      const historyRec = getExerciseHistory(ex.name);
      if (historyRec) {
        const lastEl = el("div", "last-time");
        lastEl.innerHTML = `<span class="lt-label">Ultima volta</span> · ${escapeHtml(fmtDate(historyRec.date))}: ${escapeHtml(formatSetsSummary(historyRec.sets, ex))}`;
        info.appendChild(lastEl);
      }

      const setsLog = getExerciseSetsLog(ex.id);
      const strip = el("div", "set-strip");
      for (let i = 0; i < ex.sets; i++) {
        const isLogged = i < completed;
        const isNext = !isLogged && i === completed && !isDone;
        const logEntry = isLogged && setsLog[i] ? setsLog[i] : null;
        const chip = el("button", "set-chip" + (isLogged ? " logged" : "") + (isNext ? " next" : "") + (!isLogged && !isNext ? " future" : ""));
        chip.type = "button";
        const chipVal = isLogged ? formatLoggedValue(logEntry ? logEntry.reps : targetForSet(ex, i), ex) : formatLoggedValue(targetForSet(ex, i), ex);
        chip.innerHTML = `<span class="set-num">${i + 1}</span><span class="set-val">${escapeHtml(chipVal)}</span>`;
        if (isLogged) {
          chip.setAttribute("aria-label", `Modifica valori serie ${i + 1} di ${ex.name}`);
          chip.title = "Tocca per modificare i valori";
          chip.addEventListener("click", () => openSetEditor(plan, phase, ex, exIdxInPhase, i, logEntry, true));
        } else if (isNext) {
          chip.setAttribute("aria-label", `Modifica i valori della serie ${i + 1} di ${ex.name}`);
          chip.title = "Tocca per modificare i valori";
          chip.addEventListener("click", () => openSetEditor(plan, phase, ex, exIdxInPhase, i, null, false));
        } else {
          chip.disabled = true;
        }
        strip.appendChild(chip);
      }
      info.appendChild(strip);

      if (isTimedHoldExercise(ex)) {
        const holdSec = holdSecondsForExercise(ex);
        const prepBtn = el("button", "rest-chip prep-chip", "▶ 3-2-1" + (holdSec ? " · poi " + holdSec + "s" : " · preparati"));
        prepBtn.type = "button";
        prepBtn.title = "Preparazione 3-2-1 prima della tenuta";
        prepBtn.setAttribute("aria-label", `Preparazione 3-2-1 prima della tenuta di ${ex.name}`);
        prepBtn.addEventListener("click", (e) => { e.stopPropagation(); startPrepCountdown(plan, ex); });
        info.appendChild(prepBtn);
      }

      const linkedNotes = getLinkedTechNotes(ex);
      if (linkedNotes.length) {
        const notesBtn = el("button", "tech-note-btn", "Note tecniche (" + linkedNotes.length + ")");
        notesBtn.type = "button";
        notesBtn.setAttribute("aria-label", `Apri le note tecniche di ${ex.name}`);
        notesBtn.addEventListener("click", (e) => { e.stopPropagation(); openExerciseTechNotes(ex, linkedNotes); });
        info.appendChild(notesBtn);
      }
      const videoUrl = safeVideoUrl(ex.videoUrl);
      if (videoUrl) {
        const videoBtn = el("a", "tech-note-btn video-link-btn", "▶ Video");
        videoBtn.href = videoUrl;
        videoBtn.target = "_blank";
        videoBtn.rel = "noopener noreferrer";
        videoBtn.setAttribute("aria-label", `Apri il video di ${ex.name}`);
        videoBtn.addEventListener("click", (e) => e.stopPropagation());
        info.appendChild(videoBtn);
      }
      const progressBtn = el("button", "tech-note-btn progress-btn", "Progressi");
      progressBtn.type = "button";
      progressBtn.setAttribute("aria-label", `Apri i progressi di ${ex.name}`);
      progressBtn.addEventListener("click", (e) => { e.stopPropagation(); openExerciseProgress(ex.name); });
      info.appendChild(progressBtn);

      if (ex.restSeconds) {
        const chip = el("button", "rest-chip", "⏱ " + fmtRest(ex.restSeconds) + " tra le serie");
        chip.addEventListener("click", (e) => { e.stopPropagation(); startRestTimer(ex.restSeconds, "Recupero — " + ex.name); });
        info.appendChild(chip);
      }
      row.appendChild(info);

      const progressEl = el("div", "exercise-progress", `${completed}/${ex.sets}`);
      row.appendChild(progressEl);

      const check = el("button", "exercise-check", isDone ? "✓" : "");
      check.setAttribute("aria-label", isDone ? `${ex.name}: togli l'ultima serie` : `${ex.name}: segna la serie ${completed + 1} come completata`);
      check.addEventListener("click", () => {
        const cur = Number(state.progress[ex.id]) || 0;
        const logsBefore = snapshotSetsLog(ex.id);
        if (cur >= ex.sets) {
          // Tap on a completed exercise removes only the last set, never the whole exercise.
          const newVal = Math.max(0, ex.sets - 1);
          pushUndoAction(ex.id, cur, logsBefore);
          applyProgressValue(ex.id, newVal);
          setExerciseSetsLog(ex.id, logsBefore.slice(0, newVal));
          saveProgress();
          renderWorkout();
          return;
        }
        const doneCount = Math.max(0, Math.min(ex.sets, cur));
        const baseLogs = ensureSetLogsCover(ex, doneCount, logsBefore);
        const recBefore = exerciseRecordBefore(ex, baseLogs);
        const setIndex = doneCount;
        const values = buildDefaultSetValues(ex, setIndex, baseLogs);
        markSessionStarted(plan);
        pushUndoAction(ex.id, cur, logsBefore);
        const newLogs = baseLogs.slice();
        newLogs[setIndex] = values;
        state.progress[ex.id] = cur + 1;
        setExerciseSetsLog(ex.id, newLogs);
        saveProgress();
        const nowDone = cur + 1 >= ex.sets;
        if (nowDone) archiveExerciseLog(ex, newLogs);
        renderWorkout();
        maybeRequestNotifyPermission();
        maybeCelebrate(plan);
        maybeAutoStartRestAfterSet(ex, phase, exIdxInPhase, nowDone);
        const progShown = nowDone ? maybeSuggestProgression(plan, ex) === true : false;
        if (!progShown) {
          const prShown = checkMaxLiftAfterSet(ex, values) === true;
          if (!prShown) checkExerciseRecordAfterSet(ex, values, recBefore);
        }
      });
      row.appendChild(check);

      phaseEl.appendChild(row);

      if (ex.restAfter && !focusOn) {
        const div = el("div", "rest-divider");
        div.innerHTML = `<div class="line"></div>`;
        const btn = el("button", "", "⏱ " + fmtRest(ex.restAfter) + " prima del prossimo esercizio");
        btn.addEventListener("click", () => startRestTimer(ex.restAfter, "Recupero tra esercizi"));
        div.appendChild(btn);
        div.appendChild(el("div", "line"));
        phaseEl.appendChild(div);
      }
    });

    main.appendChild(phaseEl);

    if (!focusOn && phase.restAfter && phIdx < plan.phases.length - 1) {
      const div = el("div", "phase-rest-divider");
      const btn = el("button", "", "⏱ Recupero tra fasi — " + fmtRest(phase.restAfter));
      btn.addEventListener("click", () => startRestTimer(phase.restAfter, "Recupero tra fasi"));
      div.appendChild(btn);
      main.appendChild(div);
    }
  });

  const finishBtn = el("button", "finish-btn");
  finishBtn.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-flag"></use></svg><span>Termina allenamento</span>';
  finishBtn.addEventListener("click", () => openFinishWorkout(plan));

  if (focusOn) {
    if (!currentItem) {
      // All exercises done: green box, then the finish button, then (if any) the rest list.
      main.appendChild(el("div", "focus-done", "Tutti gli esercizi completati. Chiudi la sessione con il riepilogo."));
      main.appendChild(finishBtn);
    }
    if (reducedItems.length) {
      const rest = el("div", "focus-rest");
      rest.appendChild(el("div", "focus-rest-title", reducedItems.length === 1 ? "Resto della scheda · 1 esercizio" : "Resto della scheda · " + reducedItems.length + " esercizi"));
      reducedItems.forEach(item => {
        let progTxt;
        if (item.type === "circuit") {
          const p = state.progress[item.id] || { completedRounds: 0, currentStepIndex: 0 };
          progTxt = Math.min(item.rounds, Number(p.completedRounds) || 0) + "/" + item.rounds + " giri";
        } else {
          progTxt = Math.max(0, Math.min(item.sets, Number(state.progress[item.id]) || 0)) + "/" + item.sets + " serie";
        }
        const line = el("div", "focus-rest-item");
        line.innerHTML = `<span>${escapeHtml(item.name || (item.type === "circuit" ? "Circuito" : "Esercizio"))}</span><small>${escapeHtml(progTxt)}</small>`;
        rest.appendChild(line);
      });
      main.appendChild(rest);
    }
    if (currentItem) main.appendChild(finishBtn);
  } else {
    main.appendChild(finishBtn);
  }
  if (focusOn) requestAnimationFrame(() => { main.scrollTop = 0; });
}

function maybeCelebrate(plan) {
  const totalEx = plan.phases.reduce((s, ph) => s + ph.exercises.length, 0);
  const doneEx = plan.phases.reduce((s, ph) => s + ph.exercises.filter(e => isItemDone(e)).length, 0);
  if (totalEx > 0 && doneEx === totalEx && !state.celebratedSession) {
    state.celebratedSession = true;
    toast("Tutti gli esercizi completati. Premi Termina allenamento per il riepilogo.", 3800);
  }
}

/* =========================================================
   SKILL PROGRESSIONS — ordered variants with a pass criterion,
   double progression on rep/time ranges, and deload hints.
   Stored on the exercise as:
   ex.progression = { steps: [...], current: 0, criterion: { sets, value, maxRir } }
   Nothing is changed in the plan until the user confirms.
   ========================================================= */
let progressionPrompted = new Set();

function normalizeProgression(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const steps = Array.isArray(raw.steps)
    ? raw.steps.map(s => String(s === undefined || s === null ? "" : s).trim().slice(0, 40)).filter(Boolean).slice(0, 12)
    : [];
  if (!steps.length) return null;
  let current = parseInt(raw.current, 10);
  if (isNaN(current) || current < 0) current = 0;
  if (current > steps.length - 1) current = steps.length - 1;
  const rc = raw.criterion && typeof raw.criterion === "object" && !Array.isArray(raw.criterion) ? raw.criterion : {};
  let sets = parseInt(rc.sets, 10);
  if (isNaN(sets) || sets < 1) sets = 1;
  const rawVal = String(rc.value === undefined || rc.value === null ? "" : rc.value).replace(",", ".");
  let value = rawVal === "" ? NaN : parseFloat(rawVal);
  if (isNaN(value) || value <= 0) value = null;
  let maxRir = rc.maxRir;
  if (maxRir === "" || maxRir === undefined || maxRir === null) maxRir = null;
  else { maxRir = parseInt(maxRir, 10); if (isNaN(maxRir) || maxRir < 0 || maxRir > 4) maxRir = null; }
  return { steps, current, criterion: { sets, value, maxRir } };
}
function parseProgressionStepsInput(text) {
  const out = [];
  String(text || "").split(",").forEach(part => {
    const s = part.trim().slice(0, 40);
    if (s && !out.includes(s) && out.length < 12) out.push(s);
  });
  return out;
}
function formatProgressionNumber(n) {
  const v = Math.round(Number(n) * 100) / 100;
  return Number.isInteger(v) ? String(v) : String(v).replace(".", ",");
}
function progressionUnitLabel(ex) {
  const u = exerciseValueUnit(ex);
  if (u === "s") return "s";
  if (u === "min") return " min";
  return " rip.";
}
function formatCriterion(c, ex) {
  if (!c || c.value === null || c.value === undefined) return "";
  let txt = (Number(c.sets) || 1) + " serie da " + formatProgressionNumber(c.value) + progressionUnitLabel(ex);
  if (c.maxRir !== null && c.maxRir !== undefined) txt += " · RIR ≤ " + c.maxRir;
  return txt;
}
function getExerciseProgression(ex) { return normalizeProgression(ex && ex.progression); }
function parseRepRange(text) {
  const s = String(text === undefined || text === null ? "" : text);
  const m = s.match(/(\d+(?:[.,]\d+)?)\s*[-–]\s*(\d+(?:[.,]\d+)?)/);
  if (!m) return null;
  const min = parseFloat(m[1].replace(",", ".")), max = parseFloat(m[2].replace(",", "."));
  if (isNaN(min) || isNaN(max) || max < min) return null;
  return { min, max };
}
function parseSingleTargetNumber(text) {
  const s = String(text === undefined || text === null ? "" : text);
  if (/(\d+(?:[.,]\d+)?)\s*[-–]\s*(\d+(?:[.,]\d+)?)/.test(s)) return null;
  const m = s.match(/(\d+(?:[.,]\d+)?)/);
  if (!m) return null;
  const v = parseFloat(m[1].replace(",", "."));
  return isNaN(v) || v <= 0 ? null : v;
}
function progressionRaiseStep(ex) {
  const unit = exerciseValueUnit(ex);
  if (unit === "s") return 10;
  if (unit === "min") return 1;
  return 2;
}
function progressionLowerStep(ex) {
  const unit = exerciseValueUnit(ex);
  if (unit === "s") return 5;
  if (unit === "min") return 1;
  return 1;
}
function replaceRepsNumber(text, newMin, newMax) {
  const s = String(text === undefined || text === null ? "" : text);
  if (newMax === null || newMax === undefined) {
    return s.replace(/\d+(?:[.,]\d+)?/, formatProgressionNumber(newMin));
  }
  return s.replace(/(\d+(?:[.,]\d+)?)\s*[-–]\s*(\d+(?:[.,]\d+)?)/, formatProgressionNumber(newMin) + "-" + formatProgressionNumber(newMax));
}

function evaluateProgression(ex, logs) {
  const prog = getExerciseProgression(ex);
  const isCustom = Array.isArray(ex.repScheme) && ex.repScheme.length > 0;
  const range = isCustom ? null : parseRepRange(ex.reps);
  const single = (!isCustom && !range) ? parseSingleTargetNumber(ex.reps) : null;
  const count = Math.max(1, parseInt(ex.sets, 10) || 1);
  const setLogs = (logs || []).slice(0, count);
  const values = setLogs.map(l => parseLoggedNumber(l && l.reps));
  if (setLogs.length < count || values.some(v => v === null)) return { belowMin: false, suggestion: null };
  const unit = progressionUnitLabel(ex);
  const crit = prog && prog.criterion && prog.criterion.value !== null ? prog.criterion : null;
  const belowMin = !!(range && values.every(v => v < range.min));
  if (belowMin) return { belowMin: true, suggestion: null };
  const hasNext = !!(prog && prog.current < prog.steps.length - 1);
  function advanceSuggestion(title, badge, text, keyPrefix) {
    const from = prog.steps[prog.current], to = prog.steps[prog.current + 1];
    return {
      kind: "advance", key: keyPrefix + ":" + prog.current + ":" + to, title, badge, text,
      changeLabel: "Variante", before: from, after: to,
      apply: () => { ex.progression = Object.assign({}, prog, { current: prog.current + 1 }); }
    };
  }
  if (prog && crit) {
    const qualifying = setLogs.filter((l, i) => values[i] >= crit.value && (crit.maxRir === null || (l.rir !== null && l.rir <= crit.maxRir))).length;
    if (qualifying < Math.max(1, crit.sets || 1)) return { belowMin: false, suggestion: null };
    if (hasNext) {
      return { belowMin: false, suggestion: advanceSuggestion("Criterio raggiunto", "Progressione",
        "Hai soddisfatto il criterio (" + formatCriterion(crit, ex) + ").", "criterion") };
    }
    // Last variant reached: fall through to range progression below, if any.
  } else if (prog && hasNext && !crit) {
    // No criterion set: the target itself is the criterion.
    if (range && values.every(v => v >= range.max)) {
      return { belowMin: false, suggestion: advanceSuggestion("Range al massimo", "Doppia progressione",
        "Hai raggiunto il massimo del range (" + formatProgressionNumber(range.max) + unit + ") in tutte le " + count + " serie.", "range") };
    }
    if (single !== null && values.every(v => v >= single)) {
      return { belowMin: false, suggestion: advanceSuggestion("Target raggiunto", "Doppia progressione",
        "Hai raggiunto il target (" + formatProgressionNumber(single) + unit + ") in tutte le " + count + " serie.", "target") };
    }
    return { belowMin: false, suggestion: null };
  }
  if (range && values.every(v => v >= range.max)) {
    const width = range.max > range.min ? range.max - range.min : progressionRaiseStep(ex);
    const newMin = range.max, newMax = range.max + width;
    const newReps = replaceRepsNumber(ex.reps, newMin, newMax);
    if (!newReps || newReps === ex.reps) return { belowMin: false, suggestion: null };
    return { belowMin: false, suggestion: {
      kind: "range", key: "range:" + newReps, title: "Range al massimo", badge: "Doppia progressione",
      text: "Hai raggiunto il massimo del range (" + formatProgressionNumber(range.max) + unit + ") in tutte le " + count + " serie.",
      changeLabel: "Range", before: String(ex.reps), after: newReps,
      apply: () => { ex.reps = newReps; }
    }};
  }
  return { belowMin: false, suggestion: null };
}

function buildDeloadSuggestion(ex) {
  const prog = getExerciseProgression(ex);
  if (prog && prog.current > 0) {
    const from = prog.steps[prog.current], to = prog.steps[prog.current - 1];
    return {
      kind: "deload", key: "deload-variant:" + prog.current + ":" + to, title: "Deload suggerito", badge: "2 sessioni sotto il minimo",
      text: "Sei rimasto sotto il minimo del range per 2 sessioni di fila. Torna alla variante più facile.",
      changeLabel: "Variante", before: from, after: to,
      apply: () => { ex.progression = Object.assign({}, prog, { current: prog.current - 1 }); }
    };
  }
  const count = Math.max(1, parseInt(ex.sets, 10) || 1);
  if (count > 1) {
    const newSets = count - 1;
    return {
      kind: "deload", key: "deload-sets:" + newSets, title: "Deload suggerito", badge: "2 sessioni sotto il minimo",
      text: "Sei rimasto sotto il minimo del range per 2 sessioni di fila. Prova una serie in meno per recuperare.",
      changeLabel: "Serie", before: count + " serie", after: newSets + " serie",
      apply: () => { ex.sets = newSets; }
    };
  }
  const isCustom = Array.isArray(ex.repScheme) && ex.repScheme.length > 0;
  const range = isCustom ? null : parseRepRange(ex.reps);
  if (range && range.min > 1) {
    const step = progressionLowerStep(ex);
    const newMin = Math.max(1, range.min - step);
    const newMax = Math.max(newMin + 1, range.max - step);
    const newReps = replaceRepsNumber(ex.reps, newMin, newMax);
    if (newReps && newReps !== ex.reps) {
      return {
        kind: "deload", key: "deload-range:" + newReps, title: "Deload suggerito", badge: "2 sessioni sotto il minimo",
        text: "Sei rimasto sotto il minimo del range per 2 sessioni di fila. Abbassa il range per ripartire da un carico gestibile.",
        changeLabel: "Range", before: String(ex.reps), after: newReps,
        apply: () => { ex.reps = newReps; }
      };
    }
  }
  return null;
}

function openProgressionSuggestion(plan, ex, sg) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", sg.title));
  const card = el("div", "prog-suggest");
  card.innerHTML = `<div class="prog-suggest-ex">${escapeHtml(ex.name || "Esercizio")}</div>
    <div class="prog-suggest-text">${escapeHtml(sg.text)}</div>
    <div class="prog-suggest-change"><span class="prog-suggest-label">${escapeHtml(sg.changeLabel || "Modifica")}</span>
    <div class="prog-change-row"><span class="prog-before">${escapeHtml(String(sg.before))}</span><span class="prog-arrow">→</span><span class="prog-after">${escapeHtml(String(sg.after))}</span></div></div>
    <div class="gen-hint">Nessuna modifica viene applicata alla scheda finché non confermi.</div>`;
  content.appendChild(card);
  const actions = el("div", "sheet-actions");
  const rejectBtn = el("button", "btn-secondary", "Non ora");
  rejectBtn.addEventListener("click", () => {
    if (sg.kind === "deload") { ex.belowMinStreak = 0; delete ex.belowMinAt; delete ex.belowMinBase; savePlans(); }
    closeSheet();
    toast("Nessuna modifica.");
  });
  const applyBtn = el("button", "btn-primary", "Applica");
  applyBtn.addEventListener("click", () => {
    sg.apply();
    if (sg.kind === "deload") { ex.belowMinStreak = 0; delete ex.belowMinAt; delete ex.belowMinBase; }
    savePlans();
    closeSheet();
    renderWorkout();
    toast(sg.kind === "deload" ? "Deload applicato." : "Progressione aggiornata.");
  });
  actions.appendChild(rejectBtn); actions.appendChild(applyBtn); content.appendChild(actions);
  openSheet();
}

function maybeSuggestProgression(plan, ex) {
  if (!plan || !ex || ex.type === "circuit") return false;
  const count = Math.max(0, parseInt(ex.sets, 10) || 0);
  const cur = Number(state.progress[ex.id]) || 0;
  if (!count || cur < count) return false;
  const logs = ensureSetLogsCover(ex, count, getExerciseSetsLog(ex.id));
  const result = evaluateProgression(ex, logs);
  let changed = false;
  let suggestion = result.suggestion;
  // Count at most one session result per session, based on the latest values:
  // quick-tapping the sets and then editing them must not count twice or reset
  // the streak while the session is still in progress.
  const sessionTag = String(getSessionStart(plan.id) || Date.now());
  const sameSession = ex.belowMinAt === sessionTag;
  const baseStreak = sameSession ? (parseInt(ex.belowMinBase, 10) || 0) : (parseInt(ex.belowMinStreak, 10) || 0);
  if (!sameSession) { ex.belowMinAt = sessionTag; ex.belowMinBase = baseStreak; changed = true; }
  const streak = baseStreak + (result.belowMin ? 1 : 0);
  if ((parseInt(ex.belowMinStreak, 10) || 0) !== streak) { ex.belowMinStreak = streak; changed = true; }
  if (result.belowMin) {
    if (streak < 2) { if (changed) savePlans(); return false; }
    suggestion = buildDeloadSuggestion(ex);
    if (!suggestion) { if (changed) savePlans(); return false; }
  }
  if (changed) savePlans();
  if (!suggestion) return false;
  const promptKey = plan.id + "|" + ex.id + "|" + suggestion.key;
  if (progressionPrompted.has(promptKey)) return false;
  progressionPrompted.add(promptKey);
  openProgressionSuggestion(plan, ex, suggestion);
  return true;
}

/* Technical notes linked to an exercise, readable from the workout card. */
function getLinkedTechNotes(ex) {
  const ids = Array.isArray(ex && ex.techNoteIds) ? ex.techNoteIds : [];
  return ids.map(id => state.techNotes.find(n => n && n.id === id)).filter(Boolean);
}
function openExerciseTechNotes(ex, notes) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Note tecniche · " + (ex.name || "Esercizio")));
  const list = el("div", "ex-notes-list");
  notes.forEach(n => {
    const card = el("div", "ex-note-card");
    card.innerHTML = `<div class="ex-note-title">${escapeHtml(n.title || "Senza titolo")}</div>`
      + (n.date ? `<div class="ex-note-date">${escapeHtml(fmtDate(n.date))}</div>` : "")
      + `<div class="ex-note-body">${escapeHtml(n.body || "")}</div>`;
    list.appendChild(card);
  });
  content.appendChild(list);
  const actions = el("div", "sheet-actions");
  const closeBtn = el("button", "btn-primary", "Chiudi");
  closeBtn.addEventListener("click", closeSheet);
  actions.appendChild(closeBtn); content.appendChild(actions);
  openSheet();
}

/* =========================================================
   WORKOUT SESSIONS — session start, finish + summary, history,
   automatic calendar mark, and weekly statistics.
   ========================================================= */
const PATTERN_OPTIONS = [["push", "Spinta"], ["pull", "Tirata"], ["skill", "Skill"], ["legs", "Gambe"], ["core", "Core"]];
const PATTERN_LABELS = { push: "Spinta", pull: "Tirata", skill: "Skill", legs: "Gambe", core: "Core" };

/* Screen Wake Lock: keeps the screen on while a workout session is open.
   If the browser does not support it (or refuses), the app just carries on. */
let wakeLockSentinel = null;
async function requestWakeLock() {
  try {
    if (!("wakeLock" in navigator) || !navigator.wakeLock || typeof navigator.wakeLock.request !== "function") return;
    if (document.visibilityState !== "visible") return;
    if (wakeLockSentinel) return;
    const sentinel = await navigator.wakeLock.request("screen");
    wakeLockSentinel = sentinel;
    if (sentinel && sentinel.addEventListener) sentinel.addEventListener("release", () => { if (wakeLockSentinel === sentinel) wakeLockSentinel = null; });
  } catch (e) { wakeLockSentinel = null; }
}
function releaseWakeLock() {
  const s = wakeLockSentinel;
  wakeLockSentinel = null;
  if (s) { try { const p = s.release(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
}
function hasActiveWorkoutSession() {
  const cp = getCurrentPlan();
  return !!(cp && getSessionStart(cp.id));
}
function syncWakeLock() {
  if (hasActiveWorkoutSession()) requestWakeLock();
  else releaseWakeLock();
}

function getSessionStart(planId) {
  if (!planId) return null;
  const v = parseInt(localStorage.getItem(K_SESSION_START_PREFIX + planId) || "", 10);
  return (!isNaN(v) && v > 0) ? v : null;
}
function markSessionStarted(plan) {
  if (!plan) return;
  if (!getSessionStart(plan.id)) {
    localStorage.setItem(K_SESSION_START_PREFIX + plan.id, String(Date.now()));
    requestWakeLock();
  }
}
function clearSessionStart(planId) {
  if (planId) localStorage.removeItem(K_SESSION_START_PREFIX + planId);
  releaseWakeLock();
}
function progressHasActivity(plan) {
  if (!plan) return false;
  return plan.phases.some(ph => ph.exercises.some(e => {
    const p = state.progress[e.id];
    if (e.type === "circuit") return !!p && ((Number(p.completedRounds) || 0) > 0 || (Number(p.currentStepIndex) || 0) > 0);
    return (Number(p) || 0) > 0;
  }));
}
function clearPlanProgress(plan) {
  if (!plan) return;
  plan.phases.forEach(ph => ph.exercises.forEach(e => { delete state.progress[e.id]; }));
  delete state.progress._sets;
  saveProgress();
  clearUndoStacks();
  clearSessionStart(plan.id);
  state.celebratedSession = false;
  progressionPrompted.clear();
  prPromptDeclined.clear();
}
function fmtDuration(sec) {
  sec = Math.max(0, Math.round(Number(sec) || 0));
  if (sec < 3600) return fmtClock(sec);
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  return h + "h " + String(m).padStart(2, "0") + "m";
}
function parseLoggedNumber(v) {
  const m = String(v === undefined || v === null ? "" : v).replace(",", ".").match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
function sessionVolume(sets) {
  let sum = 0, has = false;
  (sets || []).forEach(s => {
    const n = parseLoggedNumber(s && s.reps);
    if (n !== null) { sum += n; has = true; }
  });
  return has ? Math.round(sum * 100) / 100 : null;
}
function formatVolume(value, ex) {
  if (value === null || value === undefined || isNaN(Number(value))) return "";
  const n = Number(value);
  const num = Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10);
  const unit = exerciseValueUnit(ex || {});
  return unit ? num + unit : num + " rip.";
}
function buildSessionFromProgress(plan) {
  const finishedAt = Date.now();
  const startedAt = getSessionStart(plan.id);
  const durationSec = startedAt ? Math.max(0, Math.round((finishedAt - startedAt) / 1000)) : 0;
  const exercises = [];
  let setsDone = 0, setsTotal = 0, exercisesDone = 0, exercisesTotal = 0, circuitsDone = 0, circuitsTotal = 0;
  plan.phases.forEach(ph => ph.exercises.forEach(ex => {
    exercisesTotal++;
    if (ex.type === "circuit") {
      circuitsTotal++;
      const p = state.progress[ex.id] || { completedRounds: 0, currentStepIndex: 0 };
      const stepsLen = (ex.steps || []).length;
      const roundsDone = Math.min(ex.rounds, Math.max(0, Number(p.completedRounds) || 0));
      const done = roundsDone >= ex.rounds;
      if (done) { exercisesDone++; circuitsDone++; }
      const curStep = Math.min(stepsLen, Math.max(0, Number(p.currentStepIndex) || 0));
      const stepsDoneCount = roundsDone * stepsLen + (done ? 0 : curStep);
      if (roundsDone > 0 || curStep > 0) {
        exercises.push({
          id: ex.id, type: "circuit", name: ex.name || "Circuito",
          pattern: PATTERN_LABELS[ex.pattern] ? ex.pattern : "",
          done, rounds: ex.rounds, roundsDone, stepsCount: stepsLen,
          setsDone: stepsDoneCount, setsTotal: ex.rounds * stepsLen,
          reps: "", sets: [], volume: null
        });
      }
      return;
    }
    const cur = Math.max(0, Math.min(ex.sets, Number(state.progress[ex.id]) || 0));
    setsTotal += ex.sets;
    setsDone += cur;
    const done = cur >= ex.sets;
    if (done) exercisesDone++;
    if (cur > 0) {
      const logs = ensureSetLogsCover(ex, cur, getExerciseSetsLog(ex.id));
      exercises.push({
        id: ex.id, type: "exercise", name: ex.name || "Esercizio", pattern: ex.pattern || "",
        done, setsTarget: ex.sets, setsDone: cur, reps: ex.reps || "",
        sets: logs, volume: sessionVolume(logs)
      });
    }
  }));
  return {
    id: uid("ses"), date: todayIso(), startedAt: startedAt || null, finishedAt, durationSec,
    planId: plan.id, planTitle: plan.title || "Scheda", planGroup: plan.group || "",
    setsDone, setsTotal, exercisesDone, exercisesTotal, circuitsDone, circuitsTotal, exercises
  };
}
function sessionTime(s) { return Number(s && s.finishedAt) || (s && s.date ? new Date(s.date + "T12:00:00").getTime() : 0); }
function sessionDateLabel(s) { return s && s.finishedAt ? fmtDateTime(s.finishedAt) : fmtDate(s && s.date); }
function findPreviousSession(planId, excludeId, beforeTime) {
  let best = null;
  const limit = beforeTime !== undefined && beforeTime !== null ? beforeTime : Infinity;
  (state.sessions || []).forEach(s => {
    if (!s || s.planId !== planId || (excludeId && s.id === excludeId)) return;
    const t = sessionTime(s);
    if (t > limit) return;
    if (!best || t > sessionTime(best)) best = s;
  });
  return best;
}
function markCalendarForSession(plan, session) {
  const ds = session.date || todayIso();
  if (!Array.isArray(state.calendar[ds])) state.calendar[ds] = [];
  const entries = state.calendar[ds];
  const existing = entries.find(e => e && e.type === "plan" && e.planId === plan.id);
  if (existing) {
    existing.completed = true;
    if (!existing.id) existing.id = uid("cal");
  } else {
    entries.push({ id: uid("cal"), type: "plan", planId: plan.id, label: "", completed: true });
  }
  saveCalendar();
}
function openFinishWorkout(plan) {
  if (!plan) return;
  if (!progressHasActivity(plan)) { toast("Nessuna serie completata: non c'è nulla da salvare."); return; }
  const totalEx = plan.phases.reduce((s, ph) => s + ph.exercises.length, 0);
  const doneEx = plan.phases.reduce((s, ph) => s + ph.exercises.filter(e => isItemDone(e)).length, 0);
  const missing = Math.max(0, totalEx - doneEx);
  if (missing > 0) { openIncompleteConfirm(plan, missing, totalEx); return; }
  finalizeWorkout(plan);
}
function openIncompleteConfirm(plan, missing, totalEx) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Terminare l'allenamento?"));
  const msg = missing === 1 ? "Manca 1 esercizio su " + totalEx + "." : "Mancano " + missing + " esercizi su " + totalEx + ".";
  const warn = el("div", "finish-warning");
  warn.innerHTML = `<strong>${escapeHtml(msg)}</strong><span>La sessione verrà salvata come incompleta. Il progresso della scheda verrà azzerato.</span>`;
  content.appendChild(warn);
  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Continua allenamento");
  cancelBtn.addEventListener("click", closeSheet);
  const okBtn = el("button", "btn-primary", "Termina comunque");
  okBtn.addEventListener("click", () => { closeSheet(); finalizeWorkout(plan); });
  actions.appendChild(cancelBtn); actions.appendChild(okBtn); content.appendChild(actions);
  openSheet();
}
function finalizeWorkout(plan) {
  if (!plan) return;
  const session = buildSessionFromProgress(plan);
  if (!session.exercises.length) { toast("Nessuna serie completata: non c'è nulla da salvare."); return; }
  const previous = findPreviousSession(plan.id);
  state.sessions.push(session);
  saveSessions();
  markCalendarForSession(plan, session);
  archiveAllLoggedSets(plan);
  clearPlanProgress(plan);
  renderWorkout();
  showSessionSummary(session, previous);
}
function buildSessionStatsGrid(session) {
  const grid = el("div", "summary-grid");
  const add = (label, value, sub) => {
    const cell = el("div", "summary-stat");
    cell.innerHTML = `<span class="summary-stat-label">${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong>${sub ? `<span class="summary-stat-sub">${escapeHtml(sub)}</span>` : ""}`;
    grid.appendChild(cell);
  };
  add("Durata", session.startedAt ? fmtDuration(session.durationSec) : "—");
  add("Serie", (session.setsDone || 0) + "/" + (session.setsTotal || 0));
  add("Esercizi", (session.exercisesDone || 0) + "/" + (session.exercisesTotal || 0), session.circuitsTotal ? "circuiti " + (session.circuitsDone || 0) + "/" + session.circuitsTotal : "");
  return grid;
}
function sessionExerciseDeltaText(ex, prevSession) {
  if (!prevSession) return "";
  const prevEx = (prevSession.exercises || []).find(x => x && x.type !== "circuit" && exerciseHistoryKey(x.name) === exerciseHistoryKey(ex.name));
  if (!prevEx) return "nuovo rispetto alla volta scorsa";
  const curVol = ex.volume, prevVol = prevEx.volume;
  if (curVol !== null && curVol !== undefined && prevVol !== null && prevVol !== undefined) {
    const diff = Math.round((Number(curVol) - Number(prevVol)) * 100) / 100;
    if (diff === 0) return "volume uguale alla volta scorsa";
    return "vs volta scorsa " + (diff > 0 ? "+" : "-") + formatVolume(Math.abs(diff), ex);
  }
  const d = (Number(ex.setsDone) || 0) - (Number(prevEx.setsDone) || 0);
  if (d === 0) return "stesse serie della volta scorsa";
  return "vs volta scorsa " + (d > 0 ? "+" : "-") + Math.abs(d) + " serie";
}
function buildSessionExerciseList(session, prevSession) {
  const wrap = el("div", "session-ex-list");
  const list = (session.exercises || []).filter(x => x && (x.type === "circuit" ? (Number(x.roundsDone) || 0) > 0 : (Number(x.setsDone) || 0) > 0));
  if (!list.length) { wrap.appendChild(el("div", "playlist-empty", "Nessun esercizio registrato.")); return wrap; }
  list.forEach(ex => {
    const item = el("div", "session-ex");
    const head = el("div", "session-ex-head");
    const name = el("span", "session-ex-name", escapeHtml(ex.name || "Esercizio"));
    if (ex.pattern && PATTERN_LABELS[ex.pattern]) name.appendChild(el("span", "pattern-badge", escapeHtml(PATTERN_LABELS[ex.pattern])));
    head.appendChild(name);
    head.appendChild(el("span", "session-ex-meta", ex.type === "circuit" ? `${ex.roundsDone}/${ex.rounds} giri` + (ex.setsDone ? ` · ${ex.setsDone} serie` : "") : `${ex.setsDone}/${ex.setsTarget} serie`));
    item.appendChild(head);
    if (ex.type !== "circuit") {
      const subParts = [];
      if (ex.volume !== null && ex.volume !== undefined) subParts.push("Volume " + formatVolume(ex.volume, ex));
      if (prevSession) { const dt = sessionExerciseDeltaText(ex, prevSession); if (dt) subParts.push(dt); }
      if (subParts.length) item.appendChild(el("div", "session-ex-sub", escapeHtml(subParts.join(" · "))));
      const vals = formatSetsSummary(ex.sets || [], ex);
      if (vals) item.appendChild(el("div", "session-ex-values", escapeHtml(vals)));
    }
    wrap.appendChild(item);
  });
  wrap.appendChild(el("div", "session-legend", "Il volume somma i valori numerici registrati nelle serie (ripetizioni o secondi)."));
  return wrap;
}
function buildSessionComparison(session, prev) {
  const box = el("div", "session-compare");
  box.appendChild(el("div", "session-section-title", "Confronto con la sessione precedente"));
  if (!prev) {
    box.appendChild(el("div", "gen-hint", "Nessuna sessione precedente per questa scheda."));
    return box;
  }
  box.appendChild(el("div", "session-compare-date", "Volta scorsa: " + sessionDateLabel(prev) + " · " + (prev.startedAt ? fmtDuration(prev.durationSec) + " · " : "") + (prev.setsDone || 0) + "/" + (prev.setsTotal || 0) + " serie"));
  const rows = [];
  if (session.startedAt && prev.startedAt) {
    const dDur = (Number(session.durationSec) || 0) - (Number(prev.durationSec) || 0);
    rows.push(["Durata", fmtDuration(session.durationSec), dDur === 0 ? "uguale" : (dDur > 0 ? "+" : "-") + fmtClock(Math.abs(dDur))]);
  } else {
    rows.push(["Durata", session.startedAt ? fmtDuration(session.durationSec) : "—", "—"]);
  }
  const dSets = (Number(session.setsDone) || 0) - (Number(prev.setsDone) || 0);
  rows.push(["Serie", (session.setsDone || 0) + "/" + (session.setsTotal || 0), dSets === 0 ? "uguale" : (dSets > 0 ? "+" : "-") + Math.abs(dSets)]);
  const dEx = (Number(session.exercisesDone) || 0) - (Number(prev.exercisesDone) || 0);
  rows.push(["Esercizi", (session.exercisesDone || 0) + "/" + (session.exercisesTotal || 0), dEx === 0 ? "uguale" : (dEx > 0 ? "+" : "-") + Math.abs(dEx)]);
  rows.forEach(r => {
    const row = el("div", "compare-row");
    row.innerHTML = `<span>${escapeHtml(r[0])}</span><span>${escapeHtml(r[1])}</span><span class="compare-delta">${escapeHtml(r[2])}</span>`;
    box.appendChild(row);
  });
  return box;
}
function showSessionSummary(session, previous) {
  const full = (session.exercisesTotal || 0) > 0 && (session.exercisesDone || 0) >= session.exercisesTotal;
  const field = $("#confettiField");
  field.innerHTML = "";
  if (full) {
    const colors = [chartColor(1), chartColor(0), chartColor(3), chartColor(2), chartColor(4)];
    for (let i = 0; i < 40; i++) {
      const piece = el("div", "confetti-piece");
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = (1.8 + Math.random() * 1.6) + "s";
      piece.style.animationDelay = (Math.random() * 0.6) + "s";
      field.appendChild(piece);
    }
  }
  $("#celebrationTitle").textContent = full ? "Allenamento completato" : "Allenamento terminato";
  $("#summarySub").textContent = (session.planTitle || "Scheda") + " · " + sessionDateLabel(session) + (full ? "" : " · sessione incompleta");
  const body = $("#summaryBody");
  body.innerHTML = "";
  body.appendChild(buildSessionStatsGrid(session));
  body.appendChild(el("div", "session-section-title", "Volume per esercizio"));
  body.appendChild(buildSessionExerciseList(session, previous));
  body.appendChild(buildSessionComparison(session, previous));
  const q = randomQuote();
  $("#celebrationQuote").textContent = `"${q.text}"`;
  $("#celebrationAuthor").textContent = "— " + q.author;
  $("#celebrationOverlay").classList.add("open");
}
function hideCelebration() {
  const overlay = $("#celebrationOverlay");
  const wasOpen = overlay.classList.contains("open");
  overlay.classList.remove("open");
  if (wasOpen) toast("Sessione salvata nello storico.");
}
function openSessionDetail(session) {
  if (!session) return;
  const prev = findPreviousSession(session.planId, session.id, sessionTime(session));
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", escapeHtml(session.planTitle || "Sessione")));
  content.appendChild(el("div", "session-detail-date", escapeHtml(sessionDateLabel(session))));
  content.appendChild(buildSessionStatsGrid(session));
  content.appendChild(el("div", "session-section-title", "Esercizi e valori"));
  content.appendChild(buildSessionExerciseList(session, prev));
  content.appendChild(buildSessionComparison(session, prev));
  const actions = el("div", "sheet-actions");
  const closeBtn = el("button", "btn-primary", "Chiudi");
  closeBtn.addEventListener("click", closeSheet);
  actions.appendChild(closeBtn); content.appendChild(actions);
  openSheet();
}
function parseIsoDate(iso) {
  const p = String(iso || "").split("-").map(Number);
  if (p.length !== 3 || p.some(n => isNaN(n))) return null;
  return new Date(p[0], p[1] - 1, p[2]);
}
function isoFromDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function addDaysIso(iso, days) {
  const d = parseIsoDate(iso);
  if (!d) return iso;
  d.setDate(d.getDate() + days);
  return isoFromDate(d);
}
function weekStartIso(iso) {
  const d = parseIsoDate(iso);
  if (!d) return iso;
  const dow = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dow);
  return isoFromDate(d);
}
function shortDayMonth(iso) {
  const d = parseIsoDate(iso);
  return d ? d.toLocaleDateString("it-IT", { day: "numeric", month: "short" }) : "";
}
function weekRangeLabel(startIso) {
  const s = parseIsoDate(startIso), e = parseIsoDate(addDaysIso(startIso, 6));
  if (!s || !e) return "";
  const endTxt = e.toLocaleDateString("it-IT", { day: "numeric", month: "short" });
  if (s.getMonth() === e.getMonth()) return s.getDate() + "–" + endTxt;
  return shortDayMonth(startIso) + "–" + endTxt;
}
function sanitizeSessionExercise(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const type = raw.type === "circuit" ? "circuit" : "exercise";
  const name = String(raw.name || (type === "circuit" ? "Circuito" : "Esercizio")).slice(0, 120);
  if (type === "circuit") {
    const rounds = Math.max(1, parseInt(raw.rounds, 10) || 1);
    const roundsDone = Math.max(0, Math.min(rounds, parseInt(raw.roundsDone, 10) || 0));
    const stepsCount = Math.max(0, Math.min(200, parseInt(raw.stepsCount, 10) || 0));
    const setsTotal = Math.max(0, parseInt(raw.setsTotal, 10) || rounds * stepsCount);
    const setsDone = Math.max(0, Math.min(setsTotal || 9999, parseInt(raw.setsDone, 10) || roundsDone * stepsCount));
    const pattern = PATTERN_LABELS[raw.pattern] ? raw.pattern : "";
    return { id: raw.id || "", type: "circuit", name, pattern, done: roundsDone >= rounds, rounds, roundsDone, stepsCount, setsDone, setsTotal, reps: "", sets: [], volume: null };
  }
  const sets = Array.isArray(raw.sets) ? raw.sets.filter(s => s && typeof s === "object").map(normalizeSetLog) : [];
  const setsTarget = Math.max(1, parseInt(raw.setsTarget, 10) || sets.length || 1);
  const setsDone = Math.max(0, Math.min(setsTarget, parseInt(raw.setsDone, 10) || sets.length || 0));
  const reps = String(raw.reps || raw.repsTarget || "").slice(0, 40);
  const pattern = PATTERN_LABELS[raw.pattern] ? raw.pattern : "";
  const ex = {
    id: raw.id || "", type: "exercise", name, pattern, done: setsDone >= setsTarget,
    setsTarget, setsDone, reps, sets: sets.slice(0, setsDone), volume: null
  };
  ex.volume = raw.volume !== undefined && raw.volume !== null && !isNaN(Number(raw.volume)) ? Number(raw.volume) : sessionVolume(ex.sets);
  return ex;
}
function sanitizeSessionsList(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  raw.forEach(r => {
    if (!r || typeof r !== "object" || Array.isArray(r)) return;
    const exercises = (Array.isArray(r.exercises) ? r.exercises : []).map(sanitizeSessionExercise).filter(Boolean);
    const rec = {
      id: r.id ? String(r.id) : "",
      date: typeof r.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.date) ? r.date : todayIso(),
      startedAt: r.startedAt !== undefined && r.startedAt !== null && !isNaN(Number(r.startedAt)) ? Number(r.startedAt) : null,
      finishedAt: r.finishedAt !== undefined && r.finishedAt !== null && !isNaN(Number(r.finishedAt)) ? Number(r.finishedAt) : (r.date ? new Date(r.date + "T12:00:00").getTime() : Date.now()),
      durationSec: Math.max(0, parseInt(r.durationSec, 10) || 0),
      planId: r.planId ? String(r.planId) : "",
      planTitle: String(r.planTitle || "Scheda").slice(0, 160),
      planGroup: String(r.planGroup || "").slice(0, 80),
      setsDone: Math.max(0, parseInt(r.setsDone, 10) || 0),
      setsTotal: Math.max(0, parseInt(r.setsTotal, 10) || 0),
      exercisesDone: Math.max(0, parseInt(r.exercisesDone, 10) || 0),
      exercisesTotal: Math.max(0, parseInt(r.exercisesTotal, 10) || 0),
      circuitsDone: Math.max(0, parseInt(r.circuitsDone, 10) || 0),
      circuitsTotal: Math.max(0, parseInt(r.circuitsTotal, 10) || 0),
      exercises
    };
    if (!rec.exercisesTotal) rec.exercisesTotal = rec.exercises.length;
    if (!rec.setsTotal) rec.setsTotal = rec.exercises.reduce((a, e) => a + (e.type === "circuit" ? 0 : (e.setsTarget || 0)), 0);
    if (!rec.setsDone) rec.setsDone = rec.exercises.reduce((a, e) => a + (e.type === "circuit" ? 0 : (e.setsDone || 0)), 0);
    if (!rec.exercises.length && !rec.setsDone) return;
    out.push(rec);
  });
  return out;
}
function renderHistory() {
  const statsWrap = $("#historyStats");
  if (!statsWrap) return;
  const today = todayIso();
  const sessions = (state.sessions || []).slice().sort((a, b) => sessionTime(b) - sessionTime(a));
  const cutoff = addDaysIso(today, -27);
  const recent = sessions.filter(s => s && s.date && s.date >= cutoff && s.date <= today);
  const currentWeek = weekStartIso(today);
  const weekStarts = [];
  for (let i = 3; i >= 0; i--) weekStarts.push(addDaysIso(currentWeek, -7 * i));
  const weekSets = {};
  weekStarts.forEach(w => {
    weekSets[w] = { _none: 0 };
    PATTERN_OPTIONS.forEach(([k]) => { weekSets[w][k] = 0; });
  });
  let unassignedSets = 0;
  sessions.forEach(s => {
    if (!s || !s.date) return;
    const w = weekStartIso(s.date);
    if (!weekSets[w]) return;
    (s.exercises || []).forEach(ex => {
      if (!ex) return;
      const n = Number(ex.setsDone) || 0;
      if (!n) return;
      if (PATTERN_LABELS[ex.pattern]) weekSets[w][ex.pattern] += n;
      else { weekSets[w]._none += n; unassignedSets += n; }
    });
  });
  const totalPatternSets = weekStarts.reduce((sum, w) => sum + PATTERN_OPTIONS.reduce((a, [k]) => a + weekSets[w][k], 0), 0);
  const weekCounts = {};
  sessions.forEach(s => {
    if (!s || !s.date) return;
    const w = weekStartIso(s.date);
    weekCounts[w] = (weekCounts[w] || 0) + 1;
  });
  let streak = 0;
  let cursor = (weekCounts[currentWeek] || 0) >= 2 ? currentWeek : addDaysIso(currentWeek, -7);
  while ((weekCounts[cursor] || 0) >= 2) { streak++; cursor = addDaysIso(cursor, -7); }

  statsWrap.innerHTML = "";
  const addCard = (label, value, sub) => {
    const c = el("div", "stat-card");
    c.innerHTML = `<span class="stat-label">${escapeHtml(label)}</span><strong class="stat-value">${escapeHtml(String(value))}</strong>${sub ? `<span class="stat-sub">${escapeHtml(sub)}</span>` : ""}`;
    statsWrap.appendChild(c);
  };
  addCard("Sessioni · ultime 4 settimane", recent.length, sessions.length === 1 ? "1 sessione in totale" : sessions.length + " sessioni in totale");
  addCard("Serie per pattern · 4 settimane", totalPatternSets);
  addCard("Streak settimanale", streak, "settimane di fila con almeno 2 sessioni");
  renderExerciseProgressList();

  const tableWrap = $("#historyPatternTable");
  tableWrap.innerHTML = "";
  const table = el("table", "stats-table");
  let head = "<thead><tr><th>Pattern</th>";
  weekStarts.forEach(w => { head += `<th>${escapeHtml(weekRangeLabel(w))}</th>`; });
  head += "</tr></thead><tbody>";
  PATTERN_OPTIONS.forEach(([key, label]) => {
    head += `<tr><td class="pattern-cell">${escapeHtml(label)}</td>`;
    weekStarts.forEach(w => {
      const n = weekSets[w][key];
      head += `<td class="${n ? "" : "zero"}">${n}</td>`;
    });
    head += "</tr>";
  });
  head += "</tbody>";
  table.innerHTML = head;
  tableWrap.appendChild(table);
  const hint = $("#historyPatternHint");
  if (!totalPatternSets && !unassignedSets) hint.textContent = "Assegna un pattern (Spinta, Tirata, Skill, Gambe, Core) agli esercizi e ai circuiti nell'editor della scheda: qui vedrai le serie completate ogni settimana.";
  else if (!totalPatternSets && unassignedSets) hint.textContent = "Le serie completate non hanno un pattern: assegnalo agli esercizi e ai circuiti nell'editor della scheda (Spinta, Tirata, Skill, Gambe, Core).";
  else if (unassignedSets) hint.textContent = (unassignedSets === 1 ? "1 serie senza pattern non è conteggiata." : unassignedSets + " serie senza pattern non sono conteggiate.") + " Assegna un pattern nell'editor della scheda (vale anche per i circuiti).";
  else hint.textContent = "";

  const list = $("#historyList");
  list.innerHTML = "";
  if (!sessions.length) {
    list.appendChild(el("div", "playlist-empty", "Nessuna sessione salvata. Termina un allenamento per ritrovarla qui."));
    return;
  }
  sessions.forEach(s => {
    const row = el("button", "history-row");
    row.type = "button";
    const parts = [];
    parts.push(s.startedAt ? fmtDuration(s.durationSec || 0) : "durata —");
    parts.push((s.setsDone || 0) + "/" + (s.setsTotal || 0) + " serie");
    parts.push((s.exercisesDone || 0) + "/" + (s.exercisesTotal || 0) + " esercizi");
    row.innerHTML = `<div class="history-main"><div class="history-title">${escapeHtml(s.planTitle || "Scheda")}</div><div class="history-date">${escapeHtml(sessionDateLabel(s))}</div><div class="history-meta">${escapeHtml(parts.join(" · "))}</div></div><span class="history-chev" aria-hidden="true">›</span>`;
    row.addEventListener("click", () => openSessionDetail(s));
    list.appendChild(row);
  });
}

/* =========================================================
   TIMER / STOPWATCH — two independent clocks that can run at once.
   The floating widget shows one at a time (toggle), the full-screen
   Timer view shows both together.

   Both clocks are tracked using real wall-clock timestamps (endAt /
   startedAt), not just a per-second counter. Android sometimes reloads
   a backgrounded PWA tab (e.g. after using the camera/gallery) to free
   memory, which would wipe a plain in-memory counter. Anchoring to an
   actual timestamp — saved to localStorage — means the clocks pick up
   exactly where they should be even after a reload, instead of
   silently resetting.
   ========================================================= */
const K_TIMER_STATE = "mca_timer_state_v1";
const restTimer = { baseSeconds: 60, remaining: 60, running: false, intervalId: null, label: "", endAt: null };
const stopwatch = { baseElapsed: 0, startedAt: null, running: false, intervalId: null, beepIntervalSec: parseInt(localStorage.getItem("mca_stopwatch_beep") || "0", 10), lastBeepMark: 0 };
let widgetMode = "timer"; // which clock the compact floating widget is currently showing

function fmtClock(totalSec) {
  totalSec = Math.max(0, Math.round(totalSec));
  const m = Math.floor(totalSec / 60), s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function restTimerRemaining() {
  if (restTimer.running && restTimer.endAt) return Math.max(0, Math.round((restTimer.endAt - Date.now()) / 1000));
  return restTimer.remaining;
}
function stopwatchElapsed() {
  return stopwatch.baseElapsed + (stopwatch.running && stopwatch.startedAt ? (Date.now() - stopwatch.startedAt) / 1000 : 0);
}
function saveTimerState() {
  localStorage.setItem(K_TIMER_STATE, JSON.stringify({
    restTimer: { baseSeconds: restTimer.baseSeconds, remaining: restTimer.remaining, running: restTimer.running, endAt: restTimer.endAt, label: restTimer.label },
    stopwatch: { baseElapsed: stopwatch.baseElapsed, startedAt: stopwatch.startedAt, running: stopwatch.running, beepIntervalSec: stopwatch.beepIntervalSec }
  }));
}
function restoreTimerState() {
  const saved = JSON.parse(localStorage.getItem(K_TIMER_STATE) || "null");
  if (!saved) return;
  if (saved.restTimer) {
    restTimer.baseSeconds = saved.restTimer.baseSeconds || 60;
    restTimer.label = saved.restTimer.label || "";
    if (saved.restTimer.running && saved.restTimer.endAt) {
      const rem = Math.round((saved.restTimer.endAt - Date.now()) / 1000);
      if (rem > 0) {
        restTimer.remaining = rem; restTimer.running = true; restTimer.endAt = saved.restTimer.endAt;
        startClockInterval("timer");
        widgetMode = "timer";
      } else {
        restTimer.remaining = 0; restTimer.running = false; restTimer.endAt = null;
        setTimeout(() => { alertRestFinished(3); }, 400);
        setTimeout(scrollToCurrentExercise, 600);
      }
    } else {
      restTimer.remaining = saved.restTimer.remaining != null ? saved.restTimer.remaining : restTimer.baseSeconds;
    }
  }
  if (saved.stopwatch) {
    stopwatch.baseElapsed = saved.stopwatch.baseElapsed || 0;
    stopwatch.beepIntervalSec = saved.stopwatch.beepIntervalSec || 0;
    if (saved.stopwatch.running && saved.stopwatch.startedAt) {
      stopwatch.running = true; stopwatch.startedAt = saved.stopwatch.startedAt;
      startClockInterval("stopwatch");
      widgetMode = "stopwatch";
    }
  }
}

function clockFor(which) { return which === "timer" ? restTimer : stopwatch; }
function startClockInterval(which) {
  stopClockInterval(which);
  if (which === "timer") restTimer.intervalId = setInterval(restTimerTick, 1000);
  else stopwatch.intervalId = setInterval(stopwatchTick, 1000);
}
function stopClockInterval(which) {
  const clock = clockFor(which);
  if (clock.intervalId) { clearInterval(clock.intervalId); clock.intervalId = null; }
}
function restTimerTick() {
  restTimer.remaining = restTimerRemaining();
  if (restTimer.remaining <= 0) {
    restTimer.remaining = 0;
    stopClockInterval("timer");
    restTimer.running = false; restTimer.endAt = null;
    saveTimerState();
    alertRestFinished(3);
    notifyRestFinished();
    scrollToCurrentExercise();
  }
  refreshAllTimerDisplays();
}
function stopwatchTick() {
  const elapsedNow = stopwatchElapsed();
  if (stopwatch.beepIntervalSec > 0) {
    const mark = Math.floor(elapsedNow / stopwatch.beepIntervalSec);
    if (mark > stopwatch.lastBeepMark) { stopwatch.lastBeepMark = mark; if (getRestSoundSetting()) playBeep(1); }
  }
  refreshAllTimerDisplays();
}

/* ---- configurable rest-end alerts (sound and vibration) ---- */
function getRestSoundSetting() { return localStorage.getItem(K_REST_SOUND) !== "0"; }
function setRestSoundSetting(on) { localStorage.setItem(K_REST_SOUND, on ? "1" : "0"); }
function getRestVibrationSetting() { return localStorage.getItem(K_REST_VIBRATION) !== "0"; }
function setRestVibrationSetting(on) { localStorage.setItem(K_REST_VIBRATION, on ? "1" : "0"); }
function syncRestAlertTogglesUI() {
  const s = $("#restSoundToggle"), v = $("#restVibrationToggle");
  if (s) { s.classList.toggle("on", getRestSoundSetting()); s.setAttribute("aria-checked", getRestSoundSetting() ? "true" : "false"); }
  if (v) {
    const vb = "vibrate" in navigator;
    v.classList.toggle("on", getRestVibrationSetting() && vb);
    v.setAttribute("aria-checked", getRestVibrationSetting() && vb ? "true" : "false");
    v.title = vb ? "" : "La vibrazione non è supportata su questo browser.";
  }
}
function vibratePhone(pattern) {
  if (!getRestVibrationSetting()) return;
  try { if (navigator.vibrate) navigator.vibrate(pattern || [200, 100, 200]); } catch (e) {}
}
function alertRestFinished(times) {
  if (getRestSoundSetting()) playBeep(times === undefined ? 3 : times);
  vibratePhone([200, 100, 200]);
}

let beepCtx = null;
function getBeepCtx() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!beepCtx) beepCtx = new Ctx();
    if (beepCtx.state === "suspended") { try { beepCtx.resume().catch(() => {}); } catch (e) {} }
    return beepCtx;
  } catch (e) { return null; }
}
function playBeep(times, freq) {
  times = times || 3;
  const ctx = getBeepCtx();
  if (!ctx) return;
  const delays = times === 1 ? [0] : (times === 2 ? [0, 220] : [0, 220, 440]);
  delays.forEach((delay) => {
    setTimeout(() => {
      try {
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq || (times === 1 ? 660 : 880);
        gain.gain.value = 0.3;
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + 0.18);
      } catch (e) {}
    }, delay);
  });
}

function toggleClock(which) {
  if (which === "timer") {
    if (restTimer.running) {
      // Read the remaining time BEFORE flipping `running`: the helpers only
      // count while running, so doing it after would put the pause value back
      // to the starting time.
      restTimer.remaining = Math.max(0, Math.round((restTimer.endAt - Date.now()) / 1000));
      restTimer.endAt = null;
      restTimer.running = false;
      stopClockInterval("timer");
    } else {
      if (restTimer.remaining <= 0) restTimer.remaining = restTimer.baseSeconds;
      restTimer.running = true;
      restTimer.endAt = Date.now() + restTimer.remaining * 1000;
      startClockInterval("timer");
    }
  } else {
    if (stopwatch.running) {
      // Freeze the elapsed time first, then mark it paused.
      stopwatch.baseElapsed = stopwatchElapsed();
      stopwatch.startedAt = null;
      stopwatch.running = false;
      stopClockInterval("stopwatch");
    } else {
      stopwatch.running = true;
      stopwatch.startedAt = Date.now();
      startClockInterval("stopwatch");
    }
  }
  saveTimerState();
  refreshAllTimerDisplays();
}
function resetClock(which) {
  if (which === "timer") {
    restTimer.running = false; restTimer.endAt = null; stopClockInterval("timer");
    restTimer.remaining = restTimer.baseSeconds;
  } else {
    stopwatch.running = false; stopwatch.startedAt = null; stopClockInterval("stopwatch");
    stopwatch.baseElapsed = 0; stopwatch.lastBeepMark = 0;
  }
  saveTimerState();
  refreshAllTimerDisplays();
}

function refreshAllTimerDisplays() {
  const restVal = restTimerRemaining();
  const stopwatchVal = stopwatchElapsed();

  // Compact widget: shows whichever clock is currently selected there
  const widgetClock = clockFor(widgetMode);
  const widgetVal = widgetMode === "timer" ? restVal : stopwatchVal;
  $("#timerDisplay").textContent = fmtClock(widgetVal);
  const toggleBtn = $("#timerToggleBtn");
  if (toggleBtn) {
    toggleBtn.textContent = "⏱ " + fmtClock(widgetVal);
    toggleBtn.classList.toggle("running", !!widgetClock.running);
    toggleBtn.setAttribute("aria-label", "Apri il timer — " + fmtClock(widgetVal) + (widgetClock.running ? " in corso" : ""));
  }
  $("#timerAdjustRow").style.display = widgetMode === "timer" ? "flex" : "none";
  $("#timerStartBtn").textContent = widgetClock.running ? "Pausa" : "Avvia";
  document.querySelectorAll(".mode-timer-btn").forEach(b => b.classList.toggle("active", widgetMode === "timer"));
  document.querySelectorAll(".mode-stopwatch-btn").forEach(b => b.classList.toggle("active", widgetMode === "stopwatch"));
  $("#timerLabel").textContent = widgetMode === "timer" ? (restTimer.label || "") : "";

  // Full-screen Timer view: both clocks always shown together
  document.querySelectorAll(".restTimerDisplayFull").forEach(elx => elx.textContent = fmtClock(restVal));
  document.querySelectorAll(".stopwatchDisplayFull").forEach(elx => elx.textContent = fmtClock(stopwatchVal));
  document.querySelectorAll(".restTimerStartBtnFull").forEach(b => b.textContent = restTimer.running ? "Pausa" : "Avvia");
  document.querySelectorAll(".stopwatchStartBtnFull").forEach(b => b.textContent = stopwatch.running ? "Pausa" : "Avvia");
  const labelEl = $("#restTimerLabelFull"); if (labelEl) labelEl.textContent = restTimer.label || "";
}

function startRestTimer(seconds, label) {
  getBeepCtx();
  restTimer.baseSeconds = seconds; restTimer.remaining = seconds; restTimer.label = label || "";
  widgetMode = "timer";
  restTimer.running = true;
  restTimer.endAt = Date.now() + seconds * 1000;
  startClockInterval("timer");
  saveTimerState();
  refreshAllTimerDisplays();
}

/* ---- 3-2-1 prep countdown before holds and vertical holds ---- */
function isTimedHoldExercise(ex) {
  if (!ex || ex.type === "circuit") return false;
  const unit = exerciseValueUnit(ex);
  if (unit === "s" || unit === "min") return true;
  // Holds and verticals (handstand work) get the prep even when written in reps.
  return /vertical|handstand|hold|tenut|static|isometr|plank|lever|flag|\bsit\b/i.test(String(ex.name || ""));
}
function holdSecondsForExercise(ex) {
  if (!ex) return null;
  const range = parseRepRange(ex.reps);
  const single = range ? null : parseSingleTargetNumber(ex.reps);
  let val = range ? range.max : single;
  if (val === null || val === undefined || isNaN(val) || val <= 0) return null;
  if (exerciseValueUnit(ex) === "min") val = val * 60;
  return Math.max(1, Math.round(val));
}
const prepTimer = { running: false, remaining: 0, intervalId: null, planId: null, exId: null, holdSec: 0, label: "" };
function renderPrepOverlay() {
  const overlay = $("#prepOverlay");
  if (!overlay) return;
  overlay.classList.toggle("open", prepTimer.running);
  if (!prepTimer.running) return;
  const countEl = $("#prepCount");
  if (countEl) countEl.textContent = prepTimer.remaining > 0 ? String(prepTimer.remaining) : "VIA!";
  const labelEl = $("#prepLabel"); if (labelEl) labelEl.textContent = prepTimer.label;
  overlay.classList.toggle("go", prepTimer.remaining <= 0);
}
function prepCue(isGo) {
  if (getRestSoundSetting()) playBeep(1, isGo ? 990 : 660);
  vibratePhone(isGo ? [120] : [50]);
}
function stopPrepCountdown() {
  if (prepTimer.intervalId) { clearInterval(prepTimer.intervalId); prepTimer.intervalId = null; }
  prepTimer.running = false;
  renderPrepOverlay();
}
function startPrepCountdown(plan, ex) {
  if (!plan || !ex) return;
  if (prepTimer.intervalId) clearInterval(prepTimer.intervalId);
  getBeepCtx();
  prepTimer.running = true;
  prepTimer.remaining = 3;
  prepTimer.planId = plan.id;
  prepTimer.exId = ex.id;
  prepTimer.holdSec = holdSecondsForExercise(ex);
  prepTimer.label = ex.name || "Esercizio";
  renderPrepOverlay();
  prepCue(false);
  prepTimer.intervalId = setInterval(() => {
    if (!prepTimer.running) return;
    prepTimer.remaining -= 1;
    if (prepTimer.remaining > 0) {
      renderPrepOverlay();
      prepCue(false);
      return;
    }
    if (prepTimer.remaining === 0) {
      renderPrepOverlay();
      prepCue(true);
      return;
    }
    // Countdown done: start the hold timer, or the stopwatch when the exercise has no target.
    const holdSec = prepTimer.holdSec;
    const label = prepTimer.label;
    const exId = prepTimer.exId;
    clearInterval(prepTimer.intervalId);
    prepTimer.intervalId = null;
    prepTimer.running = false;
    renderPrepOverlay();
    const planNow = state.plans.find(p => p.id === state.currentPlanId) || null;
    const exNow = planNow ? planNow.phases.flatMap(ph => ph.exercises).find(e => e.id === exId) : null;
    if (planNow && exNow) markSessionStarted(planNow);
    if (holdSec > 0) {
      startRestTimer(holdSec, "Hold — " + label);
    } else {
      if (!stopwatch.running) {
        stopwatch.running = true; stopwatch.startedAt = Date.now();
        startClockInterval("stopwatch"); saveTimerState();
      }
      widgetMode = "stopwatch";
      refreshAllTimerDisplays();
    }
  }, 1000);
}

/* ---- EMOM / Tabata presets ---- */
function defaultPresetConfig() { return { mode: "emom", emomMinutes: 10, tabataWork: 20, tabataRest: 10, tabataRounds: 8 }; }
function loadPresetConfig() {
  const base = defaultPresetConfig();
  try {
    const raw = JSON.parse(localStorage.getItem(K_PRESET_CONFIG) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "tabata" || raw.mode === "emom") base.mode = raw.mode;
      ["emomMinutes", "tabataWork", "tabataRest", "tabataRounds"].forEach(k => { const n = parseInt(raw[k], 10); if (!isNaN(n) && n > 0) base[k] = n; });
    }
  } catch (e) {}
  return base;
}
const preset = { cfg: loadPresetConfig(), segments: [], index: 0, running: false, endsAt: null, remaining: 0, done: false, intervalId: null };
function savePresetConfig() { try { localStorage.setItem(K_PRESET_CONFIG, JSON.stringify(preset.cfg)); } catch (e) {} }
function savePresetState() {
  try {
    if (!preset.running && !preset.segments.length && !preset.done) { localStorage.removeItem(K_PRESET_STATE); return; }
    localStorage.setItem(K_PRESET_STATE, JSON.stringify({
      cfg: preset.cfg, index: preset.index, running: preset.running, endsAt: preset.endsAt,
      remaining: preset.remaining, done: preset.done
    }));
  } catch (e) {}
}
function buildPresetSegments(cfg) {
  const segs = [];
  if (cfg.mode === "emom") {
    const n = Math.max(1, parseInt(cfg.emomMinutes, 10) || 10);
    for (let i = 0; i < n; i++) segs.push({ type: "work", sec: 60, label: "Minuto " + (i + 1) + "/" + n });
  } else {
    const work = Math.max(1, parseInt(cfg.tabataWork, 10) || 20);
    const rest = Math.max(1, parseInt(cfg.tabataRest, 10) || 10);
    const rounds = Math.max(1, parseInt(cfg.tabataRounds, 10) || 8);
    for (let i = 0; i < rounds; i++) {
      segs.push({ type: "work", sec: work, label: "Lavoro " + (i + 1) + "/" + rounds });
      if (i < rounds - 1) segs.push({ type: "rest", sec: rest, label: "Recupero " + (i + 1) + "/" + rounds });
    }
  }
  return segs;
}
function presetStatusText() {
  const segs = preset.segments;
  if (!segs.length) {
    return preset.cfg.mode === "emom"
      ? "Pronto · " + preset.cfg.emomMinutes + " minuti EMOM"
      : "Pronto · " + preset.cfg.tabataRounds + " giri · " + preset.cfg.tabataWork + "s lavoro / " + preset.cfg.tabataRest + "s recupero";
  }
  if (preset.done) return "Completato!";
  const seg = segs[Math.min(preset.index, segs.length - 1)];
  const prefix = preset.cfg.mode === "emom" ? "EMOM" : "Tabata";
  return prefix + " · " + seg.label + (seg.type === "rest" ? " · recupero" : " · lavoro") + (preset.running ? "" : " · in pausa");
}
function refreshPresetUI() {
  const display = $("#presetDisplay");
  if (!display) return;
  const segs = preset.segments;
  let rem = preset.remaining;
  let phase = "idle";
  if (segs.length && !preset.done) {
    if (preset.running && preset.endsAt) rem = Math.max(0, (preset.endsAt - Date.now()) / 1000);
    phase = segs[Math.min(preset.index, segs.length - 1)].type;
  } else if (preset.done) {
    rem = 0;
  } else {
    rem = preset.cfg.mode === "emom" ? preset.cfg.emomMinutes * 60 : (preset.cfg.tabataRounds * preset.cfg.tabataWork + Math.max(0, preset.cfg.tabataRounds - 1) * preset.cfg.tabataRest);
  }
  display.textContent = fmtClock(rem);
  display.classList.toggle("work", phase === "work");
  display.classList.toggle("rest", phase === "rest");
  const status = $("#presetStatus"); if (status) status.textContent = presetStatusText();
  const startBtn = $("#presetStartBtn");
  if (startBtn) startBtn.textContent = preset.running ? "Pausa" : (preset.segments.length && !preset.done && preset.remaining > 0 ? "Riprendi" : "Avvia");
  const emomBtn = $("#presetModeEmom"), tabBtn = $("#presetModeTabata");
  if (emomBtn) emomBtn.classList.toggle("active", preset.cfg.mode === "emom");
  if (tabBtn) tabBtn.classList.toggle("active", preset.cfg.mode === "tabata");
  const cfgEmom = $("#presetConfigEmom"), cfgTab = $("#presetConfigTabata");
  if (cfgEmom) cfgEmom.classList.toggle("hidden", preset.cfg.mode !== "emom");
  if (cfgTab) cfgTab.classList.toggle("hidden", preset.cfg.mode !== "tabata");
  const setInput = (id, val) => { const inp = $(id); if (inp && document.activeElement !== inp && inp.value !== String(val)) inp.value = val; };
  setInput("#emomMinutes", preset.cfg.emomMinutes);
  setInput("#tabataWork", preset.cfg.tabataWork);
  setInput("#tabataRest", preset.cfg.tabataRest);
  setInput("#tabataRounds", preset.cfg.tabataRounds);
}
function stopPresetInterval() { if (preset.intervalId) { clearInterval(preset.intervalId); preset.intervalId = null; } }
function startPresetInterval() { stopPresetInterval(); preset.intervalId = setInterval(presetTick, 250); }
function presetTick() {
  if (!preset.running || !preset.endsAt) return;
  const now = Date.now();
  let transitioned = false;
  while (preset.endsAt <= now) {
    preset.index += 1;
    if (preset.index >= preset.segments.length) {
      preset.running = false; preset.done = true; preset.endsAt = null; preset.remaining = 0;
      stopPresetInterval();
      alertRestFinished(3);
      savePresetState();
      refreshPresetUI();
      return;
    }
    preset.endsAt += preset.segments[preset.index].sec * 1000;
    transitioned = true;
  }
  if (transitioned) {
    if (getRestSoundSetting()) playBeep(1);
    vibratePhone([120]);
    savePresetState();
  }
  preset.remaining = Math.max(0, Math.ceil((preset.endsAt - now) / 1000));
  refreshPresetUI();
}
function readPresetInputs() {
  const em = $("#emomMinutes"), tw = $("#tabataWork"), tr = $("#tabataRest"), tro = $("#tabataRounds");
  if (em) preset.cfg.emomMinutes = Math.max(1, Math.min(60, parseInt(em.value, 10) || 10));
  if (tw) preset.cfg.tabataWork = Math.max(5, Math.min(300, parseInt(tw.value, 10) || 20));
  if (tr) preset.cfg.tabataRest = Math.max(1, Math.min(300, parseInt(tr.value, 10) || 10));
  if (tro) preset.cfg.tabataRounds = Math.max(1, Math.min(30, parseInt(tro.value, 10) || 8));
}
function startOrResumePreset() {
  getBeepCtx();
  if (preset.running) {
    preset.remaining = Math.max(0, (preset.endsAt - Date.now()) / 1000);
    preset.running = false; preset.endsAt = null; stopPresetInterval();
    savePresetState(); refreshPresetUI(); return;
  }
  if (preset.segments.length && !preset.done && preset.remaining > 0) {
    preset.running = true;
    preset.endsAt = Date.now() + preset.remaining * 1000;
  } else {
    readPresetInputs();
    savePresetConfig();
    preset.segments = buildPresetSegments(preset.cfg);
    preset.index = 0; preset.done = false;
    preset.remaining = preset.segments[0].sec;
    preset.running = true;
    preset.endsAt = Date.now() + preset.remaining * 1000;
    if (getRestSoundSetting()) playBeep(1);
    vibratePhone([80]);
  }
  startPresetInterval();
  savePresetState();
  refreshPresetUI();
}
function resetPreset() {
  stopPresetInterval();
  preset.segments = []; preset.index = 0; preset.running = false; preset.endsAt = null; preset.remaining = 0; preset.done = false;
  readPresetInputs();
  savePresetConfig();
  savePresetState();
  refreshPresetUI();
}
function setPresetMode(mode) {
  if (preset.running) { toast("Metti in pausa il preset prima di cambiare modalità."); return; }
  preset.cfg.mode = mode === "tabata" ? "tabata" : "emom";
  resetPreset();
}
function restorePresetState() {
  try {
    const saved = JSON.parse(localStorage.getItem(K_PRESET_STATE) || "null");
    if (saved && saved.cfg && typeof saved.cfg === "object") {
      const cfg = Object.assign(defaultPresetConfig(), saved.cfg);
      if (cfg.mode === "tabata" || cfg.mode === "emom") preset.cfg = cfg;
      if (saved.done) {
        preset.segments = buildPresetSegments(preset.cfg);
        preset.index = preset.segments.length; preset.done = true; preset.remaining = 0;
      } else if (saved.running || Number(saved.remaining) > 0) {
        preset.segments = buildPresetSegments(preset.cfg);
        preset.index = Math.max(0, Math.min(preset.segments.length - 1, parseInt(saved.index, 10) || 0));
        preset.done = false;
        if (saved.running) {
          preset.running = true;
          preset.endsAt = Number(saved.endsAt) || 0;
          const now = Date.now();
          let guard = 0;
          while (preset.endsAt <= now && guard < 5000) {
            guard++;
            preset.index += 1;
            if (preset.index >= preset.segments.length) { preset.running = false; preset.done = true; preset.endsAt = null; preset.remaining = 0; break; }
            preset.endsAt += preset.segments[preset.index].sec * 1000;
          }
          if (preset.running) { preset.remaining = Math.max(0, Math.ceil((preset.endsAt - now) / 1000)); startPresetInterval(); }
          else savePresetState();
        } else {
          preset.running = false;
          preset.remaining = Number(saved.remaining) || preset.segments[preset.index].sec;
        }
      }
    }
  } catch (e) {}
  refreshPresetUI();
}

/* ---- floating, draggable timer widget ---- */
const K_TIMER_POS = "mca_timer_widget_pos";
const TIMER_WIDGET_EXPANDED_W = 252;
const TIMER_WIDGET_EDGE = 10; // distance from the screen edge when the pill is docked
let timerWidgetSuppressClick = false;
function clampWidgetPosition() {
  const w = $("#timerWidget");
  if (!w) return;
  // Default CSS position (no inline coordinates): nothing to clamp.
  if (!w.style.top && (!w.style.left || w.style.left === "auto")) return;
  const rect = w.getBoundingClientRect();
  const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
  if (w.style.top) w.style.top = Math.min(Math.max(8, parseFloat(w.style.top) || rect.top), maxTop) + "px";
  if (w.style.left && w.style.left !== "auto") {
    const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
    w.style.left = Math.min(Math.max(8, parseFloat(w.style.left) || 8), maxLeft) + "px";
  }
}
// Once closed the pill sits against the nearest screen edge (left or right), not in the
// middle of the page where it could cover buttons. The side is kept via style.right or
// style.left, so it stays docked when the window is resized.
function dockCollapsedWidget(preferSide) {
  const w = $("#timerWidget");
  if (!w || !w.classList.contains("collapsed")) return;
  const rect = w.getBoundingClientRect();
  const top = Math.min(Math.max(8, parseFloat(w.style.top) || rect.top), Math.max(8, window.innerHeight - 48 - 8));
  let toLeft = false;
  if (preferSide === "left" || preferSide === "right") {
    toLeft = preferSide === "left";
  } else if (w.style.left && w.style.left !== "auto") {
    const leftNow = parseFloat(w.style.left) || rect.left;
    toLeft = leftNow + rect.width / 2 < window.innerWidth / 2;
  }
  w.style.bottom = "auto";
  w.style.top = top + "px";
  if (toLeft) { w.style.left = TIMER_WIDGET_EDGE + "px"; w.style.right = "auto"; }
  else { w.style.left = "auto"; w.style.right = TIMER_WIDGET_EDGE + "px"; }
  saveWidgetPosition();
}
function restoreWidgetPosition() {
  const w = $("#timerWidget");
  if (!w) return;
  const saved = JSON.parse(localStorage.getItem(K_TIMER_POS) || "null");
  if (!saved || typeof saved.top !== "number") return;
  w.style.bottom = "auto";
  w.style.top = saved.top + "px";
  if (saved.side === "right") {
    w.style.left = "auto"; w.style.right = TIMER_WIDGET_EDGE + "px";
  } else if (typeof saved.left === "number") {
    w.style.right = "auto"; w.style.left = saved.left + "px";
  }
  requestAnimationFrame(() => {
    if (w.classList.contains("collapsed")) dockCollapsedWidget();
    else clampWidgetPosition();
  });
}
function saveWidgetPosition() {
  const w = $("#timerWidget");
  if (!w) return;
  const rect = w.getBoundingClientRect();
  if (!w.style.left || w.style.left === "auto") {
    if (!w.style.right || w.style.right === "auto") return;
    localStorage.setItem(K_TIMER_POS, JSON.stringify({ side: "right", top: Math.round(rect.top) }));
    return;
  }
  const side = rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right";
  localStorage.setItem(K_TIMER_POS, JSON.stringify({ side, left: Math.round(rect.left), top: Math.round(rect.top) }));
}
function expandTimerWidget() {
  // Every time you re-open the widget, default back to the Timer tab —
  // unless the stopwatch is actively running, in which case that's
  // clearly what you're using and it stays in view.
  if (!stopwatch.running) widgetMode = "timer";
  const w = $("#timerWidget");
  if (w.style.left && w.style.left !== "auto") {
    const rect = w.getBoundingClientRect();
    const nextLeft = Math.min(rect.left, Math.max(8, window.innerWidth - TIMER_WIDGET_EXPANDED_W - 8));
    w.style.left = nextLeft + "px";
  }
  w.classList.remove("collapsed"); w.classList.add("expanded");
  refreshAllTimerDisplays();
  setTimeout(clampWidgetPosition, 280);
}
function collapseTimerWidget() {
  const w = $("#timerWidget");
  // Pick the side from the open card, before it shrinks to the pill: the pill's own
  // centre can sit on the other half even when the card was clearly on one side.
  const before = w.getBoundingClientRect();
  const side = before.left + before.width / 2 < window.innerWidth / 2 ? "left" : "right";
  w.classList.remove("expanded"); w.classList.add("collapsed");
  dockCollapsedWidget(side);
  setTimeout(clampWidgetPosition, 280);
}
function wireWidgetDrag() {
  const w = $("#timerWidget");
  if (!w) return;
  let dragging = false, moved = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  function onDown(e, handle) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rect = w.getBoundingClientRect();
    dragging = true; moved = false;
    startX = e.clientX; startY = e.clientY; startLeft = rect.left; startTop = rect.top;
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}
  }
  function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved && Math.abs(dx) <= 6 && Math.abs(dy) <= 6) return;
    if (!moved) { moved = true; w.style.right = "auto"; w.style.bottom = "auto"; }
    if (e.cancelable) e.preventDefault();
    w.style.left = (startLeft + dx) + "px";
    w.style.top = (startTop + dy) + "px";
    clampWidgetPosition();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      // A dragged pill snaps back to the nearest side; the open card stays where it was left.
      if (w.classList.contains("collapsed")) dockCollapsedWidget(); else saveWidgetPosition();
      timerWidgetSuppressClick = true;
      setTimeout(() => { timerWidgetSuppressClick = false; }, 80);
    }
  }
  const bind = (handle) => {
    if (!handle) return;
    handle.addEventListener("pointerdown", (e) => onDown(e, handle));
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onUp);
    handle.addEventListener("pointercancel", onUp);
  };
  bind($("#timerToggleBtn"));
  bind($("#timerDragHandle"));
  window.addEventListener("resize", () => {
    if (w.classList.contains("collapsed")) dockCollapsedWidget(); else clampWidgetPosition();
  });
  w.addEventListener("transitionend", clampWidgetPosition);
}
function wireTimer() {
  restoreWidgetPosition();
  wireWidgetDrag();
  const timerToggleBtn = $("#timerToggleBtn");
  if (timerToggleBtn) timerToggleBtn.addEventListener("click", () => {
    if (timerWidgetSuppressClick) { timerWidgetSuppressClick = false; return; }
    if ($("#timerWidget").classList.contains("collapsed")) expandTimerWidget();
  });
  restoreTimerState();
  $("#timerCloseBtn").addEventListener("click", collapseTimerWidget);
  document.querySelectorAll(".mode-timer-btn").forEach(b => b.addEventListener("click", () => { widgetMode = "timer"; refreshAllTimerDisplays(); }));
  document.querySelectorAll(".mode-stopwatch-btn").forEach(b => b.addEventListener("click", () => { widgetMode = "stopwatch"; refreshAllTimerDisplays(); }));
  $("#timerStartBtn").addEventListener("click", () => toggleClock(widgetMode));
  $("#timerResetBtn").addEventListener("click", () => resetClock(widgetMode));
  $("#timerAdjustRow").querySelectorAll("button[data-adj]").forEach(btn => {
    btn.addEventListener("click", () => {
      const delta = parseInt(btn.dataset.adj, 10);
      restTimer.baseSeconds = Math.max(5, restTimer.baseSeconds + delta);
      if (restTimer.running && restTimer.endAt) { restTimer.endAt += delta * 1000; }
      else { restTimer.remaining = Math.max(0, restTimer.remaining + delta); }
      saveTimerState();
      refreshAllTimerDisplays();
    });
  });

  // Full-screen Timer view controls
  $("#restTimerStartBtnFull").addEventListener("click", () => toggleClock("timer"));
  $("#restTimerResetBtnFull").addEventListener("click", () => resetClock("timer"));
  $("#stopwatchStartBtnFull").addEventListener("click", () => toggleClock("stopwatch"));
  $("#stopwatchResetBtnFull").addEventListener("click", () => resetClock("stopwatch"));
  $("#restTimerAdjustFull").querySelectorAll("button[data-adj]").forEach(btn => {
    btn.addEventListener("click", () => {
      const delta = parseInt(btn.dataset.adj, 10);
      restTimer.baseSeconds = Math.max(5, restTimer.baseSeconds + delta);
      if (restTimer.running && restTimer.endAt) { restTimer.endAt += delta * 1000; }
      else { restTimer.remaining = Math.max(0, restTimer.remaining + delta); }
      saveTimerState();
      refreshAllTimerDisplays();
    });
  });
  const beepInput = $("#stopwatchBeepInterval");
  beepInput.value = stopwatch.beepIntervalSec || "";
  beepInput.addEventListener("change", () => {
    stopwatch.beepIntervalSec = Math.max(0, parseInt(beepInput.value, 10) || 0);
    localStorage.setItem("mca_stopwatch_beep", String(stopwatch.beepIntervalSec));
    saveTimerState();
    toast(stopwatch.beepIntervalSec ? `Avviso ogni ${stopwatch.beepIntervalSec}s attivato.` : "Avviso a intervalli disattivato.");
  });

  // 3-2-1 prep countdown cancel
  const prepCancel = $("#prepCancelBtn");
  if (prepCancel) prepCancel.addEventListener("click", stopPrepCountdown);

  // EMOM / Tabata preset controls
  const presetStart = $("#presetStartBtn"), presetReset = $("#presetResetBtn");
  if (presetStart) presetStart.addEventListener("click", startOrResumePreset);
  if (presetReset) presetReset.addEventListener("click", resetPreset);
  const emomMode = $("#presetModeEmom"), tabataMode = $("#presetModeTabata");
  if (emomMode) emomMode.addEventListener("click", () => setPresetMode("emom"));
  if (tabataMode) tabataMode.addEventListener("click", () => setPresetMode("tabata"));
  ["#emomMinutes", "#tabataWork", "#tabataRest", "#tabataRounds"].forEach(id => {
    const inp = $(id);
    if (!inp) return;
    inp.addEventListener("change", () => {
      if (preset.running) return;
      readPresetInputs();
      savePresetConfig();
      if (!preset.segments.length) refreshPresetUI();
    });
  });
  restorePresetState();

  // Also catch up immediately whenever the tab/PWA becomes visible again,
  // rather than waiting for the next 1s tick.
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { refreshAllTimerDisplays(); syncWakeLock(); } });

  refreshAllTimerDisplays();
}

/* =========================================================
   SETTINGS — plans (grouped, reorderable)
   ========================================================= */
const PLAN_GROUP_PRESETS = ["Skills", "Braccia", "Schiena", "Gambe", "Core", "Full body", "Generale"];

function commitSettingsPlanOrder() {
  const list = $("#settingsPlansList");
  if (!list) return;
  const blocks = Array.from(list.querySelectorAll(":scope > .group-block"));
  const visibleGroups = blocks.map(b => b.dataset.group).filter(Boolean);
  // Groups not shown (for example groups with only archived plans) keep their order at the end.
  state.planGroupOrder = visibleGroups.concat(state.planGroupOrder.filter(g => !visibleGroups.includes(g)));
  const activePlans = [];
  blocks.forEach(b => {
    b.querySelectorAll(":scope > .group-plans > .card-row").forEach(row => {
      const p = state.plans.find(x => x.id === row.dataset.planId);
      if (p && !activePlans.includes(p)) activePlans.push(p);
    });
  });
  state.plans.forEach(p => { if (!p.archived && !activePlans.includes(p)) activePlans.push(p); });
  const archived = state.plans.filter(p => p.archived);
  state.plans = activePlans.concat(archived);
  savePlans();
  savePlanGroupOrder();
  renderSettingsPlans();
  renderDrawer();
}

function renderSettingsPlans() {
  const list = $("#settingsPlansList");
  list.innerHTML = "";
  const groups = orderedGroups();
  groups.forEach((g) => {
    const groupBlock = el("div", "group-block");
    groupBlock.dataset.group = g;
    const groupHeader = el("div", "group-header-row");
    const gHandle = makeDragHandle("Trascina per spostare il gruppo " + g);
    groupHeader.appendChild(gHandle);
    groupHeader.appendChild(el("span", "group-name", escapeHtml(g)));
    groupBlock.appendChild(groupHeader);
    const groupPlans = el("div", "group-plans");
    groupBlock.appendChild(groupPlans);
    list.appendChild(groupBlock);
    wireDragSort(gHandle, groupBlock, {
      axis: "y",
      onMove: (slot, x, y) => sortMoveAlong(slot, list, ":scope > .group-block", "y", y),
      onCommit: commitSettingsPlanOrder,
      onNudge: (dir) => nudgeItemInList(groupBlock, list.querySelectorAll(":scope > .group-block"), dir, commitSettingsPlanOrder)
    });
    const groupPlansArr = state.plans.filter(p => p.group === g && !p.archived);
    groupPlansArr.forEach((p) => {
      const globalIdx = state.plans.indexOf(p);
      const totalEx = p.phases.reduce((s, ph) => s + ph.exercises.length, 0);
      const row = el("div", "card-row");
      row.dataset.planId = p.id;
      row.innerHTML = `<div class="r-info"><div class="r-title">${escapeHtml(p.title)}</div><div class="r-sub">${p.phases.length} fasi · ${totalEx} esercizi</div></div>`;
      const pHandle = makeDragHandle("Trascina per spostare la scheda " + p.title);
      row.insertBefore(pHandle, row.firstChild);
      wireDragSort(pHandle, row, {
        axis: "y",
        onMove: (slot, x, y) => sortMoveAlong(slot, groupPlans, ":scope > .card-row", "y", y),
        onCommit: commitSettingsPlanOrder,
        onNudge: (dir) => nudgeItemInList(row, groupPlans.querySelectorAll(":scope > .card-row"), dir, commitSettingsPlanOrder)
      });
      const actions = el("div", "r-actions");
      const shareBtn = el("button", "icon-mini");
      shareBtn.innerHTML = `<svg class="ico" aria-hidden="true"><use href="#i-link"/></svg>`;
      shareBtn.title = "Link per condividere la scheda"; shareBtn.setAttribute("aria-label", "Link per condividere la scheda " + p.title);
      shareBtn.addEventListener("click", () => openPlanShareSheet(p.id));
      const editBtn = el("button", "icon-mini", "✎"); editBtn.title = "Modifica scheda"; editBtn.setAttribute("aria-label", "Modifica scheda " + p.title);
      editBtn.addEventListener("click", () => openPlanForm(p.id));
      const dupBtn = el("button", "icon-mini", "⧉");
      dupBtn.title = "Duplica scheda"; dupBtn.setAttribute("aria-label", "Duplica scheda " + p.title);
      dupBtn.addEventListener("click", () => {
        const copy = JSON.parse(JSON.stringify(p));
        copy.id = uid("plan");
        copy.title = p.title + " (copia)";
        copy.archived = false;
        copy.phases.forEach(ph => ph.exercises.forEach(e => { e.id = uid("ex"); }));
        state.plans.splice(globalIdx + 1, 0, copy);
        savePlans();
        renderSettingsPlans(); renderDrawer();
        toast("Scheda duplicata.");
      });
      const archBtn = el("button", "icon-mini", "🗄");
      archBtn.title = "Archivia scheda"; archBtn.setAttribute("aria-label", "Archivia scheda " + p.title);
      archBtn.addEventListener("click", () => {
        p.archived = true;
        savePlans();
        if (state.currentPlanId === p.id) {
          const next = state.plans.find(x => !x.archived);
          state.currentPlanId = next ? next.id : null;
          if (state.currentPlanId) localStorage.setItem(K_LAST_PLAN, state.currentPlanId);
          loadProgressForCurrentPlan();
        }
        renderSettingsPlans(); renderSettingsArchive(); renderDrawer(); renderWorkout();
        toast("Scheda spostata in archivio.");
      });
      const delBtn = el("button", "icon-mini danger", "🗑");
      delBtn.title = "Elimina scheda"; delBtn.setAttribute("aria-label", "Elimina scheda " + p.title);
      delBtn.addEventListener("click", () => {
        if (!confirm(`Eliminare la scheda "${p.title}"?`)) return;
        state.plans = state.plans.filter(x => x.id !== p.id);
        savePlans();
        if (state.currentPlanId === p.id) state.currentPlanId = state.plans[0] ? state.plans[0].id : null;
        renderSettingsPlans(); renderDrawer(); renderWorkout();
      });
      actions.appendChild(shareBtn); actions.appendChild(editBtn); actions.appendChild(dupBtn); actions.appendChild(archBtn); actions.appendChild(delBtn);
      row.appendChild(actions);
      groupPlans.appendChild(row);
    });
  });
}

function renderSettingsArchive() {
  const list = $("#settingsArchiveList");
  if (!list) return;
  list.innerHTML = "";
  const archived = state.plans.filter(p => p.archived);
  if (!archived.length) { list.appendChild(el("div", "playlist-empty", "Nessuna scheda archiviata.")); return; }
  archived.forEach(p => {
    const totalEx = p.phases.reduce((s, ph) => s + ph.exercises.length, 0);
    const row = el("div", "card-row");
    row.innerHTML = `<div class="r-info"><div class="r-title">${escapeHtml(p.title)}</div><div class="r-sub">${escapeHtml(p.group)} · ${p.phases.length} fasi · ${totalEx} esercizi</div></div>`;
    const actions = el("div", "r-actions");
    const restoreBtn = el("button", "icon-mini", "↺");
    restoreBtn.title = "Ripristina scheda"; restoreBtn.setAttribute("aria-label", "Ripristina scheda " + p.title);
    restoreBtn.addEventListener("click", () => {
      p.archived = false;
      ensureGroupInOrder(p.group);
      savePlans();
      renderSettingsPlans(); renderSettingsArchive(); renderDrawer(); renderWorkout();
      toast("Scheda ripristinata.");
    });
    const delBtn = el("button", "icon-mini danger", "🗑");
    delBtn.title = "Elimina scheda definitivamente"; delBtn.setAttribute("aria-label", "Elimina scheda " + p.title + " definitivamente");
    delBtn.addEventListener("click", () => {
      if (!confirm(`Eliminare definitivamente "${p.title}"?`)) return;
      state.plans = state.plans.filter(x => x.id !== p.id);
      savePlans();
      renderSettingsArchive();
    });
    actions.appendChild(restoreBtn); actions.appendChild(delBtn);
    row.appendChild(actions);
    list.appendChild(row);
  });
}
function buildCircuitEditor(circuit, exBlock, nameCatalog) {
  const nf = el("div", "field", "<label>Titolo circuito</label>");
  const ni = el("input"); ni.type = "text"; ni.value = circuit.name; ni.placeholder = "Es. Circuito gambe";
  ni.addEventListener("input", () => circuit.name = ni.value);
  nf.appendChild(ni); exBlock.appendChild(nf);

  const row1 = el("div", "field-row");
  const roundsF = el("div", "field", "<label>Giri</label>");
  const roundsI = el("input"); roundsI.type = "number"; roundsI.min = "1"; roundsI.value = circuit.rounds;
  roundsI.addEventListener("input", () => circuit.rounds = Math.max(1, parseInt(roundsI.value, 10) || 1));
  roundsF.appendChild(roundsI);
  const restAfterF = el("div", "field", "<label>Recupero dopo il circuito (s)</label>");
  const restAfterI = el("input"); restAfterI.type = "number"; restAfterI.min = "0"; restAfterI.value = circuit.restAfter || 0;
  restAfterI.addEventListener("input", () => circuit.restAfter = parseInt(restAfterI.value, 10) || 0);
  restAfterF.appendChild(restAfterI);
  row1.appendChild(roundsF); row1.appendChild(restAfterF); exBlock.appendChild(row1);

  const row2 = el("div", "field-row");
  const restBetExF = el("div", "field", "<label>Recupero tra esercizi (s)</label>");
  const restBetExI = el("input"); restBetExI.type = "number"; restBetExI.min = "0"; restBetExI.value = circuit.restBetweenExercises || 0;
  restBetExI.addEventListener("input", () => circuit.restBetweenExercises = parseInt(restBetExI.value, 10) || 0);
  restBetExF.appendChild(restBetExI);
  const restBetRoundsF = el("div", "field", "<label>Recupero tra giri (s)</label>");
  const restBetRoundsI = el("input"); restBetRoundsI.type = "number"; restBetRoundsI.min = "0"; restBetRoundsI.value = circuit.restBetweenRounds || 0;
  restBetRoundsI.addEventListener("input", () => circuit.restBetweenRounds = parseInt(restBetRoundsI.value, 10) || 0);
  restBetRoundsF.appendChild(restBetRoundsI);
  row2.appendChild(restBetExF); row2.appendChild(restBetRoundsF); exBlock.appendChild(row2);

  const patF = el("div", "field", "<label>Pattern (per le statistiche)</label>");
  const patI = el("select");
  [["", "Non assegnato"]].concat(PATTERN_OPTIONS).forEach(([v, l]) => {
    const o = document.createElement("option"); o.value = v; o.textContent = l;
    if ((circuit.pattern || "") === v) o.selected = true;
    patI.appendChild(o);
  });
  patI.addEventListener("change", () => { circuit.pattern = patI.value; });
  patF.appendChild(patI); exBlock.appendChild(patF);

  const stepsWrap = el("div");
  exBlock.appendChild(stepsWrap);

  function commitStepsOrder() {
    const blocks = Array.from(stepsWrap.querySelectorAll(":scope > .cstep-block"));
    const byId = new Map();
    (circuit.steps || []).forEach(s => byId.set(s.id, s));
    const ordered = [];
    blocks.forEach(b => { const st = byId.get(b.dataset.stepId); if (st && !ordered.includes(st)) ordered.push(st); });
    (circuit.steps || []).forEach(s => { if (!ordered.includes(s)) ordered.push(s); });
    circuit.steps = ordered;
    renderSteps();
  }
  function renderSteps() {
    stepsWrap.innerHTML = "";
    if (!circuit.steps) circuit.steps = [];
    circuit.steps.forEach((st, sIdx) => {
      const stBlock = el("div", "subblock cstep-block"); stBlock.style.background = "var(--surface-2)";
      stBlock.dataset.stepId = st.id;
      const stHeader = el("div", "subblock-header");
      stHeader.innerHTML = `<span>Esercizio ${sIdx + 1} del circuito</span>`;
      const stActions = el("div", "subblock-header-actions");
      const stHandle = makeDragHandle("Trascina per spostare l'esercizio " + (sIdx + 1) + " del circuito");
      stActions.appendChild(stHandle);
      wireDragSort(stHandle, stBlock, {
        axis: "y",
        onMove: (slot, x, y) => sortMoveWithin(slot, stepsWrap, ":scope > .cstep-block", "y", y),
        onCommit: commitStepsOrder,
        onNudge: (dir) => nudgeItemInList(stBlock, stepsWrap.querySelectorAll(":scope > .cstep-block"), dir, commitStepsOrder)
      });
      const stRm = el("button", "mini-remove", "Rimuovi");
      stRm.addEventListener("click", () => { circuit.steps.splice(sIdx, 1); renderSteps(); });
      stActions.appendChild(stRm);
      stHeader.appendChild(stActions); stBlock.appendChild(stHeader);

      const stNameF = el("div", "field", "<label>Nome esercizio</label>");
      const stNameI = el("input"); stNameI.type = "text"; stNameI.value = st.name || "";
      if (nameCatalog) { stNameI.setAttribute("list", "exerciseNamePresets"); stNameI.autocomplete = "off"; }
      stNameF.appendChild(stNameI); stBlock.appendChild(stNameF);

      const stRepsF = el("div", "field", "<label>Ripetizioni / durata</label>");
      const stRepsI = el("input"); stRepsI.type = "text"; stRepsI.value = st.reps || ""; stRepsI.placeholder = "10 rip. / 20s";
      let stRepsTouched = false;
      stRepsI.addEventListener("input", () => { stRepsTouched = true; st.reps = stRepsI.value; });
      const stIsNew = !String(st.name || "").trim() && !String(st.reps || "").trim();
      stNameI.addEventListener("input", () => {
        st.name = stNameI.value;
        if (!stIsNew || stRepsTouched) return;
        const tpl = nameCatalog ? findExerciseTemplate(nameCatalog, stNameI.value) : null;
        if (tpl && tpl.reps && !String(stRepsI.value || "").trim()) { st.reps = tpl.reps; stRepsI.value = tpl.reps; }
      });
      stRepsF.appendChild(stRepsI); stBlock.appendChild(stRepsF);

      stepsWrap.appendChild(stBlock);
    });
  }
  renderSteps();

  const addStepBtn = el("button", "btn-add", "+ Aggiungi esercizio al circuito");
  addStepBtn.addEventListener("click", () => { circuit.steps = circuit.steps || []; circuit.steps.push({ id: uid("cstep"), name: "", reps: "" }); renderSteps(); });
  exBlock.appendChild(addStepBtn);

  const noteF = el("div", "field", "<label>Nota (opzionale)</label>");
  const noteI = el("input"); noteI.type = "text"; noteI.value = circuit.note || "";
  noteI.addEventListener("input", () => circuit.note = noteI.value);
  noteF.appendChild(noteI); exBlock.appendChild(noteF);
}

/* Built-in calisthenics library: common exercises with their usual pattern,
   sets, reps and rests. It feeds the name suggestions in the plan editor, so
   a new exercise gets sensible values the first time it is typed. */
const EXERCISE_LIBRARY = [
  { name: "Piegamenti", pattern: "push", sets: 4, reps: "8-12 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Piegamenti sulle ginocchia", pattern: "push", sets: 3, reps: "10-12 rip.", restSeconds: 60, restAfter: 30 },
  { name: "Piegamenti diamante", pattern: "push", sets: 3, reps: "6-10 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Piegamenti archer", pattern: "push", sets: 3, reps: "5-8 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Pike push-up", pattern: "push", sets: 4, reps: "6-10 rip.", restSeconds: 90, restAfter: 30 },
  { name: "HSPU", pattern: "push", sets: 4, reps: "3-5 rip.", restSeconds: 150, restAfter: 60 },
  { name: "HSPU negative", pattern: "push", sets: 4, reps: "3-5 rip.", restSeconds: 150, restAfter: 60 },
  { name: "Dip", pattern: "push", sets: 4, reps: "8-12 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Trazioni", pattern: "pull", sets: 4, reps: "6-10 rip.", restSeconds: 120, restAfter: 60 },
  { name: "Trazioni presa supina", pattern: "pull", sets: 4, reps: "6-10 rip.", restSeconds: 120, restAfter: 60 },
  { name: "Trazioni australiane", pattern: "pull", sets: 4, reps: "8-12 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Trazioni zavorrate", pattern: "pull", sets: 4, reps: "4-6 rip.", restSeconds: 150, restAfter: 60 },
  { name: "Muscle-up", pattern: "pull", sets: 3, reps: "1-3 rip.", restSeconds: 180, restAfter: 60 },
  { name: "Verticale al muro", pattern: "skill", sets: 3, reps: "20-40s", restSeconds: 90, restAfter: 60 },
  { name: "Verticale pancia al muro", pattern: "skill", sets: 3, reps: "20-30s", restSeconds: 60, restAfter: 30 },
  { name: "Verticale libera", pattern: "skill", sets: 4, reps: "10-20s", restSeconds: 90, restAfter: 60 },
  { name: "90° hold", pattern: "skill", sets: 5, reps: "5-10s", restSeconds: 120, restAfter: 60 },
  { name: "L-sit", pattern: "skill", sets: 4, reps: "10-20s", restSeconds: 90, restAfter: 30 },
  { name: "Tuck front lever", pattern: "skill", sets: 4, reps: "8-15s", restSeconds: 90, restAfter: 30 },
  { name: "Tuck back lever", pattern: "skill", sets: 4, reps: "10-15s", restSeconds: 90, restAfter: 30 },
  { name: "Tuck planche", pattern: "skill", sets: 4, reps: "5-10s", restSeconds: 120, restAfter: 30 },
  { name: "Front lever", pattern: "skill", sets: 3, reps: "5-10s", restSeconds: 120, restAfter: 30 },
  { name: "Back lever", pattern: "skill", sets: 3, reps: "10-15s", restSeconds: 120, restAfter: 30 },
  { name: "Squat", pattern: "legs", sets: 4, reps: "12-20 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Pistol squat", pattern: "legs", sets: 3, reps: "5-8 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Affondi", pattern: "legs", sets: 3, reps: "10 per lato", restSeconds: 60, restAfter: 30 },
  { name: "Bulgarian split squat", pattern: "legs", sets: 3, reps: "8-12 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Nordic curl", pattern: "legs", sets: 3, reps: "5-8 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Calf raise", pattern: "legs", sets: 4, reps: "15-20 rip.", restSeconds: 45, restAfter: 20 },
  { name: "Plank", pattern: "core", sets: 3, reps: "30-60s", restSeconds: 60, restAfter: 30 },
  { name: "Hollow hold", pattern: "core", sets: 3, reps: "20-40s", restSeconds: 60, restAfter: 30 },
  { name: "Leg raise alla sbarra", pattern: "core", sets: 3, reps: "8-12 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Russian Twist", pattern: "core", sets: 3, reps: "20 rip.", restSeconds: 45, restAfter: 30 },
  { name: "Dragon flag", pattern: "core", sets: 3, reps: "3-6 rip.", restSeconds: 90, restAfter: 30 },
  { name: "Mountain climber", pattern: "core", sets: 3, reps: "30s", restSeconds: 30, restAfter: 20 },
  { name: "Burpees", pattern: "core", sets: 3, reps: "10 rip.", restSeconds: 60, restAfter: 30 }
];
/* Names from the built-in library plus the ones already used in plans,
   circuits, max lifts and history: offered as suggestions when adding an
   exercise, with their usual pattern and rests. */
function exerciseCatalog() {
  const map = new Map();
  const consider = (name, tpl) => {
    const key = exerciseHistoryKey(name);
    if (!key) return;
    const cur = map.get(key) || { name: String(name).trim().slice(0, 80), count: 0, pattern: "", sets: null, reps: "", restSeconds: null, restAfter: null };
    cur.count++;
    const t = tpl || {};
    if (!cur.pattern && PATTERN_LABELS[t.pattern]) cur.pattern = t.pattern;
    if (cur.sets === null && t.sets) cur.sets = t.sets;
    if (!cur.reps && t.reps) cur.reps = String(t.reps);
    if (cur.restSeconds === null && typeof t.restSeconds === "number" && !isNaN(t.restSeconds)) cur.restSeconds = t.restSeconds;
    if (cur.restAfter === null && typeof t.restAfter === "number" && !isNaN(t.restAfter)) cur.restAfter = t.restAfter;
    map.set(key, cur);
  };
  EXERCISE_LIBRARY.forEach(item => {
    const key = exerciseHistoryKey(item.name);
    if (!key) return;
    map.set(key, {
      name: item.name, count: 0, pattern: item.pattern || "", sets: item.sets || null,
      reps: item.reps || "",
      restSeconds: typeof item.restSeconds === "number" ? item.restSeconds : null,
      restAfter: typeof item.restAfter === "number" ? item.restAfter : null
    });
  });
  (state.plans || []).forEach(p => (p.phases || []).forEach(ph => (ph.exercises || []).forEach(ex => {
    if (!ex || ex.type === "circuit") return;
    consider(ex.name, {
      pattern: ex.pattern, sets: parseInt(ex.sets, 10) || null, reps: ex.reps || "",
      restSeconds: ex.restSeconds !== undefined && ex.restSeconds !== "" ? Number(ex.restSeconds) : undefined,
      restAfter: ex.restAfter !== undefined && ex.restAfter !== "" ? Number(ex.restAfter) : undefined
    });
  })));
  (state.plans || []).forEach(p => (p.phases || []).forEach(ph => (ph.exercises || []).forEach(c => {
    if (!c || c.type !== "circuit") return;
    (c.steps || []).forEach(st => consider(st.name, { reps: st.reps || "" }));
  })));
  (state.maxLiftOrder || []).forEach(n => consider(n, {}));
  (state.maxLifts || []).forEach(e => consider(e && e.exercise, {}));
  Object.keys(state.exerciseHistory || {}).forEach(k => { const r = state.exerciseHistory[k]; if (r && r.name) consider(r.name, {}); });
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "it"));
}
function findExerciseTemplate(catalog, name) {
  const key = exerciseHistoryKey(name);
  if (!key || !catalog) return null;
  return catalog.find(x => exerciseHistoryKey(x.name) === key) || null;
}

function openPlanForm(planId) {
  const editing = !!planId;
  const plan = editing ? JSON.parse(JSON.stringify(state.plans.find(p => p.id === planId)))
    : { id: uid("plan"), title: "", group: "Generale", estimatedMinutes: 0, phases: [] };

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", editing ? "Modifica scheda" : "Nuova scheda"));

  const titleField = el("div", "field", `<label>Titolo scheda</label>`);
  const titleInput = el("input"); titleInput.type = "text"; titleInput.value = plan.title; titleInput.placeholder = "Es. Scheda Statici";
  titleField.appendChild(titleInput); content.appendChild(titleField);

  const row0 = el("div", "field-row");
  const groupField = el("div", "field", `<label>Gruppo</label>`);
  const groupInput = el("input"); groupInput.type = "text"; groupInput.value = plan.group; groupInput.setAttribute("list", "groupPresets"); groupInput.placeholder = "Skills, Braccia, Schiena...";
  const datalist = el("datalist"); datalist.id = "groupPresets";
  PLAN_GROUP_PRESETS.forEach(g => { const o = document.createElement("option"); o.value = g; datalist.appendChild(o); });
  groupField.appendChild(groupInput); groupField.appendChild(datalist);
  row0.appendChild(groupField);

  const durationField = el("div", "field", `<label>Tempo stimato (minuti)</label>`);
  const durationInput = el("input"); durationInput.type = "number"; durationInput.min = "0"; durationInput.value = plan.estimatedMinutes || "";
  durationInput.placeholder = "es. 45";
  durationField.appendChild(durationInput); row0.appendChild(durationField);
  content.appendChild(row0);

  const phasesWrap = el("div");
  content.appendChild(phasesWrap);
  const nameCatalog = exerciseCatalog();
  const nameDatalist = el("datalist"); nameDatalist.id = "exerciseNamePresets";
  nameCatalog.forEach(item => { const o = document.createElement("option"); o.value = item.name; nameDatalist.appendChild(o); });
  content.appendChild(nameDatalist);

  function moveExerciseBlock(exBlock, x, y) {
    // Find the phase under the finger (skip the dragged block itself), then place the block inside it.
    const els = document.elementsFromPoint(x, y);
    let listEl = null;
    for (const node of els) {
      if (exBlock.contains(node)) continue;
      const ph = node.closest ? node.closest(".phase-block") : null;
      if (ph && phasesWrap.contains(ph)) { listEl = ph.querySelector(".phase-ex-list"); if (listEl) break; }
    }
    if (listEl) sortMoveWithin(exBlock, listEl, ":scope > .ex-block", "y", y);
  }
  function commitExerciseOrder() {
    const allEx = [];
    plan.phases.forEach(ph => ph.exercises.forEach(x => allEx.push(x)));
    const byId = new Map();
    allEx.forEach(x => byId.set(x.id, x));
    const seen = new Set();
    const lists = [];
    phasesWrap.querySelectorAll(".phase-block").forEach(block => {
      const pIdx = parseInt(block.dataset.phaseIdx, 10);
      if (isNaN(pIdx) || !plan.phases[pIdx]) return;
      const ordered = [];
      block.querySelectorAll(":scope > .phase-ex-list > .ex-block").forEach(eb => {
        const ex = byId.get(eb.dataset.exId);
        if (ex && !seen.has(ex.id)) { seen.add(ex.id); ordered.push(ex); }
      });
      lists[pIdx] = ordered;
    });
    plan.phases.forEach((ph, i) => { ph.exercises = lists[i] || []; });
    allEx.forEach(x => { if (!seen.has(x.id)) plan.phases[plan.phases.length - 1].exercises.push(x); });
    renderPhases();
  }

  function renderPhases() {
    phasesWrap.innerHTML = "";
    plan.phases.forEach((phase, pIdx) => {
      const block = el("div", "subblock phase-block");
      block.dataset.phaseIdx = String(pIdx);
      const header = el("div", "subblock-header");
      header.innerHTML = `<span>FASE ${pIdx + 1}</span>`;
      const rm = el("button", "mini-remove", "Rimuovi fase");
      rm.addEventListener("click", () => { plan.phases.splice(pIdx, 1); renderPhases(); });
      header.appendChild(rm); block.appendChild(header);

      const nameField = el("div", "field", `<label>Nome fase</label>`);
      const nameInput = el("input"); nameInput.type = "text"; nameInput.value = phase.name;
      nameInput.addEventListener("input", () => phase.name = nameInput.value);
      nameField.appendChild(nameInput); block.appendChild(nameField);

      const exList = el("div", "phase-ex-list");
      block.appendChild(exList);

      phase.exercises.forEach((ex, eIdx) => {
        const exBlock = el("div", "subblock ex-block"); exBlock.style.background = "var(--surface-3)";
        exBlock.dataset.exId = ex.id;
        const exHeader = el("div", "subblock-header");
        exHeader.innerHTML = `<span>${ex.type === "circuit" ? "Circuito" : "Esercizio"} ${eIdx + 1}</span>`;
        const exHeaderActions = el("div", "subblock-header-actions");
        const exHandle = makeDragHandle("Trascina per spostare " + (ex.type === "circuit" ? "il circuito " : "l'esercizio ") + (eIdx + 1));
        exHeaderActions.appendChild(exHandle);
        wireDragSort(exHandle, exBlock, {
          axis: "y",
          onMove: (slot, x, y) => moveExerciseBlock(slot, x, y),
          onCommit: commitExerciseOrder,
          onNudge: (dir) => nudgeItemInList(exBlock, phasesWrap.querySelectorAll(".ex-block"), dir, commitExerciseOrder)
        });
        const rmEx = el("button", "mini-remove", "Rimuovi");
        rmEx.addEventListener("click", () => { phase.exercises.splice(eIdx, 1); renderPhases(); });
        exHeaderActions.appendChild(rmEx);
        exHeader.appendChild(exHeaderActions); exBlock.appendChild(exHeader);

        if (ex.type === "circuit") {
          buildCircuitEditor(ex, exBlock, nameCatalog);
          exList.appendChild(exBlock);
          return;
        }

        const nf = el("div", "field", "<label>Nome esercizio</label>");
        const ni = el("input"); ni.type = "text"; ni.value = ex.name; ni.setAttribute("list", "exerciseNamePresets"); ni.autocomplete = "off"; ni.placeholder = "Scrivi o scegli un esercizio";
        ni.addEventListener("input", () => ex.name = ni.value);
        nf.appendChild(ni); exBlock.appendChild(nf);

        const typeF = el("div", "field", "<label>Tipo di serie</label>");
        const typeI = el("select");
        [["standard", "Standard (serie × ripetizioni)"], ["custom", "Sequenza personalizzata (piramidale, a W, irregolare...)"]].forEach(([v, l]) => {
          const o = document.createElement("option"); o.value = v; o.textContent = l;
          if ((Array.isArray(ex.repScheme) && ex.repScheme.length ? "custom" : "standard") === v) o.selected = true;
          typeI.appendChild(o);
        });
        typeF.appendChild(typeI); exBlock.appendChild(typeF);

        const standardWrap = el("div");
        const row1 = el("div", "field-row");
        const setsF = el("div", "field", "<label>Serie</label>");
        const setsI = el("input"); setsI.type = "number"; setsI.min = "1"; setsI.value = ex.sets;
        setsI.addEventListener("input", () => ex.sets = parseInt(setsI.value, 10) || 1);
        setsF.appendChild(setsI);
        const repsF = el("div", "field", "<label>Ripetizioni / durata</label>");
        const repsI = el("input"); repsI.type = "text"; repsI.value = ex.reps; repsI.placeholder = "8-10 rip. / 30s";
        repsI.addEventListener("input", () => ex.reps = repsI.value);
        repsF.appendChild(repsI);
        row1.appendChild(setsF); row1.appendChild(repsF); standardWrap.appendChild(row1);
        exBlock.appendChild(standardWrap);

        const customWrap = el("div");
        const seqF = el("div", "field", "<label>Sequenza ripetizioni (separate da virgola)</label>");
        const seqI = el("input"); seqI.type = "text"; seqI.value = (ex.repScheme || []).join(","); seqI.placeholder = "5,4,3,2,1,2,3,4,5";
        seqI.addEventListener("input", () => {
          const parsed = seqI.value.split(",").map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n) && n > 0);
          ex.repScheme = parsed; ex.sets = parsed.length || 1;
        });
        seqF.appendChild(seqI); customWrap.appendChild(seqF);

        const genRow = el("div", "field-row");
        const genNumF = el("div", "field", "<label>Genera da N</label>");
        const genNumI = el("input"); genNumI.type = "number"; genNumI.min = "1"; genNumI.value = "5";
        genNumF.appendChild(genNumI); genRow.appendChild(genNumF);
        customWrap.appendChild(genRow);

        function appendToSeq(vals) {
          const cur = seqI.value.trim();
          seqI.value = cur ? cur + "," + vals.join(",") : vals.join(",");
          seqI.dispatchEvent(new Event("input"));
        }
        const genBtnsRow = el("div", "gen-btns-row");
        const descBtn = el("button", "mini-gen-btn", "↓ Discendente");
        descBtn.addEventListener("click", () => { const n = parseInt(genNumI.value, 10) || 1; const arr = []; for (let i = n; i >= 1; i--) arr.push(i); appendToSeq(arr); });
        const ascBtn = el("button", "mini-gen-btn", "↑ Ascendente");
        ascBtn.addEventListener("click", () => { const n = parseInt(genNumI.value, 10) || 1; const arr = []; for (let i = 1; i <= n; i++) arr.push(i); appendToSeq(arr); });
        const pyrBtn = el("button", "mini-gen-btn", "△ Piramide");
        pyrBtn.addEventListener("click", () => { const n = parseInt(genNumI.value, 10) || 1; const arr = []; for (let i = n; i >= 1; i--) arr.push(i); for (let i = 2; i <= n; i++) arr.push(i); appendToSeq(arr); });
        genBtnsRow.appendChild(descBtn); genBtnsRow.appendChild(ascBtn); genBtnsRow.appendChild(pyrBtn);
        customWrap.appendChild(genBtnsRow);
        const genHint = el("div", "gen-hint", "I pulsanti aggiungono alla sequenza esistente: componi schemi come la tecnica a W ripetendo Discendente/Ascendente più volte, poi modifica a mano se serve.");
        customWrap.appendChild(genHint);
        exBlock.appendChild(customWrap);

        function syncExerciseType() {
          const isCustom = typeI.value === "custom";
          standardWrap.style.display = isCustom ? "none" : "block";
          customWrap.style.display = isCustom ? "block" : "none";
          if (!isCustom) ex.repScheme = null;
        }
        typeI.addEventListener("change", syncExerciseType);
        syncExerciseType();

        const patternF = el("div", "field", "<label>Pattern (per le statistiche)</label>");
        const patternI = el("select");
        [["", "Non assegnato"]].concat(PATTERN_OPTIONS).forEach(([v, l]) => {
          const o = document.createElement("option"); o.value = v; o.textContent = l;
          if ((ex.pattern || "") === v) o.selected = true;
          patternI.appendChild(o);
        });
        patternI.addEventListener("change", () => { ex.pattern = patternI.value; });
        patternF.appendChild(patternI); exBlock.appendChild(patternF);

        const savedProg = normalizeProgression(ex.progression);
        const defaultCritRange = parseRepRange(ex.reps);
        const progDefault = savedProg || {
          steps: [], current: 0,
          criterion: { sets: Math.max(1, parseInt(ex.sets, 10) || 1), value: defaultCritRange ? defaultCritRange.max : (parseSingleTargetNumber(ex.reps) || null), maxRir: null }
        };
        const progBlock = el("div", "subblock");
        progBlock.style.background = "var(--surface-2)";
        progBlock.appendChild(el("div", "subblock-header", "<span>PROGRESSIONE SKILL (OPZIONALE)</span>"));
        const stepsF = el("div", "field", "<label>Varianti in ordine, dalla più facile alla più difficile</label>");
        const stepsI = el("input"); stepsI.type = "text"; stepsI.value = progDefault.steps.join(", "); stepsI.placeholder = "es. Tuck, Adv. tuck, Straddle, Full";
        stepsF.appendChild(stepsI); progBlock.appendChild(stepsF);
        const curF = el("div", "field", "<label>Variante attuale</label>");
        const curI = el("select"); curF.appendChild(curI); progBlock.appendChild(curF);
        const critRow = el("div", "field-row");
        const cSetsF = el("div", "field", "<label>Criterio: serie</label>");
        const cSetsI = el("input"); cSetsI.type = "number"; cSetsI.min = "1"; cSetsI.value = progDefault.criterion.sets; cSetsF.appendChild(cSetsI); critRow.appendChild(cSetsF);
        const cValF = el("div", "field", "<label>Criterio: valore per serie</label>");
        const cValI = el("input"); cValI.type = "number"; cValI.step = "any"; cValI.min = "0"; cValI.value = progDefault.criterion.value !== null ? progDefault.criterion.value : ""; cValI.placeholder = "es. 10";
        cValF.appendChild(cValI); critRow.appendChild(cValF);
        progBlock.appendChild(critRow);
        const cRirF = el("div", "field", "<label>RIR massimo richiesto</label>");
        const cRirI = el("select");
        [["", "Non richiesto (serie pulite)"], ["0", "RIR ≤ 0"], ["1", "RIR ≤ 1"], ["2", "RIR ≤ 2"], ["3", "RIR ≤ 3"]].forEach(([v, l]) => {
          const o = document.createElement("option"); o.value = v; o.textContent = l;
          if (String(progDefault.criterion.maxRir === null ? "" : progDefault.criterion.maxRir) === v) o.selected = true;
          cRirI.appendChild(o);
        });
        cRirF.appendChild(cRirI); progBlock.appendChild(cRirF);
        const progHint = el("div", "gen-hint"); progBlock.appendChild(progHint);
        exBlock.appendChild(progBlock);
        let currentStepName = savedProg ? savedProg.steps[savedProg.current] : "";
        function rebuildCurrentOptions(preferIdx) {
          const steps = parseProgressionStepsInput(stepsI.value);
          curI.innerHTML = "";
          if (!steps.length) {
            const o = document.createElement("option"); o.value = ""; o.textContent = "Nessuna variante"; curI.appendChild(o); curI.disabled = true; return steps;
          }
          curI.disabled = false;
          steps.forEach((s, i) => { const o = document.createElement("option"); o.value = String(i); o.textContent = s; curI.appendChild(o); });
          let idx = steps.indexOf(currentStepName);
          if (idx < 0 && typeof preferIdx === "number") idx = Math.max(0, Math.min(steps.length - 1, preferIdx));
          if (idx < 0) idx = 0;
          curI.value = String(idx);
          currentStepName = steps[idx];
          return steps;
        }
        function syncProgressionEditor() {
          const steps = parseProgressionStepsInput(stepsI.value);
          const cSets = Math.max(1, parseInt(cSetsI.value, 10) || 1);
          const rawVal = String(cValI.value).trim().replace(",", ".");
          const parsedVal = rawVal === "" ? NaN : parseFloat(rawVal);
          const cVal = isNaN(parsedVal) || parsedVal <= 0 ? null : parsedVal;
          const maxRir = cRirI.value === "" ? null : parseInt(cRirI.value, 10);
          if (!steps.length) {
            ex.progression = null;
            progHint.textContent = "Aggiungi almeno una variante per attivare il criterio di passaggio. Senza varianti, l'app usa il range dell'esercizio (es. 3-5 rip.) per la doppia progressione.";
            return;
          }
          let idx = steps.indexOf(currentStepName);
          if (idx < 0) idx = Math.max(0, Math.min(steps.length - 1, parseInt(curI.value, 10) || 0));
          currentStepName = steps[idx];
          ex.progression = { steps, current: idx, criterion: { sets: cSets, value: cVal, maxRir: isNaN(maxRir) ? null : maxRir } };
          progHint.textContent = cVal !== null
            ? "Criterio di passaggio: " + formatCriterion(ex.progression.criterion, ex) + ". Quando lo soddisfi, l'app propone la variante successiva e la applica solo dopo la tua conferma."
            : "Imposta un valore per serie (rip. o secondi) per definire il criterio di passaggio, oppure lascia vuoto per usare il range dell'esercizio.";
        }
        stepsI.addEventListener("input", () => {
          if (!curI.disabled && curI.options[curI.selectedIndex]) currentStepName = curI.options[curI.selectedIndex].textContent;
          rebuildCurrentOptions();
          syncProgressionEditor();
        });
        curI.addEventListener("change", () => {
          if (curI.options[curI.selectedIndex]) currentStepName = curI.options[curI.selectedIndex].textContent;
          syncProgressionEditor();
        });
        cSetsI.addEventListener("input", syncProgressionEditor);
        cValI.addEventListener("input", syncProgressionEditor);
        cRirI.addEventListener("change", syncProgressionEditor);
        rebuildCurrentOptions(progDefault.current);
        syncProgressionEditor();

        const tnBlock = el("div", "subblock");
        tnBlock.style.background = "var(--surface-2)";
        tnBlock.appendChild(el("div", "subblock-header", "<span>NOTE TECNICHE AGGANCIATE</span>"));
        if (!state.techNotes.length) {
          tnBlock.appendChild(el("div", "gen-hint", "Nessuna nota tecnica disponibile. Creane una nella sezione Note tecniche per agganciarla all'esercizio."));
        } else {
          const pickedIds = Array.isArray(ex.techNoteIds) ? ex.techNoteIds.slice() : [];
          const picker = el("div", "tech-note-picker");
          state.techNotes.forEach(n => {
            const chip = el("button", "tech-pick-chip" + (pickedIds.includes(n.id) ? " on" : ""), escapeHtml(n.title || "Senza titolo"));
            chip.type = "button";
            chip.setAttribute("aria-pressed", pickedIds.includes(n.id) ? "true" : "false");
            chip.addEventListener("click", () => {
              const i = pickedIds.indexOf(n.id);
              if (i >= 0) pickedIds.splice(i, 1); else pickedIds.push(n.id);
              chip.classList.toggle("on", pickedIds.includes(n.id));
              chip.setAttribute("aria-pressed", pickedIds.includes(n.id) ? "true" : "false");
              if (pickedIds.length) ex.techNoteIds = pickedIds.slice(); else delete ex.techNoteIds;
            });
            picker.appendChild(chip);
          });
          tnBlock.appendChild(picker);
          tnBlock.appendChild(el("div", "gen-hint", "Tocca i titoli da mostrare durante l'allenamento con il pulsante Note tecniche sull'esercizio."));
        }
        exBlock.appendChild(tnBlock);

        const vdBlock = el("div", "subblock");
        vdBlock.style.background = "var(--surface-2)";
        vdBlock.appendChild(el("div", "subblock-header", "<span>VIDEO DELL'ESERCIZIO (OPZIONALE)</span>"));
        const vdF = el("div", "field", "<label>Link video (YouTube, Vimeo, …)</label>");
        const vdI = el("input"); vdI.type = "url"; vdI.inputMode = "url"; vdI.autocomplete = "off"; vdI.spellcheck = false; vdI.placeholder = "https://…"; vdI.value = ex.videoUrl || "";
        vdI.addEventListener("input", () => { const v = vdI.value.trim(); if (v) ex.videoUrl = v; else delete ex.videoUrl; });
        vdF.appendChild(vdI); vdBlock.appendChild(vdF);
        vdBlock.appendChild(el("div", "gen-hint", "Con un link, durante l'allenamento compare il pulsante Video sull'esercizio e apre il video in una nuova scheda."));
        exBlock.appendChild(vdBlock);

        const row2 = el("div", "field-row");
        const restF = el("div", "field", "<label>Recupero tra serie (s)</label>");
        const restI = el("input"); restI.type = "number"; restI.min = "0"; restI.value = ex.restSeconds;
        restI.addEventListener("input", () => ex.restSeconds = parseInt(restI.value, 10) || 0);
        restF.appendChild(restI);
        const restAfterF = el("div", "field", "<label>Recupero dopo l'esercizio (s)</label>");
        const restAfterI = el("input"); restAfterI.type = "number"; restAfterI.min = "0"; restAfterI.value = ex.restAfter || 0;
        restAfterI.addEventListener("input", () => ex.restAfter = parseInt(restAfterI.value, 10) || 0);
        restAfterF.appendChild(restAfterI);
        row2.appendChild(restF); row2.appendChild(restAfterF); exBlock.appendChild(row2);

        // Quick add: for a new exercise, a known name fills the usual pattern,
        // sets, reps and rests. Fields the user already changed are left alone.
        if (!String(ex.name || "").trim()) {
          const presetTouched = { pattern: false, sets: false, reps: false, restSeconds: false, restAfter: false };
          setsI.addEventListener("input", () => { presetTouched.sets = true; });
          repsI.addEventListener("input", () => { presetTouched.reps = true; });
          restI.addEventListener("input", () => { presetTouched.restSeconds = true; });
          restAfterI.addEventListener("input", () => { presetTouched.restAfter = true; });
          patternI.addEventListener("change", () => { presetTouched.pattern = true; });
          const applyExercisePreset = () => {
            const tpl = findExerciseTemplate(nameCatalog, ni.value);
            if (!tpl) return;
            if (!presetTouched.pattern && !ex.pattern && tpl.pattern) { ex.pattern = tpl.pattern; patternI.value = tpl.pattern; }
            if (!presetTouched.reps && !String(ex.reps || "").trim() && tpl.reps) { ex.reps = tpl.reps; repsI.value = tpl.reps; }
            if (!presetTouched.sets && tpl.sets) { ex.sets = tpl.sets; setsI.value = tpl.sets; }
            if (!presetTouched.restSeconds && tpl.restSeconds !== null) { ex.restSeconds = tpl.restSeconds; restI.value = tpl.restSeconds; }
            if (!presetTouched.restAfter && tpl.restAfter !== null) { ex.restAfter = tpl.restAfter; restAfterI.value = tpl.restAfter; }
          };
          ni.addEventListener("input", applyExercisePreset);
          ni.addEventListener("change", applyExercisePreset);
        }

        const noteF = el("div", "field", "<label>Nota (opzionale)</label>");
        const noteI = el("input"); noteI.type = "text"; noteI.value = ex.note || "";
        noteI.addEventListener("input", () => ex.note = noteI.value);
        noteF.appendChild(noteI); exBlock.appendChild(noteF);

        exList.appendChild(exBlock);
      });

      const addExBtn = el("button", "btn-add", "+ Aggiungi esercizio");
      addExBtn.addEventListener("click", () => { phase.exercises.push({ id: uid("ex"), name: "", sets: 3, reps: "", restSeconds: 60, restAfter: 0, note: "", repScheme: null, pattern: "" }); renderPhases(); });
      block.appendChild(addExBtn);

      const addCircuitBtn = el("button", "btn-add", "+ Aggiungi circuito");
      addCircuitBtn.style.marginTop = "8px";
      addCircuitBtn.addEventListener("click", () => {
        phase.exercises.push({ id: uid("circuit"), type: "circuit", name: "", rounds: 3, restBetweenExercises: 15, restBetweenRounds: 60, restAfter: 0, note: "", steps: [] });
        renderPhases();
      });
      block.appendChild(addCircuitBtn);

      const phaseRestF = el("div", "field", "<label>Recupero prima della fase successiva (s)</label>");
      const phaseRestI = el("input"); phaseRestI.type = "number"; phaseRestI.min = "0"; phaseRestI.value = phase.restAfter || 0;
      phaseRestI.addEventListener("input", () => phase.restAfter = parseInt(phaseRestI.value, 10) || 0);
      phaseRestF.appendChild(phaseRestI); block.appendChild(phaseRestF);

      phasesWrap.appendChild(block);
    });
  }
  renderPhases();

  const addPhaseBtn = el("button", "btn-add", "+ Aggiungi fase");
  addPhaseBtn.style.marginBottom = "14px";
  addPhaseBtn.addEventListener("click", () => { plan.phases.push({ name: "", restAfter: 0, exercises: [] }); renderPhases(); });
  content.appendChild(addPhaseBtn);

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.addEventListener("click", closeSheet);
  const saveBtn = el("button", "btn-primary", "Salva");
  saveBtn.addEventListener("click", () => {
    plan.title = titleInput.value.trim() || "Scheda senza nome";
    plan.group = groupInput.value.trim() || "Generale";
    plan.estimatedMinutes = Math.max(0, parseInt(durationInput.value, 10) || 0);
    ensureGroupInOrder(plan.group);
    if (editing) { state.plans[state.plans.findIndex(p => p.id === planId)] = plan; }
    else { state.plans.push(plan); state.currentPlanId = plan.id; localStorage.setItem(K_LAST_PLAN, plan.id); loadProgressForCurrentPlan(); }
    savePlans();
    renderSettingsPlans(); renderDrawer(); renderWorkout();
    closeSheet(); toast("Scheda salvata.");
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn); content.appendChild(actions);
  openSheet();
}

/* =========================================================
   GOALS
   ========================================================= */
function maxLiftExerciseNames() {
  const names = [];
  state.maxLiftOrder.forEach(n => { if (state.maxLifts.some(e => e && e.exercise === n) && !names.includes(n)) names.push(n); });
  state.maxLifts.forEach(e => { if (e && e.exercise && !names.includes(e.exercise)) names.push(e.exercise); });
  return names;
}
function getLatestMaxLift(name) {
  if (!name) return null;
  const list = state.maxLifts.filter(e => e && e.exercise === name);
  if (!list.length) return null;
  return list.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0))[0];
}
function getGoalMaxLiftInfo(g) {
  if (!g || !g.maxLiftExercise) return null;
  const target = parseFloat(String(g.targetValue === undefined || g.targetValue === null ? "" : g.targetValue).replace(",", "."));
  if (isNaN(target) || target <= 0) return null;
  const latest = getLatestMaxLift(g.maxLiftExercise);
  const current = latest ? Number(latest.value) : null;
  const baseRaw = parseFloat(String(g.baseValue === undefined || g.baseValue === null ? "" : g.baseValue).replace(",", "."));
  const base = (!isNaN(baseRaw) && baseRaw >= 0) ? baseRaw : null;
  let percent = 0;
  if (current !== null && !isNaN(current)) {
    if (base !== null && target > base) percent = ((current - base) / (target - base)) * 100;
    else if (target > 0) percent = (current / target) * 100;
    percent = Math.max(0, Math.min(100, percent));
  }
  return {
    exercise: g.maxLiftExercise,
    current: current !== null && !isNaN(current) ? current : null,
    target, base,
    percent: Math.round(percent),
    unit: latest && latest.unit ? String(latest.unit) : ""
  };
}
function goalCountdownInfo(targetDate) {
  if (!targetDate) return null;
  const target = parseIsoDate(targetDate);
  const today = parseIsoDate(todayIso());
  if (!target || !today) return null;
  const days = Math.round((target - today) / 86400000);
  if (days > 0) return { days, text: days === 1 ? "Manca 1 giorno" : "Mancano " + days + " giorni", overdue: false };
  if (days === 0) return { days: 0, text: "Scade oggi", overdue: false };
  const abs = Math.abs(days);
  return { days, text: "Scaduto da " + abs + (abs === 1 ? " giorno" : " giorni"), overdue: true };
}
function renderGoals() {
  const q = randomQuote();
  $("#goalsQuoteBanner").innerHTML = `“${escapeHtml(q.text)}”<br><small style="opacity:.7">— ${escapeHtml(q.author)}</small>`;
  const active = state.goals.filter(g => !g.achievedDate);
  const achieved = state.goals.filter(g => g.achievedDate);

  const activeList = $("#goalsActiveList"); activeList.innerHTML = "";
  if (!active.length) activeList.appendChild(el("div", "playlist-empty", "Nessun obiettivo attivo."));
  active.forEach(g => activeList.appendChild(renderGoalCard(g, false)));

  const achievedList = $("#goalsAchievedList"); achievedList.innerHTML = "";
  if (!achieved.length) achievedList.appendChild(el("div", "playlist-empty", "Ancora nessun traguardo raggiunto."));
  achieved.forEach(g => achievedList.appendChild(renderGoalCard(g, true)));
}
function renderGoalCard(g, achieved) {
  const card = el("div", "goal-card" + (achieved ? " achieved" : ""));
  let html = `<div class="goal-title"><span>${escapeHtml(g.title)}</span>${achieved ? '<span class="badge-achieved">Raggiunto</span>' : ""}</div>`;
  if (g.description) html += `<div class="goal-desc">${escapeHtml(g.description)}</div>`;
  html += `<div class="goal-dates"><span>Inizio: ${fmtDate(g.startDate)}</span>`;
  if (achieved) html += `<span>Raggiunto: ${fmtDate(g.achievedDate)}</span>`;
  else if (g.targetDate) html += `<span>Scadenza: ${fmtDate(g.targetDate)}</span>`;
  html += `</div>`;
  const link = getGoalMaxLiftInfo(g);
  if (link) {
    const unitSuffix = link.unit ? " " + link.unit : "";
    const curTxt = link.current === null ? "—" : formatProgressionNumber(link.current) + unitSuffix;
    const targetTxt = formatProgressionNumber(link.target) + unitSuffix;
    html += `<div class="goal-link">
      <div class="goal-link-head"><span>${escapeHtml(link.exercise)}</span><strong>${link.percent}%</strong></div>
      <div class="goal-progress" role="progressbar" aria-label="Avanzamento obiettivo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${link.percent}"><div class="goal-progress-fill" style="width:${link.percent}%"></div></div>
      <div class="goal-link-vals"><span>Attuale: <strong>${escapeHtml(curTxt)}</strong></span><span>Target: <strong>${escapeHtml(targetTxt)}</strong></span></div>`;
    if (link.current === null) html += `<div class="goal-link-missing">Nessun massimale registrato per ${escapeHtml(link.exercise)}.</div>`;
    if (!achieved) {
      const cd = goalCountdownInfo(g.targetDate);
      if (cd) html += `<div class="goal-countdown${cd.overdue ? " overdue" : (cd.days === 0 ? " today" : "")}">${escapeHtml(cd.text)}</div>`;
    }
    html += `</div>`;
  }
  card.innerHTML = html;
  const actionsRow = el("div", "goal-actions");
  if (!achieved) {
    const markBtn = el("button", "mark-achieved", "✓ Segna come raggiunto");
    markBtn.addEventListener("click", () => { g.achievedDate = todayIso(); saveGoals(); renderGoals(); toast("Obiettivo raggiunto!"); });
    actionsRow.appendChild(markBtn);
  }
  const editBtn = el("button", "", "Modifica"); editBtn.addEventListener("click", () => openGoalForm(g.id));
  const delBtn = el("button", "", "Elimina");
  delBtn.addEventListener("click", () => { if (!confirm("Eliminare l'obiettivo?")) return; state.goals = state.goals.filter(x => x.id !== g.id); saveGoals(); renderGoals(); });
  actionsRow.appendChild(editBtn); actionsRow.appendChild(delBtn);
  card.appendChild(actionsRow);
  return card;
}
function openGoalForm(goalId) {
  const editing = !!goalId;
  const goal = editing ? { ...state.goals.find(g => g.id === goalId) } : { id: uid("goal"), title: "", description: "", startDate: todayIso(), targetDate: "", achievedDate: null, maxLiftExercise: "", targetValue: null, baseValue: null };

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", editing ? "Modifica obiettivo" : "Nuovo obiettivo"));

  const titleF = el("div", "field", "<label>Obiettivo</label>");
  const titleI = el("input"); titleI.type = "text"; titleI.value = goal.title; titleI.placeholder = "Es. Front lever completo";
  titleF.appendChild(titleI); content.appendChild(titleF);

  const descF = el("div", "field", "<label>Descrizione (opzionale)</label>");
  const descI = el("textarea"); descI.value = goal.description || "";
  descF.appendChild(descI); content.appendChild(descF);

  const row1 = el("div", "field-row");
  const startF = el("div", "field", "<label>Data inizio</label>");
  const startI = el("input"); startI.type = "date"; startI.value = goal.startDate; startF.appendChild(startI);
  const targetF = el("div", "field", "<label>Scadenza (opzionale)</label>");
  const targetI = el("input"); targetI.type = "date"; targetI.value = goal.targetDate || ""; targetF.appendChild(targetI);
  row1.appendChild(startF); row1.appendChild(targetF); content.appendChild(row1);

  const linkBlock = el("div", "subblock");
  linkBlock.style.background = "var(--surface-2)";
  linkBlock.appendChild(el("div", "subblock-header", "<span>COLLEGA A UN MASSIMALE (OPZIONALE)</span>"));
  const linkExF = el("div", "field", "<label>Esercizio dei massimali</label>");
  const linkExI = el("select");
  const noneOpt = document.createElement("option"); noneOpt.value = ""; noneOpt.textContent = "Nessuno"; linkExI.appendChild(noneOpt);
  maxLiftExerciseNames().forEach(n => {
    const o = document.createElement("option"); o.value = n; o.textContent = n;
    if ((goal.maxLiftExercise || "") === n) o.selected = true;
    linkExI.appendChild(o);
  });
  if (goal.maxLiftExercise && !maxLiftExerciseNames().includes(goal.maxLiftExercise)) {
    const o = document.createElement("option"); o.value = goal.maxLiftExercise; o.textContent = goal.maxLiftExercise + " (nessun massimale registrato)"; o.selected = true;
    linkExI.appendChild(o);
  }
  linkExF.appendChild(linkExI); linkBlock.appendChild(linkExF);
  const linkRow = el("div", "field-row");
  const baseF = el("div", "field", "<label>Valore di partenza</label>");
  const baseI = el("input"); baseI.type = "number"; baseI.step = "any"; baseI.value = goal.baseValue !== undefined && goal.baseValue !== null ? goal.baseValue : ""; baseI.placeholder = "es. 10";
  baseF.appendChild(baseI);
  const targetValF = el("div", "field", "<label>Valore target</label>");
  const targetValI = el("input"); targetValI.type = "number"; targetValI.step = "any"; targetValI.value = goal.targetValue !== undefined && goal.targetValue !== null ? goal.targetValue : ""; targetValI.placeholder = "es. 20";
  targetValF.appendChild(targetValI);
  linkRow.appendChild(baseF); linkRow.appendChild(targetValF); linkBlock.appendChild(linkRow);
  const linkHint = el("div", "gen-hint"); linkBlock.appendChild(linkHint);
  content.appendChild(linkBlock);
  let lastLinkEx = goal.maxLiftExercise || "";
  function syncGoalLinkHint() {
    const name = linkExI.value;
    if (!name) { linkHint.textContent = "Scegli un esercizio per mostrare valore attuale, target e percentuale di avanzamento nella card dell'obiettivo."; return; }
    const latest = getLatestMaxLift(name);
    if (latest) linkHint.textContent = "Massimale attuale: " + formatProgressionNumber(latest.value) + (latest.unit ? " " + latest.unit : "") + " (" + fmtDate(latest.date) + "). La percentuale va dal valore di partenza al target.";
    else linkHint.textContent = "Nessun massimale registrato per " + name + ". Registralo nella sezione Massimali.";
  }
  linkExI.addEventListener("change", () => {
    if (linkExI.value && linkExI.value !== lastLinkEx) {
      const latest = getLatestMaxLift(linkExI.value);
      if (latest) baseI.value = latest.value;
      lastLinkEx = linkExI.value;
    }
    syncGoalLinkHint();
  });
  syncGoalLinkHint();

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.addEventListener("click", closeSheet);
  const saveBtn = el("button", "btn-primary", "Salva");
  saveBtn.addEventListener("click", () => {
    const linkedExercise = linkExI.value || "";
    let linkedTarget = null, linkedBase = null;
    if (linkedExercise) {
      const rawT = String(targetValI.value).trim().replace(",", ".");
      const tv = rawT === "" ? NaN : parseFloat(rawT);
      if (isNaN(tv) || tv <= 0) { toast("Inserisci un valore target per collegare l'obiettivo al massimale."); return; }
      linkedTarget = tv;
      const rawB = String(baseI.value).trim().replace(",", ".");
      const bv = rawB === "" ? NaN : parseFloat(rawB);
      if (!isNaN(bv) && bv >= 0) linkedBase = bv;
    }
    goal.title = titleI.value.trim() || "Obiettivo senza nome";
    goal.description = descI.value.trim();
    goal.startDate = startI.value || todayIso();
    goal.targetDate = targetI.value || "";
    if (linkedExercise) {
      goal.maxLiftExercise = linkedExercise;
      goal.targetValue = linkedTarget;
      goal.baseValue = linkedBase;
    } else {
      delete goal.maxLiftExercise; delete goal.targetValue; delete goal.baseValue;
    }
    if (editing) state.goals[state.goals.findIndex(g => g.id === goalId)] = goal; else state.goals.push(goal);
    saveGoals(); renderGoals(); closeSheet(); toast("Obiettivo salvato.");
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn); content.appendChild(actions);
  openSheet();
}

/* =========================================================
   CALENDAR
   ========================================================= */
const calState = { year: new Date().getFullYear(), month: new Date().getMonth() };
const CAL_TYPE_LABEL = { rest: "Rest day", cardio: "Cardio" };
function calEntryLabel(entry) {
  if (entry.type === "plan") { const p = state.plans.find(pl => pl.id === entry.planId); return p ? p.title : "Scheda"; }
  if (entry.type === "custom") return entry.label || "Personalizzato";
  return CAL_TYPE_LABEL[entry.type] || "";
}

/* ---- weekly schedule ("settimana tipo"): one plan per weekday, added to the
   calendar automatically for the next weeks, starting from today. ---- */
const WEEK_DAY_LABELS = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
const WEEKLY_SCHEDULE_WEEKS = 8;
function sanitizeWeeklySchedule(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const days = {};
  const srcDays = src.days && typeof src.days === "object" && !Array.isArray(src.days) ? src.days : {};
  for (let i = 0; i < 7; i++) {
    const v = srcDays[String(i)];
    if (typeof v === "string" && v.trim()) days[String(i)] = v.trim();
  }
  const skip = {};
  const srcSkip = src.skip && typeof src.skip === "object" && !Array.isArray(src.skip) ? src.skip : {};
  Object.keys(srcSkip).forEach(k => { if (/^\d{4}-\d{2}-\d{2}$/.test(k) && srcSkip[k]) skip[k] = true; });
  return { days, skip };
}
function countWeeklyScheduleDays(raw) { return Object.keys(sanitizeWeeklySchedule(raw).days).length; }
function weekdayIndexFromIso(iso) { const d = new Date(iso + "T00:00:00"); return (d.getDay() + 6) % 7; }
function getWeeklyPlanIdForDay(dayIdx) {
  const id = state.weeklySchedule && state.weeklySchedule.days ? state.weeklySchedule.days[String(dayIdx)] : "";
  if (!id) return "";
  return state.plans.some(p => p && p.id === id && !p.archived) ? id : "";
}
function applyWeeklySchedule() {
  if (!state.weeklySchedule) state.weeklySchedule = { days: {}, skip: {} };
  const days = state.weeklySchedule.days, skip = state.weeklySchedule.skip;
  const today = todayIso();
  Object.keys(skip).forEach(k => { if (k < today) delete skip[k]; });
  const active = new Set(state.plans.filter(p => p && !p.archived).map(p => p.id));
  let added = 0;
  for (let off = 0; off < WEEKLY_SCHEDULE_WEEKS * 7; off++) {
    const ds = addDaysIso(today, off);
    const planId = days[String(weekdayIndexFromIso(ds))];
    if (!planId || !active.has(planId) || skip[ds]) continue;
    const entries = Array.isArray(state.calendar[ds]) ? state.calendar[ds] : [];
    if (entries.some(e => e && e.type === "plan" && e.planId === planId)) continue;
    if (!Array.isArray(state.calendar[ds])) state.calendar[ds] = [];
    state.calendar[ds].push({ id: uid("cal"), type: "plan", planId, label: "", completed: false, scheduled: true });
    added++;
  }
  if (added) saveCalendar();
  saveWeeklySchedule();
  return added;
}
/* Remove future, uncompleted entries that the weekly schedule added but that
   no longer match it (day cleared or plan changed). */
function pruneWeeklyScheduleEntries() {
  const today = todayIso();
  const days = (state.weeklySchedule && state.weeklySchedule.days) || {};
  let removed = 0;
  Object.keys(state.calendar).forEach(ds => {
    if (ds < today) return;
    const list = state.calendar[ds];
    if (!Array.isArray(list)) return;
    const want = days[String(weekdayIndexFromIso(ds))] || "";
    const kept = list.filter(e => {
      if (!e || e.type !== "plan" || e.completed || e.scheduled !== true) return true;
      if (want && e.planId === want) return true;
      removed++;
      return false;
    });
    if (kept.length) state.calendar[ds] = kept; else delete state.calendar[ds];
  });
  if (removed) saveCalendar();
  return removed;
}
function renderWeeklySchedule() {
  const wrap = $("#calWeeklySchedule");
  if (!wrap) return;
  wrap.innerHTML = "";
  const list = el("div", "ws-list");
  const plans = state.plans.filter(p => p && !p.archived);
  WEEK_DAY_LABELS.forEach((label, idx) => {
    const row = el("div", "ws-row" + (getWeeklyPlanIdForDay(idx) ? " has-plan" : ""));
    row.appendChild(el("span", "ws-day", label));
    const sel = el("select", "ws-select");
    sel.setAttribute("aria-label", "Scheda del " + label.toLowerCase());
    const none = document.createElement("option"); none.value = ""; none.textContent = "Nessuna"; sel.appendChild(none);
    orderedGroups().forEach(g => {
      const groupPlans = plans.filter(p => p.group === g);
      if (!groupPlans.length) return;
      const og = document.createElement("optgroup"); og.label = g;
      groupPlans.forEach(p => { const o = document.createElement("option"); o.value = p.id; o.textContent = p.title; og.appendChild(o); });
      sel.appendChild(og);
    });
    sel.value = getWeeklyPlanIdForDay(idx);
    sel.addEventListener("change", () => {
      const dayKey = String(idx);
      if (sel.value) state.weeklySchedule.days[dayKey] = sel.value; else delete state.weeklySchedule.days[dayKey];
      const today = todayIso();
      if (idx === weekdayIndexFromIso(today) && sel.value) delete state.weeklySchedule.skip[today];
      saveWeeklySchedule();
      const removed = pruneWeeklyScheduleEntries();
      const added = applyWeeklySchedule();
      renderCalendar();
      if (!sel.value) toast(removed ? "Giorno rimosso dalla settimana tipo (" + removed + (removed === 1 ? " allenamento tolto" : " allenamenti tolti") + " dal calendario)." : "Giorno rimosso dalla settimana tipo.");
      else if (added || removed) toast("Settimana tipo aggiornata" + (added ? ": " + added + (added === 1 ? " aggiunto" : " aggiunti") : "") + (removed ? (added ? ", " : ": ") + removed + (removed === 1 ? " rimosso" : " rimossi") : "") + ".");
      else toast("Settimana tipo aggiornata.");
    });
    row.appendChild(sel);
    list.appendChild(row);
  });
  wrap.appendChild(list);
  const hint = $("#calWeeklyHint");
  if (hint) hint.textContent = "Scegli la scheda per ogni giorno: l'app la aggiunge da sola al calendario per le prossime " + WEEKLY_SCHEDULE_WEEKS + " settimane, a partire da oggi. Togliendo un allenamento dal calendario, quel giorno non viene riaggiunto.";
  const summary = $("#calWeeklySummary");
  if (summary) {
    const n = Object.values((state.weeklySchedule && state.weeklySchedule.days) || {}).filter(Boolean).length;
    summary.textContent = n ? n + (n === 1 ? " giorno su 7" : " giorni su 7") : "Nessun giorno";
  }
}
function previewWeeklyScheduleMerge(incoming) {
  const inc = sanitizeWeeklySchedule(incoming);
  const cur = sanitizeWeeklySchedule(state.weeklySchedule);
  let n = 0;
  Object.keys(inc.days).forEach(d => { if (!cur.days[d]) n++; });
  return n;
}
function mergeWeeklySchedule(incoming) {
  const inc = sanitizeWeeklySchedule(incoming);
  const cur = sanitizeWeeklySchedule(state.weeklySchedule);
  let n = 0;
  Object.keys(inc.days).forEach(d => { if (!cur.days[d]) { cur.days[d] = inc.days[d]; n++; } });
  Object.keys(inc.skip).forEach(k => { cur.skip[k] = true; });
  state.weeklySchedule = cur;
  return n;
}

/* ---- week duplication ---- */
function isoFromDateObj(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function addDaysIso(iso, days) { const d = new Date(iso + "T00:00:00"); d.setDate(d.getDate() + days); return isoFromDateObj(d); }
function weekStartIso(iso) { const d = new Date(iso + "T00:00:00"); const offset = (d.getDay() + 6) % 7; d.setDate(d.getDate() - offset); return isoFromDateObj(d); }
function fmtDayMonth(iso) { const d = new Date(iso + "T00:00:00"); return d.toLocaleDateString("it-IT", { day: "2-digit", month: "short" }); }
const calDupState = { weekStart: weekStartIso(todayIso()) };
function calDupWeekEntries(startIso) {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const ds = addDaysIso(startIso, i);
    calendarEntriesFor(state.calendar[ds]).forEach(e => { if (e && typeof e === "object") out.push({ date: ds, entry: e }); });
  }
  return out;
}
function updateCalDupUI() {
  const labelEl = $("#calDupLabel"), btn = $("#calDuplicateWeek");
  if (!labelEl && !btn) return;
  if (!calDupState.weekStart) calDupState.weekStart = weekStartIso(todayIso());
  const start = calDupState.weekStart, end = addDaysIso(start, 6);
  const count = calDupWeekEntries(start).length;
  if (labelEl) labelEl.textContent = fmtDayMonth(start) + " – " + fmtDayMonth(end);
  if (btn) {
    btn.disabled = count === 0;
    btn.textContent = count ? "⧉ Duplica " + count + (count === 1 ? " allenamento" : " allenamenti") + " sulla settimana successiva" : "Nessun allenamento in questa settimana";
  }
}
function shiftCalDupWeek(dir) {
  calDupState.weekStart = addDaysIso(calDupState.weekStart || weekStartIso(todayIso()), dir * 7);
  updateCalDupUI();
}
function duplicateSelectedWeek() {
  const srcStart = calDupState.weekStart || weekStartIso(todayIso());
  const dstStart = addDaysIso(srcStart, 7);
  let added = 0, skipped = 0;
  for (let i = 0; i < 7; i++) {
    const src = addDaysIso(srcStart, i), dst = addDaysIso(dstStart, i);
    const srcEntries = calendarEntriesFor(state.calendar[src]);
    if (!srcEntries.length) continue;
    const dstEntries = state.calendar[dst] || [];
    srcEntries.forEach(e => {
      if (!e || typeof e !== "object") return;
      const dup = dstEntries.some(x => x.type === e.type && (x.planId || "") === (e.planId || "") && (x.label || "") === (e.label || "") && (x.time || "") === (e.time || ""));
      if (dup) { skipped++; return; }
      dstEntries.push({ id: uid("cal"), type: e.type, planId: e.planId || "", label: e.label || "", time: e.time || "", completed: false });
      added++;
    });
    if (dstEntries.length) state.calendar[dst] = dstEntries;
  }
  if (added) {
    saveCalendar();
    if ($("#calDupLabel")) renderCalendar();
    toast("Duplicati " + added + (added === 1 ? " allenamento" : " allenamenti") + " sulla settimana successiva" + (skipped ? " (" + skipped + " già presenti)" : "") + ".");
  } else {
    toast(skipped ? "Gli allenamenti erano già presenti nella settimana successiva." : "Nessun allenamento da duplicare in questa settimana.");
  }
  updateCalDupUI();
}

function renderCalendar() {
  const label = new Date(calState.year, calState.month, 1).toLocaleDateString("it-IT", { month: "long", year: "numeric" });
  $("#calMonthLabel").textContent = label.charAt(0).toUpperCase() + label.slice(1);

  const grid = $("#calGrid");
  grid.innerHTML = "";
  ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"].forEach(d => grid.appendChild(el("div", "cal-dow", d)));

  const firstDay = new Date(calState.year, calState.month, 1);
  let startOffset = firstDay.getDay() - 1; if (startOffset < 0) startOffset = 6;
  const daysInMonth = new Date(calState.year, calState.month + 1, 0).getDate();
  const todayStr = todayIso();

  for (let i = 0; i < startOffset; i++) grid.appendChild(el("div", "cal-day empty"));
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${calState.year}-${String(calState.month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const entries = state.calendar[dateStr] || [];
    const typeClass = entries.length === 1 ? "type-" + entries[0].type : (entries.length > 1 ? "type-multi" : "");
    const cell = el("div", "cal-day" + (dateStr === todayStr ? " today" : "") + (typeClass ? " " + typeClass : ""));
    let tag = "";
    if (entries.length === 1) {
      tag = (entries[0].completed ? "✓ " : "") + calEntryLabel(entries[0]);
    } else if (entries.length > 1) {
      const allDone = entries.every(e => e.completed);
      tag = `${entries.length} allenamenti` + (allDone ? " ✓" : "");
    }
    cell.innerHTML = `<div class="dnum">${d}</div>` + (tag ? `<div class="dtag">${escapeHtml(tag)}</div>` : "");

    const dotsForDay = [];
    state.goals.forEach(g => {
      if (g.achievedDate === dateStr) dotsForDay.push({ kind: "achieved", goal: g });
      else if (!g.achievedDate && g.targetDate === dateStr) dotsForDay.push({ kind: "deadline", goal: g });
    });
    if (dotsForDay.length) {
      const dotsWrap = el("div", "cal-goal-dots");
      dotsForDay.forEach(d2 => dotsWrap.appendChild(el("div", "cal-goal-dot " + d2.kind)));
      dotsWrap.title = dotsForDay.map(d2 => d2.kind === "achieved" ? "Obiettivo raggiunto" : "Scadenza obiettivo").join(", ");
      dotsWrap.addEventListener("click", (e) => { e.stopPropagation(); openGoalDotInfo(dotsForDay); });
      cell.appendChild(dotsWrap);
    }

    cell.addEventListener("click", () => openCalendarForm(dateStr));
    grid.appendChild(cell);
  }

  const upcoming = $("#calUpcomingList"); upcoming.innerHTML = "";
  const upcomingDates = Object.keys(state.calendar).filter(ds => ds >= todayStr && state.calendar[ds].length).sort().slice(0, 10);
  if (!upcomingDates.length) upcoming.appendChild(el("div", "playlist-empty", "Nessun allenamento programmato."));
  upcomingDates.forEach(ds => {
    state.calendar[ds].forEach(entry => {
      const row = el("div", "cal-upcoming-row");
      row.innerHTML = `<span>${entry.completed ? "✓ " : ""}${entry.time ? escapeHtml(entry.time) + " · " : ""}${escapeHtml(calEntryLabel(entry))}</span><span class="date">${fmtDate(ds)}</span>`;
      upcoming.appendChild(row);
    });
  });
  renderWeeklySchedule();
  updateCalDupUI();
}

function openGoalDotInfo(dots) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", dots.length > 1 ? "Obiettivi in questa data" : "Obiettivo"));
  dots.forEach(d => {
    const card = el("div", "goal-card" + (d.kind === "achieved" ? " achieved" : ""));
    let html = `<div class="goal-title"><span>${escapeHtml(d.goal.title)}</span><span class="${d.kind === 'achieved' ? 'badge-achieved' : 'badge-deadline'}">${d.kind === "achieved" ? "Raggiunto" : "Scadenza"}</span></div>`;
    if (d.goal.description) html += `<div class="goal-desc">${escapeHtml(d.goal.description)}</div>`;
    html += `<div class="goal-dates"><span>Inizio: ${fmtDate(d.goal.startDate)}</span>${d.kind === "achieved" ? `<span>Raggiunto: ${fmtDate(d.goal.achievedDate)}</span>` : `<span>Scadenza: ${fmtDate(d.goal.targetDate)}</span>`}</div>`;
    card.innerHTML = html;
    content.appendChild(card);
  });
  const actions = el("div", "sheet-actions");
  const goBtn = el("button", "btn-primary", "Vai a Obiettivi");
  goBtn.addEventListener("click", () => { closeSheet(); switchView("goals"); });
  const closeBtn = el("button", "btn-secondary", "Chiudi"); closeBtn.addEventListener("click", closeSheet);
  actions.appendChild(closeBtn); actions.appendChild(goBtn);
  content.appendChild(actions);
  openSheet();
}

function openCalendarForm(dateStr) {
  if (!state.calendar[dateStr]) state.calendar[dateStr] = [];
  const entries = state.calendar[dateStr];

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", fmtDate(dateStr)));

  const entriesWrap = el("div");
  content.appendChild(entriesWrap);

  function renderEntries() {
    entriesWrap.innerHTML = "";
    if (!entries.length) entriesWrap.appendChild(el("div", "playlist-empty", "Nessun allenamento programmato per questo giorno."));
    entries.forEach((entry) => {
      const row = el("div", "card-row");
      row.innerHTML = `<div class="r-info"><div class="r-title">${entry.completed ? "✓ " : ""}${escapeHtml(calEntryLabel(entry))}</div>${entry.time ? `<div class="r-sub">ore ${escapeHtml(entry.time)}</div>` : ""}</div>`;
      const actions = el("div", "r-actions");
      const editBtn = el("button", "icon-mini", "✎");
      editBtn.title = "Modifica allenamento"; editBtn.setAttribute("aria-label", "Modifica allenamento");
      editBtn.addEventListener("click", () => openCalendarEntryEdit(dateStr, entry.id));
      actions.appendChild(editBtn);
      const doneBtn = el("button", "icon-mini" + (entry.completed ? "" : ""), entry.completed ? "↺" : "✓");
      doneBtn.title = entry.completed ? "Segna come non completato" : "Segna come completato";
      doneBtn.setAttribute("aria-label", doneBtn.title);
      doneBtn.addEventListener("click", () => { entry.completed = !entry.completed; saveCalendar(); renderEntries(); renderCalendar(); });
      const delBtn = el("button", "icon-mini danger", "🗑");
      delBtn.title = "Elimina allenamento"; delBtn.setAttribute("aria-label", "Elimina allenamento");
      delBtn.addEventListener("click", () => {
        const schPlan = (state.weeklySchedule.days || {})[String(weekdayIndexFromIso(dateStr))] || "";
        if (entry.type === "plan" && entry.planId && entry.planId === schPlan) {
          state.weeklySchedule.skip[dateStr] = true;
          saveWeeklySchedule();
        }
        state.calendar[dateStr] = state.calendar[dateStr].filter(e => e.id !== entry.id);
        if (!state.calendar[dateStr].length) delete state.calendar[dateStr];
        saveCalendar(); renderCalendar(); closeSheet();
      });
      actions.appendChild(doneBtn); actions.appendChild(delBtn);
      row.appendChild(actions);
      entriesWrap.appendChild(row);
    });
  }
  renderEntries();

  const addBlock = el("div", "subblock");
  addBlock.appendChild(el("div", "subblock-header", "<span>AGGIUNGI ALLENAMENTO</span>"));

  const typeF = el("div", "field", "<label>Tipo</label>");
  const typeI = el("select");
  [["plan", "Scheda di allenamento"], ["rest", "Rest day"], ["cardio", "Cardio"], ["custom", "Personalizzato"]].forEach(([v, l]) => {
    const o = document.createElement("option"); o.value = v; o.textContent = l; typeI.appendChild(o);
  });
  typeF.appendChild(typeI); addBlock.appendChild(typeF);

  const planF = el("div", "field", "<label>Scheda</label>");
  const planI = el("select");
  state.plans.forEach(p => { const o = document.createElement("option"); o.value = p.id; o.textContent = p.title; planI.appendChild(o); });
  planF.appendChild(planI); addBlock.appendChild(planF);

  const labelF = el("div", "field", "<label>Etichetta</label>");
  const labelI = el("input"); labelI.type = "text"; labelI.placeholder = "Es. Nuoto, escursione...";
  labelF.appendChild(labelI); addBlock.appendChild(labelF);

  const timeF = el("div", "field", '<label for="calEntryTime">Ora (facoltativa)</label>');
  const timeI = el("input"); timeI.type = "time"; timeI.id = "calEntryTime";
  timeF.appendChild(timeI); addBlock.appendChild(timeF);
  const timeHint = el("div", "gen-hint", 'Se imposti un orario, i promemoria "ore prima" si calcolano da qui. Senza orario valgono gli orari dei promemoria.');
  addBlock.appendChild(timeHint);

  function syncVisibility() {
    planF.style.display = typeI.value === "plan" ? "block" : "none";
    labelF.style.display = typeI.value === "custom" ? "block" : "none";
    timeF.style.display = typeI.value === "rest" ? "none" : "block";
    timeHint.style.display = typeI.value === "rest" ? "none" : "block";
  }
  typeI.addEventListener("change", syncVisibility); syncVisibility();

  // Optional weekly recurrence: off by default, so the simple add stays the same.
  const recBlock = el("div", "cal-recurrence");
  const recHead = el("div", "cal-rec-head");
  recHead.appendChild(el("div", "r-info", '<div class="r-title">Ripeti ogni settimana</div><div class="r-sub">crea lo stesso allenamento nei giorni scelti</div>'));
  const recToggle = el("button", "toggle-switch", '<span class="knob"></span>');
  recToggle.type = "button"; recToggle.setAttribute("role", "switch"); recToggle.setAttribute("aria-checked", "false"); recToggle.setAttribute("aria-label", "Ripeti ogni settimana");
  recHead.appendChild(recToggle); recBlock.appendChild(recHead);
  const recPanel = el("div", "cal-rec-panel hidden");
  const chipsWrap = el("div", "cal-rec-days");
  const startDow = String(new Date(dateStr + "T00:00:00").getDay());
  const selectedDays = new Set([startDow]);
  [["1", "Lun"], ["2", "Mar"], ["3", "Mer"], ["4", "Gio"], ["5", "Ven"], ["6", "Sab"], ["0", "Dom"]].forEach(([dnum, lab]) => {
    const chip = el("button", "day-chip" + (selectedDays.has(dnum) ? " active" : ""), lab);
    chip.type = "button"; chip.dataset.day = dnum; chip.setAttribute("aria-pressed", selectedDays.has(dnum) ? "true" : "false");
    chip.addEventListener("click", () => {
      if (selectedDays.has(dnum)) selectedDays.delete(dnum); else selectedDays.add(dnum);
      chip.classList.toggle("active", selectedDays.has(dnum));
      chip.setAttribute("aria-pressed", selectedDays.has(dnum) ? "true" : "false");
      updateRecHint();
    });
    chipsWrap.appendChild(chip);
  });
  const recWeeksF = el("div", "field", '<label for="calRecWeeks">Per quante settimane</label>');
  const recWeeksI = el("input"); recWeeksI.type = "number"; recWeeksI.id = "calRecWeeks"; recWeeksI.min = "1"; recWeeksI.max = "26"; recWeeksI.value = "4";
  recWeeksF.appendChild(recWeeksI);
  const recHint = el("div", "gen-hint", "");
  recPanel.appendChild(chipsWrap); recPanel.appendChild(recWeeksF); recPanel.appendChild(recHint);
  recBlock.appendChild(recPanel);
  let recurrenceOn = false;
  function updateRecHint() {
    const weeks = Math.max(1, Math.min(26, parseInt(recWeeksI.value, 10) || 1));
    recHint.textContent = selectedDays.size
      ? "Verrà aggiunto nei giorni scelti per " + weeks + (weeks === 1 ? " settimana" : " settimane") + " a partire dal " + fmtDate(dateStr) + "."
      : "Scegli almeno un giorno della settimana.";
  }
  recWeeksI.addEventListener("input", updateRecHint);
  recToggle.addEventListener("click", () => {
    recurrenceOn = !recurrenceOn;
    recToggle.classList.toggle("on", recurrenceOn);
    recToggle.setAttribute("aria-checked", recurrenceOn ? "true" : "false");
    recPanel.classList.toggle("hidden", !recurrenceOn);
    updateRecHint();
  });
  updateRecHint();
  addBlock.appendChild(recBlock);

  const addBtn = el("button", "btn-add", "+ Aggiungi a questo giorno");
  addBtn.addEventListener("click", () => {
    if (typeI.value === "plan" && !planI.value) { toast("Crea prima una scheda di allenamento."); return; }
    const makeEntry = () => ({ id: uid("cal"), type: typeI.value, planId: planI.value || "", label: labelI.value.trim(), time: typeI.value === "rest" ? "" : (timeI.value || ""), completed: false });
    if (!recurrenceOn) {
      entries.push(makeEntry());
      saveCalendar(); renderEntries(); renderCalendar();
      labelI.value = ""; timeI.value = ""; typeI.value = "plan"; syncVisibility();
      toast("Aggiunto.");
      return;
    }
    if (!selectedDays.size) { toast("Scegli almeno un giorno della settimana."); return; }
    const weeks = Math.max(1, Math.min(26, parseInt(recWeeksI.value, 10) || 1));
    const sigType = typeI.value, sigPlan = planI.value || "", sigLabel = labelI.value.trim(), sigTime = sigType === "rest" ? "" : (timeI.value || "");
    const startD = new Date(dateStr + "T00:00:00");
    let added = 0, skipped = 0;
    for (let w = 0; w < weeks; w++) {
      for (let off = 0; off < 7; off++) {
        const d = new Date(startD.getFullYear(), startD.getMonth(), startD.getDate() + w * 7 + off);
        if (!selectedDays.has(String(d.getDay()))) continue;
        const iso = isoFromDateObj(d);
        if (iso < dateStr) continue;
        const list = state.calendar[iso] || (state.calendar[iso] = []);
        const dup = list.some(e => e.type === sigType && (e.planId || "") === sigPlan && (e.label || "") === sigLabel);
        if (dup) { skipped++; continue; }
        list.push({ id: uid("cal"), type: sigType, planId: sigPlan, label: sigLabel, time: sigTime, completed: false });
        added++;
      }
    }
    saveCalendar(); renderEntries(); renderCalendar();
    labelI.value = ""; typeI.value = "plan"; syncVisibility();
    toast(added ? `Aggiunti ${added} allenamenti` + (skipped ? ` (${skipped} già presenti)` : "") + "." : "Tutti gli allenamenti erano già presenti.");
  });
  addBlock.appendChild(addBtn);
  content.appendChild(addBlock);

  const actions = el("div", "sheet-actions");
  const closeBtn = el("button", "btn-primary", "Chiudi");
  closeBtn.addEventListener("click", () => { if (!state.calendar[dateStr] || !state.calendar[dateStr].length) delete state.calendar[dateStr]; saveCalendar(); renderCalendar(); closeSheet(); });
  actions.appendChild(closeBtn); content.appendChild(actions);
  openSheet();
}

function openCalendarEntryEdit(dateStr, entryId) {
  const list = state.calendar[dateStr] || [];
  const entry = list.find(e => e.id === entryId);
  if (!entry) { openCalendarForm(dateStr); return; }

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Modifica allenamento"));

  const dateF = el("div", "field", "<label>Giorno</label>");
  const dateI = el("input"); dateI.type = "date"; dateI.value = dateStr;
  dateF.appendChild(dateI); content.appendChild(dateF);

  const typeF = el("div", "field", "<label>Tipo</label>");
  const typeI = el("select");
  [["plan", "Scheda di allenamento"], ["rest", "Rest day"], ["cardio", "Cardio"], ["custom", "Personalizzato"]].forEach(([v, l]) => {
    const o = document.createElement("option"); o.value = v; o.textContent = l; typeI.appendChild(o);
  });
  typeI.value = entry.type || "plan";
  typeF.appendChild(typeI); content.appendChild(typeF);

  const planF = el("div", "field", "<label>Scheda</label>");
  const planI = el("select");
  state.plans.forEach(p => { const o = document.createElement("option"); o.value = p.id; o.textContent = p.title; planI.appendChild(o); });
  planI.value = entry.planId || (state.plans[0] ? state.plans[0].id : "");
  planF.appendChild(planI); content.appendChild(planF);

  const labelF = el("div", "field", "<label>Etichetta</label>");
  const labelI = el("input"); labelI.type = "text"; labelI.placeholder = "Es. Nuoto, escursione..."; labelI.value = entry.label || "";
  labelF.appendChild(labelI); content.appendChild(labelF);

  const timeF = el("div", "field", '<label for="calEditTime">Ora (facoltativa)</label>');
  const timeI = el("input"); timeI.type = "time"; timeI.id = "calEditTime"; timeI.value = entry.time || "";
  timeF.appendChild(timeI); content.appendChild(timeF);

  function syncVisibility() {
    planF.style.display = typeI.value === "plan" ? "block" : "none";
    labelF.style.display = typeI.value === "custom" ? "block" : "none";
    timeF.style.display = typeI.value === "rest" ? "none" : "block";
  }
  typeI.addEventListener("change", syncVisibility); syncVisibility();

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla");
  cancelBtn.addEventListener("click", () => openCalendarForm(dateStr));
  const saveBtn = el("button", "btn-primary", "Salva");
  saveBtn.addEventListener("click", () => {
    const newDate = /^\d{4}-\d{2}-\d{2}$/.test(dateI.value) ? dateI.value : "";
    if (!newDate) { toast("Scegli un giorno valido."); return; }
    if (typeI.value === "plan" && !planI.value) { toast("Crea prima una scheda di allenamento."); return; }
    const oldDate = dateStr;
    if (newDate !== oldDate) {
      if (entry.type === "plan" && entry.scheduled === true) {
        const schPlan = (state.weeklySchedule.days || {})[String(weekdayIndexFromIso(oldDate))] || "";
        if (entry.planId && entry.planId === schPlan) { state.weeklySchedule.skip[oldDate] = true; saveWeeklySchedule(); }
      }
      delete entry.scheduled; // moved by hand: the weekly schedule must not prune or recreate it
      state.calendar[oldDate] = (state.calendar[oldDate] || []).filter(e => e.id !== entry.id);
      if (!state.calendar[oldDate].length) delete state.calendar[oldDate];
      if (!Array.isArray(state.calendar[newDate])) state.calendar[newDate] = [];
      state.calendar[newDate].push(entry);
    }
    entry.type = typeI.value;
    entry.planId = typeI.value === "plan" ? planI.value : "";
    entry.label = typeI.value === "custom" ? labelI.value.trim() : "";
    entry.time = typeI.value === "rest" ? "" : (timeI.value || "");
    saveCalendar();
    renderCalendar();
    toast("Allenamento aggiornato.");
    openCalendarForm(newDate);
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn);
  content.appendChild(actions);
  openSheet();
}

/* =========================================================
   JOURNAL
   ========================================================= */
/* =========================================================
   JOURNAL PHOTOS — resized and compressed on the device, stored as
   JPEG data URLs inside the note. Max 3 per note; backups carry them.
   ========================================================= */
const MAX_NOTE_PHOTOS = 3;
function sanitizePhotos(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(p => p && typeof p === "object" && typeof p.dataUrl === "string" && /^data:image\//.test(p.dataUrl))
    .slice(0, MAX_NOTE_PHOTOS)
    .map(p => ({ id: p.id || uid("ph"), dataUrl: p.dataUrl, w: Number(p.w) || 0, h: Number(p.h) || 0 }));
}
function loadPhotoFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { try { URL.revokeObjectURL(url); } catch (e) {} resolve(img); };
    img.onerror = () => { try { URL.revokeObjectURL(url); } catch (e) {} reject(new Error("Immagine non valida")); };
    img.src = url;
  });
}
async function compressPhotoFile(file) {
  const img = await loadPhotoFile(file);
  const srcW = img.naturalWidth || img.width, srcH = img.naturalHeight || img.height;
  if (!srcW || !srcH) throw new Error("Immagine non valida");
  const draw = (w, h, quality) => {
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL("image/jpeg", quality);
  };
  const MAX_SIDE = 900, MAX_CHARS = 220 * 1024;
  const scale = Math.min(1, MAX_SIDE / Math.max(srcW, srcH));
  let w = Math.max(1, Math.round(srcW * scale)), h = Math.max(1, Math.round(srcH * scale));
  let quality = 0.72;
  let dataUrl = draw(w, h, quality);
  while (dataUrl.length > MAX_CHARS && quality > 0.42) { quality = Math.max(0.4, quality - 0.1); dataUrl = draw(w, h, quality); }
  if (dataUrl.length > MAX_CHARS && Math.max(w, h) > 640) {
    const s2 = 640 / Math.max(w, h);
    w = Math.max(1, Math.round(w * s2)); h = Math.max(1, Math.round(h * s2));
    dataUrl = draw(w, h, 0.62);
  }
  return { id: uid("ph"), dataUrl, w, h };
}
function openPhotoViewer(photos, photoId) {
  const list = sanitizePhotos(photos);
  if (!list.length) return;
  let idx = Math.max(0, list.findIndex(p => p.id === photoId));
  const content = $("#sheetContent");
  const render = () => {
    content.innerHTML = "";
    content.appendChild(el("h3", "", "Foto della nota"));
    const wrap = el("div", "photo-viewer");
    const img = document.createElement("img");
    img.src = list[idx].dataUrl;
    img.alt = "Foto " + (idx + 1) + " di " + list.length;
    wrap.appendChild(img);
    content.appendChild(wrap);
    if (list.length > 1) content.appendChild(el("div", "gen-hint photo-viewer-count", "Foto " + (idx + 1) + " di " + list.length));
    const actions = el("div", "sheet-actions");
    if (list.length > 1) {
      const prevBtn = el("button", "btn-secondary", "‹ Indietro"); prevBtn.type = "button";
      prevBtn.addEventListener("click", () => { idx = (idx - 1 + list.length) % list.length; render(); });
      const nextBtn = el("button", "btn-secondary", "Avanti ›"); nextBtn.type = "button";
      nextBtn.addEventListener("click", () => { idx = (idx + 1) % list.length; render(); });
      actions.appendChild(prevBtn); actions.appendChild(nextBtn);
    }
    const closeBtn = el("button", "btn-primary", "Chiudi"); closeBtn.type = "button"; closeBtn.addEventListener("click", closeSheet);
    actions.appendChild(closeBtn); content.appendChild(actions);
  };
  render();
  openSheet();
}

function parseOptNum(raw) {
  const s = String(raw === undefined || raw === null ? "" : raw).trim().replace(",", ".");
  if (s === "") return null;
  const n = parseFloat(s);
  return isNaN(n) ? NaN : n;
}
function clampOpt(v, min, max) {
  if (v === null || isNaN(v)) return v;
  return Math.min(max, Math.max(min, v));
}
function fmtNumIt(n) { return Number(n).toLocaleString("it-IT", { maximumFractionDigits: 1 }); }
function journalMetricPoints(metric) {
  const map = new Map();
  state.journal.slice()
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || (a.createdAt || 0) - (b.createdAt || 0))
    .forEach(n => {
      const v = n[metric];
      if (v === null || v === undefined || v === "") return;
      const num = Number(v);
      if (isNaN(num) || !n.date) return;
      map.set(n.date, { date: n.date, value: num });
    });
  return Array.from(map.values());
}
function buildJournalChart(title, unit, color, points, opts) {
  const wrap = el("div", "jchart");
  const last = points[points.length - 1];
  const head = el("div", "jchart-head");
  const unitTxt = unit ? (String(unit).startsWith("/") ? escapeHtml(unit) : " " + escapeHtml(unit)) : "";
  head.innerHTML = `<span class="jchart-title">${escapeHtml(title)}</span><span class="jchart-value">${last ? escapeHtml(fmtNumIt(last.value)) + unitTxt : "—"}</span>`;
  wrap.appendChild(head);
  if (!points.length) { wrap.appendChild(el("div", "jchart-empty", "Nessun dato")); return wrap; }
  const W = 260, H = 70, padX = 8, padY = 10;
  const fixedMin = opts && opts.min !== undefined, fixedMax = opts && opts.max !== undefined;
  let min = fixedMin ? opts.min : Math.min(...points.map(p => p.value));
  let max = fixedMax ? opts.max : Math.max(...points.map(p => p.value));
  if (max === min) { max += 1; if (!fixedMin) min = Math.max(0, min - 1); }
  const n = points.length;
  const xy = points.map((p, i) => {
    const x = n === 1 ? W / 2 : padX + (i * (W - 2 * padX)) / (n - 1);
    const y = H - padY - ((p.value - min) / (max - min)) * (H - 2 * padY);
    return [x, Math.max(padY, Math.min(H - padY, y))];
  });
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("class", "jchart-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", title + " nel tempo");
  if (n > 1) {
    const line = document.createElementNS(svgNS, "polyline");
    line.setAttribute("points", xy.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" "));
    line.setAttribute("fill", "none"); line.setAttribute("stroke", color); line.setAttribute("stroke-width", "2.5");
    line.setAttribute("stroke-linecap", "round"); line.setAttribute("stroke-linejoin", "round");
    svg.appendChild(line);
  }
  xy.forEach(([x, y]) => {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); c.setAttribute("r", "3"); c.setAttribute("fill", color);
    svg.appendChild(c);
  });
  wrap.appendChild(svg);
  const foot = el("div", "jchart-foot");
  foot.innerHTML = n === 1 ? `<span>${fmtDate(points[0].date)}</span>` : `<span>${fmtDate(points[0].date)}</span><span>${fmtDate(points[n - 1].date)}</span>`;
  wrap.appendChild(foot);
  return wrap;
}
let journalQuickDate = todayIso();
function findCheckinForDate(dateStr) {
  return state.journal.find(n => n.date === dateStr && (n.isCheckin || n.weight != null || n.sleep != null || n.pain != null || n.energy != null));
}
function applyJournalMetrics(dateStr, weight, sleep, pain, energy) {
  let note = findCheckinForDate(dateStr);
  if (!note) {
    note = { id: uid("note"), title: "Check-in", date: dateStr, body: "", createdAt: Date.now(), isCheckin: true };
    state.journal.push(note);
  }
  note.weight = weight; note.sleep = sleep; note.pain = pain; note.energy = energy;
  return note;
}
function renderJournalQuick() {
  const wrap = $("#journalQuick");
  if (!wrap) return;
  wrap.innerHTML = "";
  if (!journalQuickDate) journalQuickDate = todayIso();
  const existing = findCheckinForDate(journalQuickDate);
  const card = el("div", "jquick-card");
  card.appendChild(el("div", "jquick-title", "Check-in rapido"));
  const dateF = el("div", "field", '<label for="jqDate">Data</label>');
  const dateI = el("input"); dateI.type = "date"; dateI.id = "jqDate"; dateI.value = journalQuickDate;
  dateI.addEventListener("change", () => { journalQuickDate = dateI.value || todayIso(); renderJournal(); });
  dateF.appendChild(dateI); card.appendChild(dateF);
  const grid = el("div", "jquick-grid");
  const mk = (id, label, ph, min, max, step, val) => {
    const f = el("div", "field", `<label for="${id}">${label}</label>`);
    const inp = el("input"); inp.type = "number"; inp.id = id; inp.inputMode = "decimal"; inp.min = String(min); inp.max = String(max); inp.step = String(step);
    inp.placeholder = ph;
    if (val !== null && val !== undefined && val !== "") inp.value = val;
    f.appendChild(inp); grid.appendChild(f); return inp;
  };
  const wI = mk("jqWeight", "Peso (kg)", "es. 72,5", 20, 400, 0.1, existing ? existing.weight : null);
  const sI = mk("jqSleep", "Sonno (h)", "es. 7,5", 0, 24, 0.5, existing ? existing.sleep : null);
  const pI = mk("jqPain", "Dolore (0-10)", "0-10", 0, 10, 1, existing ? existing.pain : null);
  const eI = mk("jqEnergy", "Energia (1-5)", "1-5", 1, 5, 1, existing ? existing.energy : null);
  card.appendChild(grid);
  const saveBtn = el("button", "btn-primary", existing ? "Aggiorna check-in" : "Salva check-in");
  saveBtn.type = "button";
  saveBtn.addEventListener("click", () => {
    const d = dateI.value || todayIso();
    const weight = clampOpt(parseOptNum(wI.value), 20, 400);
    const sleep = clampOpt(parseOptNum(sI.value), 0, 24);
    const pain = clampOpt(parseOptNum(pI.value), 0, 10);
    const energy = clampOpt(parseOptNum(eI.value), 1, 5);
    if ([weight, sleep, pain, energy].some(v => v !== null && isNaN(v))) { toast("Controlla i valori: usa solo numeri."); return; }
    if (weight === null && sleep === null && pain === null && energy === null) { toast("Inserisci almeno un valore."); return; }
    journalQuickDate = d;
    applyJournalMetrics(d, weight, sleep, pain, energy);
    saveJournal(); renderJournal(); toast("Check-in salvato.");
  });
  const hint = el("div", "jquick-hint", existing ? "Check-in già salvato per questo giorno: modificalo e salva." : "Compila solo i campi che vuoi.");
  card.appendChild(saveBtn); card.appendChild(hint);
  wrap.appendChild(card);
}
function renderJournalCharts() {
  const wrap = $("#journalCharts");
  if (!wrap) return;
  wrap.innerHTML = "";
  const grid = el("div", "jchart-grid");
  grid.appendChild(buildJournalChart("Peso corporeo", "kg", chartColor(0), journalMetricPoints("weight"), null));
  grid.appendChild(buildJournalChart("Sonno", "h", chartColor(2), journalMetricPoints("sleep"), { min: 0 }));
  grid.appendChild(buildJournalChart("Dolore", "/10", chartColor(4), journalMetricPoints("pain"), { min: 0, max: 10 }));
  grid.appendChild(buildJournalChart("Energia", "/5", chartColor(1), journalMetricPoints("energy"), { min: 1, max: 5 }));
  wrap.appendChild(grid);
}
function renderJournal() {
  if (!journalQuickDate) journalQuickDate = todayIso();
  renderJournalQuick();
  renderJournalCharts();
  const list = $("#journalList"); list.innerHTML = "";
  const sorted = state.journal.slice().sort((a, b) => {
    const byDate = String(b.date || "").localeCompare(String(a.date || ""));
    if (byDate !== 0) return byDate;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  if (!sorted.length) { list.appendChild(el("div", "playlist-empty", "Nessuna nota. Scrivi la prima!")); return; }
  sorted.forEach(n => {
    const card = el("div", "note-card");
    const chips = [];
    if (n.weight !== null && n.weight !== undefined && n.weight !== "") chips.push("Peso " + escapeHtml(fmtNumIt(n.weight)) + " kg");
    if (n.sleep !== null && n.sleep !== undefined && n.sleep !== "") chips.push("Sonno " + escapeHtml(fmtNumIt(n.sleep)) + " h");
    if (n.pain !== null && n.pain !== undefined && n.pain !== "") chips.push("Dolore " + escapeHtml(fmtNumIt(n.pain)) + "/10");
    if (n.energy !== null && n.energy !== undefined && n.energy !== "") chips.push("Energia " + escapeHtml(fmtNumIt(n.energy)) + "/5");
    const metricsHtml = chips.length ? `<div class="n-metrics">${chips.join(" · ")}</div>` : "";
    card.innerHTML = `<div class="n-head"><div class="n-title">${escapeHtml(n.title || (n.isCheckin ? "Check-in" : "Senza titolo"))}</div><div class="n-date">${fmtDate(n.date)}</div></div>` +
      (n.body ? `<div class="n-body">${escapeHtml(n.body)}</div>` : "") + metricsHtml;
    const notePhotos = sanitizePhotos(n.photos);
    if (notePhotos.length) {
      const phWrap = el("div", "note-photos");
      notePhotos.forEach(p => {
        const im = document.createElement("img");
        im.src = p.dataUrl; im.alt = "Foto della nota " + (n.title || ""); im.loading = "lazy";
        im.addEventListener("click", () => openPhotoViewer(notePhotos, p.id));
        phWrap.appendChild(im);
      });
      card.appendChild(phWrap);
    }
    const actions = el("div", "n-actions");
    const editBtn = el("button", "", "Modifica"); editBtn.title = "Modifica nota"; editBtn.setAttribute("aria-label", "Modifica nota " + (n.title || ""));
    editBtn.addEventListener("click", () => openNoteForm(n.id));
    const delBtn = el("button", "", "Elimina"); delBtn.title = "Elimina nota"; delBtn.setAttribute("aria-label", "Elimina nota " + (n.title || ""));
    delBtn.addEventListener("click", () => { if (!confirm("Eliminare la nota?")) return; state.journal = state.journal.filter(x => x.id !== n.id); saveJournal(); renderJournal(); });
    actions.appendChild(editBtn); actions.appendChild(delBtn);
    card.appendChild(actions);
    list.appendChild(card);
  });
}
function openNoteForm(noteId) {
  const editing = !!noteId;
  const originalNote = editing ? state.journal.find(n => n.id === noteId) : null;
  const note = editing ? { ...originalNote } : { id: uid("note"), title: "", date: journalQuickDate || todayIso(), body: "", createdAt: Date.now() };
  let notePhotos = sanitizePhotos(note.photos);

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", editing ? "Modifica nota" : "Nuova nota"));

  const row1 = el("div", "field-row");
  const titleF = el("div", "field", "<label>Titolo</label>");
  const titleI = el("input"); titleI.type = "text"; titleI.value = note.title; titleF.appendChild(titleI);
  const dateF = el("div", "field", "<label>Data</label>");
  const dateI = el("input"); dateI.type = "date"; dateI.value = note.date; dateF.appendChild(dateI);
  row1.appendChild(titleF); row1.appendChild(dateF); content.appendChild(row1);

  const bodyF = el("div", "field", "<label>Nota</label>");
  const bodyI = el("textarea"); bodyI.value = note.body; bodyI.style.minHeight = "120px";
  bodyF.appendChild(bodyI); content.appendChild(bodyF);

  content.appendChild(el("div", "subblock-header", "<span>CHECK-IN (OPZIONALE)</span>"));
  const mkField = (label, val, ph, min, max, step) => {
    const f = el("div", "field", `<label>${label}</label>`);
    const inp = el("input"); inp.type = "number"; inp.inputMode = "decimal"; inp.min = String(min); inp.max = String(max); inp.step = String(step);
    inp.placeholder = ph;
    if (val !== null && val !== undefined && val !== "") inp.value = val;
    f.appendChild(inp); return { f, inp };
  };
  const mRow1 = el("div", "field-row");
  const weightFld = mkField("Peso (kg)", note.weight, "kg", 20, 400, 0.1);
  const sleepFld = mkField("Sonno (h)", note.sleep, "h", 0, 24, 0.5);
  mRow1.appendChild(weightFld.f); mRow1.appendChild(sleepFld.f); content.appendChild(mRow1);
  const mRow2 = el("div", "field-row");
  const painFld = mkField("Dolore (0-10)", note.pain, "0-10", 0, 10, 1);
  const energyFld = mkField("Energia (1-5)", note.energy, "1-5", 1, 5, 1);
  mRow2.appendChild(painFld.f); mRow2.appendChild(energyFld.f); content.appendChild(mRow2);

  content.appendChild(el("div", "subblock-header", "<span>FOTO (FACOLTATIVE)</span>"));
  const photoBlock = el("div", "photo-editor");
  const photosWrap = el("div", "photo-thumbs");
  const addPhotoBtn = el("button", "btn-add photo-add-btn", "+ Aggiungi foto"); addPhotoBtn.type = "button";
  const photoInput = document.createElement("input"); photoInput.type = "file"; photoInput.accept = "image/*"; photoInput.multiple = true; photoInput.style.display = "none";
  photoBlock.appendChild(photosWrap); photoBlock.appendChild(addPhotoBtn); photoBlock.appendChild(photoInput);
  photoBlock.appendChild(el("div", "gen-hint", "Fino a 3 foto per nota. Le foto vengono ridimensionate e compresse sul telefono per restare leggere."));
  content.appendChild(photoBlock);
  const renderPhotoEditor = () => {
    photosWrap.innerHTML = "";
    notePhotos.forEach(p => {
      const thumb = el("div", "photo-thumb");
      const im = document.createElement("img"); im.src = p.dataUrl; im.alt = "Foto della nota";
      const rm = el("button", "photo-remove", "✕"); rm.type = "button"; rm.setAttribute("aria-label", "Rimuovi foto");
      rm.addEventListener("click", () => { notePhotos = notePhotos.filter(x => x.id !== p.id); renderPhotoEditor(); });
      thumb.appendChild(im); thumb.appendChild(rm); photosWrap.appendChild(thumb);
    });
    addPhotoBtn.disabled = notePhotos.length >= MAX_NOTE_PHOTOS;
    addPhotoBtn.textContent = notePhotos.length >= MAX_NOTE_PHOTOS ? "Limite di 3 foto raggiunto" : "+ Aggiungi foto";
  };
  renderPhotoEditor();
  addPhotoBtn.addEventListener("click", () => { photoInput.click(); });
  photoInput.addEventListener("change", async () => {
    const files = Array.from(photoInput.files || []);
    photoInput.value = "";
    if (!files.length) return;
    let failed = 0;
    for (const f of files) {
      if (notePhotos.length >= MAX_NOTE_PHOTOS) { toast("Puoi aggiungere al massimo 3 foto per nota."); break; }
      try { const ph = await compressPhotoFile(f); notePhotos.push(ph); renderPhotoEditor(); }
      catch (e) { failed++; }
    }
    renderPhotoEditor();
    if (failed) toast(failed === 1 ? "Una foto non è stata letta." : "Alcune foto non sono state lette.");
  });

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.addEventListener("click", closeSheet);
  const saveBtn = el("button", "btn-primary", "Salva");
  saveBtn.addEventListener("click", () => {
    const weight = clampOpt(parseOptNum(weightFld.inp.value), 20, 400);
    const sleep = clampOpt(parseOptNum(sleepFld.inp.value), 0, 24);
    const pain = clampOpt(parseOptNum(painFld.inp.value), 0, 10);
    const energy = clampOpt(parseOptNum(energyFld.inp.value), 1, 5);
    if ([weight, sleep, pain, energy].some(v => v !== null && isNaN(v))) { toast("Controlla i valori: usa solo numeri."); return; }
    const hasMetrics = weight !== null || sleep !== null || pain !== null || energy !== null;
    note.title = titleI.value.trim() || (hasMetrics ? "Check-in" : "Senza titolo");
    note.date = dateI.value || todayIso();
    note.body = bodyI.value.trim();
    note.weight = weight; note.sleep = sleep; note.pain = pain; note.energy = energy;
    if (hasMetrics) note.isCheckin = true;
    if (notePhotos.length) note.photos = sanitizePhotos(notePhotos); else delete note.photos;
    const noteIdx = editing ? state.journal.findIndex(n => n.id === noteId) : -1;
    if (editing) state.journal[noteIdx] = note; else state.journal.push(note);
    if (!saveJournal()) {
      if (editing) state.journal[noteIdx] = originalNote; else state.journal.pop();
      toast("Spazio esaurito nel browser: elimina qualche foto o nota vecchia e riprova.", 3800);
      return;
    }
    renderJournal(); closeSheet(); toast("Nota salvata.");
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn); content.appendChild(actions);
  openSheet();
}

/* =========================================================
   TECH NOTES — like the journal, but manually reorderable and
   searchable by title. New notes go to the top of the list.
   ========================================================= */
let techNotesQuery = "";
function commitTechNoteOrder() {
  const list = $("#techNotesList");
  if (!list) return;
  const ordered = [];
  list.querySelectorAll(":scope > .note-card").forEach(card => {
    const note = state.techNotes.find(n => n.id === card.dataset.noteId);
    if (note && !ordered.includes(note)) ordered.push(note);
  });
  state.techNotes.forEach(n => { if (!ordered.includes(n)) ordered.push(n); });
  state.techNotes = ordered;
  saveTechNotes();
  renderTechNotes();
}
function renderTechNotes() {
  const list = $("#techNotesList"); list.innerHTML = "";
  const q = techNotesQuery.trim().toLowerCase();
  const filtered = q ? state.techNotes.filter(n => n.title.toLowerCase().includes(q)) : state.techNotes;
  if (!filtered.length) {
    list.appendChild(el("div", "playlist-empty", q ? "Nessuna nota tecnica trovata." : "Nessuna nota tecnica. Scrivi la prima!"));
    return;
  }
  filtered.forEach(n => {
    const card = el("div", "note-card");
    card.dataset.noteId = n.id;
    card.innerHTML = `<div class="n-head"><div class="n-title">${escapeHtml(n.title)}</div><div class="n-date">${fmtDate(n.date)}</div></div><div class="n-body">${escapeHtml(n.body)}</div>`;
    const actions = el("div", "n-actions");
    if (!q) {
      const handle = makeDragHandle("Trascina per spostare la nota " + n.title);
      actions.appendChild(handle);
      wireDragSort(handle, card, {
        axis: "y",
        onMove: (slot, x, y) => sortMoveAlong(slot, list, ":scope > .note-card", "y", y),
        onCommit: commitTechNoteOrder,
        onNudge: (dir) => nudgeItemInList(card, list.querySelectorAll(":scope > .note-card"), dir, commitTechNoteOrder)
      });
    }
    const editBtn = el("button", "", "Modifica"); editBtn.addEventListener("click", () => openTechNoteForm(n.id));
    const delBtn = el("button", "", "Elimina");
    delBtn.addEventListener("click", () => { if (!confirm("Eliminare la nota tecnica?")) return; state.techNotes = state.techNotes.filter(x => x.id !== n.id); saveTechNotes(); renderTechNotes(); });
    actions.appendChild(editBtn); actions.appendChild(delBtn);
    card.appendChild(actions);
    list.appendChild(card);
  });
}
function openTechNoteForm(noteId) {
  const editing = !!noteId;
  const note = editing ? { ...state.techNotes.find(n => n.id === noteId) } : { id: uid("tnote"), title: "", date: todayIso(), body: "" };

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", editing ? "Modifica nota tecnica" : "Nuova nota tecnica"));

  const row1b = el("div", "field-row");
  const titleF2 = el("div", "field", "<label>Titolo</label>");
  const titleI2 = el("input"); titleI2.type = "text"; titleI2.value = note.title; titleF2.appendChild(titleI2);
  const dateF2 = el("div", "field", "<label>Data</label>");
  const dateI2 = el("input"); dateI2.type = "date"; dateI2.value = note.date; dateF2.appendChild(dateI2);
  row1b.appendChild(titleF2); row1b.appendChild(dateF2); content.appendChild(row1b);

  const bodyF2 = el("div", "field", "<label>Nota</label>");
  const bodyI2 = el("textarea"); bodyI2.value = note.body; bodyI2.style.minHeight = "120px";
  bodyF2.appendChild(bodyI2); content.appendChild(bodyF2);

  const actions2 = el("div", "sheet-actions");
  const cancelBtn2 = el("button", "btn-secondary", "Annulla"); cancelBtn2.addEventListener("click", closeSheet);
  const saveBtn2 = el("button", "btn-primary", "Salva");
  saveBtn2.addEventListener("click", () => {
    note.title = titleI2.value.trim() || "Senza titolo";
    note.date = dateI2.value || todayIso();
    note.body = bodyI2.value.trim();
    if (editing) { state.techNotes[state.techNotes.findIndex(n => n.id === noteId)] = note; }
    else { state.techNotes.unshift(note); }
    saveTechNotes(); renderTechNotes(); closeSheet(); toast("Nota tecnica salvata.");
  });
  actions2.appendChild(cancelBtn2); actions2.appendChild(saveBtn2); content.appendChild(actions2);
  openSheet();
}

/* =========================================================
   MASSIMALI (personal records) — pill filter chips, recent-entries
   list per exercise, and a hand-rolled scrollable SVG line chart
   (no external chart library, so it still works fully offline).
   ========================================================= */
const MAXLIFT_COLORS_FALLBACK = 8;
function colorForExercise(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return chartColor(hash % MAXLIFT_COLORS_FALLBACK);
}

let selectedMaxLiftExercise = "Tutti";
let maxLiftShowAll = false;
let expandedMaxLiftId = null;
let maxLiftReorderMode = false;

function renderMaxLifts() {
  renderMaxLiftChips();
  renderMaxLiftContent();
}

function commitMaxLiftOrder() {
  const row = $("#maxLiftChipRow");
  if (!row) return;
  const names = Array.from(row.querySelectorAll(".reorder-chip")).map(c => c.dataset.liftName).filter(Boolean);
  if (!names.length) return;
  const shown = new Set(names);
  state.maxLiftOrder = names.concat(state.maxLiftOrder.filter(n => !shown.has(n)));
  saveMaxLiftOrder();
  renderMaxLiftChips();
}
function renderMaxLiftChips() {
  const row = $("#maxLiftChipRow");
  row.innerHTML = "";
  const allChip = el("button", "chip" + (selectedMaxLiftExercise === "Tutti" ? " active" : ""), "Tutti");
  allChip.addEventListener("click", () => { if (maxLiftReorderMode) return; selectedMaxLiftExercise = "Tutti"; maxLiftShowAll = false; expandedMaxLiftId = null; renderMaxLifts(); });
  row.appendChild(allChip);
  state.maxLiftOrder.forEach((name) => {
    if (!state.maxLifts.some(e => e.exercise === name)) return; // hide exercises with no entries left
    if (maxLiftReorderMode) {
      const chip = el("div", "chip reorder-chip" + (selectedMaxLiftExercise === name ? " active" : ""));
      chip.dataset.liftName = name;
      const handle = makeDragHandle("Trascina per spostare " + name, "chip-handle");
      chip.appendChild(handle);
      chip.appendChild(el("span", "chip-label", escapeHtml(name)));
      wireDragSort(handle, chip, {
        axis: "x",
        onMove: (slot, x) => sortMoveAlong(slot, row, ".reorder-chip", "x", x),
        onCommit: commitMaxLiftOrder,
        onNudge: (dir) => nudgeItemInList(chip, row.querySelectorAll(".reorder-chip"), dir, commitMaxLiftOrder)
      });
      row.appendChild(chip);
      return;
    }
    const chip = el("button", "chip" + (selectedMaxLiftExercise === name ? " active" : ""));
    chip.appendChild(document.createTextNode(name));
    chip.addEventListener("click", () => { selectedMaxLiftExercise = name; maxLiftShowAll = false; expandedMaxLiftId = null; renderMaxLifts(); });
    row.appendChild(chip);
  });
}

function renderMaxLiftContent() {
  const wrap = $("#maxLiftContent");
  wrap.innerHTML = "";
  if (selectedMaxLiftExercise === "Tutti") {
    wrap.appendChild(buildCombinedChart());
    return;
  }
  const entries = state.maxLifts.filter(e => e.exercise === selectedMaxLiftExercise)
    .sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));
  if (!entries.length) {
    wrap.appendChild(el("div", "playlist-empty", "Nessun massimale registrato per questo esercizio."));
    return;
  }
  const visible = maxLiftShowAll ? entries : entries.slice(0, 4);
  visible.forEach(entry => wrap.appendChild(buildPrEntryCard(entry)));
  if (entries.length > 4) {
    const link = el("div", "pr-see-more", maxLiftShowAll ? "Vedi di meno ▲" : `Vedi di più (${entries.length - 4}) ▼`);
    link.addEventListener("click", () => { maxLiftShowAll = !maxLiftShowAll; renderMaxLiftContent(); });
    wrap.appendChild(link);
  }
  wrap.appendChild(buildExerciseChart(selectedMaxLiftExercise, entries));
}

function buildPrEntryCard(entry) {
  const card = el("div", "pr-entry" + (expandedMaxLiftId === entry.id ? " expanded" : ""));
  const head = el("div", "pr-entry-head");
  head.innerHTML = `<span class="pr-entry-date">${fmtDate(entry.date)}</span><span class="pr-entry-value">${entry.value}${entry.unit ? (" " + escapeHtml(entry.unit)) : ""}</span>`;
  head.addEventListener("click", () => { if (!entry.note) return; expandedMaxLiftId = expandedMaxLiftId === entry.id ? null : entry.id; renderMaxLiftContent(); });
  card.appendChild(head);
  if (entry.note) card.appendChild(el("div", "pr-entry-note", escapeHtml(entry.note)));
  const actions = el("div", "n-actions");
  const editBtn = el("button", "", "Modifica"); editBtn.addEventListener("click", () => openMaxLiftForm(entry.id));
  const delBtn = el("button", "", "Elimina");
  delBtn.addEventListener("click", () => {
    if (!confirm("Eliminare questo massimale?")) return;
    state.maxLifts = state.maxLifts.filter(x => x.id !== entry.id);
    saveMaxLifts(); renderMaxLifts();
  });
  actions.appendChild(editBtn); actions.appendChild(delBtn);
  card.appendChild(actions);
  return card;
}

function buildExerciseChart(name, entriesDesc) {
  const points = entriesDesc.slice().sort((a, b) => a.date.localeCompare(b.date));
  return buildLineChartSVG([{ name, color: colorForExercise(name), points }], false);
}
function buildCombinedChart() {
  const names = state.maxLiftOrder.filter(n => state.maxLifts.some(e => e.exercise === n));
  if (!names.length) return el("div", "playlist-empty", "Nessun massimale registrato ancora.");
  const series = names.map(n => ({
    name: n, color: colorForExercise(n),
    points: state.maxLifts.filter(e => e.exercise === n).sort((a, b) => a.date.localeCompare(b.date))
  }));
  return buildLineChartSVG(series, true);
}

function buildLineChartSVG(series, showLegend) {
  const wrap = el("div");
  if (showLegend) {
    const legend = el("div", "chart-legend");
    series.forEach(s => legend.appendChild(el("span", "", `<span class="dot" style="background:${s.color}"></span>${escapeHtml(s.name)}`)));
    wrap.appendChild(legend);
  }

  const allDates = [];
  series.forEach(s => s.points.forEach(p => { if (!allDates.includes(p.date)) allDates.push(p.date); }));
  allDates.sort();
  if (!allDates.length) { wrap.appendChild(el("div", "playlist-empty", "Nessun dato da mostrare ancora.")); return wrap; }

  const pointSpacing = 56, paddingX = 20, chartHeight = 180, paddingYTop = 14, paddingYBottom = 22;
  const width = Math.max(240, paddingX * 2 + (allDates.length - 1) * pointSpacing);

  let allValues = [];
  series.forEach(s => s.points.forEach(p => allValues.push(p.value)));
  let minV = Math.min(...allValues), maxV = Math.max(...allValues);
  if (minV === maxV) { minV -= 1; maxV += 1; }
  const rangePad = (maxV - minV) * 0.12;
  minV -= rangePad; maxV += rangePad;

  const xFor = (idx) => paddingX + idx * pointSpacing;
  const yFor = (v) => paddingYTop + (chartHeight - paddingYTop - paddingYBottom) * (1 - (v - minV) / (maxV - minV));

  let svgInner = "";
  // faint horizontal gridlines
  for (let i = 0; i <= 4; i++) {
    const gy = paddingYTop + (chartHeight - paddingYTop - paddingYBottom) * (i / 4);
    svgInner += `<line x1="0" y1="${gy}" x2="${width}" y2="${gy}" class="chart-gridline" stroke-width="1"/>`;
  }
  series.forEach(s => {
    const pts = s.points.map(p => `${xFor(allDates.indexOf(p.date))},${yFor(p.value)}`).join(" ");
    svgInner += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.points.forEach(p => { svgInner += `<circle cx="${xFor(allDates.indexOf(p.date))}" cy="${yFor(p.value)}" r="4" fill="${s.color}"/>`; });
  });
  allDates.forEach((d, idx) => {
    const short = d.slice(5).split("-").reverse().join("/");
    svgInner += `<text x="${xFor(idx)}" y="${chartHeight - 4}" font-size="9" class="chart-axis-text" text-anchor="middle">${short}</text>`;
  });

  const chartWrap = el("div", "chart-wrap");
  const yaxis = el("div", "chart-yaxis");
  for (let i = 4; i >= 0; i--) {
    const v = minV + (maxV - minV) * (i / 4);
    yaxis.appendChild(el("div", "", Math.round(v).toString()));
  }
  chartWrap.appendChild(yaxis);
  const scrollDiv = el("div", "chart-scroll");
  scrollDiv.innerHTML = `<svg width="${width}" height="${chartHeight}" viewBox="0 0 ${width} ${chartHeight}">${svgInner}</svg>`;
  chartWrap.appendChild(scrollDiv);
  wrap.appendChild(chartWrap);

  // Start scrolled to the most recent entries (right edge), like the rest of the app.
  requestAnimationFrame(() => { scrollDiv.scrollLeft = scrollDiv.scrollWidth; });

  return wrap;
}

/* =========================================================
   EXERCISE PROGRESS — one page per exercise, built from the finished
   sessions: last time, personal records, chart and the sessions that
   include the exercise. During the workout a toast fires when a logged
   set beats the previous best, even without a saved max lift.
   ========================================================= */
function safeVideoUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  try {
    const u = new URL(s);
    return (u.protocol === "http:" || u.protocol === "https:") ? u.href : "";
  } catch (e) { return ""; }
}
function exerciseKindFromText(repsText, name) {
  const r = String(repsText || "").toLowerCase();
  if (r.includes("min")) return "min";
  if (r.includes("sec") || r.includes("second") || /hold|tenuta|isometr|\d\s*s\b/.test(r)) return "s";
  if (/vertical|handstand|hold|tenut|static|isometr|plank|lever|flag|\bsit\b/i.test(String(name || ""))) return "s";
  return "rep";
}
function exerciseRecordKind(ex) {
  const k = exerciseKindFromText(ex && ex.reps, ex && ex.name);
  return (k === "rep" || k === "s") ? k : "";
}
/* Numeric value of a logged set, only when it fits the exercise kind. */
function setValueForKind(raw, kind) {
  const s = normalizeSetLog(raw);
  const v = parseLoggedNumber(s.reps);
  if (v === null || v <= 0) return null;
  const txt = String(s.reps || "").replace(",", ".");
  if (kind === "s") return /min/i.test(txt) ? null : v;
  if (kind === "rep") return /(s\b|sec|min)/i.test(txt) && !/rip/i.test(txt) ? null : v;
  return null;
}
function bestSetForExercise(name, kind) {
  const key = exerciseHistoryKey(name);
  if (!key || !kind) return null;
  let best = null;
  const considerSets = (sets, date) => {
    (sets || []).forEach(raw => {
      const v = setValueForKind(raw, kind);
      if (v !== null && (!best || v > best.value)) best = { value: v, date: date || "" };
    });
  };
  (state.sessions || []).forEach(s => (s.exercises || []).forEach(ex => {
    if (ex && ex.type !== "circuit" && exerciseHistoryKey(ex.name) === key) considerSets(ex.sets, s.date);
  }));
  const rec = state.exerciseHistory && state.exerciseHistory[key];
  if (rec && Array.isArray(rec.sets)) considerSets(rec.sets, rec.date);
  return best;
}
/* Best value before the current set: finished sessions plus the sets already
   logged in this session for the same exercise. */
function exerciseRecordBefore(ex, currentLogs) {
  const kind = exerciseRecordKind(ex);
  if (!kind) return null;
  const hist = bestSetForExercise(ex.name, kind);
  let best = hist ? hist.value : 0;
  (currentLogs || []).forEach(raw => {
    const v = setValueForKind(raw, kind);
    if (v !== null && v > best) best = v;
  });
  return best > 0 ? { kind, value: best } : null;
}
function checkExerciseRecordAfterSet(ex, setLog, recBefore) {
  if (!ex || ex.type === "circuit") return false;
  const kind = exerciseRecordKind(ex);
  if (!kind || !recBefore || recBefore.kind !== kind) return false;
  const logged = setValueForKind(setLog, kind);
  if (logged === null || !(logged > recBefore.value)) return false;
  toast("Nuovo record personale: " + ex.name + " " + fmtNumIt(logged) + (kind === "s" ? "s" : " rip.") + " (prima " + fmtNumIt(recBefore.value) + ").", 3400);
  return true;
}
function exerciseProgressData(name) {
  const key = exerciseHistoryKey(name);
  const entries = [];
  if (key) {
    (state.sessions || []).forEach(s => {
      if (!s) return;
      (s.exercises || []).forEach(ex => {
        if (!ex || ex.type === "circuit" || exerciseHistoryKey(ex.name) !== key) return;
        entries.push({ session: s, ex, sets: Array.isArray(ex.sets) ? ex.sets.map(normalizeSetLog) : [], date: s.date || "", time: sessionTime(s) });
      });
    });
  }
  entries.sort((a, b) => String(a.date).localeCompare(String(b.date)) || (a.time - b.time));
  const lastEntry = entries[entries.length - 1] || null;
  const kind = exerciseRecordKind({ reps: lastEntry ? lastEntry.ex.reps : "", name });
  const points = [];
  let best = null, loadBest = null, totalSets = 0;
  entries.forEach(e => {
    let sessionBest = null;
    e.sets.forEach(raw => {
      totalSets++;
      const v = kind ? setValueForKind(raw, kind) : null;
      if (v !== null) {
        if (sessionBest === null || v > sessionBest) sessionBest = v;
        if (!best || v > best.value) best = { value: v, date: e.date };
      }
      const kg = parseLoggedNumber(raw.loadKg);
      if (kg !== null && kg > 0 && (!loadBest || kg > loadBest.value)) loadBest = { value: kg, date: e.date };
    });
    e.best = sessionBest;
    if (sessionBest !== null) points.push({ date: e.date, value: sessionBest });
  });
  const hist = key && state.exerciseHistory ? state.exerciseHistory[key] : null;
  const lifts = (state.maxLifts || []).filter(e => e && key && exerciseHistoryKey(e.exercise) === key)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || (b.createdAt || 0) - (a.createdAt || 0));
  return { entries, kind, points, best, loadBest, last: lastEntry, totalSets, lastHistory: hist && Array.isArray(hist.sets) && hist.sets.length ? hist : null, lifts };
}
function openExerciseProgress(name) {
  const data = exerciseProgressData(name);
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", escapeHtml(name || "Esercizio")));
  content.appendChild(el("div", "gen-hint", "Progressi per esercizio, calcolati dalle sessioni concluse e dai massimali salvati."));
  const grid = el("div", "summary-grid");
  const addStat = (label, value, sub) => {
    const cell = el("div", "summary-stat");
    cell.innerHTML = `<span class="summary-stat-label">${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong>${sub ? `<span class="summary-stat-sub">${escapeHtml(sub)}</span>` : ""}`;
    grid.appendChild(cell);
  };
  const unitTxt = data.kind === "s" ? "s" : " rip.";
  const setsPreview = (sets, repsText) => {
    const txt = formatSetsSummary(sets || [], { reps: repsText || "", name });
    return txt.length > 34 ? txt.slice(0, 33) + "…" : txt;
  };
  if (data.last) addStat("Ultima volta", fmtDate(data.last.date), setsPreview(data.last.sets, data.last.ex.reps));
  else if (data.lastHistory) addStat("Ultima volta", fmtDate(data.lastHistory.date), setsPreview(data.lastHistory.sets, ""));
  else addStat("Ultima volta", "—", "nessuna sessione");
  addStat("Record", data.best ? fmtNumIt(data.best.value) + unitTxt : "—", data.best ? fmtDate(data.best.date) : "da registrare");
  addStat("Sessioni", data.entries.length, data.totalSets + " serie in totale");
  content.appendChild(grid);

  if (data.points.length) {
    content.appendChild(el("div", "session-section-title", "Andamento del miglior set"));
    if (data.points.length === 1) {
      content.appendChild(el("div", "gen-hint ex-progress-one", "Un solo dato (" + fmtNumIt(data.points[0].value) + unitTxt + " il " + fmtDate(data.points[0].date) + "): il grafico compare dopo la prossima sessione con questo esercizio."));
    } else {
      const chartWrap = el("div", "ex-progress-chart");
      chartWrap.appendChild(buildLineChartSVG([{ name: name || "Esercizio", color: colorForExercise(name || "Esercizio"), points: data.points }], false));
      content.appendChild(chartWrap);
    }
  }

  const recRows = [];
  if (data.best) recRows.push(["Record " + (data.kind === "s" ? "di tenuta" : "di ripetizioni"), fmtNumIt(data.best.value) + unitTxt, fmtDate(data.best.date)]);
  if (data.loadBest) recRows.push(["Carico massimo", fmtNumIt(data.loadBest.value) + " kg", fmtDate(data.loadBest.date)]);
  if (data.lifts && data.lifts.length) {
    const l = data.lifts[0];
    recRows.push(["Massimale salvato", String(l.value) + (l.unit ? " " + l.unit : ""), fmtDate(l.date)]);
  }
  if (recRows.length) {
    content.appendChild(el("div", "session-section-title", "Record personali"));
    const recWrap = el("div", "ex-records");
    recRows.forEach(([label, value, date]) => {
      const row = el("div", "ex-record-row");
      row.innerHTML = `<span class="ex-record-label">${escapeHtml(label)}</span><strong class="ex-record-value">${escapeHtml(value)}</strong><span class="ex-record-date">${escapeHtml(date)}</span>`;
      recWrap.appendChild(row);
    });
    content.appendChild(recWrap);
  }

  content.appendChild(el("div", "session-section-title", "Sessioni con questo esercizio"));
  const list = el("div", "ex-progress-sessions");
  if (!data.entries.length) {
    list.appendChild(el("div", "gen-hint", "Nessuna sessione conclusa con questo esercizio. Concludi un allenamento per vedere qui record, grafico e sessioni collegate."));
  } else {
    data.entries.slice().reverse().slice(0, 15).forEach(e => {
      const row = el("button", "history-row"); row.type = "button";
      const setsTxt = setsPreview(e.sets, e.ex.reps);
      row.innerHTML = `<div class="history-main"><div class="history-title">${escapeHtml(e.session.planTitle || "Scheda")}</div><div class="history-date">${escapeHtml(sessionDateLabel(e.session))}</div><div class="history-meta">${escapeHtml(e.sets.length + " serie · " + setsTxt)}</div></div><span class="history-chev" aria-hidden="true">›</span>`;
      row.addEventListener("click", () => openSessionDetail(e.session));
      list.appendChild(row);
    });
  }
  content.appendChild(list);

  const actions = el("div", "sheet-actions");
  const closeBtn = el("button", "btn-primary", "Chiudi"); closeBtn.type = "button"; closeBtn.addEventListener("click", closeSheet);
  actions.appendChild(closeBtn); content.appendChild(actions);
  openSheet();
}
function renderExerciseProgressList() {
  const wrap = $("#historyExerciseList");
  if (!wrap) return;
  wrap.innerHTML = "";
  const map = new Map();
  (state.sessions || []).forEach(s => (s && s.exercises || []).forEach(ex => {
    if (!ex || ex.type === "circuit" || !ex.name) return;
    const key = exerciseHistoryKey(ex.name);
    if (!key) return;
    let cur = map.get(key);
    if (!cur) { cur = { name: String(ex.name).trim(), count: 0, lastDate: "" }; map.set(key, cur); }
    cur.count++;
    if (s.date && s.date > cur.lastDate) cur.lastDate = s.date;
  }));
  Object.keys(state.exerciseHistory || {}).forEach(k => {
    const r = state.exerciseHistory[k];
    if (!r || !r.name) return;
    const key = exerciseHistoryKey(r.name);
    if (!key) return;
    let cur = map.get(key);
    if (!cur) { cur = { name: String(r.name).trim(), count: 0, lastDate: r.date || "" }; map.set(key, cur); }
    else if (r.date && r.date > cur.lastDate) cur.lastDate = r.date;
  });
  const items = Array.from(map.values()).sort((a, b) => String(b.lastDate).localeCompare(String(a.lastDate)) || a.name.localeCompare(b.name, "it"));
  if (!items.length) {
    wrap.appendChild(el("div", "playlist-empty", "Nessun esercizio registrato. Concludi una sessione per vedere qui i progressi per esercizio."));
    return;
  }
  items.forEach(it => {
    const row = el("button", "history-row"); row.type = "button";
    const sub = (it.count ? it.count + (it.count === 1 ? " sessione" : " sessioni") : "nessuna sessione conclusa") + (it.lastDate ? " · ultima " + fmtDate(it.lastDate) : "");
    row.innerHTML = `<div class="history-main"><div class="history-title">${escapeHtml(it.name)}</div><div class="history-meta">${escapeHtml(sub)}</div></div><span class="history-chev" aria-hidden="true">›</span>`;
    row.addEventListener("click", () => openExerciseProgress(it.name));
    wrap.appendChild(row);
  });
}

/* Personal record suggestion: when a logged set beats an existing max lift
   for the same exercise (same kind of value), offer to update it. */
const prPromptDeclined = new Set();
function maxLiftUnitKind(entry) {
  const u = String(entry && entry.unit || "").toLowerCase();
  if (!u) return "";
  if (u.includes("kg")) return "kg";
  if (u.includes("min")) return "min";
  if (u.includes("sec") || /(^|[^a-z])s([^a-z]|$)/.test(u)) return "s";
  if (u.includes("rip") || u.includes("rep")) return "rep";
  return "";
}
function checkMaxLiftAfterSet(ex, setLog) {
  if (!ex || ex.type === "circuit") return false;
  const key = exerciseHistoryKey(ex.name);
  if (!key || prPromptDeclined.has(key)) return false;
  const logged = parseLoggedNumber(setLog && setLog.reps);
  if (logged === null || logged <= 0) return false;
  const entries = (state.maxLifts || []).filter(e => e && exerciseHistoryKey(e.exercise) === key && e.value !== "" && e.value !== null && !isNaN(Number(e.value)));
  if (!entries.length) return false;
  const best = entries.reduce((a, b) => Number(b.value) > Number(a.value) ? b : a);
  const exKind = exerciseValueUnit(ex) || "rep";
  const kind = maxLiftUnitKind(best);
  if (kind === "kg" || (kind && kind !== exKind)) return false;
  if (!(logged > Number(best.value))) return false;
  openMaxLiftPrompt(ex, logged, best);
  return true;
}
function openMaxLiftPrompt(ex, loggedValue, currentBest) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Nuovo record!"));
  const unitTxt = currentBest.unit ? " " + escapeHtml(currentBest.unit) : "";
  const card = el("div", "pr-prompt");
  card.innerHTML = `<div class="pr-prompt-big">${escapeHtml(String(loggedValue))}${unitTxt}</div>`
    + `<div class="pr-prompt-sub">${escapeHtml(ex.name)} · massimale attuale: ${escapeHtml(String(currentBest.value))}${unitTxt}</div>`
    + `<div class="pr-prompt-note">Questa serie supera il massimale salvato. Vuoi aggiornarlo?</div>`;
  content.appendChild(card);
  const actions = el("div", "sheet-actions");
  const noBtn = el("button", "btn-secondary", "Non ora");
  noBtn.addEventListener("click", () => { prPromptDeclined.add(exerciseHistoryKey(ex.name)); closeSheet(); });
  const yesBtn = el("button", "btn-primary", "Aggiorna massimale");
  yesBtn.addEventListener("click", () => {
    state.maxLifts.push({ id: uid("pr"), exercise: currentBest.exercise, date: todayIso(), value: loggedValue, unit: currentBest.unit || "", note: "", createdAt: Date.now() });
    if (!state.maxLiftOrder.includes(currentBest.exercise)) { state.maxLiftOrder.push(currentBest.exercise); saveMaxLiftOrder(); }
    saveMaxLifts();
    closeSheet();
    toast("Massimale aggiornato: " + currentBest.exercise + " " + loggedValue + (currentBest.unit ? " " + currentBest.unit : ""), 2800);
  });
  actions.appendChild(noBtn); actions.appendChild(yesBtn); content.appendChild(actions);
  openSheet();
}

function openMaxLiftForm(entryId) {
  const editing = !!entryId;
  const entry = editing
    ? { ...state.maxLifts.find(e => e.id === entryId) }
    : { id: uid("pr"), exercise: selectedMaxLiftExercise !== "Tutti" ? selectedMaxLiftExercise : "", date: todayIso(), value: "", unit: "", note: "", createdAt: Date.now() };

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", editing ? "Modifica massimale" : "Nuovo massimale"));

  const exF = el("div", "field", "<label>Esercizio</label>");
  const exI = el("input"); exI.type = "text"; exI.value = entry.exercise; exI.setAttribute("list", "maxLiftExercisePresets"); exI.placeholder = "Es. Push-up, Pull-up, HSPU...";
  const datalist = el("datalist"); datalist.id = "maxLiftExercisePresets";
  state.maxLiftOrder.forEach(n => { const o = document.createElement("option"); o.value = n; datalist.appendChild(o); });
  exF.appendChild(exI); exF.appendChild(datalist); content.appendChild(exF);

  const row1 = el("div", "field-row");
  const dateF = el("div", "field", "<label>Data</label>");
  const dateI = el("input"); dateI.type = "date"; dateI.value = entry.date; dateF.appendChild(dateI);
  const valF = el("div", "field", "<label>Ripetizioni / secondi</label>");
  const valI = el("input"); valI.type = "number"; valI.step = "any"; valI.value = entry.value;
  valF.appendChild(valI);
  row1.appendChild(dateF); row1.appendChild(valF); content.appendChild(row1);

  const unitF = el("div", "field", "<label>Unità (opzionale)</label>");
  const unitI = el("input"); unitI.type = "text"; unitI.value = entry.unit || ""; unitI.placeholder = "rip. / sec / kg";
  unitF.appendChild(unitI); content.appendChild(unitF);

  const noteF = el("div", "field", "<label>Note (max 300 caratteri)</label>");
  const noteI = el("textarea"); noteI.maxLength = 300; noteI.value = entry.note || ""; noteI.style.minHeight = "80px";
  noteF.appendChild(noteI); content.appendChild(noteF);

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.addEventListener("click", closeSheet);
  const saveBtn = el("button", "btn-primary", "Salva");
  saveBtn.addEventListener("click", () => {
    const exName = exI.value.trim();
    if (!exName) { toast("Inserisci il nome dell'esercizio."); return; }
    const val = parseFloat(valI.value);
    if (isNaN(val)) { toast("Inserisci un numero valido."); return; }
    entry.exercise = exName; entry.date = dateI.value || todayIso(); entry.value = val;
    entry.unit = unitI.value.trim(); entry.note = noteI.value.trim().slice(0, 300);
    if (editing) state.maxLifts[state.maxLifts.findIndex(e => e.id === entryId)] = entry; else state.maxLifts.push(entry);
    if (!state.maxLiftOrder.includes(exName)) { state.maxLiftOrder.push(exName); saveMaxLiftOrder(); }
    saveMaxLifts();
    selectedMaxLiftExercise = exName; maxLiftShowAll = false; expandedMaxLiftId = null;
    renderMaxLifts();
    closeSheet(); toast("Massimale salvato.");
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn); content.appendChild(actions);
  openSheet();
}

/* =========================================================
   DRAG TO REORDER — the ⠿ handle replaces the old arrow buttons.
   Pointer events cover touch, mouse and pen. When a drag starts the item
   leaves the list, floats above everything and follows the finger; a dashed
   placeholder marks the drop slot and moves live in the DOM. On release the
   item glides into the slot, then onCommit() reads the final order from the
   DOM. Arrow keys on a focused handle move the item by one step.
   ========================================================= */
let activeDrag = null;

function makeDragHandle(label, extraClass) {
  const h = el("button", "drag-handle" + (extraClass ? " " + extraClass : ""), "⠿");
  h.type = "button";
  h.title = "Trascina per spostare";
  h.setAttribute("aria-label", label || "Trascina per spostare");
  return h;
}

function findDragScrollBox(item, axis) {
  let node = item.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const cs = getComputedStyle(node);
    if (axis === "x") {
      if (/(auto|scroll)/.test(cs.overflowX) && node.scrollWidth > node.clientWidth + 1) return node;
    } else if (/(auto|scroll)/.test(cs.overflowY) && node.scrollHeight > node.clientHeight + 1) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

/* Moves `item` before the first node of `nodes` whose midpoint is past `pos`,
   or after the last node when `pos` is beyond all of them. */
function placeItemByPos(item, nodes, pos, axis, listEl) {
  const candidates = Array.from(nodes).filter(n => n && n !== item);
  let before = null;
  for (const n of candidates) {
    const r = n.getBoundingClientRect();
    const mid = axis === "x" ? r.left + r.width / 2 : r.top + r.height / 2;
    if (pos < mid) { before = n; break; }
  }
  if (before) {
    const parent = listEl || before.parentNode;
    if (!parent) return;
    if (item.parentNode === parent && item.nextElementSibling === before) return;
    parent.insertBefore(item, before);
  } else {
    const last = candidates[candidates.length - 1];
    const parent = listEl || (last && last.parentNode);
    if (!parent) return;
    if (item.parentNode === parent && item === parent.lastElementChild) return;
    parent.appendChild(item);
  }
}
function sortMoveAlong(item, root, itemSelector, axis, pos) {
  placeItemByPos(item, root.querySelectorAll(itemSelector), pos, axis, null);
}
function sortMoveWithin(item, listEl, itemSelector, axis, pos) {
  placeItemByPos(item, listEl.querySelectorAll(itemSelector), pos, axis, listEl);
}

function nudgeItemInList(item, nodes, dir, commit) {
  const arr = Array.from(nodes);
  const i = arr.indexOf(item);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= arr.length) return;
  const other = arr[j];
  if (!other || !other.parentNode) return;
  if (dir > 0) other.parentNode.insertBefore(item, other.nextSibling);
  else other.parentNode.insertBefore(item, other);
  commit();
}

function wireDragSort(handle, item, opts) {
  const axis = opts.axis === "x" ? "x" : "y";
  handle.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    if (activeDrag) return;
    ev.preventDefault();
    const pointerId = ev.pointerId;
    try { handle.setPointerCapture(pointerId); } catch (e) {}
    activeDrag = { item };
    const scrollBox = findDragScrollBox(item, axis);
    const startX = ev.clientX, startY = ev.clientY;
    let lastX = startX, lastY = startY;
    let started = false, finished = false, rafId = 0, dirty = false;
    let placeholder = null, startRect = null, savedCss = "", curDx = 0, curDy = 0;

    function lift() {
      startRect = item.getBoundingClientRect();
      const cs = getComputedStyle(item);
      savedCss = item.style.cssText;
      placeholder = el("div", "drag-placeholder");
      placeholder.style.width = startRect.width + "px";
      placeholder.style.height = startRect.height + "px";
      placeholder.style.marginTop = cs.marginTop;
      placeholder.style.marginBottom = cs.marginBottom;
      if (cs.borderRadius && cs.borderRadius !== "0px") placeholder.style.borderRadius = cs.borderRadius;
      item.parentNode.insertBefore(placeholder, item);
      document.body.appendChild(item);
      item.classList.add("drag-lifted");
      item.style.left = startRect.left + "px";
      item.style.top = startRect.top + "px";
      item.style.width = startRect.width + "px";
      item.style.height = startRect.height + "px";
      item.style.transform = "translate3d(0px, 0px, 0) scale(1.02)";
      handle.classList.add("active");
      document.body.classList.add("drag-sorting");
      rafId = requestAnimationFrame(tick);
    }
    function applyTransform() {
      if (!placeholder) return;
      const dx = lastX - startX, dy = lastY - startY;
      if (dx === curDx && dy === curDy) return;
      curDx = dx; curDy = dy;
      item.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.02)`;
    }
    function tick() {
      rafId = 0;
      if (finished || !activeDrag || activeDrag.item !== item) return;
      applyTransform();
      let scrolled = false;
      if (scrollBox) {
        const r = scrollBox.getBoundingClientRect();
        const EDGE = 72, MAX = 20;
        if (axis === "y") {
          if (lastY < r.top + EDGE && scrollBox.scrollTop > 0) {
            scrollBox.scrollTop -= Math.max(2, Math.ceil(MAX * (1 - Math.max(0, lastY - r.top) / EDGE)));
            scrolled = true;
          } else if (lastY > r.bottom - EDGE && scrollBox.scrollTop + scrollBox.clientHeight < scrollBox.scrollHeight - 1) {
            scrollBox.scrollTop += Math.max(2, Math.ceil(MAX * (1 - Math.max(0, r.bottom - lastY) / EDGE)));
            scrolled = true;
          }
        } else {
          if (lastX < r.left + EDGE && scrollBox.scrollLeft > 0) {
            scrollBox.scrollLeft -= Math.max(2, Math.ceil(MAX * (1 - Math.max(0, lastX - r.left) / EDGE)));
            scrolled = true;
          } else if (lastX > r.right - EDGE && scrollBox.scrollLeft + scrollBox.clientWidth < scrollBox.scrollWidth - 1) {
            scrollBox.scrollLeft += Math.max(2, Math.ceil(MAX * (1 - Math.max(0, r.right - lastX) / EDGE)));
            scrolled = true;
          }
        }
      }
      if (placeholder && (dirty || scrolled)) {
        dirty = false;
        opts.onMove(placeholder, lastX, lastY);
      }
      rafId = requestAnimationFrame(tick);
    }
    function onMoveEv(e) {
      if (e.pointerId !== pointerId) return;
      lastX = e.clientX; lastY = e.clientY;
      if (!started) {
        if (Math.abs(lastX - startX) < 5 && Math.abs(lastY - startY) < 5) return;
        started = true;
        lift();
      }
      dirty = true;
    }
    function restoreItem() {
      item.style.cssText = savedCss;
      item.classList.remove("drag-lifted");
      handle.classList.remove("active");
      document.body.classList.remove("drag-sorting");
      if (placeholder && placeholder.parentNode) placeholder.parentNode.replaceChild(item, placeholder);
      placeholder = null;
    }
    function finish(e) {
      if (e && e.pointerId !== undefined && e.pointerId !== pointerId) return;
      if (finished || !activeDrag || activeDrag.item !== item) return;
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onMoveEv, true);
      document.removeEventListener("pointerup", finish, true);
      document.removeEventListener("pointercancel", finish, true);
      try { handle.releasePointerCapture(pointerId); } catch (err) {}
      if (!started || !placeholder) {
        handle.classList.remove("active");
        document.body.classList.remove("drag-sorting");
        activeDrag = null;
        return;
      }
      applyTransform();
      if (dirty) { dirty = false; opts.onMove(placeholder, lastX, lastY); }
      const pr = placeholder.getBoundingClientRect();
      const targetDx = pr.left - startRect.left;
      const targetDy = pr.top - startRect.top;
      let completed = false;
      const complete = () => {
        if (completed) return;
        completed = true;
        restoreItem();
        activeDrag = null;
        opts.onCommit();
      };
      const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      if (reduceMotion) { complete(); return; }
      // Glide the floating item into its slot, then save the new order.
      try {
        const anim = item.animate([
          { transform: `translate3d(${curDx}px, ${curDy}px, 0) scale(1.02)` },
          { transform: `translate3d(${targetDx}px, ${targetDy}px, 0) scale(1)` }
        ], { duration: 180, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
        anim.onfinish = complete;
        anim.oncancel = complete;
        setTimeout(complete, 320);
      } catch (err) { complete(); }
    }
    // Listen on the document, not on the handle: the drag must keep following
    // the finger even when the pointer leaves the handle.
    document.addEventListener("pointermove", onMoveEv, true);
    document.addEventListener("pointerup", finish, true);
    document.addEventListener("pointercancel", finish, true);
  });
  handle.addEventListener("keydown", (ev) => {
    if (!opts.onNudge) return;
    const backKey = axis === "x" ? "ArrowLeft" : "ArrowUp";
    const fwdKey = axis === "x" ? "ArrowRight" : "ArrowDown";
    if (ev.key !== backKey && ev.key !== fwdKey) return;
    ev.preventDefault();
    opts.onNudge(ev.key === fwdKey ? 1 : -1);
  });
}

/* =========================================================
   AI WORKOUT BUILDER — the user describes a workout in words,
   copies a ready-made prompt for any AI, then pastes the JSON
   answer back: the app validates it and creates the plan in
   the right group.
   ========================================================= */
function getAiKnownGroups() {
  const out = [];
  orderedGroups().forEach(g => { if (g && !out.includes(g)) out.push(g); });
  state.plans.forEach(p => { if (p && p.group && !out.includes(p.group)) out.push(p.group); });
  return out;
}

function buildAiPlanPrompt(userText) {
  const existing = getAiKnownGroups();
  const groupList = existing.concat(PLAN_GROUP_PRESETS.filter(g => !existing.includes(g))).join(", ");
  return [
    "Sei un preparatore fisico esperto di calisthenics. Trasforma la richiesta qui sotto in UNA scheda di allenamento per l'app MyCalisthenicsApp.",
    "",
    "RICHIESTA DELL'UTENTE:",
    userText.trim(),
    "",
    "REGOLE:",
    "1. Rispondi SOLO con un oggetto JSON valido, senza testo prima o dopo e senza markdown.",
    "2. Se l'utente non indica serie, ripetizioni, recuperi, giri o durata, scegli tu valori sensati per un praticante di calisthenics e coerenti con l'obiettivo. Non lasciare campi vuoti.",
    "3. Organizza l'allenamento in fasi ordinate (per esempio Riscaldamento, Forza, Volume, Core, Defaticamento). Ogni fase ha un nome e un elenco di esercizi in ordine di esecuzione.",
    "4. Usa nomi di esercizi in italiano, chiari e specifici (per esempio \"Trazioni presa prona\", \"Piegamenti\", \"Verticale pancia al muro\").",
    "5. Tutti i tempi sono in secondi. sets = numero di serie. reps = testo libero (per esempio \"8-10 rip.\", \"20-30s\", \"max hold\", \"12 per lato\").",
    "6. restSeconds = recupero tra una serie e l'altra dello stesso esercizio. restAfter dell'esercizio = recupero dopo l'esercizio prima del prossimo (0 se è l'ultimo della fase). restAfter della fase = recupero prima della fase successiva (0 per l'ultima fase).",
    "7. note = consiglio tecnico breve, oppure stringa vuota.",
    "8. pattern è OBBLIGATORIO per ogni esercizio e per ogni circuito: indica sempre uno tra \"push\" (spinta), \"pull\" (tirata), \"skill\" (verticali, leve e tenute), \"legs\" (gambe), \"core\" (addome). Scegli il più adatto all'esercizio e non ometterlo mai.",
    "9. group = il gruppo più adatto. Preferisci uno dei gruppi già presenti nell'app: " + groupList + ". Se nessuno è adatto, proponi un nome breve in italiano.",
    "10. title = titolo breve della scheda. estimatedMinutes = durata totale stimata in minuti (numero intero).",
    "11. Se l'utente descrive un circuito, rappresentalo come esercizio con \"type\": \"circuit\", \"rounds\", \"restBetweenExercises\", \"restBetweenRounds\", \"restAfter\", \"pattern\", \"note\" e \"steps\" (ogni passo ha \"name\" e \"reps\").",
    "12. Se l'utente descrive una progressione per una skill, puoi aggiungere all'esercizio \"progression\": {\"steps\": [\"variante più facile\", \"...\", \"variante più difficile\"], \"current\": 0}. Altrimenti non aggiungerla.",
    "",
    "SCHEMA JSON DA RISPETTARE (nomi e tipi esatti):",
    "{",
    "  \"title\": \"Forza trazioni e piegamenti\",",
    "  \"group\": \"Braccia\",",
    "  \"estimatedMinutes\": 40,",
    "  \"phases\": [",
    "    {",
    "      \"name\": \"Riscaldamento\",",
    "      \"restAfter\": 60,",
    "      \"exercises\": [",
    "        { \"name\": \"Cerchi con le braccia\", \"sets\": 2, \"reps\": \"15 rip.\", \"restSeconds\": 30, \"restAfter\": 0, \"note\": \"\", \"pattern\": \"push\" }",
    "      ]",
    "    },",
    "    {",
    "      \"name\": \"Forza\",",
    "      \"restAfter\": 0,",
    "      \"exercises\": [",
    "        { \"name\": \"Trazioni presa prona\", \"sets\": 4, \"reps\": \"6-8 rip.\", \"restSeconds\": 120, \"restAfter\": 90, \"note\": \"Scendi in modo controllato\", \"pattern\": \"pull\" },",
    "        { \"type\": \"circuit\", \"name\": \"Circuito core\", \"rounds\": 3, \"restBetweenExercises\": 15, \"restBetweenRounds\": 60, \"restAfter\": 0, \"pattern\": \"core\", \"note\": \"\", \"steps\": [ { \"name\": \"Plank\", \"reps\": \"30s\" }, { \"name\": \"Mountain climber\", \"reps\": \"20 rip.\" } ] }",
    "      ]",
    "    }",
    "  ]",
    "}",
    "",
    "Scrivi la scheda in italiano e restituisci solo il JSON."
  ].join("\n");
}

function aiCleanText(v, max) {
  if (v === undefined || v === null) return "";
  const s = String(v).replace(/\s+/g, " ").trim();
  return max ? s.slice(0, max) : s;
}
function aiToInt(v, def, min, max) {
  const raw = String(v === undefined || v === null ? "" : v).replace(",", ".");
  let n = typeof v === "number" ? v : parseFloat(raw);
  if (!isFinite(n)) {
    const m = raw.match(/-?\d+(?:\.\d+)?/);
    n = m ? parseFloat(m[0]) : def;
  }
  if (!isFinite(n)) n = def;
  n = Math.round(n);
  if (n < min) n = min;
  if (n > max) n = max;
  return n;
}
function aiNormalizePattern(raw) {
  const p = aiCleanText(raw, 30).toLowerCase();
  const map = { push: "push", spinta: "push", pull: "pull", tirata: "pull", skill: "skill", legs: "legs", gambe: "legs", core: "core" };
  return map[p] || (PATTERN_OPTIONS.some(([k]) => k === p) ? p : "");
}
/* Last-resort pattern for AI-created exercises and circuits: the prompt asks
   for one every time, but if it is missing the app fills it itself from the
   built-in library, then from the exercise name, so no manual step is needed. */
function aiInferPattern(name, extraNames) {
  const tryOne = (raw) => {
    const text = String(raw || "").trim();
    if (!text) return "";
    const key = exerciseHistoryKey(text);
    if (key) {
      const tpl = EXERCISE_LIBRARY.find(x => exerciseHistoryKey(x.name) === key);
      if (tpl && PATTERN_LABELS[tpl.pattern]) return tpl.pattern;
    }
    const t = text.toLowerCase();
    if (/(plank|addom|core|hollow|crunch|sit[- ]?up|leg raise|alzate gambe|mountain climber|russian|obliqu|ab wheel|dragon flag)/.test(t)) return "core";
    if (/(squat|affond|lunge|gamb|polpacc|calf|pistol|salto|jump|bulgar|hip thrust|glute|step[- ]?up|sprint|corsa)/.test(t)) return "legs";
    if (/(vertical|handstand|lever|planche|l-?sit|tuck|equilibri|90°|90 gradi|elbow lever|human flag|tenuta|hold)/.test(t)) return "skill";
    if (/(trazion|pull|muscle|remator|row|curl|bicipit|australian|arrampicat)/.test(t)) return "pull";
    if (/(piegament|push|dip|panca|pike|hspu|spint|spalle|tricipit|parallele|sfondo|mobilit|cerchi)/.test(t)) return "push";
    return "";
  };
  const list = [name].concat(Array.isArray(extraNames) ? extraNames : []);
  for (const n of list) { const p = tryOne(n); if (p) return p; }
  return "";
}
/* Saved plans created before patterns were added may have none: fill only
   the missing ones, so patterns already set by the user stay untouched. */
function backfillPlanPatterns(plans) {
  const fill = (e) => {
    if (!e || typeof e !== "object") return;
    if (PATTERN_LABELS[e.pattern]) return;
    if (e.type === "circuit" || Array.isArray(e.steps)) {
      e.pattern = aiInferPattern(e.name, (e.steps || []).map(st => st && st.name)) || "core";
    } else {
      e.pattern = aiInferPattern(e.name) || "push";
    }
  };
  (Array.isArray(plans) ? plans : []).forEach(p => {
    if (!p || !Array.isArray(p.phases)) return;
    p.phases.forEach(ph => {
      if (ph && Array.isArray(ph.exercises)) ph.exercises.forEach(fill);
    });
  });
}
/* Old sessions were saved before patterns existed and carry an empty
   pattern. Fill only the missing ones: first from the matching plan entry
   (by id, then by name), then with the same inference used for new plans. */
function backfillSessionPatterns(sessions, plans) {
  const byId = new Map(), byName = new Map();
  (Array.isArray(plans) ? plans : []).forEach(p => {
    if (!p || !Array.isArray(p.phases)) return;
    p.phases.forEach(ph => {
      if (!ph || !Array.isArray(ph.exercises)) return;
      ph.exercises.forEach(e => {
        if (!e || typeof e !== "object" || !PATTERN_LABELS[e.pattern]) return;
        if (e.id && !byId.has(e.id)) byId.set(e.id, e.pattern);
        const k = exerciseHistoryKey(e.name || "");
        if (k && !byName.has(k)) byName.set(k, e.pattern);
      });
    });
  });
  let changed = false;
  (Array.isArray(sessions) ? sessions : []).forEach(s => {
    if (!s || !Array.isArray(s.exercises)) return;
    s.exercises.forEach(ex => {
      if (!ex || typeof ex !== "object" || PATTERN_LABELS[ex.pattern]) return;
      const k = exerciseHistoryKey(ex.name || "");
      let pat = (ex.id && byId.get(ex.id)) || (k && byName.get(k)) || "";
      if (!pat) pat = ex.type === "circuit" ? (aiInferPattern(ex.name) || "core") : (aiInferPattern(ex.name) || "push");
      ex.pattern = pat;
      changed = true;
    });
  });
  return changed;
}
function normalizeAiExercise(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const isCircuit = raw.type === "circuit" || Array.isArray(raw.steps);
  if (isCircuit) {
    const steps = [];
    (Array.isArray(raw.steps) ? raw.steps : []).forEach(st => {
      if (st && typeof st === "object" && !Array.isArray(st)) {
        const name = aiCleanText(st.name, 120);
        if (name) steps.push({ id: uid("cstep"), name, reps: aiCleanText(st.reps, 60) || "10 rip." });
      } else if (typeof st === "string" && st.trim()) {
        steps.push({ id: uid("cstep"), name: aiCleanText(st, 120), reps: "10 rip." });
      }
    });
    if (!steps.length) return null;
    const circuitName = aiCleanText(raw.name, 120) || "Circuito";
    let circuitPattern = aiNormalizePattern(raw.pattern);
    if (!circuitPattern) circuitPattern = aiInferPattern(circuitName, steps.map(st => st.name));
    if (!circuitPattern) circuitPattern = "core";
    return {
      id: uid("circuit"), type: "circuit",
      name: circuitName,
      pattern: circuitPattern,
      rounds: aiToInt(raw.rounds, 3, 1, 99),
      restAfter: aiToInt(raw.restAfter, 0, 0, 3600),
      restBetweenExercises: aiToInt(raw.restBetweenExercises, 15, 0, 3600),
      restBetweenRounds: aiToInt(raw.restBetweenRounds, 60, 0, 3600),
      note: aiCleanText(raw.note, 400),
      steps
    };
  }
  const name = aiCleanText(raw.name, 120);
  if (!name) return null;
  const ex = {
    id: uid("ex"),
    name,
    sets: aiToInt(raw.sets, 3, 1, 99),
    reps: aiCleanText(raw.reps, 60) || "8-10 rip.",
    restSeconds: aiToInt(raw.restSeconds, 60, 0, 3600),
    restAfter: aiToInt(raw.restAfter, 0, 0, 3600),
    note: aiCleanText(raw.note, 400),
    repScheme: null,
    pattern: ""
  };
  ex.pattern = aiNormalizePattern(raw.pattern) || aiInferPattern(name) || "push";
  const prog = normalizeProgression(raw.progression);
  if (prog) {
    // Same default criterion the plan editor uses, when the AI gives only the variants.
    if (!raw.progression.criterion || typeof raw.progression.criterion !== "object") {
      const range = parseRepRange(ex.reps);
      prog.criterion = { sets: ex.sets, value: range ? range.max : (parseSingleTargetNumber(ex.reps) || null), maxRir: null };
    }
    ex.progression = prog;
  }
  if (Array.isArray(raw.repScheme)) {
    const seq = raw.repScheme.map(n => parseInt(n, 10)).filter(n => !isNaN(n) && n > 0 && n <= 999).slice(0, 30);
    if (seq.length) { ex.repScheme = seq; ex.sets = seq.length; }
  }
  return ex;
}
function normalizeAiPlan(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { error: "Il testo non è un oggetto JSON." };
  let src = raw;
  if (!Array.isArray(src.phases)) {
    const nested = ["plan", "scheda", "workout", "schedule"].map(k => src[k]).find(v => v && typeof v === "object" && Array.isArray(v.phases));
    if (nested) src = nested;
  }
  if (!Array.isArray(src.phases)) return { error: "Manca l'elenco \"phases\" delle fasi." };
  const phases = [];
  src.phases.forEach(rawPhase => {
    if (!rawPhase || typeof rawPhase !== "object" || Array.isArray(rawPhase)) return;
    const rawExs = Array.isArray(rawPhase.exercises) ? rawPhase.exercises : [];
    const exercises = [];
    rawExs.forEach(rawEx => {
      const ex = normalizeAiExercise(rawEx);
      if (ex) exercises.push(ex);
    });
    if (!exercises.length) return;
    phases.push({
      name: aiCleanText(rawPhase.name, 80) || "Fase " + (phases.length + 1),
      restAfter: aiToInt(rawPhase.restAfter, 0, 0, 3600),
      exercises
    });
  });
  if (!phases.length) return { error: "Nessuna fase con esercizi validi nel JSON." };
  const rawGroup = aiCleanText(src.group, 40);
  const canonicalGroups = getAiKnownGroups().concat(PLAN_GROUP_PRESETS);
  const lower = rawGroup.toLowerCase();
  const matched = canonicalGroups.find(g => g.toLowerCase() === lower);
  return {
    plan: {
      id: uid("plan"),
      title: aiCleanText(src.title, 120) || "Scheda dall'IA",
      group: matched || rawGroup || "Generale",
      estimatedMinutes: aiToInt(src.estimatedMinutes, 0, 0, 600),
      archived: false,
      phases
    }
  };
}
function parseAiPlanResponse(raw) {
  let text = String(raw === undefined || raw === null ? "" : raw).trim();
  if (!text) return { empty: true };
  text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  if (text[0] !== "{") {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start >= 0 && end > start) text = text.slice(start, end + 1);
  }
  let data;
  try { data = JSON.parse(text); }
  catch (e) { return { error: "JSON non valido: incolla la risposta completa dell'IA, senza altro testo." }; }
  return normalizeAiPlan(data);
}
function setAiJsonStatus(text, tone) {
  const status = $("#aiJsonStatus");
  if (!status) return;
  status.textContent = text;
  status.classList.toggle("ok", tone === "ok");
  status.classList.toggle("err", tone === "err");
}
let aiPlanCreatedAt = 0;
function createPlanFromAiJson() {
  const area = $("#aiWorkoutJson");
  if (!area) return;
  const res = parseAiPlanResponse(area.value);
  if (res.empty) {
    // Keep the success message visible if an extra empty input event follows the automatic clear.
    if (Date.now() - aiPlanCreatedAt < 800) return;
    setAiJsonStatus("La scheda viene creata in automatico e inserita nel gruppo indicato dall'IA.", "");
    return;
  }
  if (res.error) { setAiJsonStatus(res.error, "err"); return; }
  const plan = res.plan;
  ensureGroupInOrder(plan.group);
  state.plans.push(plan);
  savePlans();
  area.value = "";
  try { localStorage.removeItem(K_AI_DRAFT_JSON); } catch (e) {}
  renderSettingsPlans();
  renderDrawer();
  const totalEx = plan.phases.reduce((s, ph) => s + ph.exercises.length, 0);
  aiPlanCreatedAt = Date.now();
  setAiJsonStatus(`Scheda «${plan.title}» creata nel gruppo «${plan.group}»: ${plan.phases.length} fasi, ${totalEx} esercizi.`, "ok");
  toast("Scheda creata: " + plan.title + ".");
}

async function copyPlainText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.top = "0"; ta.style.left = "-9999px"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try { ta.setSelectionRange(0, text.length); } catch (e) {}
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return !!ok;
  } catch (e) { return false; }
}
function showAiCopyFallback(prompt) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Copia il testo per l'IA"));
  content.appendChild(el("div", "gen-hint", "Il browser non ha permesso la copia automatica. Tieni premuto nel riquadro, scegli «Seleziona tutto» e poi «Copia»."));
  const area = el("textarea", "ai-fallback-text");
  area.readOnly = true;
  area.value = prompt;
  content.appendChild(area);
  const actions = el("div", "sheet-actions");
  const selBtn = el("button", "btn-secondary", "Seleziona tutto");
  selBtn.type = "button";
  selBtn.addEventListener("click", () => { area.focus(); area.select(); try { area.setSelectionRange(0, area.value.length); } catch (e) {} });
  const closeBtn = el("button", "btn-primary", "Chiudi");
  closeBtn.type = "button";
  closeBtn.addEventListener("click", closeSheet);
  actions.appendChild(selBtn); actions.appendChild(closeBtn); content.appendChild(actions);
  openSheet();
  setTimeout(() => { try { area.focus(); area.select(); } catch (e) {} }, 60);
}
async function copyAiPrompt() {
  const area = $("#aiWorkoutText");
  const text = area ? area.value.trim() : "";
  if (!text) { toast("Scrivi prima il tuo allenamento."); if (area) area.focus(); return; }
  const prompt = buildAiPlanPrompt(text);
  const ok = await copyPlainText(prompt);
  if (ok) {
    toast("Testo copiato. Incollalo in una chat con l'IA.", 3000);
    setAiJsonStatus("Ora incolla qui sotto la risposta dell'IA.", "");
  } else {
    showAiCopyFallback(prompt);
  }
}
function syncAiBuilderUI() {
  const toggle = $("#aiBuilderToggle"), panel = $("#aiBuilderPanel");
  if (!toggle || !panel) return;
  let open = false;
  try { open = localStorage.getItem(K_AI_PANEL_OPEN) === "1"; } catch (e) {}
  panel.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
}
function wireAiBuilder() {
  const toggle = $("#aiBuilderToggle"), textArea = $("#aiWorkoutText"), jsonArea = $("#aiWorkoutJson"), copyBtn = $("#aiCopyBtn");
  if (!toggle || !textArea || !jsonArea || !copyBtn) return;
  try { textArea.value = localStorage.getItem(K_AI_DRAFT_TEXT) || ""; } catch (e) {}
  try { jsonArea.value = localStorage.getItem(K_AI_DRAFT_JSON) || ""; } catch (e) {}
  textArea.addEventListener("input", () => { try { localStorage.setItem(K_AI_DRAFT_TEXT, textArea.value); } catch (e) {} });
  jsonArea.addEventListener("input", () => {
    try { if (jsonArea.value) localStorage.setItem(K_AI_DRAFT_JSON, jsonArea.value); else localStorage.removeItem(K_AI_DRAFT_JSON); } catch (e) {}
    createPlanFromAiJson();
  });
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    try { localStorage.setItem(K_AI_PANEL_OPEN, open ? "1" : "0"); } catch (e) {}
    syncAiBuilderUI();
  });
  copyBtn.addEventListener("click", copyAiPrompt);
  syncAiBuilderUI();
}

/* Collapsible Settings sections (Dati, Schede di allenamento, Archivio):
   same look and behaviour as "Scrivi l'allenamento". State is remembered. */
function getSettingsAccState() {
  try {
    const raw = JSON.parse(localStorage.getItem(K_SETTINGS_ACC) || "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch (e) { return {}; }
}
function isSettingsAccOpen(key) { return getSettingsAccState()[key] === true; }
function setSettingsAccOpen(key, open) {
  const state = getSettingsAccState();
  if (open) state[key] = true; else delete state[key];
  try { localStorage.setItem(K_SETTINGS_ACC, JSON.stringify(state)); } catch (e) {}
}
function syncSettingsAcc(key) {
  const toggle = document.querySelector('.settings-acc-head[data-acc-key="' + key + '"]');
  if (!toggle) return;
  const panel = document.getElementById(toggle.getAttribute("aria-controls") || "");
  if (!panel) return;
  const open = isSettingsAccOpen(key);
  panel.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
}
function wireSettingsAccordion() {
  document.querySelectorAll(".settings-acc-head[data-acc-key]").forEach((toggle) => {
    const key = toggle.getAttribute("data-acc-key");
    if (!key) return;
    toggle.addEventListener("click", () => {
      setSettingsAccOpen(key, !isSettingsAccOpen(key));
      syncSettingsAcc(key);
    });
    syncSettingsAcc(key);
  });
}

/* =========================================================
   GENERIC BOTTOM SHEET
   ========================================================= */
function openSheet() { $("#sheetOverlay").classList.add("open"); }
function closeSheet() { $("#sheetOverlay").classList.remove("open"); }

/* Pull the sheet down to close it. With a finger: start anywhere on the
   sheet when its content is at the top (but not on form fields or list
   drag handles), then drag down past the threshold or flick it down.
   With a mouse: drag from the top bar / title area of the sheet. */
let sheetPull = null;

function sheetCanPullFrom(target) {
  if (activeDrag) return false;
  if (target && target.closest && target.closest(".drag-handle, input, textarea, select")) return false;
  return true;
}

function sheetPullStart(clientX, clientY, source) {
  const sheet = $("#sheetContent");
  if (!sheet) return null;
  sheetPull = {
    sheet, source,
    startX: clientX, startY: clientY,
    startTime: performance.now(),
    lastY: clientY, dy: 0, pulling: false, raf: 0
  };
  return sheetPull;
}

function sheetPullMove(clientY) {
  const p = sheetPull;
  if (!p || !p.pulling) return;
  p.lastY = clientY;
  if (p.raf) return;
  p.raf = requestAnimationFrame(() => {
    const cur = sheetPull;
    if (!cur) return;
    cur.raf = 0;
    if (!cur.pulling) return;
    cur.dy = Math.max(0, cur.lastY - cur.startY);
    cur.sheet.style.transform = "translate3d(0px, " + cur.dy + "px, 0)";
  });
}

function sheetPullSpringBack(p) {
  p.sheet.classList.remove("pulling");
  p.sheet.style.transition = "transform 0.2s cubic-bezier(0.2, 0.7, 0.2, 1)";
  p.sheet.style.transform = "translate3d(0px, 0px, 0)";
  setTimeout(() => {
    if (sheetPull && sheetPull.sheet === p.sheet && sheetPull.pulling) return;
    p.sheet.style.transition = "";
    p.sheet.style.transform = "";
  }, 220);
}

function sheetPullCancel() {
  const p = sheetPull;
  if (!p) return;
  if (p.raf) cancelAnimationFrame(p.raf);
  sheetPull = null;
  if (p.pulling) sheetPullSpringBack(p);
}

function sheetPullEnd() {
  const p = sheetPull;
  if (!p) return;
  if (p.raf) cancelAnimationFrame(p.raf);
  sheetPull = null;
  if (!p.pulling) return;
  p.dy = Math.max(0, p.lastY - p.startY);
  const sheet = p.sheet;
  const elapsed = Math.max(1, performance.now() - p.startTime);
  const speed = p.dy / elapsed;
  const height = sheet.getBoundingClientRect().height || 500;
  const threshold = Math.min(120, height * 0.22);
  const shouldClose = p.dy >= threshold || (speed > 0.45 && p.dy > 36);
  sheet.classList.remove("pulling");
  if (!shouldClose) { sheetPullSpringBack(p); return; }
  sheet.style.transition = "transform 0.2s cubic-bezier(0.2, 0.4, 0.2, 1)";
  sheet.style.transform = "translate3d(0px, 105%, 0)";
  closeSheet();
  setTimeout(() => {
    sheet.style.transition = "";
    sheet.style.transform = "";
  }, 220);
}

function wireSheetPull() {
  const sheet = $("#sheetContent");
  if (!sheet) return;
  const overlayOpen = () => $("#sheetOverlay").classList.contains("open");

  // Finger
  sheet.addEventListener("touchstart", (ev) => {
    if (!overlayOpen() || sheetPull) return;
    if (ev.touches.length !== 1) return;
    if (sheet.scrollTop > 0) return;
    if (!sheetCanPullFrom(ev.target)) return;
    const t = ev.touches[0];
    sheetPullStart(t.clientX, t.clientY, "touch");
  }, { passive: true });

  sheet.addEventListener("touchmove", (ev) => {
    const p = sheetPull;
    if (!p || p.source !== "touch") return;
    if (ev.touches.length !== 1) { sheetPullCancel(); return; }
    const t = ev.touches[0];
    if (!p.pulling) {
      const dx = t.clientX - p.startX, dy = t.clientY - p.startY;
      if (p.sheet.scrollTop > 0) { sheetPullCancel(); return; }
      if (dy > 6 && dy > Math.abs(dx) * 1.15) {
        p.pulling = true;
        p.sheet.classList.add("pulling");
        p.sheet.style.transition = "none";
      } else if (Math.abs(dx) > 10 || dy < -6) {
        sheetPullCancel();
        return;
      } else {
        return;
      }
    }
    if (ev.cancelable) ev.preventDefault();
    sheetPullMove(t.clientY);
  }, { passive: false });

  sheet.addEventListener("touchend", (ev) => {
    const p = sheetPull;
    if (!p || p.source !== "touch") return;
    if (ev.touches && ev.touches.length > 0) { sheetPullCancel(); return; }
    sheetPullEnd();
  });
  sheet.addEventListener("touchcancel", () => {
    const p = sheetPull;
    if (p && p.source === "touch") sheetPullCancel();
  });

  // Mouse: only from the top bar / title area of the sheet
  sheet.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType !== "mouse" || ev.button !== 0) return;
    if (!overlayOpen() || sheetPull) return;
    const rect = sheet.getBoundingClientRect();
    if (ev.clientY - rect.top > 58) return;
    if (ev.target && ev.target.closest && ev.target.closest("button, a, [role='button']")) return;
    if (!sheetCanPullFrom(ev.target)) return;
    const pointerId = ev.pointerId;
    if (!sheetPullStart(ev.clientX, ev.clientY, "mouse")) return;
    ev.preventDefault();
    try { sheet.setPointerCapture(pointerId); } catch (e) {}
    function stop() {
      document.removeEventListener("pointermove", onMove, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("pointercancel", onCancel, true);
      try { sheet.releasePointerCapture(pointerId); } catch (e) {}
    }
    function onMove(m) {
      if (m.pointerId !== pointerId) return;
      const p = sheetPull;
      if (!p || p.source !== "mouse") { stop(); return; }
      if (!p.pulling) {
        const dx = m.clientX - p.startX, dy = m.clientY - p.startY;
        if (p.sheet.scrollTop > 0) { sheetPullCancel(); stop(); return; }
        if (dy > 6 && dy > Math.abs(dx) * 1.15) {
          p.pulling = true;
          p.sheet.classList.add("pulling");
          p.sheet.style.transition = "none";
        } else if (Math.abs(dx) > 10 || dy < -6) {
          sheetPullCancel(); stop(); return;
        } else {
          return;
        }
      }
      m.preventDefault();
      sheetPullMove(m.clientY);
    }
    function onUp(m) {
      if (m.pointerId !== pointerId) return;
      stop();
      if (sheetPull && sheetPull.source === "mouse") sheetPullEnd();
    }
    function onCancel(m) {
      if (m.pointerId !== pointerId) return;
      stop();
      if (sheetPull && sheetPull.source === "mouse") sheetPullCancel();
    }
    document.addEventListener("pointermove", onMove, true);
    document.addEventListener("pointerup", onUp, true);
    document.addEventListener("pointercancel", onCancel, true);
  });
}

/* =========================================================
   REMINDERS — workout reminders
   ---------------------------------------------------------
   ARCHITECTURE (declared on purpose): local best-effort + .ics export.
   No server, no account, no push, no tracking.

   - Reminders are computed and fired on this device by the app itself
     (timer + Notification API / service worker). They work while the app
     is open or kept alive in the background by the browser. NOTHING runs
     when the app is closed: delivery with the app closed is NOT guaranteed
     on any browser, and the UI says so.
   - If a reminder becomes due while the app is closed, the next open shows
     it once as an in-app notice (handleMissedRemindersOnOpen).
   - Safety net without a server: "Esporta .ics" writes the scheduled
     workouts with VALARM alarms. The phone calendar then sends the alerts
     even with this app closed.
   - iOS/Safari: web notifications need the PWA added to the Home Screen
     and explicit permission; if the browser has no Notification API the UI
     says it and proposes the .ics export.
   - Timezone: times are built from local date parts, so 07:00 stays 07:00
     local across DST changes (the plan is recomputed at least every 20 s).
   ========================================================= */
/* ---- nickname (Impostazioni, before Aspetto): used by reminder texts.
   - preset texts use the internal {nickname_prefix} ("Ciao Fede! " or empty)
   - custom texts can use {nickname} (the plain name, empty if not set) ---- */
const K_NICKNAME = "mca_nickname_v1";
function sanitizeNickname(v) { return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 24) : ""; }
function getNickname() { try { return sanitizeNickname(localStorage.getItem(K_NICKNAME) || ""); } catch (e) { return ""; } }
function setNickname(v) {
  const n = sanitizeNickname(v);
  try { if (n) localStorage.setItem(K_NICKNAME, n); else localStorage.removeItem(K_NICKNAME); } catch (e) {}
  return n;
}
const REM_TEXT = {
  dayBefore: { title: "{nickname_prefix}Domani: {scheda}", body: "Prepara borsa e magnesite." },
  morning: { title: "{nickname_prefix}Oggi: {scheda}", body: "{esercizi} esercizi in programma. Ultima sessione {giorni_da_ultima_sessione} giorni fa." },
  recovery: { title: "{nickname_prefix}Ti aspetta {scheda}", body: "L'allenamento di oggi non è ancora segnato come fatto. Quando puoi, anche una versione breve va bene." },
  custom: { title: "{scheda} ti aspetta", body: "{data}: {scheda}, {esercizi} esercizi, {serie} serie." }
};
const REM_HORIZON_DAYS = 16;
const REM_MISSED_WINDOW_MS = 24 * 60 * 60 * 1000;
const REM_FIRED_KEEP_MS = 21 * 24 * 60 * 60 * 1000;
const REM_FIRE_GRACE_MS = 90000;
const REM_LOG_MAX = 80;
const REM_PLAN_LOG_HORIZON_MS = 48 * 60 * 60 * 1000;
const REM_WEEKDAY_SHORT = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
const REM_TYPE_LABELS = { plan: "Scheda", cardio: "Cardio", custom: "Personalizzato" };
const REM_TYPES = ["plan", "cardio", "custom"];
const REM_VARIABLES = [
  ["{scheda}", "scheda o attività"],
  ["{nickname}", "nickname dalle Impostazioni (vuoto se non impostato)"],
  ["{tipo}", "Scheda, Cardio o Personalizzato"],
  ["{data}", "giorno dell'allenamento"],
  ["{ora}", "orario della voce (se impostato)"],
  ["{giorni_da_ultima_sessione}", "giorni dall'ultima sessione"],
  ["{ultima_sessione}", "data dell'ultima sessione"],
  ["{streak_settimane}", "settimane di fila con almeno 2 sessioni"],
  ["{sessioni_settimana}", "sessioni nella settimana della voce"],
  ["{obiettivo}", "obiettivo attivo"],
  ["{scadenza_obiettivo}", "scadenza dell'obiettivo"],
  ["{esercizi}", "numero di esercizi"],
  ["{serie}", "numero di serie"]
];
let remSettingsCache = null;
let remState = null;
let remEngineReady = false;
let remTickTimer = null;
let remTestTimer = null;
let remTickerBound = false;
let remListenersBound = false;

/* ---- reminder settings (stored in localStorage, part of the backup) ---- */
function defaultReminderSettings() {
  return {
    enabled: false,
    dayBefore: { enabled: true, time: "20:00" },
    morning: { enabled: true, time: "07:00" },
    custom: [],
    quiet: { enabled: true, start: "22:00", end: "07:00", mode: "delay" },
    recovery: { enabled: false, time: "20:00" }
  };
}
function sanitizeRemTime(v, fallback) { return typeof v === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : fallback; }
function sanitizeCustomReminderRule(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const weekdays = Array.isArray(raw.weekdays) ? Array.from(new Set(raw.weekdays.map(n => parseInt(n, 10)).filter(n => n >= 0 && n <= 6))).sort((a, b) => a - b) : [0, 1, 2, 3, 4, 5, 6];
  const typesRaw = Array.isArray(raw.types) ? raw.types.filter(t => REM_TYPES.includes(t)) : REM_TYPES.slice();
  const types = REM_TYPES.filter(t => typesRaw.includes(t));
  const daysN = raw.days === undefined ? 1 : parseInt(raw.days, 10);
  const hoursN = raw.hours === undefined ? 2 : parseInt(raw.hours, 10);
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : uid("rule"),
    name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 60) : "Promemoria",
    enabled: raw.enabled !== false,
    when: raw.when === "hours" ? "hours" : "days",
    days: isNaN(daysN) ? 1 : Math.max(0, Math.min(14, daysN)),
    time: sanitizeRemTime(raw.time, "18:00"),
    hours: isNaN(hoursN) ? 2 : Math.max(1, Math.min(48, hoursN)),
    weekdays,
    types,
    title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim().slice(0, 120) : REM_TEXT.custom.title,
    body: typeof raw.body === "string" ? raw.body.slice(0, 400) : REM_TEXT.custom.body
  };
}
function sanitizeReminderSettings(raw) {
  const def = defaultReminderSettings();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return def;
  const out = def;
  out.enabled = raw.enabled === true;
  if (raw.dayBefore && typeof raw.dayBefore === "object") {
    out.dayBefore.enabled = raw.dayBefore.enabled !== false;
    out.dayBefore.time = sanitizeRemTime(raw.dayBefore.time, def.dayBefore.time);
  }
  if (raw.morning && typeof raw.morning === "object") {
    out.morning.enabled = raw.morning.enabled !== false;
    out.morning.time = sanitizeRemTime(raw.morning.time, def.morning.time);
  }
  if (Array.isArray(raw.custom)) {
    const seen = new Set();
    raw.custom.forEach(r => {
      const rule = sanitizeCustomReminderRule(r);
      if (!rule || seen.has(rule.id)) return;
      seen.add(rule.id);
      out.custom.push(rule);
    });
  }
  if (raw.quiet && typeof raw.quiet === "object") {
    out.quiet.enabled = raw.quiet.enabled !== false;
    out.quiet.start = sanitizeRemTime(raw.quiet.start, def.quiet.start);
    out.quiet.end = sanitizeRemTime(raw.quiet.end, def.quiet.end);
    out.quiet.mode = raw.quiet.mode === "advance" || raw.quiet.mode === "skip" ? raw.quiet.mode : "delay";
  }
  if (raw.recovery && typeof raw.recovery === "object") {
    out.recovery.enabled = raw.recovery.enabled === true;
    out.recovery.time = sanitizeRemTime(raw.recovery.time, def.recovery.time);
  }
  return out;
}
function getReminderSettings() {
  if (!remSettingsCache) {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(K_REM_SETTINGS) || "null"); } catch (e) { raw = null; }
    remSettingsCache = sanitizeReminderSettings(raw);
  }
  return remSettingsCache;
}
function saveReminderSettings() {
  remSettingsCache = sanitizeReminderSettings(remSettingsCache);
  try { localStorage.setItem(K_REM_SETTINGS, JSON.stringify(remSettingsCache)); } catch (e) {}
}

/* ---- runtime state: fired keys, single snoozes, planned snapshot, in-app log ---- */
function defaultRemState() { return { fired: {}, snoozes: [], planned: {}, log: [] }; }
function ensureRemState() {
  if (remState) return remState;
  remState = defaultRemState();
  try {
    const raw = JSON.parse(localStorage.getItem(K_REM_STATE) || "null");
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      if (raw.fired && typeof raw.fired === "object" && !Array.isArray(raw.fired)) {
        Object.keys(raw.fired).forEach(k => { const v = Number(raw.fired[k]); if (isFinite(v)) remState.fired[k] = v; });
      }
      if (Array.isArray(raw.snoozes)) {
        remState.snoozes = raw.snoozes.filter(s => s && typeof s === "object" && typeof s.id === "string" && isFinite(Number(s.when))).map(s => ({ id: s.id, entryId: typeof s.entryId === "string" ? s.entryId : "", when: Number(s.when), title: String(s.title || ""), body: String(s.body || ""), createdAt: Number(s.createdAt) || 0 }));
      }
      if (raw.planned && typeof raw.planned === "object" && !Array.isArray(raw.planned)) {
        Object.keys(raw.planned).forEach(k => {
          const p = raw.planned[k];
          if (p && typeof p === "object" && p.key === k && isFinite(Number(p.when))) remState.planned[k] = { key: k, entryId: String(p.entryId || ""), ruleId: String(p.ruleId || ""), kind: String(p.kind || ""), when: Number(p.when), title: String(p.title || ""), body: String(p.body || ""), tag: String(p.tag || ""), snoozeId: String(p.snoozeId || "") };
        });
      }
      if (Array.isArray(raw.log)) {
        remState.log = raw.log.filter(e => e && typeof e === "object").slice(0, REM_LOG_MAX).map(e => ({ at: Number(e.at) || 0, kind: String(e.kind || ""), title: String(e.title || "").slice(0, 160), body: String(e.body || "").slice(0, 300), when: Number(e.when) || 0, key: typeof e.key === "string" ? e.key : "" }));
      }
    }
  } catch (e) {}
  return remState;
}
function saveRemState() { if (!remState) return; try { localStorage.setItem(K_REM_STATE, JSON.stringify(remState)); } catch (e) {} }
function addReminderLog(kind, title, body, whenMs, key) {
  ensureRemState();
  remState.log.unshift({ at: Date.now(), kind, title: String(title || "").slice(0, 160), body: String(body || "").slice(0, 300), when: whenMs || 0, key: key || "" });
  if (remState.log.length > REM_LOG_MAX) remState.log.length = REM_LOG_MAX;
}
function removeReminderSnooze(id) { if (!remState || !id) return; remState.snoozes = (remState.snoozes || []).filter(s => s.id !== id); }

/* ---- support & permission ----
   The permission is NEVER requested on app open: only inside explicit taps
   (master switch, "Consenti" button, test notification button). */
function reminderSupported() { try { return typeof window !== "undefined" && "Notification" in window; } catch (e) { return false; } }
function getNotificationPermission() { if (!reminderSupported()) return "unsupported"; try { return Notification.permission; } catch (e) { return "unsupported"; } }
function reminderIsIOS() {
  const ua = (navigator && navigator.userAgent) || "";
  return /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function reminderIsStandalone() {
  try { return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; } catch (e) { return false; }
}
function reminderActive() { const s = getReminderSettings(); return s.enabled === true && reminderSupported() && getNotificationPermission() === "granted"; }
function requestReminderPermission() {
  if (!reminderSupported()) return Promise.resolve("unsupported");
  let perm = getNotificationPermission();
  if (perm !== "default") return Promise.resolve(perm);
  try {
    const p = Notification.requestPermission(() => { renderReminderUI(); });
    if (p && typeof p.then === "function") return p.then(res => { renderReminderUI(); return res || getNotificationPermission(); }).catch(() => getNotificationPermission());
    return Promise.resolve(getNotificationPermission());
  } catch (e) { return Promise.resolve(getNotificationPermission()); }
}

/* ---- local time helpers (DST-safe: built from local date parts, never UTC math) ---- */
function parseTimeMinutes(hhmm) {
  const m = /^(\d{2}):(\d{2})$/.exec(String(hhmm || ""));
  if (!m) return null;
  const h = parseInt(m[1], 10), mi = parseInt(m[2], 10);
  if (h > 23 || mi > 59) return null;
  return h * 60 + mi;
}
function localMsAt(iso, hhmm) {
  const mins = parseTimeMinutes(hhmm);
  const total = mins === null ? 0 : mins;
  const d = new Date(iso + "T00:00:00");
  d.setHours(Math.floor(total / 60), total % 60, 0, 0);
  return d.getTime();
}
/* Quiet hours: if a reminder falls inside [start, end) it is moved to the
   start (advance), moved to the end (delay) or dropped (skip). When the
   advance target is already in the past, the end is used instead so the
   reminder is not lost. Returns the (possibly new) timestamp or null. */
function adjustForQuiet(whenMs, nowMs, quiet) {
  if (!quiet || !quiet.enabled) return whenMs;
  const s = parseTimeMinutes(quiet.start), e = parseTimeMinutes(quiet.end);
  if (s === null || e === null || s === e) return whenMs;
  const wd = new Date(whenMs);
  const mins = wd.getHours() * 60 + wd.getMinutes();
  const wrap = s > e;
  const inside = wrap ? (mins >= s || mins < e) : (mins >= s && mins < e);
  if (!inside) return whenMs;
  if (quiet.mode === "skip") return null;
  const startDay = new Date(wd.getFullYear(), wd.getMonth(), wd.getDate());
  if (wrap && mins < e) startDay.setDate(startDay.getDate() - 1);
  const startMs = new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate(), Math.floor(s / 60), s % 60, 0, 0).getTime();
  const endDay = wrap ? new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + 1) : new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate());
  const endMs = new Date(endDay.getFullYear(), endDay.getMonth(), endDay.getDate(), Math.floor(e / 60), e % 60, 0, 0).getTime();
  if (quiet.mode === "advance") return startMs > nowMs + 1000 ? startMs : endMs;
  return endMs;
}

/* ---- calendar lookup & template variables ---- */
function findCalendarEntryById(entryId) {
  if (!entryId) return null;
  const keys = Object.keys(state.calendar || {});
  for (const ds of keys) {
    const list = calendarEntriesFor(state.calendar[ds]);
    const entry = list.find(e => e && e.id === entryId);
    if (entry) return { dateStr: ds, entry };
  }
  return null;
}
function reminderEntryId(entry, ds) { return (entry && entry.id) || ("cal-" + ds + "-" + ((entry && (entry.planId || entry.label || entry.type)) || "x")); }
function isRemindableEntry(e) { return !!e && typeof e === "object" && !e.completed && e.type !== "rest" && REM_TYPES.includes(e.type); }
function reminderContextFor(entry, ds) {
  const type = entry && entry.type && REM_TYPE_LABELS[entry.type] ? entry.type : "plan";
  const label = entry ? calEntryLabel(entry) : "Scheda";
  let plan = null;
  if (type === "plan" && entry) plan = state.plans.find(p => p && p.id === entry.planId) || null;
  let exercises = 1, sets = 1;
  if (plan) {
    exercises = 0; sets = 0;
    (plan.phases || []).forEach(ph => (ph.exercises || []).forEach(ex => {
      exercises++;
      const n = parseInt(ex && ex.sets, 10);
      sets += (!isNaN(n) && n > 0) ? n : 1;
    }));
  }
  const sessions = (state.sessions || []).filter(s => s && s.date && s.date <= ds).sort((a, b) => (a.date < b.date ? 1 : (a.date > b.date ? -1 : 0)));
  const last = sessions[0] || null;
  let daysSince = "tanti";
  if (last) daysSince = String(Math.max(0, Math.round((new Date(ds + "T00:00:00") - new Date(last.date + "T00:00:00")) / 86400000)));
  const lastLabel = last ? fmtDayMonth(last.date) : "nessuna";
  const weekStart = weekStartIso(ds);
  const weekCounts = {};
  (state.sessions || []).forEach(s => { if (!s || !s.date) return; const w = weekStartIso(s.date); weekCounts[w] = (weekCounts[w] || 0) + 1; });
  let streak = 0;
  let cursor = (weekCounts[weekStart] || 0) >= 2 ? weekStart : addDaysIso(weekStart, -7);
  while ((weekCounts[cursor] || 0) >= 2) { streak++; cursor = addDaysIso(cursor, -7); }
  const weekSessions = sessions.filter(s => s.date >= weekStart).length;
  const activeGoals = state.goals.filter(g => g && !g.achievedDate).sort((a, b) => String(a.targetDate || "9999-12-31").localeCompare(String(b.targetDate || "9999-12-31")));
  const goal = activeGoals[0] || null;
  let dataLabel = new Date(ds + "T00:00:00").toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
  dataLabel = dataLabel.charAt(0).toUpperCase() + dataLabel.slice(1);
  const nick = getNickname();
  return {
    nickname: nick,
    nickname_prefix: nick ? "Ciao " + nick + "! " : "",
    scheda: label,
    tipo: REM_TYPE_LABELS[type] || "Scheda",
    data: dataLabel,
    ora: entry && entry.time ? entry.time : "",
    giorni_da_ultima_sessione: daysSince,
    ultima_sessione: lastLabel,
    streak_settimane: String(streak),
    sessioni_settimana: String(weekSessions),
    obiettivo: goal ? (goal.title || "obiettivo") : "nessun obiettivo attivo",
    scadenza_obiettivo: goal && goal.targetDate ? fmtDayMonth(goal.targetDate) : "—",
    esercizi: String(exercises),
    serie: String(sets)
  };
}
function renderReminderTemplate(tpl, ctx) {
  let out = String(tpl === undefined || tpl === null ? "" : tpl);
  Object.keys(ctx).forEach(k => { out = out.split("{" + k + "}").join(ctx[k]); });
  out = out.replace(/\b1 giorni\b/g, "1 giorno").replace(/\b1 settimane\b/g, "1 settimana").replace(/\b1 esercizi\b/g, "1 esercizio");
  // tidy leftovers when an optional variable (like {nickname}) is empty
  out = out.replace(/[ \t]{2,}/g, " ").replace(/ +([,.!?;:])/g, "$1").replace(/^[\s,;:!?.]+/, "");
  return out.trim();
}

/* ---- plan & firing engine ----
   Each reminder has a stable key: entryId|ruleId|local timestamp. The same
   key is never fired twice (reloads, ticks, imports), and the notification
   tag is stable per entry + rule. */
function collectReminderCandidates(now) {
  const settings = getReminderSettings();
  const out = [];
  if (!settings.enabled) return out;
  const quiet = settings.quiet;
  const add = (item) => {
    const when = adjustForQuiet(item.when, now, quiet);
    if (when === null) return;
    item.when = when;
    item.key = item.baseKey + "|" + when;
    out.push(item);
  };
  const today = todayIso();
  for (let off = -1; off <= REM_HORIZON_DAYS; off++) {
    const ds = addDaysIso(today, off);
    const entries = calendarEntriesFor(state.calendar[ds]).filter(isRemindableEntry);
    if (!entries.length) continue;
    const wd = weekdayIndexFromIso(ds);
    entries.forEach(entry => {
      const eid = reminderEntryId(entry, ds);
      const ctx = reminderContextFor(entry, ds);
      if (settings.dayBefore.enabled) {
        add({ entryId: eid, ruleId: "dayBefore", kind: "dayBefore", baseKey: eid + "|dayBefore", when: localMsAt(addDaysIso(ds, -1), settings.dayBefore.time), title: renderReminderTemplate(REM_TEXT.dayBefore.title, ctx), body: renderReminderTemplate(REM_TEXT.dayBefore.body, ctx), tag: "mca-rem-" + eid + "-dayBefore" });
      }
      if (settings.morning.enabled) {
        add({ entryId: eid, ruleId: "morning", kind: "morning", baseKey: eid + "|morning", when: localMsAt(ds, settings.morning.time), title: renderReminderTemplate(REM_TEXT.morning.title, ctx), body: renderReminderTemplate(REM_TEXT.morning.body, ctx), tag: "mca-rem-" + eid + "-morning" });
      }
      settings.custom.forEach(rule => {
        if (!rule.enabled) return;
        if (!rule.types.includes(entry.type)) return;
        if (!rule.weekdays.includes(wd)) return;
        let base = null;
        if (rule.when === "hours") {
          if (parseTimeMinutes(entry.time) === null) return;
          base = localMsAt(ds, entry.time) - rule.hours * 3600000;
        } else {
          base = localMsAt(addDaysIso(ds, -rule.days), rule.time);
        }
        add({ entryId: eid, ruleId: "custom:" + rule.id, kind: "custom", baseKey: eid + "|custom:" + rule.id, when: base, title: renderReminderTemplate(rule.title || REM_TEXT.custom.title, ctx), body: renderReminderTemplate(rule.body || "", ctx), tag: "mca-rem-" + eid + "-c-" + rule.id });
      });
    });
    if (settings.recovery.enabled && ds >= today) {
      const openEntry = entries[0];
      const ctx = reminderContextFor(openEntry, ds);
      const dayKey = "day:" + ds;
      add({ entryId: reminderEntryId(openEntry, ds), ruleId: "recovery", kind: "recovery", baseKey: dayKey + "|recovery", when: localMsAt(ds, settings.recovery.time), title: renderReminderTemplate(REM_TEXT.recovery.title, ctx), body: renderReminderTemplate(REM_TEXT.recovery.body, ctx), tag: "mca-rem-" + dayKey + "-recovery" });
    }
  }
  (remState.snoozes || []).forEach(sn => {
    if (!sn || sn.fired) return;
    const found = sn.entryId ? findCalendarEntryById(sn.entryId) : null;
    if (sn.entryId && (!found || found.entry.completed)) return;
    add({ entryId: sn.entryId || "", ruleId: "snooze", kind: "snooze", baseKey: "snooze|" + sn.id, when: sn.when, title: sn.title || "Promemoria allenamento", body: sn.body || "", tag: "mca-rem-snooze-" + sn.id, snoozeId: sn.id });
  });
  return out;
}
function rescheduleReminders(nowMs) {
  if (!remEngineReady) return;
  ensureRemState();
  const now = nowMs || Date.now();
  if (!reminderActive()) {
    if (Object.keys(remState.planned || {}).length) { remState.planned = {}; saveRemState(); }
    if (remTickTimer) { clearTimeout(remTickTimer); remTickTimer = null; }
    schedulePushCloudSync();
    return;
  }
  let dirty = false;
  const beforeSnoozes = (remState.snoozes || []).length;
  remState.snoozes = (remState.snoozes || []).filter(sn => {
    if (!sn || !sn.when) return false;
    const found = sn.entryId ? findCalendarEntryById(sn.entryId) : null;
    if (sn.entryId && (!found || found.entry.completed)) return false;
    if (sn.when < now - REM_MISSED_WINDOW_MS && !remState.fired["snooze|" + sn.id + "|" + sn.when]) return false;
    return true;
  });
  if (remState.snoozes.length !== beforeSnoozes) dirty = true;
  const cands = collectReminderCandidates(now);
  const nextPlanned = {};
  const toFire = [];
  cands.forEach(item => {
    if (remState.fired[item.key]) { if (item.snoozeId) { removeReminderSnooze(item.snoozeId); dirty = true; } return; }
    if (item.when <= now) {
      if (pushCloudActive()) {
        // Cloud Push is active: the Worker sends this reminder. Never mark it
        // as fired here, otherwise the Worker's notification is lost.
        if (item.snoozeId) { removeReminderSnooze(item.snoozeId); dirty = true; }
      } else if (now - item.when <= REM_FIRE_GRACE_MS) toFire.push(item);
    } else {
      nextPlanned[item.key] = { key: item.key, entryId: item.entryId, ruleId: item.ruleId, kind: item.kind, when: item.when, title: item.title, body: item.body, tag: item.tag, snoozeId: item.snoozeId || "" };
    }
  });
  const prevJson = JSON.stringify(remState.planned || {});
  const nextJson = JSON.stringify(nextPlanned);
  if (prevJson !== nextJson) {
    remState.planned = nextPlanned;
    dirty = true;
    const logUpTo = now + REM_PLAN_LOG_HORIZON_MS;
    Object.keys(nextPlanned).forEach(k => {
      const p = nextPlanned[k];
      if (p.when > logUpTo) return;
      if ((remState.log || []).some(l => l && l.kind === "planned" && l.key === k)) return;
      addReminderLog("planned", p.title, p.body, p.when, k);
    });
  }
  Object.keys(remState.fired || {}).forEach(k => { if (now - remState.fired[k] > REM_FIRED_KEEP_MS) { delete remState.fired[k]; dirty = true; } });
  if (dirty) saveRemState();
  toFire.sort((a, b) => a.when - b.when).forEach(item => fireReminderItem(item, now));
  scheduleReminderTick();
  schedulePushCloudSync();
}
function scheduleReminderTick() {
  if (!remEngineReady) return;
  if (remTickTimer) clearTimeout(remTickTimer);
  remTickTimer = setTimeout(() => { remTickTimer = null; if (remEngineReady) rescheduleReminders(Date.now()); }, 20000);
}
function reminderToastLine(item) {
  const t = item.title || "Promemoria allenamento";
  const b = item.body || "";
  return b ? t + " — " + (b.length > 90 ? b.slice(0, 87) + "…" : b) : t;
}
function fireReminderItem(item, now) {
  ensureRemState();
  if (!item || !item.key || remState.fired[item.key]) return;
  const active = reminderActive();
  remState.fired[item.key] = now || Date.now();
  delete remState.planned[item.key];
  if (item.snoozeId) removeReminderSnooze(item.snoozeId);
  if (!active) {
    addReminderLog("skipped", item.title, item.body, item.when);
    saveRemState();
    renderReminderLog();
    return;
  }
  addReminderLog("sent", item.title, item.body, item.when);
  saveRemState();
  showReminderSystemNotification(item);
  renderReminderLog();
  if (!document.hidden) toast(reminderToastLine(item), 4200);
}
function showReminderSystemNotification(item) {
  if (!reminderSupported() || getNotificationPermission() !== "granted") return Promise.resolve(false);
  const isTest = item.kind === "test";
  const opts = {
    body: item.body || "",
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: item.tag || ("mca-rem-" + (item.key || Date.now())),
    renotify: true,
    data: { reminder: true, reminderKey: item.key || "", entryId: item.entryId || "", ruleId: item.ruleId || "", kind: item.kind || "", title: item.title || "", body: item.body || "" }
  };
  if (!isTest) {
    opts.actions = [
      { action: "open", title: "Apri allenamento" },
      { action: "done", title: "Segna fatto" },
      { action: "snooze1h", title: "Rinvia 1 ora" },
      { action: "snoozeEve", title: "Stasera" },
      { action: "snoozeMorning", title: "Domani mattina" }
    ];
  }
  const title = item.title || "Promemoria allenamento";
  const fallback = () => {
    try {
      const n = new Notification(title, { body: opts.body, tag: opts.tag, icon: opts.icon, data: opts.data });
      n.onclick = () => { try { window.focus(); } catch (e) {} handleReminderNotificationAction("open", opts.data); };
      return true;
    } catch (e) { return false; }
  };
  const sw = navigator.serviceWorker;
  if (sw && typeof sw.getRegistration === "function") {
    return sw.getRegistration().then(reg => {
      if (reg && typeof reg.showNotification === "function") return reg.showNotification(title, opts).then(() => true);
      return fallback();
    }).catch(() => fallback());
  }
  return Promise.resolve(fallback());
}

/* ---- missed reminders: shown once as an in-app notice on the next open ---- */
function handleMissedRemindersOnOpen() {
  ensureRemState();
  const now = Date.now();
  const planned = remState.planned || {};
  if (pushCloudActive()) {
    // The Worker is the sender: do not touch planned reminders here, so a
    // reminder that is due right now is still sent by the Worker cron.
    return 0;
  }
  const missed = [];
  Object.keys(planned).forEach(k => {
    const p = planned[k];
    if (!p || !p.when || p.when > now) return;
    if (now - p.when > REM_MISSED_WINDOW_MS) return;
    if (p.kind === "test") return;
    if (remState.fired[k]) return;
    const found = p.entryId ? findCalendarEntryById(p.entryId) : null;
    if (!found || found.entry.completed) return; // deleted or completed: no ghost reminder
    if (p.kind === "recovery" || p.ruleId === "recovery") {
      const m = /^day:(\d{4}-\d{2}-\d{2})\|/.exec(k);
      const dayDs = m ? m[1] : found.dateStr;
      const open = calendarEntriesFor(state.calendar[dayDs]).filter(isRemindableEntry);
      if (!open.length) return;
    }
    missed.push(p);
  });
  if (!missed.length) return 0;
  missed.sort((a, b) => a.when - b.when);
  missed.forEach(p => {
    remState.fired[p.key] = now;
    addReminderLog("missed", p.title, p.body, p.when);
    delete remState.planned[p.key];
    if (p.snoozeId) removeReminderSnooze(p.snoozeId);
  });
  saveRemState();
  renderReminderLog();
  openMissedRemindersSheet(missed);
  return missed.length;
}
function openMissedRemindersSheet(missed) {
  const content = $("#sheetContent");
  if (!content) return;
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Promemoria non inviati"));
  content.appendChild(el("div", "gen-hint", "Mentre l'app era chiusa questi promemoria non sono partiti. Ecco cosa c'era:"));
  const list = el("div", "rem-log-list");
  missed.forEach(p => {
    const row = el("div", "rem-log-row missed");
    row.innerHTML = `<div class="rem-log-meta"><span class="rem-log-kind">Perso</span><span>${escapeHtml(fmtDateTime(p.when))}</span></div><div class="rem-log-title">${escapeHtml(p.title || "")}</div>${p.body ? `<div class="rem-log-body">${escapeHtml(p.body)}</div>` : ""}`;
    list.appendChild(row);
  });
  content.appendChild(list);
  content.appendChild(el("div", "gen-hint rem-ics-hint", "Per ricevere gli avvisi anche con l'app chiusa, esporta gli allenamenti nel calendario del telefono (.ics)."));
  const actions = el("div", "sheet-actions");
  const closeBtn = el("button", "btn-secondary", "Chiudi");
  closeBtn.addEventListener("click", closeSheet);
  const calBtn = el("button", "btn-primary", "Apri calendario");
  calBtn.addEventListener("click", () => { closeSheet(); switchView("calendar"); });
  actions.appendChild(closeBtn); actions.appendChild(calBtn);
  content.appendChild(actions);
  openSheet();
}

/* ---- notification actions: Apri, Segna fatto, Rinvia (1 ora, stasera, domani mattina) ----
   A snooze is a single reminder: the rule and its settings stay untouched. */
function reminderActionSnoozeTime(action, now) {
  const settings = getReminderSettings();
  if (action === "snooze1h") return now + 60 * 60 * 1000;
  if (action === "snoozeEve") {
    const eve = localMsAt(todayIso(), "20:00");
    if (eve > now + 15 * 60 * 1000 && eve - now > 60 * 1000) return eve;
    return now + 2 * 60 * 60 * 1000;
  }
  const morningTime = (settings.morning && settings.morning.time) || "07:00";
  return localMsAt(addDaysIso(todayIso(), 1), morningTime);
}
function createReminderSnooze(action, data) {
  ensureRemState();
  const found = data && data.entryId ? findCalendarEntryById(data.entryId) : null;
  if (!found) { toast("Allenamento non trovato in calendario."); return; }
  if (found.entry.completed) { toast("Allenamento già completato."); return; }
  const now = Date.now();
  const settings = getReminderSettings();
  let when = reminderActionSnoozeTime(action, now);
  const adjusted = adjustForQuiet(when, now, settings.quiet);
  if (adjusted === null) {
    addReminderLog("skipped", (data && data.title) || "Promemoria", (data && data.body) || "", when);
    saveRemState(); renderReminderLog();
    toast("Ore di silenzio: promemoria saltato.");
    return;
  }
  when = adjusted;
  if (when <= now + 5000) when = now + 60000;
  const title = (data && data.title) || (calEntryLabel(found.entry) + " ti aspetta");
  const body = (data && data.body) || "";
  remState.snoozes.push({ id: uid("snooze"), entryId: found.entry.id, when, title, body, createdAt: now });
  addReminderLog("snooze", title, body, when);
  saveRemState();
  renderReminderLog();
  toast("Promemoria rinviato: " + fmtDateTime(when), 3500);
  rescheduleReminders(Date.now());
}
function handleReminderNotificationAction(action, data) {
  data = data || {};
  if (data.kind === "test") return;
  const act = action || "open";
  if (act === "done") {
    const found = data.entryId ? findCalendarEntryById(data.entryId) : null;
    if (!found) { toast("Allenamento non trovato in calendario."); return; }
    if (found.entry.completed) { toast("Era già segnato come fatto."); return; }
    found.entry.completed = true;
    saveCalendar();
    if (state.currentView === "calendar") renderCalendar();
    addReminderLog("action", "Segnato fatto", calEntryLabel(found.entry) + " · " + fmtDate(found.dateStr), Date.now());
    saveRemState(); renderReminderLog();
    toast("Segnato come fatto: " + calEntryLabel(found.entry) + ".");
    return;
  }
  if (act === "snooze1h" || act === "snoozeEve" || act === "snoozeMorning") { createReminderSnooze(act, data); return; }
  openReminderTarget(data.entryId || "");
}
/* Tap on the notification: open the day's plan, or the calendar if the plan
   is gone (deleted, archived or replaced by Cardio/Personalizzato/Rest). */
function openReminderTarget(entryId) {
  const found = entryId ? findCalendarEntryById(entryId) : null;
  if (found && found.entry && found.entry.type === "plan") {
    const plan = state.plans.find(p => p.id === found.entry.planId);
    if (plan && !plan.archived) {
      if (state.currentPlanId !== plan.id) {
        state.currentPlanId = plan.id;
        try { localStorage.setItem(K_LAST_PLAN, plan.id); } catch (e) {}
        loadProgressForCurrentPlan();
      }
      switchView("workout");
      renderDrawer();
      const scroller = $("#view-workout"); if (scroller) scroller.scrollTop = 0;
      return;
    }
  }
  if (found && found.dateStr) {
    const d = new Date(found.dateStr + "T00:00:00");
    calState.year = d.getFullYear(); calState.month = d.getMonth();
  }
  switchView("calendar");
}
/* When the app is opened from a notification click (no tab was alive), the
   service worker puts the action in the URL query. Handle it once, then
   clean the URL. */
function handleReminderUrlAction() {
  let params = null;
  try { params = new URLSearchParams(location.search || ""); } catch (e) { return; }
  const act = params.get("rem_action");
  if (!act) return;
  const data = { entryId: params.get("rem_entry") || "", ruleId: "", kind: params.get("rem_kind") || "" };
  try { history.replaceState(history.state, "", location.pathname + location.hash); } catch (e) {}
  handleReminderNotificationAction(act, data);
}

/* ---- .ics export: the safety net without a server.
   The file uses floating local times (no Z, no TZID) so 07:00 stays 07:00
   on the phone and DST is handled by the phone calendar itself. Each event
   carries VALARM alarms computed from the enabled reminder rules. ---- */
function icsEscapeText(s) {
  return String(s === undefined || s === null ? "" : s).replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}
function icsFoldLine(line) {
  const enc = new TextEncoder();
  const chars = Array.from(String(line));
  let out = "", cur = "";
  for (const ch of chars) {
    if (enc.encode(cur + ch).length > 74) { out += cur + "\r\n "; cur = ch; }
    else cur += ch;
  }
  return out + cur;
}
function icsPad2(n) { return String(n).padStart(2, "0"); }
function icsUtcStamp(ms) { return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z").replace(/[-:]/g, ""); }
function icsLocalStamp(ms) { const d = new Date(ms); return "" + d.getFullYear() + icsPad2(d.getMonth() + 1) + icsPad2(d.getDate()) + "T" + icsPad2(d.getHours()) + icsPad2(d.getMinutes()) + "00"; }
function icsDateStamp(iso) { return String(iso || "").replace(/-/g, ""); }
function icsAlarmTrigger(eventStartMs, remindMs) {
  const diffMin = Math.round((eventStartMs - remindMs) / 60000);
  if (diffMin >= 0) return "-PT" + diffMin + "M";
  return "PT" + Math.abs(diffMin) + "M";
}
function buildRemindersIcs() {
  const settings = getReminderSettings();
  const now = Date.now();
  const today = todayIso();
  const quiet = settings.quiet;
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MyCalisthenicsApp//Promemoria allenamenti//IT", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:" + icsEscapeText("MyCalisthenicsApp – Allenamenti")];
  let events = 0, alarms = 0;
  for (let off = 0; off < 56; off++) {
    const ds = addDaysIso(today, off);
    const entries = calendarEntriesFor(state.calendar[ds]).filter(isRemindableEntry);
    entries.forEach(entry => {
      const eid = reminderEntryId(entry, ds);
      const hasTime = parseTimeMinutes(entry.time) !== null;
      const eventStartMs = hasTime ? localMsAt(ds, entry.time) : localMsAt(ds, "00:00");
      const ctx = reminderContextFor(entry, ds);
      const alarmList = [];
      const pushAlarm = (baseWhen, title, body) => {
        let ms = adjustForQuiet(baseWhen, now, quiet);
        if (ms === null) return;
        if (ms < now - 60000) return;
        alarmList.push({ ms, title, body });
      };
      if (settings.dayBefore.enabled) pushAlarm(localMsAt(addDaysIso(ds, -1), settings.dayBefore.time), renderReminderTemplate(REM_TEXT.dayBefore.title, ctx), renderReminderTemplate(REM_TEXT.dayBefore.body, ctx));
      if (settings.morning.enabled) pushAlarm(localMsAt(ds, settings.morning.time), renderReminderTemplate(REM_TEXT.morning.title, ctx), renderReminderTemplate(REM_TEXT.morning.body, ctx));
      const wd = weekdayIndexFromIso(ds);
      settings.custom.forEach(rule => {
        if (!rule.enabled || !rule.types.includes(entry.type) || !rule.weekdays.includes(wd)) return;
        let base = null;
        if (rule.when === "hours") { if (!hasTime) return; base = eventStartMs - rule.hours * 3600000; }
        else base = localMsAt(addDaysIso(ds, -rule.days), rule.time);
        pushAlarm(base, renderReminderTemplate(rule.title || REM_TEXT.custom.title, ctx), renderReminderTemplate(rule.body || "", ctx));
      });
      lines.push("BEGIN:VEVENT");
      lines.push("UID:" + eid + "-" + icsDateStamp(ds) + "@mycalisthenicsapp");
      lines.push("DTSTAMP:" + icsUtcStamp(now));
      if (hasTime) {
        lines.push("DTSTART:" + icsLocalStamp(eventStartMs));
        lines.push("DTEND:" + icsLocalStamp(eventStartMs + 3600000));
      } else {
        lines.push("DTSTART;VALUE=DATE:" + icsDateStamp(ds));
        lines.push("DTEND;VALUE=DATE:" + icsDateStamp(addDaysIso(ds, 1)));
      }
      lines.push("SUMMARY:" + icsEscapeText(calEntryLabel(entry)));
      lines.push("DESCRIPTION:" + icsEscapeText((REM_TYPE_LABELS[entry.type] || "Allenamento") + (hasTime ? " · ore " + entry.time : "")));
      alarmList.forEach(a => {
        lines.push("BEGIN:VALARM");
        lines.push("ACTION:DISPLAY");
        lines.push("DESCRIPTION:" + icsEscapeText(a.title + (a.body ? ": " + a.body : "")));
        lines.push("TRIGGER:" + icsAlarmTrigger(eventStartMs, a.ms));
        lines.push("END:VALARM");
        alarms++;
      });
      lines.push("END:VEVENT");
      events++;
    });
  }
  lines.push("END:VCALENDAR");
  return { text: lines.map(icsFoldLine).join("\r\n") + "\r\n", events, alarms };
}
function exportRemindersIcs() {
  const ics = buildRemindersIcs();
  if (!ics.events) { toast("Nessun allenamento futuro da esportare."); return; }
  const blob = new Blob([ics.text], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mycalisthenicsapp-allenamenti-" + todayIso() + ".ics";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast("Esportati " + ics.events + (ics.events === 1 ? " allenamento" : " allenamenti") + " con " + ics.alarms + (ics.alarms === 1 ? " allarme" : " allarmi") + ".", 3500);
}

/* ---- test notification: one now, one after 10 seconds ----
   Honest limit: if the app is closed or the phone suspends it before the
   second one, the 10 s notification does not arrive. That is exactly what
   the test lets the user check on their own device. */
async function sendReminderTest() {
  if (!reminderSupported()) { toast("Questo browser non supporta le notifiche: usa l'export .ics."); return; }
  let perm = getNotificationPermission();
  if (perm === "default") perm = await requestReminderPermission();
  if (perm !== "granted") {
    renderReminderUI();
    toast(perm === "denied" ? "Notifiche bloccate dal browser: abilita il permesso dalle impostazioni del sito." : "Permesso non concesso.");
    return;
  }
  ensureRemState();
  const now = Date.now();
  const first = { key: "test|1|" + now, kind: "test", title: "Notifica di prova (1 di 2)", body: "Funziona! La seconda arriva tra 10 secondi.", tag: "mca-rem-test-1", entryId: "", ruleId: "test", when: now };
  addReminderLog("test", first.title, first.body, now);
  saveRemState(); renderReminderLog();
  showReminderSystemNotification(first);
  toast("Notifica di prova inviata. La seconda arriva tra 10 secondi.", 3500);
  if (remTestTimer) clearTimeout(remTestTimer);
  remTestTimer = setTimeout(() => {
    remTestTimer = null;
    if (!reminderSupported() || getNotificationPermission() !== "granted") return;
    const t2 = Date.now();
    const second = { key: "test|2|" + t2, kind: "test", title: "Notifica di prova (2 di 2)", body: "Dopo 10 secondi: se la vedi, il tuo telefono consegna le notifiche anche in background.", tag: "mca-rem-test-2", entryId: "", ruleId: "test", when: t2 };
    addReminderLog("test", second.title, second.body, t2);
    saveRemState(); renderReminderLog();
    showReminderSystemNotification(second);
  }, 10000);
}

/* ---- Web Push with app closed: Cloudflare Worker + cron ----
   The app sends the Worker its push subscription and the upcoming reminder
   timestamps (epoch ms, already in local time). The Worker cron sends the
   notification when the time comes, even if the app is closed. */
let pushConfigCache = null;
let pushSyncTimer = null;
let pushLastSig = "";
function defaultPushConfig() { return { workerUrl: "", token: "", enabled: false, publicKey: "", lastSync: 0, lastError: "" }; }
function getPushConfig() {
  if (!pushConfigCache) {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(K_PUSH_CONFIG) || "null"); } catch (e) { raw = null; }
    const def = defaultPushConfig();
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      def.workerUrl = typeof raw.workerUrl === "string" ? raw.workerUrl : "";
      def.token = typeof raw.token === "string" ? raw.token : "";
      def.enabled = raw.enabled === true;
      def.publicKey = typeof raw.publicKey === "string" ? raw.publicKey : "";
      def.lastSync = Number(raw.lastSync) || 0;
      def.lastError = typeof raw.lastError === "string" ? raw.lastError : "";
    }
    pushConfigCache = def;
  }
  return pushConfigCache;
}
function savePushConfig() { try { localStorage.setItem(K_PUSH_CONFIG, JSON.stringify(getPushConfig())); } catch (e) {} }
function normalizeWorkerUrl(v) {
  let s = String(v || "").trim();
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  s = s.replace(/\/+$/, "");
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && !(u.protocol === "http:" && /^(localhost|127\.0\.0\.1)$/.test(u.hostname))) return "";
    return u.origin + u.pathname.replace(/\/+$/, "");
  } catch (e) { return ""; }
}
function pushCloudSupported() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
function pushCloudActive() {
  const c = getPushConfig();
  return !!(c.enabled && c.workerUrl && c.token && !c.lastError && reminderActive() && pushCloudSupported());
}
function pushAuthHeaders(c, extra) {
  const h = Object.assign({}, extra || {});
  if (c && c.token) h["X-MCA-Token"] = c.token;
  return h;
}
function pushB64UrlBytes(s) {
  const str = String(s || "").replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(str + "=".repeat((4 - str.length % 4) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function pushBytesEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
function collectPushReminders() {
  ensureRemState();
  const now = Date.now();
  const settings = getReminderSettings();
  if (!settings.enabled || !reminderActive()) return [];
  const list = collectReminderCandidates(now).filter(it => it && it.when > now + 1000 && !remState.fired[it.key]);
  list.sort((a, b) => a.when - b.when);
  return list.slice(0, 300).map(it => ({
    key: String(it.key || ""), when: Math.round(it.when),
    title: String(it.title || "Promemoria allenamento").slice(0, 160),
    body: String(it.body || "").slice(0, 400),
    tag: String(it.tag || "").slice(0, 200),
    entryId: String(it.entryId || "").slice(0, 200),
    ruleId: String(it.ruleId || "").slice(0, 200),
    kind: String(it.kind || "").slice(0, 40)
  }));
}
async function getPushSubscriptionSafe() {
  if (!("serviceWorker" in navigator)) return null;
  try { const reg = await navigator.serviceWorker.ready; return await reg.pushManager.getSubscription(); } catch (e) { return null; }
}
function schedulePushCloudSync() {
  const c = getPushConfig();
  if (!c.enabled || !c.workerUrl) return;
  if (pushSyncTimer) clearTimeout(pushSyncTimer);
  pushSyncTimer = setTimeout(() => { pushSyncTimer = null; syncPushCloudNow(false).catch(() => {}); }, 900);
}
async function syncPushCloudNow(force) {
  const c = getPushConfig();
  if (!c.enabled || !c.workerUrl || !c.token || !pushCloudSupported()) return false;
  const sub = await getPushSubscriptionSafe();
  if (!sub) { c.lastError = "Sottoscrizione push non trovata: tocca Attiva."; savePushConfig(); renderPushCloudUI(); return false; }
  const reminders = collectPushReminders();
  const subJson = typeof sub.toJSON === "function" ? sub.toJSON() : { endpoint: sub.endpoint, keys: { p256dh: "", auth: "" } };
  const sig = JSON.stringify([sub.endpoint, reminders.map(r => [r.key, r.when, r.title, r.body])]);
  if (!force && sig === pushLastSig) return true;
  try {
    const res = await fetch(c.workerUrl + "/sync", { method: "POST", headers: pushAuthHeaders(c, { "Content-Type": "application/json" }), body: JSON.stringify({ subscription: subJson, reminders }) });
    if (res.status === 401) { c.lastError = "Token non valido: usa lo stesso valore di PUSH_TOKEN su Cloudflare."; savePushConfig(); renderPushCloudUI(); return false; }
    if (!res.ok) throw new Error("HTTP " + res.status);
    pushLastSig = sig;
    c.lastSync = Date.now(); c.lastError = ""; savePushConfig(); renderPushCloudUI();
    return true;
  } catch (e) {
    c.lastError = "Worker non raggiungibile. Controlla l'indirizzo e che sia pubblicato."; savePushConfig(); renderPushCloudUI();
    return false;
  }
}
async function activatePushCloud() {
  if (!pushCloudSupported()) { toast("Questo browser non supporta le notifiche push. Su iPhone aggiungi l'app alla schermata Home (iOS 16.4 o successivo)."); renderPushCloudUI(); return; }
  const input = $("#pushWorkerUrl");
  const tokenInput = $("#pushToken");
  const url = normalizeWorkerUrl(input ? input.value : getPushConfig().workerUrl);
  const token = String((tokenInput ? tokenInput.value : getPushConfig().token) || "").trim();
  if (!url) { toast("Inserisci l'indirizzo https del Worker Cloudflare."); return; }
  if (!token) { toast("Inserisci il token segreto (PUSH_TOKEN)."); return; }
  const perm = await requestReminderPermission();
  if (perm !== "granted") { toast(perm === "denied" ? "Notifiche bloccate dal browser." : "Permesso notifiche non concesso."); renderPushCloudUI(); return; }
  const c = getPushConfig();
  c.workerUrl = url; c.token = token; c.lastError = ""; savePushConfig(); renderPushCloudUI();
  try {
    const cfgRes = await fetch(url + "/config", { cache: "no-store", headers: pushAuthHeaders(c) });
    if (cfgRes.status === 401) throw new Error("token");
    if (!cfgRes.ok) throw new Error("config");
    const cfg = await cfgRes.json();
    const pubKey = String((cfg && cfg.publicKey) || "");
    if (!pubKey) throw new Error("publicKey");
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    const keyBytes = pushB64UrlBytes(pubKey);
    if (sub) {
      const curKey = sub.options && sub.options.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : null;
      if (!curKey || !pushBytesEqual(curKey, keyBytes)) { await sub.unsubscribe(); sub = null; }
    }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes });
    c.publicKey = pubKey; c.enabled = true; c.lastError = ""; savePushConfig();
    pushLastSig = "";
    const ok = await syncPushCloudNow(true);
    if (!ok) throw new Error("sync");
    renderReminderUI();
    toast("Notifiche ad app chiusa attivate.");
  } catch (e) {
    const tokenErr = e && e.message === "token";
    if (!tokenErr && /^Token non valido/.test(c.lastError || "")) {
      c.enabled = false; savePushConfig(); renderPushCloudUI();
      toast("Token non valido: controlla il token nell'app e PUSH_TOKEN su Cloudflare.");
      return;
    }
    c.enabled = false; c.lastError = tokenErr ? "Token non valido: usa lo stesso valore di PUSH_TOKEN su Cloudflare." : "Attivazione non riuscita. Controlla l'indirizzo del Worker."; savePushConfig(); renderPushCloudUI();
    toast(tokenErr ? "Token non valido." : "Attivazione non riuscita: controlla che il Worker sia pubblicato.");
  }
}
async function deactivatePushCloud() {
  const c = getPushConfig();
  const sub = await getPushSubscriptionSafe();
  if (sub) {
    if (c.workerUrl) {
      try { await fetch(c.workerUrl + "/unsubscribe", { method: "POST", headers: pushAuthHeaders(c, { "Content-Type": "application/json" }), body: JSON.stringify({ endpoint: sub.endpoint }) }); } catch (e) {}
    }
    try { await sub.unsubscribe(); } catch (e) {}
  }
  c.enabled = false; c.lastSync = 0; c.lastError = ""; savePushConfig(); pushLastSig = ""; renderReminderUI();
  if (remEngineReady) rescheduleReminders(Date.now());
  toast("Notifiche ad app chiusa disattivate.");
}
async function sendPushCloudTest() {
  const c = getPushConfig();
  if (!c.enabled || !c.workerUrl) { toast("Prima attiva le notifiche ad app chiusa."); return; }
  const sub = await getPushSubscriptionSafe();
  if (!sub) { toast("Sottoscrizione push non trovata: tocca Attiva."); return; }
  try {
    const res = await fetch(c.workerUrl + "/test", { method: "POST", headers: pushAuthHeaders(c, { "Content-Type": "application/json" }), body: JSON.stringify({ endpoint: sub.endpoint }) });
    if (res.status === 401) { toast("Token non valido: controlla il token nell'app e PUSH_TOKEN su Cloudflare."); return; }
    if (!res.ok) throw new Error("HTTP " + res.status);
    toast("Prova inviata dal Worker: dovrebbe arrivare anche con l'app chiusa.", 4000);
  } catch (e) { toast("Prova non riuscita: controlla il Worker."); }
}
function renderPushCloudUI() {
  const block = $("#pushCloudBlock");
  if (!block) return;
  const c = getPushConfig();
  const input = $("#pushWorkerUrl");
  if (input && document.activeElement !== input) input.value = c.workerUrl;
  const tokenInput = $("#pushToken");
  if (tokenInput && document.activeElement !== tokenInput) tokenInput.value = c.token || "";
  const status = $("#pushCloudStatus");
  const activateBtn = $("#btnPushActivate"), testBtn = $("#btnPushTestServer"), deactivateBtn = $("#btnPushDeactivate");
  if (activateBtn) activateBtn.textContent = c.enabled ? "Riattiva" : "Attiva";
  if (testBtn) testBtn.classList.toggle("hidden", !c.enabled);
  if (deactivateBtn) deactivateBtn.classList.toggle("hidden", !c.enabled);
  if (status) {
    if (!pushCloudSupported()) status.textContent = "Questo browser non supporta le notifiche push. Su iPhone serve l'app aggiunta alla schermata Home (iOS 16.4+).";
    else if (!c.workerUrl) status.textContent = "Non configurato. Incolla l'indirizzo del Worker e tocca Attiva.";
    else if (!c.enabled) status.textContent = c.lastError ? c.lastError : "Configurato ma spento. Tocca Attiva per ricevere i promemoria ad app chiusa.";
    else if (!c.token) status.textContent = "Manca il token segreto. Incollalo qui sopra e tocca Attiva.";
    else if (!reminderActive()) status.textContent = "Worker pronto, ma i promemoria o il permesso notifiche sono spenti qui sopra.";
    else if (c.lastError) status.textContent = c.lastError;
    else status.textContent = "Attivo: i promemoria vengono inviati dal Worker Cloudflare anche con l'app chiusa." + (c.lastSync ? " Ultimo aggiornamento: " + fmtDateTime(c.lastSync) + "." : "");
  }
}

/* ---- Settings UI ---- */
const REM_LOG_KIND_LABEL = { planned: "Programmato", sent: "Inviato", missed: "Perso", snooze: "Rinviato", skipped: "Saltato", test: "Prova", action: "Azione" };
function reminderRuleSummary(rule) {
  const when = rule.when === "hours"
    ? rule.hours + (rule.hours === 1 ? " ora prima" : " ore prima") + " (se la voce ha un orario)"
    : (rule.days === 0 ? "Il giorno stesso" : rule.days === 1 ? "1 giorno prima" : rule.days + " giorni prima") + " alle " + rule.time;
  const days = rule.weekdays.length >= 7 ? "tutti i giorni" : (rule.weekdays.length ? rule.weekdays.map(i => REM_WEEKDAY_SHORT[i]).join(", ") : "nessun giorno");
  const types = rule.types.length ? rule.types.map(t => REM_TYPE_LABELS[t] || t).join(", ") : "nessun tipo";
  return when + " · " + days + " · " + types;
}
function renderReminderUI() {
  const settings = getReminderSettings();
  const supported = reminderSupported();
  const perm = getNotificationPermission();
  const active = reminderActive();
  const badge = $("#remAccStatus");
  if (badge) {
    badge.textContent = !supported ? "Non supportato" : (perm === "denied" ? "Permesso negato" : (active ? "Attivi" : "Spenti"));
    badge.className = "rem-acc-status" + ((!supported || perm === "denied") ? " warn" : (active ? " on" : ""));
  }
  const pill = $("#remPermPill"), permText = $("#remPermText");
  if (pill) {
    pill.textContent = !supported ? "Non supportato" : perm === "granted" ? "Concesso" : perm === "denied" ? "Negato" : "Non richiesto";
    pill.className = "rem-pill" + (perm === "granted" ? " granted" : (perm === "denied" ? " denied" : ""));
  }
  if (permText) {
    permText.textContent = !supported
      ? "Questo browser non supporta le notifiche."
      : perm === "granted" ? "Permesso concesso: il browser può mostrare le notifiche dell'app."
      : perm === "denied" ? "Permesso negato: il browser blocca le notifiche di questo sito."
      : "Permesso non richiesto: si chiede solo quando tocchi tu.";
  }
  const permBtn = $("#remPermBtn");
  if (permBtn) permBtn.classList.toggle("hidden", !(supported && perm === "default"));
  const platHint = $("#remPlatformHint");
  if (platHint) {
    let hint = "";
    if (!supported) hint = "Questo browser non supporta le notifiche. Puoi comunque usare l'esportazione .ics qui sotto: è il calendario del telefono a inviare gli avvisi.";
    else if (reminderIsIOS()) hint = reminderIsStandalone()
      ? "Su iPhone e iPad le notifiche funzionano con l'app aggiunta alla schermata Home e il permesso concesso. La consegna ad app chiusa non è garantita: per sicurezza usa l'export .ics."
      : "Su iPhone e iPad le notifiche web funzionano solo con l'app aggiunta alla schermata Home (Safari → Condividi → Aggiungi alla schermata Home), da iOS 16.4, con permesso concesso. In alternativa esporta gli allenamenti nel calendario (.ics).";
    platHint.textContent = hint;
    platHint.classList.toggle("hidden", !hint);
  }
  const denied = $("#remDeniedHint");
  if (denied) {
    const show = supported && perm === "denied";
    denied.classList.toggle("hidden", !show);
    if (show) denied.innerHTML = "<strong>Come riattivare le notifiche:</strong> tocca l'icona accanto all'indirizzo (lucchetto o impostazioni del sito) → Notifiche → Consenti. Su iPhone: Impostazioni → Notifiche → MyCalisthenicsApp → Consenti. In alternativa puoi usare l'esportazione .ics nel calendario del telefono.";
  }
  const master = $("#remEnabledToggle");
  if (master) { master.classList.toggle("on", active); master.setAttribute("aria-checked", active ? "true" : "false"); }
  const setToggle = (id, on) => { const b = document.getElementById(id); if (!b) return; b.classList.toggle("on", !!on); b.setAttribute("aria-checked", on ? "true" : "false"); };
  const setTime = (id, val) => { const i = document.getElementById(id); if (i && i.value !== val) i.value = val; };
  setToggle("remDayBeforeToggle", settings.dayBefore.enabled);
  setToggle("remMorningToggle", settings.morning.enabled);
  setToggle("remQuietToggle", settings.quiet.enabled);
  setToggle("remRecoveryToggle", settings.recovery.enabled);
  setTime("remDayBeforeTime", settings.dayBefore.time);
  setTime("remMorningTime", settings.morning.time);
  setTime("remQuietStart", settings.quiet.start);
  setTime("remQuietEnd", settings.quiet.end);
  setTime("remRecoveryTime", settings.recovery.time);
  const qm = $("#remQuietMode"); if (qm && qm.value !== settings.quiet.mode) qm.value = settings.quiet.mode;
  renderReminderCustomList();
  renderReminderLog();
  renderPushCloudUI();
}
function renderReminderCustomList() {
  const wrap = $("#remCustomList");
  if (!wrap) return;
  const settings = getReminderSettings();
  wrap.innerHTML = "";
  if (!settings.custom.length) { wrap.appendChild(el("div", "rem-rule-empty", "Nessun promemoria personalizzato. I due predefiniti qui sopra sono già pronti.")); return; }
  settings.custom.forEach(rule => {
    const row = el("div", "card-row rem-rule-card");
    row.innerHTML = `<div class="r-info"><div class="r-title">${escapeHtml(rule.name)}</div><div class="r-sub">${escapeHtml(reminderRuleSummary(rule))}</div></div>`;
    const actions = el("div", "r-actions");
    const toggle = el("button", "toggle-switch" + (rule.enabled ? " on" : ""));
    toggle.type = "button"; toggle.setAttribute("role", "switch"); toggle.setAttribute("aria-checked", rule.enabled ? "true" : "false"); toggle.setAttribute("aria-label", "Attiva " + rule.name);
    toggle.addEventListener("click", () => { rule.enabled = !rule.enabled; afterReminderSettingsChange(); });
    const editBtn = el("button", "icon-mini", "✎"); editBtn.title = "Modifica promemoria"; editBtn.setAttribute("aria-label", "Modifica promemoria");
    editBtn.addEventListener("click", () => openReminderRuleForm(rule.id));
    const delBtn = el("button", "icon-mini danger", "🗑"); delBtn.title = "Elimina promemoria"; delBtn.setAttribute("aria-label", "Elimina promemoria");
    delBtn.addEventListener("click", () => { settings.custom = settings.custom.filter(r => r.id !== rule.id); afterReminderSettingsChange(); toast("Promemoria eliminato."); });
    actions.appendChild(toggle); actions.appendChild(editBtn); actions.appendChild(delBtn);
    row.appendChild(actions);
    wrap.appendChild(row);
  });
}
function renderReminderLog() {
  const wrap = $("#remLogList");
  if (!wrap) return;
  ensureRemState();
  wrap.innerHTML = "";
  const log = (remState.log || []).slice(0, 20);
  if (!log.length) { wrap.appendChild(el("div", "rem-log-empty", "Nessun promemoria registrato.")); return; }
  log.forEach(entry => {
    const row = el("div", "rem-log-row " + (entry.kind || ""));
    row.innerHTML = `<div class="rem-log-meta"><span class="rem-log-kind">${escapeHtml(REM_LOG_KIND_LABEL[entry.kind] || entry.kind || "")}</span><span>${escapeHtml(fmtDateTime(entry.when || entry.at))}</span></div><div class="rem-log-title">${escapeHtml(entry.title || "")}</div>${entry.body ? `<div class="rem-log-body">${escapeHtml(entry.body)}</div>` : ""}`;
    wrap.appendChild(row);
  });
}

/* ---- custom reminder editor (bottom sheet) ----
   Live preview uses the next real calendar entry; if the calendar has no
   upcoming workout it falls back to sample values and says so. */
function reminderVariableListHtml() {
  return REM_VARIABLES.map(([token, desc]) => `<div class="rem-var"><code data-var="${escapeHtml(token)}">${escapeHtml(token)}</code><span>${escapeHtml(desc)}</span></div>`).join("");
}
function findNextRemindableEntry() {
  const today = todayIso();
  for (let off = 0; off < 60; off++) {
    const ds = addDaysIso(today, off);
    const list = calendarEntriesFor(state.calendar[ds]).filter(isRemindableEntry);
    if (list.length) return { ds, entry: list[0] };
  }
  return null;
}
function reminderSampleContext() {
  const plan = state.plans.find(p => p && !p.archived) || null;
  const ds = todayIso();
  const entry = { id: "sample", type: "plan", planId: plan ? plan.id : "", time: "" };
  const ctx = reminderContextFor(entry, ds);
  if (!plan) { ctx.scheda = "Scheda di esempio"; ctx.esercizi = "6"; ctx.serie = "18"; }
  return ctx;
}
function openReminderRuleForm(ruleId) {
  const settings = getReminderSettings();
  const existing = ruleId ? settings.custom.find(r => r.id === ruleId) : null;
  const draft = existing ? JSON.parse(JSON.stringify(existing)) : {
    id: uid("rule"), name: "", enabled: true, when: "days", days: 1, time: "18:00", hours: 2,
    weekdays: [0, 1, 2, 3, 4, 5, 6], types: ["plan", "cardio", "custom"], title: REM_TEXT.custom.title, body: REM_TEXT.custom.body
  };
  const selectedDays = new Set(draft.weekdays);
  const selectedTypes = new Set(draft.types);

  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", existing ? "Modifica promemoria" : "Nuovo promemoria"));

  const nameF = el("div", "field", '<label for="remRuleName">Nome</label>');
  const nameI = el("input"); nameI.type = "text"; nameI.id = "remRuleName"; nameI.placeholder = "Es. Promemoria pre-serata"; nameI.value = draft.name || "";
  nameF.appendChild(nameI); content.appendChild(nameF);

  const whenF = el("div", "field", '<label for="remRuleWhen">Momento</label>');
  const whenI = el("select"); whenI.id = "remRuleWhen";
  [["days", "Giorni prima, a un'ora fissa"], ["hours", "Ore prima (se la voce ha un orario)"]].forEach(([v, l]) => { const o = document.createElement("option"); o.value = v; o.textContent = l; whenI.appendChild(o); });
  whenI.value = draft.when; whenF.appendChild(whenI); content.appendChild(whenF);

  const daysRow = el("div", "field-row");
  const daysF = el("div", "field", '<label for="remRuleDays">Giorni prima</label>');
  const daysI = el("input"); daysI.type = "number"; daysI.id = "remRuleDays"; daysI.min = "0"; daysI.max = "14"; daysI.inputMode = "numeric"; daysI.value = String(draft.days);
  daysF.appendChild(daysI); daysRow.appendChild(daysF);
  const timeF = el("div", "field", '<label for="remRuleTime">Ora</label>');
  const timeI = el("input"); timeI.type = "time"; timeI.id = "remRuleTime"; timeI.value = draft.time;
  timeF.appendChild(timeI); daysRow.appendChild(timeF);
  content.appendChild(daysRow);

  const hoursF = el("div", "field", '<label for="remRuleHours">Ore prima</label>');
  const hoursI = el("input"); hoursI.type = "number"; hoursI.id = "remRuleHours"; hoursI.min = "1"; hoursI.max = "48"; hoursI.inputMode = "numeric"; hoursI.value = String(draft.hours);
  hoursF.appendChild(hoursI);
  hoursF.appendChild(el("div", "gen-hint", "Si applica solo alle voci di calendario con un orario; per le altre questa regola non parte."));
  content.appendChild(hoursF);

  const daysChipsF = el("div", "field", "<label>Giorni della settimana</label>");
  const chipsWrap = el("div", "cal-rec-days");
  REM_WEEKDAY_SHORT.forEach((label, idx) => {
    const chip = el("button", "day-chip" + (selectedDays.has(idx) ? " active" : ""), label);
    chip.type = "button"; chip.setAttribute("aria-pressed", selectedDays.has(idx) ? "true" : "false");
    chip.addEventListener("click", () => { if (selectedDays.has(idx)) selectedDays.delete(idx); else selectedDays.add(idx); chip.classList.toggle("active", selectedDays.has(idx)); chip.setAttribute("aria-pressed", selectedDays.has(idx) ? "true" : "false"); });
    chipsWrap.appendChild(chip);
  });
  daysChipsF.appendChild(chipsWrap); content.appendChild(daysChipsF);

  const typesF = el("div", "field", "<label>Tipi inclusi</label>");
  const typesWrap = el("div", "rem-type-chips");
  REM_TYPES.forEach(t => {
    const chip = el("button", "rem-type-chip" + (selectedTypes.has(t) ? " active" : ""), REM_TYPE_LABELS[t]);
    chip.type = "button"; chip.setAttribute("aria-pressed", selectedTypes.has(t) ? "true" : "false");
    chip.addEventListener("click", () => { if (selectedTypes.has(t)) selectedTypes.delete(t); else selectedTypes.add(t); chip.classList.toggle("active", selectedTypes.has(t)); chip.setAttribute("aria-pressed", selectedTypes.has(t) ? "true" : "false"); });
    typesWrap.appendChild(chip);
  });
  typesF.appendChild(typesWrap);
  typesF.appendChild(el("div", "gen-hint", "Rest day e voci già completate non generano mai promemoria."));
  content.appendChild(typesF);

  const titleF = el("div", "field", '<label for="remRuleTitle">Titolo</label>');
  const titleI = el("input"); titleI.type = "text"; titleI.id = "remRuleTitle"; titleI.maxLength = 120; titleI.value = draft.title || "";
  titleF.appendChild(titleI); content.appendChild(titleF);

  const bodyF = el("div", "field", '<label for="remRuleBody">Testo</label>');
  const bodyI = el("textarea"); bodyI.id = "remRuleBody"; bodyI.rows = 3; bodyI.maxLength = 400; bodyI.value = draft.body || "";
  bodyF.appendChild(bodyI); content.appendChild(bodyF);

  content.appendChild(el("div", "subblock-header", "<span>VARIABILI DISPONIBILI</span>"));
  const varsWrap = el("div", "rem-vars");
  varsWrap.innerHTML = reminderVariableListHtml();
  content.appendChild(varsWrap);
  content.appendChild(el("div", "gen-hint", "Tocca una variabile per inserirla nel campo attivo. Niente dati del diario: la notifica si legge sulla schermata di blocco."));

  const prevWrap = el("div", "rem-preview");
  prevWrap.innerHTML = '<div class="rem-preview-title" id="remRulePrevTitle"></div><div class="rem-preview-body" id="remRulePrevBody"></div><div class="rem-preview-hint" id="remRulePrevHint"></div>';
  content.appendChild(prevWrap);

  let lastFocused = titleI;
  nameI.addEventListener("focus", () => { lastFocused = nameI; });
  titleI.addEventListener("focus", () => { lastFocused = titleI; });
  bodyI.addEventListener("focus", () => { lastFocused = bodyI; });

  function updatePreview() {
    const next = findNextRemindableEntry();
    const ctx = next ? reminderContextFor(next.entry, next.ds) : reminderSampleContext();
    const titleTpl = titleI.value.trim() || REM_TEXT.custom.title;
    const bodyTpl = bodyI.value;
    const tEl = document.getElementById("remRulePrevTitle"), bEl = document.getElementById("remRulePrevBody"), hEl = document.getElementById("remRulePrevHint");
    if (tEl) tEl.textContent = renderReminderTemplate(titleTpl, ctx) || "(senza titolo)";
    if (bEl) bEl.textContent = renderReminderTemplate(bodyTpl, ctx);
    if (hEl) hEl.textContent = next ? "Anteprima con il prossimo allenamento in calendario: " + calEntryLabel(next.entry) + " · " + fmtDate(next.ds) : "Nessun allenamento in calendario: anteprima con dati di esempio.";
  }
  function syncWhen() {
    const isHours = whenI.value === "hours";
    daysRow.classList.toggle("hidden", isHours);
    hoursF.classList.toggle("hidden", !isHours);
  }
  whenI.addEventListener("change", syncWhen);
  [nameI, daysI, timeI, hoursI, titleI, bodyI].forEach(inp => inp.addEventListener("input", updatePreview));
  varsWrap.addEventListener("click", (e) => {
    const code = e.target && e.target.closest ? e.target.closest("code[data-var]") : null;
    if (!code) return;
    const token = code.getAttribute("data-var") || "";
    const target = lastFocused || bodyI;
    const start = typeof target.selectionStart === "number" ? target.selectionStart : target.value.length;
    const end = typeof target.selectionEnd === "number" ? target.selectionEnd : target.value.length;
    target.value = target.value.slice(0, start) + token + target.value.slice(end);
    try { target.focus(); target.setSelectionRange(start + token.length, start + token.length); } catch (err) {}
    updatePreview();
  });
  syncWhen();
  updatePreview();

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla");
  cancelBtn.addEventListener("click", closeSheet);
  const saveBtn = el("button", "btn-primary", "Salva");
  saveBtn.addEventListener("click", () => {
    if (!selectedDays.size) { toast("Scegli almeno un giorno della settimana."); return; }
    if (!selectedTypes.size) { toast("Scegli almeno un tipo di allenamento."); return; }
    const when = whenI.value === "hours" ? "hours" : "days";
    const days = Math.max(0, Math.min(14, parseInt(daysI.value, 10) || 0));
    const hours = Math.max(1, Math.min(48, parseInt(hoursI.value, 10) || 1));
    const time = sanitizeRemTime(timeI.value, "18:00");
    const rule = {
      id: draft.id,
      name: nameI.value.trim() || "Promemoria",
      enabled: draft.enabled !== false,
      when, days, time, hours,
      weekdays: Array.from(selectedDays).sort((a, b) => a - b),
      types: REM_TYPES.filter(t => selectedTypes.has(t)),
      title: titleI.value.trim() || REM_TEXT.custom.title,
      body: bodyI.value.trim() || REM_TEXT.custom.body
    };
    const s = getReminderSettings();
    const idx = s.custom.findIndex(r => r.id === rule.id);
    if (idx >= 0) s.custom[idx] = rule; else s.custom.push(rule);
    afterReminderSettingsChange();
    closeSheet();
    toast(existing ? "Promemoria aggiornato." : "Promemoria aggiunto.");
  });
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn);
  content.appendChild(actions);
  openSheet();
}

/* ---- wiring, master switch, ticker & init ---- */
async function onRemMasterToggle() {
  const settings = getReminderSettings();
  if (reminderActive()) {
    settings.enabled = false;
    afterReminderSettingsChange();
    toast("Promemoria disattivati.");
    return;
  }
  if (!reminderSupported()) { toast("Questo browser non supporta le notifiche: usa l'export .ics."); renderReminderUI(); return; }
  const perm = await requestReminderPermission();
  if (perm === "granted") {
    settings.enabled = true;
    afterReminderSettingsChange();
    toast("Promemoria attivati.");
  } else {
    settings.enabled = false;
    afterReminderSettingsChange();
    toast(perm === "denied" ? "Permesso negato: le notifiche restano spente. Segui le istruzioni qui sopra o usa l'export .ics." : "Permesso non concesso: i promemoria restano spenti.");
  }
}
function afterReminderSettingsChange() {
  saveReminderSettings();
  rescheduleReminders(Date.now());
  renderReminderUI();
}
function wireReminders() {
  if (remListenersBound) return;
  remListenersBound = true;
  const bind = (id, ev, fn) => { const node = document.getElementById(id); if (node) node.addEventListener(ev, fn); };
  bind("remEnabledToggle", "click", onRemMasterToggle);
  bind("remPermBtn", "click", () => {
    requestReminderPermission().then((perm) => {
      renderReminderUI();
      if (perm === "granted") {
        if (getReminderSettings().enabled) { afterReminderSettingsChange(); toast("Permesso concesso: promemoria attivi."); }
        else toast("Permesso concesso. Ora puoi attivare i promemoria.");
      } else if (perm === "denied") toast("Permesso negato: il browser ha bloccato le notifiche.");
      else toast("Permesso non concesso: i promemoria restano spenti.");
    });
  });
  bind("remDayBeforeToggle", "click", () => { const s = getReminderSettings(); s.dayBefore.enabled = !s.dayBefore.enabled; afterReminderSettingsChange(); });
  bind("remMorningToggle", "click", () => { const s = getReminderSettings(); s.morning.enabled = !s.morning.enabled; afterReminderSettingsChange(); });
  bind("remDayBeforeTime", "change", (e) => { const s = getReminderSettings(); s.dayBefore.time = sanitizeRemTime(e.target.value, s.dayBefore.time); afterReminderSettingsChange(); });
  bind("remMorningTime", "change", (e) => { const s = getReminderSettings(); s.morning.time = sanitizeRemTime(e.target.value, s.morning.time); afterReminderSettingsChange(); });
  bind("remQuietToggle", "click", () => { const s = getReminderSettings(); s.quiet.enabled = !s.quiet.enabled; afterReminderSettingsChange(); });
  bind("remQuietStart", "change", (e) => { const s = getReminderSettings(); s.quiet.start = sanitizeRemTime(e.target.value, s.quiet.start); afterReminderSettingsChange(); });
  bind("remQuietEnd", "change", (e) => { const s = getReminderSettings(); s.quiet.end = sanitizeRemTime(e.target.value, s.quiet.end); afterReminderSettingsChange(); });
  bind("remQuietMode", "change", (e) => { const s = getReminderSettings(); s.quiet.mode = ["advance", "delay", "skip"].includes(e.target.value) ? e.target.value : "delay"; afterReminderSettingsChange(); });
  bind("remRecoveryToggle", "click", () => { const s = getReminderSettings(); s.recovery.enabled = !s.recovery.enabled; afterReminderSettingsChange(); });
  bind("remRecoveryTime", "change", (e) => { const s = getReminderSettings(); s.recovery.time = sanitizeRemTime(e.target.value, s.recovery.time); afterReminderSettingsChange(); });
  bind("btnAddCustomReminder", "click", () => openReminderRuleForm(null));
  bind("btnPushActivate", "click", activatePushCloud);
  bind("btnPushDeactivate", "click", deactivatePushCloud);
  bind("btnPushTestServer", "click", sendPushCloudTest);
  bind("btnRemTest", "click", sendReminderTest);
  bind("btnRemExportIcs", "click", exportRemindersIcs);
  bind("btnRemClearLog", "click", () => { ensureRemState(); remState.log = []; saveRemState(); renderReminderLog(); toast("Registro svuotato."); });
  if (navigator.serviceWorker && typeof navigator.serviceWorker.addEventListener === "function") {
    navigator.serviceWorker.addEventListener("message", (ev) => {
      const d = ev.data;
      if (d && d.type === "mca-reminder-action") handleReminderNotificationAction(d.action, d.data || {});
    });
  }
  renderReminderUI();
}
function bindReminderTickerListeners() {
  if (remTickerBound) return;
  remTickerBound = true;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || !remEngineReady) return;
    renderReminderUI();
    rescheduleReminders(Date.now());
  });
  window.addEventListener("focus", () => { if (remEngineReady) { renderReminderUI(); rescheduleReminders(Date.now()); } });
  window.addEventListener("online", () => { if (remEngineReady) rescheduleReminders(Date.now()); });
  window.addEventListener("pagehide", () => {
    if (!remEngineReady) return;
    const c = getPushConfig();
    if (!c.enabled || !c.workerUrl || !c.token) return;
    if (pushSyncTimer) { clearTimeout(pushSyncTimer); pushSyncTimer = null; }
    syncPushCloudNow(false).catch(() => {});
  });
}
function initReminderEngine() {
  ensureRemState();
  bindReminderTickerListeners();
  handleMissedRemindersOnOpen();
  remEngineReady = true;
  rescheduleReminders(Date.now());
  handleReminderUrlAction();
}
function onCalendarChangedForReminders() {
  if (!remEngineReady) return;
  rescheduleReminders(Date.now());
}

/* Nickname field in Settings (before Aspetto): saved as you type, the
   reminder plan is rebuilt so pending reminders already carry the name. */
function wireNickname() {
  const input = $("#nicknameInput");
  if (!input) return;
  input.value = getNickname();
  let saveTimer = null;
  const apply = (normalize) => {
    const n = setNickname(input.value);
    if (normalize) input.value = n;
    if (remEngineReady) rescheduleReminders(Date.now());
    renderReminderUI();
  };
  input.addEventListener("input", () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => apply(false), 350); });
  input.addEventListener("blur", () => { clearTimeout(saveTimer); apply(true); });
  input.addEventListener("change", () => { clearTimeout(saveTimer); apply(true); });
}

/* =========================================================
   WIRING & INIT
   ========================================================= */
function wireGlobal() {
  $("#btnMenu").addEventListener("click", openDrawer);
  $("#drawerOverlay").addEventListener("click", closeDrawer);
  $("#btnSettings").addEventListener("click", () => switchView("settings"));
  $("#autoRestToggle").addEventListener("click", () => {
    setAutoRestSetting(!getAutoRestSetting());
    syncAutoRestToggleUI();
  });
  $("#notifyToggle").addEventListener("click", () => {
    const currentlyWanted = getNotifyWantedSetting();
    if (currentlyWanted) {
      localStorage.setItem(K_NOTIFY, "0");
      syncNotifyToggleUI();
      return;
    }
    if (!("Notification" in window)) { toast("Le notifiche non sono supportate su questo browser."); return; }
    if (Notification.permission === "granted") {
      localStorage.setItem(K_NOTIFY, "1");
      syncNotifyToggleUI();
      toast("Notifiche attivate.");
    } else if (Notification.permission === "denied") {
      localStorage.setItem(K_NOTIFY, "0");
      syncNotifyToggleUI();
      toast("Notifiche bloccate dal browser. Abilitale dalle impostazioni del sito per usarle.");
    } else {
      Notification.requestPermission().then(perm => {
        if (perm === "granted") { localStorage.setItem(K_NOTIFY, "1"); toast("Notifiche attivate."); }
        else { localStorage.setItem(K_NOTIFY, "0"); toast("Permesso non concesso."); }
        syncNotifyToggleUI();
      });
    }
  });
  const restSoundT = $("#restSoundToggle"), restVibT = $("#restVibrationToggle");
  if (restSoundT) restSoundT.addEventListener("click", () => {
    setRestSoundSetting(!getRestSoundSetting());
    syncRestAlertTogglesUI();
    if (getRestSoundSetting()) { getBeepCtx(); playBeep(1); }
  });
  if (restVibT) restVibT.addEventListener("click", () => {
    if (!("vibrate" in navigator)) { toast("La vibrazione non è supportata su questo browser."); return; }
    setRestVibrationSetting(!getRestVibrationSetting());
    syncRestAlertTogglesUI();
    if (getRestVibrationSetting()) vibratePhone([100]);
  });
  document.querySelectorAll(".nav-tab").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));
  document.querySelectorAll(".subview-tab").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.subview)));
  const drawerClose = $("#drawerCloseBtn");
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if ($("#sheetOverlay").classList.contains("open")) { closeSheet(); return; }
    if ($("#drawer").classList.contains("open")) closeDrawer();
  });
  $("#drawerAddPlan").addEventListener("click", () => { closeDrawer(); openPlanForm(null); });
  $("#btnAddPlanSettings").addEventListener("click", () => openPlanForm(null));
  $("#btnAddGoal").addEventListener("click", () => openGoalForm(null));
  $("#btnAddNote").addEventListener("click", () => openNoteForm(null));
  $("#btnAddTechNote").addEventListener("click", () => openTechNoteForm(null));
  $("#btnAddMaxLift").addEventListener("click", () => openMaxLiftForm(null));
  $("#maxLiftReorderToggle").addEventListener("click", () => {
    maxLiftReorderMode = !maxLiftReorderMode;
    $("#maxLiftReorderToggle").classList.toggle("on", maxLiftReorderMode);
    $("#maxLiftReorderToggle").setAttribute("aria-pressed", maxLiftReorderMode ? "true" : "false");
    renderMaxLiftChips();
  });
  $("#techNotesSearch").addEventListener("input", (e) => { techNotesQuery = e.target.value; renderTechNotes(); });
  $("#calPrev").addEventListener("click", () => { calState.month--; if (calState.month < 0) { calState.month = 11; calState.year--; } renderCalendar(); });
  $("#calNext").addEventListener("click", () => { calState.month++; if (calState.month > 11) { calState.month = 0; calState.year++; } renderCalendar(); });
  const calDupPrevBtn = $("#calDupPrev"), calDupNextBtn = $("#calDupNext"), calDupBtn = $("#calDuplicateWeek");
  if (calDupPrevBtn) calDupPrevBtn.addEventListener("click", () => shiftCalDupWeek(-1));
  if (calDupNextBtn) calDupNextBtn.addEventListener("click", () => shiftCalDupWeek(1));
  if (calDupBtn) calDupBtn.addEventListener("click", duplicateSelectedWeek);
  $("#celebrationCloseBtn").addEventListener("click", hideCelebration);
  $("#btnExportBackup").addEventListener("click", exportBackup);
  const btnPartial = $("#btnExportPartial");
  if (btnPartial) btnPartial.addEventListener("click", openPartialBackupSheet);
  const btnReadShare = $("#btnReadShareLink");
  if (btnReadShare) btnReadShare.addEventListener("click", () => openShareLinkSheet("", ""));
  const btnShareProgress = $("#btnShareProgress");
  if (btnShareProgress) btnShareProgress.addEventListener("click", shareProgressImage);
  const btnShareProgressSettings = $("#btnShareProgressSettings");
  if (btnShareProgressSettings) btnShareProgressSettings.addEventListener("click", shareProgressImage);
  $("#btnImportBackup").addEventListener("click", () => $("#importBackupInput").click());
  $("#importBackupInput").addEventListener("change", () => {
    const f = $("#importBackupInput").files[0];
    if (f) importBackup(f);
    $("#importBackupInput").value = "";
  });
  $("#btnResetPlans").addEventListener("click", () => {
    if (!confirm("Ripristinare le schede di esempio? Le schede personalizzate andranno perse.")) return;
    state.plans = seedPlans(); savePlans();
    state.currentPlanId = state.plans[0].id; localStorage.setItem(K_LAST_PLAN, state.currentPlanId);
    loadProgressForCurrentPlan();
    renderSettingsPlans(); renderDrawer(); renderWorkout();
    toast("Schede ripristinate.");
  });
  $("#sheetOverlay").addEventListener("click", (e) => { if (e.target.id === "sheetOverlay") closeSheet(); });
}

/* =========================================================
   BACKUP — export / import everything stored in localStorage
   ========================================================= */
const K_LAST_BACKUP_EXPORT = "mca_last_backup_export";
const K_STOPWATCH_BEEP = "mca_stopwatch_beep";
const BACKUP_REMINDER_DAYS = 14;
const BACKUP_REMINDER_MS = BACKUP_REMINDER_DAYS * 24 * 60 * 60 * 1000;

function renderBackupStatus() {
  const node = $("#backupStatus");
  if (!node) return;
  const raw = localStorage.getItem(K_LAST_BACKUP_EXPORT);
  const ts = raw ? new Date(raw).getTime() : NaN;
  if (!raw || isNaN(ts)) {
    node.textContent = "Ultimo backup: nessun salvataggio registrato.";
    node.classList.remove("warn");
    return;
  }
  const when = new Date(ts).toLocaleString("it-IT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const elapsed = Date.now() - ts;
  let text = "Ultimo backup: " + when + ".";
  const stale = elapsed > BACKUP_REMINDER_MS;
  if (stale) {
    const days = Math.floor(elapsed / 86400000);
    text += " Sono passati " + days + " giorni: esporta un nuovo backup o attiva quello automatico.";
  }
  node.textContent = text;
  node.classList.toggle("warn", stale);
}

/* =========================================================
   BACKUP REMINDER — a small banner in the Allenamento view when the
   full backup is missing, old, or there are new sessions after it.
   It stays quiet if the weekly auto backup already saved a recent file.
   ========================================================= */
const K_BACKUP_REMINDER_SNOOZE = "mca_backup_reminder_snooze";
const BACKUP_REMINDER_OLD_DAYS = 30;
const BACKUP_REMINDER_SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;
function lastBackupTimeMs() {
  const a = new Date(localStorage.getItem(K_LAST_BACKUP_EXPORT) || 0).getTime() || 0;
  const b = getAutoBackupLast();
  return Math.max(a, b);
}
function autoBackupRecent() {
  if (!getAutoBackupEnabled()) return false;
  const last = getAutoBackupLast();
  return !!last && (Date.now() - last) < 8 * 24 * 60 * 60 * 1000;
}
function hasBackupWorthyData() {
  return (state.sessions || []).length > 0 || state.goals.length > 0 || state.journal.length > 0 || state.techNotes.length > 0 || state.maxLifts.length > 0 || state.plans.length > 1;
}
function backupReminderInfo() {
  if (autoBackupRecent()) return { show: false };
  const last = lastBackupTimeMs();
  const sessions = state.sessions || [];
  if (!last) {
    if (!hasBackupWorthyData()) return { show: false };
    return { show: true, reason: "never", countNew: sessions.length, ageDays: null };
  }
  const ageDays = Math.floor((Date.now() - last) / 86400000);
  const countNew = sessions.filter(s => sessionTime(s) > last).length;
  if (ageDays >= BACKUP_REMINDER_OLD_DAYS) return { show: true, reason: "old", countNew, ageDays };
  if (countNew > 0) return { show: true, reason: "new", countNew, ageDays };
  return { show: false };
}
function buildBackupReminderBanner() {
  const info = backupReminderInfo();
  if (!info.show) return null;
  const snoozedUntil = Number(localStorage.getItem(K_BACKUP_REMINDER_SNOOZE) || 0);
  if (snoozedUntil > Date.now()) return null;
  const box = el("div", "backup-reminder");
  box.setAttribute("role", "note");
  let text = "";
  if (info.reason === "never") {
    text = "Non hai ancora fatto un backup. Se cambi telefono o cancelli i dati del browser perdi schede, diario e progressi.";
  } else if (info.reason === "old") {
    text = "Ultimo backup " + info.ageDays + " giorni fa.";
    if (info.countNew > 0) text += info.countNew === 1 ? " C'è 1 sessione nuova dopo il backup." : " Ci sono " + info.countNew + " sessioni nuove dopo il backup.";
  } else {
    text = info.countNew === 1 ? "C'è 1 sessione nuova dopo l'ultimo backup." : "Ci sono " + info.countNew + " sessioni nuove dopo l'ultimo backup.";
  }
  const msg = el("div", "backup-reminder-text");
  msg.textContent = text + " Salva ora un file di backup.";
  box.appendChild(msg);
  const row = el("div", "backup-reminder-actions");
  const nowBtn = el("button", "btn-primary btn-compact", "Esporta backup"); nowBtn.type = "button";
  nowBtn.addEventListener("click", () => { exportBackup(); renderWorkout(); });
  const laterBtn = el("button", "btn-secondary btn-compact", "Più tardi"); laterBtn.type = "button";
  laterBtn.addEventListener("click", () => {
    localStorage.setItem(K_BACKUP_REMINDER_SNOOZE, String(Date.now() + BACKUP_REMINDER_SNOOZE_MS));
    renderWorkout();
  });
  row.appendChild(nowBtn); row.appendChild(laterBtn);
  box.appendChild(row);
  return box;
}

function parseProgressValue(raw) {
  try {
    const val = JSON.parse(raw || "{}");
    return val && typeof val === "object" && !Array.isArray(val) ? val : {};
  } catch (e) { return {}; }
}
function getProgressSnapshot() {
  const out = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith(K_PROGRESS_PREFIX)) continue;
    const planId = key.slice(K_PROGRESS_PREFIX.length);
    if (!planId) continue;
    const val = parseProgressValue(localStorage.getItem(key));
    if (Object.keys(val).length) out[planId] = val;
  }
  return out;
}
function getSettingsSnapshot() {
  return {
    autoRest: getAutoRestSetting(),
    notifyRest: getNotifyWantedSetting(),
    stopwatchBeep: parseInt(localStorage.getItem(K_STOPWATCH_BEEP) || "0", 10) || 0,
    restSound: getRestSoundSetting(),
    restVibration: getRestVibrationSetting(),
    nickname: getNickname()
  };
}
function buildBackupPayload() {
  saveProgress();
  return {
    app: "MyCalisthenicsApp",
    version: 2,
    exportedAt: new Date().toISOString(),
    plans: state.plans,
    goals: state.goals,
    calendar: state.calendar,
    journal: state.journal,
    techNotes: state.techNotes,
    maxLifts: state.maxLifts,
    maxLiftOrder: state.maxLiftOrder,
    planGroupOrder: state.planGroupOrder,
    weeklySchedule: state.weeklySchedule,
    progress: getProgressSnapshot(),
    exerciseHistory: state.exerciseHistory,
    sessions: state.sessions,
    settings: getSettingsSnapshot(),
    reminderSettings: getReminderSettings(),
    lastPlanId: state.currentPlanId
  };
}
function exportBackup() {
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mycalisthenicsapp-backup-" + todayIso() + ".json";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  localStorage.setItem(K_LAST_BACKUP_EXPORT, payload.exportedAt);
  renderBackupStatus();
  toast("Backup scaricato.");
}

/* =========================================================
   WEEKLY AUTO BACKUP — one fixed file in a folder picked by the user.
   The directory handle lives in IndexedDB; the browser may ask again for
   write permission on a later visit (Android Chrome does not persist it),
   so a small in-app nudge lets the user re-authorise it with one tap.
   ========================================================= */
const AUTO_BACKUP_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;
const AUTO_BACKUP_FILE = "mycalisthenicsapp-backup-auto.json";
const AUTO_BACKUP_DB = "mca_files_v1";
const AUTO_BACKUP_STORE = "handles";
const AUTO_BACKUP_KEY = "backup-folder";
let autoBackupMemoryHandle = null; // session fallback when IndexedDB cannot store the handle
let autoBackupBusy = false;
let autoBackupNeedsPermission = false;

function autoBackupSupported() { return typeof window.showDirectoryPicker === "function"; }
function getAutoBackupEnabled() { return localStorage.getItem(K_AUTO_BACKUP_ENABLED) === "1"; }
function getAutoBackupFolderName() { return localStorage.getItem(K_AUTO_BACKUP_FOLDER) || ""; }
function getAutoBackupLast() {
  const raw = localStorage.getItem(K_AUTO_BACKUP_LAST);
  const ts = raw ? new Date(raw).getTime() : NaN;
  return isNaN(ts) ? 0 : ts;
}
function autoBackupDue() {
  const last = getAutoBackupLast();
  return !last || Date.now() - last >= AUTO_BACKUP_INTERVAL_MS;
}
function openAutoBackupDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) { reject(new Error("IndexedDB non disponibile")); return; }
    const req = indexedDB.open(AUTO_BACKUP_DB, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(AUTO_BACKUP_STORE)) req.result.createObjectStore(AUTO_BACKUP_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Errore IndexedDB"));
  });
}
async function saveFolderHandle(handle) {
  autoBackupMemoryHandle = handle;
  try {
    const db = await openAutoBackupDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(AUTO_BACKUP_STORE, "readwrite");
      tx.objectStore(AUTO_BACKUP_STORE).put(handle, AUTO_BACKUP_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("Errore di scrittura"));
    });
    db.close();
  } catch (e) { /* the in-memory handle still works for this session */ }
}
async function loadFolderHandle() {
  if (autoBackupMemoryHandle) return autoBackupMemoryHandle;
  try {
    const db = await openAutoBackupDB();
    const handle = await new Promise((resolve, reject) => {
      const tx = db.transaction(AUTO_BACKUP_STORE, "readonly");
      const req = tx.objectStore(AUTO_BACKUP_STORE).get(AUTO_BACKUP_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error("Errore di lettura"));
    });
    db.close();
    if (handle) autoBackupMemoryHandle = handle;
    return handle || null;
  } catch (e) { return null; }
}
async function ensureFolderPermission(handle, ask) {
  if (!handle) return false;
  const opts = { mode: "readwrite" };
  try {
    let perm = "granted";
    if (typeof handle.queryPermission === "function") perm = await handle.queryPermission(opts);
    if (perm === "granted") return true;
    if (!ask || typeof handle.requestPermission !== "function") return false;
    perm = await handle.requestPermission(opts);
    return perm === "granted";
  } catch (e) { return false; }
}
async function writeBackupToFolder(handle) {
  const payload = buildBackupPayload();
  // Fixed filename: every run replaces the previous backup, so a single file remains.
  const fileHandle = await handle.getFileHandle(AUTO_BACKUP_FILE, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(JSON.stringify(payload, null, 2));
  await writable.close();
  // Remove any older auto-backup file (for example date-stamped copies).
  try {
    if (typeof handle.entries === "function") {
      for await (const [name, entry] of handle.entries()) {
        if (name !== AUTO_BACKUP_FILE && entry && entry.kind === "file" && /^mycalisthenicsapp-backup-auto.*\.json$/i.test(name)) {
          try { await handle.removeEntry(name); } catch (e) {}
        }
      }
    }
  } catch (e) {}
  const nowIso = new Date().toISOString();
  localStorage.setItem(K_AUTO_BACKUP_LAST, nowIso);
  localStorage.setItem(K_LAST_BACKUP_EXPORT, payload.exportedAt);
  try { localStorage.removeItem(K_AUTO_BACKUP_SNOOZE); } catch (e) {}
  return nowIso;
}
async function runAutoBackup(askPermission) {
  if (autoBackupBusy) return false;
  const handle = await loadFolderHandle();
  if (!handle) {
    if (askPermission) toast("Scegli prima la cartella di destinazione.");
    return false;
  }
  autoBackupBusy = true;
  let ok = false;
  try {
    const granted = await ensureFolderPermission(handle, askPermission);
    if (!granted) {
      if (askPermission) toast("Permesso alla cartella non concesso.");
      return false;
    }
    await writeBackupToFolder(handle);
    ok = true;
    return true;
  } catch (e) {
    if (askPermission) toast("Backup non riuscito: " + (e && e.message ? e.message : "errore di scrittura") + ". Prova a scegliere di nuovo la cartella.");
    return false;
  } finally {
    autoBackupBusy = false;
    if (ok) autoBackupNeedsPermission = false;
    renderBackupStatus();
    renderAutoBackupUI();
    updateAutoBackupNudge();
  }
}
function updateAutoBackupNudge() {
  const nudge = $("#autoBackupNudge");
  if (!nudge) return;
  const snoozed = Number(localStorage.getItem(K_AUTO_BACKUP_SNOOZE) || 0) > Date.now();
  const show = autoBackupNeedsPermission && getAutoBackupEnabled() && autoBackupDue() && !snoozed;
  nudge.classList.toggle("hidden", !show);
}
async function checkScheduledBackup() {
  if (!getAutoBackupEnabled()) { autoBackupNeedsPermission = false; updateAutoBackupNudge(); return; }
  if (!autoBackupSupported()) return;
  const handle = await loadFolderHandle();
  if (!handle) return;
  if (!autoBackupDue()) { autoBackupNeedsPermission = false; updateAutoBackupNudge(); return; }
  const granted = await ensureFolderPermission(handle, false);
  if (granted) {
    autoBackupNeedsPermission = false;
    const ok = await runAutoBackup(false);
    if (ok) toast("Backup settimanale salvato nella cartella scelta.", 3200);
    else autoBackupNeedsPermission = true;
  } else {
    autoBackupNeedsPermission = true;
  }
  updateAutoBackupNudge();
  renderAutoBackupUI();
}
async function chooseAutoBackupFolder() {
  if (!autoBackupSupported()) {
    toast("Questo browser non supporta la scelta della cartella: usa Esporta backup.");
    return;
  }
  try {
    const handle = await window.showDirectoryPicker({ id: "mca-backup", mode: "readwrite", startIn: "documents" });
    await saveFolderHandle(handle);
    localStorage.setItem(K_AUTO_BACKUP_FOLDER, handle.name || "Cartella scelta");
    localStorage.setItem(K_AUTO_BACKUP_ENABLED, "1");
    autoBackupNeedsPermission = false;
    const ok = await runAutoBackup(true);
    renderAutoBackupUI();
    if (ok) toast("Cartella salvata. Backup eseguito ora.");
  } catch (e) {
    if (e && e.name === "AbortError") return;
    toast("Cartella non selezionata: " + (e && e.message ? e.message : "errore") + ".");
  }
}
function renderAutoBackupUI() {
  const supported = autoBackupSupported();
  const enabled = getAutoBackupEnabled();
  const folder = getAutoBackupFolderName();
  const toggle = $("#autoBackupToggle");
  if (toggle) {
    const on = enabled && supported;
    toggle.classList.toggle("on", on);
    toggle.setAttribute("aria-checked", on ? "true" : "false");
    toggle.disabled = !supported;
    toggle.title = supported ? "" : "La scelta della cartella non è supportata su questo browser.";
  }
  const folderEl = $("#autoBackupFolder");
  if (folderEl) folderEl.textContent = folder ? "Cartella: " + folder : "Nessuna cartella scelta";
  const btnFolder = $("#btnChooseBackupFolder"), btnNow = $("#btnAutoBackupNow");
  if (btnFolder) btnFolder.disabled = !supported;
  if (btnNow) btnNow.disabled = !supported || !folder;
  const statusEl = $("#autoBackupStatus"), hintEl = $("#autoBackupHint");
  let status = "";
  let hint = "";
  if (!supported) {
    status = "Non disponibile su questo browser.";
    hint = "La scelta della cartella funziona su Chrome ed Edge (computer e Android aggiornato). In alternativa usa Esporta backup.";
  } else if (!enabled) {
    status = folder ? "Disattivato. Cartella: " + folder + "." : "Disattivato.";
  } else if (!folder) {
    status = "Scegli una cartella per attivarlo.";
  } else {
    const last = getAutoBackupLast();
    const nextStr = new Date(last ? last + AUTO_BACKUP_INTERVAL_MS : Date.now()).toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric" });
    const lastStr = last ? new Date(last).toLocaleString("it-IT", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "mai";
    if (autoBackupNeedsPermission && autoBackupDue()) status = "Da autorizzare: tocca Esegui ora per salvare il backup.";
    else if (autoBackupDue()) status = "Pronto: il prossimo salvataggio parte all'apertura dell'app.";
    else status = "Prossimo backup: " + nextStr + ". Ultimo: " + lastStr + ".";
    hint = "Il file resta uno solo: " + AUTO_BACKUP_FILE + ". Su Android Chrome l'accesso alla cartella può durare una sola sessione: in quel caso l'app mostra un avviso per autorizzarlo con un tocco.";
  }
  if (statusEl) statusEl.textContent = status;
  if (hintEl) hintEl.textContent = hint;
}
function wireAutoBackup() {
  const toggle = $("#autoBackupToggle"), choose = $("#btnChooseBackupFolder"), now = $("#btnAutoBackupNow");
  if (toggle) toggle.addEventListener("click", async () => {
    if (!autoBackupSupported()) { toast("Questo browser non supporta il backup su cartella."); return; }
    if (getAutoBackupEnabled()) {
      localStorage.setItem(K_AUTO_BACKUP_ENABLED, "0");
      autoBackupNeedsPermission = false;
      renderAutoBackupUI(); updateAutoBackupNudge();
      return;
    }
    if (!getAutoBackupFolderName()) { await chooseAutoBackupFolder(); return; }
    localStorage.setItem(K_AUTO_BACKUP_ENABLED, "1");
    const ok = await runAutoBackup(true);
    if (!ok) autoBackupNeedsPermission = autoBackupDue();
    renderAutoBackupUI(); updateAutoBackupNudge();
    if (ok) toast("Backup automatico attivato. Backup salvato ora.");
  });
  if (choose) choose.addEventListener("click", chooseAutoBackupFolder);
  if (now) now.addEventListener("click", async () => {
    if (!getAutoBackupFolderName()) { await chooseAutoBackupFolder(); return; }
    const ok = await runAutoBackup(true);
    if (ok) toast("Backup salvato nella cartella scelta.");
  });
  const nudgeSave = $("#autoBackupNudgeSave"), nudgeDismiss = $("#autoBackupNudgeDismiss");
  if (nudgeSave) nudgeSave.addEventListener("click", async () => {
    const ok = await runAutoBackup(true);
    if (ok) toast("Backup settimanale salvato.");
    else { autoBackupNeedsPermission = true; updateAutoBackupNudge(); renderAutoBackupUI(); }
  });
  if (nudgeDismiss) nudgeDismiss.addEventListener("click", () => {
    // Snooze for one day: the check on the next visit will remind again if still due.
    localStorage.setItem(K_AUTO_BACKUP_SNOOZE, String(Date.now() + 24 * 60 * 60 * 1000));
    updateAutoBackupNudge();
  });
  renderAutoBackupUI();
  updateAutoBackupNudge();
  checkScheduledBackup();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkScheduledBackup(); });
}
function mergeStrings(existing, incoming) {
  if (!Array.isArray(incoming)) return 0;
  let added = 0;
  incoming.forEach(s => { if (s && !existing.includes(s)) { existing.push(s); added++; } });
  return added;
}

/* Import: old backups only have the original fields, so every new field is
   optional. Items are matched by id (or by content for very old entries
   without id) so importing the same file twice adds nothing twice. */
function calendarEntriesFor(dayValue) {
  if (Array.isArray(dayValue)) return dayValue;
  if (dayValue && typeof dayValue === "object") return [dayValue];
  return [];
}
/* Content key for a plan: ignores ids and the archive flag, so the same plan
   coming from another device (for example the starter plan) is recognised. */
function planContentKey(plan) {
  if (!plan || typeof plan !== "object") return "";
  const copy = JSON.parse(JSON.stringify(plan));
  delete copy.archived;
  return JSON.stringify(stripIds(copy));
}
function itemSignature(kind, item) {
  if (!item || typeof item !== "object") return "";
  switch (kind) {
    case "plans": return planContentKey(item);
    case "goals": return JSON.stringify([item.title, item.description, item.startDate, item.targetDate, item.achievedDate, item.maxLiftExercise || "", item.targetValue === undefined ? null : item.targetValue, item.baseValue === undefined ? null : item.baseValue]);
    case "journal": return JSON.stringify([item.title, item.date, item.body, item.weight === undefined || item.weight === null ? "" : item.weight, item.sleep === undefined || item.sleep === null ? "" : item.sleep, item.pain === undefined || item.pain === null ? "" : item.pain, item.energy === undefined || item.energy === null ? "" : item.energy, Array.isArray(item.photos) ? item.photos.map(p => p && p.id || "").join(",") : ""]);
    case "techNotes": return JSON.stringify([item.title, item.date, item.body]);
    case "maxLifts": return JSON.stringify([item.exercise, item.date, item.value, item.unit, item.note]);
    case "calendar": return JSON.stringify([item.type, item.planId, item.label, item.completed]);
    default: {
      const copy = Object.assign({}, item);
      delete copy.id;
      return JSON.stringify(copy);
    }
  }
}
function normalizeIncomingItem(kind, item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const out = Object.assign({}, item);
  if (kind === "calendar" && out.completed === undefined) out.completed = false;
  if (kind === "journal" && out.photos !== undefined) {
    const ph = sanitizePhotos(out.photos);
    if (ph.length) out.photos = ph; else delete out.photos;
  }
  return out;
}
function mergeItems(existing, incoming, kind) {
  if (!Array.isArray(incoming)) return 0;
  let added = 0;
  const ids = new Set();
  const sigs = new Set();
  existing.forEach(x => {
    if (!x || typeof x !== "object") return;
    if (x.id) ids.add(x.id);
    const s = itemSignature(kind, x);
    if (s) sigs.add(s);
  });
  incoming.forEach(raw => {
    const item = normalizeIncomingItem(kind, raw);
    if (!item) return;
    const s = itemSignature(kind, item);
    // Plans with the same content (for example the starter plan of another
    // device) are not added twice, even when their ids differ.
    if (kind === "plans" && s && sigs.has(s)) return;
    if (item.id) {
      if (ids.has(item.id)) return;
      existing.push(item); ids.add(item.id); added++;
      if (s) sigs.add(s);
    } else {
      if (s && sigs.has(s)) return;
      item.id = uid("imp");
      existing.push(item); ids.add(item.id); added++;
      if (s) sigs.add(s);
    }
  });
  return added;
}
function mergeCalendar(existing, incoming) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return 0;
  let added = 0;
  Object.keys(incoming).forEach(dateStr => {
    const entries = calendarEntriesFor(incoming[dateStr]);
    if (!entries.length) return;
    if (!existing[dateStr]) existing[dateStr] = [];
    added += mergeItems(existing[dateStr], entries, "calendar");
  });
  return added;
}
function countCalendarEntries(cal) {
  if (!cal || typeof cal !== "object" || Array.isArray(cal)) return 0;
  let n = 0;
  Object.keys(cal).forEach(ds => { n += calendarEntriesFor(cal[ds]).filter(e => e && typeof e === "object").length; });
  return n;
}
function restoreCalendarFromBackup(cal) {
  const out = {};
  if (!cal || typeof cal !== "object" || Array.isArray(cal)) return out;
  Object.keys(cal).forEach(ds => {
    const list = [];
    calendarEntriesFor(cal[ds]).forEach(raw => {
      const entry = normalizeIncomingItem("calendar", raw);
      if (!entry) return;
      if (!entry.id) entry.id = uid("cal");
      list.push(entry);
    });
    if (list.length) out[ds] = list;
  });
  return out;
}
function previewCalendarMerge(existing, incoming) {
  const copy = {};
  Object.keys(existing).forEach(ds => { copy[ds] = Array.isArray(existing[ds]) ? existing[ds].slice() : []; });
  return mergeCalendar(copy, incoming);
}
function countProgressMapEntries(progressObj) {
  if (!progressObj || typeof progressObj !== "object" || Array.isArray(progressObj)) return 0;
  let n = 0;
  Object.keys(progressObj).forEach(k => { if (k !== "_sets") n++; });
  const sets = progressObj._sets;
  if (sets && typeof sets === "object" && !Array.isArray(sets)) {
    Object.keys(sets).forEach(exId => { if (Array.isArray(sets[exId])) n += sets[exId].filter(s => s && typeof s === "object").length; });
  }
  return n;
}
function countProgressEntries(incoming) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return 0;
  let n = 0;
  Object.keys(incoming).forEach(planId => { n += countProgressMapEntries(incoming[planId]); });
  return n;
}
function mergeProgressObjects(cur, src) {
  let added = 0;
  if (!src || typeof src !== "object" || Array.isArray(src)) return added;
  Object.keys(src).forEach(k => {
    if (k === "_sets") return;
    if (!Object.prototype.hasOwnProperty.call(cur, k)) { cur[k] = src[k]; added++; }
  });
  const srcSets = src._sets;
  if (srcSets && typeof srcSets === "object" && !Array.isArray(srcSets)) {
    let curSets = cur._sets;
    if (!curSets || typeof curSets !== "object" || Array.isArray(curSets)) curSets = {};
    Object.keys(srcSets).forEach(exId => {
      const incomingSets = Array.isArray(srcSets[exId]) ? srcSets[exId].filter(s => s && typeof s === "object") : [];
      if (!incomingSets.length) return;
      const existingSets = Array.isArray(curSets[exId]) ? curSets[exId] : [];
      if (!existingSets.length) {
        curSets[exId] = incomingSets.map(normalizeSetLog);
        added += incomingSets.length;
      }
    });
    if (Object.keys(curSets).length) cur._sets = curSets;
  }
  return added;
}
function previewProgressMerge(incoming) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return 0;
  let added = 0;
  Object.keys(incoming).forEach(planId => {
    const src = incoming[planId];
    if (!planId || !src || typeof src !== "object" || Array.isArray(src)) return;
    const cur = JSON.parse(JSON.stringify(parseProgressValue(localStorage.getItem(K_PROGRESS_PREFIX + planId))));
    added += mergeProgressObjects(cur, src);
  });
  return added;
}
function applyProgressMerge(incoming) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return 0;
  let added = 0;
  Object.keys(incoming).forEach(planId => {
    const src = incoming[planId];
    if (!planId || !src || typeof src !== "object" || Array.isArray(src)) return;
    const key = K_PROGRESS_PREFIX + planId;
    const cur = parseProgressValue(localStorage.getItem(key));
    const n = mergeProgressObjects(cur, src);
    if (n > 0) { added += n; localStorage.setItem(key, JSON.stringify(cur)); }
  });
  return added;
}
function sanitizeExerciseHistory(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  Object.keys(raw).forEach(key => {
    const rec = raw[key];
    if (!rec || typeof rec !== "object" || !Array.isArray(rec.sets)) return;
    const sets = rec.sets.filter(s => s && typeof s === "object").map(normalizeSetLog);
    if (!sets.length) return;
    out[key] = { name: rec.name || key, date: rec.date || "", sets };
  });
  return out;
}
function previewExerciseHistoryMerge(incoming) {
  const hist = sanitizeExerciseHistory(incoming);
  let n = 0;
  Object.keys(hist).forEach(k => { if (!state.exerciseHistory || !state.exerciseHistory[k]) n++; });
  return n;
}
function applyExerciseHistoryMerge(incoming) {
  const hist = sanitizeExerciseHistory(incoming);
  let n = 0;
  if (!state.exerciseHistory || typeof state.exerciseHistory !== "object" || Array.isArray(state.exerciseHistory)) state.exerciseHistory = {};
  Object.keys(hist).forEach(k => { if (!state.exerciseHistory[k]) { state.exerciseHistory[k] = hist[k]; n++; } });
  return n;
}
function clearProgressKeys() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(K_PROGRESS_PREFIX)) keys.push(key);
  }
  keys.forEach(k => localStorage.removeItem(k));
}
function restoreProgressFromBackup(incoming) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return 0;
  let n = 0;
  Object.keys(incoming).forEach(planId => {
    const src = incoming[planId];
    if (!planId || !src || typeof src !== "object" || Array.isArray(src)) return;
    if (Object.keys(src).length) {
      localStorage.setItem(K_PROGRESS_PREFIX + planId, JSON.stringify(src));
      n += countProgressMapEntries(src);
    }
  });
  return n;
}
function truthySetting(v) { return v === true || v === 1 || v === "1" || v === "true"; }
function countBackupSettings(settings) {
  if (!settings || typeof settings !== "object" || Array.isArray(settings)) return 0;
  let n = 0;
  if (settings.autoRest !== undefined) n++;
  if (settings.notifyRest !== undefined) n++;
  if (settings.stopwatchBeep !== undefined && settings.stopwatchBeep !== null && !isNaN(parseInt(settings.stopwatchBeep, 10))) n++;
  if (settings.restSound !== undefined) n++;
  if (settings.restVibration !== undefined) n++;
  if (typeof settings.nickname === "string" && settings.nickname.trim()) n++;
  return n;
}
function previewSettingsApply(settings) {
  if (!settings || typeof settings !== "object" || Array.isArray(settings)) return 0;
  let n = 0;
  if (settings.autoRest !== undefined && localStorage.getItem(K_AUTO_REST) === null) n++;
  if (settings.notifyRest !== undefined && localStorage.getItem(K_NOTIFY) === null) n++;
  if (settings.stopwatchBeep !== undefined && settings.stopwatchBeep !== null && localStorage.getItem(K_STOPWATCH_BEEP) === null) {
    const v = parseInt(settings.stopwatchBeep, 10);
    if (!isNaN(v) && v >= 0) n++;
  }
  if (settings.restSound !== undefined && localStorage.getItem(K_REST_SOUND) === null) n++;
  if (settings.restVibration !== undefined && localStorage.getItem(K_REST_VIBRATION) === null) n++;
  if (typeof settings.nickname === "string" && settings.nickname.trim() && !getNickname()) n++;
  return n;
}
function applySettings(settings) {
  if (!settings || typeof settings !== "object" || Array.isArray(settings)) return 0;
  let n = 0;
  if (settings.autoRest !== undefined && localStorage.getItem(K_AUTO_REST) === null) {
    localStorage.setItem(K_AUTO_REST, truthySetting(settings.autoRest) ? "1" : "0"); n++;
  }
  if (settings.notifyRest !== undefined && localStorage.getItem(K_NOTIFY) === null) {
    localStorage.setItem(K_NOTIFY, truthySetting(settings.notifyRest) ? "1" : "0"); n++;
  }
  if (settings.stopwatchBeep !== undefined && settings.stopwatchBeep !== null && localStorage.getItem(K_STOPWATCH_BEEP) === null) {
    const v = parseInt(settings.stopwatchBeep, 10);
    if (!isNaN(v) && v >= 0) {
      localStorage.setItem(K_STOPWATCH_BEEP, String(v));
      stopwatch.beepIntervalSec = v;
      const beepInput = $("#stopwatchBeepInterval");
      if (beepInput) beepInput.value = v || "";
      n++;
    }
  }
  if (settings.restSound !== undefined && localStorage.getItem(K_REST_SOUND) === null) {
    localStorage.setItem(K_REST_SOUND, truthySetting(settings.restSound) ? "1" : "0"); n++;
  }
  if (settings.restVibration !== undefined && localStorage.getItem(K_REST_VIBRATION) === null) {
    localStorage.setItem(K_REST_VIBRATION, truthySetting(settings.restVibration) ? "1" : "0"); n++;
  }
  if (typeof settings.nickname === "string" && settings.nickname.trim() && !getNickname()) {
    setNickname(settings.nickname);
    const nickInput = document.getElementById("nicknameInput");
    if (nickInput) nickInput.value = getNickname();
    n++;
  }
  return n;
}
function countStringsMissing(existing, incoming) {
  if (!Array.isArray(incoming)) return 0;
  let n = 0;
  incoming.forEach(s => { if (typeof s === "string" && s && !existing.includes(s)) n++; });
  return n;
}
function stripIds(v) {
  if (Array.isArray(v)) return v.map(stripIds);
  if (v && typeof v === "object") {
    const out = {};
    Object.keys(v).sort().forEach(k => { if (k !== "id") out[k] = stripIds(v[k]); });
    return out;
  }
  return v;
}
function isUntouchedSeedPlan(p) {
  if (!p) return false;
  const seed = JSON.parse(JSON.stringify(seedPlans()[0]));
  seed.group = seed.group || "Generale";
  if (seed.estimatedMinutes === undefined) seed.estimatedMinutes = 0;
  if (seed.archived === undefined) seed.archived = false;
  seed.phases.forEach(ph => {
    if (ph.restAfter === undefined) ph.restAfter = 0;
    ph.exercises.forEach(e => { if (e.restAfter === undefined) e.restAfter = 0; if (e.repScheme === undefined) e.repScheme = null; });
  });
  return JSON.stringify(stripIds(p)) === JSON.stringify(stripIds(seed));
}

/* True when the browser holds only the auto-generated starter content, so an
   import can restore the backup as-is instead of merging into the seed plan. */
function isFreshTarget() {
  if (state.goals.length || state.journal.length || state.techNotes.length || state.maxLifts.length || state.maxLiftOrder.length) return false;
  if (Object.keys(state.calendar).some(ds => calendarEntriesFor(state.calendar[ds]).length)) return false;
  if (Object.keys(sanitizeWeeklySchedule(state.weeklySchedule).days).length) return false;
  if (Object.keys(getProgressSnapshot()).length) return false;
  if (Object.keys(state.exerciseHistory || {}).length) return false;
  if ((state.sessions || []).length) return false;
  if (localStorage.getItem(K_AUTO_REST) !== null || localStorage.getItem(K_NOTIFY) !== null || localStorage.getItem(K_STOPWATCH_BEEP) !== null) return false;
  if (localStorage.getItem(K_REST_SOUND) !== null || localStorage.getItem(K_REST_VIBRATION) !== null) return false;
  if (localStorage.getItem(K_REM_SETTINGS) !== null || localStorage.getItem(K_REM_STATE) !== null) return false;
  if (state.plans.length === 0) return true;
  if (state.plans.length !== 1 || !isUntouchedSeedPlan(state.plans[0])) return false;
  if (state.planGroupOrder.length && !(state.planGroupOrder.length === 1 && state.planGroupOrder[0] === "Skills")) return false;
  return true;
}

/* Reminder settings in backup/import.
   - Restore mode (fresh device): the backup settings replace the default ones.
   - Merge mode: if this device never touched reminders, the backup settings are
     applied. If this device already has different reminder settings, they win
     (conflict resolved in favour of the device); only new custom rules that do
     not exist yet are added. The preview says so. */
function reminderRuleSig(r) { return JSON.stringify([r.name, r.enabled, r.when, r.days, r.time, r.hours, r.weekdays, r.types, r.title, r.body]); }
function reminderSettingsCompareKey(s) {
  const n = sanitizeReminderSettings(s);
  return JSON.stringify({ enabled: n.enabled, dayBefore: n.dayBefore, morning: n.morning, quiet: n.quiet, recovery: n.recovery, custom: n.custom.slice().sort((a, b) => String(a.id).localeCompare(String(b.id))) });
}
function reminderNewCustomRules(local, inc) {
  const ids = new Set(local.custom.map(r => r.id));
  const sigs = new Set(local.custom.map(reminderRuleSig));
  const out = [];
  inc.custom.forEach(r => { if (ids.has(r.id) || sigs.has(reminderRuleSig(r))) return; ids.add(r.id); sigs.add(reminderRuleSig(r)); out.push(r); });
  return out;
}
function previewReminderSettings(incoming, restoreMode) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return { count: 0, conflict: false, note: "" };
  const inc = sanitizeReminderSettings(incoming);
  if (restoreMode) return { count: 1, conflict: false, note: "" };
  let rawLocal = null;
  try { rawLocal = localStorage.getItem(K_REM_SETTINGS); } catch (e) {}
  if (rawLocal === null) return { count: 1, conflict: false, note: "" };
  let localRaw = null;
  try { localRaw = JSON.parse(rawLocal); } catch (e) { localRaw = null; }
  const local = sanitizeReminderSettings(localRaw);
  if (reminderSettingsCompareKey(local) === reminderSettingsCompareKey(inc)) return { count: 0, conflict: false, note: "" };
  const add = reminderNewCustomRules(local, inc).length;
  const note = add
    ? "Promemoria: questo backup ha impostazioni diverse. Restano quelle di questo dispositivo; aggiungo " + add + (add === 1 ? " regola personalizzata nuova." : " regole personalizzate nuove.")
    : "Promemoria: questo backup ha impostazioni diverse. Restano quelle di questo dispositivo.";
  return { count: add, conflict: true, note };
}
function applyReminderSettingsImport(incoming, restoreMode) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return { count: 0, conflict: false };
  if (restoreMode) {
    remSettingsCache = sanitizeReminderSettings(incoming);
    try { localStorage.setItem(K_REM_SETTINGS, JSON.stringify(remSettingsCache)); } catch (e) {}
    try { localStorage.removeItem(K_REM_STATE); } catch (e) {}
    remState = null;
    return { count: 1, conflict: false };
  }
  let rawLocal = null;
  try { rawLocal = localStorage.getItem(K_REM_SETTINGS); } catch (e) {}
  const inc = sanitizeReminderSettings(incoming);
  if (rawLocal === null) {
    remSettingsCache = inc;
    try { localStorage.setItem(K_REM_SETTINGS, JSON.stringify(inc)); } catch (e) {}
    return { count: 1, conflict: false };
  }
  let localRaw = null;
  try { localRaw = JSON.parse(rawLocal); } catch (e) { localRaw = null; }
  const local = sanitizeReminderSettings(localRaw);
  if (reminderSettingsCompareKey(local) === reminderSettingsCompareKey(inc)) return { count: 0, conflict: false };
  const add = reminderNewCustomRules(local, inc);
  if (add.length) {
    local.custom = local.custom.concat(add);
    remSettingsCache = local;
    try { localStorage.setItem(K_REM_SETTINGS, JSON.stringify(local)); } catch (e) {}
  }
  return { count: add.length, conflict: true };
}

function buildImportPreview(data) {
  const partialBackup = data.partial === true;
  const freshTarget = isFreshTarget();
  // A partial backup only adds its data: it is never a complete restore, so it
  // keeps the starter plan even on a new device.
  const restoreMode = freshTarget && !partialBackup;
  const counts = { plans: 0, goals: 0, journal: 0, techNotes: 0, maxLifts: 0, calendar: 0, weekly: 0, progress: 0, exerciseHistory: 0, sessions: 0, settings: 0, reminders: 0 };
  let reminderNote = "";
  let reminderConflict = false;
  if (restoreMode) {
    counts.plans = Array.isArray(data.plans) ? data.plans.filter(p => p && typeof p === "object").length : 0;
    counts.goals = Array.isArray(data.goals) ? data.goals.filter(g => g && typeof g === "object").length : 0;
    counts.journal = Array.isArray(data.journal) ? data.journal.filter(n => n && typeof n === "object").length : 0;
    counts.techNotes = Array.isArray(data.techNotes) ? data.techNotes.filter(n => n && typeof n === "object").length : 0;
    counts.maxLifts = Array.isArray(data.maxLifts) ? data.maxLifts.filter(e => e && typeof e === "object").length : 0;
    counts.calendar = countCalendarEntries(data.calendar);
    counts.weekly = countWeeklyScheduleDays(data.weeklySchedule);
    counts.progress = countProgressEntries(data.progress);
    counts.exerciseHistory = Object.keys(sanitizeExerciseHistory(data.exerciseHistory)).length;
    counts.sessions = sanitizeSessionsList(data.sessions).length;
    counts.settings = countBackupSettings(data.settings);
    const remPrev = previewReminderSettings(data.reminderSettings, true);
    counts.reminders = remPrev.count;
    reminderNote = remPrev.note; reminderConflict = remPrev.conflict;
  } else {
    counts.plans = mergeItems(state.plans.slice(), data.plans, "plans");
    counts.goals = mergeItems(state.goals.slice(), data.goals, "goals");
    counts.journal = mergeItems(state.journal.slice(), data.journal, "journal");
    counts.techNotes = mergeItems(state.techNotes.slice(), data.techNotes, "techNotes");
    counts.maxLifts = mergeItems(state.maxLifts.slice(), data.maxLifts, "maxLifts");
    counts.calendar = previewCalendarMerge(state.calendar, data.calendar);
    counts.weekly = previewWeeklyScheduleMerge(data.weeklySchedule);
    counts.progress = previewProgressMerge(data.progress);
    counts.exerciseHistory = previewExerciseHistoryMerge(data.exerciseHistory);
    counts.sessions = mergeItems(state.sessions.slice(), sanitizeSessionsList(data.sessions), "sessions");
    counts.settings = previewSettingsApply(data.settings);
    const remPrev = previewReminderSettings(data.reminderSettings, false);
    counts.reminders = remPrev.count;
    reminderNote = remPrev.note; reminderConflict = remPrev.conflict;
  }
  const rows = [
    { label: "Schede", count: counts.plans },
    { label: "Obiettivi", count: counts.goals },
    { label: "Diario", count: counts.journal },
    { label: "Note tecniche", count: counts.techNotes },
    { label: "Massimali", count: counts.maxLifts },
    { label: "Eventi calendario", count: counts.calendar },
    { label: "Settimana tipo (giorni)", count: counts.weekly },
    { label: "Progressi sessione", count: counts.progress },
    { label: "Ultima volta (storico)", count: counts.exerciseHistory },
    { label: "Storico sessioni", count: counts.sessions },
    { label: "Impostazioni", count: counts.settings },
    { label: "Promemoria allenamento", count: counts.reminders }
  ];
  return { restoreMode, freshTarget, partial: partialBackup, counts, rows, total: rows.reduce((s, r) => s + r.count, 0), reminderNote, reminderConflict };
}

function applyImport(data, restoreMode) {
  const counts = { plans: 0, goals: 0, journal: 0, techNotes: 0, maxLifts: 0, calendar: 0, weekly: 0, progress: 0, exerciseHistory: 0, sessions: 0, settings: 0, reminders: 0 };
  const clone = (v) => JSON.parse(JSON.stringify(v));

  const partialBackup = data.partial === true;
  // Only a complete backup on a fresh device replaces the data. A partial
  // backup always adds its data, so the starter plan is never lost.
  if (restoreMode && !partialBackup) {
    state.plans = (Array.isArray(data.plans) ? clone(data.plans) : []).filter(p => p && typeof p === "object" && !Array.isArray(p));
    state.plans.forEach(p => {
      if (!p.id) p.id = uid("plan");
      if (!p.group) p.group = "Generale";
      if (p.estimatedMinutes === undefined) p.estimatedMinutes = 0;
      if (p.archived === undefined) p.archived = false;
      if (!Array.isArray(p.phases)) p.phases = [];
      p.phases.forEach(ph => {
        if (ph.restAfter === undefined) ph.restAfter = 0;
        if (!Array.isArray(ph.exercises)) ph.exercises = [];
        ph.exercises.forEach(e => {
          if (!e || typeof e !== "object") return;
          if (!e.id) e.id = uid(e.type === "circuit" ? "circuit" : "ex");
          if (e.restAfter === undefined) e.restAfter = 0;
          if (e.repScheme === undefined) e.repScheme = null;
          if (e.type === "circuit") {
            if (!Array.isArray(e.steps)) e.steps = [];
            e.steps.forEach(st => { if (st && typeof st === "object" && !st.id) st.id = uid("cstep"); });
          }
        });
      });
    });

    state.goals = (Array.isArray(data.goals) ? clone(data.goals) : []).filter(g => g && typeof g === "object" && !Array.isArray(g));
    state.goals.forEach(g => { if (!g.id) g.id = uid("goal"); });

    state.journal = (Array.isArray(data.journal) ? clone(data.journal) : []).filter(n => n && typeof n === "object" && !Array.isArray(n));
    state.journal.forEach((n, i) => { if (!n.id) n.id = uid("note"); if (!n.createdAt) n.createdAt = i; });

    state.techNotes = (Array.isArray(data.techNotes) ? clone(data.techNotes) : []).filter(n => n && typeof n === "object" && !Array.isArray(n));
    state.techNotes.forEach(n => { if (!n.id) n.id = uid("tnote"); });

    state.maxLifts = (Array.isArray(data.maxLifts) ? clone(data.maxLifts) : []).filter(e => e && typeof e === "object" && !Array.isArray(e));
    state.maxLifts.forEach((e, i) => { if (!e.id) e.id = uid("pr"); if (!e.createdAt) e.createdAt = i; if (e.unit === undefined) e.unit = ""; if (e.note === undefined) e.note = ""; });

    state.calendar = restoreCalendarFromBackup(data.calendar);
    state.weeklySchedule = sanitizeWeeklySchedule(data.weeklySchedule);
    counts.weekly = countWeeklyScheduleDays(state.weeklySchedule);

    state.maxLiftOrder = Array.isArray(data.maxLiftOrder) ? data.maxLiftOrder.filter(s => typeof s === "string" && s) : [];
    state.maxLifts.forEach(e => { if (e.exercise && !state.maxLiftOrder.includes(e.exercise)) state.maxLiftOrder.push(e.exercise); });

    const groups = [];
    state.plans.forEach(p => { if (!groups.includes(p.group)) groups.push(p.group); });
    state.planGroupOrder = Array.isArray(data.planGroupOrder) ? data.planGroupOrder.filter(s => typeof s === "string" && s) : groups.slice();
    groups.forEach(g => { if (!state.planGroupOrder.includes(g)) state.planGroupOrder.push(g); });

    clearProgressKeys();
    counts.progress = restoreProgressFromBackup(data.progress);
    state.exerciseHistory = sanitizeExerciseHistory(data.exerciseHistory);
    counts.exerciseHistory = Object.keys(state.exerciseHistory).length;
    state.sessions = sanitizeSessionsList(data.sessions);
    state.sessions.forEach(s => { if (!s.id) s.id = uid("ses"); });
    counts.sessions = state.sessions.length;
    counts.settings = applySettings(data.settings);
    counts.reminders = applyReminderSettingsImport(data.reminderSettings, true).count;
    counts.plans = state.plans.length;
    counts.goals = state.goals.length;
    counts.journal = state.journal.length;
    counts.techNotes = state.techNotes.length;
    counts.maxLifts = state.maxLifts.length;
    counts.calendar = countCalendarEntries(state.calendar);

    const preferred = data.lastPlanId ? state.plans.find(p => p.id === data.lastPlanId && !p.archived) : null;
    const firstActive = preferred || state.plans.find(p => !p.archived) || state.plans[0] || null;
    state.currentPlanId = firstActive ? firstActive.id : null;
    if (state.currentPlanId) localStorage.setItem(K_LAST_PLAN, state.currentPlanId); else localStorage.removeItem(K_LAST_PLAN);
  } else {
    saveProgress();
    counts.plans = mergeItems(state.plans, data.plans, "plans");
    counts.goals = mergeItems(state.goals, data.goals, "goals");
    counts.journal = mergeItems(state.journal, data.journal, "journal");
    counts.techNotes = mergeItems(state.techNotes, data.techNotes, "techNotes");
    counts.maxLifts = mergeItems(state.maxLifts, data.maxLifts, "maxLifts");
    counts.calendar = mergeCalendar(state.calendar, data.calendar);
    counts.weekly = mergeWeeklySchedule(data.weeklySchedule);
    counts.progress = applyProgressMerge(data.progress);
    counts.exerciseHistory = applyExerciseHistoryMerge(data.exerciseHistory);
    counts.sessions = mergeItems(state.sessions, sanitizeSessionsList(data.sessions), "sessions");
    mergeStrings(state.maxLiftOrder, data.maxLiftOrder);
    state.maxLifts.forEach(e => { if (e.exercise && !state.maxLiftOrder.includes(e.exercise)) state.maxLiftOrder.push(e.exercise); });
    mergeStrings(state.planGroupOrder, data.planGroupOrder);
    counts.settings = applySettings(data.settings);
    counts.reminders = applyReminderSettingsImport(data.reminderSettings, false).count;

    if (!state.currentPlanId || !state.plans.some(p => p.id === state.currentPlanId)) {
      const firstActive = state.plans.find(p => !p.archived) || state.plans[0] || null;
      state.currentPlanId = firstActive ? firstActive.id : null;
      if (state.currentPlanId) localStorage.setItem(K_LAST_PLAN, state.currentPlanId);
    }
  }

  backfillPlanPatterns(state.plans);
  backfillSessionPatterns(state.sessions, state.plans);
  state.plans.forEach(p => ensureGroupInOrder(p.group));
  savePlans(); saveGoals(); saveCalendar(); saveJournal(); saveTechNotes(); saveExerciseHistory(); saveSessions(); saveMaxLifts(); saveMaxLiftOrder(); savePlanGroupOrder(); saveWeeklySchedule();
  applyWeeklySchedule();
  loadProgressForCurrentPlan();

  const backupTs = data.exportedAt ? new Date(data.exportedAt).getTime() : NaN;
  if (!isNaN(backupTs)) {
    const currentTs = new Date(localStorage.getItem(K_LAST_BACKUP_EXPORT) || 0).getTime() || 0;
    if (backupTs > currentTs) localStorage.setItem(K_LAST_BACKUP_EXPORT, new Date(backupTs).toISOString());
  }

  syncAutoRestToggleUI(); syncNotifyToggleUI(); syncRestAlertTogglesUI();
  renderReminderUI();
  rescheduleReminders(Date.now());
  renderDrawer(); renderWorkout(); renderSettingsPlans(); renderSettingsArchive(); renderBackupStatus();
  return counts;
}

function showImportPreview(data, preview) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Anteprima importazione"));

  const intro = el("div", "gen-hint");
  const when = data.exportedAt ? new Date(data.exportedAt) : null;
  let introText = "";
  if (when && !isNaN(when.getTime())) {
    introText += "Backup esportato il " + when.toLocaleString("it-IT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + ". ";
  }
  if (data.partial === true) introText += "Backup parziale: contiene solo i dati scelti durante l'esportazione. ";
  if (preview.restoreMode) introText += "Non ci sono dati personali su questo dispositivo: il backup verrà ripristinato.";
  else if (preview.partial && preview.freshTarget) introText += "I dati verranno aggiunti alla scheda di esempio. Nulla viene cancellato.";
  else introText += "I dati verranno aggiunti a quelli già presenti. Nulla viene cancellato.";
  intro.textContent = introText;
  content.appendChild(intro);

  const list = el("div", "import-preview-list");
  preview.rows.forEach(r => {
    const row = el("div", "import-preview-row" + (r.count ? "" : " zero"));
    row.appendChild(el("span", "", r.label));
    row.appendChild(el("strong", "", String(r.count)));
    list.appendChild(row);
  });
  content.appendChild(list);

  if (!preview.total) content.appendChild(el("div", "gen-hint", "Nessun nuovo dato da importare: questo backup è già presente."));
  if (preview.reminderNote) content.appendChild(el("div", "gen-hint rem-import-note", preview.reminderNote));

  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", preview.total ? "Annulla" : "Chiudi");
  cancelBtn.addEventListener("click", closeSheet);
  actions.appendChild(cancelBtn);
  if (preview.total > 0) {
    const okBtn = el("button", "btn-primary", preview.restoreMode ? "Ripristina" : "Importa");
    okBtn.addEventListener("click", () => {
      closeSheet();
      const counts = applyImport(data, preview.restoreMode);
      if (preview.restoreMode) {
        toast(`Backup ripristinato: ${counts.plans} schede, ${counts.goals} obiettivi, ${counts.journal} note diario, ${counts.techNotes} note tecniche, ${counts.maxLifts} massimali, ${counts.calendar} eventi calendario, ${counts.weekly} giorni settimana tipo, ${counts.progress} progressi, ${counts.exerciseHistory} storico, ${counts.sessions} sessioni, ${counts.settings} impostazioni, ${counts.reminders} promemoria.`);
      } else {
        toast(`Uniti: +${counts.plans} schede, +${counts.goals} obiettivi, +${counts.journal} note diario, +${counts.techNotes} note tecniche, +${counts.maxLifts} massimali, +${counts.calendar} eventi calendario, +${counts.weekly} giorni settimana tipo, +${counts.progress} progressi, +${counts.exerciseHistory} storico, +${counts.sessions} sessioni, +${counts.settings} impostazioni, +${counts.reminders} promemoria.`);
      }
    });
    actions.appendChild(okBtn);
  }
  content.appendChild(actions);
  openSheet();
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onerror = () => toast("Impossibile leggere il file.");
  reader.onload = () => {
    let data;
    try { data = JSON.parse(reader.result); } catch (e) { toast("File non valido."); return; }
    if (!data || typeof data !== "object" || Array.isArray(data)) { toast("File non valido."); return; }
    const preview = buildImportPreview(data);
    showImportPreview(data, preview);
  };
  reader.readAsText(file);
}

/* =========================================================
   SHARE PROGRESS — draws a summary card on a canvas (works offline,
   no library) and offers the image to the share sheet or as a PNG
   download. It contains only numbers, no diary notes.
   ========================================================= */
function collectSessionRecords() {
  const map = new Map();
  const sessionsAsc = (state.sessions || []).slice().sort((a, b) => sessionTime(a) - sessionTime(b));
  sessionsAsc.forEach(s => (s.exercises || []).forEach(ex => {
    if (!ex || ex.type === "circuit" || !ex.name) return;
    const key = exerciseHistoryKey(ex.name);
    const kind = exerciseRecordKind({ reps: ex.reps, name: ex.name });
    if (!key || !kind) return;
    let cur = map.get(key);
    (ex.sets || []).forEach(raw => {
      const v = setValueForKind(raw, kind);
      if (v === null) return;
      if (!cur) { cur = { name: ex.name, kind, best: v, date: s.date || "", time: sessionTime(s) }; map.set(key, cur); }
      else if (cur.kind === kind && v > cur.best) { cur.best = v; cur.date = s.date || ""; cur.time = sessionTime(s); }
    });
  }));
  return Array.from(map.values());
}
function progressShareData() {
  const today = todayIso();
  const sessions = (state.sessions || []).slice();
  const cutoff = addDaysIso(today, -27);
  const recent = sessions.filter(s => s && s.date && s.date >= cutoff && s.date <= today);
  const currentWeek = weekStartIso(today);
  const weekStarts = [];
  for (let i = 3; i >= 0; i--) weekStarts.push(addDaysIso(currentWeek, -7 * i));
  const patternSets = {};
  PATTERN_OPTIONS.forEach(([k]) => { patternSets[k] = 0; });
  sessions.forEach(s => {
    if (!s || !s.date) return;
    if (!weekStarts.includes(weekStartIso(s.date))) return;
    (s.exercises || []).forEach(ex => {
      const n = Number(ex && ex.setsDone) || 0;
      if (n && PATTERN_LABELS[ex.pattern]) patternSets[ex.pattern] += n;
    });
  });
  const totalPatternSets = PATTERN_OPTIONS.reduce((sum, [k]) => sum + patternSets[k], 0);
  const weekCounts = {};
  sessions.forEach(s => { if (!s || !s.date) return; const w = weekStartIso(s.date); weekCounts[w] = (weekCounts[w] || 0) + 1; });
  let streak = 0;
  let cursor = (weekCounts[currentWeek] || 0) >= 2 ? currentWeek : addDaysIso(currentWeek, -7);
  while ((weekCounts[cursor] || 0) >= 2) { streak++; cursor = addDaysIso(cursor, -7); }
  const recentCut = addDaysIso(today, -30);
  const records = collectSessionRecords()
    .filter(r => r.date && r.date >= recentCut)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || b.best - a.best)
    .slice(0, 4);
  return { today, recentCount: recent.length, totalSessions: sessions.length, totalPatternSets, patternSets, streak, weekSessions: weekCounts[currentWeek] || 0, records, nickname: getNickname() };
}
function canvasRoundRect(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
function drawProgressCard(canvas, data) {
  const W = 1080, H = 1350;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const bg = cssVar("--bg", "#080F1C");
  const surface = cssVar("--surface", "#101B30");
  const surface2 = cssVar("--surface-2", "#16233C");
  const ink = cssVar("--ink", "#F4F6FA");
  const ink2 = cssVar("--ink-2", "#C9D4E8");
  const ink3 = cssVar("--ink-3", "#93A3C0");
  const accent = cssVar("--accent", "#4C8DFF");
  const mark = cssVar("--mark", "#FFD23F");
  const font = "\"Barlow\", \"Segoe UI\", system-ui, -apple-system, Roboto, Arial, sans-serif";
  const condensed = "\"Barlow Condensed\", \"Barlow\", \"Segoe UI\", system-ui, Arial, sans-serif";
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = accent;
  canvasRoundRect(ctx, 80, 82, 14, 120, 7); ctx.fill();
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = accent;
  ctx.font = "700 28px " + font;
  ctx.fillText("MYCALISTHENICSAPP", 118, 108);
  ctx.fillStyle = ink;
  ctx.font = "800 78px " + condensed;
  const title = data.nickname ? "Progressi di " + data.nickname : "I miei progressi";
  ctx.fillText(title.length > 26 ? title.slice(0, 25) + "…" : title, 118, 180);
  ctx.fillStyle = ink3;
  ctx.font = "500 28px " + font;
  const todayDate = parseIsoDate(data.today);
  const todayLbl = todayDate ? todayDate.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }) : data.today;
  ctx.fillText("Ultime 4 settimane · " + todayLbl, 118, 228);

  const cards = [
    { label: "SESSIONI", value: String(data.recentCount), sub: data.totalSessions === 1 ? "1 sessione in totale" : data.totalSessions + " sessioni in totale" },
    { label: "SERIE PER PATTERN", value: String(data.totalPatternSets), sub: "ultime 4 settimane" },
    { label: "STREAK", value: String(data.streak), sub: "settimane con 2+ sessioni" }
  ];
  const cw = (W - 160 - 2 * 28) / 3, chh = 200, cy = 286;
  cards.forEach((c, i) => {
    const x = 80 + i * (cw + 28);
    ctx.fillStyle = surface;
    canvasRoundRect(ctx, x, cy, cw, chh, 24); ctx.fill();
    ctx.fillStyle = i === 2 && data.streak > 0 ? mark : accent;
    canvasRoundRect(ctx, x + 28, cy + 28, 44, 8, 4); ctx.fill();
    ctx.fillStyle = ink3; ctx.font = "600 22px " + font;
    ctx.fillText(c.label, x + 28, cy + 72);
    ctx.fillStyle = ink; ctx.font = "800 82px " + condensed;
    ctx.fillText(c.value, x + 28, cy + 150);
    ctx.fillStyle = ink3; ctx.font = "500 21px " + font;
    ctx.fillText(c.sub.length > 26 ? c.sub.slice(0, 25) + "…" : c.sub, x + 28, cy + 184);
  });

  const py = 530, ph = 400;
  ctx.fillStyle = surface;
  canvasRoundRect(ctx, 80, py, W - 160, ph, 24); ctx.fill();
  ctx.fillStyle = ink2; ctx.font = "700 28px " + font;
  ctx.fillText("Serie per pattern · ultime 4 settimane", 112, py + 54);
  const maxVal = Math.max(1, ...PATTERN_OPTIONS.map(([k]) => data.patternSets[k] || 0));
  const BAR_COLORS = [accent, mark, "#7ED6A5", "#9DB9FF", "#FF9E5E"];
  PATTERN_OPTIONS.forEach(([k, label], i) => {
    const y = py + 92 + i * 58;
    ctx.fillStyle = ink; ctx.font = "600 26px " + font;
    ctx.fillText(label, 112, y + 28);
    const trackX = 262, trackW = 610, barH = 20;
    ctx.fillStyle = surface2;
    canvasRoundRect(ctx, trackX, y + 10, trackW, barH, 10); ctx.fill();
    const v = data.patternSets[k] || 0;
    if (v > 0) {
      ctx.fillStyle = BAR_COLORS[i % BAR_COLORS.length];
      const bw = Math.max(28, Math.round(trackW * (v / maxVal)));
      canvasRoundRect(ctx, trackX, y + 10, bw, barH, 10); ctx.fill();
    }
    ctx.fillStyle = v ? ink : ink3; ctx.font = "700 28px " + font; ctx.textAlign = "right";
    ctx.fillText(String(v), 968, y + 32);
    ctx.textAlign = "left";
  });

  const ry = 968, rh = 276;
  ctx.fillStyle = surface;
  canvasRoundRect(ctx, 80, ry, W - 160, rh, 24); ctx.fill();
  ctx.fillStyle = ink2; ctx.font = "700 28px " + font;
  ctx.fillText("Record recenti · ultimi 30 giorni", 112, ry + 54);
  if (!data.records.length) {
    ctx.fillStyle = ink3; ctx.font = "500 26px " + font;
    ctx.fillText("Nessun record recente: continua ad allenarti.", 112, ry + 118);
  } else {
    data.records.forEach((r, i) => {
      const y = ry + 104 + i * 44;
      ctx.fillStyle = ink; ctx.font = "600 27px " + font;
      ctx.fillText(r.name.length > 30 ? r.name.slice(0, 29) + "…" : r.name, 112, y);
      ctx.fillStyle = mark; ctx.font = "700 27px " + font; ctx.textAlign = "right";
      ctx.fillText(fmtNumIt(r.best) + (r.kind === "s" ? "s" : " rip."), 872, y);
      ctx.fillStyle = ink3; ctx.font = "500 24px " + font;
      ctx.fillText(shortDayMonth(r.date) || "", 968, y);
      ctx.textAlign = "left";
    });
  }
  ctx.fillStyle = ink3; ctx.font = "500 24px " + font;
  ctx.fillText("Fatto con MyCalisthenicsApp · dati solo sul telefono", 80, 1306);
}
function shareProgressImage() {
  try {
    const canvas = document.createElement("canvas");
    drawProgressCard(canvas, progressShareData());
    canvas.toBlob((blob) => {
      if (!blob) { toast("Impossibile creare l'immagine."); return; }
      const fileName = "mycalisthenicsapp-progressi-" + todayIso() + ".png";
      const content = $("#sheetContent");
      content.innerHTML = "";
      content.appendChild(el("h3", "", "Condividi i progressi"));
      content.appendChild(el("div", "gen-hint", "Un'immagine con le sessioni delle ultime 4 settimane, le serie per pattern, la streak e i record recenti. Non contiene note del diario né foto."));
      const preview = el("div", "share-progress-preview");
      const img = document.createElement("img");
      img.alt = "Anteprima dell'immagine dei progressi";
      img.src = URL.createObjectURL(blob);
      preview.appendChild(img);
      content.appendChild(preview);
      const actions = el("div", "sheet-actions");
      let file = null;
      try { file = new File([blob], fileName, { type: "image/png" }); } catch (e) { file = null; }
      let canShare = false;
      if (file && navigator.canShare) { try { canShare = navigator.canShare({ files: [file] }); } catch (e) { canShare = false; } }
      if (canShare) {
        const shareBtn = el("button", "btn-primary", "Condividi…"); shareBtn.type = "button";
        shareBtn.addEventListener("click", async () => {
          try { await navigator.share({ files: [file], title: "I miei progressi · MyCalisthenicsApp" }); }
          catch (e) { /* annullato dall'utente */ }
        });
        actions.appendChild(shareBtn);
      }
      const dlBtn = el("button", canShare ? "btn-secondary" : "btn-primary", "Scarica immagine"); dlBtn.type = "button";
      dlBtn.addEventListener("click", () => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = fileName;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        toast("Immagine dei progressi scaricata.");
      });
      actions.appendChild(dlBtn);
      const closeBtn = el("button", "btn-secondary", "Chiudi"); closeBtn.type = "button";
      closeBtn.addEventListener("click", () => { try { URL.revokeObjectURL(img.src); } catch (e) {} closeSheet(); });
      actions.appendChild(closeBtn);
      content.appendChild(actions);
      openSheet();
    }, "image/png");
  } catch (e) {
    toast("Impossibile creare l'immagine dei progressi.");
  }
}

/* =========================================================
   SHARE A PLAN — the plan travels inside the link, no server.
   Link format: <app-url>#/settings?share=<base64url JSON>
   The app reads it on open (or from "Leggi un link di condivisione")
   and shows a preview before adding the plan as a new scheda.
   ========================================================= */
function b64UrlEncode(text) {
  const bytes = new TextEncoder().encode(String(text));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64UrlDecode(text) {
  let s = String(text || "").replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function planShareSignature(plan) {
  const copy = JSON.parse(JSON.stringify(plan));
  copy.archived = false;
  return JSON.stringify(stripIds(copy));
}
function planSharePayload(plan) {
  const copy = JSON.parse(JSON.stringify(plan));
  copy.archived = false;
  return { app: "MyCalisthenicsApp", kind: "plan-share", version: 1, sharedAt: new Date().toISOString(), plan: stripIds(copy) };
}
function buildPlanShareLink(plan) {
  const code = b64UrlEncode(JSON.stringify(planSharePayload(plan)));
  const base = location.href.split("#")[0].split("?")[0];
  return base + "#/settings?share=" + code;
}
function extractShareCode(text) {
  const raw = String(text || "").trim();
  if (!raw) return "";
  const m = raw.match(/(?:^|[?#&\/\s])share=([A-Za-z0-9\-_]+)/);
  if (m) return m[1];
  if (/^[A-Za-z0-9\-_]{16,}$/.test(raw)) return raw;
  return "";
}
function sanitizeSharedPlan(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw) || !Array.isArray(raw.phases)) return null;
  const cleanStr = (v, max) => String(v === undefined || v === null ? "" : v).trim().slice(0, max);
  const plan = {
    id: uid("plan"),
    title: cleanStr(raw.title, 120) || "Scheda condivisa",
    group: cleanStr(raw.group, 40) || "Generale",
    estimatedMinutes: Math.max(0, parseInt(raw.estimatedMinutes, 10) || 0),
    archived: false,
    phases: []
  };
  raw.phases.forEach(rawPhase => {
    if (!rawPhase || typeof rawPhase !== "object" || Array.isArray(rawPhase)) return;
    const exercises = [];
    (Array.isArray(rawPhase.exercises) ? rawPhase.exercises : []).forEach(rawEx => {
      if (!rawEx || typeof rawEx !== "object" || Array.isArray(rawEx)) return;
      const ex = JSON.parse(JSON.stringify(rawEx));
      const isCircuit = ex.type === "circuit";
      ex.id = uid(isCircuit ? "circuit" : "ex");
      if (ex.name !== undefined && ex.name !== null) ex.name = String(ex.name);
      if (ex.restAfter === undefined || ex.restAfter === null) ex.restAfter = 0;
      if (ex.repScheme === undefined) ex.repScheme = null;
      if (isCircuit) {
        if (!Array.isArray(ex.steps)) ex.steps = [];
        ex.steps = ex.steps.filter(st => st && typeof st === "object" && !Array.isArray(st)).map(st => {
          const s = JSON.parse(JSON.stringify(st));
          s.id = uid("cstep");
          if (s.name !== undefined && s.name !== null) s.name = String(s.name);
          if (s.reps !== undefined && s.reps !== null) s.reps = String(s.reps);
          return s;
        });
      }
      exercises.push(ex);
    });
    if (!exercises.length) return;
    const phase = JSON.parse(JSON.stringify(rawPhase));
    phase.name = cleanStr(rawPhase.name, 80) || ("Fase " + (plan.phases.length + 1));
    phase.restAfter = Math.max(0, parseInt(rawPhase.restAfter, 10) || 0);
    phase.exercises = exercises;
    plan.phases.push(phase);
  });
  if (!plan.phases.length) return null;
  return plan;
}
function parseShareCode(code) {
  if (!code) return { error: "Link non valido: manca il codice della scheda." };
  let data;
  try { data = JSON.parse(b64UrlDecode(code)); }
  catch (e) { return { error: "Link non valido o incompleto. Copia il link intero, senza modifiche." }; }
  if (!data || typeof data !== "object" || Array.isArray(data)) return { error: "Link non valido." };
  const rawPlan = data.plan || (Array.isArray(data.phases) ? data : null);
  const plan = rawPlan ? sanitizeSharedPlan(rawPlan) : null;
  if (!plan) return { error: "Il link non contiene una scheda valida." };
  return { plan };
}
function openPlanShareSheet(planId) {
  const plan = state.plans.find(p => p.id === planId);
  if (!plan) return;
  const link = buildPlanShareLink(plan);
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Condividi scheda"));
  const card = el("div", "share-plan-card");
  const title = el("div", "share-plan-title"); title.textContent = plan.title; card.appendChild(title);
  const totalEx = plan.phases.reduce((s, ph) => s + ph.exercises.length, 0);
  const meta = el("div", "share-plan-meta"); meta.textContent = plan.group + " · " + plan.phases.length + " fasi · " + totalEx + " esercizi"; card.appendChild(meta);
  content.appendChild(card);
  content.appendChild(el("div", "gen-hint share-plan-hint", "Il link contiene questa scheda. Chi lo riceve la aggiunge da Dati e condivisione → Leggi un link di condivisione. Non contiene diario, progressi o altri dati personali."));
  const field = el("div", "field");
  const area = el("textarea", "share-link-text"); area.readOnly = true; area.rows = 4; area.value = link; area.setAttribute("aria-label", "Link della scheda");
  area.addEventListener("focus", () => { try { area.select(); } catch (e) {} });
  field.appendChild(area); content.appendChild(field);
  const lenNote = el("div", "gen-hint share-link-len");
  lenNote.textContent = "Link lungo " + link.length + " caratteri: invialo intero, senza tagliarlo.";
  content.appendChild(lenNote);
  const actions = el("div", "sheet-actions");
  const copyBtn = el("button", "btn-primary", "Copia link"); copyBtn.type = "button";
  copyBtn.addEventListener("click", async () => {
    const ok = await copyPlainText(link);
    if (ok) toast("Link copiato.");
    else { toast("Copia non riuscita: tieni premuto nel riquadro e copia il testo a mano."); try { area.focus(); area.select(); } catch (e) {} }
  });
  actions.appendChild(copyBtn);
  let canShare = typeof navigator.share === "function";
  if (canShare && typeof navigator.canShare === "function") {
    try { canShare = navigator.canShare({ url: link }); } catch (e) { canShare = false; }
  }
  if (canShare) {
    const shareBtn = el("button", "btn-secondary", "Condividi…"); shareBtn.type = "button";
    shareBtn.addEventListener("click", async () => {
      try { await navigator.share({ title: plan.title, text: "Scheda di allenamento: " + plan.title, url: link }); }
      catch (e) { /* annullato dall'utente */ }
    });
    actions.appendChild(shareBtn);
  }
  const closeBtn = el("button", "btn-secondary", "Chiudi"); closeBtn.type = "button"; closeBtn.addEventListener("click", closeSheet);
  actions.appendChild(closeBtn);
  content.appendChild(actions);
  openSheet();
}
function importSharedPlan(plan) {
  ensureGroupInOrder(plan.group);
  state.plans.push(plan);
  savePlans();
  state.currentPlanId = plan.id;
  try { localStorage.setItem(K_LAST_PLAN, plan.id); } catch (e) {}
  loadProgressForCurrentPlan();
  renderSettingsPlans(); renderSettingsArchive(); renderDrawer(); renderWorkout();
  switchView("workout");
  toast("Scheda aggiunta: " + plan.title + ".");
}
function showSharedPlanPreview(plan) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Scheda condivisa"));
  const totalEx = plan.phases.reduce((s, ph) => s + ph.exercises.length, 0);
  const dup = state.plans.some(p => planShareSignature(p) === planShareSignature(plan));
  const card = el("div", "share-plan-card");
  const title = el("div", "share-plan-title"); title.textContent = plan.title; card.appendChild(title);
  const meta = el("div", "share-plan-meta");
  meta.textContent = plan.group + " · " + plan.phases.length + " fasi · " + totalEx + " esercizi" + (plan.estimatedMinutes ? " · circa " + plan.estimatedMinutes + " min" : "");
  card.appendChild(meta);
  content.appendChild(card);
  const list = el("div", "import-preview-list");
  plan.phases.forEach(ph => {
    const row = el("div", "import-preview-row");
    const label = el("span"); label.textContent = ph.name;
    const count = el("strong"); count.textContent = ph.exercises.length + (ph.exercises.length === 1 ? " esercizio" : " esercizi");
    row.appendChild(label); row.appendChild(count);
    list.appendChild(row);
  });
  content.appendChild(list);
  content.appendChild(el("div", "gen-hint", "Il link contiene solo questa scheda. I tuoi dati (diario, progressi, obiettivi) non cambiano."));
  if (dup) content.appendChild(el("div", "gen-hint share-dup-note", "Questa scheda è già presente nell'app. Puoi aggiungerla come copia."));
  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.type = "button"; cancelBtn.addEventListener("click", closeSheet);
  const okBtn = el("button", "btn-primary", dup ? "Aggiungi come copia" : "Aggiungi scheda"); okBtn.type = "button";
  okBtn.addEventListener("click", () => { closeSheet(); importSharedPlan(plan); });
  actions.appendChild(cancelBtn); actions.appendChild(okBtn); content.appendChild(actions);
  openSheet();
}
function openShareLinkSheet(prefill, errorMsg) {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Leggi un link di condivisione"));
  content.appendChild(el("div", "gen-hint", "Incolla il link di una scheda ricevuto da un'altra persona. L'app legge la scheda, la mostra e la aggiunge senza toccare i tuoi dati."));
  const field = el("div", "field");
  const label = el("label"); label.setAttribute("for", "shareLinkInput"); label.textContent = "Link della scheda";
  const area = el("textarea", "share-link-text"); area.id = "shareLinkInput"; area.rows = 4; area.placeholder = "Incolla qui il link (…#/settings?share=…)"; area.spellcheck = false; area.setAttribute("autocapitalize", "off");
  if (prefill) area.value = prefill;
  field.appendChild(label); field.appendChild(area); content.appendChild(field);
  const msg = el("div", "gen-hint share-link-msg" + (errorMsg ? " err" : "")); msg.id = "shareLinkMsg"; msg.setAttribute("role", "status"); msg.textContent = errorMsg || "";
  content.appendChild(msg);
  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.type = "button"; cancelBtn.addEventListener("click", closeSheet);
  const okBtn = el("button", "btn-primary", "Leggi scheda"); okBtn.type = "button";
  okBtn.addEventListener("click", () => {
    const res = parseShareCode(extractShareCode(area.value));
    if (res.error) { msg.textContent = res.error; msg.classList.add("err"); toast(res.error); return; }
    showSharedPlanPreview(res.plan);
  });
  actions.appendChild(cancelBtn); actions.appendChild(okBtn); content.appendChild(actions);
  openSheet();
  setTimeout(() => { try { area.focus(); } catch (e) {} }, 60);
}
/* Reads #/settings?share=... (or ?share=...) when the app opens from a link
   or the hash changes. Cleans the URL at once, then shows the preview. */
function handleShareUrl() {
  const hash = String(location.hash || "");
  const hm = hash.match(/[?&]share=([A-Za-z0-9\-_]+)/);
  let code = hm ? hm[1] : "";
  if (!code) {
    try { code = new URLSearchParams(location.search || "").get("share") || ""; } catch (e) { code = ""; }
  }
  if (!code) return false;
  try { history.replaceState(history.state, "", location.pathname + "#/settings"); } catch (e) { location.hash = "#/settings"; }
  if (state.currentView !== "settings") switchView("settings", true);
  const res = parseShareCode(code);
  if (res.error) {
    openShareLinkSheet(location.href.split("#")[0].split("?")[0] + "#/settings?share=" + code, res.error);
    return true;
  }
  showSharedPlanPreview(res.plan);
  return true;
}

/* =========================================================
   PARTIAL BACKUP — the user picks which data goes into the file.
   The file keeps the normal backup format plus "partial": true, so
   "Importa e unisci backup" reads it with the same preview.
   Plan-linked data (progress, weekly schedule, sessions, calendar
   entries of a plan) only enters the file when plans are included.
   ========================================================= */
const PARTIAL_BACKUP_SECTIONS = [
  { key: "plans", label: "Schede di allenamento" },
  { key: "goals", label: "Obiettivi" },
  { key: "journal", label: "Diario" },
  { key: "techNotes", label: "Note tecniche" },
  { key: "maxLifts", label: "Massimali" },
  { key: "calendar", label: "Calendario" },
  { key: "weeklySchedule", label: "Settimana tipo" },
  { key: "progress", label: "Progressi delle sessioni" },
  { key: "exerciseHistory", label: "Storico esercizi (ultima volta)" },
  { key: "sessions", label: "Storico sessioni" },
  { key: "settings", label: "Impostazioni" },
  { key: "reminderSettings", label: "Promemoria allenamento" }
];
const PARTIAL_PLAN_LINKED_KEYS = ["calendar", "weeklySchedule", "progress", "sessions"];
function partialPlanIds(includePlans) {
  if (!includePlans) return new Set();
  return new Set(state.plans.map(p => p && p.id).filter(Boolean));
}
/* Calendar entries tied to a plan (type "plan") stay only if that plan is in
   the file; other entries stay, with no plan id left over. */
function filterPartialCalendar(includePlans) {
  const planIds = partialPlanIds(includePlans);
  const out = {};
  Object.keys(state.calendar || {}).forEach(ds => {
    const list = calendarEntriesFor(state.calendar[ds]).filter(e => e && typeof e === "object").map(e => {
      if (e.type === "plan") return (includePlans && planIds.has(e.planId)) ? e : null;
      if (e.planId !== undefined && !planIds.has(e.planId)) { const copy = Object.assign({}, e); copy.planId = ""; return copy; }
      return e;
    }).filter(Boolean);
    if (list.length) out[ds] = list;
  });
  return out;
}
function filterPartialWeekly(includePlans) {
  const src = sanitizeWeeklySchedule(state.weeklySchedule);
  const planIds = partialPlanIds(includePlans);
  const days = {};
  Object.keys(src.days).forEach(d => { if (planIds.has(src.days[d])) days[d] = src.days[d]; });
  return { days, skip: Object.keys(days).length ? src.skip : {} };
}
function filterPartialProgress(includePlans) {
  const out = {};
  const planIds = partialPlanIds(includePlans);
  if (!planIds.size) return out;
  const snap = getProgressSnapshot();
  Object.keys(snap).forEach(pid => { if (planIds.has(pid)) out[pid] = snap[pid]; });
  return out;
}
function filterPartialSessions(includePlans) {
  const planIds = partialPlanIds(includePlans);
  if (!planIds.size) return [];
  return (state.sessions || []).filter(s => s && s.planId && planIds.has(s.planId));
}
function partialSectionCount(key, includePlans) {
  switch (key) {
    case "plans": return state.plans.length;
    case "goals": return state.goals.length;
    case "journal": return state.journal.length;
    case "techNotes": return state.techNotes.length;
    case "maxLifts": return state.maxLifts.length;
    case "calendar": return countCalendarEntries(filterPartialCalendar(includePlans));
    case "weeklySchedule": return countWeeklyScheduleDays(filterPartialWeekly(includePlans));
    case "progress": return countProgressEntries(filterPartialProgress(includePlans));
    case "exerciseHistory": return Object.keys(state.exerciseHistory || {}).length;
    case "sessions": return filterPartialSessions(includePlans).length;
    case "settings": return countBackupSettings(getSettingsSnapshot());
    case "reminderSettings": try { return localStorage.getItem(K_REM_SETTINGS) === null ? 0 : 1; } catch (e) { return 0; }
  }
  return 0;
}
function buildPartialBackupPayload(keys) {
  saveProgress();
  const set = new Set(keys);
  const plansIncluded = set.has("plans");
  const payload = { app: "MyCalisthenicsApp", version: 2, partial: true, exportedAt: new Date().toISOString(), sections: keys.slice() };
  if (plansIncluded) { payload.plans = state.plans; payload.planGroupOrder = state.planGroupOrder; payload.lastPlanId = state.currentPlanId; }
  if (set.has("goals")) payload.goals = state.goals;
  if (set.has("journal")) payload.journal = state.journal;
  if (set.has("techNotes")) payload.techNotes = state.techNotes;
  if (set.has("maxLifts")) { payload.maxLifts = state.maxLifts; payload.maxLiftOrder = state.maxLiftOrder; }
  if (set.has("calendar")) payload.calendar = filterPartialCalendar(plansIncluded);
  if (set.has("weeklySchedule")) { const w = filterPartialWeekly(plansIncluded); if (Object.keys(w.days).length) payload.weeklySchedule = w; }
  if (set.has("progress")) { const pr = filterPartialProgress(plansIncluded); if (Object.keys(pr).length) payload.progress = pr; }
  if (set.has("exerciseHistory")) payload.exerciseHistory = state.exerciseHistory;
  if (set.has("sessions")) { const se = filterPartialSessions(plansIncluded); if (se.length) payload.sessions = se; }
  if (set.has("settings")) payload.settings = getSettingsSnapshot();
  if (set.has("reminderSettings")) payload.reminderSettings = getReminderSettings();
  return payload;
}
function exportPartialBackup(keys) {
  if (!keys || !keys.length) { toast("Scegli almeno un dato da esportare."); return false; }
  const payload = buildPartialBackupPayload(keys);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mycalisthenicsapp-backup-parziale-" + todayIso() + ".json";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  localStorage.setItem(K_LAST_BACKUP_EXPORT, payload.exportedAt);
  renderBackupStatus();
  toast("Backup parziale scaricato.");
  return true;
}
function openPartialBackupSheet() {
  const content = $("#sheetContent");
  content.innerHTML = "";
  content.appendChild(el("h3", "", "Backup parziale"));
  content.appendChild(el("div", "gen-hint", "Scegli i dati da mettere nel file. Senza «Schede di allenamento» non entrano i dati legati alle schede. Il file si importa con «Importa e unisci backup»."));
  const list = el("div", "partial-list");
  const rows = [];
  PARTIAL_BACKUP_SECTIONS.forEach(sec => {
    const rowEl = el("label", "partial-row");
    const cb = document.createElement("input"); cb.type = "checkbox"; cb.value = sec.key;
    const text = el("span", "partial-text");
    const name = el("span", "partial-name"); name.textContent = sec.label;
    const count = el("span", "partial-count");
    text.appendChild(name); text.appendChild(count);
    rowEl.appendChild(cb); rowEl.appendChild(text);
    list.appendChild(rowEl);
    rows.push({ sec, rowEl, cb, count, wanted: partialSectionCount(sec.key, true) > 0 });
  });
  content.appendChild(list);
  const plansRow = rows.find(r => r.sec.key === "plans");
  const refresh = () => {
    const includePlans = !!(plansRow && plansRow.wanted);
    rows.forEach(r => {
      const n = partialSectionCount(r.sec.key, r === plansRow ? true : includePlans);
      r.cb.disabled = n === 0;
      r.cb.checked = n > 0 && r.wanted;
      r.rowEl.classList.toggle("zero", n === 0);
      if (n > 0) { r.count.textContent = String(n); return; }
      const total = r === plansRow ? 0 : partialSectionCount(r.sec.key, true);
      r.count.textContent = (PARTIAL_PLAN_LINKED_KEYS.includes(r.sec.key) && !includePlans && total > 0) ? "con le schede" : "nessun dato";
    });
  };
  rows.forEach(r => {
    r.cb.addEventListener("change", () => {
      r.wanted = r.cb.checked;
      if (r === plansRow) refresh();
    });
  });
  refresh();
  const actions = el("div", "sheet-actions");
  const cancelBtn = el("button", "btn-secondary", "Annulla"); cancelBtn.type = "button"; cancelBtn.addEventListener("click", closeSheet);
  const okBtn = el("button", "btn-primary", "Esporta"); okBtn.type = "button";
  okBtn.addEventListener("click", () => {
    const keys = rows.filter(r => r.cb.checked && !r.cb.disabled).map(r => r.sec.key);
    if (!keys.length) { toast("Scegli almeno un dato da esportare."); return; }
    closeSheet();
    exportPartialBackup(keys);
  });
  actions.appendChild(cancelBtn); actions.appendChild(okBtn); content.appendChild(actions);
  openSheet();
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("service-worker.js", { updateViaCache: "none" })
        .then((reg) => { if (reg && typeof reg.update === "function") reg.update().catch(() => {}); })
        .catch(() => {});
    });
  }
}

function initRouting() {
  const hashView = viewFromHash();
  if (hashView) {
    switchView(hashView, true);
  } else {
    restoreLastViewOnLoad();
    if (state.currentView === "workout") renderWorkout();
    const targetHash = "#/" + state.currentView;
    try { history.replaceState({ view: state.currentView }, "", targetHash); }
    catch (e) { location.hash = targetHash; }
  }
  syncNavState(state.currentView);
  window.addEventListener("popstate", applyHashRoute);
  window.addEventListener("hashchange", applyHashRoute);
}

function init() {
  applyTheme(getThemePrefs());
  loadState();
  applyWeeklySchedule();
  wireGlobal();
  wireThemeSystem();
  wireSheetPull();
  wireAiBuilder();
  wireSettingsAccordion();
  wireReminders();
  wireNickname();
  wireTimer();
  wireAutoBackup();
  registerServiceWorker();
  initRouting();
  handleShareUrl();
  renderDrawer();
  wireViewPersistence();
  initReminderEngine();
}

function wireViewPersistence() {
  document.addEventListener("visibilitychange", () => { if (document.hidden) saveLastViewState(); });
  window.addEventListener("pagehide", saveLastViewState);
  let scrollSaveTimer = null;
  $("#view-workout").addEventListener("scroll", () => {
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(saveLastViewState, 600);
  });
}

document.addEventListener("DOMContentLoaded", init);
})();
