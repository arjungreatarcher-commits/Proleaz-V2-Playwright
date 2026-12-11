import { test, expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class CAMPage extends BasePage {
    readonly camRibbon: Locator;
    readonly editButton: Locator;
    readonly editButtons: Locator;
    readonly nextButton: Locator;
    readonly popupOkButton: Locator;

    constructor(page: Page) {
        super(page);
        this.camRibbon = page.locator("//a[normalize-space()='CAM']");
        this.editButton=page.locator("//button[@id='btnEdit_1']");
        this.editButtons = page.locator("//button[@aria-label='Edit' and contains(@id,'btnEdit_')]");
        this.nextButton = page.locator('#btnSave');
        this.popupOkButton = page.locator("(//button[normalize-space()='OK'])[2]");
    }

    async navigateToCAMPage(): Promise<void> {
        await this.ensureOnPage(this.camRibbon,this.editButton);
    }
    async fillCamterms(termNum: number, camType: string, Percentage: string): Promise<void> {
        for (let term = 1; term <= termNum; term++) {
            const editButton = this.page.locator(`//button[@id='btnEdit_${term}']`);
            await editButton.click();

            const camTypeLocator = this.page.locator(`//span[@id='select2-comTermType_${term}-container']`);
            await this.dropdownhandling(camTypeLocator, camType);

            const percentageLocator = this.page.locator(`//input[@id='txtPerc_${term}']`);
            await percentageLocator.clear();
            await percentageLocator.fill(Percentage);

            const addButtonLocator = this.page.locator(`//button[@id='btnAdd_${term}']`);
            await addButtonLocator.click();
        }
        await this.popupOkButton.click();
        await this.nextButton.click();
    }
    
}