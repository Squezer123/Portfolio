import type { APIRoute } from 'astro';
import bcrypt from 'bcryptjs';
import { createAdminSession } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const expectedEmail = String(import.meta.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const passwordHash = String(import.meta.env.ADMIN_PASSWORD_HASH || '');
    if (!expectedEmail || !passwordHash || email !== expectedEmail ||
        !(await bcrypt.compare(password, passwordHash))) {
      return new Response(JSON.stringify({ error: 'Nieprawidłowy e-mail lub hasło.' }), {
        status: 401, headers: { 'Content-Type': 'application/json' },
      });
    }
    createAdminSession(cookies, email);
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Nie udało się zalogować.' }), {
      status: 400, headers: { 'Content-Type': 'application/json' },
    });
  }
};
