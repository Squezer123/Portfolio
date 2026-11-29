import type { APIRoute } from 'astro';
import { isAdmin } from '../../../../lib/auth';
import { sql } from '../../../../lib/db';

export const prerender = false;
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
const clean = (value: unknown, max = 20000) => String(value ?? '').trim().slice(0, max);

export const GET: APIRoute = async ({ cookies }) => {
  if (!isAdmin(cookies)) return json({ error: 'Brak autoryzacji.' }, 401);
  const posts = await sql`
    SELECT id, slug_pl, slug_en, title_pl, title_en, excerpt_pl, excerpt_en,
           content_pl, content_en, cover_image, published, created_at, updated_at
    FROM blog_posts ORDER BY created_at DESC
  `;
  return json(posts);
};

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!isAdmin(cookies)) return json({ error: 'Brak autoryzacji.' }, 401);
  try {
    const body = await request.json();
    const slugPl = clean(body.slug_pl, 160);
    const slugEn = clean(body.slug_en, 160);
    const titlePl = clean(body.title_pl, 200);
    const titleEn = clean(body.title_en, 200);
    const contentPl = clean(body.content_pl, 50000);
    const contentEn = clean(body.content_en, 50000);
    if (!slugPl || !slugEn || !titlePl || !titleEn || !contentPl || !contentEn) {
      return json({ error: 'Uzupełnij oba języki: tytuł, slug i treść.' }, 400);
    }
    const rows = await sql`
      INSERT INTO blog_posts
        (slug_pl, slug_en, title_pl, title_en, excerpt_pl, excerpt_en,
         content_pl, content_en, cover_image, published)
      VALUES
        (${slugPl}, ${slugEn}, ${titlePl}, ${titleEn},
         ${clean(body.excerpt_pl, 500)}, ${clean(body.excerpt_en, 500)},
         ${contentPl}, ${contentEn}, ${clean(body.cover_image, 1000)},
         ${Boolean(body.published)})
      RETURNING id
    `;
    return json({ ok: true, id: rows[0].id }, 201);
  } catch (error) {
    const message = String(error).includes('unique') ? 'Taki slug jest już zajęty.' : 'Nie udało się zapisać wpisu.';
    return json({ error: message }, 400);
  }
};
