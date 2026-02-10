# LoopQA Playwright Assignment

Data-driven Playwright tests (JavaScript) for the demo app using Page Object Model.

## Setup

```bash
npm install
npx playwright install
```

## Run tests

```bash
npm test
```

Optional:

```bash
npm run test:headed
npm run test:ui
```

## Structure
```
.
├─ playwright.config.js
├─ package.json
├─ tests/
│  ├─ data/
│  │  └─ cases.json
│  ├─ pages/
│  │  ├─ LoginPage.js
│  │  └─ BoardPage.js
│  └─ board.spec.js
```

## Walkthrough Notes (for video)
- Data-driven tests are loaded from `tests/data/cases.json`.
- One loop generates one Playwright test per scenario.
- Page Objects live in `tests/pages/LoginPage.js` and `tests/pages/BoardPage.js`.
- Run headed mode with `npm run test:headed` to show the UI.

## Notes
- Test cases are defined in `tests/data/cases.json`.
- Login and board interactions are centralized in Page Objects.
