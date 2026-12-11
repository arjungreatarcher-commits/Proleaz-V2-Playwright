import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CommercialDatesPage extends BasePage {
  readonly commercialDatesRibbon: Locator;
  readonly possessionDate: Locator;
  readonly tenureStartDateSimpleLease: Locator;
  readonly fitOutDays: Locator;
  readonly totalTenure: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly selectLeaseTemplate: Locator;
  readonly leaseTemplateOptions: Locator;
  readonly authorizedSignatory: Locator;
  readonly authorizedSignatoryOptions: Locator;
  readonly cclLoYes: Locator;
  readonly cclLoNo: Locator;
  readonly cclTemplate: Locator;
  readonly cclTemplateOptions: Locator;
  readonly nextButton: Locator;
  //Master Lease
  readonly masterTenureYears: Locator;
  readonly masterTenureStartDate: Locator;
  //CCL Multiplle Location
  readonly preloadUnit: Locator;
  readonly unitSearchField: Locator;
  readonly unitSearchOptions: Locator;
  readonly totalUnitSize: Locator;  

  constructor(page: Page) {
    super(page);
    this.commercialDatesRibbon= page.locator("//a[normalize-space()='Commercial Dates']");
    this.possessionDate = page.locator('#ActualPossession, [name="ActualPossession"]');
    this.tenureStartDateSimpleLease = page.locator('#ETDate');
    this.fitOutDays = page.locator('#Fitout_Period, [name="Fitout_Period"]');
    this.totalTenure = page.locator('#TenureYear, [name="TenureYear"]');
    this.startDateInput = page.locator('#startDate');
    this.endDateInput = page.locator('#endDate');
    this.selectLeaseTemplate = page.locator("[id='select2-selectLeaseDocumentTemplate-container']");
    this.leaseTemplateOptions = page.locator("//ul[@id='select2-selectLeaseDocumentTemplate-results']//li");
    

    this.authorizedSignatory = page.locator('#authorizedSignatoryId + span .select2-selection--multiple');
    this.authorizedSignatoryOptions = page.locator("//ul[@id='select2-authorizedSignatoryId-results']//li");

    this.cclLoYes = page.locator('span').filter({ hasText: 'Yes' }).locator('#CCLRefereneceOption');
    this.cclLoNo = page.locator('span').filter({ hasText: 'No' }).locator('#CCLRefereneceOption');
    this.cclTemplate = page.locator("[id='select2-CCLTemplateId-container']");
    this.cclTemplateOptions = page.locator("//ul[@id='select2-CCLTemplateId-results']//li");
    this.nextButton = page.locator('#btnSubmit');
    //Master Lease
    this.masterTenureYears = page.locator('#txtyear');
    this.masterTenureStartDate = page.locator('#ETDate');

    //CCL Multiplle Location
    this.preloadUnit = page.locator('//ul[@id="select2-CCLUnitId-container"]/li');
    this.unitSearchField = page.locator("//ul[@id='select2-CCLUnitId-container']/parent::span");
    this.unitSearchOptions = page.locator("//ul[@id='select2-CCLUnitId-results']//li");
    this.totalUnitSize = page.locator('#CCLTotalUnitSize');

  }

  async datepickerHandling(inputLocator: Locator, startDate: string): Promise<void> {
    const dateParts = /^(\d{1,2})\/([A-Za-z]{3})\/(\d{4})$/.exec(startDate);
    if (!dateParts) {
      throw new Error(`Invalid date "${startDate}". Expected format DD/Mon/YYYY.`);
    }

    const [, day, month, year] = dateParts;
    await inputLocator.click();
    const datepicker = this.page.locator('.datepicker-dropdown:visible');
    await datepicker.waitFor({ state: 'visible' });
    await datepicker.locator('.datepicker-days .datepicker-switch').click();
    await datepicker.locator('.datepicker-months .datepicker-switch').click();
    await datepicker.locator('.datepicker-years span.year').filter({ hasText: year }).click();
    await datepicker.locator('.datepicker-months span.month').filter({ hasText: month }).click();
    await datepicker
      .locator('.datepicker-days td.day:not(.old):not(.new)')
      .filter({ hasText: new RegExp(`^${Number(day)}$`) })
      .click();
    await inputLocator.press('Tab');
  }



    /*
    this.monthAndYearRibbon=page.locator(".datepicker-switch");
    this.yearRibbon=page.locator(".datepicker-switch");
    
    */

  

  async fillCommercialDates(possessionDate: string, fitOutDays: string, tenureYears: string): Promise<void> {
    await this.ensureOnPage(this.commercialDatesRibbon, this.possessionDate);
    await this.possessionDate.click();
    await this.possessionDate.fill(possessionDate);
    await this.page.keyboard.press('Enter');
    if (await this.fitOutDays.isEnabled().catch(() => false)) {
      await this.fitOutDays.fill(fitOutDays);
      await this.page.keyboard.press('Tab');
      await this.page.keyboard.press('Enter');
    }
    await this.totalTenure.fill(tenureYears);
    await this.page.keyboard.press('Tab');
    await this.tenureStartDateSimpleLease.fill(possessionDate);
    await this.page.keyboard.press('Tab');
    
  }
  async fillMasterLeaseCommercialDates(
    tenureYears: string,
    startDate: string
  ): Promise<void> {
     await this.ensureOnPage(this.commercialDatesRibbon, this.masterTenureYears);
    await this.masterTenureYears.fill(tenureYears);
    await this.datepickerHandling(this.masterTenureStartDate, startDate);
  }

  // async fillCommercialDates(possessionDate: string, fitOutDays: string, tenureYears: string): Promise<void> {
  //   await this.enterCommercialDates(possessionDate, fitOutDays, tenureYears);
  // }

  async fillOthers(
    leaseTemplate: string,
    authorizedSignatory: string,
    cclTemplate: string,
    cclReferenceOption: string,
    unitName: string,
    unitSize: string

  ): Promise<void> {
    await this.selectLeaseTemplate.click();
    await this.leaseTemplateOptions.first().waitFor({ state: 'visible' });
    await this.page.keyboard.type(leaseTemplate);
    await this.page.keyboard.press('Enter');
    await this.dropdown(this.authorizedSignatory, this.authorizedSignatoryOptions, authorizedSignatory);

    if (cclReferenceOption.trim().toLowerCase() === 'yes') {
      await this.cclLoYes.check();
      await this.dropdown(this.cclTemplate, this.cclTemplateOptions, cclTemplate);
    } else if (cclReferenceOption.trim().toLowerCase() === 'no') {
      await this.cclLoNo.check();
    }
    
   let unitCount: number = await this.preloadUnit.count();
   if(unitCount ===0){
    await this.dropdown(this.unitSearchField,this.unitSearchOptions, unitName);
   await this.totalUnitSize.fill(unitSize);

    await this.nextButton.click();
   
  }
}
}