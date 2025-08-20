import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Test Dream Home Page', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.waitForLoading();

  const [page1, page2] = await home.clickMyDreams();

  expect(await page1.title()).not.toBe('');
  expect(await page2.title()).not.toBe('');
});
