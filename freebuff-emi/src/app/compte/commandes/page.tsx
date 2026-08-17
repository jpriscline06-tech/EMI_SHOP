'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CubeIcon,
  ClockIcon,
  MapPinIcon,
  BuildingStorefrontIcon,
  ChevronRightIcon } from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  EN_ATTENTE: { label: 'En attente', color: 'text-accent bg-[rgba(244,180,26,0.1)]' },
  CONFIRMEE: { label: 'Confirmée', color: 'text-primary bg-primary-soft' },
  REFUSEE: { label: 'Refusée', color: 'text-danger bg-[rgba(179,56,44,0.08)]' },
  LIVREE: { label: 'Livrée', color: 'text-primary bg-primary-soft' },
  ANNULEE: { label: 'Annulée', color: 'text-text/40 bg-[rgba(138,148,139,0.1)]' },
};

const DELIVERY_LABELS: Record<string, string> = {
  DOMICILE: 'À domicile',
  BOUTIQUE: 'Retrait boutique',
};

export default function CompteCommandesPage() {
  const [commandes, setCommandes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtreStatut, setFiltreStatut] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (filtreStatut) params.set('statut', filtreStatut);

    fetch(`/api/commandes?${params.toString()}`)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data?.commandes) setCommandes(data.commandes);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filtreStatut]);

  const statuts = ['', 'EN_ATTENTE', 'CONFIRMEE', 'LIVREE', 'REFUSEE', 'ANNULEE'];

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
        <h2 >Mes commandes</h2>
      </div>

      {/* Filtres */}
      <div >
        {statuts.map((s) => (
          <button
            key={s}
            onClick={() => setFiltreStatut(s)}
            className={`px-3 py-1.5 rounded-pill text-xs font-medium transition-colors duration-150 ${
              filtreStatut === s
                ? 'bg-primary text-white'
                : 'bg-surface text-text/60 hover:text-text shadow-soft'
            }`}
          >
            {s ? (STATUS_LABELS[s]?.label || s) : 'Toutes'}
          </button>
        ))}
      </div>

      {commandes.length === 0 ? (
        <div >
          <CubeIcon   />
          <p >Aucune commande trouvée.</p>
          <Link href="/catalogue" >
            Découvrir le catalogue
          </Link>
        </div>
      ) : (
        <div >
          {commandes.map((cmd) => {
            const st = STATUS_LABELS[cmd.status] || { label: cmd.status, color: 'text-text/40' };
            return (
              <Link
                key={cmd.id}
                href={`/compte/commandes/${cmd.id}`}
                
              >
                <div >
                  <div >
                    <div >
                      <div >
                        <span >{cmd.orderNumber}</span>
                        <span className={`px-2 py-0.5 rounded-pill text-[10px] font-semibold ${st.color}`}>
                          {st.label}
                        </span>
                      </div>
                      <div >
                        <span >
                          <ClockIcon  />
                          {new Date(cmd.createdAt).toLocaleDateString('fr-FR', {
                            year: 'numeric', month: 'short', day: 'numeric',
                          })}
                        </span>
                        <span >
                          {cmd.deliveryMode === 'DOMICILE' ? <MapPinIcon  /> : <BuildingStorefrontIcon  />}
                          {DELIVERY_LABELS[cmd.deliveryMode] || cmd.deliveryMode}
                        </span>
                        <span>{cmd.lines?.length || 0} article(s)</span>
                      </div>
                    </div>
                    <div >
                      <p >{formatPrice(cmd.total)}</p>
                      <ChevronRightIcon  className="text-text/20 ml-auto mt-1" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
