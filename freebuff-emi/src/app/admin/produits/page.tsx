'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CubeIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

export default function AdminProduits() {
  const [produits, setProduits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    fetch('/api/produits')
      .then((res) => res.json())
      .then((data) => setProduits(data.produits || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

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
      <h1 >Tous les produits ({produits.length})</h1>

      <div >
        <MagnifyingGlassIcon   />
        <input type="text" placeholder="Rechercher un produit..."  value={recherche} onChange={(e) => setRecherche(e.target.value)} />
      </div>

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
              </tr>
            </thead>
            <tbody >
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td >
                    <div >
                      <div >
                        <span >{p.name[0]}</span>
                      </div>
                      <span >{p.name}</span>
                    </div>
                  </td>
                  <td >{p.category?.name}</td>
                  <td >
                    {p.unitPrices?.[0] ? formatPrice(p.unitPrices[0].price) : '—'}
                  </td>
                  <td >{p.salesCount}</td>
                  <td >
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-pill text-[11px] font-semibold ${
                      p.stockStatus === 'DISPONIBLE' ? 'bg-primary-soft text-primary' : 'bg-[rgba(179,56,44,0.08)] text-danger'
                    }`}>
                      {p.stockStatus === 'DISPONIBLE' ? 'Disponible' : 'Rupture'}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} >
                    <CubeIcon  className="mx-auto mb-2 text-text/20" />
                    Aucun produit trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
