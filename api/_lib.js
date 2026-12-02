import { QUESTIONS } from '../questions.js';
export { QUESTIONS };

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

// Runs several Redis commands in one round trip (Upstash REST pipeline).
export async function redis(...cmds) {
  const r = await fetch(`${URL_}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  const out = await r.json();
  return out.map(x => { if (x.error) throw new Error(x.error); return x.result; });
}

export const K = {
  state: 'quiz:state',
  pids: 'quiz:pids',
  txt: q => `quiz:txt:${q}`,
  rate: q => `quiz:rate:${q}`,
  cnt: (q, pid) => `quiz:cnt:${q}:${pid}`,
};

export async function getState() {
  const [raw] = await redis(['GET', K.state]);
  let s = { q: -1, v: 0 };
  try { if (raw) s = { ...s, ...JSON.parse(raw) }; } catch {}
  return s;
}

export function publicState(s, participants) {
  const total = QUESTIONS.length;
  const question = s.q >= 0 && s.q < total ? QUESTIONS[s.q] : null;
  return { q: s.q, v: s.v, total, phase: s.q < 0 ? 'lobby' : s.q >= total ? 'end' : 'question', question, participants };
}

export async function body(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  return b || {};
}

export function noStore(res) { res.setHeader('Cache-Control', 'no-store'); }
export const validPid = p => typeof p === 'string' && /^[a-z0-9]{8,32}$/i.test(p);
