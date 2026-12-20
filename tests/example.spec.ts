import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { InstallationPage } from '../Pages/InstallationPage';

test('home to installation flow', async ({ page }) => {
  const home = new HomePage(page);
  const installation = new InstallationPage(page);

  await home.goto();
  await expect(page).toHaveTitle(/Playwright/);

  await home.clickGetStarted();
  await expect(installation.heading).toBeVisible();
});