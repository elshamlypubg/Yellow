// دالة Vercel: مفتاح الـ API بيفضل على السيرفر ومش بيظهر للزوار
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST فقط' });
  const { ANTHROPIC_API_KEY: key, ACCESS_CODE: pass } = process.env;
  if (!key || !pass) return res.status(500).json({ error: 'ضيف ANTHROPIC_API_KEY و ACCESS_CODE في إعدادات Vercel' });
  const { prompt, html = '', code } = req.body || {};
  if (code !== pass) return res.status(401).json({ error: 'كود الدخول غلط' });
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 4000 || typeof html !== 'string' || html.length > 80000)
    return res.status(400).json({ error: 'الطلب فاضي أو طويل جداً' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-sonnet-5-5',
        max_tokens: 16000,
        system: 'You build complete websites, web apps and games as ONE self-contained HTML file with inline CSS and JS. Responsive, Arabic RTL unless asked otherwise. Reply with the HTML only, no explanation, no markdown fences.',
        messages: [{ role: 'user', content: html ? `Current file:\n${html}\n\nApply this change and return the full file:\n${prompt}` : prompt }]
      })
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: data.error?.message || 'خطأ من خدمة الذكاء الاصطناعي' });
    if (data.stop_reason === 'max_tokens') return res.status(502).json({ error: 'المشروع طلع أكبر من الحد، صغّر الطلب' });
    const out = data.content.filter(c => c.type === 'text').map(c => c.text).join('');
    res.status(200).json({ html: out.replace(/^\s*```(?:html)?\s*|\s*```\s*$/g, '') });
  } catch (e) {
    res.status(502).json({ error: 'تعذر الاتصال، حاول تاني' });
  }
};
