import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeaseCreationAccountPage extends BasePage {
  readonly tenantName: Locator;
  readonly tenantNameInput: Locator;
  readonly tenantCategory: Locator;
  readonly tenantCategoryInput: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);
    this.tenantName = page.locator('form').getByRole('combobox').nth(0);
    this.tenantNameInput = page.locator('input.select2-search__field, .select2-search__field');
    this.tenantCategory = page.locator('form').getByRole('combobox').nth(1);
    this.tenantCategoryInput = page.locator('input.select2-search__field, .select2-search__field');
    this.nextButton = page.locator('#btnnext');
  }

  async fillTenantDetails(tenantName: string, tenantCategory: string): Promise<void> {
    await this.tenantName.click();
    await this.tenantNameInput.fill(tenantName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(500);

    await this.tenantCategory.click();
    await this.tenantCategoryInput.fill(tenantCategory);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(500);

    await this.nextButton.click();
  }
}