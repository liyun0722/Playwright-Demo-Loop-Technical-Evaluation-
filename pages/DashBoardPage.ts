import { Page, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

   
async openProject(projectName: string) {
        // Navigates to the app using the sidebar button
        await this.page.click(`button:has-text("${projectName}")`);
    }

 async verifyTaskInColumn(columnName: string, taskName: string, tags: string[]) {
        // Get text from Column
        const column = this.page.locator('div', { 
            has: this.page.locator(`h2:has-text("${columnName}")`) 
        }).first();

        // 2. Locate the specific task card by its title text within that column
        const taskCard = column.locator('div.bg-white', { hasText: taskName }).first();
        
        // This ensures the task is visible in the correct column
        await expect(taskCard).toBeVisible();

        // 3. Verify each tag exists specifically within this task card
        for (const tag of tags) {
            const tagLocator = taskCard.locator('span', { hasText: tag });
            await expect(tagLocator).toBeVisible();
        }
    }
}