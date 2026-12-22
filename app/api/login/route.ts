import { admin, json, sameOrigin, supa } from '@/lib/supa';
export async function POST(r: Request) {
  if (!sameOrigin(r)) return json({}, 403);
  const { email, password } = await r.json();
  const db = await supa();
  const { data, error } = await db.auth.signInWithPassword({ email: String(email), password: String(password) });
  if (error) return json({ error: 'invalid' }, 401);
  const { data: row } = await db.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle();
  if (!row) { await db.auth.signOut(); return json({ error: 'forbidden' }, 403); }
  return json({ ok: true });
}
export async function DELETE(r: Request) {
  if (!sameOrigin(r) || !(await admin())) return json({}, 403);
  await (await supa()).auth.signOut();
  return json({ ok: true });
}
