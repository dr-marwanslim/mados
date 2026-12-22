import { admin, json, sameOrigin, supa } from '@/lib/supa';
export const dynamic = 'force-dynamic';
const clip = (v: unknown, n = 300) => String(v ?? '').trim().slice(0, n);
export async function POST(r: Request) {
  if (!sameOrigin(r)) return json({}, 403);
  const b = await r.json().catch(() => ({}));
  const data = { name: clip(b.name, 100), company: clip(b.company, 100), contact: clip(b.contact, 120), type: clip(b.type), budget: clip(b.budget, 60), time: clip(b.time, 60), status: 'New', note: '', date: new Date().toISOString().slice(0, 10) };
  if (!data.name || !(/^\S+@\S+\.\S+$/.test(data.contact) || /^\+?[\d\s-]{8,}$/.test(data.contact))) return json({ error: 'invalid' }, 400);
  const { error } = await (await supa()).from('bookings').insert({ data });
  return error ? json({ error: 'db' }, 500) : json({ ok: true }, 201);
}
export async function GET() {
  const db = await admin();
  if (!db) return json({}, 403);
  const { data, error } = await db.from('bookings').select().order('created_at', { ascending: false });
  return error ? json({ error: error.message }, 500) : json(data.map(x => ({ ...x.data, id: x.id })));
}
export async function PATCH(r: Request) {
  const db = sameOrigin(r) && (await admin());
  if (!db) return json({}, 403);
  const { id, data } = await r.json();
  if (!['New', 'Contacted', 'In Progress', 'Completed', 'Archived'].includes(data?.status)) return json({}, 400);
  data.note = clip(data.note, 2000);
  const { error } = await db.from('bookings').update({ data }).eq('id', id);
  return error ? json({ error: error.message }, 500) : json({ ok: true });
}
