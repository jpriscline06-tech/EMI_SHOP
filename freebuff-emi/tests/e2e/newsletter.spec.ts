import { test, expect } from '@playwright/test';

test.describe('Newsletter', () => {
  test('Le formulaire newsletter est visible dans le footer', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const footer = page.locator('footer');
    const emailInput = footer.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();
  });

  test('Souscrire avec un email valide', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const footer = page.locator('footer');
    const emailInput = footer.locator('input[type="email"]');
    const uniqueEmail = `test-${Date.now()}@example.com`;
    await emailInput.fill(uniqueEmail);

    const submitBtn = footer.getByRole('button', { name: /inscrire/i });
    await submitBtn.click();

    // Message de succès
    await expect(footer.getByText(/merci/i).first()).toBeVisible({ timeout: 5000 });
  });

  test('Validation : email invalide', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const footer = page.locator('footer');
    const emailInput = footer.locator('input[type="email"]');
    await emailInput.fill('email-invalide');

    const submitBtn = footer.getByRole('button', { name: /inscrire/i });
    await submitBtn.click();

    // Erreur de validation HTML5 ou message d'erreur
    await page.waitForTimeout(500);
  });

  test('Page de désabonnement accessible', async ({ page }) => {
    await page.goto('/desabonnement');
    await expect(page.getByText(/désabonner/i)).toBeVisible();
  });
});
