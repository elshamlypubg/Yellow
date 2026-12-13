(() => {
const host = document.getElementById('view-programming');
if (!host) return;
const root = document.createElement('div');
root.className = 'card yb';
root.innerHTML = `<h2>اطلب موقعك بالكلام</h2>
<textarea id="aiAsk" rows="4" maxlength="4000" style="width:100%;box-sizing:border-box" placeholder="مثال: موقع لمطعم فيه المنيو والأسعار وزرار حجز"></textarea>
<div class="yb-row"><input id="aiCode" type="password" placeholder="كود الدخول"><button type="button" id="aiGo">نفّذ</button><button type="button" id="aiNew">مشروع جديد</button><button type="button" id="aiDown">تحميل الملف</button></div>
<p id="aiStatus" role="status"></p>
<iframe id="aiView" sandbox="allow-scripts allow-modals allow-forms" title="معاينة المشروع"></iframe>`;
host.prepend(root);
const $ = q => root.querySelector(q);
let html = '';
try { html = localStorage.getItem('yp_ai_html') || ''; } catch (e) {}
const show = () => { $('#aiView').srcdoc = html; try { localStorage.setItem('yp_ai_html', html); } catch (e) {} };
show();
$('#aiGo').onclick = async () => {
  const prompt = $('#aiAsk').value.trim();
  if (!prompt) return;
  $('#aiGo').disabled = true;
  $('#aiStatus').textContent = 'بيشتغل... ممكن ياخد دقيقة أو أكتر';
  try {
    const r = await fetch('/api/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt, html, code: $('#aiCode').value }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    html = d.html; show();
    $('#aiAsk').value = '';
    $('#aiStatus').textContent = 'جاهز. اكتب أي تعديل عايزه واضغط نفّذ.';
  } catch (e) {
    $('#aiStatus').textContent = e instanceof SyntaxError ? 'السيرفر ما ردش، اتأكد إن api/generate.js مرفوع على Vercel' : e.message;
  }
  $('#aiGo').disabled = false;
};
$('#aiNew').onclick = () => { if (!html || confirm('تبدأ من جديد؟')) { html = ''; show(); } };
$('#aiDown').onclick = () => {
  if (!html) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'my-site.html'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
})();
