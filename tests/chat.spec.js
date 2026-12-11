import { test, expect } from '../fixtures/baseTest.js';

test('Open a flight chat, send a message and add a participant', async ({ page, loginPage, chatPage }) => {
  await loginPage.open();
  await loginPage.login();

  const chatTab = await chatPage.openFrom(page);
  await chatPage.openGroup();
  await chatPage.sendMessage();

  await expect(chatTab.getByText('Hello', { exact: true }).last()).toBeVisible();
  await chatPage.addParticipant();
});
