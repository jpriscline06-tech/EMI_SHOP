import { TruckIcon,
  MapPinIcon,
  CubeIcon,
  ClockIcon,
  ShieldCheckIcon,
  BuildingStorefrontIcon } from '@heroicons/react/24/outline';
import { SITE_NAME, EMI_MAP_COORDS, PHONE_NUMBER } from '@/lib/constants';

const DELIVERY_INFO = [
  {
    icon: TruckIcon,
    title: 'Livraison à domicile',
    description: 'Nous livrons dans tout le Grand Lomé (Lomé, Adidogomé, Tokoin, Bè, Kodjoviakopé, etc.). La livraison est gratuite pour toute commande à partir de 20 000 FCFA.',
    details: [
      'Zone de couverture : Grand Lomé et environs',
      'Délai : 24 à 72 heures ouvrées',
      'Gratuite dès 20 000 FCFA d\'achat',
      'Sinon : 1 000 FCFA de frais de livraison',
    ],
  },
  {
    icon: BuildingStorefrontIcon,
    title: 'Retrait à la boutique',
    description: 'Venez retirer votre commande directement à notre boutique. Un message WhatsApp avec la localisation vous sera envoyé après validation.',
    details: [
      `Adresse : ${EMI_MAP_COORDS.address}`,
      'Horaires : Lun–Sam, 8h–18h',
      'Aucun frais de retrait',
      'Préparation sous 2h ouvrées',
    ],
  },
  {
    icon: CubeIcon,
    title: 'Emballage et conservation',
    description: 'Chaque produit est emballé avec soin dans des sachets hermétiques et des emballages éco-responsables pour garantir sa fraîcheur.',
    details: [
      'Sachets hermétiques pour les céréales et farines',
      'Bouteilles en verre pour les huiles',
      'Pots en verre pour le miel',
      'Emballages recyclables et biodégradables',
    ],
  },
  {
    icon: ClockIcon,
    title: 'Délais et suivi',
    description: 'Vous recevez un numéro de commande dès validation. Vous pouvez suivre l\'état de votre commande depuis votre espace client ou via WhatsApp.',
    details: [
      'Numéro de commande format EM-AAAAMMJJ-XXX',
      'Statut mis à jour en temps réel',
      'Notification WhatsApp à chaque changement',
    ],
  },
];

const STEPS = [
  { step: 1, title: 'Commande', desc: 'Ajoutez vos produits au panier et validez votre commande.' },
  { step: 2, title: 'Confirmation', desc: 'Le vendeur confirme ou refuse votre commande sous 24h.' },
  { step: 3, title: 'Préparation', desc: 'Votre commande est préparée avec soin par nos équipes.' },
  { step: 4, title: 'Livraison ou retrait', desc: 'Livraison à domicile ou retrait en boutique selon votre choix.' },
];

export default function LivraisonPage() {
  return (
    <div >
      <div >
        {/* En-tête */}
        <div >
          <h1 >Livraison & Retrait</h1>
          <p >
            Comment recevoir vos produits {SITE_NAME} ? Découvrez nos modes de livraison,
            délais et zones de couverture.
          </p>
        </div>

        {/* Processus en 4 étapes */}
        <div >
          {STEPS.map((s) => (
            <div key={s.step} >
              <div >
                <span >{s.step}</span>
              </div>
              <h3 >{s.title}</h3>
              <p >{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Détails des modes de livraison */}
        <div >
          {DELIVERY_INFO.map((info) => {
            const Icon = info.icon;
            return (
              <div key={info.title} >
                <div >
                  <div >
                    <Icon />
                  </div>
                  <h2 >{info.title}</h2>
                </div>
                <p >{info.description}</p>
                <ul >
                  {info.details.map((d) => (
                    <li key={d} >
                      <ShieldCheckIcon   />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Carte de localisation */}
        <div >
          <div >
            <div >
              <MapPinIcon />
            </div>
            <h2 >Notre boutique</h2>
          </div>
          <p >
            Venez nous rencontrer et découvrir nos produits en magasin.
          </p>
          <div >
            <div >
              <p >{EMI_MAP_COORDS.address}</p>
              <p >Lun–Sam : 8h–18h</p>
            </div>
            <a
              href={`https://maps.google.com/?q=${EMI_MAP_COORDS.lat},${EMI_MAP_COORDS.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              
            >
              <MapPinIcon  />
              Voir sur Google Maps
            </a>
          </div>
        </div>

        {/* Contact */}
        <div >
          <p >
            Une question sur la livraison ? Contactez-nous au{' '}
            <a href={`tel:${PHONE_NUMBER}`} >{PHONE_NUMBER}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
