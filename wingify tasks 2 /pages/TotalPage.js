import { expect } from '@playwright/test';


export class TotalPage {
    constructor(page) {
      this.page = page;
    }
  
    async validateStats() {
    //   await expect(this.page.locator('#good')).toHaveText('6');
    //   await expect(this.page.locator('#bad')).toHaveText('4');
    //   await expect(this.page.locator('#total')).toHaveText('10');
    //   await expect(this.page.locator('#recurring')).toHaveText('2');


    await this.page.waitForLoadState('domcontentloaded');

    const rows = this.page.locator('#dreamsTotal tbody tr');

    // Row 1: Good Dreams
    await expect(rows.nth(0).locator('td').nth(1)).toHaveText('6');

    // Row 2: Bad Dreams
    await expect(rows.nth(1).locator('td').nth(1)).toHaveText('4');

    // Row 3: Total Dreams
    await expect(rows.nth(2).locator('td').nth(1)).toHaveText('10');

    // Row 5: Recurring Dreams
    await expect(rows.nth(4).locator('td').nth(1)).toHaveText('2');
  
    //   const list = await this.page.locator('#recurringList li').allTextContents();
    //   expect(list).toContain('Flying over mountains');
    //   expect(list).toContain('Lost in maze');
    }
  }
  