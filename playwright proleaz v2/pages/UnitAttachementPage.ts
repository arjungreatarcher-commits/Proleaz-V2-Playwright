import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class UnitAttachmentPage extends BasePage {
  readonly unitAttachementRibbon: Locator;
  readonly unitDropdown: Locator;
  readonly searchInput: Locator;
  readonly nextButton: Locator;
  readonly addUnitButton: Locator;

  readonly consolidatedUnitAttachmentRibbon: Locator;
  readonly numberOfUnits: Locator
  readonly carpetArea: Locator;
  readonly chargeableArea: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.unitAttachementRibbon = page.locator("//a[normalize-space()='Unit Attachment']");
    this.unitDropdown = page.locator('#select2-ddlUnit-container');
    this.searchInput = page.locator("//input[@class='select2-search__field']");
    this.addUnitButton = page.locator('#btnAdd');
    this.nextButton = page.locator('#btnGo');
    //Consolidated Billing Unit Attachment Page
    this.consolidatedUnitAttachmentRibbon = page.locator("//a[normalize-space()='Unit / Location Area']");
    this.numberOfUnits = page.locator('#NoOfUnits0');
    this.carpetArea = page.locator('#CarpetArea0');
    this.chargeableArea = page.locator('#ChargeableArea0');
    this.saveButton= page.locator('#buttonSubmit');

  }
  async navigateToUnitAttachmentPage(): Promise<void> {
    await this.ensureOnPage(this.unitAttachementRibbon, this.unitDropdown);
  }

  async selectUnit(unitName: string): Promise<void> {
    await this.unitDropdown.click();
    await this.searchInput.fill(unitName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(500);
    await this.addUnitButton.click();
    await this.nextButton.click();
  }
  async navigateAndFillConsolidatedUnitAttachmentPage(numberOfUnits: string, carpetArea: string, 
chargeableArea: string): Promise<void> {
   await this.ensureOnPage(this.consolidatedUnitAttachmentRibbon, this.numberOfUnits);
   await this.numberOfUnits.fill(numberOfUnits);
   await this.carpetArea.fill(carpetArea);
   await this.chargeableArea.fill(chargeableArea);
   await this.saveButton.click();
  }
}