// Vercel function: Yellow AI -> Gemini. المفتاح من Vercel (GEMINI_API_KEY) بس، مش مكتوب هنا.
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const FILE_OK = /^(image\/(jpeg|png|webp|gif|heic|heif)|application\/pdf)$/;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST فقط' });
  const key = process.env.GEMINI_API_KEY;
  const pass = process.env.ACCESS_CODE;
  if (!key || !pass) return res.status(500).json({ error: 'ضيف GEMINI_API_KEY و ACCESS_CODE في إعدادات Vercel وبعدين Redeploy' });
  const { messages, code } = req.body || {};
  if (code !== pass) return res.status(401).json({ error: 'كود الدخول غلط' });
  const valid = Array.isArray(messages) && messages.length && messages.length <= 12 &&
    messages.every(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string' && m.content &&
      (m.files === undefined || (Array.isArray(m.files) && m.files.length <= 4 &&
        m.files.every(f => f && FILE_OK.test(f.mime) && typeof f.data === 'string' && f.data.length > 0)))) &&
    JSON.stringify(messages).length <= 4000000;
  if (!valid) return res.status(400).json({ error: 'المحادثة طويلة أو الملف كبير/مش مدعوم، ابدأ محادثة جديدة' });

  const contents = messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [
      ...(m.files || []).map(f => ({ inlineData: { mimeType: f.mime, data: f.data } })),
      { text: m.content }
    ]
  }));
  const system = `اسمك Yellow AI، المساعد الذكي في موقع Yellow Pro. تاريخ النهارده ${new Date().toISOString().slice(0, 10)}. رد بلهجة المستخدم وساعده في أي طلب آمن. تقدر تشوف الصور وتقرا ملفات PDF اللي المستخدم يرفعها. ابحث في النت لما السؤال محتاج معلومة حديثة أو مش متأكد منها. لما يطلب موقع أو تطبيق أو لعبة، رد بملف HTML واحد كامل داخل \`\`\`html.`;

  const call = async (withSearch, ms) => {
    const body = { systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: 8192 } };
    if (withSearch) body.tools = [{ google_search: {} }];
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(ms)
    });
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok, data };
  };

  try {
    let out;
    try { out = await call(true, 25000); } catch (e) { out = { ok: false, data: {} }; }
    if (!out.ok) {
      try { out = await call(false, 30000); }
      catch (e) { return res.status(504).json({ error: 'Gemini اتأخر في الرد، جرّب تاني' }); }
    }
    const { ok, data } = out;
    if (!ok) return res.status(502).json({ error: data.error?.message || 'خطأ من خدمة Gemini' });
    const cand = data.candidates?.[0];
    let text = (cand?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join('');
    if (cand?.finishReason === 'MAX_TOKENS') text += '\n\n(الرد اتقطع عند الحد الأقصى)';
    if (!text && data.promptFeedback?.blockReason) text = 'الطلب ده اتحجب من Gemini، جرّب صيغة تانية.';
    const links = [...new Set((cand?.groundingMetadata?.groundingChunks || []).map(c => c.web?.uri).filter(Boolean))].slice(0, 6);
    if (text && links.length) text += '\n\nالمصادر:\n' + links.join('\n');
    res.status(200).json({ text: text || 'معلش، مقدرتش أرد على ده.' });
  } catch (e) {
    res.status(502).json({ error: 'تعذر الاتصال، حاول تاني' });
  }
};
