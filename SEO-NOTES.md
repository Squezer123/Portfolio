# SEO — informacje po wdrożeniu

W projekcie dodano:
- osobne title i meta description dla / oraz /pl/
- canonical (generowany po ustawieniu SITE_URL)
- hreflang dla en, pl i x-default
- Open Graph i podstawowe metadane Twitter
- podstawowe dane strukturalne Schema.org typu WebSite
- endpointy /sitemap.xml i /robots.txt

## Ważne: ustaw prawdziwy adres strony

Przed buildem produkcyjnym ustaw zmienną środowiskową `SITE_URL` na pełny adres domeny, np.:

```bash
SITE_URL=https://twojadomena.pl npm run build
```

W hostingu (np. Vercel/Netlify) dodaj `SITE_URL` w ustawieniach zmiennych środowiskowych i przebuduj stronę. Bez tej zmiennej canonical i hreflang nie będą emitowane, a sitemap zwróci status 503.

## Treści wymagające uzupełnienia przez właściciela

W kodzie nadal są dane demonstracyjne, których nie należy indeksować jako prawdziwych informacji:
- `src/i18n/ui.ts`: placeholdery w sekcji „O mnie”, statystyki `00+`, opis usług, `hello@example.com`
- `src/data/projects.ts`: przykładowe nazwy projektów i linki `#`
- `src/data/services.ts`: ogólne opisy usług

Uzupełnij je prawdziwymi informacjami (imię/nazwa, doświadczenie, realizacje, adres e-mail, konkretne usługi). Nie dopisuj fikcyjnych danych ani wyników. Po uzupełnieniu warto dodać prawdziwy obrazek Open Graph (1200x630) i jego adres do Layout.astro.

## Sprawdzenie

Po ustawieniu SITE_URL:
1. `npm install`
2. `npm run build`
3. `npm run preview`
4. sprawdź `/robots.txt` i `/sitemap.xml`
5. sprawdź źródło strony pod kątem title, description, canonical, hreflang i JSON-LD.
