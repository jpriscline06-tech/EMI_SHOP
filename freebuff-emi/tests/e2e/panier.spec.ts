import { test, expect } from '@playwright/test';

test.describe('Panier', () => {
  test('Affiche un panier vide', async ({ page }) => {
    await page.goto('/panier');
    await expect(page.getByText(/panier/i)).toBeVisible();
  });

  test('Navigation vers le catalogue depuis le panier vide', async ({ page }) => {
    await page.goto('/panier');
    const continueLink = page.getByRole('link', { name: /catalogue/i });
    if (await continueLink.isVisible()) {
      await continueLink.click();
      await expect(page).toHaveURL(/\/catalogue/);
    }
  });
});
