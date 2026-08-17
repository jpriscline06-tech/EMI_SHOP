# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: vendeur.spec.ts >> Page Vendeur Public >> Affiche le hero avec les CTA
- Location: tests\e2e\vendeur.spec.ts:9:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Découvrir nos produits/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText(/Découvrir nos produits/i)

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
  - heading "Connexion" [level=1]
  - paragraph: Connectez-vous pour accéder à votre compte
  - text: Email
  - img
  - textbox "Email":
    - /placeholder: vous@exemple.com
  - text: Mot de passe
  - img
  - textbox "Mot de passe":
    - /placeholder: Votre mot de passe
  - button "Afficher":
    - img
  - button "Se connecter":
    - img
    - text: Se connecter
  - paragraph:
    - text: Pas encore de compte ?
    - link "Créer un compte":
      - /url: /inscription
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
  3  | test.describe('Page Vendeur Public', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/vendeur-public');
  6  |     await page.waitForLoadState('networkidle');
  7  |   });
  8  | 
  9  |   test('Affiche le hero avec les CTA', async ({ page }) => {
> 10 |     await expect(page.getByText(/Découvrir nos produits/i)).toBeVisible();
     |                                                             ^ Error: expect(locator).toBeVisible() failed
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