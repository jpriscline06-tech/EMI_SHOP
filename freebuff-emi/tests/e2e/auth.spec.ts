import { test, expect } from '@playwright/test';

test.describe('Authentification', () => {
  test('Affiche la page de connexion', async ({ page }) => {
    await page.goto('/connexion');
    await expect(page.getByText(/connexion/i)).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('Tentative de connexion avec mauvais identifiants', async ({ page }) => {
    await page.goto('/connexion');
    await page.locator('input[type="email"]').fill('test@test.com');
    await page.locator('input[type="password"]').fill('wrongpassword');
    await page.getByRole('button', { name: /connexion/i }).click();
    // Attendre le retour d'erreur
    await page.waitForTimeout(1000);
  });

  test('Redirection vers connexion depuis une page protégée', async ({ page }) => {
    await page.goto('/compte');
    await expect(page).toHaveURL(/\/connexion/);
  });
});
