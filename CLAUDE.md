# CLAUDE.md

Guidance for Claude when working in this project.

## What this project is

WebdriverIO (v10, Mocha, plain JavaScript) end-to-end tests for the Cases area of theCaseWork (https://app.thecasework.com). It is a class project at Mountainland Technical College (MTECH) and a portfolio piece, so the code has to be clean and easy to explain.

The test plan is the "theCaseWork – Cases Test Plan" doc. It covers 4 components with 5 test cases each. Every test case is a Jira issue in the MTECH QA project, and each `it()` name starts with its Jira key:

| Component | Spec file | Page object | Jira test cases |
|---|---|---|---|
| Case Search and Filters | `test/specs/caseSearch.e2e.js` | `cases.js` | MTQA-6703, 6704, 6705, 6779, 6780 |
| Create and Edit a Case | `test/specs/createEditCase.e2e.js` | `caseInfo.js` | MTQA-6706, 6707, 6708, 6781, 6782 |
| Case Tasks | `test/specs/caseTasks.e2e.js` | `tasks.js` | MTQA-6709, 6710, 6711, 6783, 6784 |
| Case Notes | `test/specs/caseNotes.e2e.js` | `notes.js` | MTQA-6712, 6713, 6714, 6785, 6786 |

When a test case is added, add it to Jira, the test plan and the spec file, all with the same title.

`login.js` logs in, and `page.js` is the base class every page object extends.

## Assignment rules (must always be followed)

- Every step of each selected test case is automated.
- Use the Page Object Model: selectors and page actions go in `test/pageobjects/`, assertions go in `test/specs/`.
- No `browser.pause()`. Wait for elements or conditions instead (`waitForDisplayed`, `waitForEnabled`, `browser.waitUntil`).
- No dead code, commented-out code or unused imports.
- No hard-coded credentials or sensitive info. The username and password come from `.env` (`CASEWORK_USERNAME`, `CASEWORK_PASSWORD`), which is in `.gitignore`. `.env.example` shows the keys.
- Page object file names do not use the word "page" (the instructor's rule): `cases.js`, not `cases.page.js`. The base class file `page.js` is the one exception.
- No WebdriverIO sample names (no `example.e2e.js`, no "My Login application").
- Keep a `.gitignore` and commit after each component (at least 4 commits).

## Code style

The author is a beginner, so keep code beginner level:

- One small step per line.
- Plain `for` loops and `if` statements.
- Clear variable names.
- No shortcuts like `.map`, `.filter`, `.split`, spread (`...`) or chained calls. Store a value in a variable, then use it on the next line.
- Longer or repeated code is fine if it is easier to read.

## Test data

- The account is the shared class account "MTECH QA - Scale". Other students change data in it.
- Tests that change data create their own cases with `makeUniqueName()`, which gives names like `AUTO - Parker - <label> <timestamp>`. They only touch those cases and delete them in an `after` hook.
- Don't depend on exact row counts or on cases the test didn't create.

## Selectors

- Prefer `data-testid` when the app has one (login uses `login-username`, `login-password`, `login-submit`).
- Otherwise use placeholders (`input[placeholder="Search Cases..."]`), button text (`button=Create Case`), ARIA labels (`aria/Select Client`) or roles (`[role="tab"]`).
- Avoid generated class names like `fui-Button r1f29ykk`.

## Running

```
npm test
npm run test:search
npm run test:cases
npm run test:tasks
npm run test:notes
```
