
import { expect } from '@playwright/test';
import { appConfig } from '../config/config.js';

export class LoginPage {

    constructor(page) {
        this.page = page;
        this.inputs = page.locator('input');
        this.loginButton = page.getByRole('button', {
    name: 'Sign In',
    exact: true
});;
    }

    // Open AGOS Login Page
    async open() {
        await this.page.goto(appConfig.loginPath);
        console.log('AGOS Login page opened');
    }

    // Login to AGOS Application
   async login() {

    const { username, password } = appConfig.credentials;

    await this.inputs.nth(0).fill(username);
    await this.inputs.nth(1).fill(password);

    await this.loginButton.click();

    console.log('Sign In button clicked');

    await this.page.waitForTimeout(5000);

    console.log('Current URL:', this.page.url());

    console.log(
        'Page content:',
        await this.page.locator('body').innerText()
    );
}}