import { test, expect } from '@playwright/test';

test.describe('Page d\'accueil', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Affiche le hero avec le tagline et les CTA', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByText(/Emi Market/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /Catalogue/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /WhatsApp/i }).first()).toBeVisible();
  });

  test('Affiche les sections principales', async ({ page }) => {
    // Catégories
    await expect(page.getByText(/Nos catégories/i)).toBeVisible();

    // Pourquoi nous
    await expect(page.getByText(/Pourquoi choisir/i)).toBeVisible();

    // Top ventes
    await expect(page.getByText(/Top ventes/i)).toBeVisible();

    // Témoignages
    await expect(page.getByText(/Ils nous font confiance/i)).toBeVisible();
  });

  test('Les liens de navigation fonctionnent', async ({ page }) => {
    await page.getByRole('link', { name: /Catalogue/i }).first().click();
    await expect(page).toHaveURL(/\/catalogue/);
  });
});
