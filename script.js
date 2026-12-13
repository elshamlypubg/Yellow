const CHALLENGE_KEY = "yellow_pro_challenge_v2";
const STUDIO_KEY = "yellow_pro_studio_v6";
const SIDEBAR_KEY = "yellow_sidebar_state_v2";

const MONTHS_AR = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];
const WEEKDAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const MONTH_ORDER = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

const PROJECT_PRESETS = {
  saas_studio: {
    title: "منصة ShadowForge الذكية",
    fileSlug: "shadowforge-app",
    html: `<div class="site-wrap">
  <nav class="top-nav">
    <div class="logo">⚡ ShadowForge v6</div>
    <div class="nav-links"><a href="#features">المزايا</a><a href="#playground">المختبر</a></div>
  </nav>
  <header class="hero-box">
    <span class="pill">مجاني 100% • v6 Ultra</span>
    <h1>منظومة بناء المواقع والتطبيقات والألعاب</h1>
    <p>عدّل الأكواد، جرب الألعاب والذكاء الاصطناعي، وصدّر مشروعك فوراً.</p>
    <div class="cta-row">
      <button class="btn-main" onclick="runDemoPulse()">تشغيل اختبار حي</button>
      <button class="btn-alt" onclick="console.log('ShadowForge v6 active')">اختبار Console</button>
    </div>
  </header>
  <section id="playground" class="lab-box">
    <h2>مختبر التفاعل</h2>
    <div class="lab-row">
      <input id="demoInput" type="text" placeholder="اكتب ملاحظة..." />
      <button class="btn-main" onclick="saveDemoNote()">حفظ</button>
    </div>
    <div id="demoOutput" class="out-box">الحالة: جاهز.</div>
  </section>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: #070b10; color: #f8fafc; padding: 18px; line-height: 1.65; }
.site-wrap { max-width: 940px; margin: 0 auto; }
.top-nav { display: flex; justify-content: space-between; align-items: center; background: #0e1621; border: 1px solid rgba(255,255,255,0.08); padding: 12px 18px; border-radius: 14px; margin-bottom: 16px; }
.logo { font-weight: 900; color: var(--accent, #facc15); }
.nav-links { display: flex; gap: 14px; }
.nav-links a { color: #cbd5e1; text-decoration: none; font-size: 0.9rem; }
.hero-box { background: #0e1621; border: 1px solid rgba(255,255,255,0.09); border-radius: 18px; padding: 24px; text-align: center; margin-bottom: 16px; }
.pill { display: inline-block; background: rgba(250,204,21,0.14); color: var(--accent, #facc15); padding: 3px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 800; margin-bottom: 10px; }
h1 { font-size: 1.5rem; color: var(--accent, #facc15); margin-bottom: 8px; }
p { color: #94a3b8; font-size: 0.92rem; }
.cta-row { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
.btn-main { background: var(--accent, #facc15); color: var(--accent-ink, #090d14); border: none; border-radius: 10px; padding: 9px 16px; font-weight: 800; cursor: pointer; }
.btn-alt { background: #131e2d; color: #f8fafc; border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; padding: 9px 16px; font-weight: 800; cursor: pointer; }
.lab-box { background: #0e1621; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 18px; }
.lab-box h2 { color: var(--accent, #facc15); font-size: 1.1rem; margin-bottom: 10px; }
.lab-row { display: flex; gap: 8px; flex-wrap: wrap; }
input { flex: 1; min-width: 180px; background: #131e2d; color: #fff; border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; padding: 9px 12px; }
.out-box { margin-top: 12px; background: #131e2d; padding: 10px 14px; border-radius: 10px; color: #86efac; font-size: 0.88rem; }`,
    js: `let pulseCount = 0;
function runDemoPulse() {
  pulseCount += 1;
  const el = document.getElementById("demoOutput");
  if (el) el.textContent = "✅ اختبار #" + pulseCount + " في " + new Date().toLocaleTimeString("ar-EG");
}
function saveDemoNote() {
  const inp = document.getElementById("demoInput");
  if (!inp || !inp.value.trim()) return;
  localStorage.setItem("yp_v6_note", inp.value.trim());
  const el = document.getElementById("demoOutput");
  if (el) el.textContent = "💾 تم الحفظ: " + inp.value.trim();
}`
  },
  todo_workspace: {
    title: "تطبيق إدارة المهام",
    fileSlug: "yellow-todo-v6",
    html: `<div class="todo-app"><h1>✅ المهام</h1><div class="lab-row" style="margin:12px 0;"><input id="tIn" placeholder="مهمة..." /><button class="btn-main" onclick="addT()">إضافة</button></div><ul id="tUl" style="list-style:none;"></ul></div>`,
    css: `body{font-family:system-ui;background:#070b10;color:#f8fafc;padding:20px;}.todo-app{max-width:600px;margin:auto;background:#0e1621;padding:20px;border-radius:16px;}h1{color:var(--accent,#facc15);}.lab-row{display:flex;gap:8px;}input{flex:1;padding:9px;border-radius:10px;border:1px solid #334155;background:#131e2d;color:#fff;}.btn-main{background:var(--accent,#facc15);color:var(--accent-ink,#090d14);border:none;border-radius:10px;padding:9px 14px;font-weight:800;cursor:pointer;}li{background:#131e2d;padding:9px 12px;border-radius:10px;margin-top:8px;}`,
    js: `function addT(){const i=document.getElementById("tIn");if(!i||!i.value.trim())return;const li=document.createElement("li");li.textContent=i.value.trim();document.getElementById("tUl").appendChild(li);i.value="";}`
  },
  canvas_game: {
    title: "ساحة Canvas",
    fileSlug: "yellow-canvas-v6",
    html: `<div style="max-width:760px;margin:auto;background:#0e1621;padding:16px;border-radius:16px;"><h1 style="color:var(--accent,#facc15);margin-bottom:10px;">🎮 Canvas</h1><canvas id="c1" width="700" height="260" style="width:100%;background:#06090e;border-radius:12px;"></canvas></div>`,
    css: `body{font-family:system-ui;background:#070b10;color:#f8fafc;padding:18px;}`,
    js: `const cv=document.getElementById("c1");const ctx=cv&&cv.getContext("2d");let x=40;function step(){if(ctx){ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#facc15";ctx.beginPath();ctx.arc(x,130,18,0,Math.PI*2);ctx.fill();x=(x+4)%cv.width;}requestAnimationFrame(step);}step();`
  },
  clean_canvas: {
    title: "مشروع جديد",
    fileSlug: "new-project-v6",
    html: `<main style="max-width:640px;margin:auto;background:#0e1621;padding:20px;border-radius:16px;"><h1 style="color:var(--accent,#facc15);">مشروع جديد</h1><p style="color:#94a3b8;">ابدأ الكتابة هنا.</p></main>`,
    css: `body{font-family:system-ui;background:#070b10;color:#f8fafc;padding:20px;}`,
    js: `console.log("Clean v6 ready");`
  }
};

const MODULES = [
  { id: "counter", cat: "أدوات", name: "🔢 عداد إنجاز", desc: "عداد زيادة وتصفير فوري." },
  { id: "calc", cat: "حسابات", name: "🧮 حاسبة سريعة", desc: "جمع رقمين بسرعة." },
  { id: "pct", cat: "حسابات", name: "📊 نسبة مئوية", desc: "حساب نسبة جزء من الكل." },
  { id: "unitconv", cat: "حسابات", name: "⚖️ محول وحدات", desc: "كم إلى ميل." },
  { id: "timer", cat: "أدوات", name: "⏱️ ساعة إيقاف", desc: "مؤقت ثوانٍ." },
  { id: "picker", cat: "أدوات", name: "🎲 قرعة عشوائية", desc: "اختيار عشوائي." },
  { id: "passgen", cat: "أمان", name: "🔐 مولد كلمات مرور", desc: "كلمة مرور عشوائية." },
  { id: "jsonfmt", cat: "برمجة", name: "{ } منسق JSON", desc: "تنسيق نص JSON." },
  { id: "base64", cat: "برمجة", name: "🔄 Base64", desc: "تشفير Base64." },
  { id: "notes", cat: "إنتاجية", name: "📝 مفكرة سريعة", desc: "ملاحظة محلية." },
  { id: "tasks", cat: "إنتاجية", name: "✅ قائمة مهام", desc: "مهمة سريعة." },
  { id: "snippets", cat: "برمجة", name: "📌 مقتطف جاهز", desc: "كود سريع." }
];

const BLUEPRINTS = {
  "deploy.sh (Termux → GitHub)": `#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
git config --global --add safe.directory /storage/emulated/0/YYAPK
cd ~/storage/shared/YYAPK
git branch -M main
git add .
git commit -m "\${1:-update yellow pro v6}" || true
git push -u origin main`,
  "MainActivity.java (WebView)": `package com.yellow.customapp;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView wv = new WebView(this);
        setContentView(wv);
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        wv.setWebViewClient(new WebViewClient());
        wv.loadUrl("file:///android_asset/index.html");
    }
}`,
  "vercel.json": `{
  "cleanUrls": true,
  "trailingSlash": false
}`
};


const now = new Date();
let challengeState = JSON.parse(localStorage.getItem(CHALLENGE_KEY) || '{"entries":{}}');
let studioState = JSON.parse(localStorage.getItem(STUDIO_KEY) || "null") || {
  subHub: "app-builder",
  preset: "saas_studio",
  title: PROJECT_PRESETS.saas_studio.title,
  fileSlug: PROJECT_PRESETS.saas_studio.fileSlug,
  accent: "#facc15",
  accentInk: "#090d14",
  html: PROJECT_PRESETS.saas_studio.html,
  css: PROJECT_PRESETS.saas_studio.css,
  js: PROJECT_PRESETS.saas_studio.js,
  selectedModules: ["counter", "calc", "passgen"],
  customLinks: []
};
let sidebarState = JSON.parse(localStorage.getItem(SIDEBAR_KEY) || "null") || {
  panel: "q-overview",
  tasks: [],
  note: "",
  aiHistory: [{ role: "bot", text: "أهلاً بك في مساعد القائمة الجانبية. اكتب سؤالك أو طلبك البرمجي بالأسفل." }]
};

let curYear = [2026, 2027, 2028, 2029].includes(now.getFullYear()) ? now.getFullYear() : 2026;
let curMonth = now.getMonth();
let activeCodeTab = "html";
let lastGeneratedAiCode = "";

function pad2(n) { return String(n).padStart(2, "0"); }
function dateKey(y, m, d) { return `${y}-${pad2(m + 1)}-${pad2(d)}`; }
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__t);
  window.__t = setTimeout(() => el.classList.remove("show"), 1900);
}

function appendConsole(line, isErr = false) {
  const box = document.getElementById("consoleBox");
  if (!box) return;
  const div = document.createElement("div");
  div.style.color = isErr ? "#fca5a5" : "#86efac";
  div.textContent = `[${new Date().toLocaleTimeString("ar-EG")}] ${line}`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function clearConsole() {
  const box = document.getElementById("consoleBox");
  if (box) box.innerHTML = "[Console] تم المسح.";
}

window.addEventListener("message", (event) => {
  const d = event.data;
  if (!d || d.__yellowConsole !== true) return;
  appendConsole(d.msg, d.level === "error");
});

function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
  document.getElementById("view-" + viewName)?.classList.add("active");
  document.getElementById("tab-" + viewName)?.classList.add("active");
  if (viewName === "programming") runFullProjectPreview();
}

function switchSubHub(hubName) {
  studioState.subHub = hubName;
  saveStudio();
  document.querySelectorAll(".subhub-tab").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".subhub-panel").forEach(p => p.classList.remove("active"));
  document.getElementById("subtab-" + hubName)?.classList.add("active");
  document.getElementById("subpanel-" + hubName)?.classList.add("active");
  if (hubName === "games-lab") startArcadeGame();
}

/* تحدي الرجل الأصفر */
function saveChallenge() { localStorage.setItem(CHALLENGE_KEY, JSON.stringify(challengeState)); }

function computeStats() {
  const entries = challengeState.entries || {};
  const keys = Object.keys(entries).sort();
  let wins = 0, losses = 0, streak = 0, run = 0, prev = null;
  for (const k of keys) {
    const item = entries[k];
    if (!item || (item.outcome !== "win" && item.outcome !== "loss")) continue;
    if (item.outcome === "win") {
      wins++;
      const isNext = prev && Math.round((new Date(k + "T00:00:00") - new Date(prev + "T00:00:00")) / 86400000) === 1;
      run = isNext ? run + 1 : 1;
    } else {
      losses++;
      run = 0;
    }
    prev = k;
  }
  const todayK = dateKey(now.getFullYear(), now.getMonth(), now.getDate());
  if (prev && entries[prev]?.outcome === "win") {
    const diffDays = Math.round((new Date(todayK + "T00:00:00") - new Date(prev + "T00:00:00")) / 86400000);
    if (diffDays <= 1) streak = run;
  }
  const total = wins + losses;
  const winPct = total ? Math.round((wins / total) * 100) : 0;
  return { wins, losses, total, streak, winPct };
}

function computeMonth(y, m) {
  const prefix = `${y}-${pad2(m + 1)}-`;
  let wins = 0, losses = 0;
  for (const [k, v] of Object.entries(challengeState.entries || {})) {
    if (!k.startsWith(prefix) || !v) continue;
    if (v.outcome === "win") wins++;
    else if (v.outcome === "loss") losses++;
  }
  return { wins, losses };
}

function renderChallenge() {
  document.getElementById("liveDateText").textContent = `${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`;
  document.getElementById("seasonTitle").textContent = `موسم ${curYear}`;
  document.getElementById("yearSelect").value = String(curYear);

  const s = computeStats();
  document.getElementById("yellowScore").textContent = s.losses;
  document.getElementById("yourScore").textContent = s.wins;

  const lead = document.getElementById("leadBanner");
  if (s.total === 0) {
    lead.textContent = "ابدأ بتسجيل يومك لتحديد المتقدم";
    lead.style.color = "var(--text-muted)";
  } else if (s.wins > s.losses) {
    lead.textContent = `أنت متقدم بـ ${s.wins - s.losses} 🏆`;
    lead.style.color = "var(--green)";
  } else if (s.losses > s.wins) {
    lead.textContent = `الرجل الأصفر متقدم بـ ${s.losses - s.wins} ⚡`;
    lead.style.color = "var(--yellow)";
  } else {
    lead.textContent = "تعادل — الجولة مستمرة";
    lead.style.color = "var(--text-main)";
  }

  document.getElementById("progressFill").style.width = `${s.winPct}%`;
  document.getElementById("streakText").textContent = `🔥 سلسلة الانتصارات: ${s.streak}`;
  document.getElementById("pctText").textContent = `نسبة الفوز: ${s.winPct}%`;
  document.getElementById("recordedText").textContent = `الأيام المسجلة: ${s.total}`;

  document.getElementById("monthsStrip").innerHTML = MONTH_ORDER.map(mIdx => {
    const ms = computeMonth(curYear, mIdx);
    return `<button class="month-chip ${mIdx === curMonth ? "active" : ""}" type="button" onclick="selectMonth(${mIdx})"><div class="month-chip-name">${MONTHS_AR[mIdx]}</div><div class="month-chip-score">⚡${ms.losses} : 🏆${ms.wins}</div></button>`;
  }).join("");

  const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate();
  const todayK = dateKey(now.getFullYear(), now.getMonth(), now.getDate());
  const items = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const k = dateKey(curYear, curMonth, d);
    const dt = new Date(curYear, curMonth, d);
    const rec = challengeState.entries[k] || {};
    const isToday = k === todayK;
    const statusCls = rec.outcome === "win" ? "win" : rec.outcome === "loss" ? "loss" : "";
    items.push(`<article class="day-item ${statusCls} ${isToday ? "is-today" : ""}" id="d-${k}"><div class="day-top"><div><div class="day-date-main">${WEEKDAYS_AR[dt.getDay()]}${isToday ? " • اليوم" : ""}</div><div class="day-date-sub">${d} ${MONTHS_AR[curMonth]} ${curYear}</div></div><div class="day-num">${d}</div></div><div class="day-actions"><button class="btn-choice win ${rec.outcome === "win" ? "active" : ""}" type="button" onclick="setOutcome('${k}','win')">مكسب</button><button class="btn-choice loss ${rec.outcome === "loss" ? "active" : ""}" type="button" onclick="setOutcome('${k}','loss')">هزيمة</button><button class="btn-choice" type="button" onclick="editNote('${k}')">📝</button></div><div class="day-note-box" onclick="editNote('${k}')">${rec.note ? "📌 " + esc(rec.note) : "إضافة ملاحظة..."}</div></article>`);
  }
  document.getElementById("daysGrid").innerHTML = items.join("");
}

function setOutcome(k, outcome) {
  const cur = challengeState.entries[k] || {};
  if (cur.outcome === outcome) { delete cur.outcome; showToast("تم إلغاء تسجيل اليوم"); }
  else { cur.outcome = outcome; showToast(outcome === "win" ? "تم تسجيل مكسب 🏆" : "تم تسجيل هزيمة ⚡"); }
  if (!cur.outcome && !cur.note) delete challengeState.entries[k];
  else challengeState.entries[k] = cur;
  saveChallenge(); renderChallenge();
}

function editNote(k) {
  const cur = challengeState.entries[k] || {};
  const next = prompt("ملاحظة اليوم (اتركه فارغاً للحذف):", cur.note || "");
  if (next === null) return;
  const trimmed = next.trim();
  if (trimmed) { cur.note = trimmed; challengeState.entries[k] = cur; }
  else { delete cur.note; if (!cur.outcome) delete challengeState.entries[k]; }
  saveChallenge(); renderChallenge(); showToast("تم تحديث الملاحظة");
}

function selectMonth(m) { curMonth = m; renderChallenge(); }
function changeYear() { curYear = Number(document.getElementById("yearSelect").value); renderChallenge(); }
function jumpToToday() {
  curYear = [2026, 2027, 2028, 2029].includes(now.getFullYear()) ? now.getFullYear() : 2026;
  curMonth = now.getMonth(); renderChallenge();
  const el = document.getElementById("d-" + dateKey(now.getFullYear(), now.getMonth(), now.getDate()));
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}
function resetChallenge() {
  if (!confirm("هل تريد تصفير سجل التحدي بالكامل؟")) return;
  challengeState = { entries: {} }; saveChallenge(); renderChallenge(); showToast("تم تصفير السجل");
}

/* استوديو البرمجة */
function saveStudio() { localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState)); }

function initStudioUI() {
  document.getElementById("projectPresetSelect").value = studioState.preset || "saas_studio";
  document.getElementById("projectTitleInput").value = studioState.title || "منصة ShadowForge الذكية";
  document.getElementById("projectFileInput").value = studioState.fileSlug || "shadowforge-app";
  document.getElementById("projectAccentSelect").value = `${studioState.accent}|${studioState.accentInk}`;
  document.getElementById("htmlEditor").value = studioState.html || "";
  document.getElementById("cssEditor").value = studioState.css || "";
  document.getElementById("jsEditor").value = studioState.js || "";
  switchSubHub(studioState.subHub || "app-builder");
  renderModulePicker();
  renderBlueprints();
  renderCustomLinks();
  updateDesignBuilder();
  labRunRegex();
  runFullProjectPreview();
}

function applyProjectPreset() {
  const key = document.getElementById("projectPresetSelect").value;
  const preset = PROJECT_PRESETS[key];
  if (!preset) return;
  studioState.preset = key;
  studioState.title = preset.title;
  studioState.fileSlug = preset.fileSlug;
  studioState.html = preset.html;
  studioState.css = preset.css;
  studioState.js = preset.js;
  document.getElementById("projectTitleInput").value = preset.title;
  document.getElementById("projectFileInput").value = preset.fileSlug;
  document.getElementById("htmlEditor").value = preset.html;
  document.getElementById("cssEditor").value = preset.css;
  document.getElementById("jsEditor").value = preset.js;
  saveStudio(); runFullProjectPreview(); showToast("تم تحميل القالب");
}

function resetProjectToPreset() { applyProjectPreset(); }

function syncProjectMeta() {
  studioState.title = document.getElementById("projectTitleInput").value.trim() || "منصة ShadowForge الذكية";
  const slug = document.getElementById("projectFileInput").value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-");
  studioState.fileSlug = slug || "shadowforge-app";
  const [accent, accentInk] = document.getElementById("projectAccentSelect").value.split("|");
  studioState.accent = accent; studioState.accentInk = accentInk;
  saveStudio(); runFullProjectPreview();
}

function onCodeInput() {
  studioState.html = document.getElementById("htmlEditor").value;
  studioState.css = document.getElementById("cssEditor").value;
  studioState.js = document.getElementById("jsEditor").value;
  saveStudio(); updateStudioStats();
}

function switchCodeTab(tab) {
  activeCodeTab = tab;
  ["html", "css", "js"].forEach(t => {
    document.getElementById("ctab-" + t)?.classList.toggle("active", t === tab);
    document.getElementById("cpane-" + t)?.classList.toggle("active", t === tab);
  });
}

function copyActiveTabCode() {
  const map = { html: "htmlEditor", css: "cssEditor", js: "jsEditor" };
  const el = document.getElementById(map[activeCodeTab]);
  if (!el) return;
  el.select(); document.execCommand("copy"); showToast("تم النسخ");
}

function formatCurrentCode() {
  if (activeCodeTab === "css") {
    const el = document.getElementById("cssEditor");
    el.value = el.value.replace(/\s*{\s*/g, " {\n  ").replace(/;\s*/g, ";\n  ").replace(/\s*}\s*/g, "\n}\n").trim();
  } else if (activeCodeTab === "html") {
    const el = document.getElementById("htmlEditor");
    el.value = el.value.replace(/>\s+</g, ">\n<").trim();
  }
  onCodeInput(); runFullProjectPreview(); showToast("تم التنسيق");
}

function insertSnippet(type) {
  const snippets = {
    navbar: `
<nav class="top-nav"><strong>${esc(studioState.title)}</strong><span>v6</span></nav>`,
    card: `
<div class="lab-box" style="margin-top:12px;"><h2>بطاقة جديدة</h2><p>محتوى مضاف.</p></div>`,
    modal: `
<div class="lab-box" style="margin-top:12px;"><button class="btn-main" onclick="alert('تم!')">تنبيه</button></div>`,
    storage: `
<div class="lab-box" style="margin-top:12px;"><input id="qS" placeholder="نص..." /> <button class="btn-main" onclick="localStorage.setItem('qS',document.getElementById('qS').value);alert('حُفظ')">حفظ</button></div>`
  };
  document.getElementById("htmlEditor").value += snippets[type] || "";
  onCodeInput(); runFullProjectPreview(); showToast("تم الإدراج");
}

function buildCombinedHTML() {
  const title = esc(studioState.title || "منصة ShadowForge الذكية");
  const accent = studioState.accent || "#facc15";
  const ink = studioState.accentInk || "#090d14";
  const cssVars = `:root { --accent: ${accent}; --accent-ink: ${ink}; }
`;
  const consoleHook = `<script>(function(){const send=(level,args)=>{try{const msg=Array.from(args).map(a=>typeof a==="object"?JSON.stringify(a):String(a)).join(" ");parent.postMessage({__yellowConsole:true,level,msg},"*");}catch(_){}};const oLog=console.log,oErr=console.error;console.log=function(){send("log",arguments);oLog.apply(console,arguments);};console.error=function(){send("error",arguments);oErr.apply(console,arguments);};window.onerror=function(m,l,c){send("error",[m+" ("+l+":"+c+")"]);};})();<\/script>`;

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
${cssVars}${studioState.css || ""}
  </style>
</head>
<body>
${consoleHook}
${studioState.html || ""}
  <script>
try {
${studioState.js || ""}
} catch (err) {
  console.error(err && err.message ? err.message : String(err));
}
  <\/script>
</body>
</html>`;
}

function updateStudioStats() {
  const lines = buildCombinedHTML().split("\n").length;
  const el = document.getElementById("kpiTotalLines");
  if (el) el.textContent = String(lines);
}

function runFullProjectPreview() {
  const frame = document.getElementById("previewFrame");
  if (frame) frame.srcdoc = buildCombinedHTML();
  updateStudioStats();
}

function setViewport(mode) {
  const frame = document.getElementById("previewFrame");
  frame.classList.remove("mode-tablet", "mode-mobile");
  if (mode === "tablet") frame.classList.add("mode-tablet");
  if (mode === "mobile") frame.classList.add("mode-mobile");
  ["desktop", "tablet", "mobile"].forEach(m => document.getElementById("vp-" + m)?.classList.toggle("active", m === mode));
}

function renderModulePicker() {
  const q = (document.getElementById("moduleFilterInput")?.value || "").trim().toLowerCase();
  const filtered = MODULES.filter(m => !q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q));
  document.getElementById("modulesGrid").innerHTML = filtered.map(m => {
    const active = (studioState.selectedModules || []).includes(m.id);
    return `<div class="mod-card ${active ? "selected" : ""}" onclick="toggleModule('${m.id}')"><div><div class="mod-title">${m.name}</div><div class="mod-desc">${m.desc}</div><span class="mod-cat">${m.cat}</span></div><input type="checkbox" ${active ? "checked" : ""} onclick="event.stopPropagation(); toggleModule('${m.id}')" /></div>`;
  }).join("");
}

function toggleModule(id) {
  studioState.selectedModules = studioState.selectedModules || [];
  const idx = studioState.selectedModules.indexOf(id);
  if (idx >= 0) studioState.selectedModules.splice(idx, 1);
  else studioState.selectedModules.push(id);
  saveStudio(); renderModulePicker();
}

function injectSelectedModulesIntoProject() {
  const sel = studioState.selectedModules || [];
  if (!sel.length) { showToast("اختر أداة أولاً"); return; }
  const htmlParts = [], jsParts = [];
  if (sel.includes("counter")) {
    htmlParts.push(`<div class="lab-box"><h2>🔢 عداد</h2><div id="m_c" style="font-size:1.3rem;font-weight:900;">0</div><button class="btn-main" onclick="m_inc()">+1</button></div>`);
    jsParts.push(`let m_cv=0;function m_inc(){m_cv++;const e=document.getElementById("m_c");if(e)e.textContent=m_cv;}`);
  }
  if (sel.includes("calc")) {
    htmlParts.push(`<div class="lab-box"><h2>🧮 جمع</h2><input id="m_a" type="number" placeholder="أ" /> <input id="m_b" type="number" placeholder="ب" /> <button class="btn-main" onclick="m_add()">احسب</button><div id="m_ar">—</div></div>`);
    jsParts.push(`function m_add(){document.getElementById("m_ar").textContent=(+document.getElementById("m_a").value||0)+(+document.getElementById("m_b").value||0);}`);
  }
  if (sel.includes("passgen")) {
    htmlParts.push(`<div class="lab-box"><h2>🔐 باسورد</h2><button class="btn-main" onclick="m_pw()">توليد</button><div id="m_pwr">—</div></div>`);
    jsParts.push(`function m_pw(){const c="AaBbCc123456!@#";let s="";for(let i=0;i<10;i++)s+=c[Math.floor(Math.random()*c.length)];document.getElementById("m_pwr").textContent=s;}`);
  }
  document.getElementById("htmlEditor").value += "\n" + htmlParts.join("\n");
  document.getElementById("jsEditor").value += "\n" + jsParts.join("\n");
  onCodeInput(); runFullProjectPreview(); showToast("تم حقن الأدوات");
}

/* قسم الويب ديزاين */
function getDesignCssText() {
  const r = document.getElementById("designRadiusRange")?.value || "18";
  const p = document.getElementById("designPaddingRange")?.value || "20";
  const g = document.getElementById("designGradSelect")?.value || "linear-gradient(135deg,#0e1621,#19283c)";
  return `.custom-ui-card {
  border-radius: ${r}px;
  padding: ${p}px;
  background: ${g};
  border: 1px solid rgba(250, 204, 21, 0.3);
}`;
}

function updateDesignBuilder() {
  const r = document.getElementById("designRadiusRange")?.value || "18";
  const p = document.getElementById("designPaddingRange")?.value || "20";
  const g = document.getElementById("designGradSelect")?.value || "linear-gradient(135deg,#0e1621,#19283c)";
  if (document.getElementById("designRadiusVal")) document.getElementById("designRadiusVal").textContent = r;
  if (document.getElementById("designPaddingVal")) document.getElementById("designPaddingVal").textContent = p;
  const card = document.getElementById("designLiveCard");
  if (card) { card.style.borderRadius = r + "px"; card.style.padding = p + "px"; card.style.background = g; }
  const out = document.getElementById("designGeneratedCss");
  if (out) out.textContent = getDesignCssText();
}

function injectDesignCss() {
  document.getElementById("cssEditor").value += "\n" + getDesignCssText();
  onCodeInput(); runFullProjectPreview(); showToast("تم حقن التنسيق في style.css");
}

function copyDesignCss() { copyText(getDesignCssText()); }

/* قسم الألعاب (Shadow Dodger) */
let gameTimer = null, playerX = 400, meteors = [], gameScore = 0, gameBest = Number(localStorage.getItem("yp_dodger_best") || "0"), gameOver = false;

function movePlayerStep(dx) {
  playerX = Math.max(24, Math.min(816, playerX + dx));
}

function startArcadeGame() {
  const canvas = document.getElementById("arcadeGameCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  clearInterval(gameTimer);
  playerX = canvas.width / 2;
  meteors = [];
  gameScore = 0;
  gameOver = false;
  document.getElementById("gameScoreLabel").textContent = "النقاط: 0";
  document.getElementById("gameBestLabel").textContent = "الأعلى: " + gameBest;

  canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    playerX = Math.max(24, Math.min(canvas.width - 24, (e.clientX - rect.left) * scaleX));
  };

  window.onkeydown = (e) => {
    if (e.key === "ArrowLeft") movePlayerStep(-26);
    if (e.key === "ArrowRight") movePlayerStep(26);
  };

  gameTimer = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!gameOver) {
      if (Math.random() < 0.14) {
        meteors.push({ x: 20 + Math.random() * (canvas.width - 40), y: -12, r: 10 + Math.random() * 8, sp: 3.5 + Math.random() * 3 });
      }
      gameScore += 1;
      if (gameScore > gameBest) { gameBest = gameScore; localStorage.setItem("yp_dodger_best", String(gameBest)); }
      document.getElementById("gameScoreLabel").textContent = "النقاط: " + gameScore;
      document.getElementById("gameBestLabel").textContent = "الأعلى: " + gameBest;
    }

    // اللاعب
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(playerX, canvas.height - 28, 16, 0, Math.PI * 2);
    ctx.fill();

    // الشهب
    ctx.fillStyle = "#facc15";
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      if (!gameOver) m.y += m.sp;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      const dx = m.x - playerX, dy = m.y - (canvas.height - 28);
      if (Math.hypot(dx, dy) < m.r + 16) gameOver = true;
      if (m.y > canvas.height + 20) meteors.splice(i, 1);
    }

    if (gameOver) {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 22px system-ui";
      ctx.textAlign = "center";
      ctx.fillText("انتهت الجولة! اضغط بدء / إعادة للمحاولة", canvas.width / 2, canvas.height / 2);
    }
  }, 25);
}

/* ذكاء اصطناعي برمجي */
function quickAiPrompt(txt) {
  document.getElementById("progAiInput").value = txt;
  runProgrammingAi();
}

function runProgrammingAi() {
  const q = (document.getElementById("progAiInput")?.value || "").trim();
  const out = document.getElementById("progAiOutput");
  if (!out) return;
  const low = q.toLowerCase();
  if (low.includes("دخول") || low.includes("login")) {
    lastGeneratedAiCode = `<div class="lab-box"><h2>🔐 تسجيل الدخول</h2><input id="uEmail" placeholder="البريد الإلكتروني" /><button class="btn-main" style="margin-top:8px;" onclick="alert('دخول: '+document.getElementById('uEmail').value)">دخول</button></div>`;
  } else if (low.includes("تسعير") || low.includes("pricing")) {
    lastGeneratedAiCode = `<div class="lab-box"><h2>💎 باقة Pro</h2><p>جميع الأدوات والمميزات متاحة مجاناً.</p><button class="btn-main" onclick="alert('تم التفعيل مجاناً')">ابدأ الآن</button></div>`;
  } else if (low.includes("api") || low.includes("fetch")) {
    lastGeneratedAiCode = `<script>async function loadSampleData(){try{const res=await fetch("https://jsonplaceholder.typicode.com/todos/1");const data=await res.json();console.log("API Response:",data);}catch(e){console.error(e);}}loadSampleData();<\/script>`;
  } else {
    lastGeneratedAiCode = `<div class="lab-box"><h2>🤖 وحدة مولّدة: ${esc(q || "مكون ذكي")}</h2><p>كود جاهز للدمج والتخصيص داخل مشروعك.</p><button class="btn-main" onclick="console.log('AI module triggered')">تشغيل</button></div>`;
  }
  out.textContent = lastGeneratedAiCode;
}

function injectAiCodeToProject() {
  if (!lastGeneratedAiCode) runProgrammingAi();
  document.getElementById("htmlEditor").value += "\n" + lastGeneratedAiCode;
  onCodeInput(); runFullProjectPreview(); showToast("تم حقن الكود المولّد");
}

function copyAiOutput() { copyText(document.getElementById("progAiOutput")?.textContent || ""); }

/* ربط المواقع */
function addCustomDevLink() {
  const name = (document.getElementById("customLinkName")?.value || "").trim();
  let url = (document.getElementById("customLinkUrl")?.value || "").trim();
  if (!name || !url) { showToast("أدخل الاسم والرابط"); return; }
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  studioState.customLinks = studioState.customLinks || [];
  studioState.customLinks.push({ name, url });
  saveStudio();
  document.getElementById("customLinkName").value = "";
  document.getElementById("customLinkUrl").value = "";
  renderCustomLinks();
  showToast("تمت إضافة الرابط");
}

function renderCustomLinks() {
  const grid = document.getElementById("customLinksGrid");
  if (!grid) return;
  const list = studioState.customLinks || [];
  grid.innerHTML = list.map(item =>
    `<a class="link-card" href="${esc(item.url)}" target="_blank" rel="noopener"><strong>🔗 ${esc(item.name)}</strong><span>${esc(item.url)}</span></a>`
  ).join("");
}

/* مختبر JSON و Regex و الكتالوج */
function labFormatJson() {
  try { document.getElementById("labJsonOut").textContent = JSON.stringify(JSON.parse(document.getElementById("labJsonInput").value), null, 2); }
  catch (e) { document.getElementById("labJsonOut").textContent = "خطأ: " + e.message; }
}
function labMinifyJson() {
  try { document.getElementById("labJsonOut").textContent = JSON.stringify(JSON.parse(document.getElementById("labJsonInput").value)); }
  catch (e) { document.getElementById("labJsonOut").textContent = "خطأ: " + e.message; }
}
function labRunRegex() {
  const pat = document.getElementById("labRegexPattern")?.value || "";
  const flg = document.getElementById("labRegexFlags")?.value || "g";
  const txt = document.getElementById("labRegexText")?.value || "";
  const out = document.getElementById("labRegexOut");
  if (!out) return;
  try {
    const re = new RegExp(pat, flg.includes("g") ? flg : flg + "g");
    const matches = Array.from(txt.matchAll(re)).map(m => m[0]);
    out.textContent = `عدد المطابقات: ${matches.length}
` + JSON.stringify(matches, null, 2);
  } catch (e) { out.textContent = "خطأ: " + e.message; }
}

function downloadProjectBundle() {
  const blob = new Blob([buildCombinedHTML()], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${studioState.fileSlug || "shadowforge-app"}.html`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("تم تحميل المشروع");
}

function renderBlueprints() {
  document.getElementById("blueprintsGrid").innerHTML = Object.entries(BLUEPRINTS).map(([name, tpl]) =>
    `<div class="blueprint-card"><div class="blueprint-head"><span>${name}</span><button class="btn btn-ghost" style="padding:4px 9px;font-size:0.75rem;" type="button" onclick="copyText(${JSON.stringify(tpl)})">نسخ</button></div><textarea class="code-box" style="min-height:130px;" readonly>${esc(tpl)}</textarea></div>`
  ).join("");
}

function copyText(txt) {
  const ta = document.createElement("textarea");
  ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
  showToast("تم النسخ");
}

function exportSnapshot() {
  const payload = JSON.stringify({ exportedAt: new Date().toISOString(), challenge: challengeState, studio: studioState, sidebar: sidebarState }, null, 2);
  const box = document.getElementById("backupBox");
  if (box) box.value = payload;
  const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "yellow-pro-v6-backup.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("تم تصدير JSON");
}

function importSnapshot() {
  const box = document.getElementById("backupBox");
  if (!box || !box.value.trim()) { showToast("الصق JSON أولاً"); return; }
  try {
    const parsed = JSON.parse(box.value);
    if (parsed.challenge) { challengeState = parsed.challenge; saveChallenge(); renderChallenge(); }
    if (parsed.studio) { studioState = { ...studioState, ...parsed.studio }; saveStudio(); initStudioUI(); }
    if (parsed.sidebar) { sidebarState = { ...sidebarState, ...parsed.sidebar }; saveSidebarState(); initSidebarTools(); }
    showToast("تم الاستيراد بنجاح");
  } catch (e) { showToast("صيغة JSON غير صحيحة"); }
}

/* القائمة الجانبية + مساعد الذكاء الاصطناعي */
function saveSidebarState() { localStorage.setItem(SIDEBAR_KEY, JSON.stringify(sidebarState)); }

function selectQuickPanel(panelId) {
  sidebarState.panel = panelId; saveSidebarState();
  document.querySelectorAll(".q-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".qs-btn").forEach(b => b.classList.toggle("active", b.dataset.qpanel === panelId));
  document.getElementById(panelId)?.classList.add("active");
}

function toggleQuickSidebar() { document.getElementById("quickSidebar")?.classList.toggle("collapsed"); }

function renderSidebarAi() {
  const log = document.getElementById("sidebarAiLog");
  if (!log) return;
  const hist = sidebarState.aiHistory || [];
  log.innerHTML = hist.map(m => `<div class="ai-msg ${m.role === "user" ? "user" : "bot"}">${esc(m.text)}</div>`).join("");
  log.scrollTop = log.scrollHeight;
}

function buildSidebarAiReply(promptText) {
  const t = promptText.toLowerCase();
  if (t.includes("git") || t.includes("termux") || t.includes("رفع")) {
    return "لرفع التعديلات من Termux إلى GitHub: cd ~/storage/shared/YYAPK ثم git add . ثم git commit -m 'v6' ثم git push -u origin main.";
  }
  if (t.includes("لعبة") || t.includes("game") || t.includes("canvas")) {
    return "تم تجهيز لعبة تفادي الشهب داخل قسم البرمجة → تبويب (قسم الألعاب)، ويمكنك تعديل حلقات Canvas مباشرة من تبويب script.js.";
  }
  if (t.includes("تصميم") || t.includes("css") || t.includes("ديزاين")) {
    return "من قسم البرمجة → تبويب (قسم الويب ديزاين) يمكنك ضبط الحواف والظلال والخلفيات وحقن الكود مباشرة في style.css.";
  }
  return `تم استلام طلبك: "${promptText}". أنصحك بتجربة القالب الجاهز في قسم البرمجة، ثم معاينته على مقاس الموبايل والويب، وتصديره كملف .html أو رفعه عبر GitHub.`;
}

function sendSidebarAiMessage() {
  const inp = document.getElementById("sidebarAiInput");
  if (!inp) return;
  const msg = inp.value.trim();
  if (!msg) return;
  sidebarState.aiHistory = sidebarState.aiHistory || [];
  sidebarState.aiHistory.push({ role: "user", text: msg });
  sidebarState.aiHistory.push({ role: "bot", text: buildSidebarAiReply(msg) });
  inp.value = "";
  saveSidebarState();
  renderSidebarAi();
}

function renderQsTasks() {
  const ul = document.getElementById("qsTaskList");
  if (!ul) return;
  ul.innerHTML = (sidebarState.tasks || []).map((t, idx) =>
    `<li><span>${esc(t)}</span><button class="btn btn-ghost" style="padding:4px 9px;" type="button" onclick="delQsTask(${idx})">حذف</button></li>`
  ).join("");
}

function addQsTask() {
  const inp = document.getElementById("qsTaskInput");
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) return;
  sidebarState.tasks = sidebarState.tasks || [];
  sidebarState.tasks.push(val);
  inp.value = ""; saveSidebarState(); renderQsTasks();
}

function delQsTask(idx) {
  sidebarState.tasks.splice(idx, 1); saveSidebarState(); renderQsTasks();
}

function saveQsNote() {
  const box = document.getElementById("qsNoteBox");
  if (!box) return;
  sidebarState.note = box.value; saveSidebarState();
}

function initSidebarTools() {
  const noteBox = document.getElementById("qsNoteBox");
  if (noteBox) noteBox.value = sidebarState.note || "";
  renderQsTasks();
  renderSidebarAi();
  selectQuickPanel(sidebarState.panel || "q-overview");
}

renderChallenge();
initStudioUI();
initSidebarTools();
