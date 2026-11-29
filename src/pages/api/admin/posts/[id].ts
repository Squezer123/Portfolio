import type { APIRoute } from 'astro';
import { isAdmin } from '../../../../lib/auth';
import { sql } from '../../../../lib/db';

export const prerender = false;
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
const clean = (value: unknown, max = 20000) => String(value ?? '').trim().slice(0, max);

export const PATCH: APIRoute = async ({ cookies, request, params }) => {
  if (!isAdmin(cookies)) return json({ error: 'Brak autoryzacji.' }, 401);
  try {
    const body = await request.json();
    const id = params.id;
    const slugPl = clean(body.slug_pl, 160);
    const slugEn = clean(body.slug_en, 160);
    const titlePl = clean(body.title_pl, 200);
    const titleEn = clean(body.title_en, 200);
    const contentPl = clean(body.content_pl, 50000);
    const contentEn = clean(body.content_en, 50000);
    if (!id || !slugPl || !slugEn || !titlePl || !titleEn || !contentPl || !contentEn) {
      return json({ error: 'Uzupełnij oba języki: tytuł, slug i treść.' }, 400);
    }
    await sql`
      UPDATE blog_posts SET
        slug_pl = ${slugPl}, slug_en = ${slugEn},
        title_pl = ${titlePl}, title_en = ${titleEn},
        excerpt_pl = ${clean(body.excerpt_pl, 500)},
        excerpt_en = ${clean(body.excerpt_en, 500)},
        content_pl = ${contentPl}, content_en = ${contentEn},
        cover_image = ${clean(body.cover_image, 1000)},
        published = ${Boolean(body.published)}, updated_at = NOW()
      WHERE id = ${id}
    `;
    return json({ ok: true });
  } catch (error) {
    const message = String(error).includes('unique') ? 'Taki slug jest już zajęty.' : 'Nie udało się zaktualizować wpisu.';
    return json({ error: message }, 400);
  }
};

export const DELETE: APIRoute = async ({ cookies, params }) => {
  if (!isAdmin(cookies)) return json({ error: 'Brak autoryzacji.' }, 401);
  if (!params.id) return json({ error: 'Brak ID wpisu.' }, 400);
  await sql`DELETE FROM blog_posts WHERE id = ${params.id}`;
  return json({ ok: true });
};
