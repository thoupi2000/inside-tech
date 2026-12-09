export async function onRequest({request, env}) {
  const headers = {'Cache-Control':'no-store'};
  if (!['GET','POST'].includes(request.method)) return new Response(null,{status:405});
  if (!env.DB) return new Response(null,{status:503});
  const now = Date.now(), cutoff = now - 30*86400000;
  if (request.method === 'POST') {
    let visitor;
    try { ({visitor} = await request.json()); } catch { return new Response(null,{status:400}); }
    if (typeof visitor !== 'string' || !/^[0-9a-f-]{36}$/i.test(visitor)) return new Response(null,{status:400});
    await env.DB.prepare('INSERT INTO visitors (id, seen) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET seen=excluded.seen').bind(visitor,now).run();
  }
  const result = await env.DB.prepare('SELECT COUNT(*) AS count FROM visitors WHERE seen >= ?').bind(cutoff).first();
  return Response.json({count:result.count},{headers});
}
