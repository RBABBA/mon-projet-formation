import { test, expect } from '@playwright/test';

 test('test avec un env variabilisé', async ({page})  => {
  await page.goto(process.env.URL!);

  // Prénom et Nom
  await page.locator('#firstName').fill(process.env.FIRSTNAME!);
  await page.locator('#lastName').fill(process.env.LASTNAME!);

  // Email
  await page.locator('#userEmail').fill(process.env.EMAIL!);

  // Genre (Male)
  await page.locator('label[for="gender-radio-1"]').click();

  // Numéro de téléphone
  await page.locator('#userNumber').fill('0612345678');

  // Matière
  await page.locator('#subjectsInput').fill('Maths');
  await page.keyboard.press('Enter');

  // Hobby 
  await page.locator('label[for="hobbies-checkbox-1"]').click();

  // Adresse
  await page.locator('#currentAddress').fill('123 Rue Exemple, Paris');


  await page.locator('#submit').click();

  // Vérifier la modal
  await expect(page.locator('.modal-content')).toBeVisible();
})