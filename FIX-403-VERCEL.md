# Naprawa 403 dla żądań POST na Vercel

W `astro.config.mjs` skonfigurowano `security.allowedDomains` dla produkcyjnych domen:

- `https://www.kk-projects.pl`
- `https://kk-projects.pl`

Ta konfiguracja pozwala Astro bezpiecznie zaufać pasującemu nagłówkowi `X-Forwarded-Host` od reverse proxy Vercel i zachować domyślną ochronę CSRF (`security.checkOrigin`). Nie wyłączono ochrony CSRF.

Po wdrożeniu sprawdź usuwanie wpisu w panelu administratora. Jeżeli nadal pojawi się 403, sprawdź w DevTools → Network → żądanie `/api/admin/posts/<id>/delete` → Response. W tym archiwum endpoint zwraca 401 przy braku sesji i 500 przy błędzie bazy; 403 przed obsłużeniem endpointu może pochodzić z warstwy Astro/Vercel.
