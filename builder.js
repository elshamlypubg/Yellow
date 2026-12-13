(() => {
const host = document.getElementById('view-programming');
if (!host) return;
const KEY = 'yp_builder_v1';
const TYPES = { title:'عنوان', text:'نص', button:'زرار', image:'صورة', input:'خانة كتابة', card:'كارت', keyboard:'كيبورد', editor:'محرر', game:'لعبة' };
const DEF = { title:'عنوان جديد', text:'اكتب كلامك هنا', button:'اضغط هنا', image:'', input:'اكتب هنا', card:'محتوى الكارت', keyboard:'ابجدهوزحطيكلمنسعفصقرشت', editor:'ملاحظاتي', game:'اضغط على الدائرة' };
const make = t => ({ type:t, text:DEF[t], color:'#facc15', radius:12, glow:false, anim:'', msg:'', link:'' });
const TPL = {
  'مواقع': { 'صفحة تعريفية':['title','text','image','button'], 'صفحة خدمات':['title','card','card','button'] },
  'تطبيقات': { 'ملاحظات':['title','editor'], 'كيبورد':['title','keyboard'], 'نموذج':['title','input','input','button'] },
  'ألعاب': { 'اصطاد الدائرة':['title','game'] }
};
let S = { bg:'#111827', items:[] }, sel = -1;
try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.items) S = v; } catch (e) {}

const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function block(b) {
  const c = /^#[0-9a-f]{6}$/i.test(b.color) ? b.color : '#facc15', t = esc(b.text), r = Number(b.radius) || 0;
  const cls = (b.glow ? ' glow' : '') + (b.anim ? ' ' + esc(b.anim) : '');
  const box = `class="el${cls}" style="--c:${c};border-radius:${r}px"`;
  switch (b.type) {
    case 'title': return `<h1 ${box}>${t}</h1>`;
    case 'text': return `<p class="el${cls}">${t}</p>`;
    case 'button': return `<button ${box} data-msg="${esc(b.msg)}" data-link="${esc(b.link)}">${t}</button>`;
    case 'image': return /^https?:\/\//.test(b.text) ? `<img ${box} src="${t}" alt="">` : `<div ${box}>صورة: حط رابطها</div>`;
    case 'input': return `<input ${box} placeholder="${t}">`;
    case 'card': return `<div ${box}>${t}</div>`;
    case 'editor': return `<textarea ${box} rows="7" data-save placeholder="${t}"></textarea>`;
    case 'keyboard': return `<div class="kb${cls}" style="--c:${c}"><input readonly><div>${[...b.text].map(k => `<button data-key="${esc(k)}">${esc(k)}</button>`).join('')}<button data-key=" ">مسافة</button><button data-del>مسح</button></div></div>`;
    case 'game': return `<div class="game"><p>${t}: <b>0</b></p><button class="dot${cls}" style="--c:${c}" aria-label="الهدف"></button></div>`;
  }
  return '';
}
function page() {
  const css = `body{margin:0;padding:20px;font-family:system-ui;background:${/^#[0-9a-f]{6}$/i.test(S.bg) ? S.bg : '#111827'};color:#f9fafb;display:flex;flex-direction:column;gap:14px;text-align:center}
.el{max-width:100%;box-sizing:border-box;font:inherit}h1.el{font-size:28px;color:var(--c);margin:0}button.el{background:var(--c);color:#111;border:0;padding:14px;font-weight:700}
div.el,input.el,textarea.el{border:2px solid var(--c);padding:14px;background:#0006;color:inherit}img.el{border:2px solid var(--c)}
.glow{box-shadow:0 0 18px var(--c)}.pulse{animation:p 1.2s infinite}.float{animation:f 2s infinite}.shake{animation:s .6s infinite}
@keyframes p{50%{transform:scale(1.05)}}@keyframes f{50%{transform:translateY(-8px)}}@keyframes s{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.kb input{width:100%;box-sizing:border-box;padding:12px;margin-bottom:8px}.kb button{margin:3px;padding:10px 14px;border:1px solid var(--c);background:#0006;color:inherit;border-radius:8px}
.game{height:300px;position:relative;border:1px dashed #fff6}.dot{position:absolute;top:45%;left:45%;width:52px;height:52px;border-radius:50%;border:0;background:var(--c)}`;
  const js = `document.querySelectorAll('[data-save]').forEach((a,i)=>{try{a.value=localStorage.getItem('note'+i)||''}catch(e){}a.oninput=()=>{try{localStorage.setItem('note'+i,a.value)}catch(e){}}});
document.onclick=e=>{const b=e.target.closest('button');if(!b)return;const kb=b.closest('.kb');
if(kb){const i=kb.querySelector('input');i.value='del' in b.dataset?i.value.slice(0,-1):i.value+b.dataset.key;return}
if(b.classList.contains('dot')){const s=b.parentNode.querySelector('b');s.textContent=+s.textContent+1;b.style.top=15+Math.random()*65+'%';b.style.left=Math.random()*80+'%';return}
if(b.dataset.msg)alert(b.dataset.msg);if(/^https?:/.test(b.dataset.link))window.open(b.dataset.link,'_blank','noopener')}`;
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مشروعي</title><style>${css}</style></head><body>${S.items.map(block).join('\n')}<script>${js}<\/script></body></html>`;
}

const root = document.createElement('div');
root.className = 'card yb';
root.innerHTML = `<h2>المنشئ المرئي</h2><p>اختار قالب، أو اضغط على عنصر لإضافته (وعلى الكمبيوتر تقدر تسحبه).</p>
<div class="yb-tabs">${Object.keys(TPL).map(k => `<button type="button" data-cat="${k}">${k}</button>`).join('')}</div>
<div class="yb-row" id="ybTpl"></div>
<div class="yb-row">${Object.entries(TYPES).map(([k,v]) => `<button type="button" draggable="true" data-add="${k}">+ ${v}</button>`).join('')}</div>
<div class="yb-grid"><div><ol id="ybList"></ol><div id="ybProps"></div></div><iframe id="ybView" sandbox="allow-scripts allow-modals" title="معاينة"></iframe></div>
<div class="yb-row"><label>لون الخلفية <input type="color" id="ybBg"></label><button type="button" id="ybDown">تحميل الملف</button><button type="button" id="ybClear">مسح الكل</button></div>`;
host.prepend(root);
const $ = q => root.querySelector(q);

function refresh() {
  $('#ybView').srcdoc = page();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
function list() {
  $('#ybList').innerHTML = S.items.map((b,i) => `<li draggable="true" data-i="${i}" class="${i === sel ? 'on' : ''}"><span>${TYPES[b.type]}</span><button type="button" data-up="${i}" aria-label="لفوق">▲</button><button type="button" data-rm="${i}" aria-label="حذف">✕</button></li>`).join('') || '<li>لسه مفيش عناصر، ابدأ بقالب.</li>';
}
function props() {
  const b = S.items[sel];
  if (!b) { $('#ybProps').innerHTML = ''; return; }
  const f = (label, k, type='text') => `<label>${label}<input type="${type}" data-p="${k}" value="${esc(b[k])}"></label>`;
  $('#ybProps').innerHTML = f(b.type === 'image' ? 'رابط الصورة' : b.type === 'keyboard' ? 'الحروف' : 'النص', 'text') + f('اللون','color','color') + f('استدارة الحواف','radius','number')
    + `<label>توهج<input type="checkbox" data-p="glow" ${b.glow ? 'checked' : ''}></label><label>الحركة<select data-p="anim">${[['','بدون'],['pulse','نبض'],['float','طفو'],['shake','اهتزاز']].map(([v,n]) => `<option value="${v}" ${b.anim === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`
    + (b.type === 'button' ? f('رسالة عند الضغط','msg') + f('أو رابط يفتحه','link') : '');
}
const draw = () => { list(); props(); refresh(); };
const add = t => { if (!TYPES[t]) return; S.items.push(make(t)); sel = S.items.length - 1; draw(); };
const showTpl = cat => { $('#ybTpl').innerHTML = Object.keys(TPL[cat]).map(n => `<button type="button" data-tpl="${n}" data-c="${cat}">قالب ${n}</button>`).join(''); };

root.addEventListener('click', e => {
  const el = e.target.closest('button,li'); if (!el) return;
  const d = el.dataset;
  if (d.cat) return showTpl(d.cat);
  if (d.add) return add(d.add);
  if (d.tpl) {
    if (S.items.length && !confirm('القالب هيمسح الشغل الحالي. تكمل؟')) return;
    S.items = TPL[d.c][d.tpl].map(make); sel = -1;
  } else if (d.up) { const i = +d.up; if (i) [S.items[i-1], S.items[i]] = [S.items[i], S.items[i-1]]; sel = -1; }
  else if (d.rm) { S.items.splice(+d.rm, 1); sel = -1; }
  else if (d.i) sel = +d.i;
  else if (el.id === 'ybClear') { if (!confirm('تمسح كل العناصر؟')) return; S.items = []; sel = -1; }
  else if (el.id === 'ybDown') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([page()], {type:'text/html'})); a.download = 'my-project.html'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000); return;
  } else return;
  draw();
});
root.addEventListener('input', e => {
  if (e.target.id === 'ybBg') S.bg = e.target.value;
  else if (e.target.dataset.p && S.items[sel]) S.items[sel][e.target.dataset.p] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  refresh();
});
root.addEventListener('dragstart', e => e.dataTransfer.setData('text', e.target.dataset.add || e.target.dataset.i || ''));
root.addEventListener('dragover', e => { if (e.target.closest('#ybList')) e.preventDefault(); });
root.addEventListener('drop', e => {
  if (!e.target.closest('#ybList')) return;
  e.preventDefault();
  const v = e.dataTransfer.getData('text');
  if (TYPES[v]) return add(v);
  const to = e.target.closest('li[data-i]');
  if (v !== '' && S.items[+v] && to) { S.items.splice(+to.dataset.i, 0, ...S.items.splice(+v, 1)); sel = -1; draw(); }
});
$('#ybBg').value = S.bg;
showTpl('مواقع'); draw();
})();
