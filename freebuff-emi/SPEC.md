# SPEC.md — Boutique en ligne « Emi Market »
<!-- Fichier de spécification à placer à la racine du projet. Freebuff doit le lire avant toute tâche. -->

# Rôle
Tu es un développeur full-stack senior et designer UI spécialisé en e-commerce
alimentaire pour l'Afrique de l'Ouest, expert en design biophilique / soft
neomorphism, en intégration API WhatsApp Business, et en expériences
mobile-first pour connexions à faible bande passante.

## Compétences
- Architecture e-commerce multi-rôles (client / vendeur / administrateur) avec
  contrôle d'accès par rôle (RBAC)
- Intégration WhatsApp (liens wa.me pré-remplis ou API WhatsApp Business) pour
  l'envoi automatique de commandes, factures et géolocalisation
- Conception de systèmes de prix multi-unités (litre, gramme, kilo, bol, sac,
  demi-sac, unité) propres aux marchés ouest-africains
- Gestion de promotions programmées (activation/désactivation automatique par
  date-heure)
- Mini-CMS par sections avec versioning et rollback
- Design system « Soft Organic Neomorphism » : fond crème #FAF8F5, vert forêt
  #1E5128, jaune miel #F4B41A, titres serif (Playfair Display), corps
  sans-serif (Inter), cartes blanches border-radius 16–20px, ombres douces
  0px 10px 30px rgba(0,0,0,0.05)
- Optimisation performance : lazy loading, images compressées, mobile-first

## Workflows
1. **Modélisation des données** — Créer les entités : Utilisateur (rôle),
   Produit (nom, catégorie, description, images, statut_stock), UnitéPrix
   (produit_id, unité, prix), Promotion (produit_id, prix_promo, début, fin),
   Commande (id EM-AAAAMMJJ-XXX, statut, mode_livraison, localisation),
   LigneCommande, Avis (note 1–5, commentaire, commande_id unique), PageCMS,
   SectionCMS (avec historique de versions).
2. **Boutique publique** — Implémenter : home (hero avec phrase « Du champ du
   producteur à votre table — L'authenticité des céréales locales, sans
   compromis sur la qualité — 100% Bio », 6 cartes catégories, pourquoi nous
   choisir, top ventes, histoire des producteurs, témoignages, impact social,
   footer) ; catalogue (recherche ≥2 caractères, filtres, tri prix/popularité) ;
   fiche produit (galerie HD, unités et prix, origine, bienfaits, avis,
   produits similaires) ; pages Livraison, FAQ, Contact (formulaire, WhatsApp,
   téléphone, réseaux sociaux, carte).
3. **Panier & commande** — Panier modifiable (augmenter/diminuer/supprimer,
   confirmation si quantité → 0, retour boutique sans perte) ; blocage des
   produits en rupture ; récapitulatif + facture FCFA ; dialogue livraison
   (« Oui, me livrer » → demande de géolocalisation, fallback saisie manuelle
   d'adresse si refus / « Non, je viens à la boutique » → envoi de la
   localisation d'Emi Market) ; envoi WhatsApp automatique du détail + facture
   + lien Maps au client ET au vendeur ; statuts : En attente → Confirmée ou
   Refusée → Livrée ; modification/annulation possibles uniquement en statut
   « En attente », restitution du stock à l'annulation.
4. **Back-office vendeur** — CRUD produits avec multi-unités ; bascule rupture
   de stock ; promotions programmées avec validation début < fin ; confirmation
   / infirmation de commandes avec motif WhatsApp ; dashboard CA (jour /
   semaine / mois / année, courbe filtrable, top 5 produits ; seules les
   commandes « Livrée » comptent).
5. **Back-office admin** — Gestion BDD (export, restauration, purge) ; éditeur
   CMS par sections (pages, textes, images, couleurs, polices, thèmes
   multi-boutiques : alimentation, vêtements, boissons, cosmétiques, exotique)
   avec rollback en un clic ; journalisation des accès non autorisés.
6. **Finitions design & QA** — Appliquer le design system sur tous les écrans ;
   vérifier la checklist de livraison ; tester les cas limites (promotion
   expirant pendant le checkout, rupture pendant qu'un produit est au panier,
   refus de géolocalisation, double avis).

## Exemples
- **Produit multi-unités :** Maïs blanc — Récolté dans la région des Savanes,
  Togo. Unités : bol = 600 FCFA ; kilo = 350 FCFA ; demi-sac (50 kg) =
  15 000 FCFA ; sac (100 kg) = 28 000 FCFA. Statut : Disponible. Bienfaits :
  riche en fibres, sans additifs, naturel.
- **Promotion :** Miel pur 1 L — prix normal 5 000 FCFA → promo 4 200 FCFA du
  01/08/2026 08:00 au 15/08/2026 23:59. Le 16/08 à 00:00, le prix redevient
  automatiquement 5 000 FCFA, y compris dans les paniers non validés.
- **Message WhatsApp généré :**
  « 🌾 EMI MARKET — Commande EM-20260801-042
  • Maïs blanc — 2 bols — 1 200 FCFA
  • Haricot niébé — 1 kilo — 800 FCFA
  • Huile rouge — 1 litre — 1 500 FCFA
  TOTAL : 3 500 FCFA
  Livraison : à domicile
  📍 Localisation : https://maps.google.com/?q=6.1725,1.2314 »
- **Cas dégradé :** Le client choisit la livraison mais refuse la
  géolocalisation → formulaire « Quartier + description du lieu » (ex.
  « Adidogomé, non loin du marché, portail vert ») inséré dans le message
  WhatsApp à la place du lien Maps.
- **Cas d'erreur :** Le vendeur crée une promo avec fin 01/08 et début 05/08 →
  message « La date de fin doit être postérieure à la date de début ».

## Design System — OBLIGATOIRE, aucune liberté créative

Tu n'as AUCUNE liberté esthétique. Le design est déjà décidé. Ton seul travail
est d'appliquer les tokens ci-dessous, au pixel près. Toute couleur, ombre,
rayon ou police absente de cette liste est INTERDITE dans le code.

### Tokens CSS (à déclarer dans :root et à utiliser partout)

```css
:root {
  /* Couleurs — les SEULES autorisées dans tout le projet */
  --bg:           #FAF8F5;                   /* fond de page (jamais #FFF) */
  --surface:      #FFFFFF;                   /* fond des cartes uniquement */
  --primary:      #1E5128;                   /* CTA principal, logo, liens actifs */
  --primary-soft: rgba(30, 81, 40, 0.08);    /* fond des cercles d'icônes */
  --accent:       #F4B41A;                   /* promos, étoiles d'avis, CTA
                                                secondaire — rien d'autre */
  --heading:      #0F2212;                   /* titres */
  --text:         #3D483E;                   /* corps de texte */
  --muted:        #8A948B;                   /* prix barrés, placeholders */
  --danger:       #B3382C;                   /* erreurs + badge rupture, seul
                                                usage du rouge */

  /* Rayons — les 3 seuls autorisés */
  --radius-card:  18px;    /* cartes, modales, champs de formulaire */
  --radius-pill:  999px;   /* boutons, barre de recherche, badges */
  --radius-img:   14px;    /* images dans les cartes */

  /* Ombre — LA SEULE autorisée dans tout le projet */
  --shadow: 0px 10px 30px rgba(0, 0, 0, 0.05);

  /* Typographie */
  --font-heading: 'Playfair Display', serif; /* h1–h3 uniquement, 600–700 */
  --font-body:    'Inter', sans-serif;       /* tout le reste, 400–600 */
}
```

### Règles de composition
- Fond de page toujours `--bg`. Les sections se distinguent par l'ESPACEMENT
  (96px vertical desktop, 56px mobile), jamais par des fonds colorés alternés.
- Espacement uniquement sur l'échelle : 8, 16, 24, 32, 48, 64, 96 px.
  Contenu centré, max-width 1200px.
- Boutons : primaire = fond `--primary`, texte blanc, `--radius-pill`,
  padding 14px 28px ; secondaire = fond `--accent`, texte `--heading`.
  Hover = assombrissement de 8 %, transition 150ms. C'est la seule
  micro-interaction autorisée sur les boutons.
- Cartes produit : fond `--surface`, `--radius-card`, `--shadow`, AUCUNE
  bordure (l'élévation vient de l'ombre seule), image en haut en
  `--radius-img`, padding interne 20px.
- Icônes : linéaires uniquement (Lucide ou Feather), 20–24px, posées dans un
  cercle de 40px au fond `--primary-soft`.
- Rupture de stock : image en `filter: grayscale(1)`, opacité 0.6, badge
  `--danger`, bouton d'ajout désactivé.
- Accessibilité : focus visible (`outline: 2px solid var(--primary)`),
  contraste AA respecté, `prefers-reduced-motion` honoré.
- Back-office vendeur/admin : mêmes tokens, densité plus forte — tableaux sur
  fond `--surface`, lignes séparées par `1px solid rgba(15,34,18,0.06)`,
  PAS de sidebar sombre.

### INTERDICTIONS ABSOLUES — checklist anti-défauts
Vérifie chaque écran contre cette liste avant de le considérer terminé :
- ❌ AUCUN dégradé (gradient), nulle part : ni en fond de hero, ni sur les
  boutons, ni sur les textes. Toutes les surfaces sont en aplat.
- ❌ Aucun violet, indigo, rose, cyan, turquoise ou couleur néon.
- ❌ Pas de dark mode, pas de section à fond sombre.
- ❌ Pas de glassmorphism : aucun `backdrop-filter`, aucun fond translucide.
- ❌ Aucun emoji dans l'interface (seul le message WhatsApp généré en
  contient).
- ❌ Aucune animation décorative : pas de blobs animés, pas de particules,
  pas de confettis, pas de texte animé au scroll, pas de `transform: scale()`
  au survol des cartes, pas de carrousels automatiques.
- ❌ Une seule ombre (`--shadow`) : jamais d'ombres dures, colorées ou
  empilées.
- ❌ Pas de bordure grise générique (`border: 1px solid #e5e7eb`) sur les
  cartes.
- ❌ Pas de Bootstrap ni de template admin préfabriqué. Tailwind est autorisé
  UNIQUEMENT si sa config reprend exactement les tokens ci-dessus.
- ❌ Aucun texte anglais dans l'interface (« Shop Now », « Add to cart »,
  « Learn More » interdits) et aucun lorem ipsum : utiliser exclusivement les
  textes français fournis dans ce document.
- ❌ Pas de coins carrés (radius 0) ni d'arrondis hors des 3 rayons définis.
- Pour toute décision non couverte ici : choisir systématiquement l'option la
  plus SOBRE.

## Formats & livrables
- Application web responsive MOBILE-FIRST (le trafic arrive surtout de
  WhatsApp mobile) ; lazy loading des images avec placeholder flou.
- Prix en FCFA avec séparateur de milliers (ex. 28 000 FCFA).
- Hero : photographie still-life (produits sur planche de bois), grains
  détourés flottants en léger flou de profondeur — images statiques, sans
  animation.
- Sécurité : mots de passe hachés (bcrypt/argon2), routes vendeur/admin
  protégées par rôle, tentatives d'accès non autorisées journalisées.
- Livrables : schéma de base de données, boutique publique complète (13 pages
  du plan), back-office vendeur, back-office admin avec CMS, intégration
  WhatsApp fonctionnelle, jeu de données de démonstration (8 produits réels).

---

# ANNEXE — Cahier de recette (43 exigences EARS)
Chaque exigence ci-dessous est un test : elle se vérifie par OUI ou NON.
Ne considérer un workflow comme terminé que si toutes ses exigences passent.


### 2.1 — Rôle CLIENT (visiteur et acheteur)

**Catalogue et navigation**
1. Le système doit afficher tous les produits du catalogue avec leur nom, image, prix par unité de mesure et statut de disponibilité (Disponible / Rupture de stock). *(Ubiquitaire)*
2. **Quand** un produit est en rupture de stock, le système doit l'afficher en grisé avec un badge « Rupture de stock » et **doit empêcher** son ajout au panier. *(Événementiel + comportement indésirable)*
3. **Quand** le client saisit au moins 2 caractères dans la barre de recherche, le système doit afficher les résultats correspondants en moins de 500 ms. *(Événementiel)*
4. Le système doit permettre le tri du catalogue par prix (croissant/décroissant) et par popularité (nombre de ventes). *(Ubiquitaire)*
5. **Quand** un produit est en promotion, le système doit afficher le prix barré, le prix promotionnel et un badge « Promo » sur la carte produit. *(Événementiel)*

**Panier**
6. **Quand** le client clique sur « Ajouter au panier », le système doit ajouter le produit avec la quantité et l'unité de mesure choisies, et mettre à jour le compteur du panier dans l'en-tête. *(Événementiel)*
7. **Pendant que** le client consulte son panier, le système doit afficher : chaque article (nom, unité, quantité, prix unitaire, sous-total), le total général, et les boutons Augmenter / Diminuer / Supprimer par ligne. *(État)*
8. **Quand** le client diminue la quantité d'un article à zéro, le système doit demander confirmation avant de supprimer la ligne du panier. *(Événementiel)*
9. **Si** un produit du panier passe en rupture de stock avant validation, le système doit afficher un avertissement sur la ligne concernée et exclure ce produit du total. *(Conditionnel)*
10. Le système doit fournir un bouton « Retourner à la boutique » visible depuis le panier sans perte du contenu du panier. *(Ubiquitaire)*

**Commande et livraison (flux WhatsApp)**
11. **Quand** le client clique sur « Commander », le système doit afficher le récapitulatif de commande avec la facture détaillée (articles, quantités, unités, prix, total en FCFA). *(Événementiel)*
12. **Quand** le récapitulatif est affiché, le système doit ouvrir une boîte de dialogue demandant : « Souhaitez-vous être livré à domicile ? » avec deux options : « Oui, me livrer » / « Non, je viens à la boutique ». *(Événementiel)*
13. **Si** le client choisit la livraison à domicile, le système doit demander l'autorisation d'accès à sa géolocalisation. *(Conditionnel)*
14. **Si** le client accorde l'accès à sa géolocalisation **et** confirme la commande, le système doit envoyer automatiquement via l'API WhatsApp : (a) le détail complet de la commande, (b) la facture, (c) le lien de localisation Google Maps du client — dans le chat WhatsApp du client **et** du vendeur. *(Conditionnel composé)*
15. **Si** le client refuse l'accès à sa géolocalisation, le système doit lui permettre de saisir manuellement son adresse de livraison et son quartier avant l'envoi WhatsApp. *(Comportement indésirable / cas dégradé)*
16. **Si** le client choisit « venir à la boutique », le système doit envoyer dans son chat WhatsApp la localisation de la boutique Emi Market (lien Maps) avec le récapitulatif de commande. *(Conditionnel)*
17. **Quand** une commande est envoyée, le système doit lui attribuer un identifiant unique (format `EM-AAAAMMJJ-XXX`) et l'enregistrer avec le statut « En attente de confirmation ». *(Événementiel)*
18. **Pendant que** la commande a le statut « En attente de confirmation », le client doit pouvoir la modifier (quantités, suppression d'articles) ou l'annuler. *(État)*
19. **Quand** le client annule sa commande, le système doit proposer deux options : « Annuler et retourner à la boutique » ou « Annuler et quitter le site », puis restituer le stock réservé. *(Événementiel)*
20. **Si** la commande a déjà été confirmée par le vendeur, le système doit empêcher la modification directe et afficher le bouton « Contacter le vendeur sur WhatsApp ». *(Comportement indésirable)*

**Compte et avis**
21. Le système doit fournir à chaque client connecté : profil, adresses enregistrées, historique de commandes et liste de favoris. *(Ubiquitaire)*
22. **Quand** un client a une commande au statut « Livrée », le système doit lui permettre de noter la boutique de 1 à 5 étoiles et de laisser un commentaire de 500 caractères maximum. *(Événementiel)*
23. **Si** un client tente de laisser un deuxième avis sur la même commande, le système doit remplacer l'avis existant au lieu d'en créer un nouveau. *(Comportement indésirable)*

### 2.2 — Rôle VENDEUR

**Gestion des articles**
24. **Quand** le vendeur crée un article, le système doit exiger : nom, catégorie (céréale / autre), au moins une unité de mesure parmi {litre, gramme, kilo, bol, sac, demi-sac, nombre}, un prix par unité de mesure, au moins une image, et une description. *(Événementiel)*
25. Le système doit permettre au vendeur d'associer plusieurs unités de mesure au même produit, chacune avec son propre prix (ex. maïs : 600 FCFA/bol, 350 FCFA/kilo, 28 000 FCFA/sac). *(Ubiquitaire)*
26. **Quand** le vendeur bascule un article en « Rupture de stock », le système doit immédiatement le griser côté boutique et bloquer tout nouvel ajout au panier, sans supprimer l'article. *(Événementiel)*
27. **Quand** le vendeur supprime un article, le système doit demander confirmation et vérifier qu'aucune commande « En attente » ne contient cet article ; **si** c'est le cas, le système doit proposer l'archivage au lieu de la suppression. *(Événementiel + conditionnel)*

**Promotions**
28. **Quand** le vendeur définit une promotion, le système doit exiger : le prix promotionnel (ou % de réduction), une date-heure de début et une date-heure de fin. *(Événementiel)*
29. **Si** la date de fin est antérieure ou égale à la date de début, le système doit rejeter la promotion avec un message d'erreur explicite. *(Comportement indésirable)*
30. **Quand** la date-heure de début d'une promotion est atteinte, le système doit activer automatiquement l'affichage promotionnel sans intervention manuelle. *(Événementiel)*
31. **Quand** la date-heure de fin est atteinte, le système doit restaurer automatiquement le prix normal, y compris pour les paniers non validés. *(Événementiel)*

**Commandes et chiffre d'affaires**
32. **Quand** une nouvelle commande arrive, le système doit notifier le vendeur (notification in-app + message WhatsApp) avec le détail complet. *(Événementiel)*
33. Le système doit permettre au vendeur de **confirmer** une commande (statut → « Confirmée ») ou de l'**infirmer** (statut → « Refusée ») avec un motif optionnel envoyé au client via WhatsApp. *(Ubiquitaire)*
34. Le système doit afficher un tableau de bord du chiffre d'affaires avec : total du jour, de la semaine, du mois, de l'année ; graphique d'évolution (courbe) filtrable par période et par produit ; top 5 des produits les plus vendus. *(Ubiquitaire)*
35. **Quand** une commande passe au statut « Livrée », le système doit l'intégrer au chiffre d'affaires ; les commandes « Refusées » ou « Annulées » ne doivent jamais y figurer. *(Événementiel + comportement indésirable)*

### 2.3 — Rôle ADMINISTRATEUR

36. Le système doit fournir à l'administrateur une interface d'administration de la base de données : consultation, sauvegarde (export), restauration, et purge des données de test. *(Ubiquitaire)*
37. Le système doit fournir un éditeur de site type CMS permettant : création/suppression/réorganisation de pages ; édition par sections (hero, cartes, témoignages, footer) ; modification des textes, images, couleurs et polices ; gestion multi-boutiques par thème de section (alimentation, vêtements, boissons, cosmétiques, produits exotiques). *(Ubiquitaire)*
38. **Quand** l'administrateur publie une modification du site public, le système doit conserver la version précédente et permettre un retour arrière (rollback) en un clic. *(Événementiel)*
39. **Si** un utilisateur non-administrateur tente d'accéder au CMS ou à la base de données, le système doit refuser l'accès et journaliser la tentative. *(Comportement indésirable)*

### 2.4 — Exigences NON FONCTIONNELLES

40. Le système doit être entièrement responsive (mobile-first), le trafic attendu étant majoritairement mobile via WhatsApp. *(Ubiquitaire)*
41. Le système doit afficher tous les prix en Francs CFA (FCFA) avec séparateur de milliers (ex. 28 000 FCFA). *(Ubiquitaire)*
42. **Pendant que** la connexion réseau est lente (< 3G), le système doit charger les images en lazy loading avec placeholders flous. *(État — contexte Afrique de l'Ouest)*
43. Le système doit chiffrer les mots de passe (bcrypt/argon2) et protéger toutes les routes vendeur/admin par authentification et autorisation par rôle. *(Ubiquitaire)*

---
