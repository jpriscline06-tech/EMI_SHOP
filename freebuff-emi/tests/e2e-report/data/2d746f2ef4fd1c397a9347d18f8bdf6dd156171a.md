# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: panier.spec.ts >> Panier >> Navigation vers le catalogue depuis le panier vide
- Location: tests\e2e\panier.spec.ts:9:7

# Error details

```
Error: locator.isVisible: Error: strict mode violation: getByRole('link', { name: /catalogue/i }) resolved to 2 elements:
    1) <a href="/catalogue" class="text-sm font-medium text-text hover:text-primary transition-colors duration-150">Catalogue</a> aka getByRole('navigation').getByRole('link', { name: 'Catalogue' })
    2) <a href="/catalogue" class="text-sm text-text/60 hover:text-primary transition-colors duration-150">Catalogue</a> aka getByRole('contentinfo').getByRole('link', { name: 'Catalogue' })

Call log:
    - checking visibility of getByRole('link', { name: /catalogue/i })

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
  3  | test.describe('Panier', () => {
  4  |   test('Affiche un panier vide', async ({ page }) => {
  5  |     await page.goto('/panier');
  6  |     await expect(page.getByText(/panier/i)).toBeVisible();
  7  |   });
  8  | 
  9  |   test('Navigation vers le catalogue depuis le panier vide', async ({ page }) => {
  10 |     await page.goto('/panier');
  11 |     const continueLink = page.getByRole('link', { name: /catalogue/i });
> 12 |     if (await continueLink.isVisible()) {
     |                            ^ Error: locator.isVisible: Error: strict mode violation: getByRole('link', { name: /catalogue/i }) resolved to 2 elements:
  13 |       await continueLink.click();
  14 |       await expect(page).toHaveURL(/\/catalogue/);
  15 |     }
  16 |   });
  17 | });
  18 | 
```