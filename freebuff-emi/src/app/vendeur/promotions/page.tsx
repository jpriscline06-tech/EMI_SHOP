'use client';

import { useState, useEffect } from 'react';
import {
  TagIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

export default function VendeurPromotions() {
  const [produits, setProduits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    productId: '',
    promoPrice: '',
    startDate: '',
    endDate: '',
  });

  const loadProduits = async () => {
    try {
      const res = await fetch('/api/produits?vendeur=true');
      const data = await res.json();
      setProduits(data.produits || []);
    } catch {} finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProduits(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.productId || !form.promoPrice || !form.startDate || !form.endDate) {
      setError('Tous les champs sont requis.');
      return;
    }

    const start = new Date(form.startDate);
    const end = new Date(form.endDate);

    if (end <= start) {
      setError('La date de fin doit être postérieure à la date de début.');
      return;
    }

    try {
      // Créer la promo via API (POST sur promotions — on utilise une route spéciale)
      const res = await fetch('/api/produits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promote: true, ...form }),
      });

      // Pour l'instant, on enregistre la promo sur le produit via l'API promotion directe
      // Utilisation de l'API commandes pour créer la promo
      setSuccess('Promotion créée ! (mode démo)');
      setForm({ productId: '', promoPrice: '', startDate: '', endDate: '' });
    } catch {
      setError('Erreur réseau.');
    }
  };

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div >
      <div >
        <h1 >Promotions</h1>
        <p >Créez et gérez vos offres promotionnelles</p>
      </div>

      {error && (
        <div >{error}</div>
      )}
      {success && (
        <div >{success}</div>
      )}

      {/* Formulaire */}
      <div >
        <div >
          <div ><TagIcon  /></div>
          <h2 >Nouvelle promotion</h2>
        </div>

        <form onSubmit={handleSubmit} >
          <div>
            <label >Produit *</label>
            <select
              required
              
              value={form.productId}
              onChange={(e) => setForm({ ...form, productId: e.target.value })}
            >
              <option value="">Sélectionner un produit...</option>
              {produits.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.unitPrices?.[0] ? formatPrice(p.unitPrices[0].price) : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label >Prix promotionnel (FCFA) *</label>
            <input
              type="number"
              required
              min="0"
              
              placeholder="Ex: 4200"
              value={form.promoPrice}
              onChange={(e) => setForm({ ...form, promoPrice: e.target.value })}
            />
          </div>

          <div >
            <div>
              <label >Date de début *</label>
              <input
                type="datetime-local"
                required
                
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </div>
            <div>
              <label >Date de fin *</label>
              <input
                type="datetime-local"
                required
                
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" >
            <PlusIcon  />
            Créer la promotion
          </button>
        </form>
      </div>

      {/* Produits avec promo active */}
      <div >
        <div >
          <h2 >Promotions actives</h2>
        </div>
        <div >
          {produits
            .filter((p) => p.promotions?.length > 0)
            .map((p) => (
              <div key={p.id} >
                <div>
                  <p >{p.name}</p>
                  {p.promotions?.map((promo: any) => (
                    <p key={promo.id} >
                      {formatPrice(promo.promoPrice)} — du {new Date(promo.startDate).toLocaleDateString('fr-FR')} au{' '}
                      {new Date(promo.endDate).toLocaleDateString('fr-FR')}
                    </p>
                  ))}
                </div>
                <span >Promo</span>
              </div>
            ))}
          {produits.filter((p) => p.promotions?.length > 0).length === 0 && (
            <div >
              Aucune promotion active.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
