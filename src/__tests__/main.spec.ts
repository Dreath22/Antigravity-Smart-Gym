import { test, expect } from '@playwright/test';

test('main user flow', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Check if title is present
  await expect(page.locator('h1')).toContainText('SafetyAgent');

  // Click on a muscle group (e.g., Chest)
  const chestButton = page.locator('path[aria-label="Chest"]');
  await chestButton.click();

  // Modal should open
  await expect(page.getByRole('heading', { name: 'Chest Routine' })).toBeVisible();

  // Should see 5 exercises
  const benchPress = page.locator('button >> p:text-is("Barbell Bench Press")');
  await expect(benchPress).toBeVisible();

  // Click on an exercise
  await benchPress.click();

  // Should see detail view
  await expect(page.getByRole('heading', { name: 'Barbell Bench Press' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Professional' })).toBeVisible();

  // Close modal
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.getByRole('heading', { name: 'Chest Routine' })).not.toBeVisible();
});
