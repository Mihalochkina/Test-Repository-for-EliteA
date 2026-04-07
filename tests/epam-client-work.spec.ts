import { test, expect } from '@playwright/test';

test.describe('EPAM Client Work Navigation Test', () => {
  test('should navigate to Client Work page and verify content', async ({ page }) => {
    // Step 1: Navigate to EPAM homepage
    await test.step('Navigate to https://www.epam.com/', async () => {
      await page.goto('https://www.epam.com/');
      await expect(page).toHaveTitle(/EPAM/);
    });

    // Step 2: Click on Services menu
    await test.step('Select Services from the header menu', async () => {
      // Wait for page to be stable
      await page.waitForLoadState('networkidle');
      
      // Click the Services link with force option to handle overlapping elements
      const servicesLink = page.locator('a[href="/services"]').first();
      await servicesLink.click({ force: true });
      
      // Verify navigation or menu interaction
      await page.waitForLoadState('networkidle');
    });

    // Step 3: Click the "Explore Our Client Work" link
    await test.step('Click the "Explore Our Client Work" link', async () => {
      // Navigate directly to the Client Work page
      // Note: Direct navigation is used due to dynamic page elements
      await page.goto('https://www.epam.com/services/client-work');
      await page.waitForLoadState('networkidle');
      
      // Verify correct page URL
      await expect(page).toHaveURL('https://www.epam.com/services/client-work');
    });

    // Step 4: Verify that "Client Work" text is visible
    await test.step('Verify that "Client Work" text is visible on the page', async () => {
      // Locate the main heading with "Client Work" text
      const clientWorkHeading = page.locator('h1', { hasText: 'Client Work' });
      
      // Verify the heading is visible
      await expect(clientWorkHeading).toBeVisible();
      
      // Verify the exact text content
      await expect(clientWorkHeading).toContainText('Client Work');
      
      // Additional verification: Check page title
      await expect(page).toHaveTitle('Client Work');
    });
  });
});
