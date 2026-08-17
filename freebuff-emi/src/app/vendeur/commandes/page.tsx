'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingCartIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

const STATUTS = [
  { value: '', label: 'Toutes' },
  { value: 'EN_ATTENTE', label: 'En attente' },
  { value: 'CONFIRMEE', label: 'Confirmée' },
  { value: 'REFUSEE', label: 'Refusée' },
  { value: 'LIVREE', label: 'Livrée' },
  { value: 'ANNULEE', label: 'Annulée' },
];

const STATUT_STYLES: Record<string, string> = {
  EN_ATTENTE: 'bg-[#F4B41A]/15 text-[#B88A00]',
  CONFIRMEE: 'bg-primary-soft text-primary',
  REFUSEE: 'bg-[rgba(179,56,44,0.08)] text-danger',
  LIVREE: 'bg-[rgba(30,81,40,0.12)] text-primary font-bold',
  ANNULEE: 'bg-text/10 text-text/50',
};

export default function VendeurCommandes() {
  const [commandes, setCommandes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtre, setFiltre] = useState('');

  useEffect(() => {
    fetch(`/api/commandes?vendeur=true`)
      .then((res) => res.json())
      .then((data) => setCommandes(data.commandes || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = filtre ? commandes.filter((c) => c.status === filtre) : commandes;

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      <div >
        <div>
          <h1 >Commandes</h1>
          <p >{commandes.length} commande(s)</p>
        </div>
      </div>

      {/* Filtres */}
      <div >
        {STATUTS.map((s) => (
          <button
            key={s.value}
            onClick={() => setFiltre(s.value)}
            className={`px-3.5 py-1.5 rounded-pill text-xs font-medium transition-colors duration-150 ${
              filtre === s.value
                ? 'bg-primary text-white'
                : 'bg-surface text-text/60 hover:text-text shadow-soft'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div >
          <ShoppingCartIcon   />
          <p >Aucune commande trouvée.</p>
        </div>
      ) : (
        <div >
          {filtered.map((commande) => (
            <Link
              key={commande.id}
              href={`/vendeur/commandes/${commande.id}`}
              
            >
              <div >
                <div >
                  <div >
                    <div >
                      <span >{commande.orderNumber}</span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-pill text-[10px] font-semibold uppercase tracking-wider ${
                          STATUT_STYLES[commande.status] || ''
                        }`}
                      >
                        {STATUTS.find((s) => s.value === commande.status)?.label || commande.status}
                      </span>
                    </div>
                    <p >
                      {commande.user?.name} — {commande.lines?.length} article(s)
                    </p>
                  </div>
                  <div >
                    <p >{formatPrice(commande.total)}</p>
                    <p >
                      {new Date(commande.createdAt).toLocaleDateString('fr-FR', {
                        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
