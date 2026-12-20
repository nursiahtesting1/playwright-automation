import { test, expect } from '@playwright/test';

test('User can open Kumparan homepage', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveURL(/kumparan\.com/);

  await expect(page.locator('body')).toBeVisible();

});