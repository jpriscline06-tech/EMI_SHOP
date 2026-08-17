# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newsletter.spec.ts >> Newsletter >> Souscrire avec un email valide
- Location: tests\e2e\newsletter.spec.ts:13:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('footer').getByText(/merci/i).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('footer').getByText(/merci/i).first()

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
  - text: ️ Produits 100% Bio
  - heading "Du champ du producteur à votre table" [level=1]
  - paragraph: L'authenticité des céréales locales, sans compromis sur la qualité — 100% Bio
  - link "Découvrir nos produits":
    - /url: /catalogue
    - text: Découvrir nos produits
    - img
  - link "Notre histoire":
    - /url: /histoire
  - heading "Nos catégories" [level=2]
  - paragraph: Des produits soigneusement sélectionnés auprès de producteurs locaux pour vous offrir le meilleur de nos terroirs.
  - link "Céréales Maïs, riz, mil, sorgho — des récoltes locales sélectionnées":
    - /url: /catalogue?categorie=cereales
    - img
    - heading "Céréales" [level=3]
    - paragraph: Maïs, riz, mil, sorgho — des récoltes locales sélectionnées
  - link "Légumineuses Haricot niébé, soja, arachide — riches en protéines":
    - /url: /catalogue?categorie=legumineuses
    - img
    - heading "Légumineuses" [level=3]
    - paragraph: Haricot niébé, soja, arachide — riches en protéines
  - link "Huiles & Condiments Huile rouge, épices traditionnelles aux saveurs authentiques":
    - /url: /catalogue?categorie=huiles
    - img
    - heading "Huiles & Condiments" [level=3]
    - paragraph: Huile rouge, épices traditionnelles aux saveurs authentiques
  - link "Miels & Sirops Miel pur de nos apiculteurs, 100% naturel":
    - /url: /catalogue?categorie=miels
    - img
    - heading "Miels & Sirops" [level=3]
    - paragraph: Miel pur de nos apiculteurs, 100% naturel
  - link "Fruits secs Noix de cajou, dattes, amandes — concentrés d'énergie":
    - /url: /catalogue?categorie=fruits-secs
    - img
    - heading "Fruits secs" [level=3]
    - paragraph: Noix de cajou, dattes, amandes — concentrés d'énergie
  - link "Farines & Poudres Farine de maïs, manioc, fonio — la base de votre cuisine":
    - /url: /catalogue?categorie=farines
    - img
    - heading "Farines & Poudres" [level=3]
    - paragraph: Farine de maïs, manioc, fonio — la base de votre cuisine
  - link "Voir tous les produits":
    - /url: /catalogue
    - text: Voir tous les produits
    - img
  - heading "Pourquoi nous choisir ?" [level=2]
  - paragraph: Nous mettons un point d'honneur à vous offrir une expérience d'achat authentique et responsable.
  - img
  - heading "100% Bio & Naturel" [level=3]
  - paragraph: Nos produits sont cultivés sans pesticides ni engrais chimiques, dans le respect des traditions agricoles locales.
  - img
  - heading "Du champ à votre table" [level=3]
  - paragraph: Nous travaillons directement avec les producteurs locaux pour vous garantir des produits frais et authentiques.
  - img
  - heading "Prix équitables" [level=3]
  - paragraph: Des prix justes pour les producteurs et accessibles pour vous, sans intermédiaires.
  - img
  - heading "Livraison à domicile" [level=3]
  - paragraph: Recevez vos produits où vous voulez, quand vous voulez. Livraison rapide sur tout Lomé.
  - img
  - heading "Emballages éco-responsables" [level=3]
  - paragraph: Des emballages recyclables et biodégradables pour préserver notre planète.
  - img
  - heading "Savoir-faire local" [level=3]
  - paragraph: Chaque produit raconte l'histoire de nos terroirs et du travail de nos agriculteurs.
  - heading "Top ventes" [level=2]
  - paragraph: Les produits préférés de nos clients
  - link "Voir tout":
    - /url: /catalogue
  - text: M
  - img
  - text: "4.8"
  - heading "Maïs blanc" [level=3]
  - paragraph: Région des Savanes, Togo
  - text: 350 FCFA / kilo
  - button "Ajouter au panier":
    - img
    - text: Ajouter au panier
  - text: M Promo
  - img
  - text: "4.9"
  - heading "Miel pur 1L" [level=3]
  - paragraph: Plateau, Togo
  - text: 4 200 FCFA 5 000 FCFA / litre
  - button "Ajouter au panier":
    - img
    - text: Ajouter au panier
  - text: H
  - img
  - text: "4.7"
  - heading "Haricot niébé" [level=3]
  - paragraph: Centrale, Togo
  - text: 800 FCFA / kilo
  - button "Ajouter au panier":
    - img
    - text: Ajouter au panier
  - text: H
  - img
  - text: "4.6"
  - heading "Huile rouge pure" [level=3]
  - paragraph: Maritime, Togo
  - text: 1 500 FCFA / litre
  - button "Ajouter au panier":
    - img
    - text: Ajouter au panier
  - img
  - text: Notre histoire
  - heading "Derrière chaque grain, des femmes et des hommes passionnés" [level=2]
  - paragraph: "Emi Market est né d'une conviction simple : valoriser le travail des producteurs locaux et offrir aux consommateurs des produits authentiques, directement du champ à la table."
  - paragraph: Chaque produit que vous achetez contribue à soutenir des familles d'agriculteurs dans les régions des Savanes, du Centre et du Plateau au Togo. Nous travaillons main dans la main avec plus de 150 producteurs pour garantir des pratiques agricoles durables et un revenu équitable.
  - img
  - blockquote:
    - paragraph: “Grâce à Emi Market, je peux vendre mon maïs à un prix juste sans passer par des intermédiaires. Mes enfants vont à l'école et ma famille vit mieux.”
    - text: KM Kossi Mensah Producteur de maïs, Savanes
  - heading "Ce que disent nos clients" [level=2]
  - paragraph: La satisfaction de nos clients est notre plus belle récompense.
  - img
  - img
  - img
  - img
  - img
  - img
  - paragraph: “Je reçois mon maïs et mon haricot chaque semaine. La qualité est incomparable et la livraison toujours à l'heure.”
  - text: AD Aminata Diallo Lomé
  - img
  - img
  - img
  - img
  - img
  - img
  - paragraph: “Le miel pur de chez Emi Market, c'est un délice. Mes enfants en raffolent au petit-déjeuner.”
  - text: KM Koffi Mensah Adidogomé
  - img
  - img
  - img
  - img
  - img
  - img
  - paragraph: “Enfin une plateforme qui valorise nos produits locaux ! L'huile rouge est exactement comme celle du marché, en mieux emballée.”
  - text: EK Estelle Komlan Tokoin
  - img
  - img
  - img
  - img
  - img
  - img
  - paragraph: “Je commande pour toute ma famille. Les prix sont très compétitifs et la livraison est gratuite à partir de 20 000 FCFA.”
  - text: PA Pierre Adjeoda Bè
  - heading "Notre impact social" [level=2]
  - paragraph: Chaque achat contribue à construire un avenir meilleur pour les communautés rurales.
  - text: 150+ Producteurs partenaires 12 Villages approvisionnés 5 000+ Commandes livrées 98% Clients satisfaits
- contentinfo:
  - img
  - heading "Restez connecté" [level=2]
  - paragraph: Recevez nos actualités, promotions et nouveaux produits directement dans votre boîte mail.
  - img
  - textbox "Prénom pour la newsletter" [disabled]:
    - /placeholder: Votre prénom (optionnel)
  - img
  - textbox "Email pour la newsletter" [disabled]:
    - /placeholder: Votre adresse email
    - text: test-1784967820299@example.com
  - button "Choisir mes catégories préférées (optionnel)":
    - img
    - text: Choisir mes catégories préférées (optionnel)
  - button "S'inscrire" [disabled]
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
> 26 |     await expect(footer.getByText(/merci/i).first()).toBeVisible({ timeout: 5000 });
     |                                                      ^ Error: expect(locator).toBeVisible() failed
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
  46 |     await expect(page.getByText(/désabonner/i)).toBeVisible();
  47 |   });
  48 | });
  49 | 
```