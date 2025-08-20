import { test } from '@playwright/test';
import { DiaryPage } from '../pages/DiaryPage';

test('Test Dream Diary Table', async ({ browser }) => {
  const page = await browser.newPage();
  await page.goto('https://arjitnigam.github.io/myDreams/dreams-diary.html');

  const diary = new DiaryPage(page);
  await diary.validateRows();
});
