
import { expect } from '@playwright/test';
import { appConfig } from '../config/config.js';

export class ChatPage {
  constructor(page) {
    this.page = page;
    this.messageBox = page.getByPlaceholder('Message...');
  }

  async openFrom(parentPage) {
    const [popup] = await Promise.all([
      parentPage.waitForEvent('popup'),
      parentPage.getByText('Chat', { exact: true }).click()
    ]);

    this.page = popup;

    await popup.waitForLoadState('domcontentloaded');

    // Important: Reinitialize the locator on the popup page.
    this.messageBox = popup.getByPlaceholder('Message...');

    console.log('Chat window opened successfully');

    return popup;
  }

  async openGroup() {
    const group = appConfig.chat.group;

    await this.page.getByText(group, { exact: true }).first().click();

    await expect(this.messageBox).toBeVisible({
      timeout: 20000
    });

    console.log('Group conversation opened successfully');

    await expect(
      this.page.getByRole('heading', { name: group })
    ).toBeVisible();
  }

  async sendMessage(message = appConfig.chat.message) {
    await expect(this.messageBox).toBeVisible();

    await this.messageBox.fill(message);
    await this.messageBox.press('Enter');

    console.log('Chat message sent successfully');
  }

  async addParticipant(name = appConfig.chat.participant) {
    await this.page.getByRole('button', {
      name: 'Participants'
    }).click();

    console.log('Participants tab opened successfully');

    await this.page.getByRole('button', {
      name: 'Add participant'
    }).click();

    const search = this.page.getByPlaceholder('Search by name');

    await search.fill(name);

    const result = this.page.getByText(name, {
      exact: true
    }).last();

    await expect(result).toBeVisible({
      timeout: 15000
    });

    await result.click();

    const addButton = this.page.getByRole('button', {
      name: /^Add(?:\s*\(\d+\))?$/
    });

    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();

    await addButton.click();

    console.log('Participant added successfully');
  }
}
