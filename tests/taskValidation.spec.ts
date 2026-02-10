import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import testData from '../data/testData.json';

test.describe('Asana Demo – Data Driven Task Validation', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      testData.credentials.email,
      testData.credentials.password
    );
  });

  for (const tc of testData.testCases) {
    test(`Verify "${tc.task}" in ${tc.app}`, async ({ page }) => {
      const dashboardPage = new DashboardPage(page);

      await dashboardPage.openProject(tc.app);
      await dashboardPage.verifyTaskInColumn(
        tc.column,
        tc.task,
        tc.tags
      );
    });
  }
});



