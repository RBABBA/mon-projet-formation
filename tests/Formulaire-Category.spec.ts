import { test, expect } from '@playwright/test';
import testdata from '../dataset/category.json' assert {type: 'json'} 

 test('test avec un env variabilisé', async ({page})  => {
  await page.goto(process.env.URL!);
  await page.locator('#firstName').fill(testdata.fishes.Angelfish);
  await page.locator('#lastName').fill(testdata.fishes.Tiger_Shark);
  await page.locator('#userEmail').fill(testdata.fishes.Koi);
  await page.locator('label[for="gender-radio-1"]').click();
  await page.locator('#userNumber').fill('0612345678');
  await page.locator('#subjectsInput').fill('Maths');
  await page.keyboard.press('Enter');
  await page.locator('label[for="hobbies-checkbox-1"]').click();
  await page.locator('#currentAddress').fill('123 Rue Exemple, Paris');
  await page.locator('#submit').click();
await expect(page.locator('#example-modal-sizes-title-lg')).toContainText('Thanks for submitting the form');
 
})