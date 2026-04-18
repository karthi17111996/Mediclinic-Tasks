This folder holds custom fixtures for Playwright Test.

- `auth.fixture.js` exports a `test` with a `loggedInPage` fixture that performs a basic login and yields a logged-in `page`.

Usage in tests:

const { test, expect } = require('../fixtures/auth.fixture');

test('uses loggedInPage', async ({ loggedInPage }) => {
  // `loggedInPage` is a Playwright Page already logged in
  await test.expect(loggedInPage).toHaveURL('/dashboard');
});
