import { test as base } from '@playwright/test';
import { Formulaire } from './formulaire';

type fixtures = {
  form: Formulaire;
};
const test = base.extend<fixtures>({
  form: async ({ page }, use) => {
    await use(new Formulaire(page));
  },
});

const expect = base.expect;

export { test, expect };
