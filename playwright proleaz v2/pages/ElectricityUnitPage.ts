import { test, expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class ElectricityUnitPage extends BasePage {
    readonly ucRibbon: Locator;
    readonly electricityUnitcheckbox: Locator;
    readonly ucNextButton: Locator
    readonly electricityTermsButton: Locator;
    readonly popupOkButton: Locator;
    readonly nextButton: Locator;
    readonly nextButton2: Locator;
    

    constructor(page: Page) {
        super(page);
        this.ucRibbon = page.locator("//a[normalize-space()='Utility Charge']");
        this.electricityUnitcheckbox = page.locator('#ckbAdchargeid_1');
        this.ucNextButton = page.locator('#btnAddCharge');
        this.electricityTermsButton = page.locator("//a[normalize-space()='Electricity Unit']");
        this.popupOkButton= page.locator("(//button[normalize-space()='OK'])[2]");
        this.nextButton = page.locator('#nextButton');
        this.nextButton2 = page.locator('#nextBtn');
      
    }

    async navigateToElectricityUnitPage(): Promise<void> {
        await this.ensureOnPage(this.ucRibbon,this.ucNextButton);
    }

    async selectElectricityUnit(termNum: number, chargeType: string, Percentage: string): Promise<void> {
        if (!(await this.electricityUnitcheckbox.isChecked())) {
            await this.electricityUnitcheckbox.check();
        }

        await this.ucNextButton.click();
        await this.electricityTermsButton.click();

         for (let term = 1; term <= termNum; term++) {
            const editButton = this.page.locator(`//button[@id='btnEdit_${term}']`);
            await editButton.click();

            const chargeTypeLocator = this.page.locator(`//span[@id='select2-ddlChargeType_${term}-container']`);
            await this.dropdownhandling(chargeTypeLocator, chargeType);

            const percentageLocator = this.page.locator(`//input[@id='txtPerc_${term}']`);
            await percentageLocator.clear();
            await percentageLocator.fill(Percentage);

            const addButtonLocator = this.page.locator(`//button[@id='btnAdd_${term}']`);
            await addButtonLocator.click();
        }
        await this.popupOkButton.click();
        await this.nextButton.click();
        await this.nextButton2.click();
    }

    
    
}