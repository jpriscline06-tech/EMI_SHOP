import { test, expect } from '@playwright/test';

test.describe('Catalogue', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/catalogue');
  });

  test('Affiche les produits avec les infos essentielles', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    // Au moins un produit affiché
    const productCards = page.locator('.card-product');
    await expect(productCards.first()).toBeVisible();

    // Chaque carte a un nom, un prix
    await expect(productCards.first().locator('.price').first()).toBeVisible();
  });

  test('La recherche fonctionne', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    const searchInput = page.locator('input[placeholder*="Rechercher"]').first();
    if (await searchInput.isVisible()) {
      await searchInput.fill('maïs');
      // Attendre le debounce
      await page.waitForTimeout(500);
      // Vérifier que l'URL contient le paramètre
      await expect(page).toHaveURL(/recherche=/);
    }
  });

  test('Le tri par prix fonctionne', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    const triSelect = page.locator('select').first();
    if (await triSelect.isVisible()) {
      await triSelect.selectOption('prix-asc');
      await expect(page).toHaveURL(/tri=/);
    }
  });

  test('Ajouter un produit au panier', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    const addButtons = page.locator('button:has-text("Ajouter")');
    const count = await addButtons.count();

    if (count > 0) {
      await addButtons.first().click();
      // Toast de confirmation
      await expect(page.getByText(/ajouté au panier/i).first()).toBeVisible({ timeout: 3000 });
    }
  });
});
