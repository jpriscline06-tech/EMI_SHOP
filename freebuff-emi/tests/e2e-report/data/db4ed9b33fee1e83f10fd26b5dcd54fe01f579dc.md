# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: catalogue.spec.ts >> Catalogue >> Affiche les produits avec les infos essentielles
- Location: tests\e2e\catalogue.spec.ts:8:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.card-product').first().locator('.price').first()
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.card-product').first().locator('.price').first()
  - Test timeout of 30000ms exceeded.

```

```yaml
- banner:
  - link "E Emi Market":
    - /url: /
  - img
  - textbox "Rechercher":
    - /placeholder: Rechercher un produit...
  - navigation:
    - link "Accueil":
      - /url: /
    - link "Catalogue":
      - /url: /catalogue
    - link "Livraison":
      - /url: /livraison
    - link "FAQ":
      - /url: /faq
    - link "Contact":
      - /url: /contact
  - link "Panier":
    - /url: /panier
    - img
  - link "Connexion":
    - /url: /connexion
- main:
  - heading "Notre catalogue" [level=1]
  - paragraph: 0 produit(s) disponibles
  - button "Filtres":
    - img
    - text: Filtres
  - img
  - textbox "Rechercher un produit (2 caractères min.)"
  - img
  - combobox:
    - option "Popularité" [selected]
    - option "Prix croissant"
    - option "Prix décroissant"
  - complementary:
    - heading "Catégories" [level=3]
    - button "Toutes"
    - button "Céréales"
    - button "Légumineuses"
    - button "Huiles & Condiments"
    - button "Miels & Sirops"
    - button "Fruits secs"
    - button "Farines & Poudres"
- contentinfo:
  - img
  - heading "Restez connecté" [level=2]
  - paragraph: Recevez nos actualités, promotions et nouveaux produits directement dans votre boîte mail.
  - img
  - textbox "Prénom pour la newsletter":
    - /placeholder: Votre prénom (optionnel)
  - img
  - textbox "Email pour la newsletter":
    - /placeholder: Votre adresse email
  - button "Choisir mes catégories préférées (optionnel)":
    - img
    - text: Choisir mes catégories préférées (optionnel)
  - button "S'inscrire":
    - img
    - text: S'inscrire
  - text: E Emi Market
  - paragraph: Du champ du producteur à votre table. Des produits 100% bio, cultivés dans le respect des traditions.
  - link "Facebook":
    - /url: https://facebook.com/emimarket
    - img
  - link "Instagram":
    - /url: https://instagram.com/emimarket
    - img
  - link "WhatsApp":
    - /url: https://wa.me/22890000000
    - img
  - heading "Navigation" [level=3]
  - list:
    - listitem:
      - link "Accueil":
        - /url: /
    - listitem:
      - link "Catalogue":
        - /url: /catalogue
    - listitem:
      - link "Livraison":
        - /url: /livraison
    - listitem:
      - link "FAQ":
        - /url: /faq
    - listitem:
      - link "Contact":
        - /url: /contact
  - heading "Catégories" [level=3]
  - list:
    - listitem:
      - link "Céréales":
        - /url: /catalogue?categorie=cereales
    - listitem:
      - link "Légumineuses":
        - /url: /catalogue?categorie=legumineuses
    - listitem:
      - link "Huiles & Condiments":
        - /url: /catalogue?categorie=huiles
    - listitem:
      - link "Miels & Sirops":
        - /url: /catalogue?categorie=miels
    - listitem:
      - link "Fruits secs":
        - /url: /catalogue?categorie=fruits-secs
    - listitem:
      - link "Farines & Poudres":
        - /url: /catalogue?categorie=farines
  - heading "Contact" [level=3]
  - list:
    - listitem:
      - link "contact@emi-market.com":
        - /url: mailto:contact@emi-market.com
        - img
        - text: contact@emi-market.com
    - listitem:
      - link "+22890000000":
        - /url: tel:+22890000000
        - img
        - text: "+22890000000"
    - listitem:
      - img
      - text: Adidogomé, Lomé, Togo
  - paragraph: © 2026 Emi Market. Tous droits réservés.
  - link "Mentions légales":
    - /url: /mentions-legales
  - link "Confidentialité":
    - /url: /confidentialite
  - link "CGV":
    - /url: /cgv
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Catalogue', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/catalogue');
  6  |   });
  7  | 
  8  |   test('Affiche les produits avec les infos essentielles', async ({ page }) => {
  9  |     await page.waitForLoadState('networkidle');
  10 | 
  11 |     // Au moins un produit affiché
  12 |     const productCards = page.locator('.card-product');
  13 |     await expect(productCards.first()).toBeVisible();
  14 | 
  15 |     // Chaque carte a un nom, un prix
> 16 |     await expect(productCards.first().locator('.price').first()).toBeVisible();
     |                                                                  ^ Error: expect(locator).toBeVisible() failed
  17 |   });
  18 | 
  19 |   test('La recherche fonctionne', async ({ page }) => {
  20 |     await page.waitForLoadState('networkidle');
  21 | 
  22 |     const searchInput = page.locator('input[placeholder*="Rechercher"]').first();
  23 |     if (await searchInput.isVisible()) {
  24 |       await searchInput.fill('maïs');
  25 |       // Attendre le debounce
  26 |       await page.waitForTimeout(500);
  27 |       // Vérifier que l'URL contient le paramètre
  28 |       await expect(page).toHaveURL(/recherche=/);
  29 |     }
  30 |   });
  31 | 
  32 |   test('Le tri par prix fonctionne', async ({ page }) => {
  33 |     await page.waitForLoadState('networkidle');
  34 | 
  35 |     const triSelect = page.locator('select').first();
  36 |     if (await triSelect.isVisible()) {
  37 |       await triSelect.selectOption('prix-asc');
  38 |       await expect(page).toHaveURL(/tri=/);
  39 |     }
  40 |   });
  41 | 
  42 |   test('Ajouter un produit au panier', async ({ page }) => {
  43 |     await page.waitForLoadState('networkidle');
  44 | 
  45 |     const addButtons = page.locator('button:has-text("Ajouter")');
  46 |     const count = await addButtons.count();
  47 | 
  48 |     if (count > 0) {
  49 |       await addButtons.first().click();
  50 |       // Toast de confirmation
  51 |       await expect(page.getByText(/ajouté au panier/i).first()).toBeVisible({ timeout: 3000 });
  52 |     }
  53 |   });
  54 | });
  55 | 
```