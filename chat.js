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
    const msgs = messages.map(({ role, content }) => ({ role, content }));
    let data, blocks = [];
    for (let i = 0; i < 4; i++) {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-5-5',
          max_tokens: 16000,
          system: `اسمك Yellow AI، المساعد الذكي في موقع Yellow Pro. تاريخ النهارده ${new Date().toISOString().slice(0, 10)}. رد بلهجة المستخدم وساعده في أي طلب آمن. ابحث في النت لما السؤال محتاج معلومة حديثة أو مش متأكد منها. لما يطلب موقع أو تطبيق أو لعبة، رد بملف HTML واحد كامل داخل \`\`\`html.`,
          tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 5 }],
          messages: msgs
        })
      });
      data = await r.json();
      if (!r.ok) return res.status(502).json({ error: data.error?.message || 'خطأ من خدمة الذكاء الاصطناعي' });
      blocks = blocks.concat(data.content);
      if (data.stop_reason !== 'pause_turn') break;
      msgs.push({ role: 'assistant', content: data.content });
    }
    const texts = blocks.filter(c => c.type === 'text');
    let text = texts.map(c => c.text).join('');
    if (data.stop_reason === 'max_tokens') text += '\n\n(الرد اتقطع عند الحد الأقصى)';
    const links = [...new Set(texts.flatMap(c => c.citations || []).map(c => c.url).filter(Boolean))].slice(0, 6);
    if (text && links.length) text += '\n\nالمصادر:\n' + links.join('\n');
    res.status(200).json({ text: text || 'معلش، مقدرتش أرد على ده.' });
  } catch (e) {
    res.status(502).json({ error: 'تعذر الاتصال، حاول تاني' });
  }
};
