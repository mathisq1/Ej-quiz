import { getState, publicState, redis, K, noStore } from './_lib.js';
export default async function handler(req, res) {
  noStore(res);
  try {
    const [s, [n]] = await Promise.all([getState(), redis(['SCARD', K.pids])]);
    res.status(200).json(publicState(s, n || 0));
  } catch (e) { res.status(500).json({ error: 'state_unavailable' }); }
}
