import { test, expect } from '../fixtures/baseTest.js';
import { appConfig } from '../config/config.js';

test('Create a flight and verify it in the flight list', async ({ page, loginPage, createFlightPage }) => {
  await loginPage.open();
  await loginPage.login();

  await createFlightPage.createFlight();
  await page.getByRole('button', { name: 'Open', exact: true }).click();

  const flightRow = await createFlightPage.searchCreatedFlight();
  await expect(flightRow).toContainText(appConfig.flight.flightNumber);

  // Assign CLC is left as a diagnostic helper until the exact row action
  // accessible name is confirmed in the target QA environment.
  await createFlightPage.assignCLC(flightRow, process.env.CLC_PARTICIPANT);
});
