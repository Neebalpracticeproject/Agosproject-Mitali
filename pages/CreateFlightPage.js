import { expect } from '@playwright/test';
import { appConfig } from '../config/config.js';

export class CreateFlightPage {
  constructor(page) {
    this.page = page;
    this.dialog = page.getByRole('dialog');
  }

  async createFlight() {
    const f = appConfig.flight;
    await this.page.getByRole('button', { name: 'Create Flight', exact: true }).click();

    // Select Airline
const airlineDropdown = this.page.getByPlaceholder('Select an airline');

await airlineDropdown.click();

await this.page.getByRole('option', {
    name: f.airline,
    exact: true
}).click();

console.log('Airline selected successfully');

    const aircraft = this.dialog.locator('ng-select')
      .filter({ hasText: 'Enter registration' }).getByRole('combobox');
    await aircraft.fill(f.aircraftRegistration);
    await this.page.getByLabel('Options List')
      .getByText(f.aircraftRegistration, { exact: true }).click();

    await this.dialog.getByRole('textbox', { name: 'Flight Number' }).fill(f.flightNumber);

    const stations = this.dialog.locator('ng-select').filter({ hasText: 'Enter station' });
    const departure = stations.first().locator('input[role="combobox"]');
    await departure.fill(f.departureStation);
    await this.page.getByText(f.departureStation, { exact: true }).last().click();

    const arrival = stations.last().locator('input[role="combobox"]');
    await arrival.fill(f.arrivalStation);
    await this.page.getByText(f.arrivalStation, { exact: true }).last().click();

    const dateTimeInputs = this.dialog.locator('input');
    await dateTimeInputs.nth(6).fill(f.departureDate);
    await dateTimeInputs.nth(7).fill(f.departureTime);
    await dateTimeInputs.nth(8).fill(f.arrivalDate);
    await dateTimeInputs.nth(9).fill(f.arrivalTime);

    await this.dialog.getByRole('button', { name: 'Create Flight', exact: true }).click();

    const confirmation = this.page.getByRole('dialog')
      .filter({ hasText: 'Are you sure you want to create this flight?' });
    await expect(confirmation).toBeVisible();
    await confirmation.getByRole('button', { name: 'Create', exact: true }).click();
  }

  async searchCreatedFlight() {
    const search = this.page.getByRole('textbox', { name: 'Search' });
    await search.fill(appConfig.flight.flightNumber);
    const row = this.page.locator('tr').filter({ hasText: appConfig.flight.flightNumber });
    await expect(row).toBeVisible({ timeout: 20000 });
    return row;
  }

  async assignCLC(row, participantText) {
    // Confirm the correct action button in your QA UI before enabling this helper.
    // The supplied recording identified a row action, but did not establish a stable
    // accessible name or selector for the Assign CLC control.
    const buttons = row.locator('button');
    const count = await buttons.count();
    console.log(`Flight row contains ${count} action buttons. Inspect title/aria-label to identify Assign CLC.`);
    for (let i = 0; i < count; i++) {
      console.log(i, await buttons.nth(i).getAttribute('title'),
        await buttons.nth(i).getAttribute('aria-label'));
    }
    if (participantText) {
      console.log(`Configured CLC participant: ${participantText}`);
    }
  }
}
