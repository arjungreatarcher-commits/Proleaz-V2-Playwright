import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async waitForStablePage(stableElement: Locator, timeout = 30000): Promise<void> {
    await stableElement.waitFor({ state: 'visible', timeout });
    await expect(stableElement).toBeVisible({ timeout });
  }

  async ensureOnPage(targetTab: Locator,targetElement: Locator, timeout = 30000,
     quickCheckMs = 800  ): Promise<void> {
    await this.waitForStablePage(targetTab, timeout);

    const isTargetVisible = await targetElement.isVisible({ timeout: quickCheckMs })
      .catch(() => false);

    if (isTargetVisible) {
      return;
    }

    await targetTab.waitFor({ state: 'visible', timeout });
    await targetTab.click();
    await targetElement.waitFor({ state: 'visible', timeout });
  }
  async dropdownhandling(dropdown: Locator , optionText: string): Promise<void> {
    await dropdown.click();
    await this.page.keyboard.type(optionText);
    await this.page.keyboard.press('Enter');
  }


  async dropdown(dropdown: Locator, dropdownOptions: Locator, optionText: string): Promise<void> {
    await dropdown.click();
    await this.page.keyboard.type(optionText);
    const options = await dropdownOptions.all();
  for (const option of options) {
    if ((await option.textContent())?.trim().toLowerCase() === optionText.toLowerCase()) {
      await option.click();
      return;
    }
  }}

// async mgAndRsDropdown(dropdown: Locator, dropdownOptions: Locator, optionText: string): Promise<void> {
//     await dropdown.click();
//     await this.page.keyboard.type(optionText);
//       const options = await dropdownOptions.all();
//   for (const option of options) {
//     if ((await option.textContent())?.trim() === optionText) {
//       await option.click();
//       return;
//     }}}

    
    
  

 

/**
 * Custom method to handle complex date pickers in Playwright.
 * 
 * @param page - Playwright Page object
 * @param datepickerInputLocator - Locator/selector to open the datepicker (1st click)
 * @param monthYearLabelLocator - Locator to open the month/year view
 * @param yearLabelLocator - Locator to open the decade/year selection view
 * @param targetYear - The year to select (e.g., "2029")
 * @param targetMonth - The month to select (e.g., "Apr" or "April")
 * @param targetDate - The exact date to select (e.g., "22")
 */
//  async function datepickerHandling(
//   page: Page,
//   datepickerLocator: string,
//   targetYear: string,
//   targetMonth: string,
//   targetDate: string
// ): Promise<void> {
//   // 1. Click on the datepicker input/icon to open the calendar dropdown
//   await page.click();

//   // 2. Click on the month/year label to expand the view
//   // await page.click();

//   // // 3. Click on the year label to open the year/decade overview if necessary
//   // await page.click();

//   // 4. Click on the specific year using a customized dynamic XPath
//   const yearXpath = `//span[text()='${targetYear}'] | //div[text()='${targetYear}'] | //td[normalize-space()='${targetYear}']`;
//   await page.click(yearXpath);

//   // 5. Click on the specific month using a customized dynamic XPath
//   const monthXpath = `//span[contains(text(), '${targetMonth}')] | //div[contains(text(), '${targetMonth}')] | //td[contains(@class, 'month') and normalize-space()='${targetMonth}']`;
//   await page.click(monthXpath);

//   // 6. Click on the specific date using a customized dynamic XPath
//   // Avoids selecting disabled or out-of-month calendar cells (e.g., utilizing 'not(contains(@class, "old"))')
//   const dateXpath = `//td[not(contains(@class, 'old')) and not(contains(@class, 'new')) and normalize-space()='${targetDate}']`;
//   await page.click(dateXpath);
// }
}