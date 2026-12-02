import { redis, K, noStore, getState, publicState, QUESTIONS } from './_lib.js';
export default async function handler(req, res) {
  noStore(res);
  try {
    const s = await getState();
    const q = req.query.q !== undefined ? Number(req.query.q) : s.q;
    const [n] = await redis(['SCARD', K.pids]);
    const out = { state: publicState(s, n || 0), q, results: null };
    const Q = QUESTIONS[q];
    if (Q) out.results = await collect(q, Q);
    res.status(200).json(out);
  } catch { res.status(500).json({ error: 'results_unavailable' }); }
}
export async function collect(q, Q) {
  if (Q.type === 'rating') {
    const [h] = await redis(['HGETALL', K.rate(q)]);
    const vals = []; for (let i = 1; i < (h || []).length; i += 2) vals.push(Number(h[i]));
    const dist = Array.from({ length: Q.max - Q.min + 1 }, () => 0);
    vals.forEach(v => { dist[v - Q.min]++; });
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    return { type: 'rating', count: vals.length, avg, dist, min: Q.min, max: Q.max };
  }
  const [h] = await redis(['HGETALL', K.txt(q)]);
  const items = [];
  for (let i = 0; i < (h || []).length; i += 2) {
    try { const o = JSON.parse(h[i + 1]); items.push({ id: h[i], text: o.text, t: o.t }); } catch {}
  }
  items.sort((a, b) => a.t - b.t);
  return { type: 'text', count: items.length, items };
}
