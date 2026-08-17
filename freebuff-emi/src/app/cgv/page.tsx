import { SITE_NAME, EMAIL, PHONE_NUMBER, EMI_MAP_COORDS } from '@/lib/constants';
import {
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

export default function CGVPage() {
  return (
    <div >
      <div >
        <div >
          <h1 >Conditions générales de vente</h1>
          <p >
            Les présentes conditions régissent les ventes réalisées sur {SITE_NAME}.
          </p>
        </div>

        <div >
          <Section title="Article 1 — Champ d&apos;application">
            <p>
              Les présentes conditions générales de vente (CGV) s&apos;appliquent à toutes les
              commandes passées sur le site {SITE_NAME}, exploité par Emi Market SARL.
            </p>
            <p >
              En passant commande, le client reconnaît avoir pris connaissance des présentes
              CGV et les accepter sans réserve.
            </p>
          </Section>

          <Section title="Article 2 — Produits">
            <p>
              Les produits proposés à la vente sont des produits agricoles bio, cultivés par
              des producteurs locaux partenaires. Les caractéristiques essentielles de chaque
              produit (nom, origine, prix unitaire, unité de mesure) sont décrites dans le
              catalogue.
            </p>
            <p >
              Les photos présentées sont illustratives et non contractuelles. Les produits
              naturels pouvant varier (couleur, calibre), aucune réclamation basée sur ces
              variations ne sera acceptée.
            </p>
          </Section>

          <Section title="Article 3 — Prix">
            <p>
              Tous les prix sont indiqués en Francs CFA (FCFA) toutes taxes comprises.
              Le prix total de la commande, incluant les frais de livraison le cas échéant,
              est affiché avant la validation définitive.
            </p>
            <p >
              Les promotions sont valables pour la durée indiquée. Passée la date de fin,
              le prix normal est automatiquement restauré.
            </p>
          </Section>

          <Section title="Article 4 — Commande">
            <p>
              La commande est validée après le choix du mode de livraison (domicile ou retrait
              en boutique). Un numéro de commande unique au format EM-AAAAMMJJ-XXX est attribué.
            </p>
            <p >
              La commande est considérée comme « En attente de confirmation » jusqu&apos;à
              l&apos;acceptation par le vendeur. Le client peut modifier ou annuler sa commande
              tant qu&apos;elle est en attente.
            </p>
          </Section>

          <Section title="Article 5 — Livraison">
            <p>
              {SITE_NAME} propose deux modes de livraison :
            </p>
            <ul >
              <li><strong>Livraison à domicile :</strong> dans le Grand Lomé, sous 24 à 72 heures ouvrées. Gratuite dès 20 000 FCFA, sinon 1 000 FCFA.</li>
              <li><strong>Retrait en boutique :</strong> à {EMI_MAP_COORDS.address}, gratuit, sous 2 heures ouvrées.</li>
            </ul>
          </Section>

          <Section title="Article 6 — Paiement">
            <p>
              Le paiement s&apos;effectue à la livraison ou au retrait, en espèces ou par
              mobile money (Flooz, Tmoney). Aucun paiement en ligne n&apos;est exigé.
            </p>
          </Section>

          <Section title="Article 7 — Droit de rétractation">
            <p>
              Conformément à la réglementation en vigueur, le client dispose d&apos;un délai
              de 24 heures après réception pour refuser un produit et demander son remplacement
              ou son remboursement, si celui-ci présente un défaut visible.
            </p>
            <p >
              Les produits périssables (denrées alimentaires) ne peuvent être retournés une
              fois acceptés par le client.
            </p>
          </Section>

          <Section title="Article 8 — Réclamations">
            <p>
              Toute réclamation doit être adressée à {EMAIL} ou via WhatsApp au {PHONE_NUMBER},
              en précisant le numéro de commande et le motif. Nous nous engageons à traiter
              votre réclamation sous 48 heures ouvrées.
            </p>
          </Section>

          <Section title="Article 9 — Responsabilité">
            <p>
              {SITE_NAME} ne saurait être tenu responsable des retards de livraison dus à des
              cas de force majeure (intempéries, grèves, problèmes d&apos;approvisionnement).
              La responsabilité d&apos;Emi Market est limitée au montant de la commande.
            </p>
          </Section>

          <Section title="Article 10 — Données personnelles">
            <p>
              Les données collectées lors de la commande sont traitées conformément à notre
              politique de confidentialité. Le client dispose d&apos;un droit d&apos;accès, de
              rectification et de suppression de ses données.
            </p>
          </Section>

          <Section title="Article 11 — Litiges">
            <p>
              En cas de litige, les parties s&apos;engagent à rechercher une solution amiable
              avant toute action judiciaire. À défaut, le tribunal compétent est celui de Lomé
              (Togo).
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
      <div >
        {children}
      </div>
    </div>
  );
}
