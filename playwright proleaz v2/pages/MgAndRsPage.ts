import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MgAndRsPage extends BasePage {
    readonly mgAndRsRibbon: Locator;
    readonly term1EditButton: Locator;
    readonly term2EditButton: Locator;
    readonly term3EditButton: Locator;
    readonly rentType: Locator;
    readonly rentTypeOptions: Locator;
    readonly minimuumguratee: Locator;
    readonly chargeType: Locator;
    readonly chargeTypeOptions: Locator;
    readonly rateBasedOn: Locator;
    readonly rateBasedOnOptions: Locator;
    readonly chargedOn: Locator;
    readonly chargedOnOptions: Locator;
    readonly mgEscalationPercentage: Locator;
    readonly mgInvFrequency: Locator;
    readonly mgInvFrequencyOptions: Locator
    readonly updateButton: Locator;
    readonly nextButton: Locator;

    //Security Deposit and Bank Guarantee
    readonly sdOrBgCheckbox: Locator;
    readonly securityDepositDropdown: Locator;
    readonly securityDepositDropdownOptions: Locator

    //Locators for MG and RS input fields
    readonly rsPercentage: Locator;
    readonly rsInvFrequency: Locator;
    readonly rsInvFrequencyOptions: Locator;
    readonly magBasedOnPYCF: Locator;


    constructor(page: Page) {
        super(page);
        this.mgAndRsRibbon = page.locator("//a[normalize-space()='MG & RS' or normalize-space()='MG and RS']");
        this.term1EditButton = page.locator("(//button[@aria-label='Edit'])[1]");
        this.term2EditButton = page.locator("(//button[@aria-label='Edit'])[2]");
        this.term3EditButton = page.locator("(//button[@aria-label='Edit'])[3]");
        this.rentType = page.locator('#select2-selectRentType-container');
        this.rentTypeOptions = page.locator("//ul[@id='select2-selectRentType-results']//li");
        this.minimuumguratee = page.getByPlaceholder('MG Rate');
        this.chargeType = page.locator('#select2-ddlRntMGType-container');
        this.chargeTypeOptions = page.locator("//ul[@id='select2-ddlRntMGType-results']//li");
        this.rateBasedOn = page.locator('#select2-ddlRntTermBase-container');
        this.rateBasedOnOptions = page.locator("//ul[@id='select2-ddlRntTermBase-results']//li");
        this.chargedOn = page.locator('#select2-ddlRntMGChargeOn-container');
        this.chargedOnOptions = page.locator("//ul[@id='select2-ddlRntMGChargeOn-results']//li");
        this.mgEscalationPercentage = page.locator("[name='MGEscalationPercentage']");
        this.mgInvFrequency = page.locator('#select2-ddlMGFrequency-container');
        this.mgInvFrequencyOptions = page.locator("//ul[@id='select2-ddlMGFrequency-results']//li");
        this.updateButton = page.locator("//button[normalize-space()='Update']");
        this.sdOrBgCheckbox = page.locator("//input[@id='SDApp']/following-sibling::ins");
        this.securityDepositDropdown = page.locator('#select2-SecurityDepositTypeId-container');
        this.securityDepositDropdownOptions = page.locator("//ul[@id='select2-SecurityDepositTypeId-results']//li");
        this.nextButton = page.locator("//button[normalize-space()='Next']");

        //Locators for MG and RS input fields
        this.rsPercentage = page.getByPlaceholder('RS%');
        this.rsInvFrequency = page.locator('#select2-ddlRSFrequency-container');
        this.rsInvFrequencyOptions = page.locator("//ul[@id='select2-ddlRSFrequency-results']//li");
        this.magBasedOnPYCF = page.locator('#PYCFApplicable'); /*checkbox for MG based on PYCF*/


    }

    async navigateToMgAndRsPage(): Promise<void> {
        await this.ensureOnPage(this.mgAndRsRibbon, this.term1EditButton);
       
    }

    async updateMgAndRsDetails(rentType: string,
         mgRate: string, chargeType: string, rateBasedOn: string, 
         chargedOn: string,escalationPercentage: string, mgInvFrequency: string
        ): Promise<void> {
           await this.term1EditButton.click();

        await this.dropdown(this.rentType, this.rentTypeOptions, rentType);
        await this.minimuumguratee.fill(mgRate);
        await this.chargeType.click();
        await this.page.keyboard.type(chargeType);
        await this.page.keyboard.press('Enter');
        // await this.dropdown(this.chargeType, this.chargeTypeOptions, chargeType);
        await this.dropdown(this.rateBasedOn, this.rateBasedOnOptions, rateBasedOn);
        if (rentType === 'Per Sq.Mtr') {
            await this.dropdown(this.chargedOn, this.chargedOnOptions, chargedOn);
        }
        await this.mgEscalationPercentage.fill(escalationPercentage);
        await this.dropdown(this.mgInvFrequency, this.mgInvFrequencyOptions, mgInvFrequency);
        await this.updateButton.click();
        await this.term2EditButton.click();
        await this.updateButton.click();
    }
//Security Deposit and Bank Guarantee
    async enableSdOrBg(SDType: string): Promise<void> {
        await this.sdOrBgCheckbox.click();
        await this.dropdown(this.securityDepositDropdown, this.securityDepositDropdownOptions, SDType);
        
    }
    async navigateToNextPage(): Promise<void> {
        await this.nextButton.click();
    }

    

}
    