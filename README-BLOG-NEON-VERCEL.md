# Blog + panel admina (Astro + Neon + Vercel)

Blog obsługuje dwa języki (PL/EN). Wpisy są przechowywane w Neon Postgres, a aplikacja działa w trybie SSR na Vercel.

## 1. Neon

1. Utwórz projekt w https://neon.tech/.
2. Otwórz SQL Editor i uruchom cały plik `database/schema.sql`.
3. Skopiuj connection string z sekcji Connection Details.

## 2. Lokalna konfiguracja

```bash
npm install
cp .env.example .env
```

Uzupełnij w `.env`: `DATABASE_URL`, `ADMIN_EMAIL` i `SESSION_SECRET`.

Wygeneruj hash hasła (min. 12 znaków):

```bash
npm run admin:hash
```

Skopiuj wypisane `ADMIN_PASSWORD_HASH` do `.env`.

Uruchom aplikację:

```bash
npm run dev
```

Panel: http://localhost:4321/admin/login/
Blog PL: http://localhost:4321/pl/blog/
Blog EN: http://localhost:4321/blog/

## 3. Vercel

1. Wypchnij projekt do GitHuba.
2. W Vercel wybierz **Add New → Project** i zaimportuj repozytorium.
3. Framework preset: Astro (wykryje się automatycznie), Build Command: `npm run build`.
4. W Project Settings → Environment Variables dodaj:
   - `DATABASE_URL` — connection string Neon (najlepiej pooled connection string).
   - `ADMIN_EMAIL` — login administratora.
   - `ADMIN_PASSWORD_HASH` — hash wygenerowany przez `npm run admin:hash`.
   - `SESSION_SECRET` — losowy sekret o długości minimum 32 znaków.
5. Dodaj zmienne dla Production, Preview i Development według potrzeb i wykonaj redeploy.

## 4. Adresy

- `/blog/` — blog angielski
- `/pl/blog/` — blog polski
- `/admin/login/` — logowanie do panelu
- `/admin/` — panel admina (wymaga zalogowania)

W panelu można tworzyć, edytować, publikować i usuwać wpisy. Treść wpisów wpisuje się w Markdown, osobno po polsku i angielsku. Slugi muszą być unikalne w danym języku.

## Bezpieczeństwo i uwagi

- Hasło nie jest przechowywane w bazie ani w kodzie; przechowywany jest hash bcrypt.
- Sesja jest podpisanym HMAC cookie `HttpOnly`, `SameSite=Lax`, z 7-dniowym czasem życia.
- Nie commituj `.env`. Vercelowe sekrety dodawaj wyłącznie w Environment Variables.
- Dla produkcji dodaj limit prób logowania (np. Vercel Firewall / rate limiting) i skonfiguruj własną domenę.
- Ten panel jest celowo prosty: nie ma uploadu plików. Okładkę podaje się jako URL publicznego obrazka.
- Wersje językowe jednego artykułu są edytowane razem w jednym formularzu.

## Aktualizacja panelu administratora

Usuwanie wpisów jest realizowane przez chroniony endpoint `POST /api/admin/posts/:id/delete` zamiast żądania HTTP `DELETE`. Zmiana omija blokady niektórych konfiguracji firewall/WAF dla metody DELETE. Sesja administratora jest nadal sprawdzana po stronie serwera przed wykonaniem zapytania do Neon.

Po aktualizacji uruchom `npm install` oraz `npm run build`, a następnie wypchnij zmiany do gałęzi `main`, aby Vercel wdrożył nową wersję.

## Ważne po pobraniu tej paczki

1. Używaj Node.js 22 (wersja jest wskazana w `.nvmrc` i `package.json`).
2. Skopiuj lokalne zmienne z Vercel do `.env` tylko na własnym komputerze; nie commituj `.env` do GitHuba. Wzór znajduje się w `.env.example`.
3. W folderze projektu wykonaj `npm install`, a następnie `npm run build`.
4. `npm install` wygeneruje świeży `package-lock.json` z przypiętą wersją `sanitize-html`.
5. Wypchnij wszystkie zmiany do gałęzi `main`, aby Vercel wdrożył poprawiony projekt.

Nie trzeba zmieniać tabel w Neon ani usuwać istniejących rekordów.
