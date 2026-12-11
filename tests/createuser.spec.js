
import { test, expect } from '../fixtures/baseTest.js';

test('Navigate to User Management and open Create User', async ({ page, loginPage }) => {

    // Login to AGOS
    await loginPage.open();
    await loginPage.login();

    // Click Master Management
    await page.getByText('Master Management', { exact: true }).click();
    console.log('Master Management clicked successfully');

    // Verify User Management tab is visible
    const userManagementTab = page.getByText('User Management', { exact: true });

    await expect(userManagementTab).toBeVisible();
    console.log('User Management tab is visible');

    // Click User Management
    await userManagementTab.click();
    console.log('User Management selected successfully');

    // Verify Create User button is visible
    const createUserButton = page.getByRole('button', {
        name: 'Create User',
        exact: true
    });

    await expect(createUserButton).toBeVisible();
    console.log('Create User button is visible');

    // Click Create User
    await createUserButton.click();
    console.log('Create User button clicked successfully');

    // Verify Create User window is visible
    await expect(
        page.getByText('Create User', { exact: true }).last()
    ).toBeVisible();

    await page.waitForTimeout(2000);

    console.log('Create User window is visible successfully');

// Select CLC Team from Role dropdown
const roleDropdown = page.locator('ng-select[formcontrolname="roles"]');

await expect(roleDropdown).toBeVisible();

await roleDropdown.click();

await page.getByRole('option', { name: 'CLC Team', exact: true }).click();

await expect(roleDropdown).toContainText('CLC Team');

console.log('CLC Team selected successfully');

// Enter First Name
await page.locator('#firstName').fill('Test');
console.log('First Name entered successfully');

// Enter Last Name
await page.locator('#lastName').fill('Automation');
console.log('Last Name entered successfully');

// Verify entered values
await expect(page.locator('#firstName')).toHaveValue('Test');
await expect(page.locator('#lastName')).toHaveValue('Automation');

// Locate Designation dropdown
const designationDropdown = page.locator('ng-select[title="Designation"]');

await expect(designationDropdown).toBeVisible();

// Open dropdown
await designationDropdown.click();

// Select Load Controller
await page.getByText('Load Controller', { exact: true }).click();

// Verify selection
await expect(designationDropdown).toContainText('Load Controller');

console.log('Load Controller designation selected successfully');

// Enter Email
await page.locator('#email').fill('testauto@test.com');
console.log('Email entered successfully');

// Enter Mobile Number
await page.locator('input[formcontrolname="mobileNumber"]').fill('9000000000');
console.log('Mobile number entered successfully');

// Verify Email
await expect(page.locator('#email')).toHaveValue('testauto@test.com');

// Verify Mobile Number
await expect(
    page.locator('input[formcontrolname="mobileNumber"]')
).toHaveValue('9000000000');


// Select All from Assigned Airport dropdown
const airportDropdown = page.locator(
    'ng-select[formcontrolname="assignedAirportName"]'
);

await expect(airportDropdown).toBeVisible();
await airportDropdown.click();

const selectAllCheckbox = page.locator(
    '.select-all-wrapper input[type="checkbox"]'
);

await expect(selectAllCheckbox).toBeVisible();
await selectAllCheckbox.check();

console.log('All airports selected successfully');

// Select Atlas Air from Airlines dropdown
const airlinesDropdown = page.locator(
    'ng-select[formcontrolname="airlines"]'
);

await expect(airlinesDropdown).toBeVisible();
await airlinesDropdown.click();

const atlasAirOption = page.getByRole('option', {
    name: 'Atlas Air',
    exact: true
});

await expect(atlasAirOption).toBeVisible();
await atlasAirOption.click();

console.log('Atlas Air selected successfully');


// Click Create User submit button inside the dialog
const submitButton = page.getByRole('dialog').getByRole('button', {
    name: 'Create User',
    exact: true
});

await expect(submitButton).toBeVisible();
await expect(submitButton).toBeEnabled();

await submitButton.click();

console.log('Create User form submitted successfully');
});
