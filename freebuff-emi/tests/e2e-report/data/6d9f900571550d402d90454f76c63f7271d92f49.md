# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Page d'accueil >> Affiche le hero avec le tagline et les CTA
- Location: tests\e2e\home.spec.ts:8:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Emi Market/i)
Expected: visible
Error: strict mode violation: getByText(/Emi Market/i) resolved to 6 elements:
    1) <span class="font-heading text-lg font-bold text-heading hidden sm:block">Emi Market</span> aka getByRole('link', { name: 'E Emi Market' })
    2) <p class="text-text/70 mb-6 leading-relaxed">Emi Market est né d'une conviction simple : valor…</p> aka getByText('Emi Market est né d\'une')
    3) <p class="text-sm text-text/80 italic leading-relaxed mb-3">“Grâce à Emi Market, je peux vendre mon maïs à un…</p> aka getByText('“Grâce à Emi Market, je peux')
    4) <p class="text-sm text-text/70 leading-relaxed pl-4">…</p> aka getByText('“Le miel pur de chez Emi')
    5) <span class="font-heading text-lg font-bold text-heading">Emi Market</span> aka getByRole('contentinfo').getByText('Emi Market', { exact: true })
    6) <p class="text-xs text-text/40">…</p> aka getByText('© 2026 Emi Market. Tous')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText(/Emi Market/i)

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
    - generic [ref=e25]:
      - generic [ref=e28]:
        - generic [ref=e29]: ️ Produits 100% Bio
        - heading "Du champ du producteur à votre table" [level=1] [ref=e31]
        - paragraph [ref=e32]: L'authenticité des céréales locales, sans compromis sur la qualité — 100% Bio
        - generic [ref=e33]:
          - link "Découvrir nos produits" [ref=e34] [cursor=pointer]:
            - /url: /catalogue
          - link "Notre histoire" [ref=e37] [cursor=pointer]:
            - /url: /histoire
      - generic [ref=e39]:
        - generic [ref=e40]:
          - heading "Nos catégories" [level=2] [ref=e41]
          - paragraph [ref=e42]: Des produits soigneusement sélectionnés auprès de producteurs locaux pour vous offrir le meilleur de nos terroirs.
        - generic [ref=e43]:
          - link [ref=e44] [cursor=pointer]:
            - /url: /catalogue?categorie=cereales
            - generic [ref=e45]:
              - heading "Céréales" [level=3] [ref=e56]
              - paragraph [ref=e57]: Maïs, riz, mil, sorgho — des récoltes locales sélectionnées
          - link [ref=e58] [cursor=pointer]:
            - /url: /catalogue?categorie=legumineuses
            - generic [ref=e59]:
              - heading "Légumineuses" [level=3] [ref=e64]
              - paragraph [ref=e65]: Haricot niébé, soja, arachide — riches en protéines
          - link [ref=e66] [cursor=pointer]:
            - /url: /catalogue?categorie=huiles
            - generic [ref=e67]:
              - heading "Huiles & Condiments" [level=3] [ref=e72]
              - paragraph [ref=e73]: Huile rouge, épices traditionnelles aux saveurs authentiques
          - link [ref=e74] [cursor=pointer]:
            - /url: /catalogue?categorie=miels
            - generic [ref=e75]:
              - heading "Miels & Sirops" [level=3] [ref=e79]
              - paragraph [ref=e80]: Miel pur de nos apiculteurs, 100% naturel
          - link [ref=e81] [cursor=pointer]:
            - /url: /catalogue?categorie=fruits-secs
            - generic [ref=e82]:
              - heading "Fruits secs" [level=3] [ref=e87]
              - paragraph [ref=e88]: Noix de cajou, dattes, amandes — concentrés d'énergie
          - link [ref=e89] [cursor=pointer]:
            - /url: /catalogue?categorie=farines
            - generic [ref=e90]:
              - heading "Farines & Poudres" [level=3] [ref=e97]
              - paragraph [ref=e98]: Farine de maïs, manioc, fonio — la base de votre cuisine
        - link "Voir tous les produits" [ref=e100] [cursor=pointer]:
          - /url: /catalogue
      - generic [ref=e104]:
        - generic [ref=e105]:
          - heading "Pourquoi nous choisir ?" [level=2] [ref=e106]
          - paragraph [ref=e107]: Nous mettons un point d'honneur à vous offrir une expérience d'achat authentique et responsable.
        - generic [ref=e108]:
          - generic [ref=e110]:
            - heading "100% Bio & Naturel" [level=3] [ref=e115]
            - paragraph [ref=e116]: Nos produits sont cultivés sans pesticides ni engrais chimiques, dans le respect des traditions agricoles locales.
          - generic [ref=e118]:
            - heading "Du champ à votre table" [level=3] [ref=e124]
            - paragraph [ref=e125]: Nous travaillons directement avec les producteurs locaux pour vous garantir des produits frais et authentiques.
          - generic [ref=e127]:
            - heading "Prix équitables" [level=3] [ref=e135]
            - paragraph [ref=e136]: Des prix justes pour les producteurs et accessibles pour vous, sans intermédiaires.
          - generic [ref=e138]:
            - heading "Livraison à domicile" [level=3] [ref=e145]
            - paragraph [ref=e146]: Recevez vos produits où vous voulez, quand vous voulez. Livraison rapide sur tout Lomé.
          - generic [ref=e148]:
            - heading "Emballages éco-responsables" [level=3] [ref=e157]
            - paragraph [ref=e158]: Des emballages recyclables et biodégradables pour préserver notre planète.
          - generic [ref=e160]:
            - heading "Savoir-faire local" [level=3] [ref=e164]
            - paragraph [ref=e165]: Chaque produit raconte l'histoire de nos terroirs et du travail de nos agriculteurs.
      - generic [ref=e167]:
        - generic [ref=e168]:
          - generic [ref=e169]:
            - heading "Top ventes" [level=2] [ref=e170]
            - paragraph [ref=e171]: Les produits préférés de nos clients
          - link "Voir tout" [ref=e172] [cursor=pointer]:
            - /url: /catalogue
        - generic [ref=e173]:
          - generic [ref=e174]:
            - generic [ref=e175]:
              - generic [ref=e176]: M
              - generic [ref=e178]: "4.8"
            - generic [ref=e182]:
              - heading "Maïs blanc" [level=3] [ref=e183]
              - paragraph [ref=e184]: Région des Savanes, Togo
              - generic [ref=e185]:
                - generic [ref=e186]: 350 FCFA
                - generic [ref=e187]: / kilo
              - button "Ajouter au panier" [ref=e188] [cursor=pointer]
          - generic [ref=e193]:
            - generic [ref=e194]:
              - generic [ref=e195]: M
              - generic [ref=e197]: Promo
              - generic [ref=e199]: "4.9"
            - generic [ref=e203]:
              - heading "Miel pur 1L" [level=3] [ref=e204]
              - paragraph [ref=e205]: Plateau, Togo
              - generic [ref=e206]:
                - generic [ref=e207]: 4 200 FCFA
                - generic [ref=e208]: 5 000 FCFA
                - generic [ref=e209]: / litre
              - button "Ajouter au panier" [ref=e210] [cursor=pointer]
          - generic [ref=e215]:
            - generic [ref=e216]:
              - generic [ref=e217]: H
              - generic [ref=e219]: "4.7"
            - generic [ref=e223]:
              - heading "Haricot niébé" [level=3] [ref=e224]
              - paragraph [ref=e225]: Centrale, Togo
              - generic [ref=e226]:
                - generic [ref=e227]: 800 FCFA
                - generic [ref=e228]: / kilo
              - button "Ajouter au panier" [ref=e229] [cursor=pointer]
          - generic [ref=e234]:
            - generic [ref=e235]:
              - generic [ref=e236]: H
              - generic [ref=e238]: "4.6"
            - generic [ref=e242]:
              - heading "Huile rouge pure" [level=3] [ref=e243]
              - paragraph [ref=e244]: Maritime, Togo
              - generic [ref=e245]:
                - generic [ref=e246]: 1 500 FCFA
                - generic [ref=e247]: / litre
              - button "Ajouter au panier" [ref=e248] [cursor=pointer]
      - generic [ref=e267]:
        - text: Notre histoire
        - heading "Derrière chaque grain, des femmes et des hommes passionnés" [level=2] [ref=e268]
        - paragraph [ref=e269]: "Emi Market est né d'une conviction simple : valoriser le travail des producteurs locaux et offrir aux consommateurs des produits authentiques, directement du champ à la table."
        - paragraph [ref=e270]: Chaque produit que vous achetez contribue à soutenir des familles d'agriculteurs dans les régions des Savanes, du Centre et du Plateau au Togo. Nous travaillons main dans la main avec plus de 150 producteurs pour garantir des pratiques agricoles durables et un revenu équitable.
        - blockquote [ref=e275]:
          - paragraph [ref=e276]: “Grâce à Emi Market, je peux vendre mon maïs à un prix juste sans passer par des intermédiaires. Mes enfants vont à l'école et ma famille vit mieux.”
          - generic [ref=e277]:
            - generic [ref=e278]: KM
            - generic [ref=e279]:
              - text: Kossi Mensah
              - generic [ref=e280]: Producteur de maïs, Savanes
      - generic [ref=e282]:
        - generic [ref=e283]:
          - heading "Ce que disent nos clients" [level=2] [ref=e284]
          - paragraph [ref=e285]: La satisfaction de nos clients est notre plus belle récompense.
        - generic [ref=e286]:
          - generic [ref=e288]:
            - paragraph [ref=e304]: “Je reçois mon maïs et mon haricot chaque semaine. La qualité est incomparable et la livraison toujours à l'heure.”
            - generic [ref=e305]:
              - generic [ref=e306]: AD
              - generic [ref=e307]:
                - text: Aminata Diallo
                - generic [ref=e308]: Lomé
          - generic [ref=e310]:
            - paragraph [ref=e326]: “Le miel pur de chez Emi Market, c'est un délice. Mes enfants en raffolent au petit-déjeuner.”
            - generic [ref=e327]:
              - generic [ref=e328]: KM
              - generic [ref=e329]:
                - text: Koffi Mensah
                - generic [ref=e330]: Adidogomé
          - generic [ref=e332]:
            - paragraph [ref=e348]: “Enfin une plateforme qui valorise nos produits locaux ! L'huile rouge est exactement comme celle du marché, en mieux emballée.”
            - generic [ref=e349]:
              - generic [ref=e350]: EK
              - generic [ref=e351]:
                - text: Estelle Komlan
                - generic [ref=e352]: Tokoin
          - generic [ref=e354]:
            - paragraph [ref=e370]: “Je commande pour toute ma famille. Les prix sont très compétitifs et la livraison est gratuite à partir de 20 000 FCFA.”
            - generic [ref=e371]:
              - generic [ref=e372]: PA
              - generic [ref=e373]:
                - text: Pierre Adjeoda
                - generic [ref=e374]: Bè
      - generic [ref=e376]:
        - heading "Notre impact social" [level=2] [ref=e377]
        - paragraph [ref=e378]: Chaque achat contribue à construire un avenir meilleur pour les communautés rurales.
        - generic [ref=e379]:
          - generic [ref=e380]:
            - generic [ref=e381]: 150+
            - generic [ref=e382]: Producteurs partenaires
          - generic [ref=e383]:
            - generic [ref=e384]: "12"
            - generic [ref=e385]: Villages approvisionnés
          - generic [ref=e386]:
            - generic [ref=e387]: 5 000+
            - generic [ref=e388]: Commandes livrées
          - generic [ref=e389]:
            - generic [ref=e390]: 98%
            - generic [ref=e391]: Clients satisfaits
  - contentinfo [ref=e392]:
    - generic [ref=e395]:
      - heading "Restez connecté" [level=2] [ref=e399]
      - paragraph [ref=e400]: Recevez nos actualités, promotions et nouveaux produits directement dans votre boîte mail.
      - generic [ref=e402]:
        - textbox "Prénom pour la newsletter" [ref=e404]:
          - /placeholder: Votre prénom (optionnel)
        - textbox "Email pour la newsletter" [ref=e406]:
          - /placeholder: Votre adresse email
        - button "Choisir mes catégories préférées (optionnel)" [ref=e407] [cursor=pointer]
        - button "S'inscrire" [ref=e410] [cursor=pointer]
    - generic [ref=e415]:
      - generic [ref=e416]:
        - generic [ref=e417]:
          - generic [ref=e418]: E
          - generic [ref=e420]: Emi Market
        - paragraph [ref=e421]: Du champ du producteur à votre table. Des produits 100% bio, cultivés dans le respect des traditions.
        - generic [ref=e422]:
          - link "Facebook" [ref=e423] [cursor=pointer]:
            - /url: https://facebook.com/emimarket
          - link "Instagram" [ref=e426] [cursor=pointer]:
            - /url: https://instagram.com/emimarket
          - link "WhatsApp" [ref=e430] [cursor=pointer]:
            - /url: https://wa.me/22890000000
      - generic [ref=e434]:
        - heading "Navigation" [level=3] [ref=e435]
        - list [ref=e436]:
          - listitem [ref=e437]:
            - link "Accueil" [ref=e438] [cursor=pointer]:
              - /url: /
          - listitem [ref=e439]:
            - link "Catalogue" [ref=e440] [cursor=pointer]:
              - /url: /catalogue
          - listitem [ref=e441]:
            - link "Livraison" [ref=e442] [cursor=pointer]:
              - /url: /livraison
          - listitem [ref=e443]:
            - link "FAQ" [ref=e444] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=e445]:
            - link "Contact" [ref=e446] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e447]:
        - heading "Catégories" [level=3] [ref=e448]
        - list [ref=e449]:
          - listitem [ref=e450]:
            - link "Céréales" [ref=e451] [cursor=pointer]:
              - /url: /catalogue?categorie=cereales
          - listitem [ref=e452]:
            - link "Légumineuses" [ref=e453] [cursor=pointer]:
              - /url: /catalogue?categorie=legumineuses
          - listitem [ref=e454]:
            - link "Huiles & Condiments" [ref=e455] [cursor=pointer]:
              - /url: /catalogue?categorie=huiles
          - listitem [ref=e456]:
            - link "Miels & Sirops" [ref=e457] [cursor=pointer]:
              - /url: /catalogue?categorie=miels
          - listitem [ref=e458]:
            - link "Fruits secs" [ref=e459] [cursor=pointer]:
              - /url: /catalogue?categorie=fruits-secs
          - listitem [ref=e460]:
            - link "Farines & Poudres" [ref=e461] [cursor=pointer]:
              - /url: /catalogue?categorie=farines
      - generic [ref=e462]:
        - heading "Contact" [level=3] [ref=e463]
        - list [ref=e464]:
          - listitem [ref=e465]:
            - link "contact@emi-market.com" [ref=e466] [cursor=pointer]:
              - /url: mailto:contact@emi-market.com
          - listitem [ref=e470]:
            - link "+22890000000" [ref=e471] [cursor=pointer]:
              - /url: tel:+22890000000
          - listitem [ref=e474]:
            - generic [ref=e478]: Adidogomé, Lomé, Togo
    - generic [ref=e480]:
      - paragraph [ref=e481]: © 2026 Emi Market. Tous droits réservés.
      - generic [ref=e482]:
        - link "Mentions légales" [ref=e483] [cursor=pointer]:
          - /url: /mentions-legales
        - link "Confidentialité" [ref=e484] [cursor=pointer]:
          - /url: /confidentialite
        - link "CGV" [ref=e485] [cursor=pointer]:
          - /url: /cgv
  - alert [ref=e486]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Page d\'accueil', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/');
  6  |   });
  7  | 
  8  |   test('Affiche le hero avec le tagline et les CTA', async ({ page }) => {
  9  |     await expect(page.locator('h1')).toBeVisible();
> 10 |     await expect(page.getByText(/Emi Market/i)).toBeVisible();
     |                                                 ^ Error: expect(locator).toBeVisible() failed
  11 |     await expect(page.getByRole('link', { name: /Catalogue/i }).first()).toBeVisible();
  12 |     await expect(page.getByRole('link', { name: /WhatsApp/i }).first()).toBeVisible();
  13 |   });
  14 | 
  15 |   test('Affiche les sections principales', async ({ page }) => {
  16 |     // Catégories
  17 |     await expect(page.getByText(/Nos catégories/i)).toBeVisible();
  18 | 
  19 |     // Pourquoi nous
  20 |     await expect(page.getByText(/Pourquoi choisir/i)).toBeVisible();
  21 | 
  22 |     // Top ventes
  23 |     await expect(page.getByText(/Top ventes/i)).toBeVisible();
  24 | 
  25 |     // Témoignages
  26 |     await expect(page.getByText(/Ils nous font confiance/i)).toBeVisible();
  27 |   });
  28 | 
  29 |   test('Les liens de navigation fonctionnent', async ({ page }) => {
  30 |     await page.getByRole('link', { name: /Catalogue/i }).first().click();
  31 |     await expect(page).toHaveURL(/\/catalogue/);
  32 |   });
  33 | });
  34 | 
```