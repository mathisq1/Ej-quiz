import { redis, K, body, noStore, validPid, getState, QUESTIONS } from './_lib.js';
const MAX_TEXT = 280, MAX_PER_PERSON = 6;
export default async function handler(req, res) {
  noStore(res);
  if (req.method !== 'POST') return res.status(405).end();
  const b = await body(req);
  if (!validPid(b.pid)) return res.status(400).json({ error: 'bad_pid' });
  try {
    const s = await getState();
    const q = Number(b.q);
    if (q !== s.q || !QUESTIONS[q]) return res.status(409).json({ error: 'question_closed', q: s.q });
    const Q = QUESTIONS[q];
    if (Q.type === 'rating') {
      const v = Number(b.value);
      if (!Number.isInteger(v) || v < Q.min || v > Q.max) return res.status(400).json({ error: 'bad_value' });
      await redis(['HSET', K.rate(q), b.pid, String(v)], ['SADD', K.pids, b.pid]);
      return res.status(200).json({ ok: true });
    }
    const text = String(b.text || '').replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT);
    if (!text) return res.status(400).json({ error: 'empty' });
    const [n] = await redis(['INCR', K.cnt(q, b.pid)], ['EXPIRE', K.cnt(q, b.pid), 86400]);
    if (n > MAX_PER_PERSON) return res.status(429).json({ error: 'too_many' });
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    await redis(['HSET', K.txt(q), id, JSON.stringify({ pid: b.pid, text, t: Date.now() })], ['SADD', K.pids, b.pid]);
    res.status(200).json({ ok: true, id });
  } catch { res.status(500).json({ error: 'answer_failed' }); }
}
