import { test, expect } from '@playwright/test';
import { RegistrationModal } from '../helpers/POM/modal/registrationModal';

const validData = {
  name: 'Testname',
  lastName: 'Testlastname',
  email: 'aqa-test@test.com',
  password: 'Qwerty123',
  repeatPassword: 'Qwerty123',
};

const passwordError =
  'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter';

test.describe('Registration', () => {
  let registrationModal;

  test.beforeEach(async ({ page }) => {
    registrationModal = new RegistrationModal(page);
    await registrationModal.open();
  });

  async function checkFieldError(field, value, error) {
    await field.fill(value);
    await field.press('Tab');

    await expect(registrationModal.errorFor(field)).toHaveText(error);
    await expect(field).toHaveClass(/is-invalid/);
  }

  test('Successful registration with valid data', async ({ page, browserName }) => {
    const email = 'aqa-test-' + browserName + Date.now() + '@test.com';

    await registrationModal.fillForm({ ...validData, email: email });
    await registrationModal.registerButton.click();

    await expect(page).toHaveURL('https://qauto.forstudy.space/panel/garage');
    await expect(registrationModal.garageTitle).toBeVisible();
  });

  test('Name: empty', async () => {
    await checkFieldError(registrationModal.nameField, '', 'Name  required');
  });
  test('Name: digits', async () => {
    await checkFieldError(registrationModal.nameField, '123', 'Name is invalid');
  });
  test('Name: cyrillic letters', async () => {
    await checkFieldError(registrationModal.nameField, 'Тест', 'Name is invalid');
  });
  test('Name: 1 character', async () => {
    await checkFieldError(registrationModal.nameField, 'T', 'Name has to be from 2 to 20 characters long');
  });
  test('Name: 21 characters', async () => {
    await checkFieldError(registrationModal.nameField, 'Abcdefghijklmnopqrstu', 'Name has to be from 2 to 20 characters long');
  });

  test('Last name: empty', async () => {
    await checkFieldError(registrationModal.lastNameField, '', 'Last name  required');
  });
  test('Last name: digits', async () => {
    await checkFieldError(registrationModal.lastNameField, '123', 'Last name is invalid');
  });
  test('Last name: cyrillic letters', async () => {
    await checkFieldError(registrationModal.lastNameField, 'Тест', 'Last name is invalid');
  });
  test('Last name: 1 character', async () => {
    await checkFieldError(registrationModal.lastNameField, 'T', 'Last name has to be from 2 to 20 characters long');
  });
  test('Last name: 21 characters', async () => {
    await checkFieldError(registrationModal.lastNameField, 'Abcdefghijklmnopqrstu', 'Last name has to be from 2 to 20 characters long');
  });

  test('Email: empty', async () => {
    await checkFieldError(registrationModal.emailField, '', 'Email required');
  });
  test('Email: without @', async () => {
    await checkFieldError(registrationModal.emailField, 'aqa-test.com', 'Email is incorrect');
  });
  test('Email: without domain', async () => {
    await checkFieldError(registrationModal.emailField, 'aqa-test@', 'Email is incorrect');
  });

  test('Password: empty', async () => {
    await checkFieldError(registrationModal.passwordField, '', 'Password required');
  });
  test('Password: 7 characters', async () => {
    await checkFieldError(registrationModal.passwordField, 'Qwerty1', passwordError);
  });
  test('Password: 16 characters', async () => {
    await checkFieldError(registrationModal.passwordField, 'Qwerty1234567890', passwordError);
  });
  test('Password: without digit', async () => {
    await checkFieldError(registrationModal.passwordField, 'Qwertyuiop', passwordError);
  });
  test('Password: without capital letter', async () => {
    await checkFieldError(registrationModal.passwordField, 'qwerty123', passwordError);
  });
  test('Password: without small letter', async () => {
    await checkFieldError(registrationModal.passwordField, 'QWERTY123', passwordError);
  });

  test('Re-enter password: empty', async () => {
    await checkFieldError(registrationModal.repeatPasswordField, '', 'Re-enter password required');
  });
  test('Re-enter password: does not match', async () => {
    await registrationModal.passwordField.fill('Qwerty123');
    await checkFieldError(registrationModal.repeatPasswordField, 'Qwerty124', 'Passwords do not match');
  });

  test('Register button is disabled when one field is invalid', async () => {
    await registrationModal.fillForm({ ...validData, name: '123' });
    await expect(registrationModal.registerButton).toBeDisabled();
  });
});


