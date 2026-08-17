# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: vendeur.spec.ts >> Page Vendeur Public >> Affiche les témoignages clients
- Location: tests\e2e\vendeur.spec.ts:39:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/vendeur-public
Call log:
  - navigating to "http://localhost:3000/vendeur-public", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Page Vendeur Public', () => {
  4  |   test.beforeEach(async ({ page }) => {
> 5  |     await page.goto('/vendeur-public');
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/vendeur-public
  6  |     await page.waitForLoadState('networkidle');
  7  |   });
  8  | 
  9  |   test('Affiche le hero avec les CTA', async ({ page }) => {
  10 |     await expect(page.getByText(/Découvrir nos produits/i)).toBeVisible();
  11 |     await expect(page.getByText(/WhatsApp/i)).toBeVisible();
  12 |   });
  13 | 
  14 |   test('Affiche les statistiques', async ({ page }) => {
  15 |     await expect(page.getByText(/150\+/i)).toBeVisible();
  16 |     await expect(page.getByText(/5 000\+/i)).toBeVisible();
  17 |   });
  18 | 
  19 |   test('Affiche les produits vedettes', async ({ page }) => {
  20 |     await expect(page.getByText(/Produits vedettes/i)).toBeVisible();
  21 |   });
  22 | 
  23 |   test('Affiche les certifications', async ({ page }) => {
  24 |     await expect(page.getByText(/Agriculture Biologique/i)).toBeVisible();
  25 |     await expect(page.getByText(/Commerce Équitable/i)).toBeVisible();
  26 |   });
  27 | 
  28 |   test('Affiche le formulaire de contact', async ({ page }) => {
  29 |     await expect(page.getByText(/Nous contacter/i)).toBeVisible();
  30 |     await expect(page.getByPlaceholder(/Votre nom/i)).toBeVisible();
  31 |     await expect(page.getByPlaceholder(/Votre message/i)).toBeVisible();
  32 |   });
  33 | 
  34 |   test('Affiche la carte Google Maps', async ({ page }) => {
  35 |     const mapIframe = page.locator('iframe[title*="Emi Market"]');
  36 |     await expect(mapIframe).toBeVisible();
  37 |   });
  38 | 
  39 |   test('Affiche les témoignages clients', async ({ page }) => {
  40 |     await expect(page.getByText(/Ce que disent nos clients/i)).toBeVisible();
  41 |   });
  42 | });
  43 | 
```