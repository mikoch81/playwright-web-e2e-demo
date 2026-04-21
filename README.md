# Playwright Web E2E Reliability Pack

Portfolio demo pokazujace, jak szybko zbudowac nowoczesny pakiet regresji dla aplikacji webowej i podlaczyc go do CI bez zaleznosci od zewnetrznych systemow.

## Co dostaje klient

- krytyczne scenariusze E2E dla najwazniejszej sciezki uzytkownika,
- czytelny raport wykonania i artefakty po bledach,
- gotowosc do uruchamiania lokalnie oraz w GitHub Actions,
- baze pod dalsza rozbudowe o API, mobile i quality gates.

## Co pokazuje to repo

- niepoprawne logowanie jako scenariusz negatywny,
- poprawne logowanie, dodanie produktu i finalizacje platnosci,
- walidacje reguly biznesowej blokujacej platnosc przy pustym koszyku.

## Stack

- Playwright
- TypeScript
- GitHub Actions

## Uruchomienie lokalne

Standardowo:

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Raport HTML:

```bash
npm run report
```

Jesli system nie ma Node.js lub npm, uzyj lokalnego bootstrapu:

```bash
chmod +x scripts/bootstrap-local-node.sh
./scripts/bootstrap-local-node.sh
```

## Dlaczego to jest wartosciowe portfolio

Ten projekt mozna prezentowac jako "Critical User Journeys Pack" dla zespolow, ktore chca:

- skrocic manualna regresje,
- szybciej lapac bledy po zmianach UI,
- miec powtarzalny smoke pack uruchamiany w pipeline.

## Struktura

- `app/index.html` - lokalna aplikacja demo z danymi syntetycznymi,
- `tests/e2e.spec.ts` - scenariusze E2E,
- `playwright.config.ts` - konfiguracja testow i lokalnego serwera,
- `.github/workflows/playwright.yml` - workflow CI,
- `scripts/bootstrap-local-node.sh` - uruchomienie bez systemowego Node.

## Bezpieczenstwo i etyka

Repo uruchamia testy wylacznie na lokalnej aplikacji demo. Nie jest przeznaczone do testowania systemow zewnetrznych bez formalnej zgody.
