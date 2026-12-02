import { redis, K, body, noStore, getState, QUESTIONS } from './_lib.js';
import { collect } from './results.js';
export default async function handler(req, res) {
  noStore(res);
  if (req.method !== 'POST') return res.status(405).end();
  const b = await body(req);
  if (!process.env.ADMIN_KEY || b.key !== process.env.ADMIN_KEY) return res.status(401).json({ error: 'bad_key' });
  try {
    const s = await getState();
    const total = QUESTIONS.length;
    const setQ = async q => { const ns = { q: Math.max(-1, Math.min(total, q)), v: (s.v || 0) + 1 }; await redis(['SET', K.state, JSON.stringify(ns)]); return ns; };
    switch (b.action) {
      case 'check': return res.status(200).json({ ok: true });
      case 'next': return res.status(200).json({ ok: true, state: await setQ(s.q + 1) });
      case 'prev': return res.status(200).json({ ok: true, state: await setQ(s.q - 1) });
      case 'goto': return res.status(200).json({ ok: true, state: await setQ(Number(b.q)) });
      case 'delete': {
        const q = Number(b.q); if (!QUESTIONS[q] || typeof b.id !== 'string') return res.status(400).json({ error: 'bad_args' });
        await redis(['HDEL', K.txt(q), b.id]); return res.status(200).json({ ok: true });
      }
      case 'export': {
        const all = [];
        for (let q = 0; q < total; q++) all.push({ q, question: QUESTIONS[q], results: await collect(q, QUESTIONS[q]) });
        const [n] = await redis(['SCARD', K.pids]);
        return res.status(200).json({ ok: true, participants: n || 0, all });
      }
      case 'reset': {
        const [keys] = await redis(['KEYS', 'quiz:*']);
        if (keys && keys.length) await redis(['DEL', ...keys]);
        return res.status(200).json({ ok: true, state: { q: -1, v: 0 } });
      }
      default: return res.status(400).json({ error: 'bad_action' });
    }
  } catch { res.status(500).json({ error: 'admin_failed' }); }
}
