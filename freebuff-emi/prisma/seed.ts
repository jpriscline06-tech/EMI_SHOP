import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seed...\n');

  // ── Nettoyage ──────────────────────────────
  await prisma.$transaction([
    prisma.favorite.deleteMany(),
    prisma.review.deleteMany(),
    prisma.orderLine.deleteMany(),
    prisma.order.deleteMany(),
    prisma.promotion.deleteMany(),
    prisma.unitPrice.deleteMany(),
    prisma.product.deleteMany(),
    prisma.category.deleteMany(),
    prisma.address.deleteMany(),
    prisma.user.deleteMany(),
    prisma.newsletter.deleteMany(),
    prisma.accessLog.deleteMany(),
  ]);

  // ── Nettoyage VendeurProfile ────────────────────
  await prisma.vendeurProfile.deleteMany();

  console.log('✅ Base de données nettoyée.\n');

  // ── Utilisateurs ────────────────────────────
  const password = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.create({
    data: {
      name: 'Admin Emi Market',
      email: 'admin@emi-market.com',
      password,
      role: 'ADMIN',
      phone: '+22890000000',
    },
  });

  const vendeur1 = await prisma.user.create({
    data: {
      name: 'Kossi Mensah',
      email: 'kossi@emi-market.com',
      password,
      role: 'VENDEUR',
      phone: '+22890123456',
    },
  });

  const vendeur2 = await prisma.user.create({
    data: {
      name: 'Afiwa Doulé',
      email: 'afiwa@emi-market.com',
      password,
      role: 'VENDEUR',
      phone: '+22890234567',
    },
  });

  const vendeur3 = await prisma.user.create({
    data: {
      name: 'Komlan Adjeoda',
      email: 'komlan@emi-market.com',
      password,
      role: 'VENDEUR',
      phone: '+22890345678',
    },
  });

  const vendeur4 = await prisma.user.create({
    data: {
      name: 'Mawuko Sika',
      email: 'mawuko@emi-market.com',
      password,
      role: 'VENDEUR',
      phone: '+22890456789',
    },
  });

  const client = await prisma.user.create({
    data: {
      name: 'Aminata Diallo',
      email: 'client@emi-market.com',
      password,
      role: 'CLIENT',
      phone: '+22890987654',
    },
  });

  // ── Profils Vendeurs ──────────────────────────────
  const p1 = await prisma.vendeurProfile.create({
    data: {
      userId: vendeur1.id,
      slug: 'kossi-mensah',
      shopName: "Ferme Kossi",
      bio: "Producteur de céréales bio depuis 15 ans dans la région des Savanes. Je cultive du maïs, du riz et du mil dans le respect des traditions ancestrales, sans aucun pesticide.",
      location: 'Région des Savanes, Togo',
      latitude: 10.0,
      longitude: 1.0,
      phone: '+22890123456',
      email: 'kossi@ferme-kossi.com',
      yearsActive: 15,
      rating: 4.8,
      totalSales: 1250,
      certifications: JSON.stringify(['Agriculture Biologique', 'Commerce Équitable']),
    },
  });

  const p2 = await prisma.vendeurProfile.create({
    data: {
      userId: vendeur2.id,
      slug: 'afiwa-doule',
      shopName: 'Huiles & Miels Afiwa',
      bio: "Artisane spécialisée dans l'extraction d'huile rouge pure et la récolte de miel sauvage. Je travaille avec les apiculteurs du Plateau pour vous offrir des produits authentiques.",
      location: 'Région du Plateau, Togo',
      latitude: 7.5,
      longitude: 1.2,
      phone: '+22890234567',
      email: 'afiwa@huiles-afiwa.com',
      yearsActive: 8,
      rating: 4.9,
      totalSales: 870,
      certifications: JSON.stringify(['100% Bio', 'Produit Local', 'Sans additifs']),
    },
  });

  const p3 = await prisma.vendeurProfile.create({
    data: {
      userId: vendeur3.id,
      slug: 'komlan-adjeoda',
      shopName: "Légumineuses du Centre",
      bio: "Producteur de légumineuses dans la région Centrale. Haricot niébé, arachide et soja sont ma spécialité. Je cultive en famille depuis 20 ans sur 10 hectares.",
      location: 'Région Centrale, Togo',
      latitude: 8.5,
      longitude: 1.0,
      phone: '+22890345678',
      email: 'komlan@legumineuses-centre.com',
      yearsActive: 20,
      rating: 4.7,
      totalSales: 650,
      certifications: JSON.stringify(['Agriculture Biologique', 'Sans OGM', 'Commerce Équitable']),
    },
  });

  const p4 = await prisma.vendeurProfile.create({
    data: {
      userId: vendeur4.id,
      slug: 'mawuko-sika',
      shopName: 'Moulins Mawuko',
      bio: "Artisan meunier depuis 12 ans. Je transforme le maïs, le mil et le fonio en farines fines de grande qualité. Ma production est 100% artisanale et sans additifs.",
      location: 'Région Maritime, Togo',
      latitude: 6.3,
      longitude: 1.5,
      phone: '+22890456789',
      email: 'mawuko@moulins-mawuko.com',
      yearsActive: 12,
      rating: 4.6,
      totalSales: 430,
      certifications: JSON.stringify(['Produit Local', 'Sans additifs', 'Artisanal']),
    },
  });

  console.log('✅ Utilisateurs créés :');
  console.log(`   • Admin  → admin@emi-market.com / password123`);
  console.log(`   • Vendeur 1 → kossi@emi-market.com / password123`);
  console.log(`   • Vendeur 2 → afiwa@emi-market.com / password123`);
  console.log(`   • Vendeur 3 → komlan@emi-market.com / password123`);
  console.log(`   • Vendeur 4 → mawuko@emi-market.com / password123`);
  console.log(`   • Client → client@emi-market.com / password123\n`);

  // ── Catégories ──────────────────────────────
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Céréales', slug: 'cereales', image: '/images/categorie-cereales.jpg' } }),
    prisma.category.create({ data: { name: 'Légumineuses', slug: 'legumineuses', image: '/images/categorie-legumineuses.jpg' } }),
    prisma.category.create({ data: { name: 'Huiles & Condiments', slug: 'huiles', image: '/images/categorie-huiles.jpg' } }),
    prisma.category.create({ data: { name: 'Miels & Sirops', slug: 'miels', image: '/images/categorie-miels.jpg' } }),
    prisma.category.create({ data: { name: 'Fruits secs', slug: 'fruits-secs', image: '/images/categorie-fruits-secs.jpg' } }),
    prisma.category.create({ data: { name: 'Farines & Poudres', slug: 'farines', image: '/images/categorie-farines.jpg' } }),
  ]);

  console.log('✅ Catégories créées.\n');

  // ── Produits ────────────────────────────────

  // 1. Maïs blanc — Vendeur: Kossi
  const mais = await prisma.product.create({
    data: {
      name: 'Maïs blanc',
      slug: 'mais-blanc',
      description:
        'Maïs blanc de première qualité, récolté dans la région des Savanes au Togo. Cultivé sans pesticides ni engrais chimiques, ce maïs est idéal pour la préparation de pâtes, bouillies et farines. Riche en fibres et en nutriments essentiels.',
      categoryId: categories[0].id,
      vendeurId: p1.id,
      images: JSON.stringify(['/images/mais-blanc.jpg']),
      origin: 'Région des Savanes, Togo',
      benefits:
        'Riche en fibres alimentaires, source d\'énergie naturelle, sans additifs ni conservateurs, idéal pour une alimentation saine et équilibrée.',
      stockStatus: 'DISPONIBLE',
      salesCount: 156,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: mais.id, unit: 'BOL', price: 600 },
      { productId: mais.id, unit: 'KILO', price: 350 },
      { productId: mais.id, unit: 'DEMI_SAC', price: 15000 },
      { productId: mais.id, unit: 'SAC', price: 28000 },
    ],
  });

  // 2. Haricot niébé — Vendeur: Komlan
  const haricot = await prisma.product.create({
    data: {
      name: 'Haricot niébé',
      slug: 'haricot-niebe',
      description:
        'Haricot niébé cultivé dans la région Centrale du Togo. Riche en protéines végétales, il est un aliment de base dans la cuisine ouest-africaine. Parfait pour les sauces, ragoûts et accompagnements.',
      categoryId: categories[1].id,
      vendeurId: p3.id,
      images: JSON.stringify(['/images/haricot.jpg']),
      origin: 'Région Centrale, Togo',
      benefits:
        'Riche en protéines végétales, source de fer et de vitamines B, excellent pour la santé cardiovasculaire.',
      stockStatus: 'DISPONIBLE',
      salesCount: 98,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: haricot.id, unit: 'KILO', price: 800 },
      { productId: haricot.id, unit: 'SAC', price: 45000 },
    ],
  });

  // 3. Huile rouge pure — Vendeur: Afiwa
  const huileRouge = await prisma.product.create({
    data: {
      name: 'Huile rouge pure',
      slug: 'huile-rouge-pure',
      description:
        'Huile de palme rouge traditionnelle, extraite artisanalement dans la région Maritime. Riche en bêta-carotène et en vitamines, elle est essentielle dans la cuisine ouest-africaine pour ses saveurs authentiques.',
      categoryId: categories[2].id,
      vendeurId: p2.id,
      images: JSON.stringify(['/images/huile-rouge.jpg']),
      origin: 'Région Maritime, Togo',
      benefits:
        'Riche en vitamine A et E, antioxydants naturels, sans additifs ni colorants, produit artisanal.',
      stockStatus: 'DISPONIBLE',
      salesCount: 87,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: huileRouge.id, unit: 'LITRE', price: 1500 },
      { productId: huileRouge.id, unit: 'NOMBRE', price: 500 },
    ],
  });

  // 4. Miel pur 1L — Vendeur: Afiwa
  const miel = await prisma.product.create({
    data: {
      name: 'Miel pur 1L',
      slug: 'miel-pur',
      description:
        'Miel pur récolté sur les hauts plateaux du Togo. Produit par des apiculteurs locaux selon des méthodes traditionnelles respectueuses des abeilles. Un goût floral unique, 100% naturel sans sucre ajouté.',
      categoryId: categories[3].id,
      vendeurId: p2.id,
      images: JSON.stringify(['/images/miel.jpg']),
      origin: 'Plateau, Togo',
      benefits:
        'Antibactérien naturel, riche en antioxydants, apaise les maux de gorge, énergie naturelle.',
      stockStatus: 'DISPONIBLE',
      salesCount: 142,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: miel.id, unit: 'LITRE', price: 5000 },
      { productId: miel.id, unit: 'NOMBRE', price: 1000 },
    ],
  });

  // Promotion sur le miel
  await prisma.promotion.create({
    data: {
      productId: miel.id,
      promoPrice: 4200,
      startDate: new Date('2026-08-01T08:00:00Z'),
      endDate: new Date('2026-08-15T23:59:00Z'),
    },
  });

  // 5. Noix de cajou — Vendeur: Komlan
  const noixCajou = await prisma.product.create({
    data: {
      name: 'Noix de cajou grillées',
      slug: 'noix-de-cajou',
      description:
        'Noix de cajou de première qualité, grillées à sec et légèrement salées. Provenant des plantations de la région Centrale, elles sont riches en nutriments et parfaites pour l\'apéritif.',
      categoryId: categories[4].id,
      vendeurId: p3.id,
      images: JSON.stringify(['/images/noix-cajou.jpg']),
      origin: 'Région Centrale, Togo',
      benefits:
        'Riches en bonnes graisses, source de magnésium et de zinc, excellent en-cas énergétique.',
      stockStatus: 'DISPONIBLE',
      salesCount: 65,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: noixCajou.id, unit: 'GRAMME', price: 250 },
      { productId: noixCajou.id, unit: 'KILO', price: 5000 },
    ],
  });

  // 6. Farine de maïs fine — Vendeur: Mawuko
  const farineMais = await prisma.product.create({
    data: {
      name: 'Farine de maïs fine',
      slug: 'farine-de-mais',
      description:
        'Farine de maïs finement moulue, idéale pour la préparation de pâtes, bouillies et pâtisseries. Issue de maïs blanc cultivé dans les Savanes. Sans additifs ni conservateurs.',
      categoryId: categories[5].id,
      vendeurId: p4.id,
      images: JSON.stringify(['/images/farine-mais.jpg']),
      origin: 'Région des Savanes, Togo',
      benefits:
        'Sans gluten, riche en fibres, facile à digérer, polyvalente en cuisine.',
      stockStatus: 'DISPONIBLE',
      salesCount: 73,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: farineMais.id, unit: 'KILO', price: 400 },
      { productId: farineMais.id, unit: 'SAC', price: 18000 },
    ],
  });

  // 7. Riz long grain — Vendeur: Kossi
  const riz = await prisma.product.create({
    data: {
      name: 'Riz long grain',
      slug: 'riz-long-grain',
      description:
        'Riz long grain cultivé dans les plaines irriguées de la région Maritime. Un riz parfumé et savoureux, idéal pour accompagner tous vos plats. Récolté et séché naturellement.',
      categoryId: categories[0].id,
      vendeurId: p1.id,
      images: JSON.stringify(['/images/riz.jpg']),
      origin: 'Région Maritime, Togo',
      benefits:
        'Source d\'énergie, sans gluten, facile à cuisiner, grain long et léger.',
      stockStatus: 'DISPONIBLE',
      salesCount: 112,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: riz.id, unit: 'KILO', price: 600 },
      { productId: riz.id, unit: 'SAC', price: 25000 },
    ],
  });

  // 8. Arachide décortiquée — Vendeur: Mawuko
  const arachide = await prisma.product.create({
    data: {
      name: 'Arachide décortiquée',
      slug: 'arachide-decortiquee',
      description:
        'Arachides décortiquées de qualité supérieure, cultivées dans la région Centrale. Idéales pour la fabrication de pâte d\'arachide, sauces et pâtisseries. 100% naturelles.',
      categoryId: categories[1].id,
      vendeurId: p4.id,
      images: JSON.stringify(['/images/arachide.jpg']),
      origin: 'Région Centrale, Togo',
      benefits:
        'Riches en protéines végétales, source de magnésium et de vitamine E, excellentes pour la santé.',
      stockStatus: 'DISPONIBLE',
      salesCount: 54,
    },
  });

  await prisma.unitPrice.createMany({
    data: [
      { productId: arachide.id, unit: 'KILO', price: 900 },
      { productId: arachide.id, unit: 'SAC', price: 35000 },
    ],
  });

  console.log('✅ 8 produits créés avec leurs unités de prix.');
  console.log(`\n📦 Produits :`);
  console.log(`   • Maïs blanc (bol: 600 FCFA, kilo: 350 FCFA, demi-sac: 15 000 FCFA, sac: 28 000 FCFA)`);
  console.log(`   • Haricot niébé (kilo: 800 FCFA, sac: 45 000 FCFA)`);
  console.log(`   • Huile rouge pure (litre: 1 500 FCFA)`);
  console.log(`   • Miel pur 1L (litre: 5 000 FCFA → promo: 4 200 FCFA du 01/08 au 15/08)`);
  console.log(`   • Noix de cajou grillées (kilo: 5 000 FCFA)`);
  console.log(`   • Farine de maïs fine (kilo: 400 FCFA, sac: 18 000 FCFA)`);
  console.log(`   • Riz long grain (kilo: 600 FCFA, sac: 25 000 FCFA)`);
  console.log(`   • Arachide décortiquée (kilo: 900 FCFA, sac: 35 000 FCFA)`);

  console.log('\n👤 Vendeurs créés :');
  console.log(`   • Kossi Mensah — Ferme Kossi (Céréales)`);
  console.log(`   • Afiwa Doulé — Huiles & Miels Afiwa (Huiles, Miels)`);
  console.log(`   • Komlan Adjeoda — Légumineuses du Centre (Légumineuses, Fruits secs)`);
  console.log(`   • Mawuko Sika — Moulins Mawuko (Farines, Arachide)`);

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('🌱 Seed terminé avec succès !');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

main()
  .catch((e) => {
    console.error('❌ Erreur seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
