import { test, expect } from '@playwright/test';
import { Formulaire } from '../POM/formulaire';

test .beforeEach(async ({ page }) => {
  const formulaire = new Formulaire(page);

  await page.goto(process.env.URL!);
  await formulaire.fillForm('RAOUAA', 'BABBA', 'raouaa.babba@example.com', '0612345678', '123 Rue Exemple, Paris');
  await formulaire.submit();

  await expect(page.locator('.modal-content')).toBeVisible();
});
