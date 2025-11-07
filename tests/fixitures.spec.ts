import { test, expect } from '../POM/fixitures';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
});

test('formulaire avec fixture', async ({ form }) => {
  await form.fillForm('RAOUAA', 'BABBA', 'raouaa.babba@example.com', '0612345678', '123 Rue Exemple, Paris');
  await form.submit();
});
