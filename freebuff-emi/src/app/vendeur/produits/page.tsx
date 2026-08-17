'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  EyeIcon,
  EyeSlashIcon,
  TrashIcon,
  CubeIcon } from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

export default function VendeurProduits() {
  const [produits, setProduits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadProduits = async () => {
    try {
      const res = await fetch('/api/produits?vendeur=true');
      const data = await res.json();
      setProduits(data.produits || []);
    } catch {
      setMessage({ type: 'error', text: 'Erreur de chargement.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProduits(); }, []);

  const toggleStock = async (id: string, currentStatus: string) => {
    try {
      const res = await fetch(`/api/produits/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stockStatus: currentStatus === 'DISPONIBLE' ? 'RUPTURE' : 'DISPONIBLE',
        }),
      });
      if (res.ok) {
        loadProduits();
        setMessage({ type: 'success', text: 'Statut mis à jour.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur de mise à jour.' });
    }
  };

  const deleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Supprimer "${name}" ?`)) return;
    try {
      const res = await fetch(`/api/produits/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        loadProduits();
        setMessage({ type: 'success', text: data.archived ? 'Produit archivé.' : 'Produit supprimé.' });
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur de suppression.' });
    }
  };

  const filtered = produits.filter((p) =>
    p.name.toLowerCase().includes(recherche.toLowerCase())
  );

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      {/* En-tête */}
      <div >
        <div>
          <h1 >Produits</h1>
          <p >{produits.length} produit(s) dans le catalogue</p>
        </div>
        <Link
          href="/vendeur/produits/nouveau"
          
        >
          <PlusIcon  />
          Nouveau produit
        </Link>
      </div>

      {message && (
        <div
          className={`px-4 py-3 rounded-card text-sm mb-6 ${
            message.type === 'success'
              ? 'bg-[rgba(30,81,40,0.08)] text-primary'
              : 'bg-[rgba(179,56,44,0.08)] text-danger'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Recherche */}
      <div >
        <MagnifyingGlassIcon   />
        <input
          type="text"
          placeholder="Rechercher un produit..."
          
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {/* Tableau */}
      {filtered.length === 0 ? (
        <div >
          <CubeIcon   />
          <p >Aucun produit trouvé.</p>
          <Link
            href="/vendeur/produits/nouveau"
            
          >
            <PlusIcon  />
            Ajouter un produit
          </Link>
        </div>
      ) : (
        <div >
          <div >
            <table >
              <thead>
                <tr >
                  <th >Produit</th>
                  <th >Catégorie</th>
                  <th >Prix</th>
                  <th >Ventes</th>
                  <th >Statut</th>
                  <th >Actions</th>
                </tr>
              </thead>
              <tbody >
                {filtered.map((p) => (
                  <tr key={p.id} >
                    <td >
                      <div >
                        <div >
                          <span >{p.name[0]}</span>
                        </div>
                        <div>
                          <span >{p.name}</span>
                          {p.stockStatus === 'RUPTURE' && (
                            <span >Rupture</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td >{p.category?.name}</td>
                    <td >
                      <span >
                        {p.unitPrices?.length > 0
                          ? `À partir de ${formatPrice(Math.min(...p.unitPrices.map((u: { price: number }) => u.price)))}`
                          : '—'}
                      </span>
                    </td>
                    <td >{p.salesCount}</td>
                    <td >
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-pill text-[11px] font-semibold ${
                          p.stockStatus === 'DISPONIBLE'
                            ? 'bg-[rgba(30,81,40,0.08)] text-primary'
                            : 'bg-[rgba(179,56,44,0.08)] text-danger'
                        }`}
                      >
                        {p.stockStatus === 'DISPONIBLE' ? 'Disponible' : 'Rupture'}
                      </span>
                    </td>
                    <td >
                      <div >
                        <button
                          onClick={() => toggleStock(p.id, p.stockStatus)}
                          
                          title={p.stockStatus === 'DISPONIBLE' ? 'Mettre en rupture' : 'Remettre disponible'}
                        >
                          {p.stockStatus === 'DISPONIBLE' ? <EyeSlashIcon  /> : <EyeIcon  />}
                        </button>
                        <Link
                          href={`/vendeur/produits/${p.id}`}
                          
                          title="Modifier"
                        >
                          <PencilIcon  />
                        </Link>
                        <button
                          onClick={() => deleteProduct(p.id, p.name)}
                          
                          title="Supprimer"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
