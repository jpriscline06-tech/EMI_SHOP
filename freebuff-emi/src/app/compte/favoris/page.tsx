'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { HeartIcon,
  ShoppingCartIcon,
  TrashIcon,
  ArrowPathIcon } from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';
import { useCart } from '@/lib/cart-context';

interface FavoriItem {
  id: string;
  productId: string;
  createdAt: string;
  product: {
    id: string;
    name: string;
    slug: string;
    origin: string | null;
    stockStatus: string;
    unitPrices: { id: string; unit: string; price: number }[];
  };
}

export default function CompteFavorisPage() {
  const [favoris, setFavoris] = useState<FavoriItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notif, setNotif] = useState('');
  const [retraitLoading, setRetraitLoading] = useState<string | null>(null);
  const { addItem } = useCart();

  const chargerFavoris = async () => {
    try {
      const res = await fetch('/api/favoris');
      const data = await res.json();
      if (data?.favoris) setFavoris(data.favoris);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { chargerFavoris(); }, []);

  const retirerFavori = async (productId: string) => {
    setRetraitLoading(productId);
    try {
      const res = await fetch(`/api/favoris?produit=${productId}`, { method: 'DELETE' });
      if (res.ok) {
        setFavoris((prev) => prev.filter((f) => f.productId !== productId));
        setNotif('Produit retiré des favoris.');
      } else {
        setNotif('Erreur lors du retrait.');
      }
    } catch {
      setNotif('Erreur réseau.');
    } finally {
      setRetraitLoading(null);
      setTimeout(() => setNotif(''), 2000);
    }
  };

  const ajouterPanier = (favori: FavoriItem) => {
    const p = favori.product;
    if (p.stockStatus === 'RUPTURE') return;
    const firstPrice = p.unitPrices?.[0];
    if (!firstPrice) return;
    addItem({
      productId: p.id,
      name: p.name,
      unit: firstPrice.unit,
      unitPrice: firstPrice.price,
      stockStatus: p.stockStatus,
    });
    setNotif(`${p.name} ajouté au panier !`);
    setTimeout(() => setNotif(''), 2000);
  };

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      {notif && (
        <div >
          {notif}
        </div>
      )}

      <h2 >
        Mes favoris <span >({favoris.length})</span>
      </h2>

      {favoris.length === 0 ? (
        <div >
          <HeartIcon   />
          <p >Vous n&apos;avez pas encore de favoris.</p>
          <Link href="/catalogue" >
            Découvrir le catalogue
          </Link>
        </div>
      ) : (
        <div >
          {favoris.map((fav) => {
            const p = fav.product;
            return (
              <div key={fav.id} >
                <Link href={`/produits/${p.slug}`}>
                  <div className={`relative aspect-[4/3] bg-[rgba(30,81,40,0.04)] overflow-hidden ${p.stockStatus === 'RUPTURE' ? 'opacity-60 grayscale' : ''}`}>
                    <div >
                      <span >{p.name[0]}</span>
                    </div>
                    {p.stockStatus === 'RUPTURE' && (
                      <span >Rupture</span>
                    )}
                    <div >
                      <HeartIcon   />
                    </div>
                  </div>
                </Link>
                <div >
                  <Link href={`/produits/${p.slug}`}>
                    <h3 >
                      {p.name}
                    </h3>
                  </Link>
                  {p.origin && <p >{p.origin}</p>}
                  <p >
                    À partir de {formatPrice(Math.min(...(p.unitPrices?.map((u: any) => u.price) || [0])))}
                  </p>
                  <div >
                    <button
                      onClick={() => ajouterPanier(fav)}
                      disabled={p.stockStatus === 'RUPTURE'}
                      
                    >
                      <ShoppingCartIcon  />
                      {p.stockStatus === 'RUPTURE' ? 'Indisponible' : 'Ajouter'}
                    </button>
                    <button
                      onClick={() => retirerFavori(p.id)}
                      disabled={retraitLoading === p.id}
                      
                      aria-label="Retirer des favoris"
                    >
                      {retraitLoading === p.id ? (
                        <ArrowPathIcon className="animate-spin"   />
                      ) : (
                        <TrashIcon  />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
