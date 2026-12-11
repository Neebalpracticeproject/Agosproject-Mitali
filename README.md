# AGOS Playwright Automation Framework

This project separates the AGOS Create Flight and Chat workflows into page objects, fixtures, tests, configuration and utilities.

## Folder structure

```text
Agos-Playwright-Framework/
├── config/
│   └── config.js
├── fixtures/
│   └── baseTest.js
├── pages/
│   ├── ChatPage.js
│   ├── CreateFlightPage.js
│   └── LoginPage.js
├── tests/
│   ├── chat.spec.js
│   └── create-flight.spec.js
├── utils/
│   └── env.js
├── playwright-report/   # generated after a test run
├── test-results/        # generated after a test run
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md
```

`node_modules/`, `playwright-report/`, and `test-results/` are generated locally. They are intentionally not bundled or committed to Git.

## Setup

1. Extract the ZIP and open the project folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   npx playwright install chromium
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and set your QA username and password. Do not commit `.env`.

## Run tests

```bash
# Both tests
npm test

# Run with a visible browser
npm run test:headed

# Only Create Flight
npm run test:create-flight

# Only Chat
npm run test:chat

# Open the HTML report after a run
npm run report
```

## Framework responsibilities

- `config/`: application URL and test data from environment variables.
- `fixtures/`: shared Playwright fixtures and page-object initialization.
- `pages/`: page objects containing application actions and locators.
- `tests/`: test scenarios only.
- `utils/`: shared setup utilities such as dotenv loading.
- `playwright-report/`: generated HTML report.
- `test-results/`: traces, screenshots, videos and run artifacts.
- `node_modules/`: installed npm dependencies.

## Notes about the supplied scripts

- Credentials are read from `.env`; the supplied password is not embedded in source code.
- Create Flight creates `FLIGHT_NUMBER` and searches for that same number. This fixes the mismatch between `90009` and `50002` in the supplied script.
- The Assign CLC control did not have a stable accessible name in the supplied code. The framework logs the row action buttons so the correct selector can be confirmed from the QA page before automating the selection.
- The Chat script had an undefined `addButton`, repeated participant steps, and inconsistent participant labels (`Trushank Kadu` / `Test Test`). This framework uses one configured participant name and locates the Add button by accessible name. Adjust the selector if the QA application uses a different label.
- The date/time input indexes and ng-select structure are retained from the supplied working flow; these may need updating if the UI changes.
- Prefer stable accessible labels and test IDs over positional selectors when the application supports them.
