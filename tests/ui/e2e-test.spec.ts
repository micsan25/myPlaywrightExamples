import { test, expect } from '../../src/fixtures/bank-ui-fixture';
import { AccountTableData } from '../../src/pages/bank-overview.page';

const API_BASE = 'https://parabank.parasoft.com/parabank/services/bank'
// swagger page: https://parabank.parasoft.com/parabank/api-docs/index.html
const CUSTOMER_ID = 12212;
const USERNAME = 'john';
const PASSWORD = 'demo';


test.describe('E2E Test', () => {
    test('API → UI consistency using ParaBank', async ({ page, bankHomePage, bankOverviewPage }) => {
        // Step 1: Navigate to the UI and log in
        await bankHomePage.goto();
        await bankHomePage.isLoaded();
        await bankHomePage.login(USERNAME, PASSWORD);
        
        await bankOverviewPage.accountOverviewVisible();

        // Step 2: Get Account Datsa from the UI
        const uiAccountData: AccountTableData = await bankOverviewPage.getAccountTableData();

        // Step 3: Fetch customer data from API using authenticated browser context
        const fullUrl = `${API_BASE}/customers/${CUSTOMER_ID}/accounts`;
        const response = await page.request.get(fullUrl, {
            headers: {
                'Accept': 'application/json'
            }
        });
        expect(response.ok()).toBeTruthy();
        const apiAccountData = await response.json();        
        

        // Step 4: Compare API and UI data
        const apiAccountNumbers = apiAccountData.map((account: any) => String(account.id));
        const uiAccountNumbers = uiAccountData.accounts.map(account => account.accountNumber);
        console.log('API Account Numbers:', apiAccountNumbers);
        console.log('UI Account Numbers:', uiAccountNumbers);
        expect(uiAccountNumbers).toEqual(apiAccountNumbers);
    });    
});