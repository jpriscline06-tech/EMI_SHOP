'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ShoppingCartIcon,
  StarIcon,
  ArrowLeftIcon,
  CheckIcon,
  MapPinIcon,
  CircleStackIcon,
  ChatBubbleLeftEllipsisIcon,
  BuildingStorefrontIcon,
  ChevronRightIcon } from '@heroicons/react/24/outline';
import { formatPrice, CATEGORIES } from '@/lib/constants';
import { useCart } from '@/lib/cart-context';
import { useToast } from '@/lib/toast-context';
import FavoriBtn from '@/components/FavoriBtn';
import ProductGallery from '@/components/ProductGallery';

const UNIT_LABELS: Record<string, string> = {
  LITRE: 'Litre',
  GRAMME: 'Gramme',
  KILO: 'Kilo',
  BOL: 'Bol',
  SAC: 'Sac (100 kg)',
  DEMI_SAC: 'Demi-sac (50 kg)',
  NOMBRE: 'Unité',
};

export default function ProduitDetail() {
  const params = useParams();
  const { addItem } = useCart();
  const toast = useToast();
  const [produit, setProduit] = useState<any>(null);
  const [similaires, setSimilaires] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState<string>('');
  const [qte, setQte] = useState(1);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const [prodRes, revRes] = await Promise.all([
          fetch('/api/produits'),
          fetch(`/api/reviews?produit=${params.slug}`).catch(() => null),
        ]);
        const data = await prodRes.json();
        const all = data.produits || [];
        const p = all.find((p: any) => p.slug === params.slug);
        setProduit(p);

        if (revRes && revRes.ok) {
          const revData = await revRes.json();
          setReviews(revData.reviews || []);
        }

        if (p) {
          setSelectedUnit(p.unitPrices?.[0]?.unit || '');
          setSimilaires(
            all.filter((s: any) => s.categoryId === p.categoryId && s.id !== p.id).slice(0, 4)
          );
        }
      } catch {} finally {
        setLoading(false);
      }
    }
    load();
  }, [params.slug]);

  const ajouterPanier = () => {
    if (!produit || produit.stockStatus === 'RUPTURE') return;
    const up = produit.unitPrices?.find((u: any) => u.unit === selectedUnit) || produit.unitPrices?.[0];
    if (!up) return;

    for (let i = 0; i < qte; i++) {
      addItem({
        productId: produit.id,
        name: produit.name,
        unit: up.unit,
        unitPrice: up.price,
        stockStatus: produit.stockStatus,
      });
    }
    toast.success(`${produit.name} ajouté au panier (×${qte}) !`);
  };

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  if (!produit) {
    return (
      <div >
        <div >
          <p >Produit introuvable.</p>
          <Link href="/catalogue" >Voir le catalogue</Link>
        </div>
      </div>
    );
  }

  const promo = (() => {
    const p = produit.promotions?.[0];
    if (!p) return null;
    const now = new Date();
    return new Date(p.startDate) <= now && new Date(p.endDate) >= now ? p : null;
  })();

  const unitPrices = produit.unitPrices || [];
  const avgRating = reviews.length > 0
    ? reviews.reduce((s: number, r: any) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <div >
      <div >
        <Link
          href="/catalogue"
          
        >
          <ArrowLeftIcon  /> Retour au catalogue
        </Link>

        <div >
          {/* Galerie */}
          <div>
            <ProductGallery
              images={produit.images || []}
              productName={produit.name}
              stockStatus={produit.stockStatus}
            />
          </div>

          {/* Infos */}
          <div>
            {promo && (
              <span >Promo — {formatPrice(promo.promoPrice)}</span>
            )}
            <h1 >{produit.name}</h1>
            {produit.origin && (
              <p >
                <MapPinIcon  /> {produit.origin}
              </p>
            )}

            {/* Vendeur */}
            {produit.vendeur && (
              <Link href={`/vendeur/${produit.vendeur.slug}`}
                >
                <BuildingStorefrontIcon  />
                <span >{produit.vendeur.shopName}</span>
                <ChevronRightIcon  />
              </Link>
            )}

            {/* Bouton favori + note */}
            <div >
              <FavoriBtn productId={produit.id} size={22} />
              {produit._count?.reviews > 0 && (
                <div >
                  <div >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon key={star} 
                        className={star <= Math.round(avgRating) ? 'text-accent fill-accent' : 'text-[rgba(244,180,26,0.2)]'}
                      />
                    ))}
                  </div>
                  <span>{produit._count.reviews} avis</span>
                </div>
              )}
            </div>

            {/* Sélecteur d'unité */}
            <div >
              <p >Choisir une unité</p>
              <div >
                {unitPrices.map((up: any) => (
                  <button
                    key={up.id}
                    onClick={() => setSelectedUnit(up.unit)}
                    className={`px-3 py-2.5 rounded-card text-sm font-medium transition-all duration-150 ${
                      selectedUnit === up.unit
                        ? 'bg-primary text-white'
                        : 'bg-[rgba(30,81,40,0.06)] text-text/70 hover:bg-primary-soft'
                    }`}
                  >
                    <div >
                      <span>{UNIT_LABELS[up.unit] || up.unit.toLowerCase()}</span>
                      <span >{formatPrice(promo ? promo.promoPrice : up.price)}</span>
                    </div>
                    {promo && selectedUnit === up.unit && (
                      <div >
                        au lieu de {formatPrice(up.price)}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantité + Ajouter */}
            <div >
              <div >
                <button
                  onClick={() => setQte(Math.max(1, qte - 1))}
                  
                >
                  -
                </button>
                <span >{qte}</span>
                <button
                  onClick={() => setQte(qte + 1)}
                  
                >
                  +
                </button>
              </div>
              <button
                onClick={ajouterPanier}
                disabled={produit.stockStatus === 'RUPTURE'}
                
              >
                <ShoppingCartIcon  />
                Ajouter au panier
              </button>
            </div>

            {/* Description */}
            <div >
              <h3 >Description</h3>
              <p >{produit.description}</p>
            </div>

            {/* Bienfaits */}
            {produit.benefits && (
              <div >
                <h3 >Bienfaits</h3>
                <div >
                  <CheckIcon   />
                  <p >{produit.benefits}</p>
                </div>
              </div>
            )}

            {/* Catégorie */}
            <div >
              <CircleStackIcon  />
              <span>Catégorie : {CATEGORIES.find((c) => c.slug === produit.category?.slug)?.name || produit.category?.name}</span>
            </div>
          </div>
        </div>

        {/* Produits similaires */}
        {similaires.length > 0 && (
          <section >
            <h2 >Produits similaires</h2>
            <div >
              {similaires.map((s: any) => {
                const minP = Math.min(...(s.unitPrices?.map((u: any) => u.price) || [0]));
                return (
                  <Link key={s.id} href={`/produits/${s.slug}`} >
                    <div >
                      <div >
                        <span >{s.name[0]}</span>
                      </div>
                    </div>
                    <div >
                      <h3 >{s.name}</h3>
                      <p >{formatPrice(minP)}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Section avis */}
        <section >
          <div >
            <h2 >Avis clients</h2>
            {produit._count?.reviews > 0 && (
              <div >
                <div >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon key={star} 
                      className={star <= Math.round(avgRating) ? 'text-accent fill-accent' : 'text-[rgba(244,180,26,0.2)]'}
                    />
                  ))}
                </div>
                <span >
                  {avgRating > 0 ? avgRating.toFixed(1) : '—'}/5
                </span>
                <span >({produit._count.reviews} avis)</span>
              </div>
            )}
          </div>

          {reviews.length === 0 ? (
            <div >
              <ChatBubbleLeftEllipsisIcon   />
              <p >Soyez le premier à donner votre avis sur ce produit !</p>
            </div>
          ) : (
            <div >
              {reviews.map((review: any) => (
                <div key={review.id} >
                  <div >
                    <div >
                      <span >
                        {review.user?.name?.charAt(0).toUpperCase() || 'A'}
                      </span>
                    </div>
                    <div >
                      <div >
                        <p >{review.user?.name || 'Anonyme'}</p>
                        <div >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <StarIcon key={star} 
                              className={star <= review.rating ? 'text-accent fill-accent' : 'text-[rgba(244,180,26,0.2)]'}
                            />
                          ))}
                        </div>
                      </div>
                      <p >
                        {new Date(review.createdAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        {review.order?.orderNumber && ` — Commande ${review.order.orderNumber}`}
                      </p>
                      {review.comment && <p className="text-sm text-text/70 mt-1">{review.comment}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
