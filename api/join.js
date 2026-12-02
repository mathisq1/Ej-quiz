import { redis, K, body, noStore, validPid } from './_lib.js';
export default async function handler(req, res) {
  noStore(res);
  if (req.method !== 'POST') return res.status(405).end();
  const { pid } = await body(req);
  if (!validPid(pid)) return res.status(400).json({ error: 'bad_pid' });
  try { await redis(['SADD', K.pids, pid]); res.status(200).json({ ok: true }); }
  catch { res.status(500).json({ error: 'join_failed' }); }
}
