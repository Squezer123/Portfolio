# Blog – poprawki wizualne i formatowanie treści

## Co zostało zmienione
- Kafelki artykułów mają wyraźniejsze tło, obramowanie, zaokrąglenia, cień i animację po najechaniu.
- Okładki mają subtelny efekt powiększenia.
- Tytuł, data, opis i przycisk czytania są lepiej rozdzielone wizualnie.
- Panel administratora ma bardziej czytelny wygląd.
- Przy polskim i angielskim polu treści dodano pasek formatowania Markdown: pogrubienie, kursywa, H2, H3, lista, cytat, link i separator.
- Artykuły mają dopracowaną typografię nagłówków, list, cytatów i wyróżnień.
- `sanitize-html` przypięto do wersji `2.17.5`, aby uniknąć błędu ESM z `htmlparser2` występującego na wdrożeniu.

## Instalacja i wdrożenie
W folderze projektu uruchom:

```bash
npm install
npm run build
```

Następnie zatwierdź i wypchnij zmiany do GitHuba:

```bash
git add -A
git commit -m "Improve blog cards and editor formatting"
git push
```

Vercel powinien automatycznie rozpocząć nowy deployment. Plik `package-lock.json` zostanie wygenerowany przez `npm install` na podstawie przypiętej wersji `sanitize-html`.
