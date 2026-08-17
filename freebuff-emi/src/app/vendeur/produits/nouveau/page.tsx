'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  PlusIcon,
  TrashIcon,
  DocumentArrowDownIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';

const UNITES = [
  { value: 'LITRE', label: 'Litre' },
  { value: 'GRAMME', label: 'Gramme' },
  { value: 'KILO', label: 'Kilo' },
  { value: 'BOL', label: 'Bol' },
  { value: 'SAC', label: 'Sac' },
  { value: 'DEMI_SAC', label: 'Demi-sac' },
  { value: 'NOMBRE', label: 'Unité' },
];

export default function NouveauProduit() {
  const router = useRouter();
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    description: '',
    categoryId: '',
    origin: '',
    benefits: '',
  });
  const [unitPrices, setUnitPrices] = useState<{ unit: string; price: string }[]>([
    { unit: 'KILO', price: '' },
  ]);

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => {});
  }, []);

  const addUnitPrice = () => {
    setUnitPrices([...unitPrices, { unit: 'KILO', price: '' }]);
  };

  const removeUnitPrice = (i: number) => {
    if (unitPrices.length <= 1) return;
    setUnitPrices(unitPrices.filter((_, idx) => idx !== i));
  };

  const updateUnitPrice = (i: number, field: 'unit' | 'price', value: string) => {
    const updated = [...unitPrices];
    updated[i] = { ...updated[i], [field]: value };
    setUnitPrices(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.description || !form.categoryId) {
      setError('Nom, description et catégorie sont requis.');
      return;
    }

    const validPrices = unitPrices.filter((u) => u.unit && u.price);
    if (validPrices.length === 0) {
      setError('Au moins un prix unitaire est requis.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/produits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          unitPrices: validPrices.map((u) => ({ unit: u.unit, price: parseFloat(u.price) })),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push('/vendeur/produits');
        router.refresh();
      } else {
        setError(data.error || 'Erreur de création.');
      }
    } catch {
      setError('Erreur réseau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      <button
        onClick={() => router.back()}
        
      >
        <ArrowLeftIcon  />
        Retour
      </button>

      <h1 >Nouveau produit</h1>

      {error && (
        <div >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} >
        {/* Informations de base */}
        <div >
          <h2 >Informations</h2>

          <div>
            <label >Nom du produit *</label>
            <input
              type="text"
              required
              
              placeholder="Ex: Maïs blanc"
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
                <option value="">Sélectionner...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label >Origine</label>
              <input
                type="text"
                
                placeholder="Ex: Région des Savanes, Togo"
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
              
              placeholder="Description du produit..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div>
            <label >Bienfaits</label>
            <textarea
              rows={2}
              
              placeholder="Bienfaits nutritionnels..."
              value={form.benefits}
              onChange={(e) => setForm({ ...form, benefits: e.target.value })}
            />
          </div>
        </div>

        {/* Prix unitaires */}
        <div >
          <div >
            <h2 >Prix unitaires *</h2>
            <button
              type="button"
              onClick={addUnitPrice}
              
            >
              <PlusIcon  />
              Ajouter une unité
            </button>
          </div>

          <div >
            {unitPrices.map((up, i) => (
              <div key={i} >
                <select
                  
                  value={up.unit}
                  onChange={(e) => updateUnitPrice(i, 'unit', e.target.value)}
                >
                  {UNITES.map((u) => (
                    <option key={u.value} value={u.value}>{u.label}</option>
                  ))}
                </select>
                <div >
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    
                    placeholder="Prix"
                    value={up.price}
                    onChange={(e) => updateUnitPrice(i, 'price', e.target.value)}
                  />
                  <span >
                    FCFA
                  </span>
                </div>
                {unitPrices.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeUnitPrice(i)}
                    
                    aria-label="Supprimer"
                  >
                    <TrashIcon  />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bouton submit */}
        <button
          type="submit"
          disabled={loading}
          
        >
          {loading ? (
            <span >
              <span  />
              Création...
            </span>
          ) : (
            <span >
              <DocumentArrowDownIcon className="h-5 w-5" />
              Créer le produit
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
