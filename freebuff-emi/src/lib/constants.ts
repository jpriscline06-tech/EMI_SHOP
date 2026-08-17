export const SITE_NAME = 'Emi Market';
export const SITE_TAGLINE = "Du champ du producteur à votre table — L'authenticité des céréales locales, sans compromis sur la qualité — 100% Bio";
export const SITE_DESCRIPTION = 'Céréales bio du producteur à votre table';

export const WHATSAPP_NUMBER = '+22890000000';
export const PHONE_NUMBER = '+22890000000';
export const EMAIL = 'contact@emi-market.com';

export const EMI_MAP_COORDS = {
  lat: 6.1725,
  lng: 1.2314,
  address: 'Adidogomé, Lomé, Togo',
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/emimarket',
  instagram: 'https://instagram.com/emimarket',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`,
};

export const CATEGORIES = [
  { name: 'Céréales', slug: 'cereales', description: 'Maïs, riz, mil, sorgho — des récoltes locales sélectionnées', icon: 'Wheat' },
  { name: 'Légumineuses', slug: 'legumineuses', description: 'Haricot niébé, soja, arachide — riches en protéines', icon: 'Bean' },
  { name: 'Huiles & Condiments', slug: 'huiles', description: 'Huile rouge, épices traditionnelles aux saveurs authentiques', icon: 'Droplets' },
  { name: 'Miels & Sirops', slug: 'miels', description: 'Miel pur de nos apiculteurs, 100% naturel', icon: 'Beaker' },
  { name: 'Fruits secs', slug: 'fruits-secs', description: 'Noix de cajou, dattes, amandes — concentrés d\'énergie', icon: 'Apple' },
  { name: 'Farines & Poudres', slug: 'farines', description: 'Farine de maïs, manioc, fonio — la base de votre cuisine', icon: 'Flour' },
];

export const WHY_US = [
  {
    title: '100% Bio & Naturel',
    description: 'Nos produits sont cultivés sans pesticides ni engrais chimiques, dans le respect des traditions agricoles locales.',
    icon: 'Leaf',
  },
  {
    title: 'Du champ à votre table',
    description: 'Nous travaillons directement avec les producteurs locaux pour vous garantir des produits frais et authentiques.',
    icon: 'Farm',
  },
  {
    title: 'Prix équitables',
    description: 'Des prix justes pour les producteurs et accessibles pour vous, sans intermédiaires.',
    icon: 'HandCoins',
  },
  {
    title: 'Livraison à domicile',
    description: 'Recevez vos produits où vous voulez, quand vous voulez. Livraison rapide sur tout Lomé.',
    icon: 'Truck',
  },
  {
    title: 'Emballages éco-responsables',
    description: 'Des emballages recyclables et biodégradables pour préserver notre planète.',
    icon: 'Recycle',
  },
  {
    title: 'Savoir-faire local',
    description: 'Chaque produit raconte l\'histoire de nos terroirs et du travail de nos agriculteurs.',
    icon: 'Heart',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Aminata Diallo',
    location: 'Lomé',
    text: 'Je reçois mon maïs et mon haricot chaque semaine. La qualité est incomparable et la livraison toujours à l\'heure.',
    rating: 5,
  },
  {
    name: 'Koffi Mensah',
    location: 'Adidogomé',
    text: 'Le miel pur de chez Emi Market, c\'est un délice. Mes enfants en raffolent au petit-déjeuner.',
    rating: 5,
  },
  {
    name: 'Estelle Komlan',
    location: 'Tokoin',
    text: 'Enfin une plateforme qui valorise nos produits locaux ! L\'huile rouge est exactement comme celle du marché, en mieux emballée.',
    rating: 5,
  },
  {
    name: 'Pierre Adjeoda',
    location: 'Bè',
    text: 'Je commande pour toute ma famille. Les prix sont très compétitifs et la livraison est gratuite à partir de 20 000 FCFA.',
    rating: 5,
  },
];

export const IMPACT_STATS = [
  { value: '150+', label: 'Producteurs partenaires' },
  { value: '12', label: 'Villages approvisionnés' },
  { value: '5 000+', label: 'Commandes livrées' },
  { value: '98%', label: 'Clients satisfaits' },
];

export const NAV_LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Livraison', href: '/livraison' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export function formatPrice(price: number): string {
  return `${price.toLocaleString('fr-FR')} FCFA`;
}
