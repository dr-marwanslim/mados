import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
export async function supa() {
  const jar = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { cookies: {
    getAll: () => jar.getAll(),
    setAll: (list) => { try { list.forEach(c => jar.set(c.name, c.value, c.options)); } catch {} },
  } });
}
export async function admin() {
  const db = await supa();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data } = await db.from('admins').select('user_id').eq('user_id', user.id).maybeSingle();
  return data ? db : null;
}
export const json = (body: unknown, status = 200) => Response.json(body, { status });
export const sameOrigin = (r: Request) => { const o = r.headers.get('origin'); return !o || new URL(o).host === r.headers.get('host'); };
