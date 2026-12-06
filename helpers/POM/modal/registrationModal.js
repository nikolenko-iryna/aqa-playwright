import { Root } from '../root';

export class RegistrationModal extends Root {
  constructor(page) {
    super(page);
  }

  get signUpButton() {
    return this.getElement('.hero-descriptor_btn');
  }

  get nameField() {
    return this.getElement('#signupName');
  }

  get lastNameField() {
    return this.getElement('#signupLastName');
  }

  get emailField() {
    return this.getElement('#signupEmail');
  }

  get passwordField() {
    return this.getElement('#signupPassword');
  }

  get repeatPasswordField() {
    return this.getElement('#signupRepeatPassword');
  }

  get registerButton() {
    return this.getElement('app-signup-modal .modal-footer .btn-primary');
  }

  get garageTitle() {
    return this.getElement('h1').filter({ hasText: 'Garage' });
  }

  errorFor(field) {
    return this.getElement('.form-group').filter({ has: field }).locator('.invalid-feedback');
  }

  async open() {
    await this.page.goto('/');
    await this.signUpButton.click();
  }

  async fillForm(data) {
    await this.nameField.fill(data.name);
    await this.lastNameField.fill(data.lastName);
    await this.emailField.fill(data.email);
    await this.passwordField.fill(data.password);
    await this.repeatPasswordField.fill(data.repeatPassword);
    await this.repeatPasswordField.press('Tab');
  }

  async fillField(field, value) {
    await field.fill(value);
    await field.press('Tab');
  }

  async register(data) {
    await this.fillForm(data);
    await this.registerButton.click();
  }
}
