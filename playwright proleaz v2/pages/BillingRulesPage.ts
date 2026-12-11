import{Locator,Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class BillingRulesPage extends BasePage {
    readonly billingRulesRibbon: Locator;
    readonly leaseType: Locator;
    readonly leaseTypeOptions: Locator;
    readonly nextButton: Locator;
    readonly continueButton: Locator;
    readonly leaseIdString: Locator;
    readonly dashboardSearchInput: Locator;

    constructor(page: Page) {
        super(page);
   this.billingRulesRibbon= page.locator("//a[normalize-space()='Billing Rules']");
this.leaseType= page.locator("#select2-ddlInvoiceKey-container");
this.leaseTypeOptions= page.locator("//ul[@id='select2-ddlInvoiceKey-results']//li");
this.nextButton = page.locator("//button[@id='btnSave']")
this.continueButton=page.locator("//button[normalize-space()='Continue']");
this.leaseIdString= page.locator(".lease_acc_details");
this.dashboardSearchInput = page.locator('input[type="search"], .dataTables_filter input').first();
}

async navigateToBillingRulesPage(): Promise<void> {
    await this.ensureOnPage(this.billingRulesRibbon, this.leaseType);
}
async fillBillingRulesDetails(leaseType: string): Promise<void> {
    await this.dropdownhandling(this.leaseType, leaseType);
   

}
async finishBillingRulesDetails(): Promise<void> {
     await this.nextButton.click();
    await this.page.waitForTimeout(1000); // Wait for 2 seconds to observe the filled form
    await this.continueButton.click();
    await this.page.waitForTimeout(3000); // Wait for 2 seconds to observe the filled form
    }

    async finishBillingRulesAndWaitForDashboard(): Promise<void> {
        await this.nextButton.click();

        const nextStep = await Promise.race([
            this.continueButton
                .waitFor({ state: 'visible', timeout: 30000 })
                .then(() => 'continue'),
            this.dashboardSearchInput
                .waitFor({ state: 'visible', timeout: 30000 })
                .then(() => 'dashboard'),
        ]);

        if (nextStep === 'continue') {
            await this.continueButton.click();
            await this.dashboardSearchInput.waitFor({ state: 'visible', timeout: 30000 });
        }
    }

    async getLeaseId(): Promise<string> {
        let leaseAccDetails = await this.leaseIdString.textContent();
       let leaseAccDetailsArray = leaseAccDetails?.split('|')
        return leaseAccDetailsArray?.[0] || '';
    }
}