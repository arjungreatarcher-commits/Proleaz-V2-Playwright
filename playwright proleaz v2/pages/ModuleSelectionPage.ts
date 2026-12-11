import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ModuleSelectionPage extends BasePage {
  readonly moduleSelectionRibbon: Locator;
  readonly mgAndRsCheckbox: Locator;
  readonly camCheckBox: Locator;
  readonly utilityChargesCheckbox: Locator;
  readonly nextButton: Locator;
  //master lease
  readonly masterLease: Locator;
  readonly consolidatedBilling: Locator;
  readonly locationwiseBilling: Locator;
  readonly locationTerms: Locator;

  constructor(page: Page) {
    super(page);
    this.moduleSelectionRibbon= page.locator("//a[normalize-space()='Module Selection']");
    this.mgAndRsCheckbox = page.locator("//input[@id='MGApp']/following-sibling::ins");
    this.camCheckBox = page.locator("//input[@id='CAMApp']/following-sibling::ins");
    this.utilityChargesCheckbox = page.locator("//input[@id='UCApp']/following-sibling::ins");
    this.nextButton = page.locator('#buttonSubmit');

    //master Lease
    this.masterLease = page.locator("//input[@id='IsMasterLease']/following-sibling::ins");
    this.consolidatedBilling = page.locator("//label[normalize-space()='Consolidated Billing']");
    this.locationwiseBilling = page.locator("//label[normalize-space()='Location-Wise Billing']");
    this.locationTerms = page.locator("//label[normalize-space()='Use Location Terms']");
  }
  async navigateToModuleSelectionPage(): Promise<void> {
    await this.ensureOnPage(this.moduleSelectionRibbon, this.mgAndRsCheckbox);
}
async enableMasterLease(masterLeaseType: string): Promise<void> {
 
  switch (masterLeaseType.toLowerCase()) {
    case 'consolidated billing':
      await this.masterLease.click();
      await this.consolidatedBilling.click();
      break;
    case 'location-wise billing':
      await this.masterLease.click();
      await this.locationwiseBilling.click();
       await this.locationTerms.click();
      break;
    case 'use Location terms':
      await this.masterLease.click();
      await this.locationTerms.click();
      break;
    default:
      throw new Error(`Invalid master lease type: ${masterLeaseType}`);
  }  
    
  }


  async enableMgAndRsCamUcTransactions(): Promise<void> {
    await this.mgAndRsCheckbox.click();
    await this.camCheckBox.click();
    await this.utilityChargesCheckbox.click();
    await this.nextButton.click();
  }
}

export class LeaseDashboardPage extends ModuleSelectionPage {}
