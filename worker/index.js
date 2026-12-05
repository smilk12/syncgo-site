// Worker for syncgo.app (see wrangler.jsonc). It runs only for /assets/video/*; every other path is served straight
// from the static assets. Static assets answer every request with the whole file (200), so browsers can't seek in
// the launch video and iPhone Safari may not play it. Here "Range: bytes=…" gets a 206 with that part of the file.
export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
    const res = await env.ASSETS.fetch(new Request(request.url, { method: 'GET' }));
    if (res.status !== 200) return res;

    const head = request.method === 'HEAD';
    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('Range') || '').trim());
    if (!m || (m[1] === '' && m[2] === '')) return new Response(head ? null : res.body, { status: 200, headers });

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
    return new Response(head ? null : buf.slice(start, end + 1), { status: 206, headers });
  },
};
