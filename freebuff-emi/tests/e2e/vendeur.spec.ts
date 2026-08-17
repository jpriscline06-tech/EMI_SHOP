import { test, expect } from '@playwright/test';

test.describe('Page Vendeur Public', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/vendeur-public');
    await page.waitForLoadState('networkidle');
  });

  test('Affiche le hero avec les CTA', async ({ page }) => {
    await expect(page.getByText(/Découvrir nos produits/i)).toBeVisible();
    await expect(page.getByText(/WhatsApp/i)).toBeVisible();
  });

  test('Affiche les statistiques', async ({ page }) => {
    await expect(page.getByText(/150\+/i)).toBeVisible();
    await expect(page.getByText(/5 000\+/i)).toBeVisible();
  });

  test('Affiche les produits vedettes', async ({ page }) => {
    await expect(page.getByText(/Produits vedettes/i)).toBeVisible();
  });

  test('Affiche les certifications', async ({ page }) => {
    await expect(page.getByText(/Agriculture Biologique/i)).toBeVisible();
    await expect(page.getByText(/Commerce Équitable/i)).toBeVisible();
  });

  test('Affiche le formulaire de contact', async ({ page }) => {
    await expect(page.getByText(/Nous contacter/i)).toBeVisible();
    await expect(page.getByPlaceholder(/Votre nom/i)).toBeVisible();
    await expect(page.getByPlaceholder(/Votre message/i)).toBeVisible();
  });

  test('Affiche la carte Google Maps', async ({ page }) => {
    const mapIframe = page.locator('iframe[title*="Emi Market"]');
    await expect(mapIframe).toBeVisible();
  });

  test('Affiche les témoignages clients', async ({ page }) => {
    await expect(page.getByText(/Ce que disent nos clients/i)).toBeVisible();
  });
});
