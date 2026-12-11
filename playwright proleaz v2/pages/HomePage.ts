import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly lease: Locator;
  readonly leaseDropdown: Locator;

  constructor(private readonly page: Page) {
    this.lease = page.locator('a:has-text("Lease")').filter({ hasText: 'Lease' }).first();
    this.leaseDropdown = page.locator('a.dropdown-item[href*="MOUDashboard"], a[href*="MOUDashboard"]').first();
  }

  async navigateToLeaseDashboard(): Promise<void> {
    await this.lease.waitFor({ state: 'visible', timeout: 20000 });

    const dropdownVisible = await this.leaseDropdown.isVisible({ timeout: 1000 }).catch(() => false);
    if (dropdownVisible) {
      await this.leaseDropdown.click();
      return;
    }

    await this.lease.click();
    await this.leaseDropdown.waitFor({ state: 'visible', timeout: 20000 });
    await this.leaseDropdown.click();
  }
}