import { SITE_NAME, EMAIL, PHONE_NUMBER, EMI_MAP_COORDS } from '@/lib/constants';
import {
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

export default function MentionsLegalesPage() {
  return (
    <div >
      <div >
        <div >
          <h1 >Mentions légales</h1>
          <p >
            Informations légales relatives au site {SITE_NAME}.
          </p>
        </div>

        <div >
          <Section title="Éditeur du site">
            <p>
              <strong>{SITE_NAME}</strong> est une plateforme de vente en ligne de produits bio
              et locaux, exploitée par :
            </p>
            <ul >
              <li><strong>Raison sociale :</strong> Emi Market SARL</li>
              <li><strong>Siège social :</strong> {EMI_MAP_COORDS.address}</li>
              <li><strong>Téléphone :</strong> {PHONE_NUMBER}</li>
              <li><strong>Email :</strong> {EMAIL}</li>
              <li><strong>RCCM :</strong> TG-LOM-2025-XX-XXXX</li>
              <li><strong>N° IDU :</strong> XXXXXXXXXX</li>
            </ul>
          </Section>

          <Section title="Directeur de la publication">
            <p>
              Le directeur de la publication est le représentant légal d&apos;Emi Market SARL.
            </p>
          </Section>

          <Section title="Hébergement">
            <p>
              Le site {SITE_NAME} est hébergé par Vercel Inc., 440 N Barranca Ave #4133,
              Covina, CA 91723, États-Unis.
            </p>
          </Section>

          <Section title="Propriété intellectuelle">
            <p>
              L&apos;ensemble du contenu du site {SITE_NAME} (textes, images, logos, marques,
              vidéos, etc.) est protégé par le droit d&apos;auteur et le droit des marques.
              Toute reproduction, représentation, modification ou exploitation, totale ou
              partielle, sans autorisation préalable écrite est interdite.
            </p>
          </Section>

          <Section title="Protection des données personnelles">
            <p>
              Conformément à la loi Informatique et Libertés et au Règlement Général sur la
              Protection des Données (RGPD), vous disposez d&apos;un droit d&apos;accès, de
              rectification et de suppression de vos données personnelles. Pour exercer ces
              droits, contactez-nous à {EMAIL}.
            </p>
            <p >
              Les données collectées via le site sont utilisées uniquement dans le cadre de
              la gestion des commandes et de la relation client.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Le site utilise des cookies techniques nécessaires au fonctionnement du panier
              et de l&apos;authentification. Aucun cookie publicitaire ou de traçage n&apos;est
              utilisé sans consentement explicite.
            </p>
          </Section>

          <Section title="Responsabilité">
            <p>
              Les produits proposés sur {SITE_NAME} sont des produits agricoles naturels.
              Leurs caractéristiques (poids, couleur, goût) peuvent varier selon les récoltes.
              Les photos présentées sont non contractuelles.
            </p>
            <p >
              {SITE_NAME} ne saurait être tenu responsable des dommages directs ou indirects
              résultant de l&apos;utilisation du site ou des produits commandés.
            </p>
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
      <div className="text-sm text-text/70 leading-relaxed space-y-2">
        {children}
      </div>
    </div>
  );
}
