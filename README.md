# AICaseWork

WebdriverIO end-to-end tests for the Cases area of theCaseWork (https://app.thecasework.com).

Components tested:

1. Case Search and Filters (`caseSearch.e2e.js`)
2. Create and Edit a Case (`createEditCase.e2e.js`)
3. Case Tasks (`caseTasks.e2e.js`)
4. Case Notes (`caseNotes.e2e.js`)

## Setup

1. Install Node.js.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in your theCaseWork username and password. `.env` is in `.gitignore`, so it never gets committed.

## Running the tests

```
npm test               (all components)
npm run test:search    (Case Search and Filters)
npm run test:cases     (Create and Edit a Case)
npm run test:tasks     (Case Tasks)
npm run test:notes     (Case Notes)
```

Tests that change data create their own cases named `AUTO - Parker - ...` and delete them when they finish.
