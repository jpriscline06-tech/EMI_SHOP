# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> Authentification >> Tentative de connexion avec mauvais identifiants
- Location: tests\e2e\auth.spec.ts:11:7

# Error details

```
Error: locator.fill: Error: strict mode violation: locator('input[type="email"]') resolved to 2 elements:
    1) <input value="" id="email" required="" type="email" class="form-field !pl-10" placeholder="vous@exemple.com"/> aka getByRole('textbox', { name: 'Email', exact: true })
    2) <input value="" required="" type="email" autocomplete="email" placeholder="Votre adresse email" aria-label="Email pour la newsletter" class="form-field !pl-9 !py-2.5 text-sm !rounded-pill !bg-white/15 !border-0 text-white placeholder:text-white/50"/> aka getByRole('textbox', { name: 'Email pour la newsletter' })

Call log:
  - waiting for locator('input[type="email"]')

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
    - generic [ref=e27]:
      - generic [ref=e28]:
        - heading "Connexion" [level=1] [ref=e29]
        - paragraph [ref=e30]: Connectez-vous pour accéder à votre compte
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]: Email
            - textbox "Email" [ref=e39]:
              - /placeholder: vous@exemple.com
          - generic [ref=e40]:
            - generic [ref=e41]: Mot de passe
            - generic [ref=e42]:
              - textbox "Mot de passe" [ref=e46]:
                - /placeholder: Votre mot de passe
              - button "Afficher" [ref=e47] [cursor=pointer]
          - button [ref=e51] [cursor=pointer]
        - paragraph [ref=e56]:
          - text: Pas encore de compte ?
          - link "Créer un compte" [ref=e57] [cursor=pointer]:
            - /url: /inscription
  - contentinfo [ref=e58]:
    - generic [ref=e61]:
      - heading "Restez connecté" [level=2] [ref=e65]
      - paragraph [ref=e66]: Recevez nos actualités, promotions et nouveaux produits directement dans votre boîte mail.
      - generic [ref=e68]:
        - textbox "Prénom pour la newsletter" [ref=e70]:
          - /placeholder: Votre prénom (optionnel)
        - textbox "Email pour la newsletter" [ref=e72]:
          - /placeholder: Votre adresse email
        - button "Choisir mes catégories préférées (optionnel)" [ref=e73] [cursor=pointer]
        - button "S'inscrire" [ref=e76] [cursor=pointer]
    - generic [ref=e81]:
      - generic [ref=e82]:
        - generic [ref=e83]:
          - generic [ref=e84]: E
          - generic [ref=e86]: Emi Market
        - paragraph [ref=e87]: Du champ du producteur à votre table. Des produits 100% bio, cultivés dans le respect des traditions.
        - generic [ref=e88]:
          - link "Facebook" [ref=e89] [cursor=pointer]:
            - /url: https://facebook.com/emimarket
          - link "Instagram" [ref=e92] [cursor=pointer]:
            - /url: https://instagram.com/emimarket
          - link "WhatsApp" [ref=e96] [cursor=pointer]:
            - /url: https://wa.me/22890000000
      - generic [ref=e100]:
        - heading "Navigation" [level=3] [ref=e101]
        - list [ref=e102]:
          - listitem [ref=e103]:
            - link "Accueil" [ref=e104] [cursor=pointer]:
              - /url: /
          - listitem [ref=e105]:
            - link "Catalogue" [ref=e106] [cursor=pointer]:
              - /url: /catalogue
          - listitem [ref=e107]:
            - link "Livraison" [ref=e108] [cursor=pointer]:
              - /url: /livraison
          - listitem [ref=e109]:
            - link "FAQ" [ref=e110] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=e111]:
            - link "Contact" [ref=e112] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e113]:
        - heading "Catégories" [level=3] [ref=e114]
        - list [ref=e115]:
          - listitem [ref=e116]:
            - link "Céréales" [ref=e117] [cursor=pointer]:
              - /url: /catalogue?categorie=cereales
          - listitem [ref=e118]:
            - link "Légumineuses" [ref=e119] [cursor=pointer]:
              - /url: /catalogue?categorie=legumineuses
          - listitem [ref=e120]:
            - link "Huiles & Condiments" [ref=e121] [cursor=pointer]:
              - /url: /catalogue?categorie=huiles
          - listitem [ref=e122]:
            - link "Miels & Sirops" [ref=e123] [cursor=pointer]:
              - /url: /catalogue?categorie=miels
          - listitem [ref=e124]:
            - link "Fruits secs" [ref=e125] [cursor=pointer]:
              - /url: /catalogue?categorie=fruits-secs
          - listitem [ref=e126]:
            - link "Farines & Poudres" [ref=e127] [cursor=pointer]:
              - /url: /catalogue?categorie=farines
      - generic [ref=e128]:
        - heading "Contact" [level=3] [ref=e129]
        - list [ref=e130]:
          - listitem [ref=e131]:
            - link "contact@emi-market.com" [ref=e132] [cursor=pointer]:
              - /url: mailto:contact@emi-market.com
          - listitem [ref=e136]:
            - link "+22890000000" [ref=e137] [cursor=pointer]:
              - /url: tel:+22890000000
          - listitem [ref=e140]:
            - generic [ref=e144]: Adidogomé, Lomé, Togo
    - generic [ref=e146]:
      - paragraph [ref=e147]: © 2026 Emi Market. Tous droits réservés.
      - generic [ref=e148]:
        - link "Mentions légales" [ref=e149] [cursor=pointer]:
          - /url: /mentions-legales
        - link "Confidentialité" [ref=e150] [cursor=pointer]:
          - /url: /confidentialite
        - link "CGV" [ref=e151] [cursor=pointer]:
          - /url: /cgv
  - alert [ref=e152]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Authentification', () => {
  4  |   test('Affiche la page de connexion', async ({ page }) => {
  5  |     await page.goto('/connexion');
  6  |     await expect(page.getByText(/connexion/i)).toBeVisible();
  7  |     await expect(page.locator('input[type="email"]')).toBeVisible();
  8  |     await expect(page.locator('input[type="password"]')).toBeVisible();
  9  |   });
  10 | 
  11 |   test('Tentative de connexion avec mauvais identifiants', async ({ page }) => {
  12 |     await page.goto('/connexion');
> 13 |     await page.locator('input[type="email"]').fill('test@test.com');
     |                                               ^ Error: locator.fill: Error: strict mode violation: locator('input[type="email"]') resolved to 2 elements:
  14 |     await page.locator('input[type="password"]').fill('wrongpassword');
  15 |     await page.getByRole('button', { name: /connexion/i }).click();
  16 |     // Attendre le retour d'erreur
  17 |     await page.waitForTimeout(1000);
  18 |   });
  19 | 
  20 |   test('Redirection vers connexion depuis une page protégée', async ({ page }) => {
  21 |     await page.goto('/compte');
  22 |     await expect(page).toHaveURL(/\/connexion/);
  23 |   });
  24 | });
  25 | 
```