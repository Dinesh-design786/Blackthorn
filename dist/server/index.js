const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/visits') {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== 'POST' || request.headers.get('origin') !== url.origin)
      return new Response(null, {status: 403});
    const body = await request.json().catch(() => null);
    if (!uuid.test(body?.view) || !(body.browser === null || uuid.test(body.browser)))
      return new Response(null, {status: 400});
    const [, totals] = await env.DB.batch([
      env.DB.prepare('INSERT OR IGNORE INTO page_visits VALUES (?, ?)').bind(body.view, body.browser),
      env.DB.prepare('SELECT count(*) AS opens, count(DISTINCT browser_id) AS visitors FROM page_visits')
    ]);
    return Response.json(totals.results[0], {headers: {'Cache-Control':'no-store'}});
  }
};
