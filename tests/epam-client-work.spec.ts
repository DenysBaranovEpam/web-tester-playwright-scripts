import { test, expect } from '@playwright/test';

test('EPAM Services -> Client Work navigation', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  await page.locator('div[role="button"][aria-label="Services"]').click({ force: true });

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click({ force: true });

  await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
});
