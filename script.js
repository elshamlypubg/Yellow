const CHALLENGE_KEY = "yellow_pro_challenge_v2";
const STUDIO_KEY = "yellow_pro_studio_v4";
const SIDEBAR_KEY = "yellow_sidebar_state_v1";

const MONTHS_AR = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];
const WEEKDAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const MONTH_ORDER = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

const PROJECT_PRESETS = {
  landing: {
    title: "منصة Yellow الذكية",
    fileSlug: "yellow-landing-site",
    html: `<header class="hero">
  <span class="badge">مجاني 100% • جاهز للنشر</span>
  <h1>ابنِ موقعك وتطبيقك من الصفر للنهاية</h1>
  <p>واجهة عصرية متجاوبة تعمل على الموبايل والكمبيوتر مع حفظ فوري للبيانات.</p>
  <div class="actions">
    <button onclick="startAction()">ابدأ التجربة الآن</button>
    <button class="ghost" onclick="pingConsole()">اختبار Console</button>
  </div>
</header>

<section class="grid">
  <div class="box">
    <h3>⚡ سرعة وأداء</h3>
    <p>بدون مكتبات ثقيلة أو اشتراكات مدفوعة؛ كل شيء يعمل فوراً في المتصفح.</p>
  </div>
  <div class="box">
    <h3>📱 متوافق مع الأجهزة</h3>
    <p>تصميم مرن يضبط نفسه تلقائياً على شاشات الهواتف والتابلت وسطح المكتب.</p>
  </div>
  <div class="box">
    <h3>🚀 جاهز للنشر</h3>
    <p>ارفع ملفاتك على GitHub Pages أو Vercel بنقرة أو سكربت تلقائي.</p>
  </div>
</section>

<div id="outputBox" class="result">جاهز للتفاعل...</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #070b10;
  color: #f8fafc;
  padding: 24px 16px;
  line-height: 1.65;
}
.hero {
  max-width: 780px;
  margin: 0 auto 20px;
  background: #0e1621;
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 18px;
  padding: 24px;
  text-align: center;
}
.badge {
  display: inline-block;
  background: rgba(250,204,21,0.14);
  color: var(--accent, #facc15);
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 800;
  margin-bottom: 10px;
}
h1 { color: var(--accent, #facc15); font-size: 1.6rem; margin-bottom: 8px; }
p { color: #cbd5e1; font-size: 0.95rem; }
.actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 16px; }
button {
  background: var(--accent, #facc15);
  color: var(--accent-ink, #090d14);
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  font-weight: 800;
  cursor: pointer;
}
button.ghost {
  background: #131e2d;
  color: #f8fafc;
  border: 1px solid rgba(255,255,255,0.12);
}
.grid {
  max-width: 780px;
  margin: 0 auto 16px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
}
.box {
  background: #0e1621;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  padding: 16px;
}
.box h3 { color: var(--accent, #facc15); margin-bottom: 6px; font-size: 1rem; }
.result {
  max-width: 780px;
  margin: 0 auto;
  background: #131e2d;
  border-radius: 12px;
  padding: 12px 16px;
  color: #86efac;
  font-weight: 700;
  text-align: center;
}`,
    js: `function startAction() {
  const el = document.getElementById("outputBox");
  if (el) el.textContent = "✅ تم تشغيل الإجراء بنجاح في " + new Date().toLocaleTimeString("ar-EG");
}
function pingConsole() {
  console.log("Yellow Studio Live Test:", { ok: true, time: new Date().toISOString() });
  const el = document.getElementById("outputBox");
  if (el) el.textContent = "📡 تم إرسال رسالة اختبار إلى Console بالأسفل.";
}`
  },
  webapp: {
    title: "تطبيق الإنتاجية السريع",
    fileSlug: "yellow-productivity-app",
    html: `<div class="app">
  <div class="top">
    <h2>⚡ مدير المهام السريع</h2>
    <span id="countBadge">0 مهام</span>
  </div>
  <div class="add-row">
    <input id="taskInput" type="text" placeholder="اكتب مهمة جديدة واضغط إضافة..." />
    <button onclick="addItem()">إضافة</button>
  </div>
  <ul id="list"></ul>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: #070b10; color: #f8fafc; padding: 20px; }
.app { max-width: 560px; margin: 0 auto; background: #0e1621; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 18px; }
.top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
h2 { color: var(--accent, #facc15); font-size: 1.2rem; }
#countBadge { font-size: 0.82rem; color: #94a3b8; }
.add-row { display: flex; gap: 8px; margin-bottom: 14px; }
input { flex: 1; background: #131e2d; color: #fff; border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; padding: 9px 12px; }
button { background: var(--accent, #facc15); color: var(--accent-ink, #090d14); border: none; border-radius: 10px; padding: 9px 14px; font-weight: 800; cursor: pointer; }
ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
li { display: flex; justify-content: space-between; align-items: center; background: #131e2d; padding: 10px 12px; border-radius: 10px; }
li.done span { text-decoration: line-through; opacity: 0.55; }
.del { background: rgba(239,68,68,0.2); color: #fca5a5; padding: 5px 10px; }`,
    js: `const STORE_KEY = "yellow_preset_tasks_v1";
let items = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(items)); render(); }
function addItem() {
  const inp = document.getElementById("taskInput");
  const txt = inp.value.trim();
  if (!txt) return;
  items.push({ text: txt, done: false });
  inp.value = "";
  save();
}
function toggleItem(i) { items[i].done = !items[i].done; save(); }
function delItem(i) { items.splice(i, 1); save(); }
function render() {
  const ul = document.getElementById("list");
  const badge = document.getElementById("countBadge");
  if (badge) badge.textContent = items.length + " مهام";
  if (!ul) return;
  ul.innerHTML = items.map((x, i) => '<li class="' + (x.done ? "done" : "") + '"><span onclick="toggleItem(' + i + ')" style="cursor:pointer;flex:1;">' + x.text + '</span><button class="del" onclick="delItem(' + i + ')">حذف</button></li>').join("");
}
render();`
  },
  showcase: {
    title: "معرض أعمالي وتطبيقاتي",
    fileSlug: "yellow-portfolio-showcase",
    html: `<div class="wrap">
  <div class="card">
    <h1>📱 معرض المشاريع والتطبيقات</h1>
    <p>اختر مشروعاً لمعاينة تفاصيله السريعة.</p>
    <div class="tabs">
      <button onclick="showProj('web')">موقع ويب</button>
      <button onclick="showProj('mobile')">تطبيق موبايل</button>
      <button onclick="showProj('bot')">أداة أتمتة</button>
    </div>
    <div id="projDetail" class="detail">اختر أحد المشاريع بالأعلى لعرض التفاصيل.</div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: #070b10; color: #f8fafc; padding: 20px; }
.wrap { max-width: 640px; margin: 0 auto; }
.card { background: #0e1621; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 20px; }
h1 { color: var(--accent, #facc15); font-size: 1.3rem; margin-bottom: 6px; }
p { color: #94a3b8; margin-bottom: 14px; }
.tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
button { background: var(--accent, #facc15); color: var(--accent-ink, #090d14); border: none; border-radius: 10px; padding: 9px 14px; font-weight: 800; cursor: pointer; }
.detail { background: #131e2d; border-radius: 12px; padding: 14px; color: #e2e8f0; }`,
    js: `const info = {
  web: "🌐 موقع ويب متجاوب مبني بـ HTML5 و CSS3 و JavaScript مع نشر فوري على GitHub و Vercel.",
  mobile: "📱 واجهة تطبيق مصممة لتجربة لمس سلسة وقابلة للتغليف عبر WebView.",
  bot: "⚙️ سكربت أتمتة لتنظيف الملفات ورفع التحديثات تلقائياً."
};
function showProj(k) {
  const el = document.getElementById("projDetail");
  if (el) el.textContent = info[k] || "";
}`
  },
  blank: {
    title: "مشروع جديد",
    fileSlug: "new-web-project",
    html: `<main class="box">
  <h1>مرحباً بك في مشروعك الجديد</h1>
  <p>ابدأ بكتابة عناصر HTML هنا ونسّقها في style.css وبرمجها في script.js.</p>
</main>`,
    css: `body { font-family: system-ui, sans-serif; background: #070b10; color: #f8fafc; padding: 24px; }
.box { max-width: 600px; margin: 0 auto; background: #0e1621; padding: 20px; border-radius: 14px; }
h1 { color: var(--accent, #facc15); margin-bottom: 8px; }`,
    js: `console.log("Blank project loaded!");`
  }
};

const MODULES = [
  { id: "counter", cat: "أدوات", name: "🔢 عداد إنجاز", desc: "عداد زيادة وإنقاص وتصفير فوري." },
  { id: "calc", cat: "حسابات", name: "🧮 حاسبة سريعة", desc: "عمليات حسابية (+ - × ÷)." },
  { id: "pct", cat: "حسابات", name: "📊 حاسبة نسبة مئوية", desc: "حساب نسبة جزء من الكل." },
  { id: "unitconv", cat: "حسابات", name: "⚖️ محول وحدات", desc: "كم/ميل، كجم/رطل، مئوي/فهرنهايت." },
  { id: "timer", cat: "أدوات", name: "⏱️ ساعة إيقاف", desc: "مؤقت زمني بالثواني والدقائق." },
  { id: "picker", cat: "أدوات", name: "🎲 قرعة عشوائية", desc: "اختيار عشوائي من قائمة." },
  { id: "passgen", cat: "أمان", name: "🔐 مولد كلمات مرور", desc: "إنشاء كلمات مرور قوية." },
  { id: "jsonfmt", cat: "برمجة", name: "{ } منسق JSON", desc: "تنسيق وفحص نصوص JSON." },
  { id: "base64", cat: "برمجة", name: "🔄 محول Base64 / URL", desc: "تشفير وفك Base64 و URL Encode." },
  { id: "notes", cat: "إنتاجية", name: "📝 مفكرة سريعة", desc: "ملاحظات محفوظة محلياً." },
  { id: "tasks", cat: "إنتاجية", name: "✅ قائمة مهام", desc: "مهام قابلة للإضافة والحذف." },
  { id: "snippets", cat: "برمجة", name: "📌 بنك مقتطفات", desc: "حفظ مقتطفات أكواد سريعة." }
];

const BLUEPRINTS = {
  "deploy.sh (Termux → GitHub)": `#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
git config --global --add safe.directory /storage/emulated/0/YYAPK
cd ~/storage/shared/YYAPK
git branch -M main
git add .
git commit -m "\${1:-update site}" || true
git push -u origin main`,
  "MainActivity.java (Android WebView)": `package com.yellow.customapp;

import android.annotation.SuppressLint;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    private WebView webView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        setContentView(webView);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.loadUrl("file:///android_asset/index.html");
    }
}`,
  "AndroidManifest.xml": `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.yellow.customapp">
    <uses-permission android:name="android.permission.INTERNET" />
    <application
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:usesCleartextTraffic="true"
        android:theme="@style/Theme.AppCompat.NoActionBar">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`,
  "vercel.json": `{
  "cleanUrls": true,
  "trailingSlash": false
}`
};

const now = new Date();
let challengeState = JSON.parse(localStorage.getItem(CHALLENGE_KEY) || '{"entries":{}}');
let studioState = JSON.parse(localStorage.getItem(STUDIO_KEY) || "null") || {
  preset: "landing",
  title: PROJECT_PRESETS.landing.title,
  fileSlug: PROJECT_PRESETS.landing.fileSlug,
  accent: "#facc15",
  accentInk: "#090d14",
  html: PROJECT_PRESETS.landing.html,
  css: PROJECT_PRESETS.landing.css,
  js: PROJECT_PRESETS.landing.js,
  selectedModules: ["counter", "calc", "passgen"]
};
let sidebarState = JSON.parse(localStorage.getItem(SIDEBAR_KEY) || "null") || {
  panel: "q-overview",
  tasks: [],
  note: ""
};

let curYear = [2026, 2027, 2028, 2029].includes(now.getFullYear()) ? now.getFullYear() : 2026;
let curMonth = now.getMonth();
let activeCodeTab = "html";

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

/* استوديو البرمجة الاحترافي */
function saveStudio() {
  localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState));
}

function initStudioUI() {
  document.getElementById("projectPresetSelect").value = studioState.preset || "landing";
  document.getElementById("projectTitleInput").value = studioState.title || "تطبيقي الاحترافي";
  document.getElementById("projectFileInput").value = studioState.fileSlug || "my-pro-app";
  document.getElementById("projectAccentSelect").value = `${studioState.accent}|${studioState.accentInk}`;
  document.getElementById("htmlEditor").value = studioState.html || "";
  document.getElementById("cssEditor").value = studioState.css || "";
  document.getElementById("jsEditor").value = studioState.js || "";
  renderModulePicker();
  renderBlueprints();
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
  saveStudio();
  runFullProjectPreview();
  showToast("تم تحميل قالب المشروع");
}

function resetProjectToPreset() {
  applyProjectPreset();
}

function syncProjectMeta() {
  studioState.title = document.getElementById("projectTitleInput").value.trim() || "تطبيقي الاحترافي";
  const slug = document.getElementById("projectFileInput").value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-");
  studioState.fileSlug = slug || "my-pro-app";
  const [accent, accentInk] = document.getElementById("projectAccentSelect").value.split("|");
  studioState.accent = accent;
  studioState.accentInk = accentInk;
  saveStudio();
  runFullProjectPreview();
}

function onCodeInput() {
  studioState.html = document.getElementById("htmlEditor").value;
  studioState.css = document.getElementById("cssEditor").value;
  studioState.js = document.getElementById("jsEditor").value;
  saveStudio();
  updateStudioStats();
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
  el.select();
  document.execCommand("copy");
  showToast(`تم نسخ ${activeCodeTab}`);
}

function formatCurrentCode() {
  if (activeCodeTab === "css") {
    const el = document.getElementById("cssEditor");
    el.value = el.value.replace(/\s*{\s*/g, " {
  ").replace(/;\s*/g, ";
  ").replace(/\s*}\s*/g, "
}
").trim();
  } else if (activeCodeTab === "html") {
    const el = document.getElementById("htmlEditor");
    el.value = el.value.replace(/>\s+</g, ">
<").trim();
  }
  onCodeInput();
  runFullProjectPreview();
  showToast("تم تنسيق الكود");
}

function insertSnippet(type) {
  const snippets = {
    html: {
      navbar: `
<nav class="navbar"><strong>${esc(studioState.title)}</strong><span>جاهز</span></nav>`,
      card: `
<div class="box"><h3>بطاقة جديدة</h3><p>محتوى مضاف بسرعة من الاستوديو.</p></div>`,
      modal: `
<div class="box"><button onclick="alert('تم تفعيل النافذة!')">عرض تنبيه</button></div>`,
      storage: `
<div class="box"><input id="quickSaveInp" placeholder="احفظ نصاً..." /><button onclick="localStorage.setItem('quick_txt', document.getElementById('quickSaveInp').value); alert('تم الحفظ محلياً');">حفظ</button></div>`
    },
    css: {
      navbar: `
.navbar { display:flex; justify-content:space-between; padding:12px 16px; background:#0e1621; border-radius:12px; margin-bottom:12px; color:var(--accent,#facc15); }`,
      card: `
.box { background:#0e1621; padding:14px; border-radius:12px; margin-bottom:10px; }`,
      modal: `
button { cursor:pointer; }`,
      storage: `
input { padding:8px 10px; border-radius:8px; margin-left:6px; }`
    },
    js: {
      navbar: `
console.log("Navbar snippet ready");`,
      card: `
console.log("Card snippet ready");`,
      modal: `
console.log("Alert snippet ready");`,
      storage: `
console.log("Saved value:", localStorage.getItem("quick_txt") || "");`
    }
  };

  const hEl = document.getElementById("htmlEditor");
  const cEl = document.getElementById("cssEditor");
  const jEl = document.getElementById("jsEditor");
  hEl.value += snippets.html[type] || "";
  if (snippets.css[type] && !cEl.value.includes(snippets.css[type].trim().split("{")[0].trim())) {
    cEl.value += snippets.css[type];
  }
  jEl.value += snippets.js[type] || "";
  onCodeInput();
  runFullProjectPreview();
  showToast("تم إدراج المقتطف وتشغيله");
}

function buildCombinedHTML() {
  const title = esc(studioState.title || "تطبيقي الاحترافي");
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
  const combined = buildCombinedHTML();
  const lines = combined.split("
").length;
  const kb = (new Blob([combined]).size / 1024).toFixed(1);
  const lEl = document.getElementById("kpiTotalLines");
  const sEl = document.getElementById("kpiProjectSize");
  if (lEl) lEl.textContent = String(lines);
  if (sEl) sEl.textContent = `${kb} KB`;
}

function runFullProjectPreview() {
  const combined = buildCombinedHTML();
  const frame = document.getElementById("previewFrame");
  if (frame) frame.srcdoc = combined;
  updateStudioStats();
}

function setViewport(mode) {
  const frame = document.getElementById("previewFrame");
  frame.classList.remove("mode-tablet", "mode-mobile");
  if (mode === "tablet") frame.classList.add("mode-tablet");
  if (mode === "mobile") frame.classList.add("mode-mobile");
  ["desktop", "tablet", "mobile"].forEach(m => document.getElementById("vp-" + m)?.classList.toggle("active", m === mode));
  const labels = { desktop: "سطح المكتب", tablet: "تابلت", mobile: "موبايل" };
  document.getElementById("kpiViewport").textContent = labels[mode] || "سطح المكتب";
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
  saveStudio();
  renderModulePicker();
}

function injectSelectedModulesIntoProject() {
  const sel = studioState.selectedModules || [];
  if (!sel.length) {
    showToast("اختر أداة واحدة على الأقل أولاً");
    return;
  }

  const htmlParts = [];
  const jsParts = [];

  if (sel.includes("counter")) {
    htmlParts.push(`<div class="box"><h3>🔢 عداد إنجاز</h3><div id="m_cVal" style="font-size:1.5rem;font-weight:900;margin:8px 0;">0</div><button onclick="m_chgC(1)">+1</button> <button class="ghost" onclick="m_chgC(0)">تصفير</button></div>`);
    jsParts.push(`let m_c=0;function m_chgC(d){m_c=d===0?0:m_c+d;const e=document.getElementById("m_cVal");if(e)e.textContent=m_c;}`);
  }
  if (sel.includes("calc")) {
    htmlParts.push(`<div class="box"><h3>🧮 حاسبة سريعة</h3><input id="m_a" type="number" placeholder="أول" style="width:90px;" /> <input id="m_b" type="number" placeholder="ثانٍ" style="width:90px;" /> <button onclick="m_calc()">جمع</button><div id="m_cRes" style="margin-top:6px;">—</div></div>`);
    jsParts.push(`function m_calc(){const a=+document.getElementById("m_a").value||0,b=+document.getElementById("m_b").value||0;document.getElementById("m_cRes").textContent="المجموع: "+(a+b);}`);
  }
  if (sel.includes("pct")) {
    htmlParts.push(`<div class="box"><h3>📊 نسبة مئوية</h3><input id="m_p1" type="number" placeholder="الجزء" style="width:90px;" /> <input id="m_p2" type="number" placeholder="الكل" style="width:90px;" /> <button onclick="m_pct()">احسب %</button><div id="m_pRes" style="margin-top:6px;">—</div></div>`);
    jsParts.push(`function m_pct(){const p=+document.getElementById("m_p1").value||0,w=+document.getElementById("m_p2").value||0;document.getElementById("m_pRes").textContent=w?((p/w)*100).toFixed(1)+"%":"—";}`);
  }
  if (sel.includes("unitconv")) {
    htmlParts.push(`<div class="box"><h3>⚖️ محول كم → ميل</h3><input id="m_km" type="number" placeholder="كم" style="width:110px;" /> <button onclick="m_conv()">تحويل</button><div id="m_uRes" style="margin-top:6px;">—</div></div>`);
    jsParts.push(`function m_conv(){const k=+document.getElementById("m_km").value||0;document.getElementById("m_uRes").textContent=(k*0.621371).toFixed(2)+" ميل";}`);
  }
  if (sel.includes("timer")) {
    htmlParts.push(`<div class="box"><h3>⏱️ مؤقت ثوانٍ</h3><div id="m_tm" style="font-size:1.3rem;font-weight:800;margin:6px 0;">0s</div><button onclick="m_togTm()">بدء / إيقاف</button></div>`);
    jsParts.push(`let m_s=0,m_iv=null;function m_togTm(){if(m_iv){clearInterval(m_iv);m_iv=null;}else{m_iv=setInterval(()=>{m_s++;const e=document.getElementById("m_tm");if(e)e.textContent=m_s+"s";},1000);}}`);
  }
  if (sel.includes("picker")) {
    htmlParts.push(`<div class="box"><h3>🎲 قرعة</h3><input id="m_pk" placeholder="خيار1,خيار2" style="width:160px;" /> <button onclick="m_pick()">اختر</button><div id="m_pkRes" style="margin-top:6px;">—</div></div>`);
    jsParts.push(`function m_pick(){const arr=(document.getElementById("m_pk").value||"أ,ب,ج").split(",").map(x=>x.trim()).filter(Boolean);document.getElementById("m_pkRes").textContent=arr[Math.floor(Math.random()*arr.length)]||"—";}`);
  }
  if (sel.includes("passgen")) {
    htmlParts.push(`<div class="box"><h3>🔐 كلمة مرور</h3><button onclick="m_pw()">توليد</button><div id="m_pwRes" style="margin-top:6px;direction:ltr;text-align:right;">—</div></div>`);
    jsParts.push(`function m_pw(){const ch="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#";let out="";for(let i=0;i<12;i++)out+=ch[Math.floor(Math.random()*ch.length)];document.getElementById("m_pwRes").textContent=out;}`);
  }
  if (sel.includes("jsonfmt")) {
    htmlParts.push(`<div class="box"><h3>{ } فاحص JSON</h3><input id="m_j" placeholder='{"a":1}' style="width:170px;" /> <button onclick="m_jf()">تنسيق</button><pre id="m_jRes" style="margin-top:6px;direction:ltr;text-align:left;"></pre></div>`);
    jsParts.push(`function m_jf(){try{document.getElementById("m_jRes").textContent=JSON.stringify(JSON.parse(document.getElementById("m_j").value),null,2);}catch(e){document.getElementById("m_jRes").textContent="JSON غير صالح";}}`);
  }
  if (sel.includes("base64")) {
    htmlParts.push(`<div class="box"><h3>🔄 Base64</h3><input id="m_b" placeholder="نص" style="width:140px;" /> <button onclick="m_eb()">تشفير</button><div id="m_bRes" style="margin-top:6px;direction:ltr;text-align:right;">—</div></div>`);
    jsParts.push(`function m_eb(){try{document.getElementById("m_bRes").textContent=btoa(unescape(encodeURIComponent(document.getElementById("m_b").value)));}catch(_){document.getElementById("m_bRes").textContent="خطأ";}}`);
  }
  if (sel.includes("notes")) {
    htmlParts.push(`<div class="box"><h3>📝 ملاحظة سريعة</h3><input id="m_nt" placeholder="اكتب ملاحظة..." oninput="localStorage.setItem('m_note',this.value)" /></div>`);
    jsParts.push(`const mn=document.getElementById("m_nt");if(mn)mn.value=localStorage.getItem("m_note")||"";`);
  }
  if (sel.includes("tasks")) {
    htmlParts.push(`<div class="box"><h3>✅ مهمة سريعة</h3><input id="m_tk" placeholder="مهمة..." /> <button onclick="alert('تمت إضافة: '+document.getElementById('m_tk').value)">إضافة</button></div>`);
  }
  if (sel.includes("snippets")) {
    htmlParts.push(`<div class="box"><h3>📌 مقتطف جاهز</h3><code style="direction:ltr;display:block;">console.log("Yellow Ready");</code></div>`);
  }

  document.getElementById("htmlEditor").value += "
<section class="grid">
  " + htmlParts.join("
  ") + "
</section>";
  document.getElementById("jsEditor").value += "
" + jsParts.join("
");
  onCodeInput();
  runFullProjectPreview();
  showToast("تم حقن الأدوات في المشروع");
}

function downloadProjectBundle() {
  const code = buildCombinedHTML();
  const blob = new Blob([code], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${studioState.fileSlug || "my-pro-app"}.html`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`تم تحميل ${studioState.fileSlug}.html`);
}

function renderBlueprints() {
  document.getElementById("blueprintsGrid").innerHTML = Object.entries(BLUEPRINTS).map(([name, tpl]) =>
    `<div class="blueprint-card"><div class="blueprint-head"><span>${name}</span><button class="btn btn-ghost" style="padding:4px 9px;font-size:0.75rem;" type="button" onclick="copyText(${JSON.stringify(tpl)})">نسخ</button></div><textarea class="code-box" style="min-height:135px;" readonly>${esc(tpl)}</textarea></div>`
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
  a.href = url; a.download = "yellow-pro-backup.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("تم تصدير النسخة الاحتياطية JSON");
}

function importSnapshot() {
  const box = document.getElementById("backupBox");
  if (!box || !box.value.trim()) { showToast("الصق نص JSON أولاً"); return; }
  try {
    const parsed = JSON.parse(box.value);
    if (parsed.challenge) { challengeState = parsed.challenge; saveChallenge(); renderChallenge(); }
    if (parsed.studio) { studioState = parsed.studio; saveStudio(); initStudioUI(); }
    if (parsed.sidebar) { sidebarState = parsed.sidebar; saveSidebarState(); initSidebarTools(); }
    showToast("تم استيراد النسخة بنجاح");
  } catch (e) { showToast("صيغة JSON غير صحيحة"); }
}

/* القائمة الجانبية والمهام */
function saveSidebarState() { localStorage.setItem(SIDEBAR_KEY, JSON.stringify(sidebarState)); }

function selectQuickPanel(panelId) {
  sidebarState.panel = panelId;
  saveSidebarState();
  document.querySelectorAll(".q-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".qs-btn").forEach(b => b.classList.toggle("active", b.dataset.qpanel === panelId));
  document.getElementById(panelId)?.classList.add("active");
}

function toggleQuickSidebar() {
  document.getElementById("quickSidebar")?.classList.toggle("collapsed");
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
  inp.value = "";
  saveSidebarState();
  renderQsTasks();
}

function delQsTask(idx) {
  sidebarState.tasks.splice(idx, 1);
  saveSidebarState();
  renderQsTasks();
}

function saveQsNote() {
  const box = document.getElementById("qsNoteBox");
  if (!box) return;
  sidebarState.note = box.value;
  saveSidebarState();
}

function initSidebarTools() {
  const noteBox = document.getElementById("qsNoteBox");
  if (noteBox) noteBox.value = sidebarState.note || "";
  renderQsTasks();
  selectQuickPanel(sidebarState.panel || "q-overview");
}

renderChallenge();
initStudioUI();
initSidebarTools();
