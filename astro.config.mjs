// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  // Trust only the public production host(s) forwarded by Vercel.
  // This lets Astro's built-in CSRF origin check compare the real host,
  // rather than Vercel's internal localhost URL.
  security: {
    allowedDomains: [
      { hostname: 'www.kk-projects.pl', protocol: 'https' },
      { hostname: 'kk-projects.pl', protocol: 'https' },
    ],
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
