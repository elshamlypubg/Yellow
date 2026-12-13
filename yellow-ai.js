(() => {
const nav = document.querySelector('.nav-tabs'), main = document.querySelector('main');
if (!nav || !main || document.getElementById('view-yellow-ai')) return;

const st = document.createElement('style');
st.textContent = `
#view-yellow-ai .ya{display:flex;flex-direction:column;height:78vh;height:78dvh;min-height:460px;background:#0c111b;border:1px solid #243049;border-radius:18px;overflow:hidden;position:relative;font-family:inherit}
#view-yellow-ai .ya *{box-sizing:border-box}
#view-yellow-ai .ya-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #1d283c;background:#101827}
#view-yellow-ai .ya-title{display:flex;align-items:center;gap:8px;font-weight:700;color:#fff;font-size:17px}
#view-yellow-ai .ya-dot{width:10px;height:10px;border-radius:50%;background:#facc15;box-shadow:0 0 10px #facc15}
#view-yellow-ai .ya-head button,#view-yellow-ai .ya-foot button{background:#18233a;color:#e8edf5;border:1px solid #2a3855;border-radius:10px;padding:6px 11px;font:inherit;font-size:14px;cursor:pointer}
#view-yellow-ai .ya-head .ya-actions{display:flex;gap:6px}
#view-yellow-ai .ya-codebox{display:flex;gap:6px;padding:8px 14px;background:#0f1726;border-bottom:1px solid #1d283c}
#view-yellow-ai .ya-codebox[hidden]{display:none}
#view-yellow-ai .ya-codebox input{flex:1;min-width:0;background:#0c111b;color:#fff;border:1px solid #2a3855;border-radius:10px;padding:8px 10px;font-size:16px}
#view-yellow-ai .ya-codebox button{background:#facc15;color:#111;border:0;border-radius:10px;padding:0 14px;font-weight:700}
#view-yellow-ai .ya-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:14px;scroll-behavior:smooth}
#view-yellow-ai .ya-empty{margin:auto;text-align:center;color:#9fb0cc;padding:10px}
#view-yellow-ai .ya-empty b{display:block;font-size:22px;color:#facc15;margin-bottom:6px}
#view-yellow-ai .ya-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}
#view-yellow-ai .ya-chips button{background:#141e32;color:#dbe4f3;border:1px solid #2a3855;border-radius:999px;padding:8px 13px;font:inherit;font-size:14px;cursor:pointer}
#view-yellow-ai .ya-msg{display:flex;flex-direction:column;max-width:92%;gap:4px}
#view-yellow-ai .ya-msg.user{align-self:flex-start}
#view-yellow-ai .ya-msg.ai{align-self:flex-end;max-width:100%;width:100%}
#view-yellow-ai .ya-bub{padding:10px 14px;border-radius:16px;line-height:1.75;font-size:16px;overflow-wrap:anywhere;color:#e8edf5}
#view-yellow-ai .ya-msg.user .ya-bub{background:#facc15;color:#111;border-bottom-right-radius:4px}
#view-yellow-ai .ya-msg.ai .ya-bub{background:#151f33;border-bottom-left-radius:4px}
#view-yellow-ai .ya-bub p{margin:0 0 8px}#view-yellow-ai .ya-bub p:last-child{margin:0}
#view-yellow-ai .ya-bub ul,#view-yellow-ai .ya-bub ol{margin:4px 0 8px;padding-inline-start:22px}
#view-yellow-ai .ya-bub code{background:#0007;padding:1px 6px;border-radius:6px;font-family:monospace;font-size:14px;direction:ltr;unicode-bidi:embed}
#view-yellow-ai .ya-msg.user .ya-bub code{background:#0002}
#view-yellow-ai .ya-bub a{color:#7dd3fc;word-break:break-all}
#view-yellow-ai .ya-msg.user .ya-bub a{color:#1d4ed8}
#view-yellow-ai .ya-h{font-weight:700;font-size:17px;margin:6px 0 4px;color:#facc15}
#view-yellow-ai .ya-code{margin:8px 0;border:1px solid #2a3855;border-radius:12px;overflow:hidden;direction:ltr}
#view-yellow-ai .ya-code-top{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#0b1424;padding:5px 8px;font-size:12px;color:#9fb0cc}
#view-yellow-ai .ya-code-top div{display:flex;gap:6px}
#view-yellow-ai .ya-code-top button{background:#18233a;color:#e8edf5;border:1px solid #2a3855;border-radius:8px;padding:3px 9px;font-size:12px;cursor:pointer}
#view-yellow-ai .ya-code pre{margin:0;padding:10px;max-height:300px;overflow:auto;background:#070b13;color:#d6e2f5;font-size:13px;line-height:1.5;white-space:pre}
#view-yellow-ai .ya-tools{display:flex;gap:6px}
#view-yellow-ai .ya-tools button{background:none;border:0;color:#7f90ad;font-size:13px;cursor:pointer;padding:2px 4px}
#view-yellow-ai .ya-att{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
#view-yellow-ai .ya-att span,#view-yellow-ai .ya-files span{background:#0002;border-radius:8px;padding:2px 8px;font-size:13px}
#view-yellow-ai .ya-typing{display:flex;gap:5px;padding:14px}
#view-yellow-ai .ya-typing i{width:8px;height:8px;border-radius:50%;background:#facc15;animation:yab 1s infinite ease-in-out}
#view-yellow-ai .ya-typing i:nth-child(2){animation-delay:.15s}#view-yellow-ai .ya-typing i:nth-child(3){animation-delay:.3s}
@keyframes yab{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1.1)}}
#view-yellow-ai .ya-files{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px}
#view-yellow-ai .ya-files span{background:#18233a;color:#e8edf5;display:flex;gap:6px;align-items:center}
#view-yellow-ai .ya-files button{background:none;border:0;color:#f87171;cursor:pointer;font-size:14px;padding:0}
#view-yellow-ai .ya-composer{display:flex;align-items:flex-end;gap:6px;padding:10px 12px;background:#101827;border-top:1px solid #1d283c}
#view-yellow-ai .ya-composer textarea{flex:1;min-width:0;resize:none;max-height:160px;background:#0c111b;color:#fff;border:1px solid #2a3855;border-radius:14px;padding:10px 12px;font:inherit;font-size:16px;line-height:1.5}
#view-yellow-ai .ya-composer textarea:focus{outline:none;border-color:#facc15}
#view-yellow-ai .ya-ib{flex:none;width:42px;height:42px;border-radius:50%;border:1px solid #2a3855;background:#18233a;color:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center}
#view-yellow-ai .ya-ib.send{background:#facc15;color:#111;border-color:#facc15;font-weight:700}
#view-yellow-ai .ya-ib.on{background:#ef4444;border-color:#ef4444;animation:yap 1.2s infinite}
@keyframes yap{50%{box-shadow:0 0 0 8px #ef444433}}
#view-yellow-ai .ya-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:6px 14px 10px;background:#101827;color:#9fb0cc;font-size:13px}
#view-yellow-ai .ya-foot label{display:flex;align-items:center;gap:5px}
#view-yellow-ai .ya-status{color:#facc15;flex:1;min-width:120px}
#view-yellow-ai .ya-modal{position:absolute;inset:0;background:#0c111b;z-index:5;display:flex;flex-direction:column}
#view-yellow-ai .ya-modal[hidden]{display:none}
#view-yellow-ai .ya-modal-top{display:flex;justify-content:space-between;padding:8px 12px;background:#101827;border-bottom:1px solid #1d283c}
#view-yellow-ai .ya-modal-top button{background:#18233a;color:#fff;border:1px solid #2a3855;border-radius:10px;padding:6px 12px;font:inherit;cursor:pointer}
#view-yellow-ai .ya-modal iframe{flex:1;border:0;background:#fff;width:100%}
`;
document.head.append(st);

nav.insertAdjacentHTML('beforeend', `<button class="nav-tab" id="tab-yellow-ai" type="button" onclick="switchView('yellow-ai')">Yellow AI</button>`);
const root = document.createElement('section');
root.className = 'view-section';
root.id = 'view-yellow-ai';
root.innerHTML = `<div class="ya">
<div class="ya-head"><div class="ya-title"><span class="ya-dot"></span>Yellow AI</div>
<div class="ya-actions"><button type="button" id="yaCodeBtn" title="كود الدخول">🔑</button><button type="button" id="yaNew">＋ محادثة جديدة</button></div></div>
<div class="ya-codebox" id="yaCodeBox" hidden><input id="yaCode" type="password" placeholder="كود الدخول" autocomplete="off"><button type="button" id="yaCodeSave">حفظ</button></div>
<div class="ya-log" id="yaLog"></div>
<div class="ya-files" id="yaFiles"></div>
<div class="ya-composer">
<button type="button" class="ya-ib" id="yaAttach" title="إرفاق ملف أو صورة">📎</button>
<input type="file" id="yaFile" multiple hidden accept="image/*,application/pdf,.txt,.md,.csv,.json,.js,.ts,.html,.css,.py,.java,.c,.cpp,.xml,.yml,.yaml,.log,.sql">
<textarea id="yaAsk" rows="1" maxlength="8000" placeholder="اسأل أو اطلب أي حاجة"></textarea>
<button type="button" class="ya-ib" id="yaMic" title="اتكلم">🎤</button>
<button type="button" class="ya-ib send" id="yaSend" title="ابعت">➤</button>
</div>
<div class="ya-foot"><label><input type="checkbox" id="yaVoice"> اقرا الرد بصوت</label><label><input type="checkbox" id="yaTalk"> محادثة صوتية</label><span class="ya-status" id="yaStatus" role="status"></span></div>
<div class="ya-modal" id="yaModal" hidden><div class="ya-modal-top"><button type="button" id="yaModalClose">✕ اقفل</button><button type="button" id="yaModalDl">تحميل</button></div><iframe id="yaView" sandbox="allow-scripts allow-modals allow-forms" title="تشغيل الكود"></iframe></div>
</div>`;
main.append(root);

const $ = q => root.querySelector(q);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; };
const btn = (label, fn, cls) => { const b = el('button', label, cls); b.type = 'button'; b.onclick = fn; return b; };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const status = t => { $('#yaStatus').textContent = t || ''; };

let chat = [];
try { chat = JSON.parse(localStorage.getItem('yp_yellow_chat')) || []; } catch (e) {}
let pending = [], busy = false, ctrl = null, listening = false, rec = null, lastHtml = '';
try { $('#yaCode').value = localStorage.getItem('yp_ya_code') || ''; } catch (e) {}
try { $('#yaVoice').checked = localStorage.getItem('yp_ya_voice') === '1'; } catch (e) {}

/* ---------- عرض النص (ماركداون مبسط وآمن) ---------- */
function inline(parent, s) {
  const re = /(\*\*[^*]+\*\*|`[^`\n]+`|https?:\/\/[^\s)<]+)/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) parent.append(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('**')) parent.append(el('strong', t.slice(2, -2)));
    else if (t[0] === '`') parent.append(el('code', t.slice(1, -1)));
    else { const a = el('a', t); a.href = t; a.target = '_blank'; a.rel = 'noopener'; parent.append(a); }
    last = re.lastIndex;
  }
  if (last < s.length) parent.append(s.slice(last));
}
function textBlock(text, into) {
  let list = null;
  text.split('\n').forEach(line => {
    let m;
    if (!line.trim()) { list = null; return; }
    if ((m = line.match(/^\s*#{1,4}\s+(.*)/))) { list = null; const h = el('div', null, 'ya-h'); h.dir = 'auto'; inline(h, m[1]); into.append(h); return; }
    if ((m = line.match(/^\s*([-*•]|\d+[.)])\s+(.*)/))) {
      const tag = /\d/.test(m[1]) ? 'ol' : 'ul';
      if (!list || list.tagName.toLowerCase() !== tag) { list = el(tag); list.dir = 'auto'; into.append(list); }
      const li = el('li'); li.dir = 'auto'; inline(li, m[2]); list.append(li); return;
    }
    list = null; const p = el('p'); p.dir = 'auto'; inline(p, line.trim()); into.append(p);
  });
}
function codeBlock(raw, into) {
  const nl = raw.indexOf('\n');
  const lang = (nl === -1 ? '' : raw.slice(0, nl)).trim().toLowerCase();
  const codeText = nl === -1 ? raw : raw.slice(nl + 1).replace(/\n$/, '');
  const box = el('div', null, 'ya-code');
  const top = el('div', null, 'ya-code-top'); top.append(el('span', lang || 'code'));
  const acts = el('div');
  acts.append(btn('نسخ', e => { navigator.clipboard?.writeText(codeText); e.target.textContent = 'اتنسخ ✓'; setTimeout(() => e.target.textContent = 'نسخ', 1500); }));
  if (lang === 'html') {
    acts.append(btn('▶ شغّل', () => openPreview(codeText)));
    acts.append(btn('تحميل', () => download(codeText)));
  }
  top.append(acts);
  const pre = el('pre', codeText); pre.dir = 'ltr';
  box.append(top, pre); into.append(box);
}
function richText(text, into) {
  text.split('```').forEach((part, i) => {
    if (i % 2 === 0) { if (part.trim()) textBlock(part, into); }
    else codeBlock(part, into);
  });
}
function download(html) {
  const a = el('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'yellow-ai.html'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function openPreview(html) { lastHtml = html; $('#yaView').srcdoc = html; $('#yaModal').hidden = false; }
$('#yaModalClose').onclick = () => { $('#yaModal').hidden = true; $('#yaView').srcdoc = ''; };
$('#yaModalDl').onclick = () => download(lastHtml);

const SUGGEST = ['اعملي موقع بسيط', 'اشرحلي حاجة بالبساطة', 'ابحث عن أخبار النهارده', 'اكتبلي كود Python'];
function render(typing) {
  const log = $('#yaLog');
  const nodes = [];
  if (!chat.length && !typing) {
    const e = el('div', null, 'ya-empty');
    e.append(el('b', 'أهلاً، أنا Yellow AI'), el('div', 'اسألني أو اطلب أي حاجة، وتقدر ترفع صور وملفات وتتكلم بالصوت'));
    const chips = el('div', null, 'ya-chips');
    SUGGEST.forEach(s => chips.append(btn(s, () => { $('#yaAsk').value = s; send(); })));
    e.append(chips); nodes.push(e);
  }
  chat.forEach(m => {
    const wrap = el('div', null, 'ya-msg ' + (m.role === 'user' ? 'user' : 'ai'));
    const bub = el('div', null, 'ya-bub');
    if (m.role === 'user') {
      if (m.names && m.names.length) { const att = el('div', null, 'ya-att'); m.names.forEach(n => att.append(el('span', '📎 ' + n))); bub.append(att); }
      const shown = m.shown != null ? m.shown : m.content;
      if (shown) textBlock(shown, bub);
      wrap.append(bub);
    } else {
      richText(m.content, bub); wrap.append(bub);
      const tools = el('div', null, 'ya-tools');
      tools.append(btn('نسخ', e => { navigator.clipboard?.writeText(m.content); e.target.textContent = 'اتنسخ ✓'; setTimeout(() => e.target.textContent = 'نسخ', 1500); }));
      tools.append(btn('🔊 اقرا', () => speak(m.content, true)));
      wrap.append(tools);
    }
    nodes.push(wrap);
  });
  if (typing) { const w = el('div', null, 'ya-msg ai'); const b = el('div', null, 'ya-bub ya-typing'); b.append(el('i'), el('i'), el('i')); w.append(b); nodes.push(w); }
  log.replaceChildren(...nodes);
  log.scrollTop = log.scrollHeight;
  save('yp_yellow_chat', JSON.stringify(chat.slice(-30)));
}

/* ---------- الملفات ---------- */
const TEXT_EXT = /\.(txt|md|csv|json|js|ts|html|css|py|java|c|cpp|xml|ya?ml|log|sql)$/i;
const MAX_B64 = 3000000;
const b64len = () => pending.reduce((n, f) => n + (f.data ? f.data.length : 0), 0);
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}
const readB64 = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(file); });
async function addFiles(list) {
  for (const f of list) {
    if (pending.length >= 4) { status('أقصى حد 4 ملفات في الرسالة'); break; }
    try {
      if (f.type.startsWith('image/')) {
        const data = await shrink(f);
        if (b64len() + data.length > MAX_B64) { status('الملفات كبيرة، ارفع أقل'); continue; }
        pending.push({ name: f.name || 'صورة', kind: 'file', mime: 'image/jpeg', data });
      } else if (f.type === 'application/pdf') {
        if (f.size > 2200000) { status('الـ PDF كبير، أقصى حجم حوالي 2 ميجا'); continue; }
        const data = await readB64(f);
        if (b64len() + data.length > MAX_B64) { status('الملفات كبيرة، ارفع أقل'); continue; }
        pending.push({ name: f.name, kind: 'file', mime: 'application/pdf', data });
      } else if (f.type.startsWith('text/') || TEXT_EXT.test(f.name) || f.type === 'application/json') {
        if (f.size > 200000) { status('الملف النصي كبير، أقصى حجم 200 كيلو'); continue; }
        pending.push({ name: f.name, kind: 'text', text: await f.text() });
      } else status('نوع الملف ده مش مدعوم: ' + f.name);
    } catch (e) { status('معرفتش أقرا الملف ' + f.name); }
  }
  renderFiles();
}
function renderFiles() {
  $('#yaFiles').replaceChildren(...pending.map((f, i) => {
    const s = el('span'); s.append((f.mime === 'image/jpeg' ? '🖼 ' : '📄 ') + f.name + ' ');
    s.append(btn('✕', () => { pending.splice(i, 1); renderFiles(); })); return s;
  }));
}
$('#yaAttach').onclick = () => $('#yaFile').click();
$('#yaFile').onchange = e => { addFiles([...e.target.files]); e.target.value = ''; };
$('#yaAsk').addEventListener('paste', e => {
  const fs = [...(e.clipboardData?.files || [])];
  if (fs.length) { e.preventDefault(); addFiles(fs); }
});

/* ---------- الإرسال ---------- */
const grow = () => { const t = $('#yaAsk'); t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 160) + 'px'; };
$('#yaAsk').addEventListener('input', grow);
$('#yaAsk').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !matchMedia('(pointer:coarse)').matches) { e.preventDefault(); send(); }
});
function setBusy(b) {
  busy = b; const s = $('#yaSend');
  s.textContent = b ? '■' : '➤'; s.title = b ? 'إيقاف' : 'ابعت';
  $('#yaNew').disabled = b;
}
async function send() {
  if (busy) { ctrl?.abort(); return; }
  const typed = $('#yaAsk').value.trim();
  if (!typed && !pending.length) return;
  const code = $('#yaCode').value.trim();
  if (!code) { $('#yaCodeBox').hidden = false; $('#yaCode').focus(); status('اكتب كود الدخول الأول'); return; }
  stopSpeak(); if (listening) rec?.stop();

  let content = typed; const files = [], names = [];
  pending.forEach(f => {
    names.push(f.name);
    if (f.kind === 'text') content += `\n\n[ملف: ${f.name}]\n${f.text}`;
    else files.push({ mime: f.mime, data: f.data });
  });
  if (!content.trim()) content = 'حلل الملف ده واشرحلي فيه إيه';
  const userMsg = { role: 'user', content, shown: typed, names };
  const next = [...chat, userMsg];
  let recent = next.slice(-11);
  while (recent.length > 1 && JSON.stringify(recent).length > 300000) recent = recent.slice(1);
  if (recent[0].role !== 'user') recent = recent.slice(1);
  const payload = recent.map(({ role, content }) => ({ role, content }));
  if (files.length) payload[payload.length - 1].files = files;

  chat = next; pending = []; renderFiles();
  $('#yaAsk').value = ''; grow(); render(true); setBusy(true); status('Yellow AI بيفكر...');
  ctrl = new AbortController();
  try {
    const r = await fetch('/api/chat', { method: 'POST', signal: ctrl.signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: payload, code }) });
    const raw = await r.text(); let d;
    try { d = JSON.parse(raw); } catch (e) { throw new Error('السيرفر رجّع خطأ ' + r.status + ': ' + raw.replace(/\s+/g, ' ').slice(0, 140)); }
    if (!r.ok) throw new Error(d.error || 'حصل خطأ ' + r.status);
    chat = [...chat, { role: 'assistant', content: d.text }];
    save('yp_ya_code', code); status(''); render(); speak(d.text);
  } catch (e) {
    chat = chat.slice(0, -1); // شيل رسالة المستخدم الفاشلة وارجعها للخانة
    $('#yaAsk').value = typed; grow();
    status(e.name === 'AbortError' ? 'اتوقف' : e.name === 'TypeError' ? 'مفيش اتصال بالسيرفر، اتأكد من النت' : e.message);
    render();
  }
  setBusy(false); ctrl = null;
}
$('#yaSend').onclick = send;
$('#yaNew').onclick = () => { if (!chat.length || confirm('تمسح المحادثة؟')) { chat = []; pending = []; renderFiles(); stopSpeak(); status(''); render(); } };
$('#yaCodeBtn').onclick = () => { $('#yaCodeBox').hidden = !$('#yaCodeBox').hidden; };
$('#yaCodeSave').onclick = () => { save('yp_ya_code', $('#yaCode').value.trim()); $('#yaCodeBox').hidden = true; status('اتحفظ'); };

/* ---------- الصوت ---------- */
function stopSpeak() { window.speechSynthesis?.cancel(); }
function speak(text, force) {
  const talk = $('#yaTalk').checked;
  if (!window.speechSynthesis || !(force || $('#yaVoice').checked || talk)) return;
  speechSynthesis.cancel();
  const clean = text.replace(/```[\s\S]*?```/g, ' الكود ظاهر على الشاشة. ').replace(/https?:\/\/\S+/g, '').replace(/[*#`_]/g, '').replace(/المصادر:/g, '');
  const parts = clean.match(/[\s\S]{1,180}(\s|$)|[\s\S]{1,180}/g) || [];
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part); u.lang = 'ar-EG';
    if (i === parts.length - 1 && talk) u.onend = () => { if ($('#yaTalk').checked && !busy) startMic(); };
    speechSynthesis.speak(u);
  });
  if (!parts.length && talk) startMic();
}
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
function startMic() {
  if (!Rec) { status('المتصفح ده مش بيدعم الكلام بالصوت، جرب Chrome'); return; }
  if (listening) { rec.stop(); return; }
  stopSpeak();
  rec = new Rec(); rec.lang = 'ar-EG'; rec.interimResults = true; rec.continuous = false;
  const base = $('#yaAsk').value; let heard = false;
  rec.onresult = e => {
    let t = ''; for (const r of e.results) t += r[0].transcript;
    heard = true; $('#yaAsk').value = (base + ' ' + t).trim().slice(0, 8000); grow();
  };
  rec.onerror = ev => { status(ev.error === 'not-allowed' ? 'اسمح للمتصفح باستخدام المايك' : ev.error === 'no-speech' ? 'مسمعتش حاجة' : 'مشكلة في المايك'); };
  rec.onend = () => {
    listening = false; $('#yaMic').classList.remove('on');
    if ($('#yaTalk').checked && heard && $('#yaAsk').value.trim()) send();
  };
  try { rec.start(); listening = true; $('#yaMic').classList.add('on'); status('بسمعك...'); } catch (e) { status('المايك مشغول، جرب تاني'); }
}
$('#yaMic').onclick = startMic;
$('#yaVoice').onchange = e => { save('yp_ya_voice', e.target.checked ? '1' : '0'); if (!e.target.checked) stopSpeak(); };
$('#yaTalk').onchange = e => { if (e.target.checked) { $('#yaVoice').checked = true; startMic(); } else { stopSpeak(); if (listening) rec?.stop(); } };

render();

/* ---------- آخر تحديث للموقع (جنب التاريخ) ---------- */
(async () => {
  try {
    const r = await fetch('/version.json?' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const d = new Date((await r.json()).t);
    if (isNaN(d)) return;
    const tz = 'Africa/Cairo';
    const time = new Intl.DateTimeFormat('ar-EG', { timeZone: tz, hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true }).format(d);
    const ymd = x => new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(x);
    let label = 'آخر تحديث: ' + time;
    if (ymd(d) !== ymd(new Date())) label = 'آخر تحديث: ' + new Intl.DateTimeFormat('ar-EG', { timeZone: tz, day: 'numeric', month: 'numeric' }).format(d) + ' ' + time;
    const re = /^\s*\d{1,2}\/\d{1,2}\/\d{4}\s*$/;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let hit = null;
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (re.test(n.nodeValue) && n.parentElement && !n.parentElement.closest('#view-yellow-ai')) { hit = n.parentElement; break; }
    }
    if (!hit) return;
    let pill = hit;
    for (let e = hit, i = 0; e && e !== document.body && i < 4; e = e.parentElement, i++) {
      if (parseFloat(getComputedStyle(e).borderTopWidth) > 0) { pill = e; break; }
    }
    const tag = pill.cloneNode(false);
    tag.removeAttribute('id');
    tag.id = 'ypLastUpdate';
    tag.textContent = label;
    tag.style.marginInlineStart = '8px';
    pill.after(tag);
    setInterval(() => { if (tag.textContent !== label) tag.textContent = label; }, 2000);
  } catch (e) {}
})();
})();
