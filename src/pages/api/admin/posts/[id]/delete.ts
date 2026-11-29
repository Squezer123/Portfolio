import type { APIRoute } from 'astro';
import { isAdmin } from '../../../../../lib/auth';
import { sql } from '../../../../../lib/db';

export const prerender = false;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export const POST: APIRoute = async ({ cookies, params }) => {
  if (!isAdmin(cookies)) return json({ error: 'Sesja wygasła. Zaloguj się ponownie.' }, 401);
  const id = params.id;
  if (!id) return json({ error: 'Brak identyfikatora wpisu.' }, 400);

  try {
    const rows = await sql`
      DELETE FROM blog_posts
      WHERE id = ${id}
      RETURNING id
    `;
    if (!rows.length) return json({ error: 'Nie znaleziono wpisu do usunięcia.' }, 404);
    return json({ ok: true });
  } catch (error) {
    // Keep database details in server logs only; never expose credentials or SQL to the browser.
    console.error('Blog post deletion failed:', error);
    return json({ error: 'Baza danych nie pozwoliła usunąć wpisu. Spróbuj ponownie.' }, 500);
  }
};
