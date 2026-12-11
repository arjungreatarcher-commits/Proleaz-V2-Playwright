import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { LeaseDashboardPage } from '../pages/LeaseDashboardPage';
import { UnitAttachmentPage } from '../pages/UnitAttachementPage';
import { LeaseCreationAccountPage } from '../pages/LeaseCreationAccountPage';
import { ModuleSelectionPage } from '../pages/ModuleSelectionPage';
import { CommercialDatesPage } from '../pages/CommercialDatesPage';
import { MgAndRsPage } from '../pages/MgAndRsPage';
import { SecurityDepositPage } from '../pages/SecurityDepositPage';
import { CAMPage } from '../pages/CAMPage';
import { ElectricityUnitPage } from '../pages/ElectricityUnitPage';
import { BillingRulesPage } from '../pages/BillingRulesPage';
test.describe('Lease creation workflow', () => {
  test('user can create a completed general lease', async ({ page }) => {
    await page.goto('https://uat-rcms.dubaiairports.ae/Login/Index');

    const loginPage = new LoginPage(page);
    await loginPage.login('bharat.l@dubaiairports.ae', 'Welcome');

    const homePage = new HomePage(page);
    await homePage.navigateToLeaseDashboard();

    const dashboardPage = new LeaseDashboardPage(page);
    // await dashboardPage.searchDraftLease('TEMPGL0769');
    // await dashboardPage.clickEditLease();
    await dashboardPage.clickCreateNewLease();

    const accountPage = new LeaseCreationAccountPage(page);
    await accountPage.fillTenantDetails('desi lunch box', 'Anchor');

    const moduleSelectionPage = new ModuleSelectionPage(page);
    await moduleSelectionPage.navigateToModuleSelectionPage();
    await moduleSelectionPage.enableMgAndRsCamUcTransactions();

    const unitAttachmentPage = new UnitAttachmentPage(page);
    await unitAttachmentPage.navigateToUnitAttachmentPage();
    await unitAttachmentPage.selectUnit('DXB-08-DFC-5186');

    const commercialDatesPage = new CommercialDatesPage(page);
    await commercialDatesPage.fillCommercialDates('01/Sep/2023', '3', '2');
    await commercialDatesPage.fillOthers('ContractAgreement', 'Asraf Amirali Lakhani', 'CCL', 'Yes', null, null);
    const mgAndRsPage = new MgAndRsPage(page);
    await mgAndRsPage.navigateToMgAndRsPage();
    await mgAndRsPage.updateMgAndRsDetails('MG ONLY', '5000', 'flat fee', 'Per Annum', 'Chargeable Area', '10', 'Annually');
    await mgAndRsPage.enableSdOrBg('Bank Guarantee');
    await mgAndRsPage.navigateToNextPage();

    const securityDepositPage = new SecurityDepositPage(page);
    /* NO naviagation to the SD Page it will follow the MG and RS Page then the next page will be the SD Page*/
    await securityDepositPage.fillSecurityDepositDetails('X% of Annual MG / Rent', '25', '2', 'X% of Annual MG / Rent', '35');
    const camPage = new CAMPage(page);
    await camPage.navigateToCAMPage();
    await camPage.fillCamterms(2, 'X % of MG', '7');

    const electricityUnitPage = new ElectricityUnitPage(page);
    await electricityUnitPage.navigateToElectricityUnitPage();
    await electricityUnitPage.selectElectricityUnit(2, 'X % of MG', '7');
    const billingRulesPage = new BillingRulesPage(page);
    await billingRulesPage.navigateToBillingRulesPage();
    await billingRulesPage.fillBillingRulesDetails('Concession');
    await billingRulesPage.finishBillingRulesDetails();
    await page.waitForLoadState('networkidle');



    await page.waitForTimeout(9000);


  });

  //Master Lease Consolidated Billing

  test('Master Lease Consolidated Billing', async ({ page }) => {
    await page.goto('https://service-training.proleaz.com/Login/Index');

    const loginPage = new LoginPage(page);
    await loginPage.login('zuheb', 'support');

    const homePage = new HomePage(page);
    await homePage.navigateToLeaseDashboard();

    const dashboardPage = new LeaseDashboardPage(page);
    // await dashboardPage.searchDraftLease('TEMPGL0772');
    // await dashboardPage.clickEditLease();
    await dashboardPage.clickCreateNewLease();

    const accountPage = new LeaseCreationAccountPage(page);
    await accountPage.fillTenantDetails('Starbucks', 'Anchor');

    const moduleSelectionPage = new ModuleSelectionPage(page);
    await moduleSelectionPage.navigateToModuleSelectionPage();
    await moduleSelectionPage.enableMasterLease('consolidated billing');
    await moduleSelectionPage.enableMgAndRsCamUcTransactions();

    const unitAttachmentPage = new UnitAttachmentPage(page);
    await unitAttachmentPage.navigateAndFillConsolidatedUnitAttachmentPage('3', '300', '300');

    const commercialDatesPage = new CommercialDatesPage(page);
    await commercialDatesPage.fillMasterLeaseCommercialDates('2', '01/Sep/2021');
    await expect(commercialDatesPage.masterTenureStartDate).toHaveValue('01/Sep/2021');
    await commercialDatesPage.fillOthers('ContractAgreement', 'abishek', 'CCL', 'Yes', 'Multiple Location', '400');

    const mgAndRsPage = new MgAndRsPage(page);
    await mgAndRsPage.navigateToMgAndRsPage();
    await mgAndRsPage.updateMgAndRsDetails('MG ONLY', '5000', 'flat fee', 'Per Annum', 'Chargeable Area', '10', 'Annually');
    await mgAndRsPage.enableSdOrBg('Security Deposit');
    await mgAndRsPage.navigateToNextPage();

    const securityDepositPage = new SecurityDepositPage(page);
    /* NO naviagation to the SD Page it will follow the MG and RS Page then the next page will be the SD Page*/
    await securityDepositPage.fillSecurityDepositDetails('X% of Annual MG / Rent', '25', '2', 'X% of Annual MG / Rent', '35');
    const camPage = new CAMPage(page);
    await camPage.navigateToCAMPage();
    await camPage.fillCamterms(2, 'X % of MG', '7');

    const electricityUnitPage = new ElectricityUnitPage(page);
    await electricityUnitPage.navigateToElectricityUnitPage();
    await electricityUnitPage.selectElectricityUnit(2, 'X % of MG', '7');

    const billingRulesPage = new BillingRulesPage(page);
    const leaseId = await test.step('Save the lease and capture its ID', async () => {
      await billingRulesPage.navigateToBillingRulesPage();
      const generatedLeaseId = await billingRulesPage.getLeaseId();
      await test.step(`Generated lease ID: ${generatedLeaseId}`, async () => {
        expect(generatedLeaseId.trim()).not.toBe('');
      });
      await billingRulesPage.fillBillingRulesDetails('General');
      await billingRulesPage.finishBillingRulesAndWaitForDashboard();
      return generatedLeaseId;
    });

    await test.step(`Search for lease ${leaseId}`, async () => {
      await page.waitForLoadState('networkidle');
      await dashboardPage.searchDraftLease(leaseId);
    });
    await test.step(`Add a location to lease ${leaseId}`, async () => {
      await dashboardPage.addLocation();
    });

  
    await test.step('Attach unit GSU to the new location', async () => {
      await unitAttachmentPage.selectUnit('GSU');
    });

     await test.step(`Save and verify lease ${leaseId}`, async () => {
      await billingRulesPage.navigateToBillingRulesPage();
      // await billingRulesPage.fillBillingRulesDetails('General');
      await billingRulesPage.finishBillingRulesAndWaitForDashboard();
      await page.waitForLoadState('networkidle');
      await dashboardPage.searchDraftLease(leaseId);
    });



  });
  test.only('Master Lease Locationwise SD', async ({ page }) => {
    await test.step('Log in and open the lease dashboard', async () => {
      await page.goto('https://service-training.proleaz.com/Login/Index');

      const loginPage = new LoginPage(page);
      await loginPage.login('zuheb', 'support');

      const homePage = new HomePage(page);
      await homePage.navigateToLeaseDashboard();
    });

    const dashboardPage = new LeaseDashboardPage(page);
    // await dashboardPage.searchDraftLease('TEMPGL0772');
    // await dashboardPage.clickEditLease();
    await test.step('Start a location-wise master lease', async () => {
      await dashboardPage.clickCreateNewLease();

      const accountPage = new LeaseCreationAccountPage(page);
      await accountPage.fillTenantDetails('Starbucks', 'Anchor');

      const moduleSelectionPage = new ModuleSelectionPage(page);
      await moduleSelectionPage.navigateToModuleSelectionPage();
      await moduleSelectionPage.enableMasterLease('location-wise billing');
      await moduleSelectionPage.enableMgAndRsCamUcTransactions();
    });

    const commercialDatesPage = new CommercialDatesPage(page);
    await test.step('Enter commercial dates and lease details', async () => {
      await commercialDatesPage.fillMasterLeaseCommercialDates('2', '01/Sep/2024');
      await expect(commercialDatesPage.masterTenureStartDate).toHaveValue('01/Sep/2024');
      await commercialDatesPage.fillOthers('ContractAgreement', 'abishek', 'CCL', 'Yes', 'Multiple Location', '400');
    });

    const billingRulesPage = new BillingRulesPage(page);
    const leaseId = await test.step('Save the lease and capture its ID', async () => {
      await billingRulesPage.navigateToBillingRulesPage();
      const generatedLeaseId = await billingRulesPage.getLeaseId();
      await test.step(`Generated lease ID: ${generatedLeaseId}`, async () => {
        expect(generatedLeaseId.trim()).not.toBe('');
      });
      await billingRulesPage.fillBillingRulesDetails('General');
      await billingRulesPage.finishBillingRulesAndWaitForDashboard();
      return generatedLeaseId;
    });

    await test.step(`Search for lease ${leaseId}`, async () => {
      await page.waitForLoadState('networkidle');
      await dashboardPage.searchDraftLease(leaseId);
    });
    await test.step(`Add a location to lease ${leaseId}`, async () => {
      await dashboardPage.addLocation();
    });

    const unitAttachmentPage = new UnitAttachmentPage(page);
    await test.step('Attach unit GSU to the new location', async () => {
      await unitAttachmentPage.selectUnit('GSU');
    });

    const mgAndRsPage = new MgAndRsPage(page);
    await test.step('Configure MG and RS details', async () => {
      await mgAndRsPage.navigateToMgAndRsPage();
      await mgAndRsPage.updateMgAndRsDetails('MG ONLY', '8000', 'flat fee', 'Per Annum', 'Chargeable Area', '10', 'Annually');
      await mgAndRsPage.enableSdOrBg('Security Deposit');
      await mgAndRsPage.navigateToNextPage();
    });

    const securityDepositPage = new SecurityDepositPage(page);
    const camPage = new CAMPage(page);
    await test.step('Configure security deposit and CAM terms', async () => {
      /* NO naviagation to the SD Page it will follow the MG and RS Page then the next page will be the SD Page*/
      await securityDepositPage.fillSecurityDepositDetails('X% of Annual MG / Rent', '25', '2', 'X% of Annual MG / Rent', '35');
      await camPage.navigateToCAMPage();
      await camPage.fillCamterms(2, 'X % of MG', '7');
    });

    const electricityUnitPage = new ElectricityUnitPage(page);
    await test.step('Configure electricity charges', async () => {
      await electricityUnitPage.navigateToElectricityUnitPage();
      await electricityUnitPage.selectElectricityUnit(2, 'X % of MG', '7');
    });

    await test.step(`Save and verify lease ${leaseId}`, async () => {
      await billingRulesPage.navigateToBillingRulesPage();
      await billingRulesPage.fillBillingRulesDetails('General');
      await billingRulesPage.finishBillingRulesAndWaitForDashboard();
      await page.waitForLoadState('networkidle');
      await dashboardPage.searchDraftLease(leaseId);
    });
  });
});
