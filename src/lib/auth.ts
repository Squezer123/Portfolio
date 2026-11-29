import { createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';

const COOKIE_NAME = 'kk_admin_session';
const SESSION_SECONDS = 60 * 60 * 24 * 7;

function secret() {
  const value = import.meta.env.SESSION_SECRET;
  if (!value || value.length < 32) {
    throw new Error('SESSION_SECRET must contain at least 32 characters.');
  }
  return value;
}

function sign(value: string) {
  return createHmac('sha256', secret()).update(value).digest('base64url');
}

export function createAdminSession(cookies: AstroCookies, email: string) {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = Buffer.from(`${email}|${expiresAt}`).toString('base64url');
  const token = `${payload}.${sign(payload)}`;
  cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
}

export function clearAdminSession(cookies: AstroCookies) {
  cookies.delete(COOKIE_NAME, { path: '/' });
}

export function isAdmin(cookies: AstroCookies): boolean {
  try {
    const token = cookies.get(COOKIE_NAME)?.value;
    if (!token) return false;
    const [payload, signature] = token.split('.');
    if (!payload || !signature) return false;
    const expected = sign(payload);
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length ||
        !timingSafeEqual(actualBuffer, expectedBuffer)) return false;
    const decoded = Buffer.from(payload, 'base64url').toString('utf8');
    const separator = decoded.lastIndexOf('|');
    const email = decoded.slice(0, separator);
    const expiresAt = Number(decoded.slice(separator + 1));
    return email.toLowerCase() === String(import.meta.env.ADMIN_EMAIL || '').toLowerCase()
      && Number.isFinite(expiresAt)
      && expiresAt > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}
