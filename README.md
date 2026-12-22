# Playwright Web Automation

TypeScript end-to-end tests for the public [Automation Exercise](https://automationexercise.com/) practice store.

## Coverage

- Home page smoke test
- Invalid login and error message validation
- Product search and expected result verification
- Add to cart with quantity and total price validation
- Remove product and verify empty cart

## Architecture

- config/: Environment settings and application routes
- data/: Shared test inputs and expected messages
- pages/: Page objects encapsulating selectors and interactions
- fixtures/: Reusable page-object injection
- utils/: Shared price parsing
- tests/: Business-level assertions

## Run locally

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run typecheck
npx playwright install chromium
npm test
npm run test:headed
npm run test:smoke
npm run report
```

Each test uses a fresh browser context. Optional BASE_URL overrides the demo site. No purchase or real customer account is created.

### Environment configuration

Default URLs are in config/environment.ts. To override them locally, copy .env.example to .env, edit it, and run `npm run test:local`. CI can pass environment variables directly to the process. The .env file is ignored by Git.

## CI and reporting

GitHub Actions installs Chromium and runs the suite on pushes and pull requests. Failure screenshots, traces and HTML reports support debugging. The committed package-lock.json supports reproducible installation with npm ci.

## Limitations

The external practice website may change selectors, display advertisements or become temporarily unavailable. These tests are not intended for production environments.

Author: Elif Dilsiz
