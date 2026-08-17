'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  TruckIcon,
  PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { formatPrice, WHATSAPP_NUMBER } from '@/lib/constants';

const STATUTS_LABELS: Record<string, string> = {
  EN_ATTENTE: 'En attente de confirmation',
  CONFIRMEE: 'Confirmée',
  REFUSEE: 'Refusée',
  LIVREE: 'Livrée',
  ANNULEE: 'Annulée',
};

export default function CommandeDetail() {
  const router = useRouter();
  const params = useParams();
  const [commande, setCommande] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [motif, setMotif] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/commandes/${params.id}`);
      const data = await res.json();
      setCommande(data.commande);
    } catch {} finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (status: string) => {
    if (status === 'REFUSEE' && !motif.trim()) {
      alert('Veuillez saisir un motif de refus.');
      return;
    }
    setUpdating(true);
    try {
      const res = await fetch(`/api/commandes/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, notes: motif || undefined }),
      });
      if (res.ok) {
        setMotif('');
        load();
      }
    } catch {} finally {
      setUpdating(false);
    }
  };

  const genererMessageWhatsApp = () => {
    if (!commande) return '';
    const lines = commande.lines
      .map((l: any) => `• ${l.product.name} — ${l.quantity} ${l.unit.toLowerCase()} — ${formatPrice(l.subtotal)}`)
      .join('\n');
    const delivery = commande.deliveryMode === 'DOMICILE' ? 'à domicile' : 'à la boutique';
    const location = commande.latitude
      ? `📍 Localisation : https://maps.google.com/?q=${commande.latitude},${commande.longitude}`
      : commande.manualAddress
        ? `📍 Adresse : ${commande.manualAddress}`
        : '📍 Venir à la boutique Emi Market';

    return `🌾 EMI MARKET — Commande ${commande.orderNumber}\n${lines}\n\nTOTAL : ${formatPrice(commande.total)}\nLivraison : ${delivery}\n${location}`;
  };

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  if (!commande) {
    return <div >Commande introuvable.</div>;
  }

  const isPending = commande.status === 'EN_ATTENTE';

  return (
    <div >
      <button
        onClick={() => router.back()}
        
      >
        <ArrowLeftIcon  />
        Retour aux commandes
      </button>

      {/* En-tête */}
      <div >
        <div>
          <h1 >{commande.orderNumber}</h1>
          <p >
            {new Date(commande.createdAt).toLocaleDateString('fr-FR', {
              day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
            })}
          </p>
        </div>
        <span >
          {STATUTS_LABELS[commande.status] || commande.status}
        </span>
      </div>

      {/* Actions vendeur */}
      {isPending && (
        <div >
          <h2 >Actions</h2>
          <div >
            <button
              onClick={() => updateStatus('CONFIRMEE')}
              disabled={updating}
              
            >
              <CheckCircleIcon  />
              Confirmer la commande
            </button>
            <button
              onClick={() => updateStatus('LIVREE')}
              disabled={updating}
              
            >
              <TruckIcon  />
              Marquer comme livrée
            </button>
          </div>
          <div >
            <input
              type="text"
              placeholder="Motif de refus (optionnel)"
              
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
            />
            <button
              onClick={() => updateStatus('REFUSEE')}
              disabled={updating || !motif.trim()}
              
            >
              <XCircleIcon  />
              Refuser
            </button>
          </div>
        </div>
      )}

      {/* Client */}
      <div >
        <h2 >Client</h2>
        <div >
          <p><span >Nom :</span> {commande.user?.name}</p>
          <p><span >Email :</span> {commande.user?.email}</p>
          <p><span >Téléphone :</span> {commande.user?.phone || '—'}</p>
          <p>
            <span >Livraison :</span>{' '}
            {commande.deliveryMode === 'DOMICILE' ? 'À domicile' : 'À la boutique'}
          </p>
          {commande.manualAddress && (
            <p><span >Adresse :</span> {commande.manualAddress}</p>
          )}
        </div>
      </div>

      {/* Articles */}
      <div >
        <div >
          <h2 >Articles commandés</h2>
        </div>
        <div >
          {commande.lines?.map((line: any) => (
            <div key={line.id} >
              <div >
                <div >
                  <span >{line.product.name[0]}</span>
                </div>
                <div>
                  <p >{line.product.name}</p>
                  <p >{line.quantity} × {line.unit.toLowerCase()}</p>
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

      {/* WhatsApp */}
      <div >
        <h2 >Message WhatsApp</h2>
        <div >
          <pre >
            {genererMessageWhatsApp()}
          </pre>
        </div>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(genererMessageWhatsApp())}`}
          target="_blank"
          rel="noopener noreferrer"
          
        >
          <PaperAirplaneIcon className="h-4 w-4" />
          Envoyer sur WhatsApp
        </a>
      </div>
    </div>
  );
}
