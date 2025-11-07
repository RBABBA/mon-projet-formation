import { Page, Locator } from '@playwright/test';

export class Formulaire {

  inputFirstName: Locator;
  inputLastName: Locator;
  inputEmail: Locator;
  radioGenderMale: Locator;
  inputPhone: Locator;
  inputAddress: Locator;
  buttonSubmit: Locator;

  constructor(page: Page) {
    this.inputFirstName = page.locator('#firstName');
    this.inputLastName = page.locator('#lastName');
    this.inputEmail = page.locator('#userEmail');
    this.radioGenderMale = page.locator('label[for="gender-radio-1"]'); // Male
    this.inputPhone = page.locator('#userNumber');
    this.inputAddress = page.locator('#currentAddress');
    this.buttonSubmit = page.locator('#submit');
  }

  
  async fillForm(firstName: string, lastName: string, email: string, phone: string, address: string) {
    await this.inputFirstName.fill(firstName);
    await this.inputLastName.fill(lastName);
    await this.inputEmail.fill(email);
    await this.radioGenderMale.click();
    await this.inputPhone.fill(phone);
    await this.inputAddress.fill(address);
  }

  async submit() {
    await this.buttonSubmit.click();
  }
}
