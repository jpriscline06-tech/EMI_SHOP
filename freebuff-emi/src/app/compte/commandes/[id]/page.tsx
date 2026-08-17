'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon,
  CubeIcon,
  MapPinIcon,
  BuildingStorefrontIcon,
  ClockIcon,
  PaperAirplaneIcon,
  ChatBubbleLeftEllipsisIcon,
  StarIcon,
  XCircleIcon,
  ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { formatPrice, SITE_NAME, WHATSAPP_NUMBER } from '@/lib/constants';

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  EN_ATTENTE: { label: 'En attente de confirmation', color: 'text-accent bg-[rgba(244,180,26,0.1)]' },
  CONFIRMEE: { label: 'Confirmée', color: 'text-primary bg-primary-soft' },
  REFUSEE: { label: 'Refusée', color: 'text-danger bg-[rgba(179,56,44,0.08)]' },
  LIVREE: { label: 'Livrée', color: 'text-primary bg-primary-soft' },
  ANNULEE: { label: 'Annulée', color: 'text-text/40 bg-[rgba(138,148,139,0.1)]' },
};

export default function CommandeDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [commande, setCommande] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [annulerLoading, setAnnulerLoading] = useState(false);
  const [showAnnuler, setShowAnnuler] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/commandes/${params.id}`);
      const data = await res.json();
      if (data.commande) setCommande(data.commande);
      else setError('Commande introuvable.');
    } catch {
      setError('Erreur lors du chargement.');
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => { load(); }, [load]);

  const handleAnnuler = async () => {
    setAnnulerLoading(true);
    try {
      const res = await fetch(`/api/commandes/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'ANNULEE' }),
      });
      if (res.ok) {
        await load();
        setShowAnnuler(false);
      }
    } catch {}
    setAnnulerLoading(false);
  };

  const genererMessageWhatsApp = () => {
    if (!commande) return '';
    const lines = commande.lines
      .map((l: any) => `• ${l.product?.name || l.name} — ${l.quantity} ${l.unit.toLowerCase()} — ${formatPrice(l.subtotal)}`)
      .join('\n');
    const delivery = commande.deliveryMode === 'DOMICILE' ? 'à domicile' : 'à la boutique Emi Market';
    const location = commande.latitude && commande.longitude
      ? `📍 Localisation : https://maps.google.com/?q=${commande.latitude},${commande.longitude}`
      : commande.manualAddress
        ? `📍 Adresse : ${commande.manualAddress}`
        : commande.deliveryMode === 'BOUTIQUE'
          ? `📍 ${commande.address || 'Adidogomé, Lomé, Togo'}`
          : '';

    return encodeURIComponent(
      `🌾 ${SITE_NAME} — Commande ${commande.orderNumber}\n${lines}\n\nTOTAL : ${formatPrice(commande.total)}\nLivraison : ${delivery}\n${location}`
    );
  };

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  if (error || !commande) {
    return (
      <div >
        <CubeIcon   />
        <p >{error || 'Commande introuvable.'}</p>
        <Link href="/compte/commandes" >
          Retour à mes commandes
        </Link>
      </div>
    );
  }

  const st = STATUS_LABELS[commande.status] || { label: commande.status, color: '' };
  const isEnAttente = commande.status === 'EN_ATTENTE';
  const isConfirmee = commande.status === 'CONFIRMEE';
  const isLivee = commande.status === 'LIVREE';

  return (
    <div>
      {/* Fil d'Ariane */}
      <Link
        href="/compte/commandes"
        
      >
        <ArrowLeftIcon  />
        Retour aux commandes
      </Link>

      {/* En-tête */}
      <div >
        <div >
          <div>
            <h2 >{commande.orderNumber}</h2>
            <p >
              Passée le {new Date(commande.createdAt).toLocaleDateString('fr-FR', {
                year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
              })}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-pill text-xs font-semibold ${st.color}`}>{st.label}</span>
        </div>

        <div >
          <span >
            {commande.deliveryMode === 'DOMICILE' ? <MapPinIcon  /> : <BuildingStorefrontIcon  />}
            {commande.deliveryMode === 'DOMICILE' ? 'Livraison à domicile' : 'Retrait à la boutique'}
          </span>
          {commande.manualAddress && (
            <span >
              <MapPinIcon  />
              {commande.manualAddress}
            </span>
          )}
        </div>
      </div>

      {/* Articles commandés */}
      <div >
        <div >
          <h3 >
            Articles ({commande.lines?.length || 0})
          </h3>
        </div>
        <div >
          {commande.lines?.map((line: any) => (
            <div key={line.id} >
              <div >
                <div >
                  <span >
                    {(line.product?.name || line.name || '?')[0]}
                  </span>
                </div>
                <div>
                  <p >{line.product?.name || line.name}</p>
                  <p >
                    {line.quantity} × {line.unit.toLowerCase()} à {formatPrice(line.unitPrice)}
                  </p>
                </div>
              </div>
              <p >{formatPrice(line.subtotal)}</p>
            </div>
          ))}
        </div>
        <div >
          <span >Total</span>
          <span >{formatPrice(commande.total)}</span>
        </div>
      </div>

      {/* Actions */}
      <div >
        <h3 >Actions</h3>
        <div >
          {/* Annuler (si en attente) */}
          {isEnAttente && (
            <button
              onClick={() => setShowAnnuler(true)}
              
            >
              <XCircleIcon   />
              Annuler la commande
            </button>
          )}

          {/* Contacter le vendeur (si confirmée) */}
          {isConfirmee && (
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(`Bonjour, j'ai une question concernant ma commande ${commande.orderNumber}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              
            >
              <ChatBubbleLeftEllipsisIcon  />
              Contacter le vendeur
            </a>
          )}

          {/* Partager sur WhatsApp */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${genererMessageWhatsApp()}`}
            target="_blank"
            rel="noopener noreferrer"
            
          >
            <PaperAirplaneIcon  />
            Partager sur WhatsApp
          </a>
        </div>

        {/* Laisser un avis si livrée */}
        {isLivee && (
          <div >
            <Link
              href={`/compte/avis?commande=${commande.id}`}
              
            >
              <StarIcon  />
              Laisser un avis sur cette commande
            </Link>
          </div>
        )}
      </div>

      {/* Modal annulation */}
      {showAnnuler && (
        <div >
          <div >
            <div >
              <ExclamationTriangleIcon   />
              <h3 >Annuler la commande ?</h3>
            </div>
            <p >
              Cette action est irréversible. Les articles seront remis en stock.
            </p>
            <p >
              Que souhaitez-vous faire après l&apos;annulation ?
            </p>
            <div >
              <button
                onClick={handleAnnuler}
                disabled={annulerLoading}
                
              >
                {annulerLoading ? 'Annulation...' : 'Annuler et retourner à la boutique'}
              </button>
              <button
                onClick={async () => { await handleAnnuler(); router.push('/'); }}
                disabled={annulerLoading}
                
              >
                Annuler et quitter le site
              </button>
              <button
                onClick={() => setShowAnnuler(false)}
                className="text-xs text-text/40 hover:text-text mt-1 transition-colors duration-150"
              >
                Finalement, ne pas annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
