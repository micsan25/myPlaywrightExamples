import { Page, Locator, expect } from '@playwright/test';

export type AccountRowData = {
    accountNumber: string;
    balance: string;
    availableAmount: string;
};

export type AccountTableData = {
    accounts: AccountRowData[];
    total: {
        label: string;
        balance: string;
    } | null;
};

class BankOverviewPage {
    readonly accountTable: Locator;
    readonly accountTableBodyRows: Locator;
    readonly accountRows: Locator;
    readonly overviewHeader: Locator;

    constructor(private page: Page) {
        this.accountTable = page.locator('#accountTable');
        this.accountTableBodyRows = this.accountTable.locator('tbody tr');
        this.accountRows = this.accountTable.locator('tbody tr:has(a)');
        this.overviewHeader = page.locator('h1', { hasText: 'Accounts Overview' });
    }

    async getAccountTableData(): Promise<AccountTableData> {
        await expect(this.accountTable).toBeVisible();
        await expect(this.accountRows.first()).toBeVisible();

        const rows = await this.accountTableBodyRows.all();
        const data: AccountTableData = {
            accounts: [],
            total: null,
        };

        for (const row of rows) {
            const cells = row.locator('td');
            const accountLink = cells.nth(0).locator('a');

            if (await accountLink.count()) {
                data.accounts.push({
                    accountNumber: (await accountLink.textContent())?.trim() ?? '',
                    balance: ((await cells.nth(1).textContent()) ?? '').trim(),
                    availableAmount: ((await cells.nth(2).textContent()) ?? '').trim(),
                });
                continue;
            }

            data.total = {
                label: ((await cells.nth(0).textContent()) ?? '').replace(/\s+/g, ' ').trim(),
                balance: ((await cells.nth(1).textContent()) ?? '').replace(/\s+/g, ' ').trim(),
            };
        }

        return data;
    }

    async accountOverviewVisible() {
        const loginErrorHeader = this.page.locator('h1', { hasText: 'Error!' });
        const reachedOverview = await this.page
            .waitForURL(/\/overview\.htm(?:;.*)?$/, { timeout: 10000 })
            .then(() => true)
            .catch(() => false);

        if (!reachedOverview) {
            const hasLoginError = await loginErrorHeader.isVisible().catch(() => false);
            if (hasLoginError) {
                const errorMessage = (await this.page.locator('#rightPanel p.error').textContent())?.trim() ?? 'Unknown login error';
                throw new Error(`Did not reach Accounts Overview after login: ${errorMessage}`);
            }

            throw new Error(`Did not reach Accounts Overview after login. Current URL: ${this.page.url()}`);
        }

        await expect(this.overviewHeader).toBeVisible();
        await expect(this.accountTable).toBeVisible();
    }
}

export { BankOverviewPage };
export default BankOverviewPage;