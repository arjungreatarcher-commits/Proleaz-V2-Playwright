import { Locator, Page } from '@playwright/test';

export class LeaseDashboardPage {
  readonly createNewLease: Locator;
  readonly searchLease: Locator;
  readonly addLocationButton: Locator;
  readonly viewLocationButton: Locator;
  readonly editFirstChildLocationButton: Locator;

  constructor(private readonly page: Page) {
    this.createNewLease = page.locator('#LeaseSubmit');
    this.searchLease = page.locator('input[type="search"], .dataTables_filter input').first();

    // Locators for the Master Lease Add location Pupose
    this.addLocationButton = page.locator('//a[@aria-label="Add Location"]');
    this.viewLocationButton = page.locator('(//a[@aria-label="View Locations"])[1]');
    this.editFirstChildLocationButton = page.locator('(//a[@aria-label="Edit"])[2]');

  }

  async clickCreateNewLease(): Promise<void> {
    await this.createNewLease.waitFor({ state: 'visible', timeout: 20000 });
    await this.createNewLease.scrollIntoViewIfNeeded();
    await this.createNewLease.click();
  }

  async searchDraftLease(searchText: string): Promise<void> {
    await this.searchLease.waitFor({ state: 'visible', timeout: 20000 });
    await this.searchLease.fill('');
    await this.searchLease.fill(searchText);
    await this.searchLease.press('Enter');

    const matchingRow = this.page.locator('tbody tr, tr').filter({ hasText: searchText }).first();
    await matchingRow.waitFor({ state: 'visible', timeout: 20000 });
  }

  async editDraftLease(leaseId: string): Promise<void> {
    const targetLeaseId = leaseId || await this.searchLease.inputValue();
    const leaseRow = this.page.locator('#sample_1L tbody tr').filter({ hasText: targetLeaseId });
    const editButton = leaseRow.locator('a[aria-label="Edit"]');

    await leaseRow.waitFor({ state: 'visible', timeout: 20000 });
    await editButton.waitFor({ state: 'visible', timeout: 20000 });
    await editButton.click();
  }

  async clickEditLease(leaseId: string): Promise<void> {
    await this.editDraftLease(leaseId);
  }
  async addLocation(): Promise<void> {
    await this.addLocationButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.addLocationButton.scrollIntoViewIfNeeded();
    await this.addLocationButton.click();
  }
}