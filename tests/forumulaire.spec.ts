import { test, expect } from '@playwright/test';

 test .beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  // Prénom et Nom
  await page.locator('#firstName').fill('Raouaa');
  await page.locator('#lastName').fill('babba');

  // Email
  await page.locator('#userEmail').fill('raouaa.babba@example.com');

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