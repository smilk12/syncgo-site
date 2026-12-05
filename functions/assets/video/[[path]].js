// Cloudflare Pages Function for /assets/video/* only (2026-12-05).
// Pages static assets answer every request with the whole file (200, no "Accept-Ranges"), so browsers can't seek in
// the launch video and iPhone Safari may not play it at all. This answers "Range: bytes=…" requests with 206 and the
// asked-for part of the file. Every other path of the site is served as before; delete this file to undo.
export async function onRequestGet({ request, next }) {
  const res = await next();                       // the static file, as Pages would serve it
  if (res.status !== 200) return res;
  const headers = new Headers(res.headers);
  headers.set('Accept-Ranges', 'bytes');
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('Range') || '').trim());
  if (!m || (m[1] === '' && m[2] === '')) return new Response(res.body, { status: 200, headers });

  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start, end;
  if (m[1] === '') {                              // "bytes=-N": the last N bytes
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) {
    headers.delete('Content-Length');
    headers.set('Content-Range', `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(buf.slice(start, end + 1), { status: 206, headers });
}
