import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Remplir le formulaire DemoQA avec Faker', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  // Génération des données Faker
  const randomFirstName = `test_${faker.person.firstName()}`;
  const randomLastName = faker.person.lastName();
  const randomEmail = faker.internet.email();
  const randomPhone = faker.phone.number();
 const randomAddress = faker.location.streetAddress();

  // Remplissage du formulaire
  await page.locator('#firstName').fill(randomFirstName);
  await page.locator('#lastName').fill(randomLastName);
  await page.locator('#userEmail').fill(randomEmail);
  await page.locator('label[for="gender-radio-1"]').click();
  await page.locator('#userNumber').fill(randomPhone);
  await page.locator('#currentAddress').fill(randomAddress);

  // Soumission
  await page.locator('#submit').click();

  // Vérification
  await expect(page.locator('.modal-content')).toBeVisible();

  console.log(`Formulaire rempli avec : ${randomFirstName} ${randomLastName}, ${randomEmail}, ${randomPhone}, ${randomAddress}`);
});