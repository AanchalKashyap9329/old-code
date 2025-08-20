

export class HomePage {
    constructor(page) {
      this.page = page;
      this.loading = page.locator('#loading');
      this.myDreamsBtn = page.locator('text=My Dreams');
    }
  
    async goto() {
      await this.page.goto('https://arjitnigam.github.io/myDreams/');
    }
  
    async waitForLoading() {
        const isVisible = await this.page.locator('#loading').isVisible().catch(() => false);
        if (isVisible) {
          await this.page.locator('#loading').waitFor({ state: 'hidden' });
        }
      }
    async clickMyDreams() {
      const [tab1, tab2] = await Promise.all([
        this.page.context().waitForEvent('page'),
        this.page.context().waitForEvent('page'),
        this.myDreamsBtn.click(),
      ]);
      return [tab1, tab2];
    }
  }
  