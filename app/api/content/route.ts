import { admin, json, sameOrigin, supa } from '@/lib/supa';
export const dynamic = 'force-dynamic';
export async function GET() {
  const { data, error } = await (await supa()).from('content').select('data').maybeSingle();
  return error ? json({ error: error.message }, 500) : json({ data: data?.data ?? null });
}
export async function PUT(r: Request) {
  const db = sameOrigin(r) && (await admin());
  if (!db) return json({}, 403);
  const text = await r.text();
  if (text.length > 1_000_000) return json({ error: 'too large' }, 413);
  const data = JSON.parse(text);
  if (!['projects', 'services', 'engineers', 'partners', 'courses', 'students', 'photos'].every(k => Array.isArray(data[k]))) return json({ error: 'invalid' }, 400);
  const { error } = await db.from('content').upsert({ id: 1, data });
  return error ? json({ error: error.message }, 500) : json({ ok: true });
}
