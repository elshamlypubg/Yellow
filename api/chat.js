// دالة Vercel: المفتاح بيفضل على السيرفر
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST فقط' });
  const { ANTHROPIC_API_KEY: key, ACCESS_CODE: pass } = process.env;
  if (!key || !pass) return res.status(500).json({ error: 'ضيف ANTHROPIC_API_KEY و ACCESS_CODE في إعدادات Vercel' });
  const { messages, code } = req.body || {};
  if (code !== pass) return res.status(401).json({ error: 'كود الدخول غلط' });
  const valid = Array.isArray(messages) && messages.length && messages.length <= 12 &&
    messages.every(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string' && m.content) &&
    JSON.stringify(messages).length <= 150000;
  if (!valid) return res.status(400).json({ error: 'المحادثة طويلة أو فيها مشكلة، ابدأ محادثة جديدة' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-sonnet-5-5',
        max_tokens: 16000,
        system: 'اسمك Yellow AI، المساعد الذكي في موقع Yellow Pro. رد بلهجة المستخدم. ساعده في أي طلب آمن. لما يطلب موقع أو تطبيق أو لعبة، رد بملف HTML واحد كامل داخل ```html.',
        messages: messages.map(({ role, content }) => ({ role, content }))
      })
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: data.error?.message || 'خطأ من خدمة الذكاء الاصطناعي' });
    let text = data.content.filter(c => c.type === 'text').map(c => c.text).join('');
    if (data.stop_reason === 'max_tokens') text += '\n\n(الرد اتقطع عند الحد الأقصى)';
    res.status(200).json({ text: text || 'معلش، مقدرتش أرد على ده.' });
  } catch (e) {
    res.status(502).json({ error: 'تعذر الاتصال، حاول تاني' });
  }
};
