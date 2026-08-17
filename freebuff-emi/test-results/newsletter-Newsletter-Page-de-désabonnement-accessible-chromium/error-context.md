# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newsletter.spec.ts >> Newsletter >> Page de désabonnement accessible
- Location: tests\e2e\newsletter.spec.ts:44:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/désabonner/i)
Expected: visible
Error: strict mode violation: getByText(/désabonner/i) resolved to 4 elements:
    1) <h1 class="text-2xl mb-2">Se désabonner</h1> aka getByRole('heading', { name: 'Se désabonner' })
    2) <p class="text-text/70 mb-6">Entrez votre email pour vous désabonner de la new…</p> aka getByText('Entrez votre email pour vous')
    3) <button type="submit" class="btn-primary w-full !py-2.5">Se désabonner</button> aka getByRole('button', { name: 'Se désabonner' })
    4) <p class="text-xs text-text/40 mt-4">Vous pouvez aussi vous désabonner à tout moment v…</p> aka getByText('Vous pouvez aussi vous dé')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText(/désabonner/i)

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e4]:
      - link "E Emi Market" [ref=e5] [cursor=pointer]:
        - /url: /
        - generic [ref=e6]: E
        - generic [ref=e8]: Emi Market
      - textbox "Rechercher" [ref=e10]:
        - /placeholder: Rechercher un produit...
      - navigation [ref=e11]:
        - link "Accueil" [ref=e12] [cursor=pointer]:
          - /url: /
        - link "Catalogue" [ref=e13] [cursor=pointer]:
          - /url: /catalogue
        - link "Livraison" [ref=e14] [cursor=pointer]:
          - /url: /livraison
        - link "FAQ" [ref=e15] [cursor=pointer]:
          - /url: /faq
        - link "Contact" [ref=e16] [cursor=pointer]:
          - /url: /contact
      - generic [ref=e17]:
        - link "Panier" [ref=e18] [cursor=pointer]:
          - /url: /panier
        - link "Connexion" [ref=e23] [cursor=pointer]:
          - /url: /connexion
  - main [ref=e24]:
    - generic [ref=e28]:
      - heading "Se désabonner" [level=1] [ref=e34]
      - paragraph [ref=e35]: Entrez votre email pour vous désabonner de la newsletter.
      - generic [ref=e36]:
        - textbox "Votre adresse email" [ref=e38]
        - button "Se désabonner" [ref=e39] [cursor=pointer]
      - paragraph [ref=e40]: Lien de désabonnement invalide.
      - paragraph [ref=e41]: Vous pouvez aussi vous désabonner à tout moment via le lien en bas de nos emails.
  - contentinfo [ref=e42]:
    - generic [ref=e45]:
      - heading "Restez connecté" [level=2] [ref=e49]
      - paragraph [ref=e50]: Recevez nos actualités, promotions et nouveaux produits directement dans votre boîte mail.
      - generic [ref=e52]:
        - textbox "Prénom pour la newsletter" [ref=e54]:
          - /placeholder: Votre prénom (optionnel)
        - textbox "Email pour la newsletter" [ref=e56]:
          - /placeholder: Votre adresse email
        - button "Choisir mes catégories préférées (optionnel)" [ref=e57] [cursor=pointer]
        - button "S'inscrire" [ref=e60] [cursor=pointer]
    - generic [ref=e65]:
      - generic [ref=e66]:
        - generic [ref=e67]:
          - generic [ref=e68]: E
          - generic [ref=e70]: Emi Market
        - paragraph [ref=e71]: Du champ du producteur à votre table. Des produits 100% bio, cultivés dans le respect des traditions.
        - generic [ref=e72]:
          - link "Facebook" [ref=e73] [cursor=pointer]:
            - /url: https://facebook.com/emimarket
          - link "Instagram" [ref=e76] [cursor=pointer]:
            - /url: https://instagram.com/emimarket
          - link "WhatsApp" [ref=e80] [cursor=pointer]:
            - /url: https://wa.me/22890000000
      - generic [ref=e84]:
        - heading "Navigation" [level=3] [ref=e85]
        - list [ref=e86]:
          - listitem [ref=e87]:
            - link "Accueil" [ref=e88] [cursor=pointer]:
              - /url: /
          - listitem [ref=e89]:
            - link "Catalogue" [ref=e90] [cursor=pointer]:
              - /url: /catalogue
          - listitem [ref=e91]:
            - link "Livraison" [ref=e92] [cursor=pointer]:
              - /url: /livraison
          - listitem [ref=e93]:
            - link "FAQ" [ref=e94] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=e95]:
            - link "Contact" [ref=e96] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e97]:
        - heading "Catégories" [level=3] [ref=e98]
        - list [ref=e99]:
          - listitem [ref=e100]:
            - link "Céréales" [ref=e101] [cursor=pointer]:
              - /url: /catalogue?categorie=cereales
          - listitem [ref=e102]:
            - link "Légumineuses" [ref=e103] [cursor=pointer]:
              - /url: /catalogue?categorie=legumineuses
          - listitem [ref=e104]:
            - link "Huiles & Condiments" [ref=e105] [cursor=pointer]:
              - /url: /catalogue?categorie=huiles
          - listitem [ref=e106]:
            - link "Miels & Sirops" [ref=e107] [cursor=pointer]:
              - /url: /catalogue?categorie=miels
          - listitem [ref=e108]:
            - link "Fruits secs" [ref=e109] [cursor=pointer]:
              - /url: /catalogue?categorie=fruits-secs
          - listitem [ref=e110]:
            - link "Farines & Poudres" [ref=e111] [cursor=pointer]:
              - /url: /catalogue?categorie=farines
      - generic [ref=e112]:
        - heading "Contact" [level=3] [ref=e113]
        - list [ref=e114]:
          - listitem [ref=e115]:
            - link "contact@emi-market.com" [ref=e116] [cursor=pointer]:
              - /url: mailto:contact@emi-market.com
          - listitem [ref=e120]:
            - link "+22890000000" [ref=e121] [cursor=pointer]:
              - /url: tel:+22890000000
          - listitem [ref=e124]:
            - generic [ref=e128]: Adidogomé, Lomé, Togo
    - generic [ref=e130]:
      - paragraph [ref=e131]: © 2026 Emi Market. Tous droits réservés.
      - generic [ref=e132]:
        - link "Mentions légales" [ref=e133] [cursor=pointer]:
          - /url: /mentions-legales
        - link "Confidentialité" [ref=e134] [cursor=pointer]:
          - /url: /confidentialite
        - link "CGV" [ref=e135] [cursor=pointer]:
          - /url: /cgv
  - alert [ref=e136]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Newsletter', () => {
  4  |   test('Le formulaire newsletter est visible dans le footer', async ({ page }) => {
  5  |     await page.goto('/');
  6  |     await page.waitForLoadState('networkidle');
  7  | 
  8  |     const footer = page.locator('footer');
  9  |     const emailInput = footer.locator('input[type="email"]');
  10 |     await expect(emailInput).toBeVisible();
  11 |   });
  12 | 
  13 |   test('Souscrire avec un email valide', async ({ page }) => {
  14 |     await page.goto('/');
  15 |     await page.waitForLoadState('networkidle');
  16 | 
  17 |     const footer = page.locator('footer');
  18 |     const emailInput = footer.locator('input[type="email"]');
  19 |     const uniqueEmail = `test-${Date.now()}@example.com`;
  20 |     await emailInput.fill(uniqueEmail);
  21 | 
  22 |     const submitBtn = footer.getByRole('button', { name: /inscrire/i });
  23 |     await submitBtn.click();
  24 | 
  25 |     // Message de succès
  26 |     await expect(footer.getByText(/merci/i).first()).toBeVisible({ timeout: 5000 });
  27 |   });
  28 | 
  29 |   test('Validation : email invalide', async ({ page }) => {
  30 |     await page.goto('/');
  31 |     await page.waitForLoadState('networkidle');
  32 | 
  33 |     const footer = page.locator('footer');
  34 |     const emailInput = footer.locator('input[type="email"]');
  35 |     await emailInput.fill('email-invalide');
  36 | 
  37 |     const submitBtn = footer.getByRole('button', { name: /inscrire/i });
  38 |     await submitBtn.click();
  39 | 
  40 |     // Erreur de validation HTML5 ou message d'erreur
  41 |     await page.waitForTimeout(500);
  42 |   });
  43 | 
  44 |   test('Page de désabonnement accessible', async ({ page }) => {
  45 |     await page.goto('/desabonnement');
> 46 |     await expect(page.getByText(/désabonner/i)).toBeVisible();
     |                                                 ^ Error: expect(locator).toBeVisible() failed
  47 |   });
  48 | });
  49 | 
```