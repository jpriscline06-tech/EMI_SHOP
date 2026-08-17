'use client';

import { useState } from 'react';
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { SITE_NAME, PHONE_NUMBER, WHATSAPP_NUMBER } from '@/lib/constants';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    category: 'Commandes',
    question: 'Comment passer une commande ?',
    answer: 'Ajoutez les produits de votre choix au panier en sélectionnant la quantité et l\'unité de mesure souhaitée (bol, kilo, sac, etc.). Une fois votre panier prêt, cliquez sur "Commander", choisissez votre mode de livraison, et votre commande sera envoyée au vendeur pour confirmation.',
  },
  {
    category: 'Commandes',
    question: 'Quels sont les modes de paiement acceptés ?',
    answer: 'Nous acceptons les paiements en espèces à la livraison ou au retrait en boutique. Le paiement mobile (Flooz, Tmoney) est également disponible. Pour les commandes WhatsApp, le paiement se fait à la livraison.',
  },
  {
    category: 'Commandes',
    question: 'Puis-je modifier ou annuler ma commande ?',
    answer: 'Tant que votre commande est en statut "En attente de confirmation", vous pouvez la modifier (quantités, suppression d\'articles) ou l\'annuler depuis votre espace client. Une fois confirmée par le vendeur, contactez-le directement via WhatsApp.',
  },
  {
    category: 'Livraison',
    question: 'Quelles sont les zones de livraison ?',
    answer: `Nous livrons dans tout le Grand Lomé (Lomé, Adidogomé, Tokoin, Bè, Kodjoviakopé, etc.). Pour les zones hors agglomération, veuillez nous contacter au ${PHONE_NUMBER} pour vérifier les possibilités.`,
  },
  {
    category: 'Livraison',
    question: 'Combien coûte la livraison ?',
    answer: 'La livraison est gratuite pour toute commande à partir de 20 000 FCFA. En dessous de ce montant, des frais de 1 000 FCFA s\'appliquent. Le retrait en boutique est totalement gratuit.',
  },
  {
    category: 'Livraison',
    question: 'Quel est le délai de livraison ?',
    answer: 'Le délai de livraison est de 24 à 72 heures ouvrées après confirmation de la commande par le vendeur. En boutique, votre commande est généralement prête sous 2 heures ouvrées.',
  },
  {
    category: 'Produits',
    question: 'Vos produits sont-ils vraiment bio ?',
    answer: 'Oui, tous nos produits sont 100% naturels et cultivés sans pesticides ni engrais chimiques. Nous travaillons directement avec des producteurs locaux qui respectent les méthodes agricoles traditionnelles.',
  },
  {
    category: 'Produits',
    question: 'Comment sont emballés les produits ?',
    answer: 'Nous utilisons des emballages éco-responsables : sachets hermétiques pour les céréales et farines, bouteilles en verre pour les huiles, pots en verre pour le miel. Tout est conçu pour préserver la fraîcheur et la qualité.',
  },
  {
    category: 'Produits',
    question: 'Puis-je acheter en grande quantité (sac complet) ?',
    answer: 'Absolument ! Nous proposons plusieurs unités de mesure pour chaque produit : le bol (environ 600 g), le kilo, le demi-sac (50 kg) et le sac complet (100 kg) pour les céréales comme le maïs et le riz.',
  },
  {
    category: 'Compte',
    question: 'Comment créer un compte ?',
    answer: 'Cliquez sur "Connexion" en haut de la page, puis sur "Créer un compte". Renseignez votre nom, email et mot de passe. Vous pouvez également ajouter votre numéro de téléphone pour recevoir les notifications WhatsApp.',
  },
  {
    category: 'Compte',
    question: 'Mes informations sont-elles sécurisées ?',
    answer: 'Oui, toutes vos données personnelles sont chiffrées et protégées. Les mots de passe sont hachés avec bcrypt et nous ne partageons jamais vos informations avec des tiers.',
  },
  {
    category: 'Promotions',
    question: 'Comment fonctionnent les promotions ?',
    answer: 'Les promotions sont programmées avec une date de début et de fin. Pendant la période promo, le prix réduit s\'applique automatiquement. Les produits en promotion sont signalés par un badge "Promo" dans le catalogue.',
  },
  {
    category: 'Promotions',
    question: 'Que se passe-t-il si une promo expire pendant que mon article est dans le panier ?',
    answer: 'Le prix normal est automatiquement restauré dès que la date de fin de la promotion est atteinte, même si l\'article est dans votre panier. Vérifiez bien vos prix avant de valider la commande.',
  },
];

const CATEGORIES = ['Toutes', 'Commandes', 'Livraison', 'Produits', 'Compte', 'Promotions'];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState('Toutes');

  const filtered = FAQ_DATA.filter((item) => {
    const matchCat = categorie === 'Toutes' || item.category === categorie;
    const matchSearch = recherche.length < 2 || 
      item.question.toLowerCase().includes(recherche.toLowerCase()) ||
      item.answer.toLowerCase().includes(recherche.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div >
      <div >
        {/* En-tête */}
        <div >
          <h1 >Foire aux questions</h1>
          <p >
            Tout ce que vous devez savoir sur {SITE_NAME}
          </p>
        </div>

        {/* Barre de recherche */}
        <div >
          <MagnifyingGlassIcon   />
          <input
            type="text"
            placeholder="Rechercher une question..."
            
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
          {recherche && (
            <button
              onClick={() => setRecherche('')}
              
            >
              <XMarkIcon  />
            </button>
          )}
        </div>

        {/* Filtres catégories */}
        <div >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategorie(cat)}
              className={`px-4 py-1.5 rounded-pill text-sm font-medium transition-colors duration-150 ${
                categorie === cat
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text/60 hover:text-text shadow-soft'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Questions */}
        {filtered.length === 0 ? (
          <div >
            <MagnifyingGlassIcon   />
            <p >
              Aucune question trouvée pour votre recherche.
            </p>
            <button
              onClick={() => { setRecherche(''); setCategorie('Toutes'); }}
              
            >
              Réinitialiser
            </button>
          </div>
        ) : (
          <div >
            {filtered.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    
                  >
                    <div >
                      <span >
                        {item.category}
                      </span>
                      <span >{item.question}</span>
                    </div>
                    <ChevronDownIcon 
                      className={`flex-shrink-0 text-text/30 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div >
                      <p >
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Contact */}
        <div >
          <p >
            Vous n&apos;avez pas trouv&eacute; la r&eacute;ponse &agrave; votre question ?
          </p>
          <div >
            <a href={`tel:${PHONE_NUMBER}`} >
              Nous appeler
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm"
            >
              Nous &eacute;crire sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
