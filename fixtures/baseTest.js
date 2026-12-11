
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { CreateFlightPage } from '../pages/CreateFlightPage.js';
import { ChatPage } from '../pages/ChatPage.js';

export const test = base.extend({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    createFlightPage: async ({ page }, use) => {
        await use(new CreateFlightPage(page));
    },

    chatPage: async ({ page }, use) => {
        await use(new ChatPage(page));
    }

});

export { expect };
