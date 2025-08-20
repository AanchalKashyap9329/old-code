import { test } from '@playwright/test';
import { TotalPage } from '../pages/TotalPage';

test('Test Dream Summary Page', async ({ browser }) => {
  const page = await browser.newPage();
  await page.goto('https://arjitnigam.github.io/myDreams/dreams-total.html');

  const total = new TotalPage(page);
  await total.validateStats();
});
