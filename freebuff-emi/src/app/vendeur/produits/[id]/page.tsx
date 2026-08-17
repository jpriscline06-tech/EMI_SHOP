'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  DocumentArrowDownIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

const UNITES = [
  { value: 'LITRE', label: 'Litre' },
  { value: 'GRAMME', label: 'Gramme' },
  { value: 'KILO', label: 'Kilo' },
  { value: 'BOL', label: 'Bol' },
  { value: 'SAC', label: 'Sac' },
  { value: 'DEMI_SAC', label: 'Demi-sac' },
  { value: 'NOMBRE', label: 'Unité' },
];

export default function EditProduit() {
  const router = useRouter();
  const params = useParams();
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    categoryId: '',
    origin: '',
    benefits: '',
    stockStatus: 'DISPONIBLE',
  });
  const [unitPrices, setUnitPrices] = useState<{ unit: string; price: string }[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories'),
          fetch(`/api/produits/${params.id}`),
        ]);
        const catData = await catRes.json();
        const prodData = await prodRes.json();

        setCategories(catData.categories || []);

        const p = prodData.produit;
        if (p) {
          setForm({
            name: p.name,
            description: p.description,
            categoryId: p.categoryId,
            origin: p.origin || '',
            benefits: p.benefits || '',
            stockStatus: p.stockStatus,
          });
          setUnitPrices(
            (p.unitPrices || []).map((u: { unit: string; price: number }) => ({
              unit: u.unit,
              price: String(u.price),
            }))
          );
        }
      } catch {
        setError('Erreur de chargement.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const res = await fetch(`/api/produits/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          unitPrices: unitPrices.map((u) => ({ unit: u.unit, price: parseFloat(u.price) })),
        }),
      });

      if (res.ok) {
        setSuccess('Produit mis à jour !');
        setTimeout(() => router.push('/vendeur/produits'), 1000);
      } else {
        const data = await res.json();
        setError(data.error || 'Erreur de mise à jour.');
      }
    } catch {
      setError('Erreur réseau.');
    } finally {
      setSaving(false);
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
      <button
        onClick={() => router.back()}
        
      >
        <ArrowLeftIcon  />
        Retour
      </button>

      <h1 >Modifier le produit</h1>

      {error && (
        <div >{error}</div>
      )}
      {success && (
        <div >{success}</div>
      )}

      <form onSubmit={handleSubmit} >
        <div >
          <div >
            <h2 >Informations</h2>
            <label >
              <input
                type="checkbox"
                checked={form.stockStatus === 'RUPTURE'}
                onChange={(e) =>
                  setForm({ ...form, stockStatus: e.target.checked ? 'RUPTURE' : 'DISPONIBLE' })
                }
                
              />
              <span >Rupture de stock</span>
            </label>
          </div>

          <div>
            <label >Nom *</label>
            <input
              type="text"
              required
              
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div >
            <div>
              <label >Catégorie *</label>
              <select
                required
                
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label >Origine</label>
              <input
                type="text"
                
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label >Description *</label>
            <textarea
              required
              rows={3}
              
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div>
            <label >Bienfaits</label>
            <textarea
              rows={2}
              
              value={form.benefits}
              onChange={(e) => setForm({ ...form, benefits: e.target.value })}
            />
          </div>
        </div>

        {/* Prix unitaires */}
        <div >
          <h2 >Prix unitaires</h2>
          <div >
            {unitPrices.map((up, i) => (
              <div key={i} >
                <span >{UNITES.find((u) => u.value === up.unit)?.label || up.unit}</span>
                <div >
                  <input
                    type="number"
                    step="0.01"
                    required
                    
                    value={up.price}
                    onChange={(e) => {
                      const updated = [...unitPrices];
                      updated[i].price = e.target.value;
                      setUnitPrices(updated);
                    }}
                  />
                  <span >FCFA</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          
        >
          {saving ? (
            <span >
              <span  />
              Sauvegarde...
            </span>
          ) : (
            <span >
              <DocumentArrowDownIcon className="h-5 w-5" />
              Enregistrer les modifications
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
