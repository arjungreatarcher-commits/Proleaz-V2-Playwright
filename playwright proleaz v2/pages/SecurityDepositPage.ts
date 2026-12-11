import{ Locator , Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SecurityDepositPage extends BasePage {
    readonly mgAndRsRibbon: Locator;
    readonly mgAndRsNextButton: Locator;
    readonly chargeType: Locator;
    readonly chargeTypeOptions: Locator;
    readonly sdPercentage: Locator;
    readonly factoringCondition: Locator;
    readonly factoringConditionOptions: Locator;
    readonly termIDs:Locator;
    readonly termIDsOptions: Locator;
    readonly advancePaymentChargeType: Locator;
    readonly advancePaymentChargeTypeOptions: Locator;
    readonly advancePercentage: Locator;
    readonly addButton: Locator;  
    readonly nextButton: Locator;
    readonly extraNextButton: Locator;    
    keyboard: any;

constructor(page: Page) {
    super(page);
    this.mgAndRsRibbon = page.locator("//a[normalize-space()='MG and RS']");
    this.mgAndRsNextButton = page.locator("//button[normalize-space()='Next']");
    this.chargeType = page.locator("#select2-rentType_1-container");
    this.chargeTypeOptions = page.locator("//ul[@id='select2-rentType_1-results']//li");
    this.sdPercentage = page.locator("//input[@id='percentage_1']");
    this.factoringCondition= page.locator('#select2-factoringTermCondition_1-container');
    this.factoringConditionOptions= page.locator("//ul[@id='select2-factoringTermCondition_1-results']//li");
    this.termIDs = page.locator("//ul[@id='select2-factoringTermId_1-container']/parent::span");
    this.termIDsOptions = page.locator("//ul[@id='select2-factoringTermId_1-results']//li");
    this.advancePaymentChargeType = page.locator("//span[@id='select2-APChargeType_1-container']/parent::span");
    this.advancePaymentChargeTypeOptions = page.locator("//ul[@id='select2-APChargeType_1-results']//li");
    this.advancePercentage = page.locator("//input[@id='AdvancePaymentValue_1']");
    this.addButton = page.locator("//button[@id='addRow_1']");
    this.nextButton = page.locator("//button[@id='btnNext']");
    this.extraNextButton = page.locator("//button[@id='btnGo']");
}

async navigateToSecurityPage(): Promise<void> {
    await this.ensureOnPage(this.chargeType, this.chargeType);
    await this.mgAndRsNextButton.click();
}

async fillSecurityDepositDetails(chargeType: string, sdPercent: string, termIDs: string,
    advancePaymentChargeType: string, advancePercentage: string): Promise<void> {

    await this.dropdown(this.chargeType, this.chargeTypeOptions, chargeType);
    await this.sdPercentage.fill(sdPercent);
    await this.page.keyboard.press('Tab');
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('Tab');
    await this.dropdown(this.factoringCondition, this.factoringConditionOptions, 'Applicable On');
   
   

    if (await this.termIDs.isVisible().catch(() => false)) {
        await this.termIDs.scrollIntoViewIfNeeded();
        await this.dropdown(this.termIDs, this.termIDsOptions, termIDs);
    }

    if (await this.advancePaymentChargeType.isVisible().catch(() => false)) {
        await this.dropdown(this.advancePaymentChargeType, this.advancePaymentChargeTypeOptions, advancePaymentChargeType);
    }

    if (await this.advancePercentage.isVisible().catch(() => false)) {
        await this.advancePercentage.fill(advancePercentage);
        await this.page.keyboard.press('Tab');
    }

    await this.addButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.addButton.click();
    await this.nextButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.nextButton.click();
    try {
        await this.extraNextButton.waitFor({ state: 'visible', timeout: 20000 });
        await this.extraNextButton.click();
    } catch {
        // This button is optional and does not appear in every security-deposit flow.
    }
}



}