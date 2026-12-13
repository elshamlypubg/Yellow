(() => {
const nav = document.querySelector('.nav-tabs'), main = document.querySelector('main');
if (!nav || !main) return;
nav.insertAdjacentHTML('beforeend', `<button class="nav-tab" id="tab-yellow-ai" type="button" onclick="switchView('yellow-ai')">Yellow AI</button>`);
const root = document.createElement('section');
root.className = 'view-section';
root.id = 'view-yellow-ai';
root.innerHTML = `<div class="card yb"><h2>Yellow AI</h2>
<div id="yaLog" style="max-height:60vh;overflow:auto"></div>
<textarea id="yaAsk" rows="3" maxlength="8000" style="width:100%;box-sizing:border-box" placeholder="اسأل أو اطلب أي حاجة"></textarea>
<div class="yb-row"><input id="yaCode" type="password" placeholder="كود الدخول"><button type="button" id="yaSend">ابعت</button><button type="button" id="yaNew">محادثة جديدة</button><button type="button" id="yaMic">🎤 اتكلم</button><label><input type="checkbox" id="yaVoice"> اقرا الرد بصوت</label></div>
<p id="yaStatus" role="status"></p><iframe id="yaView" sandbox="allow-scripts allow-modals allow-forms" title="تشغيل الكود" hidden></iframe></div>`;
main.append(root);
const $ = q => root.querySelector(q);
let chat = [];
try { chat = JSON.parse(localStorage.getItem('yp_yellow_chat')) || []; } catch (e) {}

const el = (tag, text) => { const n = document.createElement(tag); if (text) n.textContent = text; return n; };
const button = (label, fn) => { const b = el('button', label); b.type = 'button'; b.onclick = fn; return b; };
function render() {
  $('#yaLog').replaceChildren(...chat.map(m => {
    const box = el('div');
    box.append(el('strong', m.role === 'user' ? 'انت' : 'Yellow AI'));
    m.content.split('```').forEach((part, i) => {
      if (!part.trim()) return;
      if (i % 2 === 0) { const p = el('p'); p.style.whiteSpace = 'pre-wrap'; p.style.overflowWrap = 'anywhere';
      part.trim().split(/(https?:\/\/\S+)/).forEach((piece, j) => {
        if (j % 2 === 0) return p.append(piece);
        const link = el('a', piece); link.href = piece; link.target = '_blank'; link.rel = 'noopener'; p.append(link);
      }); box.append(p); return; }
      const lang = part.split('\n')[0].trim(), codeText = part.slice(part.indexOf('\n') + 1);
      const pre = el('pre', codeText);
      pre.dir = 'ltr'; pre.style.cssText = 'overflow:auto;max-height:240px;background:#0006;padding:10px';
      box.append(pre, button('نسخ', () => navigator.clipboard?.writeText(codeText)));
      if (lang === 'html') box.append(
        button('شغّل', () => { $('#yaView').hidden = false; $('#yaView').srcdoc = codeText; }),
        button('تحميل', () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([codeText], { type: 'text/html' })); a.download = 'yellow-ai.html'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }));
    });
    return box;
  }));
  $('#yaLog').scrollTop = $('#yaLog').scrollHeight;
  try { localStorage.setItem('yp_yellow_chat', JSON.stringify(chat.slice(-30))); } catch (e) {}
}
$('#yaSend').onclick = async () => {
  const content = $('#yaAsk').value.trim();
  if (!content) return;
  const next = [...chat, { role: 'user', content }];
  let recent = next.slice(-11);
  if (recent[0].role !== 'user') recent = recent.slice(1);
  $('#yaSend').disabled = $('#yaNew').disabled = true;
  $('#yaStatus').textContent = 'Yellow AI بيفكر...';
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: recent, code: $('#yaCode').value }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    chat = [...next, { role: 'assistant', content: d.text }];
    $('#yaAsk').value = ''; $('#yaStatus').textContent = ''; render(); speak(d.text);
  } catch (e) {
    $('#yaStatus').textContent = e instanceof SyntaxError ? 'السيرفر ما ردش، اتأكد إن api/chat.js مرفوع' : e.message;
  }
  $('#yaSend').disabled = $('#yaNew').disabled = false;
};
$('#yaNew').onclick = () => { if (!chat.length || confirm('تمسح المحادثة؟')) { chat = []; $('#yaView').hidden = true; render(); } };
function speak(text) {
  if (!window.speechSynthesis || !$('#yaVoice').checked) return;
  speechSynthesis.cancel();
  const clean = text.replace(/```[\s\S]*?```/g, ' الكود ظاهر على الشاشة. ').replace(/https?:\/\/\S+/g, '').replace(/[*#`]/g, '');
  (clean.match(/[\s\S]{1,180}(\s|$)|[\s\S]{1,180}/g) || []).forEach(part => {
    const u = new SpeechSynthesisUtterance(part); u.lang = 'ar-EG'; speechSynthesis.speak(u);
  });
}
$('#yaVoice').onchange = e => { if (!e.target.checked) window.speechSynthesis?.cancel(); };
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
$('#yaMic').onclick = () => {
  if (!Rec) { $('#yaStatus').textContent = 'المتصفح ده مش بيدعم الكلام بالصوت، جرب Chrome'; return; }
  const rec = new Rec(); rec.lang = 'ar-EG';
  rec.onresult = e => { $('#yaAsk').value = (($('#yaAsk').value + ' ' + e.results[0][0].transcript).trim()).slice(0, 8000); };
  rec.onerror = () => { $('#yaStatus').textContent = 'مسمعتش، اتأكد إنك سمحت بالمايك'; };
  rec.onend = () => { $('#yaMic').disabled = false; };
  $('#yaMic').disabled = true; rec.start();
};
render();
})();
