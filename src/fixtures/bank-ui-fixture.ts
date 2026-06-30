import { test as base } from '@playwright/test';
import { BankHomePage } from '../pages/bank-home.page';
import { BankOverviewPage } from '../pages/bank-overview.page';

type BankUIFixtures = {
  bankHomePage: BankHomePage;
  bankOverviewPage: BankOverviewPage;
};

export const test = base.extend<BankUIFixtures>({
  bankHomePage: async ({ page }, use) => {
    await use(new BankHomePage(page));
  },
  bankOverviewPage: async ({ page }, use) => {
    await use(new BankOverviewPage(page));
  },
});

export { expect } from '@playwright/test';
