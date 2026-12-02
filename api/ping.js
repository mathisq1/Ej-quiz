// Same-origin API test (Node runtime). GET = read, POST = write (echo).
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'POST') {
    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
    return res.status(200).json({ ok: true, method: 'POST', echo: body ?? null, t: Date.now() });
  }
  return res.status(200).json({ ok: true, method: 'GET', t: Date.now(), region: process.env.VERCEL_REGION || 'local' });
}
