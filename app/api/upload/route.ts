import { admin, json, sameOrigin } from '@/lib/supa';
export async function POST(r: Request) {
  const db = sameOrigin(r) && (await admin());
  if (!db) return json({}, 403);
  const file = (await r.formData()).get('file');
  if (!(file instanceof File) || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 4_000_000) return json({ error: 'bad file' }, 400);
  const path = crypto.randomUUID() + '.' + file.type.split('/')[1];
  const { error } = await db.storage.from('media').upload(path, file, { contentType: file.type });
  return error ? json({ error: error.message }, 500) : json({ url: db.storage.from('media').getPublicUrl(path).data.publicUrl });
}
