// Small shared helpers for the participant page and the presenter screen.
function rid(n) { const a = 'abcdefghijklmnopqrstuvwxyz0123456789'; let s = ''; const r = crypto.getRandomValues(new Uint8Array(n)); for (const x of r) s += a[x % a.length]; return s; }

// Text from other people is always set with textContent, never as HTML.
function el(tag, cls, kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (kids !== undefined) (Array.isArray(kids) ? kids : [kids]).forEach(k => e.append(k instanceof Node ? k : document.createTextNode(String(k))));
  return e;
}
function img(src, alt = '') { const i = new Image(); i.src = src; i.alt = alt; return i; }

async function api(url, payload) {
  try {
    const r = await fetch(url, payload ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) } : { cache: 'no-store' });
    let data = null; try { data = await r.json(); } catch {}
    return { ok: r.ok, status: r.status, data };
  } catch { return { ok: false, status: 0, data: null }; }
}

function snow(box, n) {
  for (let i = 0; i < n; i++) {
    const f = document.createElement('i'), s = 3 + Math.random() * 6;
    f.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;--dx:${(Math.random() * 60 - 30).toFixed(0)}px;opacity:${(.5 + Math.random() * .5).toFixed(2)}`;
    box.append(f);
  }
}

// French typography: non-breaking space before ? ! : ; so they never start a line.
function fr(t) { return String(t).replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
