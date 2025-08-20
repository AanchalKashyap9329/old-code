import { expect } from '@playwright/test';


export class DiaryPage {
    constructor(page) {
      this.page = page;
      this.rows = page.locator('table tbody tr');
    }
  
    async validateRows() {
      await expect(this.rows).toHaveCount(10);
  
      for (let i = 0; i < 10; i++) {
        const row = this.rows.nth(i);
        const cols = row.locator('td');
        const type = await cols.nth(2).innerText();
        expect(['Good', 'Bad']).toContain(type);
      }
    }
  }
  