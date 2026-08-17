import { SITE_NAME, EMAIL } from '@/lib/constants';
import {
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

export default function ConfidentialitePage() {
  return (
    <div >
      <div >
        <div >
          <h1 >Politique de confidentialité</h1>
          <p >
            Comment {SITE_NAME} protège vos données personnelles.
          </p>
        </div>

        <div >
          <Section title="Responsable du traitement">
            <p>
              Le responsable du traitement des données est {SITE_NAME} SARL, situé à Adidogomé,
              Lomé, Togo. Pour toute question concernant vos données, contactez-nous à : {EMAIL}.
            </p>
          </Section>

          <Section title="Données collectées">
            <p>Nous collectons les données suivantes lors de votre utilisation du site :</p>
            <ul >
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone</li>
              <li>Adresse de livraison (quartier, description du lieu)</li>
              <li>Données de géolocalisation (avec votre consentement)</li>
              <li>Historique des commandes et avis</li>
            </ul>
          </Section>

          <Section title="Finalités du traitement">
            <p>Vos données sont utilisées pour :</p>
            <ul >
              <li>La gestion et le suivi de vos commandes</li>
              <li>La livraison à domicile ou le retrait en boutique</li>
              <li>L&apos;envoi de notifications WhatsApp liées à vos commandes</li>
              <li>L&apos;amélioration de nos produits et services</li>
              <li>La communication de promotions (uniquement avec votre consentement)</li>
            </ul>
          </Section>

          <Section title="Base légale">
            <p>
              Le traitement de vos données repose sur :
            </p>
            <ul >
              <li><strong>L&apos;exécution du contrat :</strong> gestion des commandes et livraisons</li>
              <li><strong>Votre consentement :</strong> géolocalisation, cookies optionnels</li>
              <li><strong>L&apos;obligation légale :</strong> conservation des factures</li>
            </ul>
          </Section>

          <Section title="Durée de conservation">
            <p>
              Vos données sont conservées pendant la durée nécessaire aux finalités pour
              lesquelles elles ont été collectées :
            </p>
            <ul >
              <li>Données de compte : jusqu&apos;à la suppression du compte</li>
              <li>Données de commande : 5 ans (obligation comptable)</li>
              <li>Cookies techniques : 14 jours maximum</li>
            </ul>
          </Section>

          <Section title="Vos droits">
            <p>Conformément à la réglementation, vous disposez des droits suivants :</p>
            <ul >
              <li>Droit d&apos;accès à vos données personnelles</li>
              <li>Droit de rectification des données inexactes</li>
              <li>Droit à l&apos;effacement (« droit à l&apos;oubli »)</li>
              <li>Droit à la limitation du traitement</li>
              <li>Droit à la portabilité de vos données</li>
              <li>Droit d&apos;opposition au traitement marketing</li>
              <li>Droit de retirer votre consentement à tout moment</li>
            </ul>
            <p >
              Pour exercer ces droits, contactez-nous à {EMAIL}. Nous répondrons sous 30 jours.
            </p>
          </Section>

          <Section title="Sécurité">
            <p>
              Nous mettons en œuvre toutes les mesures techniques et organisationnelles
              appropriées pour garantir la sécurité de vos données :
            </p>
            <ul >
              <li>Chiffrement des mots de passe (bcrypt, 12 rounds)</li>
              <li>Authentification par JWT avec token httpOnly</li>
              <li>Protection des routes administrateur par middleware</li>
              <li>Connexion HTTPS sécurisée</li>
            </ul>
          </Section>

          <Section title="Partage des données">
            <p>
              Vos données ne sont jamais vendues à des tiers. Elles peuvent être partagées
              uniquement avec :
            </p>
            <ul >
              <li>Nos partenaires de livraison (pour la logistique)</li>
              <li>Les autorités compétentes (obligation légale)</li>
            </ul>
          </Section>
        </div>

        <p >
          Dernière mise à jour : août 2026
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div >
      <div >
        <div >
          <ShieldCheckIcon />
        </div>
        <h2 >{title}</h2>
      </div>
      <div >
        {children}
      </div>
    </div>
  );
}
