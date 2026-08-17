'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPinIcon,
  BuildingStorefrontIcon,
  PaperAirplaneIcon,
  ArrowLeftIcon,
  ArrowPathIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/lib/cart-context';
import { formatPrice, SITE_NAME, WHATSAPP_NUMBER, EMI_MAP_COORDS } from '@/lib/constants';

export default function CommandePage() {
  const router = useRouter();
  const { items, total, clearCart } = useCart();

  const [step, setStep] = useState<'recap' | 'livraison' | 'adresse' | 'confirmation'>('recap');
  const [deliveryMode, setDeliveryMode] = useState<'DOMICILE' | 'BOUTIQUE' | null>(null);
  const [geoRequested, setGeoRequested] = useState(false);
  const [geoGranted, setGeoGranted] = useState<boolean | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [manualAddress, setManualAddress] = useState('');
  const [quartier, setQuartier] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [commandeId, setCommandeId] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState('');
  const [whatsAppSent, setWhatsAppSent] = useState(false);
  const [whatsAppUrls, setWhatsAppUrls] = useState<{ client?: string; seller?: string }>({});

  if (items.length === 0) {
    return (
      <div >
        <div >
          <h2 >Votre panier est vide</h2>
          <p >Ajoutez des produits avant de commander.</p>
          <button onClick={() => router.push('/catalogue')} >
            Voir le catalogue
          </button>
        </div>
      </div>
    );
  }

  const handleGeoRequest = () => {
    setGeoRequested(true);
    if (!navigator.geolocation) {
      setGeoGranted(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeoGranted(true);
        setCoords({ lat: position.coords.latitude, lng: position.coords.longitude });
      },
      () => {
        setGeoGranted(false);
      }
    );
  };

  const passerCommande = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/commandes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            unit: i.unit,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
          })),
          deliveryMode,
          latitude: coords?.lat,
          longitude: coords?.lng,
          manualAddress: deliveryMode === 'DOMICILE' && !geoGranted ? `${quartier} — ${manualAddress}`.trim() : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Erreur de commande.');
        return;
      }

      setCommandeId(data.commande.id);
      setOrderNumber(data.commande.orderNumber);
      setWhatsAppUrls({
        client: data.whatsapp?.client?.waMeUrl,
        seller: data.whatsapp?.seller?.waMeUrl,
      });
      setWhatsAppSent(data.whatsapp?.client?.sent || false);
      setStep('confirmation');
      clearCart();
    } catch {
      setError('Erreur réseau. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const genererMessageWhatsApp = () => {
    const lines = items
      .map((i) => `• ${i.name} — ${i.quantity} ${i.unit.toLowerCase()} — ${formatPrice(i.unitPrice * i.quantity)}`)
      .join('\n');
    const delivery =
      deliveryMode === 'DOMICILE' ? 'à domicile' : 'à la boutique Emi Market';
    const location =
      coords
        ? `📍 Localisation : https://maps.google.com/?q=${coords.lat},${coords.lng}`
        : manualAddress
          ? `📍 Adresse : ${quartier} — ${manualAddress}`
          : `📍 ${EMI_MAP_COORDS.address} (https://maps.google.com/?q=${EMI_MAP_COORDS.lat},${EMI_MAP_COORDS.lng})`;

    return encodeURIComponent(
      `🌾 ${SITE_NAME} — Commande ${orderNumber}\n${lines}\n\nTOTAL : ${formatPrice(total)}\nLivraison : ${delivery}\n${location}`
    );
  };

  const waLink = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${genererMessageWhatsApp()}`;

  return (
    <div >
      <div >
        {/* Récapitulatif */}
        {step === 'recap' && (
          <div>
            <button onClick={() => router.push('/panier')} >
              <ArrowLeftIcon  /> Retour au panier
            </button>
            <h1 >Récapitulatif de la commande</h1>

            <div >
              <div >
                {items.map((item) => (
                  <div key={`${item.productId}-${item.unit}`} >
                    <div>
                      <p >{item.name}</p>
                      <p >{item.quantity} × {item.unit.toLowerCase()} à {formatPrice(item.unitPrice)}</p>
                    </div>
                    <p >{formatPrice(item.unitPrice * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div >
                <span >Total</span>
                <span >{formatPrice(total)}</span>
              </div>
            </div>

            <button onClick={() => setStep('livraison')} >
              Commander
            </button>
          </div>
        )}

        {/* Dialogue livraison */}
        {step === 'livraison' && (
          <div>
            <button onClick={() => setStep('recap')} >
              <ArrowLeftIcon  /> Retour
            </button>
            <div >
              <h2 >Souhaitez-vous être livré à domicile ?</h2>
              <div >
                <button
                  onClick={() => { setDeliveryMode('DOMICILE'); handleGeoRequest(); }}
                  
                >
                  <MapPinIcon  />
                  Oui, me livrer
                </button>
                <button
                  onClick={() => { setDeliveryMode('BOUTIQUE'); setStep('confirmation'); }}
                  
                >
                  <BuildingStorefrontIcon  />
                  Non, je viens à la boutique
                </button>
              </div>
            </div>

            {/* Demande géolocalisation */}
            {deliveryMode === 'DOMICILE' && geoRequested && geoGranted === null && (
              <div >
                <ArrowPathIcon className="animate-spin"   />
                <p >Demande de géolocalisation en cours...</p>
              </div>
            )}

            {deliveryMode === 'DOMICILE' && geoGranted === false && (
              <div >
                <p >
                  La géolocalisation a été refusée. Veuillez saisir votre adresse manuellement :
                </p>
                <div >
                  <input
                    type="text"
                    placeholder="Quartier *"
                    required
                    
                    value={quartier}
                    onChange={(e) => setQuartier(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Description du lieu (ex: non loin du marché, portail vert)"
                    
                    value={manualAddress}
                    onChange={(e) => setManualAddress(e.target.value)}
                  />
                  <button
                    onClick={() => { if (quartier.trim()) setStep('confirmation'); }}
                    disabled={!quartier.trim()}
                    
                  >
                    Confirmer l&apos;adresse
                  </button>
                </div>
              </div>
            )}

            {deliveryMode === 'DOMICILE' && geoGranted === true && (
              <div >
                <MapPinIcon   />
                <p >Géolocalisation obtenue</p>
                <button onClick={() => setStep('confirmation')} >
                  Confirmer et passer la commande
                </button>
              </div>
            )}
          </div>
        )}

        {/* Confirmation */}
        {step === 'confirmation' && (
          <div >
            <div >
              <PaperAirplaneIcon   />
            </div>
            <h2 >Commande confirmée ! ✅</h2>
            <p >
              Votre commande <span >{orderNumber}</span> a été enregistrée.
            </p>
            <p >Statut : En attente de confirmation</p>

            {/* Statut WhatsApp */}
            <div className={`card-product p-4 mb-6 text-sm ${whatsAppSent ? 'bg-green-50/50' : 'bg-amber-50/50'}`}>
              <div >
                <PaperAirplaneIcon  className={whatsAppSent ? 'text-green-600' : 'text-amber-600'} />
                <span className={`font-medium ${whatsAppSent ? 'text-green-800' : 'text-amber-800'}`}>
                  {whatsAppSent
                    ? '✅ Facture envoyée sur WhatsApp'
                    : '📱 Ouvrez WhatsApp pour envoyer la facture'
                  }
                </span>
              </div>
              {whatsAppSent ? (
                <p >
                  Un récapitulatif complet vous a été envoyé ainsi qu&apos;au vendeur.
                </p>
              ) : (
                <div >
                  <p >
                    Cliquez sur le bouton ci-dessous pour envoyer automatiquement votre facture au vendeur :
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    
                  >
                    <PaperAirplaneIcon  />
                    Envoyer la facture sur WhatsApp
                  </a>
                </div>
              )}
            </div>

            <div >
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                
              >
                <PaperAirplaneIcon  />
                Voir sur WhatsApp
              </a>
              <button onClick={() => router.push('/')} >
                Retour à l&apos;accueil
              </button>
              {commandeId && (
                <button onClick={() => router.push(`/compte/commandes/${commandeId}`)} >
                  Suivre ma commande
                </button>
              )}
            </div>

            <p >
              Le vendeur vous contactera sous peu pour confirmer votre commande.
              {coords && ' 📍 Votre géolocalisation a été transmise au livreur.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
