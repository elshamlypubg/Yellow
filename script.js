const CHALLENGE_KEY = "yellow_pro_challenge_v2";
const STUDIO_KEY = "yellow_pro_studio_v3";
const SIDEBAR_KEY = "yellow_sidebar_state_v1";

const MONTHS_AR = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];
const WEEKDAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const MONTH_ORDER = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

const MODULES = [
  { id: "tasks", cat: "إنتاجية", name: "✅ قائمة مهام", desc: "إضافة، إكمال، وحذف المهام مع حفظ محلي." },
  { id: "notes", cat: "إنتاجية", name: "📝 مفكرة سريعة", desc: "تدوين الملاحظات وحفظها تلقائياً." },
  { id: "counter", cat: "إنتاجية", name: "🔢 عداد إنجاز", desc: "زيادة وإنقاص وتصفير عداد يومي." },
  { id: "calc", cat: "حسابات", name: "🧮 حاسبة سريعة", desc: "عمليات حسابية فورية (+ - × ÷)." },
  { id: "pct", cat: "حسابات", name: "📊 حاسبة نسبة مئوية", desc: "حساب نسبة جزء من الكل وزيادة/خصم نسبة." },
  { id: "unitconv", cat: "حسابات", name: "⚖️ محول وحدات", desc: "تحويل الكيلومتر/ميل والكيلوجرام/رطل والسليزيوس/فهرنهايت." },
  { id: "timer", cat: "أدوات", name: "⏱️ ساعة إيقاف", desc: "مؤقت زمني بالثواني والدقائق." },
  { id: "picker", cat: "أدوات", name: "🎲 قرعة عشوائية", desc: "اختيار عشوائي من قائمة خياراتك." },
  { id: "passgen", cat: "أمان", name: "🔐 مولد كلمات مرور", desc: "إنشاء كلمات مرور قوية قابلة للنسخ." },
  { id: "jsonfmt", cat: "برمجة", name: "{ } منسق وفاحص JSON", desc: "تنسيق نصوص JSON والتحقق من صحتها." },
  { id: "base64", cat: "برمجة", name: "🔄 محول Base64 / URL", desc: "تشفير وفك ترميز Base64 وURL Encode." },
  { id: "snippets", cat: "برمجة", name: "📌 بنك مقتطفات كود", desc: "حفظ واستدعاء مقتطفات أكواد سريعة." }
];

const STARTER_TEMPLATES = {
  web_html: {
    filename: "interactive-page.html",
    isHtml: true,
    code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>لوحة تجربة سريعة</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #090e16; color: #f8fafc; padding: 20px; }
    .panel { max-width: 520px; margin: 0 auto; background: #111b29; padding: 18px; border-radius: 14px; border: 1px solid rgba(250,204,21,.25); }
    h2 { color: #facc15; margin-bottom: 10px; }
    button { background: #facc15; color: #090d14; border: none; padding: 9px 14px; border-radius: 10px; font-weight: 800; cursor: pointer; }
    pre { margin-top: 12px; background: #070b10; padding: 12px; border-radius: 10px; color: #86efac; direction: ltr; text-align: left; }
  </style>
</head>
<body>
  <div class="panel">
    <h2>⚡ تجربة قالب HTML + JS</h2>
    <p>اختبر التفاعل الفوري وإرسال الرسائل إلى Console الاستوديو.</p>
    <button onclick="runDemo()">تشغيل اختبار</button>
    <pre id="out">جاهز...</pre>
  </div>
  <script>
    function runDemo() {
      const info = { status: "ok", time: new Date().toLocaleTimeString("ar-EG") };
      document.getElementById("out").textContent = JSON.stringify(info, null, 2);
      console.log("Demo executed:", info);
    }
  <\/script>
</body>
</html>`
  },
  python_cli: {
    filename: "project_organizer.py",
    isHtml: false,
    code: "#!/usr/bin/env python3\nfrom pathlib import Path\n\ndef scan_directory(target: str = '.'):\n    root = Path(target)\n    if not root.exists():\n        print('المسار غير موجود:', target)\n        return\n    files = [p for p in root.rglob('*') if p.is_file()]\n    total_kb = sum(p.stat().st_size for p in files) / 1024\n    print(f'عدد الملفات: {len(files)} | الحجم الإجمالي: {total_kb:.2f} KB')\n\nif __name__ == '__main__':\n    scan_directory('.')"
  },
  termux_sh: {
    filename: "clean-workspace.sh",
    isHtml: false,
    code: "#!/data/data/com.termux/files/usr/bin/bash\nset -euo pipefail\nTARGET_DIR=\"${1:-$HOME/Yellow}\"\nmkdir -p \"$TARGET_DIR\"\nls -lh \"$TARGET_DIR\""
  },
  js_api: {
    filename: "utils-toolkit.js",
    isHtml: false,
    code: "export const slugify = (str = '') => String(str).trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '');\nexport const safeJsonParse = (raw, fallback = null) => { try { return JSON.parse(raw); } catch { return fallback; } };"
  }
};

const APK_TEMPLATES = {
  "MainActivity.java": `package com.yellow.customapp;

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

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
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
  "app-build.gradle": `android {
    compileSdk 35
    defaultConfig {
        applicationId "com.yellow.customapp"
        minSdk 24
        targetSdk 35
        versionCode 1
        versionName "1.0.0"
    }
}
dependencies {
    implementation "androidx.appcompat:appcompat:1.7.0"
}`,
  "termux-serve.sh": `#!/data/data/com.termux/files/usr/bin/bash
PORT="\${1:-8080}"
echo "🚀 معاينة محلية على: http://127.0.0.1:\$PORT"
python3 -m http.server "\$PORT" --bind 127.0.0.1`
};

const now = new Date();
let challengeState = JSON.parse(localStorage.getItem(CHALLENGE_KEY) || '{"entries":{}}');
let studioState = JSON.parse(localStorage.getItem(STUDIO_KEY) || 'null') || {
  appName: "استوديو الرجل الأصفر الذكي",
  fileSlug: "yellow-smart-app",
  accent: "#facc15",
  accentInk: "#090d14",
  modules: ["tasks", "notes", "counter", "pct", "jsonfmt", "passgen"]
};
let sidebarState = JSON.parse(localStorage.getItem(SIDEBAR_KEY) || 'null') || {
  panel: "q-overview",
  tasks: [],
  note: ""
};

let curYear = [2026, 2027, 2028, 2029].includes(now.getFullYear()) ? now.getFullYear() : 2026;
let curMonth = now.getMonth();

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
  if (viewName === "programming") rebuildStudio();
}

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

function initStudioUI() {
  document.getElementById("appNameInput").value = studioState.appName;
  document.getElementById("fileSlugInput").value = studioState.fileSlug;
  document.getElementById("themeSelect").value = `${studioState.accent}|${studioState.accentInk}`;
  loadStarterTemplate(); renderModulePicker(); renderBlueprints(); rebuildStudio();
}

function updateStudioConfig() {
  studioState.appName = document.getElementById("appNameInput").value.trim() || "استوديو الرجل الأصفر الذكي";
  const slug = document.getElementById("fileSlugInput").value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-");
  studioState.fileSlug = slug || "yellow-smart-app";
  const [accent, accentInk] = document.getElementById("themeSelect").value.split("|");
  studioState.accent = accent; studioState.accentInk = accentInk;
  localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState));
  rebuildStudio();
}

function renderModulePicker() {
  const q = (document.getElementById("moduleFilterInput")?.value || "").trim().toLowerCase();
  const filtered = MODULES.filter(m => !q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q));
  document.getElementById("modulesGrid").innerHTML = filtered.map(m => {
    const active = studioState.modules.includes(m.id);
    return `<div class="mod-card ${active ? "selected" : ""}" onclick="toggleModule('${m.id}')"><div><div class="mod-title">${m.name}</div><div class="mod-desc">${m.desc}</div><span class="mod-cat">${m.cat}</span></div><input type="checkbox" ${active ? "checked" : ""} onclick="event.stopPropagation(); toggleModule('${m.id}')" /></div>`;
  }).join("");
}

function toggleModule(id) {
  const idx = studioState.modules.indexOf(id);
  if (idx >= 0) studioState.modules.splice(idx, 1); else studioState.modules.push(id);
  localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState));
  renderModulePicker(); rebuildStudio();
}

function selectAllModules() {
  studioState.modules = MODULES.map(m => m.id);
  localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState));
  renderModulePicker(); rebuildStudio(); showToast("تم تحديد جميع الأدوات الـ 12");
}

function clearModules() {
  studioState.modules = [];
  localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState));
  renderModulePicker(); rebuildStudio(); showToast("تم إلغاء تحديد الأدوات");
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

function injectConsoleHook(htmlStr) {
  const hook = `<script>(function(){const send=(level,args)=>{try{const msg=Array.from(args).map(a=>typeof a==="object"?JSON.stringify(a):String(a)).join(" ");parent.postMessage({__yellowConsole:true,level,msg},"*");}catch(_){}};const oLog=console.log,oErr=console.error;console.log=function(){send("log",arguments);oLog.apply(console,arguments);};console.error=function(){send("error",arguments);oErr.apply(console,arguments);};window.onerror=function(m,l,c){send("error",[m+" ("+l+":"+c+")"]);};})();<\/script>`;
  return htmlStr.replace("<body>", "<body>\n" + hook);
}

function buildSingleHTML() {
  const title = esc(studioState.appName);
  const accent = studioState.accent, ink = studioState.accentInk, m = studioState.modules;
  const sections = [];
  const js = [
    `const DB_KEY = "yellow_gen_v3_${studioState.fileSlug.replace(/[^a-z0-9_]/gi, "_")}";`,
    `let db = JSON.parse(localStorage.getItem(DB_KEY) || '{"tasks":[],"note":"","count":0,"snippets":[]}');`,
    `const save = () => localStorage.setItem(DB_KEY, JSON.stringify(db));`
  ];

  if (m.includes("tasks")) {
    sections.push(`<div class="box"><h3>✅ قائمة المهام</h3><div class="row"><input id="tIn" placeholder="مهمة جديدة..." /><button onclick="addT()">إضافة</button></div><ul id="tList"></ul></div>`);
    js.push(`function drawT(){const ul=document.getElementById("tList");if(!ul)return;ul.innerHTML=(db.tasks||[]).map((x,i)=>'<li class="'+(x.done?'done':'')+'"><span onclick="togT('+i+')">'+x.text+'</span><button class="sec" onclick="delT('+i+')">✕</button></li>').join('');}function addT(){const i=document.getElementById("tIn");if(!i.value.trim())return;db.tasks=db.tasks||[];db.tasks.push({text:i.value.trim(),done:false});i.value='';save();drawT();}function togT(i){db.tasks[i].done=!db.tasks[i].done;save();drawT();}function delT(i){db.tasks.splice(i,1);save();drawT();}drawT();`);
  }
  if (m.includes("notes")) {
    sections.push(`<div class="box"><h3>📝 المفكرة</h3><textarea id="nArea" rows="3" placeholder="اكتب ملاحظتك..." oninput="db.note=this.value;save()"></textarea></div>`);
    js.push(`const na=document.getElementById("nArea");if(na)na.value=db.note||'';`);
  }
  if (m.includes("counter")) {
    sections.push(`<div class="box"><h3>🔢 العداد</h3><div class="big" id="cVal">0</div><div class="row"><button onclick="chgC(1)">+1</button><button onclick="chgC(-1)">-1</button><button class="sec" onclick="db.count=0;save();drawC()">تصفير</button></div></div>`);
    js.push(`function drawC(){const e=document.getElementById("cVal");if(e)e.textContent=db.count||0;}function chgC(d){db.count=(db.count||0)+d;save();drawC();}drawC();`);
  }
  if (m.includes("calc")) {
    sections.push(`<div class="box"><h3>🧮 حاسبة سريعة</h3><div class="row"><input id="a" type="number" placeholder="أول" /><select id="op"><option>+</option><option>-</option><option>*</option><option>/</option></select><input id="b" type="number" placeholder="ثانٍ" /><button onclick="calc()">احسب</button></div><div class="res" id="cRes">—</div></div>`);
    js.push(`function calc(){const a=+document.getElementById("a").value||0,b=+document.getElementById("b").value||0,op=document.getElementById("op").value;const r=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:(b?a/b:'خطأ');document.getElementById("cRes").textContent='النتيجة: '+r;}`);
  }
  if (m.includes("pct")) {
    sections.push(`<div class="box"><h3>📊 حاسبة نسبة مئوية</h3><div class="row"><input id="pPart" type="number" placeholder="الجزء / النسبة" /><input id="pWhole" type="number" placeholder="الكل" /><button onclick="calcPct()">نسبة الجزء</button><button class="sec" onclick="calcPctOf()">X% من Y</button></div><div class="res" id="pctRes">—</div></div>`);
    js.push(`function calcPct(){const p=+document.getElementById("pPart").value||0,w=+document.getElementById("pWhole").value||0;document.getElementById("pctRes").textContent='النسبة: '+(w?((p/w)*100).toFixed(2)+'%':'—');}function calcPctOf(){const pct=+document.getElementById("pPart").value||0,val=+document.getElementById("pWhole").value||0;document.getElementById("pctRes").textContent='القيمة: '+((pct/100)*val).toFixed(2);}`);
  }
  if (m.includes("unitconv")) {
    sections.push(`<div class="box"><h3>⚖️ محول وحدات</h3><div class="row"><input id="uVal" type="number" placeholder="القيمة" /><select id="uType"><option value="km_mi">كم → ميل</option><option value="mi_km">ميل → كم</option><option value="kg_lb">كجم → رطل</option><option value="c_f">مئوي → فهرنهايت</option></select><button onclick="convU()">تحويل</button></div><div class="res" id="uRes">—</div></div>`);
    js.push(`function convU(){const v=+document.getElementById("uVal").value||0,t=document.getElementById("uType").value;let out=0;if(t==='km_mi')out=(v*0.621371).toFixed(3)+' mi';else if(t==='mi_km')out=(v*1.60934).toFixed(3)+' km';else if(t==='kg_lb')out=(v*2.20462).toFixed(2)+' lb';else out=((v*9/5)+32).toFixed(1)+' °F';document.getElementById("uRes").textContent='النتيجة: '+out;}`);
  }
  if (m.includes("timer")) {
    sections.push(`<div class="box"><h3>⏱️ ساعة إيقاف</h3><div class="big" id="sw">00:00</div><div class="row"><button onclick="togSw()">بدء / إيقاف</button><button class="sec" onclick="rstSw()">تصفير</button></div></div>`);
    js.push(`let sec=0,tmr=null;function rndSw(){document.getElementById("sw").textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}function togSw(){if(tmr){clearInterval(tmr);tmr=null;}else{tmr=setInterval(()=>{sec++;rndSw();},1000);}}function rstSw(){clearInterval(tmr);tmr=null;sec=0;rndSw();}`);
  }
  if (m.includes("picker")) {
    sections.push(`<div class="box"><h3>🎲 قرعة عشوائية</h3><div class="row"><input id="pIn" placeholder="خيارات مفصولة بفاصلة" /><button onclick="pick()">اختار</button></div><div class="res" id="pRes">—</div></div>`);
    js.push(`function pick(){const arr=(document.getElementById("pIn").value||'خيار 1,خيار 2').split(/[,،]/).map(s=>s.trim()).filter(Boolean);document.getElementById("pRes").textContent='الاختيار: '+arr[Math.floor(Math.random()*arr.length)];}`);
  }
  if (m.includes("passgen")) {
    sections.push(`<div class="box"><h3>🔐 مولد كلمات مرور</h3><div class="row"><input id="pwLen" type="number" min="6" max="64" value="16" /><button onclick="genPw()">توليد كلمة مرور</button></div><div class="res" id="pwRes">—</div></div>`);
    js.push(`function genPw(){const len=Math.min(64,Math.max(6,+document.getElementById("pwLen").value||16));const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";let out="";for(let i=0;i<len;i++)out+=chars[Math.floor(Math.random()*chars.length)];document.getElementById("pwRes").textContent=out;}`);
  }
  if (m.includes("jsonfmt")) {
    sections.push(`<div class="box"><h3>{ } منسق وفاحص JSON</h3><textarea id="jIn" rows="3" placeholder='{"name":"Yellow"}'></textarea><div class="row" style="margin-top:8px;"><button onclick="fmtJ()">تنسيق JSON</button><button class="sec" onclick="minJ()">ضغط JSON</button></div><div class="res" id="jRes">—</div></div>`);
    js.push(`function fmtJ(){try{const p=JSON.parse(document.getElementById("jIn").value);document.getElementById("jRes").textContent=JSON.stringify(p,null,2);}catch(e){document.getElementById("jRes").textContent='خطأ JSON: '+e.message;}}function minJ(){try{const p=JSON.parse(document.getElementById("jIn").value);document.getElementById("jRes").textContent=JSON.stringify(p);}catch(e){document.getElementById("jRes").textContent='خطأ JSON: '+e.message;}}`);
  }
  if (m.includes("base64")) {
    sections.push(`<div class="box"><h3>🔄 محول Base64 / URL</h3><input id="bIn" placeholder="أدخل نصاً..." style="width:100%;margin-bottom:8px;" /><div class="row"><button onclick="encB64()">Base64 تشفير</button><button class="sec" onclick="decB64()">Base64 فك</button><button class="sec" onclick="encUrl()">URL Encode</button></div><div class="res" id="bRes">—</div></div>`);
    js.push(`function encB64(){try{document.getElementById("bRes").textContent=btoa(unescape(encodeURIComponent(document.getElementById("bIn").value)));}catch(e){document.getElementById("bRes").textContent='تعذر التشفير';}}function decB64(){try{document.getElementById("bRes").textContent=decodeURIComponent(escape(atob(document.getElementById("bIn").value)));}catch(e){document.getElementById("bRes").textContent='قيمة Base64 غير صالحة';}}function encUrl(){document.getElementById("bRes").textContent=encodeURIComponent(document.getElementById("bIn").value);}`);
  }
  if (m.includes("snippets")) {
    sections.push(`<div class="box"><h3>📌 بنك مقتطفات كود</h3><div class="row"><input id="sTitle" placeholder="عنوان المقتطف" /><input id="sCode" placeholder="الكود السريع" /><button onclick="addSn()">حفظ</button></div><ul id="sList"></ul></div>`);
    js.push(`function drawSn(){const ul=document.getElementById("sList");if(!ul)return;ul.innerHTML=(db.snippets||[]).map((x,i)=>'<li><div><strong>'+x.t+'</strong><div style="font-size:.75rem;color:#94a3b8;direction:ltr;">'+x.c+'</div></div><button class="sec" onclick="delSn('+i+')">✕</button></li>').join('');}function addSn(){const t=document.getElementById("sTitle").value.trim(),c=document.getElementById("sCode").value.trim();if(!t||!c)return;db.snippets=db.snippets||[];db.snippets.push({t,c});document.getElementById("sTitle").value='';document.getElementById("sCode").value='';save();drawSn();}function delSn(i){db.snippets.splice(i,1);save();drawSn();}drawSn();`);
  }

  if (sections.length === 0) {
    sections.push(`<div class="box"><h3>💡 لم يتم اختيار أدوات بعد</h3><p style="color:#94a3b8;">اختر أداة أو أكثر من الأعلى لتوليد واجهتها تلقائياً.</p></div>`);
  }

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,Tahoma,sans-serif;background:#080d12;color:#f8fafc;padding:16px}
    .app{max-width:620px;margin:0 auto}
    .head{background:#0e1621;border:1px solid ${accent}55;border-radius:14px;padding:14px;text-align:center;margin-bottom:12px}
    .head h1{color:${accent};font-size:1.3rem}
    .box{background:#0e1621;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px;margin-bottom:12px}
    .box h3{color:${accent};font-size:1rem;margin-bottom:10px}
    .row{display:flex;gap:8px;flex-wrap:wrap}
    input,select,textarea{flex:1;min-width:95px;background:#080d12;color:#f8fafc;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:8px 10px;font-family:inherit}
    button{background:${accent};color:${ink};border:none;border-radius:10px;padding:8px 13px;font-family:inherit;font-weight:800;cursor:pointer}
    button.sec{background:#1e293b;color:#cbd5e1}
    ul{list-style:none;margin-top:10px;display:flex;flex-direction:column;gap:6px}
    li{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#131e2d;padding:8px 10px;border-radius:9px;cursor:pointer}
    li.done span{text-decoration:line-through;opacity:.5}
    .big{font-size:1.8rem;font-weight:900;color:${accent};text-align:center;margin:8px 0}
    .res{margin-top:8px;font-weight:800;color:#86efac;white-space:pre-wrap;word-break:break-word}
  </style>
</head>
<body>
  <div class="app">
    <div class="head"><h1>${title}</h1></div>
    ${sections.join("\n    ")}
  </div>
  <script>
${js.join("\n")}
  <\/script>
</body>
</html>`;
}

function rebuildStudio() {
  const code = buildSingleHTML();
  document.getElementById("codeOutput").value = code;
  document.getElementById("previewFrame").srcdoc = injectConsoleHook(code);
  document.getElementById("kpiModCount").textContent = `${studioState.modules.length} / ${MODULES.length}`;
  const kb = (new Blob([code]).size / 1024).toFixed(1);
  document.getElementById("kpiCodeSize").textContent = `${kb} KB`;
}

function loadStarterTemplate() {
  const key = document.getElementById("starterSelect").value;
  const tpl = STARTER_TEMPLATES[key];
  if (tpl) document.getElementById("starterEditor").value = tpl.code;
}

function runStarterInPreview() {
  const key = document.getElementById("starterSelect").value;
  const tpl = STARTER_TEMPLATES[key];
  const raw = document.getElementById("starterEditor").value;
  if (tpl && tpl.isHtml) {
    document.getElementById("previewFrame").srcdoc = injectConsoleHook(raw);
    appendConsole("تم تشغيل قالب HTML في المعاينة الحية.");
    showToast("تم التشغيل في المعاينة");
  } else {
    appendConsole("قالب " + key + " جاهز للنسخ أو التحميل؛ المعاينة الحية مخصصة لقوالب HTML/JS.");
    showToast("القالب جاهز للنسخ أو التحميل");
  }
}

function copyStarterCode() {
  const el = document.getElementById("starterEditor");
  el.select(); document.execCommand("copy"); showToast("تم نسخ القالب");
}

function downloadStarterFile() {
  const key = document.getElementById("starterSelect").value;
  const tpl = STARTER_TEMPLATES[key] || { filename: "template.txt" };
  const code = document.getElementById("starterEditor").value;
  const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = tpl.filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`تم تحميل ${tpl.filename}`);
}

function downloadSingleApp() {
  const code = buildSingleHTML();
  const blob = new Blob([code], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${studioState.fileSlug}.html`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`تم تحميل ${studioState.fileSlug}.html`);
}

function copyCode() {
  const el = document.getElementById("codeOutput");
  el.select(); document.execCommand("copy"); showToast("تم نسخ الكود");
}

function renderBlueprints() {
  document.getElementById("blueprintsGrid").innerHTML = Object.entries(APK_TEMPLATES).map(([name, tpl]) => `<div class="blueprint-card"><div class="blueprint-head"><span>${name}</span><button class="btn btn-ghost" style="padding:4px 9px;font-size:0.75rem;" type="button" onclick="copyText(${JSON.stringify(tpl)})">نسخ</button></div><textarea class="code-box" style="min-height:145px;" readonly>${esc(tpl)}</textarea></div>`).join("");
}

function copyText(txt) {
  const ta = document.createElement("textarea");
  ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
  showToast("تم النسخ");
}

function exportSnapshot() {
  const payload = JSON.stringify({ exportedAt: new Date().toISOString(), challenge: challengeState, studio: studioState }, null, 2);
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
    if (parsed.studio) { studioState = parsed.studio; localStorage.setItem(STUDIO_KEY, JSON.stringify(studioState)); initStudioUI(); }
    showToast("تم استيراد النسخة بنجاح");
  } catch (e) { showToast("صيغة JSON غير صحيحة"); }
}

/* وظائف القائمة الجانبية المدمجة */
function saveSidebarState() {
  localStorage.setItem(SIDEBAR_KEY, JSON.stringify(sidebarState));
}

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
